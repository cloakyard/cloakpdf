/** Text selection belongs to one visible page and exact document revision. */
import { ActionLabels } from "../../components/ActionButton.tsx";
import { createPortal } from "react-dom";
import { usePageHost } from "../stage.tsx";
import { AlertTriangle, Highlighter, Copy, EyeOff, Square } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  usePageText,
  useVisibleTextPage,
  recognizeTextPage,
  type TextPage,
} from "../usePageText.ts";
import { SegmentedControl } from "../../components/SegmentedControl.tsx";
import { FigureStage, FigurePanel } from "./FigureCapture.tsx";
import { TableStage, TablePanel, CancelTableContinuation } from "./TableCapture.tsx";
import { type Annotation, annotatePdf } from "../../utils/pdf-operations.ts";
import {
  nearestWordIndex,
  type SelWord,
  selectedRects,
  selectedText,
  selectionRange,
} from "../../utils/text-select.ts";
import {
  DEFAULT_REDACTION_BORDER,
  DEFAULT_REDACTION_FILL,
  docToFile,
  type RedactionPayload,
} from "../doc.ts";
import { useEditorActions, useToolSlice } from "../EditorContext.tsx";
import { type StagePoint, type StageKeyboardEvent, useStageProps } from "../stage.tsx";

const TOOL = "select-text";
const SELECTION_MODES = [
  { value: "text", label: "Text" },
  { value: "table", label: "Table" },
  { value: "figure", label: "Figure" },
] as const;
interface Recognition {
  page: TextPage;
  controller: AbortController;
  status: "reading" | "empty" | "error";
}
interface Selection {
  page: TextPage;
  anchor: number;
  focus: number;
  touch?: boolean;
  awaitingEnd?: boolean;
}
const EMPTY: SelWord[] = [];
function useSelection() {
  const visible = useVisibleTextPage();
  const { page, slice } = visible;
  const saved = slice.selection as Selection | undefined;
  const selection = page && saved?.page === page ? saved : undefined;
  return { ...visible, selection };
}
function wordsFor(selection: Selection) {
  return selection.touch
    ? (selection.page.touchWords ?? selection.page.words)
    : selection.page.words;
}
function range(selection: Selection) {
  return selectionRange(selection.anchor, selection.focus);
}

export function Stage() {
  const slice = useToolSlice(TOOL);
  const figureMode = slice.captureMode === "figure";
  const page = usePageText(!figureMode);
  // The inspector remounts at responsive breakpoints. The persistent stage
  // cancels a scan only when the user leaves its page or tool.
  const recognition = slice.recognition as Recognition | undefined;
  const controller =
    !figureMode && recognition?.page === page ? recognition?.controller : undefined;
  useEffect(() => () => controller?.abort(), [controller]);
  if (figureMode) return <FigureStage />;
  return slice.captureMode === "table" && page?.words.length ? (
    <TableStage page={page} key={page.pageIndex} />
  ) : (
    <TextStage />
  );
}

function TextStage() {
  const { busy, page, selection } = useSelection();
  const { patchToolState } = useEditorActions();
  const words = selection ? wordsFor(selection) : (page?.words ?? EMPTY);
  const dragging = useRef<Selection | null>(null);
  const frame = useRef<number | null>(null);
  const [draft, setDraft] = useState<Selection | null>(null);
  const cancelDrag = useCallback(() => {
    dragging.current = null;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    setDraft(null);
  }, []);
  useEffect(() => {
    cancelDrag();
    return cancelDrag;
  }, [page, cancelDrag]);

  const visible = draft?.page === page ? draft : selection;
  const paintOverlay = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, pageIndex: number) => {
      if (!visible || visible.page.pageIndex !== pageIndex) return;
      ctx.save();
      ctx.fillStyle = getComputedStyle(ctx.canvas).getPropertyValue("--air-paper-accent");
      ctx.globalAlpha = 0.28;
      for (const r of selectedRects(wordsFor(visible), ...range(visible)))
        ctx.fillRect(r.xPct * w, r.yPct * h, r.wPct * w, r.hPct * h);
      ctx.restore();
    },
    [visible],
  );
  const onPointerDown = useCallback(
    (p: StagePoint, e: React.PointerEvent<HTMLElement>) => {
      if (!page || busy) return;
      const touch = e.pointerType === "touch";
      const anchor = nearestWordIndex(
        (touch ? page.touchWords : undefined) ?? page.words,
        p.xPct,
        p.yPct,
      );
      if (anchor < 0) return;
      dragging.current = { page, anchor, focus: anchor, touch };
      setDraft(dragging.current);
    },
    [page, busy],
  );
  const onPointerMove = useCallback(
    (p: StagePoint) => {
      if (!dragging.current || dragging.current.page !== page) return;
      dragging.current = {
        ...dragging.current,
        focus: nearestWordIndex(wordsFor(dragging.current), p.xPct, p.yPct),
      };
      if (frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        setDraft(dragging.current);
      });
    },
    [page],
  );
  const onPointerUp = useCallback(
    (p: StagePoint, e: React.PointerEvent<HTMLElement>) => {
      if (dragging.current && dragging.current.page === page && page && !busy) {
        const focus = nearestWordIndex(wordsFor(dragging.current), p.xPct, p.yPct);
        const tap = e.pointerType === "touch" && dragging.current.anchor === focus;
        const extend = tap && selection?.awaitingEnd;
        const next = {
          ...dragging.current,
          anchor: extend ? selection.anchor : dragging.current.anchor,
          awaitingEnd: tap && !extend,
          focus,
        };
        patchToolState(TOOL, { selection: next });
      }
      cancelDrag();
    },
    [page, busy, patchToolState, cancelDrag, selection],
  );
  const onKeyDown = useCallback(
    (e: StageKeyboardEvent) => {
      if (!page || !words.length || busy || e.nativeEvent.isComposing) return false;
      if (e.key === "Escape" && (selection || draft)) {
        cancelDrag();
        patchToolState(TOOL, { selection: undefined });
        return true;
      }
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return false;
      const focus =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? words.length - 1
            : Math.max(
                0,
                Math.min(
                  words.length - 1,
                  selection ? selection.focus + (e.key === "ArrowRight" ? 1 : -1) : 0,
                ),
              );
      cancelDrag();
      patchToolState(TOOL, {
        selection: {
          page,
          touch: selection?.touch,
          anchor: e.shiftKey && selection ? selection.anchor : focus,
          focus,
        } satisfies Selection,
      });
      return true;
    },
    [page, words, busy, selection, draft, cancelDrag, patchToolState],
  );
  useStageProps({
    cursor: busy || !words.length ? "default" : "text",
    paintOverlay,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: cancelDrag,
    onKeyDown,
    keyboardHelp: words.length
      ? "Use Left and Right to select text, Shift to extend, Home and End to reach the first and last text, and Escape to clear. Up and Down pan the page."
      : undefined,
    keyboardShortcuts: words.length
      ? "ArrowLeft ArrowRight Shift+ArrowLeft Shift+ArrowRight Home End Shift+Home Shift+End Escape"
      : undefined,
  });
  return null;
}

function RecognizePage({ page }: { page: TextPage }) {
  const { doc, busy, recognized, slice } = useVisibleTextPage();
  const { patchToolState, setActiveTool } = useEditorActions();
  const language = useToolSlice("ocr").language as string | undefined;
  const stored = slice.recognition as Recognition | undefined;
  const request = stored?.page === page && !stored.controller.signal.aborted ? stored : undefined;
  const status = request?.status;
  const recognizeButton = useRef<HTMLButtonElement>(null);
  const recognize = async () => {
    if (!doc || busy || status === "reading") return;
    const controller = new AbortController();
    const attempt: Recognition = { page, controller, status: "reading" };
    patchToolState(TOOL, { recognition: attempt });
    try {
      const result = await recognizeTextPage(
        doc,
        page.pageIndex,
        language ?? "eng",
        controller.signal,
      );
      if (controller.signal.aborted) return;
      if (!result.words.length) {
        patchToolState(TOOL, { recognition: { ...attempt, status: "empty" } });
        return;
      }
      const pages = new Map(recognized?.bytes === doc.bytes ? recognized.pages : []);
      pages.set(result.pageIndex, result);
      const section = document.activeElement?.closest('section[aria-label="No selectable text"]');
      section?.closest<HTMLElement>(".pdf-selecttext-panel")?.focus({ preventScroll: true });
      patchToolState(TOOL, { recognized: { bytes: doc.bytes, pages }, recognition: undefined });
    } catch {
      if (!controller.signal.aborted)
        patchToolState(TOOL, { recognition: { ...attempt, status: "error" } });
    }
  };
  return (
    <section aria-label="No selectable text">
      <p className="air-help">
        This page has no selectable text. Recognize its words to select text or capture a table. The
        first scan downloads language data.
      </p>
      <button
        type="button"
        className="air-button air-button--primary"
        disabled={busy}
        ref={recognizeButton}
        aria-disabled={busy || status === "reading"}
        aria-busy={status === "reading"}
        onClick={() => void recognize()}
      >
        <ActionLabels
          ready="Recognize this page"
          working="Recognizing this page…"
          busy={status === "reading"}
        />
      </button>
      {status === "reading" && (
        <button
          type="button"
          className="air-button"
          onClick={() => {
            request?.controller.abort();
            patchToolState(TOOL, { recognition: undefined });
            recognizeButton.current?.focus();
          }}
        >
          Cancel recognition
        </button>
      )}
      {status === "empty" && (
        <p className="air-help" role="status">
          No words found on this page. Check the language in OCR or try another page.
        </p>
      )}
      {status === "error" && (
        <p className="air-notice air-notice--error" role="alert">
          Couldn't recognize this page. Check the connection for language data and try again.
        </p>
      )}
      <CancelTableContinuation page={page} />
      <details className="pdf-selection-help">
        <summary>OCR options</summary>
        <p className="air-help">Choose a language or add a searchable text layer to the PDF.</p>
        <button className="air-button" type="button" onClick={() => setActiveTool("ocr")}>
          Open OCR
        </button>
      </details>
    </section>
  );
}

export function Panel() {
  const host = usePageHost();
  const { doc, page, selection, blocked, busy, slice } = useSelection();
  const mode =
    slice.captureMode === "figure" || slice.captureMode === "table" ? slice.captureMode : "text";
  const { addObjects, applyTransform, patchToolState, setActiveTool } = useEditorActions();
  const [copying, setCopying] = useState(false);
  const applying = useRef(false);
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => {
      live.current = false;
    };
  }, []);
  const [note, setNote] = useState<{
    text: string;
    failed?: boolean;
    selection?: Selection;
    bytes?: Uint8Array;
  }>();
  const bytes = doc?.bytes;
  useEffect(() => {
    if (note && !note.bytes && bytes) setNote({ ...note, bytes });
  }, [bytes, note]);
  const feedback =
    note?.bytes === bytes && (!note?.selection || note.selection === selection) ? note : undefined;
  const text = selection ? selectedText(wordsFor(selection), ...range(selection)) : "";
  const disabled = busy || copying || !selection;
  const clear = () => {
    patchToolState(TOOL, { selection: undefined });
    setNote(undefined);
  };
  const mark = async (mode: "highlight" | "box") => {
    if (!selection || disabled || applying.current) return;
    applying.current = true;
    setNote(undefined);
    const color = mode === "highlight" ? { r: 250, g: 204, b: 21 } : { r: 220, g: 38, b: 38 };
    const annotations: Annotation[] = selectedRects(wordsFor(selection), ...range(selection)).map(
      (r) => ({
        kind: "rect",
        pageIndex: selection.page.pageIndex,
        x: r.xPct,
        y: r.yPct,
        w: r.wPct,
        h: r.hPct,
        color,
        thicknessFrac: mode === "box" ? 0.004 : 0.0008,
        ...(mode === "highlight" ? { fill: { color, opacity: 0.4 } } : {}),
      }),
    );
    try {
      await applyTransform(async (d) => {
        if (d.bytes !== selection.page.bytes)
          throw new Error("The document changed. Select its text again.");
        return {
          bytes: await annotatePdf(docToFile(d), annotations),
          label: mode === "highlight" ? "Highlight selection" : "Box selection",
        };
      });
      if (live.current)
        setNote({
          text:
            mode === "highlight"
              ? "Highlight added. Undo restores the original."
              : "Box added. Undo restores the original.",
        });
    } catch {
      if (live.current)
        setNote({
          bytes,
          selection,
          failed: true,
          text: "Couldn't add the mark. Your selection is preserved. Try again.",
        });
    } finally {
      applying.current = false;
    }
  };
  const redact = () => {
    if (!selection || disabled) return;
    addObjects(
      selectedRects(wordsFor(selection), ...range(selection)).map((rect) => ({
        kind: "redaction",
        pageIndex: selection.page.pageIndex,
        rect,
        payload: {
          fill: DEFAULT_REDACTION_FILL,
          border: DEFAULT_REDACTION_BORDER,
        } satisfies RedactionPayload,
      })),
      "Redact selection",
    );
    clear();
  };
  const copy = async () => {
    if (!selection || disabled) return;
    setCopying(true);
    setNote(undefined);
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      if (live.current) setNote({ bytes, selection, text: "Text copied." });
    } catch {
      if (live.current)
        setNote({
          bytes,
          selection,
          failed: true,
          text: "Couldn't copy to the clipboard. Select the text above and copy it manually, or try again.",
        });
    } finally {
      if (live.current) setCopying(false);
    }
  };
  const actions = (
    <>
      <button
        className="air-button"
        type="button"
        disabled={disabled}
        onClick={() => void mark("highlight")}
      >
        <Highlighter size={16} aria-hidden="true" />
        Highlight
      </button>
      <button
        className="air-button"
        type="button"
        disabled={disabled}
        onClick={() => void mark("box")}
      >
        <Square size={16} aria-hidden="true" />
        Box
      </button>
      <button
        className="air-button"
        type="button"
        disabled={disabled}
        onClick={redact}
        aria-describedby="selection-redaction-help"
      >
        <EyeOff size={16} aria-hidden="true" />
        Redact
      </button>
      <button
        className="air-button"
        type="button"
        disabled={disabled}
        aria-busy={copying}
        onClick={() => void copy()}
      >
        <Copy size={16} aria-hidden="true" />
        Copy text
      </button>
    </>
  );
  return (
    <div className="pdf-mark-panel pdf-selecttext-panel" tabIndex={-1} data-busy-focus-fallback>
      {!blocked && doc && (
        <SegmentedControl
          ariaLabel="Selection mode"
          fullWidth
          options={SELECTION_MODES}
          value={mode}
          disabled={busy || copying}
          onChange={(mode) => patchToolState(TOOL, { captureMode: mode })}
        />
      )}
      {blocked ? (
        <section aria-label="Pending privacy marks">
          <p className="air-notice">
            Redaction or erase marks are waiting. Export applies them permanently; Undo removes the
            last edit. Selection is paused so covered text cannot be copied.
          </p>
          <button className="air-button" type="button" onClick={() => setActiveTool("redact-pdf")}>
            Review redactions
          </button>
        </section>
      ) : mode === "figure" && doc ? (
        <FigurePanel />
      ) : !page ? (
        <p className="air-help" role="status">
          Reading page text…
        </p>
      ) : page.failed ? (
        <section aria-label="Read page text">
          <p className="air-notice air-notice--error" role="alert">
            <AlertTriangle size={16} aria-hidden="true" />
            <span>Couldn't read this page's text. Your PDF is unchanged.</span>
          </p>
          <button
            className="air-button"
            type="button"
            onClick={() =>
              patchToolState(TOOL, { page: undefined, retry: Number(slice.retry ?? 0) + 1 })
            }
          >
            Retry reading text
          </button>
        </section>
      ) : !page.words.length ? (
        <RecognizePage key={page.pageIndex} page={page} />
      ) : mode === "table" ? (
        <TablePanel key={page.pageIndex} page={page} />
      ) : (
        <>
          <section aria-label="Text selection">
            {selection ? (
              <>
                <div className="pdf-form-heading">
                  <label className="air-label" htmlFor="selected-page-text">
                    Selected text
                  </label>
                  <span className="air-help">Page {page.pageIndex + 1}</span>
                </div>
                <textarea
                  id="selected-page-text"
                  className="air-field pdf-selection-preview"
                  readOnly
                  value={text}
                  rows={4}
                />
                <p className="sr-only" role="status">
                  {text.length} characters selected.
                </p>
              </>
            ) : (
              <p className="air-help">
                Drag across text, or tap the first and last word on a touchscreen.
              </p>
            )}
            {selection?.awaitingEnd && (
              <p className="air-help" role="status">
                Tap the last word, or tap the same word again.
              </p>
            )}
            {selection?.touch && !selection.awaitingEnd && host ? (
              createPortal(
                <div
                  className="pdf-touch-selection"
                  style={{
                    top: `${Math.min(78, Math.max(1, (wordsFor(selection)[selection.focus].rect.yPct + wordsFor(selection)[selection.focus].rect.hPct) * 100 + 1))}%`,
                  }}
                >
                  {actions}
                </div>,
                host,
              )
            ) : (
              <div className="pdf-selection-actions">{actions}</div>
            )}
            <p className="air-help" id="selection-redaction-help">
              Redact adds removable marks. Exporting or applying another edit makes them permanent
              in that output.
            </p>
            <div className="pdf-selection-actions">
              <button
                className="air-button air-button--quiet"
                type="button"
                disabled={busy || copying}
                onClick={() => {
                  setNote(undefined);
                  patchToolState(TOOL, {
                    selection: {
                      page,
                      anchor: 0,
                      focus: page.words.length - 1,
                    } satisfies Selection,
                  });
                }}
              >
                Select page text
              </button>
              <button
                className="air-button air-button--quiet"
                type="button"
                disabled={disabled}
                onClick={clear}
              >
                Clear selection
              </button>
            </div>
          </section>
          <details className="pdf-selection-help">
            <summary>Keyboard selection</summary>
            <p className="air-help">
              Focus the page, then use Left or Right to move through text. Hold Shift to extend the
              selection. Home and End reach the first and last text; Escape clears it. Up and Down
              pan the page.
            </p>
          </details>
        </>
      )}
      {mode === "text" && (
        <p
          className={feedback?.failed ? "air-notice air-notice--error" : "air-help"}
          role={feedback?.failed ? "alert" : "status"}
        >
          {feedback?.failed && <AlertTriangle size={16} aria-hidden="true" />}
          <span>{feedback?.text}</span>
        </p>
      )}
    </div>
  );
}
