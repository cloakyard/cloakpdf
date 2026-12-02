// OrganizeTool.tsx — The unified page-board tool (overview mode). The Board
// renders an editable grid of every page: drag to reorder, rotate, or mark for
// deletion. The Panel summarises the pending plan, offers quick actions, and
// applies it via `assemblePdf` (one pass, all ops). Because every page op
// reduces to a mutation of `order` + `deleted` + `rotations`, this tool absorbs
// what used to be four separate tools:
//   • Reverse      → reverse the `order` array
//   • Remove-blank → auto-detect near-blank pages, mark them deleted
//   • Extract      → select pages and download a separate copy
//   • (rotate/reorder/delete are the board's native gestures)
// N-up stays separate — it composites pages onto new sheets, not a reorder.
// All working state lives in the namespaced tool slice so the Board (center)
// and Panel (right) share it and it survives re-selection. See CLAUDE.md.

import { ChevronDown, ChevronUp, FileX, Repeat2, RotateCw, Trash2, Undo2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { isLinkObject, remapLink } from "../link-regions.ts";
import { readingRect } from "../../utils/text-select.ts";
import { writePlacedMarks, bakePlacedMarks } from "../placed-marks.ts";
import { downloadPdf, pdfFilename } from "../../utils/file-helpers.ts";
import { parsePageSelection } from "../../utils/page-selection.ts";
import { assemblePdf, type AssembleOp } from "../../utils/pdf-operations.ts";
import { findBlankPages } from "../../utils/pdf-renderer.ts";
import {
  type CanvasDoc,
  type CanvasObject,
  docToFile,
  placedMarkTools,
  flattenDestructiveObjects,
} from "../doc.ts";
import { useEditorActions, useEditorRead, useEditorView, useToolSlice } from "../EditorContext.tsx";
import { PageCollection } from "../PageCollection.tsx";
import { PageThumb } from "../PageThumb.tsx";
import { PrimaryAction } from "./PrimaryAction.tsx";

export const ORGANIZE_ID = "organize-pages";

/**
 * True when the Organize slice holds page changes (reorder / rotate / delete)
 * not yet baked into `doc.bytes` — i.e. "Apply changes" hasn't been pressed.
 * The Export modal reads this to warn that a download would otherwise silently
 * drop them (export builds from the committed bytes, not the pending plan).
 */
export function hasPendingPageChanges(slice: Record<string, unknown>): boolean {
  const order = slice.order as number[] | undefined;
  const rotations = (slice.rotations as Record<number, number> | undefined) ?? {};
  const deleted = (slice.deleted as number[] | undefined) ?? [];
  const reordered = !!order && order.some((v, i) => v !== i);
  const rotated = Object.values(rotations).some((d) => d % 360 !== 0);
  return reordered || rotated || deleted.length > 0;
}

interface GroupMove {
  before: number[];
  after: number[];
  count: number;
  target: number;
  previous?: GroupMove;
}

interface OrganizeState {
  /** Original page indices, in display (output) order. */
  order: number[];
  /** Original page index → extra clockwise rotation in degrees. */
  rotations: Record<number, number>;
  /** Original page indices marked for deletion. */
  deleted: number[];
}

function readState(slice: Record<string, unknown>, pages: CanvasDoc["pages"]): OrganizeState {
  const pageCount = pages.length;
  const order = (slice.order as number[] | undefined) ?? null;
  if (!order || slice.basePages !== pages) {
    return {
      order: Array.from({ length: pageCount }, (_, i) => i),
      rotations: {},
      deleted: [],
    };
  }
  return {
    order,
    rotations: (slice.rotations as Record<number, number>) ?? {},
    deleted: (slice.deleted as number[]) ?? [],
  };
}

// ── Board (center, overview mode) ────────────────────────────────────

export function Board() {
  const { doc } = useEditorRead();
  const view = useEditorView();
  const { patchToolState } = useEditorActions();
  const slice = useToolSlice(ORGANIZE_ID);
  // Drag-to-reorder visual state: the cell being dragged (dim) and the
  // cell currently hovered as the drop target (accent ring). State, not a ref,
  // so the board re-renders to show the affordance during a desktop drag — the
  // gesture was previously invisible (no grab cursor, no drop indicator).
  const [fromPos, setFromPos] = useState<number | null>(null);
  const [overPos, setOverPos] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const state = readState(slice, doc?.pages ?? []);

  // New page geometry (Apply or history) invalidates the staged plan, even when
  // the count is unchanged. Overlay-only edits keep the same pages reference.
  useEffect(() => {
    if (!doc) return;
    if (slice.basePages !== doc.pages) {
      patchToolState(ORGANIZE_ID, {
        order: Array.from({ length: doc.pageCount }, (_, i) => i),
        rotations: {},
        deleted: [],
        basePages: doc.pages,
        selectionRange: "",
        destination: "",
        lastMove: undefined,
      });
    }
  }, [doc, slice.basePages, patchToolState]);

  if (!doc) return null;

  const pageSelection = new Set(
    parsePageSelection((slice.selectionRange as string | undefined) ?? "", doc.pageCount) ?? [],
  );
  const rotate = (origIdx: number) => {
    const next = { ...state.rotations, [origIdx]: ((state.rotations[origIdx] ?? 0) + 90) % 360 };
    patchToolState(ORGANIZE_ID, { rotations: next });
    setAnnouncement(`Page ${origIdx + 1} rotated to ${next[origIdx]} degrees.`);
  };
  const toggleDelete = (origIdx: number) => {
    const next = state.deleted.includes(origIdx)
      ? state.deleted.filter((i) => i !== origIdx)
      : [...state.deleted, origIdx];
    patchToolState(ORGANIZE_ID, { deleted: next });
    setAnnouncement(
      `Page ${origIdx + 1} ${next.includes(origIdx) ? "marked for deletion" : "restored"}.`,
    );
  };
  const reorder = (from: number, to: number, trigger?: HTMLButtonElement) => {
    if (from === to || to < 0 || to >= state.order.length) return;
    const order = [...state.order];
    const [moved] = order.splice(from, 1);
    order.splice(to, 0, moved);
    patchToolState(ORGANIZE_ID, { order });
    setAnnouncement(`Page ${moved + 1} moved to position ${to + 1} of ${order.length}.`);
    // React may move the focused DOM node. Keep keyboard ownership on the same
    // named action, including at the boundary where it becomes unavailable.
    if (trigger)
      requestAnimationFrame(() => {
        if (trigger.isConnected) {
          trigger.focus({ preventScroll: true });
          trigger.scrollIntoView({ block: "nearest", behavior: "instant" });
        }
      });
  };

  return (
    <>
      <span className="sr-only" role="status">
        {announcement}
      </span>
      <PageCollection columns={view.gridCols} label="Organize pages">
        {state.order.map((origIdx, pos) => {
          const page = doc.pages[origIdx];
          if (!page) return null;
          const rot = state.rotations[origIdx] ?? 0;
          const del = state.deleted.includes(origIdx);
          return (
            <li
              key={origIdx}
              aria-label={`Page ${origIdx + 1}, position ${pos + 1} of ${state.order.length}`}
              draggable
              onDragStart={() => setFromPos(pos)}
              onDragOver={(e) => {
                e.preventDefault();
                if (fromPos !== null && pos !== fromPos) setOverPos(pos);
              }}
              onDragLeave={() => setOverPos((p) => (p === pos ? null : p))}
              onDrop={(event) => {
                event.preventDefault();
                if (fromPos !== null) reorder(fromPos, pos);
                setFromPos(null);
                setOverPos(null);
              }}
              onDragEnd={() => {
                setFromPos(null);
                setOverPos(null);
              }}
              className="page-cell editor-page-card editor-page-organize"
              data-deleted={del || undefined}
              data-dragging={fromPos === pos || undefined}
              data-drop-target={overPos === pos || undefined}
            >
              <label className="air-check-label">
                <input
                  className="air-check"
                  type="checkbox"
                  aria-label={`Select page ${origIdx + 1}`}
                  disabled={del}
                  checked={pageSelection.has(origIdx) && !del}
                  onChange={(e) => {
                    const picked = new Set(pageSelection);
                    if (e.target.checked) picked.add(origIdx);
                    else picked.delete(origIdx);
                    patchToolState(ORGANIZE_ID, {
                      selectionRange: [...picked]
                        .sort((a, b) => a - b)
                        .map((i) => i + 1)
                        .join(", "),
                    });
                  }}
                />
                Select
              </label>
              <PageThumb page={page} alt={`Page ${origIdx + 1}`} rotation={rot} loading="lazy" />
              <div className="editor-page-caption">
                <span>Page {origIdx + 1}</span>
                {del && <span className="editor-page-deleted">Removed</span>}
              </div>
              <div
                className="editor-page-actions"
                role="group"
                aria-label={`Page ${origIdx + 1} actions`}
              >
                <button
                  type="button"
                  onClick={(event) => reorder(pos, pos - 1, event.currentTarget)}
                  aria-label={`Move page ${origIdx + 1} up`}
                  aria-disabled={pos === 0 || undefined}
                  className="air-icon-button air-button--quiet"
                >
                  <ChevronUp aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(event) => reorder(pos, pos + 1, event.currentTarget)}
                  aria-label={`Move page ${origIdx + 1} down`}
                  aria-disabled={pos === state.order.length - 1 || undefined}
                  className="air-icon-button air-button--quiet"
                >
                  <ChevronDown aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => rotate(origIdx)}
                  aria-label={`Rotate page ${origIdx + 1}`}
                  className="air-icon-button air-button--quiet"
                >
                  <RotateCw aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleDelete(origIdx)}
                  aria-label={`${del ? "Restore" : "Delete"} page ${origIdx + 1}`}
                  aria-pressed={del}
                  className="air-icon-button air-button--quiet editor-page-delete"
                >
                  {del ? <Undo2 aria-hidden="true" /> : <Trash2 aria-hidden="true" />}
                </button>
              </div>
            </li>
          );
        })}
      </PageCollection>
    </>
  );
}

// ── Panel (right) ────────────────────────────────────────────────────

/** Shared family secondary action; labels may wrap with enlarged text. */
function QuickAction({
  icon: Icon,
  label,
  onClick,
  disabled,
}: {
  icon: typeof Repeat2;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="air-button">
      <Icon size={16} aria-hidden="true" />
      {label}
    </button>
  );
}

export function Panel() {
  const { doc } = useEditorRead();
  const { patchToolState, applyTransform } = useEditorActions();
  const slice = useToolSlice(ORGANIZE_ID);
  const pageCount = doc?.pageCount ?? 0;
  const state = readState(slice, doc?.pages ?? []);

  const signature = useToolSlice("signature");
  const background = signature.bgEnabled ? ((signature.bgHex as string) ?? "#ffffff") : undefined;
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState("");
  const range = (slice.selectionRange as string | undefined) ?? "";
  const selected = parsePageSelection(range, pageCount);
  const rotatingMarks =
    doc?.objects.filter(
      (o) =>
        placedMarkTools.some((t) => t.kind === o.kind) &&
        state.rotations[o.pageIndex] &&
        !state.deleted.includes(o.pageIndex),
    ).length ?? 0;
  async function extract() {
    if (!doc || !selected?.length || extracting) return;
    setExtracting(true);
    setExtractError("");
    try {
      const ops = state.order
        .filter((i) => selected.includes(i) && !state.deleted.includes(i))
        .map((i) => ({
          kind: "page" as const,
          sourceIndex: 0,
          pageIndex: i,
          rotation: state.rotations[i] ?? 0,
        }));
      if (!ops.length) throw new Error("Select a page that is marked to keep.");
      const selectedMarks = doc.objects.filter((o) =>
        ops.some((op) => op.pageIndex === o.pageIndex),
      );
      const markedBytes = await writePlacedMarks(doc, selectedMarks, background);
      const bytes = await assemblePdf(
        [await flattenDestructiveObjects({ ...doc, bytes: markedBytes, objects: selectedMarks })],
        ops,
      );
      if (liveBytes.current === doc.bytes)
        downloadPdf(bytes, pdfFilename(doc.fileName, "_selected"));
    } catch (e) {
      setExtractError(e instanceof Error ? e.message : "Could not extract pages.");
    } finally {
      setExtracting(false);
    }
  }
  const [blankCandidates, setBlankCandidates] = useState<number[] | null>(null);
  const scan = useRef<AbortController | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState(false);

  // Apply preserves doc.id. Compare the actual bytes so a previous scan cannot
  // overwrite newer page geometry, including a same-count rotation/reorder.
  const liveBytes = useRef(doc?.bytes);
  liveBytes.current = doc?.bytes;
  useEffect(() => {
    liveBytes.current = doc?.bytes;
    setBlankCandidates(null);
    setScanning(false);
    setScanError(false);
    return () => {
      liveBytes.current = undefined;
      scan.current?.abort();
      scan.current = null;
    };
  }, [doc?.bytes]);

  const removedPages = new Set(state.deleted);
  const protectedPages = new Set(removedPages);
  for (const object of doc?.objects ?? []) {
    protectedPages.add(object.pageIndex);
    if (isLinkObject(object)) protectedPages.add(object.payload.target.pageIndex);
  }
  const blanks = blankCandidates?.filter((i) => !protectedPages.has(i)) ?? null;
  const kept = state.order.filter((i) => !removedPages.has(i));
  const selectionSet = new Set(selected);
  const moving = kept.filter((i) => selectionSet.has(i));
  const destination = (slice.destination as string) ?? "";
  const beforePage = /^\d+$/.test(destination.trim()) ? Number(destination) - 1 : -1;
  const target = doc?.pages[beforePage];
  const targetError = !destination
    ? ""
    : !target
      ? `Enter a page from 1 to ${pageCount}.`
      : removedPages.has(beforePage)
        ? "Choose a page marked to keep."
        : selectionSet.has(beforePage)
          ? "Choose a destination outside the selection."
          : "";
  const movable = new Set(moving);
  const remaining = state.order.filter((i) => !movable.has(i));
  const location = remaining.indexOf(beforePage);
  const nextOrder =
    target && !targetError && moving.length
      ? [...remaining.slice(0, location), ...moving, ...remaining.slice(location)]
      : null;
  const changesOrder = nextOrder
    ?.filter((i) => !removedPages.has(i))
    .some((i, pos) => kept[pos] !== i);
  const lastMove = slice.lastMove as GroupMove | undefined;
  const canUndoMove = lastMove && lastMove.after === state.order;
  const moveSelected = () => {
    if (!changesOrder || !nextOrder) return;
    patchToolState(ORGANIZE_ID, {
      order: nextOrder,
      lastMove: {
        before: state.order,
        after: nextOrder,
        count: moving.length,
        target: beforePage,
        previous: canUndoMove ? lastMove : undefined,
      } satisfies GroupMove,
    });
  };
  const rotatedCount = Object.values(state.rotations).filter((d) => d % 360 !== 0).length;
  const reordered = state.order.some((v, i) => v !== i);
  const dirty = state.deleted.length > 0 || rotatedCount > 0 || reordered;
  const allDeleted = kept.length === 0;

  // ── Absorbed page-ops: reverse / extract / remove-blank ──────────────
  const reverse = () => patchToolState(ORGANIZE_ID, { order: [...state.order].reverse() });
  const deleteAll = () => patchToolState(ORGANIZE_ID, { deleted: [...state.order] });
  const restoreAll = () => patchToolState(ORGANIZE_ID, { deleted: [] });

  const findBlanks = async () => {
    if (!doc || scan.current) return;
    const controller = new AbortController();
    scan.current = controller;
    setScanning(true);
    setScanError(false);
    try {
      const result = await findBlankPages(docToFile(doc), controller.signal);
      if (!controller.signal.aborted) setBlankCandidates(result);
    } catch {
      if (!controller.signal.aborted) setScanError(true);
    } finally {
      if (scan.current === controller) {
        scan.current = null;
        setScanning(false);
      }
    }
  };

  const markBlanks = () => {
    if (!blanks || blanks.length === 0) return;
    patchToolState(ORGANIZE_ID, { deleted: [...new Set([...state.deleted, ...blanks])] });
  };

  const reset = useCallback(() => {
    patchToolState(ORGANIZE_ID, {
      order: Array.from({ length: pageCount }, (_, i) => i),
      rotations: {},
      deleted: [],
      basePages: doc?.pages,
      lastMove: undefined,
    });
  }, [patchToolState, pageCount, doc?.pages]);

  const apply = useCallback(() => {
    const order =
      (slice.order as number[] | undefined) ?? Array.from({ length: pageCount }, (_, i) => i);
    const deleted = (slice.deleted as number[] | undefined) ?? [];
    const rotations = (slice.rotations as Record<number, number> | undefined) ?? {};
    const survivors = order.filter((i) => !deleted.includes(i));
    return applyTransform(
      async (d) => {
        const ops: AssembleOp[] = survivors.map((i) => ({
          kind: "page",
          sourceIndex: 0,
          pageIndex: i,
          rotation: rotations[i] ?? 0,
        }));
        const bytes = await assemblePdf([d.bytes], ops, true);
        // Rotating marks are in the PDF now. Retain editable marks on other surviving pages.
        const newIndex = new Map<number, number>();
        survivors.forEach((origIdx, pos) => newIndex.set(origIdx, pos));
        const objects: CanvasObject[] = d.objects.flatMap((o) => {
          if (isLinkObject(o))
            return remapLink(o, (region) => {
              const index = newIndex.get(region.pageIndex);
              if (index === undefined) return;
              return {
                pageIndex: index,
                rect: readingRect(region.rect, -(rotations[region.pageIndex] ?? 0)),
              };
            });
          const index = newIndex.get(o.pageIndex);
          return index === undefined || rotations[o.pageIndex] ? [] : [{ ...o, pageIndex: index }];
        });
        return { bytes, label: "Organize pages", objects };
      },
      async (d) => {
        const marks = d.objects.filter(
          (o) =>
            !isLinkObject(o) &&
            rotations[o.pageIndex] &&
            survivors.includes(o.pageIndex) &&
            placedMarkTools.some((tool) => tool.kind === o.kind),
        );
        return bakePlacedMarks(d, marks, background);
      },
    );
  }, [applyTransform, slice, pageCount, background]);

  return (
    <div className="editor-organize-panel">
      <p>
        Select pages to move a group, or drag a page or use its arrows. Apply to save the new order.
      </p>

      <dl className="editor-organize-summary" aria-live="polite">
        <div>
          <dt>Pages to keep</dt>
          <dd>
            {kept.length} of {pageCount}
          </dd>
        </div>
        {rotatedCount > 0 && (
          <div>
            <dt>Rotated</dt>
            <dd>{rotatedCount}</dd>
          </div>
        )}
        {reordered && (
          <div>
            <dt>Order</dt>
            <dd>Changed</dd>
          </div>
        )}
      </dl>
      {allDeleted && (
        <p className="editor-organize-warning" role="status">
          Restore at least one page to apply your changes.
        </p>
      )}

      <section aria-label="Page selection" className="flex flex-col gap-2">
        <label className="pdf-property-field">
          Selected pages
          <input
            id="organize-selected-pages"
            className="air-field"
            placeholder="2–5, 8"
            value={range}
            onChange={(e) => patchToolState(ORGANIZE_ID, { selectionRange: e.target.value })}
            aria-invalid={!!range && !selected}
            aria-describedby={range && !selected ? "organize-selection-error" : undefined}
          />
        </label>
        {range && !selected && (
          <p id="organize-selection-error" className="air-help air-help--error">
            Enter pages from 1 to {pageCount}, separated by commas or ranges.
          </p>
        )}
        {moving.length > 0 && moving.length < kept.length && (
          <div className="pdf-property-field">
            <label className="air-label" htmlFor="organize-before-page">
              Move before page
            </label>
            <input
              id="organize-before-page"
              className="air-field"
              type="text"
              inputMode="numeric"
              placeholder={`1–${pageCount}`}
              value={destination}
              aria-invalid={!!targetError}
              aria-describedby={targetError ? "organize-destination-error" : undefined}
              onChange={(e) => patchToolState(ORGANIZE_ID, { destination: e.target.value })}
            />
            {targetError && (
              <p className="air-help air-help--error" id="organize-destination-error">
                {targetError}
              </p>
            )}
            {target && !targetError && (
              <figure className="flex flex-wrap items-center gap-3">
                <div className="flex size-16 max-w-full items-center justify-center">
                  <PageThumb page={target} alt="" fit rotation={state.rotations[beforePage] ?? 0} />
                </div>
                <figcaption className="air-help">Before page {beforePage + 1}</figcaption>
              </figure>
            )}
            <button
              type="button"
              className="air-button"
              aria-disabled={!changesOrder}
              onClick={moveSelected}
            >
              Move {moving.length} {moving.length === 1 ? "page" : "pages"}
            </button>
            {target && !targetError && !changesOrder && !canUndoMove && (
              <p className="air-help">The selection is already in that position.</p>
            )}
          </div>
        )}
        {moving.length > 0 && moving.length === kept.length && (
          <p className="air-help">Leave a page unselected to use as a move destination.</p>
        )}
        {canUndoMove && (
          <div className="pdf-property-field">
            <p role="status" className="air-help">
              Moved {lastMove.count} {lastMove.count === 1 ? "page" : "pages"} before page{" "}
              {lastMove.target + 1}.
            </p>
            <button
              type="button"
              className="air-button air-button--quiet"
              onClick={() => {
                patchToolState(ORGANIZE_ID, {
                  order: lastMove.before,
                  lastMove: lastMove.previous,
                });
                (
                  document.getElementById("organize-before-page") ??
                  document.getElementById("organize-selected-pages")
                )?.focus();
              }}
            >
              Undo move
            </button>
          </div>
        )}
        <button
          type="button"
          className="air-button"
          disabled={!selected?.length || extracting}
          onClick={() => void extract()}
        >
          {extracting ? "Preparing PDF…" : "Extract selected as PDF"}
        </button>
        {extractError && <p role="alert">{extractError}</p>}
      </section>

      <div className="flex flex-col gap-2">
        <h3>Quick actions</h3>
        <div className="editor-organize-quick">
          <QuickAction icon={Repeat2} label="Reverse order" onClick={reverse} />
          {allDeleted ? (
            <QuickAction icon={Undo2} label="Restore all" onClick={restoreAll} />
          ) : (
            <QuickAction icon={Trash2} label="Delete all" onClick={deleteAll} />
          )}
        </div>
        {blanks === null ? (
          <QuickAction
            icon={FileX}
            label={scanning ? "Scanning…" : "Find blank pages"}
            onClick={findBlanks}
            disabled={scanning}
          />
        ) : blanks.length === 0 ? (
          <p className="editor-organize-note" role="status">
            No blank pages found.
          </p>
        ) : (
          <QuickAction
            icon={FileX}
            label={`Delete ${blanks.length} blank page${blanks.length === 1 ? "" : "s"}`}
            onClick={markBlanks}
          />
        )}
        {scanError && (
          <p className="editor-organize-warning" role="alert">
            Could not scan these pages. Try again; your pending changes are safe.
          </p>
        )}
        {rotatingMarks > 0 && (
          <p className="air-notice">
            Applying this rotation also embeds {rotatingMarks} placed{" "}
            {rotatingMarks === 1 ? "mark" : "marks"} on the affected pages. Undo restores editable
            placements.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <PrimaryAction
          label={rotatingMarks ? "Apply marks and rotate" : "Apply changes"}
          onApply={apply}
          disabled={!dirty || kept.length === 0}
        />
        {dirty && (
          <button type="button" onClick={reset} className="air-button air-button--quiet">
            Reset pending changes
          </button>
        )}
      </div>
    </div>
  );
}
