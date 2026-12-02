/** Local PDF comparison. Own every loading task, canvas and temporary URL. */
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";
import { pdfjsLib } from "./pdf-renderer.ts";
import { previewCanvasScale } from "./pdf/raster.ts";
import { PDFJS_WASM_URL } from "./pdfjs-config.ts";
import { canvas as canvasColors } from "../config/theme.ts";

import {
  alignComparisonPages,
  pageFingerprint,
  type ComparedPages,
} from "./compare-page-alignment.ts";

export interface PageComparison extends ComparedPages {
  thumbA: string | null;
  thumbB: string | null;
  diffThumb: string | null;
  diffPercent: number;
  reducedResolution: boolean;
  width: number;
  height: number;
  widthA: number;
  heightA: number;
  widthB: number;
  heightB: number;
}

/** Compare at original pixel positions; never stretch different page sizes. */
export function comparePixels(
  a: Pick<ImageData, "data" | "width" | "height">,
  b: Pick<ImageData, "data" | "width" | "height">,
) {
  const width = Math.max(a.width, b.width);
  const height = Math.max(a.height, b.height);
  const data = new Uint8ClampedArray(width * height * 4);
  let changed = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const inA = x < a.width && y < a.height;
      const inB = x < b.width && y < b.height;
      const ai = (y * a.width + x) * 4;
      const bi = (y * b.width + x) * 4;
      const different =
        inA !== inB ||
        (inA &&
          inB &&
          (Math.abs(a.data[ai] - b.data[bi]) > 30 ||
            Math.abs(a.data[ai + 1] - b.data[bi + 1]) > 30 ||
            Math.abs(a.data[ai + 2] - b.data[bi + 2]) > 30));
      if (!different) continue;
      const i = (y * width + x) * 4;
      const { r, g, b: blue, a: alpha } = canvasColors.diffHighlight;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = blue;
      data[i + 3] = alpha;
      changed++;
    }
  }
  // Preserve the existing half-of-one-decimal raster-noise tolerance.
  const raw = width * height ? (changed / (width * height)) * 100 : 0;
  const diffPercent = raw < 0.05 ? 0 : raw;
  if (!diffPercent) data.fill(0);
  return { data, width, height, diffPercent };
}

/** Reuse a source image only after checking every rendered RGBA value. */
function samePixels(a: ImageData, b: ImageData) {
  if (a.width !== b.width || a.height !== b.height) return false;
  const left = new Uint32Array(a.data.buffer, a.data.byteOffset, a.data.byteLength / 4);
  const right = new Uint32Array(b.data.buffer, b.data.byteOffset, b.data.byteLength / 4);
  for (let i = 0; i < left.length; i++) {
    if (left[i] !== right[i]) return false;
  }
  return true;
}

export function releaseComparisons(results: PageComparison[]) {
  const urls = new Set<string>();
  for (const result of results) {
    for (const url of [result.thumbA, result.thumbB, result.diffThumb]) {
      if (url) urls.add(url);
    }
  }
  for (const url of urls) URL.revokeObjectURL(url);
}

/** Stop waiting immediately; native reads that cannot abort remain observed. */
function withAbort<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const cancel = () => reject(signal.reason);
    signal.addEventListener("abort", cancel, { once: true });
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", cancel));
    if (signal.aborted) cancel();
  });
}

async function renderPage(page: PDFPageProxy, signal: AbortSignal, scale: number) {
  const canvas = document.createElement("canvas");
  let rendered = false;
  try {
    const viewport = page.getViewport({ scale });
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    signal.throwIfAborted();
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Page canvas unavailable.");
    const rendering = page.render({ canvasContext: context, viewport, canvas });
    const cancel = () => rendering.cancel();
    signal.addEventListener("abort", cancel, { once: true });
    try {
      await rendering.promise;
      signal.throwIfAborted();
      rendered = true;
      return canvas;
    } finally {
      signal.removeEventListener("abort", cancel);
    }
  } finally {
    try {
      page.cleanup();
    } finally {
      if (!rendered) {
        canvas.width = 0;
        canvas.height = 0;
      }
    }
  }
}

async function canvasUrl(canvas: HTMLCanvasElement, signal: AbortSignal, urls: Set<string>) {
  const blob = await withAbort(
    new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (value) => (value ? resolve(value) : reject(new Error("Page image unavailable."))),
        "image/png",
      );
    }),
    signal,
  );
  signal.throwIfAborted();
  const url = URL.createObjectURL(blob);
  urls.add(url);
  return url;
}

async function fingerprintPage(pdf: PDFDocumentProxy, index: number, signal: AbortSignal) {
  const page = await withAbort(pdf.getPage(index), signal);
  // Text gives lightly edited pages a second way to match. Scans and unusual
  // text encodings still have a visual fingerprint.
  let text = "";
  try {
    const content = await withAbort(page.getTextContent(), signal);
    text = content.items.map((item) => ("str" in item ? item.str : "")).join(" ");
  } catch {
    signal.throwIfAborted();
  }
  const natural = page.getViewport({ scale: 1 });
  const canvas = await renderPage(page, signal, 144 / Math.max(natural.width, natural.height, 1));
  try {
    const { data } = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height);
    // This key only proposes a pairing. The displayed difference always uses
    // the full-size pixels. Keep local comparison available on plain HTTP too.
    let hash = 0x811c9dc5;
    let check = 5381;
    for (const pixel of new Uint32Array(data.buffer, data.byteOffset, data.length / 4)) {
      hash = Math.imul(hash ^ pixel, 0x01000193);
      check = Math.imul(check, 33) ^ pixel;
    }
    return pageFingerprint(`${canvas.width}x${canvas.height}-${hash}-${check}`, text);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export async function comparePdfFiles(
  files: [File, File],
  signal: AbortSignal,
  onProgress: (done: number, total: number, phase?: "matching") => void,
): Promise<PageComparison[]> {
  signal.throwIfAborted();
  const tasks: ReturnType<typeof pdfjsLib.getDocument>[] = [];
  const urls = new Set<string>();
  const destruction = new Map<ReturnType<typeof pdfjsLib.getDocument>, Promise<void>>();
  const destroy = () => {
    for (const task of tasks) {
      if (!destruction.has(task))
        destruction.set(
          task,
          task.destroy().catch(() => {}),
        );
    }
  };
  signal.addEventListener("abort", destroy, { once: true });
  try {
    const bytes = await withAbort(Promise.all(files.map((file) => file.arrayBuffer())), signal);
    signal.throwIfAborted();
    for (const data of bytes) tasks.push(pdfjsLib.getDocument({ data, wasmUrl: PDFJS_WASM_URL }));
    const [a, b] = await withAbort(Promise.all(tasks.map((task) => task.promise)), signal);
    let pairs: ComparedPages[];
    if (a.numPages === 1 && b.numPages === 1) {
      pairs = [{ original: 1, modified: 1 }];
    } else {
      let done = 0;
      const totalPages = a.numPages + b.numPages;
      onProgress(0, totalPages, "matching");
      const fingerprints = async (doc: PDFDocumentProxy) => {
        const pages = [];
        for (let i = 1; i <= doc.numPages; i++) {
          signal.throwIfAborted();
          pages.push(await fingerprintPage(doc, i, signal));
          onProgress(++done, totalPages, "matching");
        }
        return pages;
      };
      const left = await fingerprints(a);
      pairs = alignComparisonPages(left, await fingerprints(b));
    }
    const total = pairs.length;
    const results: PageComparison[] = [];
    let clearOverlay: string | null = null;
    onProgress(0, total);
    for (const [index, pair] of pairs.entries()) {
      signal.throwIfAborted();
      const canvases: HTMLCanvasElement[] = [];
      try {
        const [original, modified] = await withAbort(
          Promise.all([
            pair.original === null ? null : a.getPage(pair.original),
            pair.modified === null ? null : b.getPage(pair.modified),
          ]),
          signal,
        );
        const va = original?.getViewport({ scale: 1 });
        const vb = modified?.getViewport({ scale: 1 });
        // Both pages and their union use the same scale, including a tall scan paired with a wide one.
        const scale = previewCanvasScale(
          Math.max(va?.width ?? 0, vb?.width ?? 0),
          Math.max(va?.height ?? 0, vb?.height ?? 0),
          1.5,
        );
        const render = async (page: PDFPageProxy | null) => {
          if (!page) return null;
          const canvas = await renderPage(page, signal, scale);
          canvases.push(canvas);
          return canvas;
        };
        const ca = await render(original);
        const cb = await render(modified);
        signal.throwIfAborted();
        const result: PageComparison = {
          ...pair,
          thumbA: null,
          thumbB: null,
          diffThumb: null,
          diffPercent: 100,
          reducedResolution: scale < 1.5,
          width: Math.max(ca?.width ?? 0, cb?.width ?? 0),
          height: Math.max(ca?.height ?? 0, cb?.height ?? 0),
          widthA: ca?.width ?? 0,
          heightA: ca?.height ?? 0,
          widthB: cb?.width ?? 0,
          heightB: cb?.height ?? 0,
        };
        if (ca) result.thumbA = await canvasUrl(ca, signal, urls);
        if (ca && cb) {
          const pixelsA = ca.getContext("2d")!.getImageData(0, 0, ca.width, ca.height);
          const pixelsB = cb.getContext("2d")!.getImageData(0, 0, cb.width, cb.height);
          const exact = samePixels(pixelsA, pixelsB);
          result.thumbB = exact ? result.thumbA : await canvasUrl(cb, signal, urls);
          const diff = exact ? null : comparePixels(pixelsA, pixelsB);
          result.diffPercent = diff?.diffPercent ?? 0;
          if (diff && diff.diffPercent > 0) {
            const canvas = document.createElement("canvas");
            canvases.push(canvas);
            canvas.width = diff.width;
            canvas.height = diff.height;
            const context = canvas.getContext("2d");
            if (!context) throw new Error("Difference canvas unavailable.");
            context.putImageData(new ImageData(diff.data, diff.width, diff.height), 0, 0);
            result.diffThumb = await canvasUrl(canvas, signal, urls);
          } else {
            // One transparent pixel covers every unchanged overlay at any page dimensions.
            if (!clearOverlay) {
              const canvas = document.createElement("canvas");
              canvases.push(canvas);
              canvas.width = canvas.height = 1;
              clearOverlay = await canvasUrl(canvas, signal, urls);
            }
            result.diffThumb = clearOverlay;
          }
        } else if (cb) {
          result.thumbB = await canvasUrl(cb, signal, urls);
        }
        results.push(result);
        onProgress(index + 1, total);
      } finally {
        for (const canvas of canvases) {
          canvas.width = 0;
          canvas.height = 0;
        }
      }
      await withAbort(new Promise<void>((resolve) => setTimeout(resolve, 0)), signal);
    }
    signal.throwIfAborted();
    return results;
  } catch (error) {
    for (const url of urls) URL.revokeObjectURL(url);
    throw error;
  } finally {
    signal.removeEventListener("abort", destroy);
    destroy();
    await Promise.all(destruction.values());
  }
}
