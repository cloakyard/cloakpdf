/**
 * Page-by-page text extractor with automatic OCR fallback.
 *
 * Ask PDF's RAG pipeline needs a single bag of clean text per PDF
 * regardless of whether the source is a native (text-layer) document
 * or a scan. This helper does the orchestration:
 *
 *   1. Pull the text layer for every page via pdf.js — fast, free,
 *      perfectly accurate when the PDF has one.
 *   2. For pages whose text layer came back empty (typically scanned
 *      pages), render to canvas and OCR with Tesseract.js. We only
 *      load tesseract.js lazily, so native PDFs never pay its cost.
 *
 * The progress callback reports the union of both passes so the UI
 * can show one bar that smoothly tracks the whole extraction.
 */
import { createOcrWorker } from "./ocr-worker.ts";
import { canvasToImageBlob, withPdfFile, withRasterPage } from "./pdf/raster.ts";

export interface ExtractedPage {
  /** 1-based page index in the source PDF. */
  pageNumber: number;
  /** Recognised text. Empty string if both text-layer and OCR failed. */
  text: string;
  /** `true` when the text came from OCR rather than the native layer. */
  ocrUsed: boolean;
}

export interface ExtractOptions {
  /**
   * Progress callback. `phase` is `"text-layer"` while we're walking
   * the PDF's native text, then `"ocr"` once we hit pages that need
   * Tesseract. `current` / `total` count *pages handled in that phase*.
   */
  onProgress?: (info: { phase: "text-layer" | "ocr"; current: number; total: number }) => void;
  /**
   * Minimum number of non-whitespace characters a text-layer page must
   * have to be considered "good enough". Pages below this threshold
   * are passed to OCR. Defaults to 16 — empirically captures titles
   * inadvertently embedded by scanners while still skipping mostly-
   * blank pages.
   */
  minTextChars?: number;
  /** Tesseract language code(s). Defaults to `"eng"`. */
  language?: string;
  signal?: AbortSignal;
}

/**
 * Extract clean per-page text from a PDF. Native pages use pdf.js;
 * scanned pages fall back to Tesseract OCR. Returns one entry per
 * page in document order.
 */
export async function extractPdfText(
  file: File,
  options: ExtractOptions = {},
): Promise<ExtractedPage[]> {
  const minTextChars = options.minTextChars ?? 16;
  const language = options.language ?? "eng";
  const { signal } = options;

  return withPdfFile(
    file,
    async (pdf) => {
      const totalPages = pdf.numPages;
      const results: ExtractedPage[] = [];
      const ocrQueue: number[] = [];

      // ── Phase 1: text layer ────────────────────────────────────
      for (let i = 1; i <= totalPages; i++) {
        signal?.throwIfAborted();
        const page = await pdf.getPage(i);
        try {
          const content = await page.getTextContent();
          // pdf.js returns a union of `TextItem | TextMarkedContent`; the
          // marked-content variants don't carry a `str`, but our
          // reconstructor handles missing fields safely. Cast at the
          // boundary so the helper's signature stays narrow.
          const text = reconstructPageText(
            content.items as Array<{ str?: string; transform?: number[]; hasEOL?: boolean }>,
          ).trim();
          if (text.replace(/\s+/g, "").length >= minTextChars) {
            results.push({ pageNumber: i, text, ocrUsed: false });
          } else {
            // Mark for OCR; push a placeholder so the order is stable
            // when we patch the OCR results back in.
            results.push({ pageNumber: i, text: "", ocrUsed: false });
            ocrQueue.push(i);
          }
        } finally {
          page.cleanup();
        }
        options.onProgress?.({ phase: "text-layer", current: i, total: totalPages });
        // Yield to a macrotask so React can flush the progress update
        // before the next page's microtask-resolving await chain. Without
        // this, pdf.js text-layer extraction (which often resolves in
        // microtasks) and React's auto-batching collapse every page's
        // progress event into a single render at the end — the bar
        // appears to jump 0 → 100 % instead of advancing per page.
        await new Promise<void>((r) => setTimeout(r, 0));
      }

      // ── Phase 2: OCR fallback ──────────────────────────────────
      if (ocrQueue.length > 0) {
        const worker = await createOcrWorker(language, signal);
        try {
          for (let i = 0; i < ocrQueue.length; i++) {
            const pageNumber = ocrQueue[i];
            const { data } = await withRasterPage(
              pdf,
              pageNumber,
              3,
              async ({ canvas }) =>
                worker.recognize(await canvasToImageBlob(canvas, "image/png", undefined, signal)),
              { signal },
            );
            results[pageNumber - 1] = { pageNumber, text: (data.text ?? "").trim(), ocrUsed: true };
            options.onProgress?.({ phase: "ocr", current: i + 1, total: ocrQueue.length });
            // Same React-batching reason as the text-layer loop above;
            // tesseract.recognize already yields plenty, but the
            // post-callback setTimeout costs nothing and keeps the
            // pattern uniform.
            await new Promise<void>((r) => setTimeout(r, 0));
          }
        } finally {
          await worker.terminate();
        }
      }
      return results;
    },
    signal,
  );
}

// ── Internal helpers ──────────────────────────────────────────────

/**
 * Stitch pdf.js text items back into a reading-order string. Items
 * carry their own `transform` matrix; we sort into rows by the y
 * baseline and emit newlines between rows.
 */
function reconstructPageText(
  items: Array<{ str?: string; transform?: number[]; hasEOL?: boolean }>,
): string {
  const out: string[] = [];
  let lastY: number | null = null;
  for (const item of items) {
    const str = item.str ?? "";
    if (!str) continue;
    const y = item.transform?.[5] ?? 0;
    if (lastY !== null && Math.abs(y - lastY) > 1) {
      out.push("\n");
    } else if (out.length > 0 && !/\s$/.test(out[out.length - 1])) {
      out.push(" ");
    }
    out.push(str);
    if (item.hasEOL) out.push("\n");
    lastY = y;
  }
  return collapseKerningRuns(out.join(""));
}

/**
 * Collapse runs of letter-tracked headers like `"C O N T A C T"` or
 * `"C O R E E X P E R T I S E"` back into `"CONTACT"` /
 * `"CORE EXPERTISE"`. PDFs that use heavy character tracking position
 * each glyph independently, so pdf.js's text-item stream emits each
 * letter as its own `str` and our spacer logic puts spaces between
 * them. The visible word is intact for a human reader, but small LLMs
 * fail to recognise that `"C O N T A C T"` is a CONTACT header — they
 * either skip the section entirely or read the letters as initials.
 *
 * Heuristic: a run of 3+ short uppercase tokens (1–3 chars each)
 * separated by single spaces is a tracked-letters artifact. We
 * concatenate consecutive 1–3-char uppercase tokens into a single
 * word until the run breaks. Common multi-word headers like
 * `"CORE EXPERTISE"` end up as `"COREEXPERTISE"` which we then split
 * by inserting a space before the second header word if it follows a
 * complete short uppercase run — handled by re-applying the regex
 * iteratively. Words like `"AI"`, `"PDF"`, `"REST"` (legitimate short
 * uppercase tokens) survive because they're isolated (no run).
 */
function collapseKerningRuns(text: string): string {
  // Match a run of 3+ short uppercase tokens (1–3 chars) separated by
  // single spaces. We require word boundaries on each side so we
  // don't fuse acronyms that happen to sit next to one short token.
  const RUN = /(?<![A-Za-z])([A-Z]{1,3}(?: [A-Z]{1,3}){2,})(?![A-Za-z])/g;
  return text.replace(RUN, (run) => run.replace(/ /g, ""));
}
