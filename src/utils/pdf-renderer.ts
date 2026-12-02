import { chapterSplitPlan } from "./chapter-split.ts";
import { previewCanvasScale, withPdfFile } from "./pdf/raster.ts";
import type { FracRect } from "./text-select.ts";
import type { BookmarkEntry } from "./pdf/bookmarks.ts";
/**
 * PDF page rendering utilities powered by PDF.js.
 *
 * Renders individual or all pages of a PDF to off-screen canvases and
 * returns the result as Blob object URLs — used for page thumbnails
 * in the editor, image export and blank-page analysis.
 *
 * Callers must revoke the returned URLs when they are no longer needed
 * (e.g. when the component unmounts or a new file is loaded) using
 * {@link revokeThumbnails}.
 */

import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import * as pdfjsLib from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?worker&url";
import { PDFJS_WASM_URL } from "./pdfjs-config.ts";

// PDF.js requires a Web Worker for parsing. The `?worker&url` Vite suffix
// ensures the worker file is emitted as a standalone asset with the correct
// base path, even when deployed under a subpath like /cloakpdf/.
pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

/** Re-export the configured PDF.js library so other modules don't need to set up the worker. */
export { pdfjsLib };

/**
 * Render scale for full-panel page previews (e.g. the large image shown in
 * Stamp, Bates, Header/Footer, Page Numbers, Signature, Crop, Redact).
 *
 * Grid thumbnails get by on ~0.4 because they display at ~120 CSS px. Large
 * previews fill the preview panel (often 500–800 CSS px) and then get doubled
 * on HiDPI displays, so a 0.4 render upscales by ~4–8× and looks blurry.
 *
 * We pick `max(1.5, devicePixelRatio)` so the bitmap has enough pixels for any
 * reasonable panel width on both standard and retina screens, without paying
 * the cost of a very high scale on every page.
 */
const PREVIEW_SCALE = Math.max(
  1.5,
  typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
);

/** Convert a canvas to a Blob object URL (PNG). ~33% smaller than data-URLs. */
function canvasToBlobUrl(canvas: HTMLCanvasElement): Promise<string> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(URL.createObjectURL(blob));
      else reject(new Error("Canvas toBlob returned null"));
    }, "image/png");
  });
}

/**
 * Revoke an array of Blob object URLs to free browser memory.
 * Safe to call with data-URLs or empty strings — they are silently skipped.
 */
export function revokeThumbnails(urls: string[]): void {
  for (const url of urls) {
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
  }
}

/**
 * Render a single PDF page (1-based) onto a canvas at the given scale.
 * Returns both the canvas and its 2D context so callers can do pixel-level
 * work (e.g. whiteness scoring) without a second getContext() call.
 * The caller is responsible for zeroing canvas dimensions to release bitmap memory.
 *
 * @param pdf - An already-loaded PDFDocumentProxy.
 * @param pageNum - 1-based page number to render.
 * @param scale - Render scale factor.
 * @returns `{ canvas, ctx }` ready for use.
 */
export async function renderPage(
  pdf: PDFDocumentProxy,
  pageNum: number,
  scale: number,
  preview = false,
  signal?: AbortSignal,
): Promise<{ canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D }> {
  const page = await pdf.getPage(pageNum);
  const natural = page.getViewport({ scale: 1 });
  // Preview memory is bounded independently of document geometry/export DPI.
  const boundedScale = preview ? previewCanvasScale(natural.width, natural.height, scale) : scale;
  const viewport = page.getViewport({ scale: boundedScale });
  const canvas = document.createElement("canvas");
  try {
    signal?.throwIfAborted();
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error(`Failed to acquire 2D canvas context for page ${pageNum}`);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const task = page.render({ canvasContext: ctx, viewport, canvas });
    const cancel = () => task.cancel();
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      await task.promise;
    } finally {
      signal?.removeEventListener("abort", cancel);
    }
    return { canvas, ctx };
  } catch (error) {
    canvas.width = canvas.height = 0;
    throw error;
  } finally {
    page.cleanup();
  }
}

/**
 * Render selected pages of a PDF to image Blobs at a given DPI.
 *
 * Pages are rendered sequentially to avoid excessive memory usage.
 * The PDF document is destroyed after all pages are processed.
 *
 * @param file - The PDF file whose pages should be rendered.
 * @param pageIndices - 0-based indices of the pages to render.
 * @param dpi - Output resolution (72 / 150 / 300).
 * @param format - MIME type for the output image ("image/png" or "image/jpeg").
 * @param quality - JPEG quality in 0–1 range (ignored for PNG).
 * @param onProgress - Optional callback invoked after each page: (rendered, total).
 * @param signal - Stops reading and rendering when the caller leaves.
 * @returns Array of `{ pageIndex, blob }` in the same order as `pageIndices`.
 */
export async function renderPagesToBlobs(
  file: File,
  pageIndices: number[],
  dpi: number,
  format: "image/png" | "image/jpeg",
  quality = 0.92,
  onProgress?: (rendered: number, total: number) => void,
  signal?: AbortSignal,
): Promise<{ pageIndex: number; blob: Blob }[]> {
  const scale = dpi / 72;
  return withPdfFile(
    file,
    async (pdf) => {
      const results: { pageIndex: number; blob: Blob }[] = [];

      for (let i = 0; i < pageIndices.length; i++) {
        const pageIndex = pageIndices[i];
        signal?.throwIfAborted();
        const { canvas } = await renderPage(pdf, pageIndex + 1, scale, false, signal);

        try {
          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
              (b) => {
                if (b) resolve(b);
                else reject(new Error(`Failed to render page ${pageIndex + 1} to image`));
              },
              format,
              quality,
            );
          });

          signal?.throwIfAborted();
          results.push({ pageIndex, blob });
        } finally {
          canvas.width = canvas.height = 0;
        }
        onProgress?.(i + 1, pageIndices.length);
      }

      return results;
    },
    signal,
  );
}

/** Stop a PDF.js worker on cancellation and await the same teardown on exit. */
function releaseOnAbort(task: PDFDocumentLoadingTask, signal?: AbortSignal) {
  let teardown: Promise<void> | undefined;
  const destroy = () => (teardown ??= task.destroy());
  const abort = () => {
    void destroy().catch(() => {});
  };
  signal?.addEventListener("abort", abort, { once: true });
  return () => {
    signal?.removeEventListener("abort", abort);
    return destroy();
  };
}

/** Yield previews as they are ready. Each yielded URL is owned by the consumer. */
export async function* streamPagePreviews(
  source: File | Uint8Array,
  indices: Iterable<number>,
  signal?: AbortSignal,
  maxEdge?: number,
): AsyncGenerator<{ index: number; url: string | null }> {
  signal?.throwIfAborted();
  const data = source instanceof Uint8Array ? source.slice() : await source.arrayBuffer();
  signal?.throwIfAborted();
  const task = pdfjsLib.getDocument({ data, wasmUrl: PDFJS_WASM_URL });
  const release = releaseOnAbort(task, signal);
  try {
    const pdf = await task.promise;
    for (const index of indices) {
      signal?.throwIfAborted();
      let canvas: HTMLCanvasElement | undefined;
      let url: string | null = null;
      try {
        let scale = PREVIEW_SCALE;
        if (maxEdge) {
          const page = await pdf.getPage(index + 1);
          const viewport = page.getViewport({ scale: 1 });
          scale = Math.min(scale, maxEdge / Math.max(viewport.width, viewport.height));
        }
        ({ canvas } = await renderPage(pdf, index + 1, scale, true, signal));
        url = await canvasToBlobUrl(canvas);
      } catch {
        signal?.throwIfAborted();
      } finally {
        if (canvas) canvas.width = canvas.height = 0;
      }
      if (signal?.aborted) {
        if (url) URL.revokeObjectURL(url);
        signal.throwIfAborted();
      }
      yield { index, url };
    }
  } finally {
    await release();
  }
}

/** Collect previews, tolerating individual page failures. Never use this recovery path for exports. */
export async function renderPagePreviews(
  source: File | Uint8Array,
  pageIndices: number[],
  onProgress?: (rendered: number, total: number) => void,
  signal?: AbortSignal,
  maxEdge?: number,
): Promise<(string | null)[]> {
  const previews: (string | null)[] = [];
  try {
    for await (const { url } of streamPagePreviews(source, pageIndices, signal, maxEdge)) {
      previews.push(url);
      onProgress?.(previews.length, pageIndices.length);
      signal?.throwIfAborted();
    }
    return previews;
  } catch (error) {
    revokeThumbnails(previews.filter((url): url is string => url !== null));
    throw error;
  }
}

/** Blank scans keep pages with text or interactive annotations, even when they
 * render as white. A page we cannot inspect is never offered for deletion. */
export function findBlankPages(file: File, signal?: AbortSignal): Promise<number[]> {
  return withPdfFile(
    file,
    async (pdf) => {
      const blanks: number[] = [];
      for (let number = 1; number <= pdf.numPages; number++) {
        signal?.throwIfAborted();
        let page: Awaited<ReturnType<typeof pdf.getPage>> | undefined;
        let canvas: HTMLCanvasElement | undefined;
        try {
          page = await pdf.getPage(number);
          const text = await page.getTextContent();
          signal?.throwIfAborted();
          if (text.items.some((item) => "str" in item && item.str.trim())) continue;
          if ((await page.getAnnotations()).length) continue;
          signal?.throwIfAborted();
          const rendered = await renderPage(pdf, number, 0.3, true, signal);
          canvas = rendered.canvas;
          const { data } = rendered.ctx.getImageData(0, 0, canvas.width, canvas.height);
          // Allow scan speckles. Once enough ink is found, the rest cannot change the result.
          const maxInk = canvas.width * canvas.height * 0.005;
          let ink = 0;
          for (let p = 0; p < data.length && ink <= maxInk; p += 4) {
            if (data[p] < 240 || data[p + 1] < 240 || data[p + 2] < 240) ink++;
          }
          if (ink <= maxInk) blanks.push(number - 1);
        } catch {
          signal?.throwIfAborted();
        } finally {
          if (canvas) canvas.width = canvas.height = 0;
          page?.cleanup();
        }
      }
      return blanks;
    },
    signal,
  );
}

/** Render the selected visible-page rectangle directly, independent of display zoom.
 * PDF.js applies CropBox, UserUnit and rotation before the device-pixel translation. */
export function renderFigure(
  bytes: Uint8Array,
  pageIndex: number,
  area: FracRect,
  signal: AbortSignal,
) {
  return withPdfFile(
    bytes,
    async (pdf) => {
      const page = await pdf.getPage(pageIndex + 1);
      signal.throwIfAborted();
      const natural = page.getViewport({ scale: 1 });
      const scale = previewCanvasScale(
        natural.width * area.wPct,
        natural.height * area.hPct,
        150 / 72,
      );
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      try {
        const width = Math.max(1, Math.round(viewport.width * area.wPct));
        const height = Math.max(1, Math.round(viewport.height * area.hPct));
        canvas.width = width;
        canvas.height = height;
        const render = page.render({
          canvas,
          viewport,
          transform: [1, 0, 0, 1, -viewport.width * area.xPct, -viewport.height * area.yPct],
        });
        const cancel = () => render.cancel();
        signal.addEventListener("abort", cancel, { once: true });
        try {
          await render.promise;
        } finally {
          signal.removeEventListener("abort", cancel);
        }
        signal.throwIfAborted();
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob(
            (image) => (image ? resolve(image) : reject(new Error("PNG encoding failed"))),
            "image/png",
          ),
        );
        signal.throwIfAborted();
        return { blob, width, height };
      } finally {
        canvas.width = canvas.height = 0;
        page.cleanup();
      }
    },
    signal,
  );
}

/** Resolve named and explicit outline destinations against the current page tree. */
async function resolvePageBookmarks(
  pdf: PDFDocumentProxy,
  signal: AbortSignal,
  onInvalid?: () => void,
  topLevelOnly = false,
) {
  const roots = (await pdf.getOutline()) ?? [];
  type Row = Pick<BookmarkEntry, "destination" | "appearance" | "originalTarget"> & {
    title: string;
    page: number;
    level: number;
  };
  const rows: Row[] = [];
  async function readRow(node: (typeof roots)[number], path: number[]): Promise<Row> {
    const dest = typeof node.dest === "string" ? await pdf.getDestination(node.dest) : node.dest;
    const base = {
      title: node.title,
      level: path.length,
      appearance: { bold: node.bold, italic: node.italic, color: Array.from(node.color) },
    };
    if (!Array.isArray(dest) || dest[0] == null) {
      return {
        ...base,
        page: 1,
        originalTarget: {
          title: node.title,
          path,
          label:
            node.url ||
            node.unsafeUrl ||
            (node.items.length ? "Outline section" : "Original bookmark action"),
        },
      };
    }
    const index = typeof dest[0] === "number" ? dest[0] : await pdf.getPageIndex(dest[0]);
    if (!Number.isInteger(index) || index < 0 || index >= pdf.numPages)
      throw new Error("A bookmark points outside this document.");
    const mode = dest[1]?.name,
      args = dest.slice(2);
    if (
      typeof mode !== "string" ||
      !args.every(
        (value) => value === null || (typeof value === "number" && Number.isFinite(value)),
      )
    )
      throw new Error("A bookmark has an unsupported destination.");
    return { ...base, page: index + 1, destination: { mode, args } };
  }
  async function visit(nodes: typeof roots, parent: number[]) {
    for (const [position, node] of nodes.entries()) {
      const path = [...parent, position];
      signal.throwIfAborted();
      try {
        rows.push(await readRow(node, path));
      } catch (error) {
        // The editor preserves every row on save. The picker can still offer valid siblings.
        signal.throwIfAborted();
        if (!onInvalid) throw error;
        onInvalid();
      }
      if (!topLevelOnly) await visit(node.items, path);
    }
  }
  await visit(roots, []);
  return rows;
}

export function readPageBookmarks(bytes: Uint8Array, signal: AbortSignal) {
  return withPdfFile(bytes, (pdf) => resolvePageBookmarks(pdf, signal), signal);
}

/** The chapter preview needs only direct, top-level destinations in the current PDF. */
export function readChapterOutline(bytes: Uint8Array, signal: AbortSignal) {
  return withPdfFile(
    bytes,
    async (pdf) => {
      let partial = false;
      const roots = await resolvePageBookmarks(
        pdf,
        signal,
        () => {
          partial = true;
        },
        true,
      );
      const plan = chapterSplitPlan(
        roots.filter((row) => !row.originalTarget),
        pdf.numPages,
      );
      return { plan, partial };
    },
    signal,
  );
}

export function readPageNavigation(bytes: Uint8Array, signal: AbortSignal) {
  return withPdfFile(
    bytes,
    async (pdf) => {
      let invalidBookmark = false;
      const [labels, outline] = await Promise.allSettled([
        pdf.getPageLabels(),
        resolvePageBookmarks(pdf, signal, () => {
          invalidBookmark = true;
        }),
      ]);
      signal.throwIfAborted();
      return {
        labels: labels.status === "fulfilled" ? (labels.value ?? []) : [],
        bookmarks:
          outline.status === "fulfilled"
            ? outline.value
                .filter((row) => !row.originalTarget && row.title.trim())
                .map(({ title, page }) => ({ title, page }))
            : [],
        partial: invalidBookmark || labels.status === "rejected" || outline.status === "rejected",
      };
    },
    signal,
  );
}
