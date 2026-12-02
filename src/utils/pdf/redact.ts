/**
 * Destructive redaction — rasterise box-carrying pages and burn the boxes in.
 */

import { prepareDetailLinkCopy } from "./links.ts";
import { PDFDocument } from "@pdfme/pdf-lib";
import { canvasToImageBytes, withPdfFile, withRasterPage } from "./raster.ts";

/** One redaction box, in page fractions, with an optional burned-in appearance.
 *  `fillColor` / `borderColor` are any CSS colour string; defaults keep the
 *  conventional solid-black bar with no border for callers that omit them. */
export interface RedactionRegion {
  pageIndex: number;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  /** Box fill burned into the pixels. Default `#000000`. */
  fillColor?: string;
  /** Box border burned into the pixels. Omit for no border. */
  borderColor?: string;
}

/**
 * Permanently redact regions of a PDF — destructively.
 *
 * A black rectangle drawn on top of a page is NOT a redaction: the text and
 * images underneath survive in the byte stream and are trivially recovered by
 * copy/paste or text extraction. So instead, any page that carries a redaction
 * is **rasterised, has the boxes burned into the pixels, and is rebuilt as an
 * image-only page** — the original text/vectors under (and around) the boxes no
 * longer exist in the output. Pages without redactions are copied through
 * untouched, so they keep their crisp vector text and small size.
 *
 * Box appearance (fill + optional border colour) is per-region so the user's
 * chosen colours burn in exactly as previewed; content destruction is identical
 * regardless of colour (the page is rasterised either way).
 *
 * Trade-off (surfaced in the UI): redacted pages become flattened images —
 * their remaining text is no longer selectable and the file grows. That is the
 * standard, defensible cost of true redaction.
 *
 * Coordinates are fractions (0-1) of page width/height from the top-left.
 *
 * @param file - The source PDF file.
 * @param redactions - Array of redaction regions per page.
 * @returns A new PDF with the redacted areas permanently destroyed.
 */
export async function redactPdf(
  file: File,
  redactions: RedactionRegion[],
  onProgress?: (done: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  signal?.throwIfAborted();
  const arrayBuffer = await file.arrayBuffer();
  const src = await PDFDocument.load(arrayBuffer);
  const pageCount = src.getPageCount();

  // Group redaction rects by page.
  const byPage = new Map<number, typeof redactions>();
  for (const r of redactions) {
    if (r.pageIndex < 0 || r.pageIndex >= pageCount) continue;
    const list = byPage.get(r.pageIndex) ?? [];
    list.push(r);
    byPage.set(r.pageIndex, list);
  }
  if (byPage.size === 0) return src.save();

  const total = byPage.size;
  let done = 0;

  const restoreLinks = prepareDetailLinkCopy(src);
  const out = await PDFDocument.create();
  return withPdfFile(
    arrayBuffer.slice(0),
    async (pdfjsDoc) => {
      for (let i = 0; i < pageCount; i++) {
        signal?.throwIfAborted();
        const rects = byPage.get(i);
        if (!rects) {
          const [copied] = await out.copyPages(src, [i]);
          out.addPage(copied);
          continue;
        }

        const scale = 150 / 72;
        const raster = await withRasterPage(
          pdfjsDoc,
          i + 1,
          scale,
          async ({ canvas, ctx, width, height }) => {
            // Burn the redaction boxes into the pixels, each with its own colours.
            // Snap to whole pixels and round OUTWARD: a fractional fillRect edge gets
            // antialiased, blending the fill with the original pixel beneath and
            // leaving a faint sliver of the redacted content along the border. Over-
            // covering by <1px on each side keeps the redaction opaque to the edge.
            for (const r of rects) {
              const x = Math.max(0, Math.floor(r.xPct * canvas.width));
              const y = Math.max(0, Math.floor(r.yPct * canvas.height));
              const x2 = Math.min(canvas.width, Math.ceil((r.xPct + r.wPct) * canvas.width));
              const y2 = Math.min(canvas.height, Math.ceil((r.yPct + r.hPct) * canvas.height));
              const w = x2 - x;
              const h = y2 - y;
              if (w <= 0 || h <= 0) continue;
              ctx.fillStyle = r.fillColor ?? "#000000";
              ctx.fillRect(x, y, w, h);
              if (r.borderColor) {
                ctx.strokeStyle = r.borderColor;
                ctx.lineWidth = Math.max(1, Math.round(scale)); // ~1 pt at REDACT_DPI
                ctx.strokeRect(x, y, w, h);
              }
            }

            return {
              bytes: await canvasToImageBytes(canvas, "image/jpeg", 0.92, signal),
              width,
              height,
            };
          },
          { signal },
        );
        signal?.throwIfAborted();
        const img = await out.embedJpg(raster.bytes);
        const { width, height } = raster;
        out.addPage([width, height]).drawImage(img, { x: 0, y: 0, width, height });
        onProgress?.(++done, total);
      }
      signal?.throwIfAborted();
      restoreLinks(
        out.getPages().map((page, index) => ({ page, index, rasterized: byPage.has(index) })),
      );
      return out.save();
    },
    signal,
  );
}
