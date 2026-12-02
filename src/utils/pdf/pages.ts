/**
 * Structural page operations: merge, multi-part split, and the unified
 * Organize-Pages assembly engine (reorder / rotate / duplicate / delete / insert
 * blanks all flow through `assemblePdf`).
 */

import { prepareDetailLinkCopy } from "./links.ts";
import { PDFDocument, PDFName, degrees, type PDFPage } from "@pdfme/pdf-lib";

/** Sequence two scan stacks, keeping every unpaired page in scan order. */
export function alternateScanPages(fronts: number, backs: number, reverseBacks: boolean) {
  const plan: { side: 0 | 1; page: number }[] = [];
  for (let i = 0; i < Math.max(fronts, backs); i++) {
    if (i < fronts) plan.push({ side: 0, page: i });
    if (i < backs) plan.push({ side: 1, page: reverseBacks ? backs - 1 - i : i });
  }
  return plan;
}

/** Append PDFs in file order, or interleave two single-sided scans. */
export async function mergePdfs(
  files: File[],
  alternate?: { reverseBacks: boolean },
  signal?: AbortSignal,
): Promise<Uint8Array> {
  signal?.throwIfAborted();
  if (files.length === 0) throw new Error("At least one PDF file is required to merge.");
  if (alternate && files.length !== 2) throw new Error("Choose two PDFs to alternate pages.");
  const merged = await PDFDocument.create();
  const stacks: PDFPage[][] = [];

  for (const file of files) {
    signal?.throwIfAborted();
    const bytes = await file.arrayBuffer();
    signal?.throwIfAborted();
    const pdf = await PDFDocument.load(bytes);
    signal?.throwIfAborted();
    const restoreLinks = prepareDetailLinkCopy(pdf);
    const pages = await merged.copyPages(pdf, pdf.getPageIndices());
    signal?.throwIfAborted();
    restoreLinks(pages.map((page, index) => ({ page, index })));
    if (alternate) stacks.push(pages);
    else for (const page of pages) merged.addPage(page);
  }
  if (alternate) {
    for (const entry of alternateScanPages(
      stacks[0].length,
      stacks[1].length,
      alternate.reverseBacks,
    ))
      merged.addPage(stacks[entry.side][entry.page]);
  }
  return merged.save();
}

/**
 * Split a PDF into multiple parts in a single pass.
 *
 * Parses the source document exactly once, then copies the page ranges for
 * each part — an N-part split parses the source once rather than N times.
 *
 * @param file - The source PDF.
 * @param parts - One array of 0-based page indices per output part, in order.
 * @returns One PDF (as bytes) per part, in the same order as `parts`.
 */
export async function splitPdfIntoParts(
  file: File,
  parts: number[][],
  signal?: AbortSignal,
): Promise<Uint8Array[]> {
  signal?.throwIfAborted();
  const arrayBuffer = await file.arrayBuffer();
  const source = await PDFDocument.load(arrayBuffer);
  const pageCount = source.getPageCount();
  const restoreLinks = prepareDetailLinkCopy(source);
  const out: Uint8Array[] = [];
  for (const indices of parts) {
    signal?.throwIfAborted();
    const valid = indices.filter((i) => i >= 0 && i < pageCount);
    if (valid.length === 0) throw new Error("No valid pages selected.");
    const result = await PDFDocument.create();
    const copied = await result.copyPages(source, valid);
    restoreLinks(copied.map((page, i) => ({ page, index: valid[i] })));
    for (const page of copied) result.addPage(page);
    out.push(await result.save());
  }
  return out;
}

// ── Organize Pages — unified page assembly ───────────────────────

/** One page in an Organize-Pages assembly plan. */
export interface AssembleOp {
  /** `"page"` copies an existing page; `"blank"` inserts an empty page. */
  kind: "page" | "blank";
  /** Index into the `sources` array — required for `kind: "page"`. */
  sourceIndex?: number;
  /** 0-based page index within that source — required for `kind: "page"`. */
  pageIndex?: number;
  /** Clockwise rotation in degrees to add on top of the page's own rotation. */
  rotation?: number;
  /** Blank-page width in points (defaults to US Letter). */
  width?: number;
  /** Blank-page height in points (defaults to US Letter). */
  height?: number;
}

/**
 * Assemble a new PDF from an ordered plan of page operations.
 *
 * This is the engine behind the Organize Pages tool: a single pass that
 * reorders, rotates, duplicates, deletes (by omission), inserts blanks,
 * and splices pages drawn from several source PDFs — all expressed as a
 * flat list of {@link AssembleOp}s in final output order.
 *
 * Each `page` op copies its source page fresh, so the same source page
 * can appear multiple times (duplication) and in any order. Source
 * documents are loaded lazily and at most once. Like merge/reorder, the
 * output is rebuilt from page content, so catalog-level extras
 * (bookmarks, form registration) do not carry over.
 *
 * @param sources - Raw bytes of every source PDF referenced by the plan.
 * @param ops - The output pages, in order.
 * @param preserveCatalog - Keep the source catalog when an edit retains every page exactly once.
 * @returns The assembled PDF bytes.
 */
export async function assemblePdf(
  sources: Uint8Array[],
  ops: AssembleOp[],
  preserveCatalog = false,
): Promise<Uint8Array> {
  if (ops.length === 0) {
    throw new Error("Nothing to assemble — the document has no pages.");
  }

  const out = await PDFDocument.create();
  const loaded: (PDFDocument | undefined)[] = Array.from({ length: sources.length });
  const getSource = async (i: number): Promise<PDFDocument> => {
    const existing = loaded[i];
    if (existing) return existing;
    const doc = await PDFDocument.load(sources[i], {
      updateMetadata: false,
      throwOnInvalidObject: false,
      ignoreEncryption: true,
    });
    loaded[i] = doc;
    return doc;
  };

  const norm = (deg: number) => ((deg % 360) + 360) % 360;

  // An in-place permutation keeps the original page references, form registration,
  // outline destinations and attachments. Extraction deliberately creates a separate document.
  if (
    preserveCatalog &&
    sources.length === 1 &&
    ops.every((op) => op.kind === "page" && op.sourceIndex === 0)
  ) {
    const source = await getSource(0);
    const pages = source.getPages();
    const order = ops.map((op) => op.pageIndex);
    if (
      order.length === pages.length &&
      new Set(order).size === pages.length &&
      order.every((i) => i !== undefined && Number.isInteger(i) && i >= 0 && i < pages.length)
    ) {
      const reordered = order.some((i, pos) => i !== pos);
      if (reordered) {
        // Materialize inherited resources and boxes before moving leaves between parents.
        for (const page of pages) {
          for (const key of [
            PDFName.Resources,
            PDFName.MediaBox,
            PDFName.CropBox,
            PDFName.Rotate,
          ]) {
            const inherited = page.node.getInheritableAttribute(key);
            if (inherited) page.node.set(key, inherited);
          }
        }
        for (let i = pages.length - 1; i >= 0; i--) source.removePage(i);
      }
      for (const op of ops) {
        const page = pages[op.pageIndex!];
        if (op.rotation) page.setRotation(degrees(norm(page.getRotation().angle + op.rotation)));
        if (reordered) source.addPage(page);
      }
      return source.save();
    }
  }
  const linkCopies = new Map<
    PDFDocument,
    {
      restore: ReturnType<typeof prepareDetailLinkCopy>;
      copies: { page: PDFPage; index: number }[];
    }
  >();
  for (const op of ops) {
    if (op.kind === "blank") {
      const page = out.addPage([op.width ?? 612, op.height ?? 792]);
      if (op.rotation) page.setRotation(degrees(norm(op.rotation)));
    } else {
      // Validate indices rather than coercing a malformed op to source 0 / page
      // 0 — that would silently splice the wrong page into the output.
      if (
        op.sourceIndex == null ||
        op.sourceIndex < 0 ||
        op.sourceIndex >= sources.length ||
        op.pageIndex == null ||
        op.pageIndex < 0
      ) {
        throw new Error("Malformed assembly plan: page op has an invalid source or page index.");
      }
      const src = await getSource(op.sourceIndex);
      if (op.pageIndex >= src.getPageCount()) {
        throw new Error("Malformed assembly plan: page index out of range.");
      }
      let batch = linkCopies.get(src);
      if (!batch) {
        batch = { restore: prepareDetailLinkCopy(src), copies: [] };
        linkCopies.set(src, batch);
      }
      const [page] = await out.copyPages(src, [op.pageIndex]);
      batch.copies.push({ page, index: op.pageIndex });
      if (op.rotation) {
        page.setRotation(degrees(norm(page.getRotation().angle + op.rotation)));
      }
      out.addPage(page);
    }
  }

  for (const { restore, copies } of linkCopies.values()) restore(copies);
  return out.save();
}
