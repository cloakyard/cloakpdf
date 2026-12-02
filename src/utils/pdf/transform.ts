/**
 * Raster- and geometry-based page transforms: compression, grayscale,
 * images-to-PDF, N-up, and crop/uncrop.
 */

import { prepareDetailLinkCopy } from "./links.ts";
import { visiblePageGeometry, visibleRectToPdf } from "./page-geometry.ts";
import {
  PDFArray,
  PDFDict,
  PDFDocument,
  type PDFPage,
  PDFName,
  PDFRawStream,
  PDFRef,
  rgb,
} from "@pdfme/pdf-lib";
import type { CropMargins } from "../../types.ts";
import {
  canvasToImageBytes,
  decodeImageToPngBytes,
  withPdfFile,
  withRasterPage,
} from "./raster.ts";

/**
 * Below this lossless byte weight, rasterising a page can't plausibly beat
 * copying it through (a rasterised Letter page rarely encodes under ~30-90 KB),
 * so such pages skip the render entirely. Heavier pages get rendered and kept
 * only if the JPEG actually comes out smaller (see {@link compressPdf}).
 */
const COMPRESS_RENDER_GATE_BYTES = 50 * 1024;

/**
 * Sum the lossless byte weight a page contributes: its content stream(s), the
 * image/form XObjects it references, and any Type3 font glyph programs
 * (CharProcs). This is what rasterising would replace, so it's the bar a page's
 * JPEG must beat to be worth rasterising. Shared resources are counted per page
 * (a slight over-count), which only biases toward rasterising heavy pages — the
 * per-page and whole-document guards keep that honest.
 */
function pageLosslessWeight(doc: PDFDocument, page: PDFPage): number {
  const ctx = doc.context;
  let weight = 0;
  const seen = new Set<string>();
  const addStream = (v: unknown): void => {
    let obj = v;
    if (v instanceof PDFRef) {
      if (seen.has(v.tag)) return;
      seen.add(v.tag);
      obj = ctx.lookup(v);
    }
    if (obj instanceof PDFRawStream) weight += obj.contents.length;
  };
  const resolveDict = (dict: PDFDict, key: string): unknown => {
    const v = dict.get(PDFName.of(key));
    return v instanceof PDFRef ? ctx.lookup(v) : v;
  };

  // Content stream(s) — a single stream or an array of them.
  const contents = resolveDict(page.node, "Contents");
  if (contents instanceof PDFRawStream) weight += contents.contents.length;
  else if (contents instanceof PDFArray) for (const e of contents.asArray()) addStream(e);

  const res = resolveDict(page.node, "Resources");
  if (res instanceof PDFDict) {
    const xobjects = resolveDict(res, "XObject");
    if (xobjects instanceof PDFDict) for (const [, v] of xobjects.entries()) addStream(v);
    const fonts = resolveDict(res, "Font");
    if (fonts instanceof PDFDict) {
      for (const [, fv] of fonts.entries()) {
        const fontDict = fv instanceof PDFRef ? ctx.lookup(fv) : fv;
        if (fontDict instanceof PDFDict) {
          const charProcs = resolveDict(fontDict, "CharProcs");
          if (charProcs instanceof PDFDict) for (const [, pv] of charProcs.entries()) addStream(pv);
        }
      }
    }
  }
  return weight;
}

/**
 * Compress a PDF, picking the best strategy *per page* by measured bytes:
 *
 *  - **Light pages** (lossless weight under {@link COMPRESS_RENDER_GATE_BYTES})
 *    are copied through losslessly without even rendering — rasterising them
 *    couldn't win. Selectable text is preserved.
 *  - **Heavy pages** (scans, photo pages, Type3-font / vector-dense pages) are
 *    rendered to a JPEG and kept **only if that JPEG is smaller** than the
 *    page's lossless weight; otherwise the page is copied through too. This is
 *    the big win on scanned and image-heavy documents.
 *
 * The structural rebuild itself (a single `copyPages` into a fresh doc, saved
 * with object streams) drops unreachable objects and dedupes shared resources,
 * reclaiming ~15-25% on typical text PDFs with no quality loss.
 *
 * The render `scale` for rasterised pages is pure supersampling — the output
 * page is sized at its original physical dimensions, so `scale` only sets the JPEG's pixel
 * count. More pixels → bigger JPEG. Higher compression therefore renders at a
 * *lower* scale (fewer pixels, also faster + less memory). The level also tunes
 * how aggressively pages rasterise: bigger JPEGs at `low` clear fewer pages'
 * weight bars, so more text is kept; smaller JPEGs at `high` rasterise more.
 *
 * Quality presets (apply to rasterised pages):
 *   - `low`    → scale 2.0×, JPEG quality 82% (sharpest, lightest drop)
 *   - `medium` → scale 1.5×, JPEG quality 68% (balanced)
 *   - `high`   → scale 1.0×, JPEG quality 50% (smallest, softest)
 *
 * As a final guard the result is compared against the source: if the rebuild
 * didn't actually shrink the file (already-optimised input), the original bytes
 * are returned untouched rather than a larger "compressed" file.
 *
 * @param file - The PDF file to compress.
 * @param quality - Compression preset: "low", "medium", or "high".
 * @returns Compressed PDF bytes (or the original bytes if no gain was possible).
 */
export async function compressPdf(
  file: File,
  quality: "low" | "medium" | "high" = "medium",
  onProgress?: (rendered: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  const qualitySettings = {
    low: { scale: 2.0, jpegQuality: 0.82 },
    medium: { scale: 1.5, jpegQuality: 0.68 },
    high: { scale: 1.0, jpegQuality: 0.5 },
  };

  const { scale, jpegQuality } = qualitySettings[quality];

  signal?.throwIfAborted();
  const original = await file.arrayBuffer();
  const srcLib = await PDFDocument.load(original, {
    updateMetadata: false,
    throwOnInvalidObject: false,
    ignoreEncryption: true,
  });
  signal?.throwIfAborted();
  const srcPages = srcLib.getPages();
  const total = srcPages.length;
  const weights = srcPages.map((page) => pageLosslessWeight(srcLib, page));
  const rasterJpeg = new Map<number, { bytes: Uint8Array; width: number; height: number }>();
  // Text-only PDFs need no second parser, worker, or private copy of the file.
  if (srcLib.isEncrypted || weights.some((weight) => weight >= COMPRESS_RENDER_GATE_BYTES)) {
    await withPdfFile(
      original.slice(0),
      async (pdf) => {
        for (const [index, weight] of weights.entries()) {
          if (weight < COMPRESS_RENDER_GATE_BYTES) continue;
          await withRasterPage(
            pdf,
            index + 1,
            scale,
            async ({ canvas, width, height }) => {
              const bytes = await canvasToImageBytes(canvas, "image/jpeg", jpegQuality, signal);
              if (bytes.byteLength < weight) rasterJpeg.set(index, { bytes, width, height });
            },
            { signal },
          );
        }
      },
      signal,
    );
  }

  const newPdf = await PDFDocument.create();
  // --- Phase 2: copy ALL lossless pages in a SINGLE copyPages call. ---
  // One call dedupes shared resources (fonts) and drops unreachable objects;
  // copying per-page instead re-embeds shared fonts and bloats the output 4-5×.
  const losslessIdx: number[] = [];
  for (let i = 0; i < total; i++) if (!rasterJpeg.has(i)) losslessIdx.push(i);
  const restoreLinks = prepareDetailLinkCopy(srcLib);
  const copied = losslessIdx.length ? await newPdf.copyPages(srcLib, losslessIdx) : [];
  const copiedByIndex = new Map<number, (typeof copied)[number]>();
  losslessIdx.forEach((idx, k) => copiedByIndex.set(idx, copied[k]));

  // --- Phase 3: assemble the output in original page order. ---
  for (let i = 0; i < total; i++) {
    signal?.throwIfAborted();
    const lossless = copiedByIndex.get(i);
    if (lossless) {
      newPdf.addPage(lossless);
    } else {
      const jpeg = rasterJpeg.get(i);
      if (!jpeg) throw new Error(`Missing rasterised page ${i + 1}`);
      const image = await newPdf.embedJpg(jpeg.bytes);
      // Draw into a page sized at the original dimensions (in PDF points).
      const newPage = newPdf.addPage([jpeg.width, jpeg.height]);
      newPage.drawImage(image, {
        x: 0,
        y: 0,
        width: jpeg.width,
        height: jpeg.height,
      });
    }
    onProgress?.(i + 1, total);
    await new Promise((r) => setTimeout(r, 0));
  }

  signal?.throwIfAborted();
  restoreLinks(
    newPdf.getPages().map((page, index) => ({ page, index, rasterized: rasterJpeg.has(index) })),
  );
  const compressed = await newPdf.save({ useObjectStreams: true });
  signal?.throwIfAborted();
  return compressed.byteLength >= file.size ? new Uint8Array(original) : compressed;
}

/**
 * Convert all pages of a PDF to grayscale.
 *
 * Each page is rendered at 2× via PDF.js, its pixels are converted to
 * grayscale using the standard luminance formula (Y = 0.299R + 0.587G +
 * 0.114B), and then re-embedded as a PNG in a new pdf-lib document.
 * PNG is used (rather than JPEG) to avoid compression artefacts on text.
 *
 * @param file - The PDF file to convert.
 * @returns Grayscale PDF bytes.
 */
export async function grayscalePdf(
  file: File,
  onProgress?: (rendered: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  return withPdfFile(
    file,
    async (pdf) => {
      const newPdf = await PDFDocument.create();
      for (let i = 1; i <= pdf.numPages; i++) {
        const raster = await withRasterPage(
          pdf,
          i,
          2,
          async ({ canvas, ctx, width, height }) => {
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const pixels = imageData.data;
            for (let p = 0; p < pixels.length; p += 4) {
              const gray = Math.round(
                0.299 * pixels[p] + 0.587 * pixels[p + 1] + 0.114 * pixels[p + 2],
              );
              pixels[p] = pixels[p + 1] = pixels[p + 2] = gray;
            }
            ctx.putImageData(imageData, 0, 0);
            return {
              bytes: await canvasToImageBytes(canvas, "image/png", undefined, signal),
              width,
              height,
            };
          },
          { signal, readPixels: true },
        );
        signal?.throwIfAborted();
        const image = await newPdf.embedPng(raster.bytes);
        const { width, height } = raster;
        newPdf.addPage([width, height]).drawImage(image, { x: 0, y: 0, width, height });
        onProgress?.(i, pdf.numPages);
        await new Promise((r) => setTimeout(r, 0));
      }
      signal?.throwIfAborted();
      return newPdf.save({ useObjectStreams: true });
    },
    signal,
  );
}

/**
 * Convert one or more image files (PNG / JPEG / WebP) into a single PDF.
 *
 * Each image is placed on its own page. When `pageSize` is "a4" or "letter",
 * the image is scaled to fit within the standard page dimensions while
 * preserving its aspect ratio and centred on the page. When "fit" is
 * selected, the page dimensions match the image exactly.
 *
 * @param images - Array of image File objects (PNG, JPEG, or WebP).
 * @param pageSize - Target page size: "a4" (595×842pt), "letter" (612×792pt), or "fit".
 * @param onProgress - Optional callback invoked with (completed, total) after each image.
 * @returns PDF bytes containing all images, one per page.
 */
export async function imagesToPdf(
  images: File[],
  pageSize: "a4" | "letter" | "fit" = "a4",
  onProgress?: (completed: number, total: number) => void,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  signal?.throwIfAborted();
  const pdf = await PDFDocument.create();

  const pageDimensions: Record<string, [number, number]> = {
    a4: [595.28, 841.89],
    letter: [612, 792],
  };

  for (let i = 0; i < images.length; i++) {
    signal?.throwIfAborted();
    const imageFile = images[i];

    // pdf-lib embeds PNG and JPEG directly. WebP (and any other format the
    // dropzone accepts) isn't natively embeddable, so decode it to PNG via a
    // canvas first — the tool advertises WebP, so honour it instead of
    // throwing at Create-PDF time.
    let image: Awaited<ReturnType<typeof pdf.embedPng>>;
    const jpeg = imageFile.type === "image/jpeg" || imageFile.type === "image/jpg";
    if (imageFile.type === "image/png" || jpeg) {
      const bytes = await imageFile.arrayBuffer();
      signal?.throwIfAborted();
      image = jpeg ? await pdf.embedJpg(bytes) : await pdf.embedPng(bytes);
    } else {
      const png = await decodeImageToPngBytes(imageFile, signal);
      signal?.throwIfAborted();
      image = await pdf.embedPng(png);
    }
    signal?.throwIfAborted();

    let pageWidth: number;
    let pageHeight: number;

    if (pageSize === "fit") {
      pageWidth = image.width;
      pageHeight = image.height;
    } else {
      [pageWidth, pageHeight] = pageDimensions[pageSize];
    }

    const page = pdf.addPage([pageWidth, pageHeight]);

    // Scale image to fit within page while maintaining aspect ratio
    const scale = Math.min(pageWidth / image.width, pageHeight / image.height);
    const scaledWidth = image.width * scale;
    const scaledHeight = image.height * scale;

    page.drawImage(image, {
      x: (pageWidth - scaledWidth) / 2,
      y: (pageHeight - scaledHeight) / 2,
      width: scaledWidth,
      height: scaledHeight,
    });

    onProgress?.(i + 1, images.length);
    // Yield so the main thread can paint progress between (often multi-MB) images.
    if (globalThis.scheduler?.yield) await globalThis.scheduler.yield();
    else await new Promise((resolve) => setTimeout(resolve, 0));
  }

  signal?.throwIfAborted();
  return pdf.save();
}

/** The N-up arrangements: fixed grids, plus saddle-stitch booklet imposition. */
export type NupLayout = "2x1" | "1x2" | "2x2" | "3x3" | "booklet";

export interface NupOptions {
  /** Draw a dashed centre fold line + corner trim ticks on each booklet sheet
   *  to guide folding and trimming. Ignored for the fixed grids. */
  cropMarks?: boolean;
}

/**
 * Saddle-stitch booklet imposition order for `pageCount` pages.
 *
 * Returns the 0-based source page indices in the sequence they are placed into
 * the 2-up cells (left, then right, for each printed side), padded with `-1`
 * blank leaves so the count is a multiple of 4. Printing the result
 * double-sided (flip on the short edge) and folding the stack in half yields
 * the pages in reading order. Shared with the print preview.
 *
 * For an 8-page document the (1-based) side order is 8|1, 2|7, 6|3, 4|5.
 */
export function bookletOrder(pageCount: number): number[] {
  const P = Math.max(4, Math.ceil(pageCount / 4) * 4);
  const order: number[] = [];
  for (let k = 0; k < P / 2; k++) {
    // Sides alternate which source page sits on the left of the spread.
    const left = k % 2 === 0 ? P - k : k + 1;
    const right = k % 2 === 0 ? k + 1 : P - k;
    order.push(left - 1, right - 1); // 1-based spec → 0-based indices
  }
  // Padding leaves (index ≥ real page count) print as blanks.
  return order.map((i) => (i >= pageCount ? -1 : i));
}

/** Draw a dashed centre fold line and small corner trim ticks on a booklet
 *  sheet — printer's marks that help fold down the middle and trim square. */
function drawBookletMarks(page: ReturnType<PDFDocument["addPage"]>, w: number, h: number): void {
  const gray = rgb(0.55, 0.55, 0.55);
  // Centre fold line (dashed), full height.
  page.drawLine({
    start: { x: w / 2, y: 0 },
    end: { x: w / 2, y: h },
    thickness: 0.5,
    color: gray,
    dashArray: [3, 3],
  });
  // L-shaped trim ticks just inside each corner.
  const t = 12;
  const corners: Array<[number, number, number, number]> = [
    [0, 0, 1, 1],
    [w, 0, -1, 1],
    [0, h, 1, -1],
    [w, h, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    page.drawLine({
      start: { x: cx, y: cy },
      end: { x: cx + sx * t, y: cy },
      thickness: 0.5,
      color: gray,
    });
    page.drawLine({
      start: { x: cx, y: cy },
      end: { x: cx, y: cy + sy * t },
      thickness: 0.5,
      color: gray,
    });
  }
}

/**
 * Arrange multiple PDF pages onto single sheets — fixed N-up grids or a
 * saddle-stitch booklet.
 *
 * Each output sheet has the visible physical dimensions of the first source page; source
 * pages are scaled to fit their cell, preserving aspect ratio (letterboxed).
 * `"booklet"` reorders + pads the pages (see {@link bookletOrder}) and lays them
 * 2-up so the printed, folded stack reads in order — with optional fold/trim
 * marks via `options.cropMarks`.
 *
 * @param file - The source PDF file.
 * @param layout - "2x1", "1x2", "2x2", "3x3", or "booklet".
 * @param options - Booklet print-mark options.
 * @returns A new PDF with pages arranged in the chosen layout.
 */
export async function nupPages(
  file: File,
  layout: NupLayout,
  options: NupOptions = {},
): Promise<Uint8Array> {
  const arrayBuffer = await file.arrayBuffer();
  const source = await PDFDocument.load(arrayBuffer);
  const result = await PDFDocument.create();

  const pageCount = source.getPageCount();
  if (pageCount === 0) throw new Error("The PDF has no pages.");

  // Printed sheets keep widget appearances, not editable form fields.
  source.getForm().flatten({ updateFieldAppearances: false });
  const geometries = source.getPages().map(visiblePageGeometry);
  const { width: outW, height: outH } = geometries[0];
  const embeddedPages = await Promise.all(
    source.getPages().map(async (page, i) => {
      // Empty pages have no stream to embed, but still occupy their layout cell.
      if (!page.node.Contents()) return null;
      const { width, height, matrix } = geometries[i];
      const box = visibleRectToPdf(page, { x: 0, y: 0, width, height });
      const [a, b, c, d, e, f] = matrix;
      const det = a * d - b * c;
      // The source XObject clips in raw PDF space, then maps into visible points.
      // This preserves vectors, CropBox offsets, saved rotation and UserUnit.
      return result.embedPage(
        page,
        {
          left: box.x,
          bottom: box.y,
          right: box.x + box.width,
          top: box.y + box.height,
        },
        [d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det],
      );
    }),
  );
  const isBooklet = layout === "booklet";
  const [cols, rows] = isBooklet ? [2, 1] : layout.split("x").map(Number);
  const order = isBooklet ? bookletOrder(pageCount) : source.getPageIndices();
  const perSheet = cols * rows;
  const cellW = outW / cols;
  const cellH = outH / rows;
  for (let start = 0; start < order.length; start += perSheet) {
    const outPage = result.addPage([outW, outH]);
    for (let slot = 0; slot < perSheet; slot++) {
      const srcIdx = order[start + slot];
      const embedded = embeddedPages[srcIdx];
      if (!embedded) continue;
      const { width: pw, height: ph } = geometries[srcIdx];
      const scale = Math.min(cellW / pw, cellH / ph);
      const x = (slot % cols) * cellW + (cellW - pw * scale) / 2;
      const y = outH - (Math.floor(slot / cols) + 1) * cellH + (cellH - ph * scale) / 2;
      // EmbeddedPage.width/height describe its raw box, before its Matrix.
      outPage.drawPage(embedded, { x, y, xScale: scale, yScale: scale });
    }
    if (isBooklet && options.cropMarks) drawBookletMarks(outPage, outW, outH);
  }

  return result.save();
}

/** Trim margins from the current visible page, including saved rotation and
 * CropBox offsets. Margins are physical points; repeated crops trim further.
 * Invalid/empty requests leave the page unchanged and are excluded from the count. */
export async function cropPagesIndividual(
  file: File,
  marginsByIndex: Map<number, CropMargins>,
): Promise<{ bytes: Uint8Array; croppedCount: number }> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFDocument.load(arrayBuffer);
  const pages = pdf.getPages();
  let croppedCount = 0;
  for (const [index, m] of marginsByIndex) {
    const page = pages[index];
    if (!page) continue;
    if (Object.values(m).some((value) => !Number.isFinite(value) || value < -1e-7)) continue;
    // Fraction arithmetic can produce a tiny negative margin at a page edge.
    const left = Math.max(0, m.left),
      right = Math.max(0, m.right);
    const top = Math.max(0, m.top),
      bottom = Math.max(0, m.bottom);
    const { width, height } = visiblePageGeometry(page);
    const w = width - left - right;
    const h = height - top - bottom;
    if (w > 0 && h > 0) {
      const box = visibleRectToPdf(page, { x: left, y: bottom, width: w, height: h });
      page.setCropBox(box.x, box.y, box.width, box.height);
      croppedCount++;
    }
  }
  return { bytes: await pdf.save(), croppedCount };
}
