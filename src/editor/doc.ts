// doc.ts — The canvas editor's document model.
//
// `CanvasDoc` is the single source of truth every tool and the canvas mutate
// through `applyTransform`. It is
// deliberately NON-DESTRUCTIVE: `bytes` is the canonical pdf-lib-writable
// source, and overlay edits live as `objects` (fraction-rect tagged shapes)
// that are burned into bytes only at export. See CLAUDE.md for the rationale
// (history snapshots cheap bytes-by-ref + object deltas, never page rasters).

import { PDFDocument } from "@pdfme/pdf-lib";
import { visiblePageGeometry } from "../utils/pdf/page-geometry.ts";
import { type EraseMode, erasePdf, redactPdf } from "../utils/pdf-operations.ts";
import { renderPagePreviews, revokeThumbnails } from "../utils/pdf-renderer.ts";
import type { FractionRect } from "./types.ts";

/** Re-exported so editor modules revoke thumbnail blob URLs without reaching
 *  into the renderer directly (history eviction, full teardown). */
export { revokeThumbnails };

/** Per-page geometry in physical points of the visible, rotated PDF.js page.
 * Overlay fractions and point-sized tools share this display frame. */
export interface PageMeta {
  index: number;
  widthPt: number;
  heightPt: number;
  /** Transient PDF.js preview cache; undefined while queued, null after a failure. History may repair
   * this field in place without changing the immutable document/geometry. */
  thumbUrl: string | null | undefined;
}

/** Tagged overlay kinds the editor can place on a page. The roster grows as
 *  overlay tools land (M1+); the union is the contract the layers list and the
 *  per-tool dispatch read. */
type CanvasObjectKind =
  | "redaction"
  | "erase"
  | "annotation"
  | "signature"
  | "stamp"
  | "text"
  | "watermark"
  | "pageNumber";

/** Payload for an `erase` overlay object — how the region is flattened at
 *  export. Captured from the Smart-Erase controls when the region is drawn. */
export interface ErasePayload {
  mode: EraseMode;
  /** Pixelate block size as a fraction of the region's smaller dimension. */
  blockFrac: number;
}

/** A 0–255 RGB colour — structurally the editor's `Rgb` (panels/controls). */
export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

/** Payload for a `redaction` overlay object — the box appearance the user
 *  chose, previewed on canvas and burned in at flatten. */
export interface RedactionPayload {
  fill: RgbColor;
  border: RgbColor;
}

/** Default redaction box look: a solid black bar with a red border — the
 *  recognisable, conventional redaction look. The single source of truth the
 *  Redact tool seeds its colour pickers from, so the preview and burn agree.
 *  The fill matches the "Black" colour-picker preset (#1E293B / slate-800) so
 *  the swatch reads as selected at rest; over a page this is visually black and
 *  the box is destructive, fully covering the content beneath either way. */
export const DEFAULT_REDACTION_FILL: RgbColor = { r: 30, g: 41, b: 59 };
export const DEFAULT_REDACTION_BORDER: RgbColor = { r: 220, g: 38, b: 38 };

/** CSS `rgb(...)` string for a colour (for canvas fillStyle / strokeStyle). */
function rgbCss(c: RgbColor): string {
  return `rgb(${c.r}, ${c.g}, ${c.b})`;
}

/** A non-destructive overlay placed on one page. `rect` carries simple
 *  box-shaped marks (redaction, stamp); freeform marks (pen strokes) keep
 *  their geometry in `payload` instead, so `rect` is optional. */
export interface CanvasObject {
  id: string;
  kind: CanvasObjectKind;
  pageIndex: number;
  rect?: FractionRect;
  /** Tool-specific data (the Annotation shape, colour, text, …). Typed per tool. */
  payload?: unknown;
}

/** The in-memory editor document. */
export interface CanvasDoc {
  id: string;
  fileName: string;
  /** Canonical, pdf-lib-writable source of truth. */
  bytes: Uint8Array;
  pageCount: number;
  pages: PageMeta[];
  /** Non-destructive overlay objects across all pages. */
  objects: CanvasObject[];
}

let docSeq = 0;
/** Cheap monotonic id — a sequence counter keeps ids stable and deterministic
 *  within a session (no Math.random / crypto needed). */
export function nextId(prefix = "obj"): string {
  docSeq += 1;
  return `${prefix}-${docSeq.toString(36)}`;
}

interface PreviewOptions {
  progressive?: boolean;
  signal?: AbortSignal;
}

/** Read a dropped file once. The resulting buffer becomes the editor's canonical bytes. */
export async function createDocFromFile(
  file: File,
  onProgress?: (rendered: number, total: number) => void,
  options?: PreviewOptions,
): Promise<CanvasDoc> {
  return buildDoc(new Uint8Array(await file.arrayBuffer()), file.name, onProgress, options);
}

/** Own a private copy of transform output without constructing and rereading a File. */
export function createDocFromBytes(
  bytes: Uint8Array,
  fileName: string,
  onProgress?: (rendered: number, total: number) => void,
  options?: PreviewOptions,
): Promise<CanvasDoc> {
  return buildDoc(bytes.slice(), fileName, onProgress, options);
}

/** Short documents open with every preview ready. Long documents prioritize the
 * active page while preparing the remaining previews in the background. */
async function buildDoc(
  bytes: Uint8Array,
  fileName: string,
  onProgress?: (rendered: number, total: number) => void,
  options?: PreviewOptions,
): Promise<CanvasDoc> {
  options?.signal?.throwIfAborted();
  // The renderer obtains its own transferable buffer. pdf-lib only reads these bytes.
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false });
  options?.signal?.throwIfAborted();
  const deferred = options?.progressive && pdf.getPageCount() > 8;
  const pages: PageMeta[] = pdf.getPages().map((p, index) => {
    const { width, height } = visiblePageGeometry(p);
    return {
      index,
      widthPt: width,
      heightPt: height,
      thumbUrl: deferred ? undefined : null,
    };
  });

  // Valid document bytes survive a preview failure. The editor names missing
  // previews and can rebuild them without reopening the file or losing edits.
  if (!deferred) {
    onProgress?.(0, pages.length);
    try {
      const thumbs = await renderPagePreviews(
        bytes,
        pages.map((p) => p.index),
        onProgress,
        options?.signal,
      );
      for (let i = 0; i < pages.length; i++) pages[i].thumbUrl = thumbs[i] ?? null;
    } catch {
      options?.signal?.throwIfAborted();
      // A readable PDF can still be edited or exported if its preview fails.
    }
  }

  return {
    id: nextId("doc"),
    fileName,
    bytes,
    pageCount: pages.length,
    pages,
    objects: [],
  };
}

/** Wrap the doc's current bytes as a File so the existing `pdf-operations`
 *  writers (which take a File) can run against the live document. */
export function docToFile({ bytes, fileName }: Pick<CanvasDoc, "bytes" | "fileName">): File {
  // File snapshots the view. A worker can transfer file.arrayBuffer() without
  // detaching the editor's bytes, including when the view spans part of a buffer.
  const part =
    bytes.buffer instanceof ArrayBuffer ? (bytes as Uint8Array<ArrayBuffer>) : bytes.slice();
  return new File([part], fileName, { type: "application/pdf" });
}

// ── Deferred destructive flattening ───────────────────────────────────────
//
// Redaction and erase RASTERISE the pages they touch, destroying the text layer
// — so doing it the instant you place a box would stop you searching or
// redacting the rest of that page (the bug this defers). Instead those marks
// live as ordinary overlay objects and are burned in only at export, or just
// before the next byte transform (EditorContext.applyTransform), so they always
// land on the geometry they were drawn on and multiple rounds stay lossless.

/** Overlay kinds that destroy page content when flattened (they rasterise). */
const DESTRUCTIVE_KINDS = new Set<CanvasObjectKind>(["redaction", "erase"]);

/** Editable marks that require an explicit apply before ordinary export. */
export const placedMarkTools = [
  { kind: "annotation", id: "annotate-pdf", label: "annotations" },
  { kind: "signature", id: "signature", label: "signatures" },
  { kind: "stamp", id: "qr-stamp", label: "codes" },
] as const;

export function hasPendingDestructive(doc: CanvasDoc | null): boolean {
  return !!doc && doc.objects.some((o) => DESTRUCTIVE_KINDS.has(o.kind));
}

/** How many redaction / erase marks are still waiting to be burned in — drives
 *  the persistent "N marks pending" indicator so the un-applied destructive
 *  state is visible regardless of which tool is active. */
export function countPendingDestructive(doc: CanvasDoc | null): number {
  return doc ? doc.objects.filter((o) => DESTRUCTIVE_KINDS.has(o.kind)).length : 0;
}

/** The object list minus every destructive mark — used once they've been
 *  burned into the bytes so they aren't double-applied. */
export function withoutDestructive(objects: CanvasObject[]): CanvasObject[] {
  return objects.filter((o) => !DESTRUCTIVE_KINDS.has(o.kind));
}

/**
 * Burn every pending destructive overlay into the document bytes — erase regions
 * first, then redaction boxes — rasterising the affected pages. This is the
 * deferred flatten the editor runs at export (and just before any other byte
 * transform). Returns the doc's own bytes untouched when there are none.
 *
 * Order matters when a page carries BOTH marks: erase runs first so its Fill
 * sampler reads the original page pixels (not a just-burned black redaction box,
 * which would tint the patch dark), and redaction's hard black boxes are laid
 * down last so they always win on any overlap.
 */
export async function flattenDestructiveObjects(
  doc: Pick<CanvasDoc, "bytes" | "objects" | "fileName">,
  signal?: AbortSignal,
): Promise<Uint8Array> {
  signal?.throwIfAborted();
  let bytes = doc.bytes;
  const asFile = () => docToFile({ bytes, fileName: doc.fileName });

  const erases = doc.objects
    .filter((o) => o.kind === "erase" && o.rect)
    .map((o) => {
      const r = o.rect as FractionRect;
      const p = (o.payload ?? {}) as Partial<ErasePayload>;
      return {
        pageIndex: o.pageIndex,
        xPct: r.xPct,
        yPct: r.yPct,
        wPct: r.wPct,
        hPct: r.hPct,
        mode: (p.mode ?? "fill") as EraseMode,
        blockFrac: p.blockFrac,
      };
    });
  if (erases.length > 0) bytes = await erasePdf(asFile(), erases, undefined, signal);

  const redactions = doc.objects
    .filter((o) => o.kind === "redaction" && o.rect)
    .map((o) => {
      const r = o.rect as FractionRect;
      const p = (o.payload ?? {}) as Partial<RedactionPayload>;
      return {
        pageIndex: o.pageIndex,
        xPct: r.xPct,
        yPct: r.yPct,
        wPct: r.wPct,
        hPct: r.hPct,
        fillColor: rgbCss(p.fill ?? DEFAULT_REDACTION_FILL),
        // No payload (legacy mark) → no border, the original pure-black look.
        borderColor: p.border ? rgbCss(p.border) : undefined,
      };
    });
  if (redactions.length > 0) bytes = await redactPdf(asFile(), redactions, undefined, signal);

  return bytes;
}
