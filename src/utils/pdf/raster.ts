/**
 * Shared PDF.js + canvas raster layer for the PDF operation modules.
 *
 * These helpers were previously private to `pdf-operations.ts`. They are
 * `export`ed here only so sibling `pdf/*` modules can import them — they are
 * intentionally NOT re-exported from the `pdf-operations.ts` barrel, keeping
 * the public API surface identical.
 */

import type { PDFDocumentProxy } from "pdfjs-dist";
import { PDFJS_WASM_URL } from "../pdfjs-config.ts";

/**
 * Lazily load PDF.js and configure its Web Worker exactly once.
 * Compression, grayscale and text extraction all need PDF.js
 * but it is not imported at the top level to avoid loading the worker
 * until one of these functions is actually called.
 */
let _pdfjsLib: typeof import("pdfjs-dist") | null = null;
export async function getPdfJs(): Promise<typeof import("pdfjs-dist")> {
  if (!_pdfjsLib) {
    const { default: workerSrc } = await import("pdfjs-dist/build/pdf.worker.min.mjs?worker&url");
    _pdfjsLib = await import("pdfjs-dist");
    _pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
  }
  return _pdfjsLib;
}

/** ArrayBuffers transfer ownership to PDF.js. A typed array is borrowed and copied. */
export async function withPdfFile<T>(
  source: File | ArrayBuffer | Uint8Array,
  read: (pdf: PDFDocumentProxy) => Promise<T>,
  signal?: AbortSignal,
): Promise<T> {
  signal?.throwIfAborted();
  const pdfjs = await getPdfJs();
  const data =
    source instanceof Uint8Array
      ? source.slice()
      : source instanceof ArrayBuffer
        ? source
        : await source.arrayBuffer();
  signal?.throwIfAborted();
  const task = pdfjs.getDocument({ data, wasmUrl: PDFJS_WASM_URL });
  let teardown: Promise<void> | undefined;
  const destroy = () => (teardown ??= task.destroy());
  const cancel = () => {
    void destroy().catch(() => {});
  };
  signal?.addEventListener("abort", cancel, { once: true });
  try {
    const pdf = await task.promise;
    signal?.throwIfAborted();
    const result = await read(pdf);
    signal?.throwIfAborted();
    return result;
  } finally {
    signal?.removeEventListener("abort", cancel);
    await destroy();
  }
}

/** Supply a bounded, white-backed raster only while the consumer needs its pixels. */
export async function withRasterPage<T>(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  scale: number,
  consume: (raster: {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    scale: number;
    width: number;
    height: number;
  }) => Promise<T>,
  options: { signal?: AbortSignal; readPixels?: boolean } = {},
): Promise<T> {
  const { signal } = options;
  signal?.throwIfAborted();
  const page = await pdf.getPage(pageNumber);
  const canvas = document.createElement("canvas");
  try {
    signal?.throwIfAborted();
    const { width, height } = page.getViewport({ scale: 1 });
    const safeScale = clampScaleForCanvas(width * scale, height * scale, scale);
    const viewport = page.getViewport({ scale: safeScale });
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext("2d", { willReadFrequently: options.readPixels ?? false });
    if (!ctx) throw new Error(`Failed to acquire 2D canvas context for page ${pageNumber}`);
    const render = page.render({ canvas, canvasContext: ctx, viewport, background: "#ffffff" });
    const cancel = () => render.cancel();
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      await render.promise;
    } finally {
      signal?.removeEventListener("abort", cancel);
    }
    signal?.throwIfAborted();
    return await consume({ canvas, ctx, width, height, scale: safeScale });
  } finally {
    canvas.width = canvas.height = 0;
    page.cleanup();
  }
}

/**
 * Decode an image the browser can render but pdf-lib can't embed natively
 * (e.g. WebP) into PNG bytes via an off-screen canvas, so it can be passed to
 * `embedPng`. Prefers `OffscreenCanvas`; falls back to a DOM canvas.
 */
export async function decodeImageToPngBytes(file: File, signal?: AbortSignal) {
  signal?.throwIfAborted();
  // SVG may be supported by <img> but not createImageBitmap(Blob). Keep
  // markup inert in an image element, never insert it into the document.
  const svg = file.type === "image/svg+xml" || /\.svg$/i.test(file.name);
  const url = svg ? URL.createObjectURL(file.slice(0, file.size, "image/svg+xml")) : null;
  let source: ImageBitmap | HTMLImageElement | undefined;
  let canvas: HTMLCanvasElement | OffscreenCanvas | undefined;
  try {
    try {
      if (url) {
        source = new Image();
        source.src = url;
        await source.decode();
      } else {
        source = await createImageBitmap(file);
      }
      signal?.throwIfAborted();
      if (typeof OffscreenCanvas !== "undefined") {
        canvas = new OffscreenCanvas(source.width, source.height);
      } else {
        canvas = document.createElement("canvas");
        canvas.width = source.width;
        canvas.height = source.height;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error(`Could not decode image "${file.name}".`);
      ctx.drawImage(source, 0, 0);
    } finally {
      if (url) URL.revokeObjectURL(url);
      if (source && "close" in source) source.close();
    }
    const blob = await canvasToImageBlob(canvas, "image/png", undefined, signal);
    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    if (canvas) canvas.width = canvas.height = 0;
  }
}

/**
 * Hard cap on a rendered canvas's longest side, in pixels.
 *
 * Mobile browsers reject (or silently mis-render) canvases far smaller than
 * desktop does — iOS/Android cap a canvas at roughly 4096 px per side and by
 * total area, where desktop allows up to 32767. OCR renders above screen resolution,
 * so a poster-sized scanned page (A1/A0) blows past the mobile ceiling: the
 * render yields a blank canvas and OCR "reads" nothing, or the tab is killed
 * for memory. Clamping the effective scale so the long edge never exceeds this
 * keeps OCR working on phones (a deliberately-supported surface) — the only
 * cost is slightly lower OCR DPI on unusually large pages, far better than a
 * blank result. Normal Letter/A4/A3 pages at OCR scale stay well under the cap,
 * so they're never touched.
 */
const MAX_CANVAS_DIM = 4096;

/**
 * Reduce `scale` if rendering at it would produce a canvas whose longest side
 * exceeds {@link MAX_CANVAS_DIM}. `scaledWidth`/`scaledHeight` are the viewport
 * dimensions already computed at `scale`. Returns the original scale when it
 * already fits.
 */
export function clampScaleForCanvas(
  scaledWidth: number,
  scaledHeight: number,
  scale: number,
): number {
  const longest = Math.max(scaledWidth, scaledHeight);
  if (longest <= MAX_CANVAS_DIM) return scale;
  return scale * (MAX_CANVAS_DIM / longest);
}

/** The page preview and its overlay share an eight-megapixel backing-store
 * budget. Canvas tools still measure and paint in their full logical viewport. */
export function previewCanvasScale(width: number, height: number, requested: number): number {
  return Math.min(
    clampScaleForCanvas(width * requested, height * requested, requested),
    Math.sqrt(8_000_000 / (width * height)),
  );
}

/** Native encoding may finish later. A cancelled consumer can release its canvas immediately. */
export async function canvasToImageBlob(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  type: string,
  quality?: number,
  signal?: AbortSignal,
): Promise<Blob> {
  signal?.throwIfAborted();
  let cancel: (() => void) | undefined;
  try {
    return await new Promise<Blob>((resolve, reject) => {
      if (signal) {
        cancel = () => reject(signal.reason);
        signal.addEventListener("abort", cancel, { once: true });
      }
      if ("convertToBlob" in canvas) {
        canvas.convertToBlob({ type, quality }).then(resolve, reject);
        return;
      }
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Failed to encode page image"));
        },
        type,
        quality,
      );
    });
  } finally {
    if (cancel) signal?.removeEventListener("abort", cancel);
  }
}

export async function canvasToImageBytes(
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  const blob = await canvasToImageBlob(canvas, type, quality, signal);
  return new Uint8Array(await blob.arrayBuffer());
}
