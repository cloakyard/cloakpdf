// RedactTool.tsx — Redaction-marking tool. The Stage lets the user drag
// redaction boxes on the focused page; the Panel auto-detects PII or finds a
// term for review before adding boxes. Boxes are stored as persistent `redaction` overlay
// objects in fraction space — NON-destructive while you work, so you can keep
// searching and redacting the same pages. They're rasterised into the pixels
// (text physically destroyed) only at export, or just before the next byte
// transform — see EditorContext.applyTransform + doc.ts flattenDestructiveObjects.
// The committed boxes paint as an always-on base layer in PdfStage; the Stage
// here paints the in-progress box and selected handles. Shares the geometry + PII pipeline with text extraction. See CLAUDE.md (redaction is destructive).

import { AlertTriangle, ScanSearch, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef } from "react";
import {
  detectPiiRects,
  extractTextGeometry,
  findTextRects,
  type LayoutPage,
  type TextMatchRect,
} from "../../utils/layout-extract.ts";
import { PII_LABELS, PII_TYPES, type PiiType } from "../../utils/pii.ts";
import {
  DEFAULT_REDACTION_BORDER,
  DEFAULT_REDACTION_FILL,
  docToFile,
  type CanvasDoc,
  type CanvasObject,
  type RedactionPayload,
} from "../doc.ts";
import { useEditorActions, useEditorRead, useToolSlice } from "../EditorContext.tsx";
import { drawRedactionMark } from "../overlay-paint.ts";
import { drawSelectionChrome } from "../resize-handles.ts";
import { selectionBox, useBoxDrag } from "../use-box-drag.ts";
import { cropMarginsFromRect, parseCropMargins, type CropMargins } from "../crop.ts";
import { type StagePoint, useStageProps } from "../stage.tsx";
import type { FractionRect } from "../types.ts";
import { ColorPicker, hexToRgb, rgbToHex } from "../../components/ColorPicker.tsx";
import { PageMarginFields, type Rgb } from "./controls.tsx";
import { PendingMarkList } from "./PendingMarkList.tsx";

const TOOL_ID = "redact-pdf";

/** The box appearance shared by the Stage (in-progress box) and Panel (pickers).
 *  Lives in the tool slice so both read the same colours; each drawn box also
 *  captures them into its payload so the burn matches the preview. */
interface RedactStyle {
  fillColor: Rgb;
  borderColor: Rgb;
}

function readStyle(slice: Record<string, unknown>): RedactStyle {
  return {
    fillColor: (slice.fillColor as Rgb) ?? DEFAULT_REDACTION_FILL,
    borderColor: (slice.borderColor as Rgb) ?? DEFAULT_REDACTION_BORDER,
  };
}

export function Stage() {
  const { doc, selectedPage } = useEditorRead();
  const { addObject, moveObject, patchToolState } = useEditorActions();
  const slice = useToolSlice(TOOL_ID);
  const { fillColor, borderColor } = readStyle(slice);
  const selected = doc?.objects.find(
    (o) => o.kind === "redaction" && o.id === slice.selectedId && o.pageIndex === selectedPage,
  );
  const tap = useCallback(
    (p: StagePoint) => {
      const hit = doc?.objects.findLast((o) => {
        const r = o.rect;
        return (
          o.kind === "redaction" &&
          o.pageIndex === p.pageIndex &&
          r &&
          p.xPct >= r.xPct &&
          p.xPct <= r.xPct + r.wPct &&
          p.yPct >= r.yPct &&
          p.yPct <= r.yPct + r.hPct
        );
      });
      patchToolState(TOOL_ID, { selectedId: hit?.id, positionDraft: undefined });
    },
    [doc?.objects, patchToolState],
  );
  const commit = useCallback(
    (rect: FractionRect, resizing: boolean) => {
      if (resizing) {
        if (selected) {
          moveObject(selected.id, { rect }, "Resize redaction", selected.payload);
          patchToolState(TOOL_ID, { positionDraft: undefined });
        }
        return;
      }
      const id = addObject({
        kind: "redaction",
        pageIndex: selectedPage,
        rect,
        payload: { fill: fillColor, border: borderColor } satisfies RedactionPayload,
      });
      patchToolState(TOOL_ID, { selectedId: id, positionDraft: undefined });
    },
    [selected, moveObject, addObject, selectedPage, fillColor, borderColor, patchToolState],
  );
  const { draft, handlers } = useBoxDrag({
    selected: selected?.rect,
    selectionId: selected?.id,
    revision: doc?.bytes,
    page: selectedPage,
    minimum: 0.01,
    commit,
    tap,
  });
  const paintOverlay = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      if (!draft && selected?.rect) drawSelectionChrome(ctx, selectionBox(selected.rect), w, h);
      if (draft && !draft.resizing)
        drawRedactionMark(ctx, draft.rect, w, h, fillColor, borderColor);
    },
    [draft, fillColor, borderColor, selected],
  );
  const redactionPreview = useMemo(
    () => (draft?.resizing && selected ? { id: selected.id, rect: draft.rect } : undefined),
    [draft, selected],
  );
  useStageProps({
    touchMagnifier: "redact",
    cursor: "crosshair",
    paintOverlay,
    ...handlers,
    redactionPreview,
  });
  return null;
}

type Review<T> = {
  bytes: Uint8Array;
  hits: T[];
  excluded: Set<number>;
};

function toggleHit<T>(review: Review<T>, index: number) {
  const excluded = new Set(review.excluded);
  if (excluded.has(index)) excluded.delete(index);
  else excluded.add(index);
  return { ...review, excluded };
}

type Operation = "scan" | "query";
type SearchMessage = { bytes: Uint8Array; tone: "muted" | "error"; text: string };
type SearchOptions =
  | { operation: "scan"; types: PiiType[] }
  | {
      operation: "query";
      term: string;
      caseSensitive: boolean;
      wholeWord: boolean;
      excluded: Set<number>;
    };

type SearchJob = SearchOptions & { source: CanvasDoc; controller: AbortController };
const defaultPiiTypes = new Set<PiiType>(PII_TYPES.filter((type) => type !== "date"));

// The inspector remounts between mobile and desktop and the canvas can switch to
// overview. Keep recognition with the active Redact tool across both transitions.
export function RedactionSearch() {
  const { doc, busyLabel } = useEditorRead();
  const { patchToolState } = useEditorActions();
  const job = useToolSlice(TOOL_ID).searchJob as SearchJob | undefined;
  const latest = useRef({ job, doc, busyLabel });
  latest.current = { job, doc, busyLabel };
  const geometry = useRef<{ key: Uint8Array; pages: LayoutPage[] } | null>(null);
  const bytes = doc?.bytes;
  const id = doc?.id;
  useEffect(() => {
    if (!job) return;
    const { signal } = job.controller;
    if (busyLabel || id !== job.source.id || bytes !== job.source.bytes || signal.aborted) {
      job.controller.abort();
      patchToolState(TOOL_ID, { searchJob: undefined });
      return;
    }
    let completed = false;
    const owns = () =>
      !signal.aborted &&
      latest.current.job === job &&
      latest.current.doc?.bytes === bytes &&
      latest.current.doc.id === id &&
      !latest.current.busyLabel;
    const progress = (text: string) => {
      if (owns()) patchToolState(TOOL_ID, { progress: text });
    };
    const finish = (
      text: string,
      result: Record<string, unknown>,
      tone: SearchMessage["tone"] = "muted",
    ) => {
      if (!owns()) return;
      completed = true;
      patchToolState(TOOL_ID, {
        ...result,
        searchJob: undefined,
        [job.operation + "Message"]: { bytes, tone, text } satisfies SearchMessage,
      });
    };
    void (async () => {
      try {
        let pages = geometry.current?.key === bytes ? geometry.current.pages : undefined;
        if (!pages) {
          pages = await extractTextGeometry(docToFile(job.source), {
            ocr: true,
            signal,
            onProgress: (done, total) => progress(`Reading pages… (${done}/${total})`),
            onOcrPage: (done, total) => progress(`Reading scanned pages… (${done}/${total})`),
          });
          if (!owns()) return;
          geometry.current = { key: bytes, pages };
        }
        if (job.operation === "scan") {
          const hits = detectPiiRects(pages, job.types);
          finish(
            hits.length
              ? `Review ${hits.length} candidates before adding boxes.`
              : "No matching sensitive data found.",
            { review: { bytes, hits, excluded: new Set() } },
          );
        } else {
          const hits = findTextRects(pages, [job.term], job);
          finish(
            hits.length
              ? `Review ${hits.length} match${hits.length === 1 ? "" : "es"} for “${job.term}”.`
              : `No matches for “${job.term}”. Check the spelling or draw a box over the text.`,
            { searchReview: { bytes, hits, excluded: job.excluded } },
          );
        }
      } catch {
        finish(
          `Couldn't ${job.operation === "scan" ? "scan for sensitive data" : "find that text"}. Your marks are safe. Try again.`,
          {},
          "error",
        );
      }
    })();
    return () => {
      job.controller.abort();
      if (!completed && latest.current.job === job)
        patchToolState(TOOL_ID, { searchJob: undefined });
    };
  }, [job, bytes, id, busyLabel, patchToolState]);
  return null;
}

type PositionDraft = { mark: CanvasObject; margins: CropMargins };

function BoxPosition({
  mark,
  rect,
  disabled,
}: {
  mark: CanvasObject;
  rect: FractionRect;
  disabled: boolean;
}) {
  const { moveObject, patchToolState } = useEditorActions();
  const saved = useToolSlice(TOOL_ID).positionDraft as PositionDraft | undefined;
  const draft = saved?.mark === mark ? saved : undefined;
  const trigger = useRef<HTMLButtonElement>(null);
  const original = cropMarginsFromRect(rect);
  const { keep, error } = parseCropMargins(draft?.margins ?? original);
  const changed =
    !!draft &&
    Object.entries(original).some(
      ([edge, value]) => Number(draft.margins[edge as keyof CropMargins]) !== Number(value),
    );
  const edit = (margins?: CropMargins) =>
    patchToolState(TOOL_ID, {
      positionDraft: margins ? { mark, margins } : undefined,
    });
  const close = () => {
    trigger.current?.focus({ preventScroll: true });
    edit();
  };
  return (
    <section className="pdf-redaction-position" aria-label="Selected box position">
      <button
        className="air-button"
        type="button"
        aria-expanded={!!draft}
        ref={trigger}
        disabled={disabled}
        onClick={() => edit(draft ? undefined : original)}
      >
        Adjust selected box
      </button>
      {draft && (
        <form
          aria-label="Adjust selected box"
          onSubmit={(event) => {
            event.preventDefault();
            if (disabled || error || !changed) return;
            // Zero margins describe the entire page for a redaction.
            moveObject(
              mark.id,
              { rect: keep ?? { xPct: 0, yPct: 0, wPct: 1, hPct: 1 } },
              "Resize redaction",
              mark.payload,
            );
            close();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.stopPropagation();
              close();
            }
          }}
        >
          <p className="air-help" id="redaction-box-help">
            Set the distance from each page edge.
          </p>
          <PageMarginFields
            prefix="redaction-box"
            margins={draft.margins}
            onChange={edit}
            disabled={disabled}
            error={error}
          />
          {error && (
            <p id="redaction-box-error" className="air-help air-help--error" role="alert">
              {error}
            </p>
          )}
          <button className="air-button" type="submit" disabled={disabled || !!error || !changed}>
            Update box
          </button>
        </form>
      )}
    </section>
  );
}

export function Panel() {
  const { doc, busyLabel, selectedPage } = useEditorRead();
  const { addObjects, patchToolState, setSelectedPage } = useEditorActions();
  const slice = useToolSlice(TOOL_ID);
  const { fillColor, borderColor } = readStyle(slice);
  const selected = doc?.objects.find(
    (o) => o.id === slice.selectedId && o.kind === "redaction" && o.pageIndex === selectedPage,
  );
  const piiTypes = (slice.piiTypes as Set<PiiType> | undefined) ?? defaultPiiTypes;
  type CandidateReview = Review<ReturnType<typeof detectPiiRects>[number]>;
  const review = slice.review as CandidateReview | undefined;
  const setReview = (review: CandidateReview | undefined) => patchToolState(TOOL_ID, { review });
  const candidates = doc && review?.bytes === doc.bytes ? review : undefined;
  const searchReview = slice.searchReview as Review<TextMatchRect> | undefined;
  const matches = doc && searchReview?.bytes === doc.bytes ? searchReview : undefined;
  const committedReviews = useRef(new WeakSet<Review<FractionRect>>());
  const job = slice.searchJob as SearchJob | undefined;
  const pending = job?.operation;
  const blocked = !!pending || !!busyLabel;
  const term = (slice.term as string) ?? "";
  const caseSensitive = slice.caseSensitive === true;
  const wholeWord = slice.wholeWord === true;
  const changeQuery = (patch: { term?: string; caseSensitive?: boolean; wholeWord?: boolean }) => {
    patchToolState(TOOL_ID, { ...patch, searchReview: undefined, queryMessage: undefined });
  };
  const run = (operation: Operation) => {
    const q = term.trim();
    if (!doc || blocked || (operation === "scan" ? !piiTypes.size : !q)) return;
    const args: SearchOptions =
      operation === "scan"
        ? { operation, types: [...piiTypes] }
        : {
            operation,
            term: q,
            caseSensitive,
            wholeWord,
            excluded: matches?.excluded ?? new Set<number>(),
          };
    patchToolState(TOOL_ID, {
      searchJob: { ...args, source: doc, controller: new AbortController() } satisfies SearchJob,
      progress: "Reading document…",
      [operation + "Message"]: undefined,
    });
  };

  const addReviewed = (
    operation: Operation,
    result: Review<FractionRect & { pageIndex: number }>,
  ) => {
    if (blocked || result.bytes !== doc?.bytes || committedReviews.current.has(result)) return;
    const selected = result.hits.filter((_, i) => !result.excluded.has(i));
    if (!selected.length) return;
    committedReviews.current.add(result);
    addObjects(
      selected.map(({ pageIndex, xPct, yPct, wPct, hPct }) => ({
        kind: "redaction",
        pageIndex,
        rect: { xPct, yPct, wPct, hPct },
        payload: { fill: fillColor, border: borderColor },
      })),
      operation === "query" ? "Redact reviewed text" : "Redact reviewed data",
    );
    if (operation === "query") {
      patchToolState(TOOL_ID, { searchReview: undefined, term: "" });
      document.getElementById("redaction-search")?.focus();
    } else {
      setReview(undefined);
      document.getElementById("redaction-detect")?.focus();
    }
    patchToolState(TOOL_ID, {
      [operation + "Message"]: {
        bytes: result.bytes,
        tone: "muted",
        text: `Added ${selected.length} box${selected.length === 1 ? "" : "es"}.`,
      } satisfies SearchMessage,
    });
  };

  const feedback = (operation: Operation) => {
    const stored = slice[operation + "Message"] as SearchMessage | undefined;
    const message = stored?.bytes === doc?.bytes ? stored : undefined;
    return (
      <p
        id={`redaction-${operation}-status`}
        role={message?.tone === "error" ? "alert" : "status"}
        className={message?.tone === "error" ? "air-notice air-notice--error" : "air-help"}
      >
        {message?.tone === "error" && <AlertTriangle size={16} aria-hidden="true" />}
        <span>{pending === operation ? (slice.progress as string) : message?.text}</span>
      </p>
    );
  };

  return (
    <div className="pdf-mark-panel">
      {doc?.objects.some((o) => o.kind === "redaction") && (
        <p className="air-help">
          Applying another edit also embeds existing marks on redacted pages before covering them.
        </p>
      )}
      <p>Find sensitive text or draw a box. Select a box to adjust its handles before exporting.</p>
      <section aria-label="Smart redaction">
        <fieldset className="air-choice-group" disabled={blocked}>
          <legend>Detect sensitive data</legend>
          <div className="pdf-mark-choices">
            {PII_TYPES.map((type) => (
              <label key={type} className="air-check-label">
                <input
                  className="air-check"
                  type="checkbox"
                  checked={piiTypes.has(type)}
                  onChange={() => {
                    const next = new Set(piiTypes);
                    if (next.has(type)) next.delete(type);
                    else next.add(type);
                    patchToolState(TOOL_ID, { piiTypes: next });
                  }}
                />
                <span>{PII_LABELS[type]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          className="air-button air-button--primary"
          aria-disabled={blocked || !piiTypes.size}
          aria-busy={pending === "scan"}
          id="redaction-detect"
          aria-describedby="redaction-scan-status"
          onClick={() => run("scan")}
        >
          <ScanSearch size={16} aria-hidden="true" />
          <span className="air-action-labels">
            <span data-active={pending !== "scan" || undefined} aria-hidden={pending === "scan"}>
              Detect sensitive data
            </span>
            <span data-active={pending === "scan" || undefined} aria-hidden={pending !== "scan"}>
              Scanning…
            </span>
          </span>
        </button>
        {feedback("scan")}
        {candidates && candidates.hits.length > 0 && (
          <section aria-label="Review candidates">
            {PII_TYPES.map((type) => {
              const group = candidates.hits
                .map((hit, index) => ({ hit, index }))
                .filter(({ hit }) => hit.type === type);
              if (!group.length) return null;
              return (
                <details key={type}>
                  <summary>
                    {PII_LABELS[type]} · {group.length} on{" "}
                    {new Set(group.map(({ hit }) => hit.pageIndex)).size} page(s)
                  </summary>
                  {[...new Set(group.map(({ hit }) => hit.pageIndex))].map((pageIndex) => (
                    <fieldset key={pageIndex}>
                      <legend>
                        <button
                          type="button"
                          className="air-button air-button--quiet"
                          onClick={() => setSelectedPage(pageIndex)}
                        >
                          Page {pageIndex + 1}
                        </button>
                      </legend>
                      {group
                        .filter((item) => item.hit.pageIndex === pageIndex)
                        .map(({ hit, index }) => (
                          <label className="air-check-label" key={index}>
                            <input
                              className="air-check"
                              type="checkbox"
                              checked={!candidates.excluded.has(index)}
                              disabled={blocked}
                              onChange={() => setReview(toggleHit(candidates, index))}
                            />
                            {hit.value}
                          </label>
                        ))}
                    </fieldset>
                  ))}
                </details>
              );
            })}
            <button
              className="air-button"
              disabled={blocked || candidates.hits.length === candidates.excluded.size}
              onClick={() => addReviewed("scan", candidates)}
            >
              Add {candidates.hits.length - candidates.excluded.size} selected boxes
            </button>
          </section>
        )}
      </section>
      <section className="pdf-mark-query" aria-label="Find text">
        <label htmlFor="redaction-search" className="air-label">
          Text to redact
        </label>
        <div className="pdf-mark-search">
          <input
            id="redaction-search"
            className="air-field"
            type="text"
            name="redaction-search"
            autoComplete="off"
            value={term}
            placeholder="Search text…"
            readOnly={blocked}
            aria-describedby="redaction-query-status redaction-search-help"
            onChange={(e) => changeQuery({ term: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                e.preventDefault();
                run("query");
              }
            }}
          />
          <button
            type="button"
            className="air-button"
            aria-label="Find text matches"
            aria-disabled={blocked || !term.trim()}
            aria-busy={pending === "query"}
            onClick={() => run("query")}
          >
            <Search size={16} aria-hidden="true" />
            <span className="air-action-labels">
              <span
                data-active={pending !== "query" || undefined}
                aria-hidden={pending === "query"}
              >
                Find
              </span>
              <span
                data-active={pending === "query" || undefined}
                aria-hidden={pending !== "query"}
              >
                Finding…
              </span>
            </span>
          </button>
        </div>
        <p className="air-help" id="redaction-search-help">
          Review each match in context and choose which ones to cover.
        </p>
        <div className="pdf-mark-choices">
          <label className="air-check-label">
            <input
              type="checkbox"
              className="air-check"
              checked={caseSensitive}
              onChange={(e) => changeQuery({ caseSensitive: e.target.checked })}
              disabled={blocked}
            />
            Match case
          </label>
          <label className="air-check-label">
            <input
              type="checkbox"
              className="air-check"
              checked={wholeWord}
              onChange={(e) => changeQuery({ wholeWord: e.target.checked })}
              disabled={blocked}
            />
            Whole word
          </label>
        </div>
        {feedback("query")}
        {matches && matches.hits.length > 0 && (
          <fieldset className="air-choice-group" disabled={blocked}>
            <legend>Review text matches</legend>
            {matches.hits.map((hit, index) => (
              <label className="air-check-label" key={index}>
                <input
                  className="air-check"
                  type="checkbox"
                  checked={!matches.excluded.has(index)}
                  onChange={() =>
                    patchToolState(TOOL_ID, { searchReview: toggleHit(matches, index) })
                  }
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="air-help block">
                    Page {hit.pageNumber} · Match {index + 1}
                  </span>
                  {hit.line.slice(0, hit.matchStart)}
                  <mark className="pdf-command-match">
                    {hit.line.slice(hit.matchStart, hit.matchEnd)}
                  </mark>
                  {hit.line.slice(hit.matchEnd)}
                </span>
              </label>
            ))}
            <button
              type="button"
              id="redaction-add-matches"
              className="air-button"
              disabled={matches.hits.length === matches.excluded.size}
              onClick={() => addReviewed("query", matches)}
            >
              Add {matches.hits.length - matches.excluded.size} selected{" "}
              {matches.hits.length - matches.excluded.size === 1 ? "box" : "boxes"}
            </button>
          </fieldset>
        )}
      </section>
      {job && (
        <button
          type="button"
          className="air-button"
          onClick={() => {
            job.controller.abort();
            patchToolState(TOOL_ID, {
              searchJob: undefined,
              [pending + "Message"]: {
                bytes: job.source.bytes,
                tone: "muted",
                text: "Cancelled. Your marks are unchanged.",
              } satisfies SearchMessage,
            });
            document.getElementById("redaction-search")?.focus();
          }}
        >
          Cancel scan
        </button>
      )}
      <section aria-label="New box appearance">
        <ColorPicker
          label="Fill colour"
          value={rgbToHex(fillColor.r, fillColor.g, fillColor.b)}
          onChange={(hex) => patchToolState(TOOL_ID, { fillColor: hexToRgb(hex) })}
        />
        <ColorPicker
          label="Border colour"
          value={rgbToHex(borderColor.r, borderColor.g, borderColor.b)}
          onChange={(hex) => patchToolState(TOOL_ID, { borderColor: hexToRgb(hex) })}
        />
        <p className="air-help">Colours apply to the next boxes you add.</p>
      </section>
      <PendingMarkList
        kind="redaction"
        selectedId={selected?.id}
        onSelect={(selectedId) => patchToolState(TOOL_ID, { selectedId, positionDraft: undefined })}
      />
      {selected?.rect && <BoxPosition mark={selected} rect={selected.rect} disabled={blocked} />}
      <p className="air-help">
        Marks stay editable until export or another operation changes the PDF. Then marked pages
        become images: covered text is permanently removed, selectable text is lost on those pages,
        and the file may grow.
      </p>
    </div>
  );
}
