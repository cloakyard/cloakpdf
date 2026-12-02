import { AlertTriangle, ChevronDown, Loader2, ScanText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SegmentedControl } from "../../components/SegmentedControl.tsx";
import { Select } from "../../components/Select.tsx";
import {
  layoutToReadingOrderText,
  extractTextGeometry,
  type LayoutPage,
} from "../../utils/layout-extract.ts";
import { createSearchablePdfFromLayout } from "../../utils/pdf-operations.ts";
import { type CanvasDoc, placedMarkTools, docToFile, hasPendingDestructive } from "../doc.ts";
import { useEditorActions, useEditorRead, useToolSlice } from "../EditorContext.tsx";
import { OcrWordReview, prepareWordReview, type WordReview } from "./OcrWordReview.tsx";
import { PageThumb } from "../PageThumb.tsx";

export const OCR_ID = "ocr";
const LANGUAGES = [
  { value: "eng", label: "English" },
  { value: "ara", label: "Arabic" },
  { value: "chi_sim", label: "Chinese" },
  { value: "nld", label: "Dutch" },
  { value: "fra", label: "French" },
  { value: "deu", label: "German" },
  { value: "hin", label: "Hindi" },
  { value: "ita", label: "Italian" },
  { value: "jpn", label: "Japanese" },
  { value: "kor", label: "Korean" },
  { value: "por", label: "Portuguese" },
  { value: "rus", label: "Russian" },
  { value: "spa", label: "Spanish" },
];

/** Document identity includes byte edits AND pending marks; the stable id alone
 * cannot distinguish a crop, rotation, undo or new redaction from its source. */
export function ocrHasPreview(slice: Record<string, unknown>, doc: CanvasDoc | null): boolean {
  return !!doc && slice.sourceDoc === doc && Array.isArray(slice.layout);
}

function correctWord(layout: LayoutPage[], page: LayoutPage, index: number, text: string) {
  const items = page.items.map((word, i) => (i === index ? { ...word, text } : word));
  const edited = { ...page, items, text: "" };
  edited.text = layoutToReadingOrderText(edited);
  return layout.map((p) => (p === page ? edited : p));
}

export function OcrPreview() {
  const { doc, selectedPage } = useEditorRead();
  const slice = useToolSlice(OCR_ID);
  const { patchToolState } = useEditorActions();
  const [editWord, setEditWord] = useState({ page: -1, index: 0 });
  const [wordPickerOpen, setWordPickerOpen] = useState(false);
  if (!doc || !ocrHasPreview(slice, doc)) return null;
  const layout = slice.layout as LayoutPage[];
  const page = doc.pages[selectedPage];
  const recognised = layout.find((p) => p.pageNumber === selectedPage + 1);
  const wordIndex = Math.max(
    0,
    Math.min(
      editWord.page === selectedPage ? editWord.index : 0,
      (recognised?.items.length ?? 1) - 1,
    ),
  );
  const activeReview = slice.wordReview as WordReview | undefined;
  const reviewingPage =
    activeReview?.open && activeReview.words[activeReview.index]?.pageIndex === selectedPage;
  const text = recognised?.text ?? "";
  const view = (slice.previewView as "text" | "source") ?? "text";
  return (
    <section className="pdf-ocr-preview" aria-label="OCR preview" data-view={view}>
      <div className="pdf-ocr-preview__switch">
        <SegmentedControl
          value={view}
          onChange={(previewView) => patchToolState(OCR_ID, { previewView })}
          ariaLabel="Preview content"
          fullWidth
          options={[
            { value: "text", label: "Text" },
            { value: "source", label: "Source" },
          ]}
        />
      </div>
      <div className="pdf-ocr-preview__panes">
        <section
          className="pdf-ocr-preview__text"
          aria-label={`Recognised text, page ${selectedPage + 1}`}
        >
          <h3 className="air-label">Recognised text</h3>
          <pre tabIndex={0}>{text.trim() || "No text detected on this page."}</pre>
          {recognised?.source === "ocr" && recognised.items.length > 0 && (
            <details
              open={wordPickerOpen}
              hidden={reviewingPage}
              onToggle={(event) => setWordPickerOpen(event.currentTarget.open)}
            >
              <summary className="air-button">Correct a word</summary>
              {wordPickerOpen && !reviewingPage && (
                <div className="pdf-property-field">
                  <label>
                    Recognised word
                    <select
                      className="air-field"
                      value={wordIndex}
                      onChange={(e) =>
                        setEditWord({ page: selectedPage, index: Number(e.target.value) })
                      }
                    >
                      {recognised.items.map((word, i) => (
                        <option value={i} key={i}>
                          {i + 1}. {word.text || "(empty)"}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Corrected text
                    <input
                      className="air-field"
                      name="corrected-word"
                      autoComplete="off"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      value={recognised.items[wordIndex]?.text ?? ""}
                      onChange={(e) =>
                        patchToolState(OCR_ID, {
                          layout: correctWord(layout, recognised, wordIndex, e.currentTarget.value),
                        })
                      }
                    />
                  </label>
                </div>
              )}
            </details>
          )}
        </section>
        <section
          className="pdf-ocr-preview__source"
          aria-label={`Source, page ${selectedPage + 1}`}
        >
          <h3 className="air-label">Source</h3>
          <div className="pdf-ocr-preview__paper">
            {page && (
              <PageThumb
                fit
                page={page}
                alt={`Page ${selectedPage + 1}`}
                className="bg-white shadow-sm"
              />
            )}
          </div>
        </section>
      </div>
    </section>
  );
}

export function Panel() {
  const { doc, busyLabel, selectedPage } = useEditorRead();
  const { applyTransform, patchToolState, setActiveTool, setSelectedPage } = useEditorActions();
  const slice = useToolSlice(OCR_ID);
  const language = (slice.language as string) ?? "eng";
  const hasPreview = ocrHasPreview(slice, doc);
  const layout = hasPreview ? (slice.layout as LayoutPage[]) : [];
  const review = hasPreview ? (slice.wordReview as WordReview | undefined) : undefined;
  const current = review?.open ? review.words[review.index] : undefined;
  const reviewButton = useRef<HTMLButtonElement>(null);
  const applyButton = useRef<HTMLButtonElement>(null);
  const readyMessage = useRef<HTMLParagraphElement>(null);
  const scanSettings = useRef<HTMLDetailsElement>(null);
  const returnFocus = useRef<"review" | "apply" | "result" | null>(null);
  const latestLayout = useRef(slice.layout);
  latestLayout.current = slice.layout;
  const newPages = layout.filter((p) => p.source === "ocr" && p.items.length > 0).length;
  const missingPositions = layout.some(
    (p) => p.source === "ocr" && p.text.trim() && !p.items.length,
  );
  const [extracting, setExtracting] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const reviewed = !!review?.words.length && review.index === review.words.length;
  const busy = busyLabel !== null;
  const pending = !!doc?.objects.length;

  useEffect(() => {
    setExtracting(false);
    setProgress(null);
    setError(null);
    return () => {
      request.current?.abort();
    };
  }, [doc]);
  useEffect(() => {
    if (slice.sourceDoc && slice.sourceDoc !== doc)
      patchToolState(OCR_ID, {
        sourceDoc: null,
        layout: null,
        wordReview: null,
        notice: "Document changed. Extract again to use the current pages.",
      });
  }, [doc, slice.sourceDoc, patchToolState]);

  useEffect(() => {
    if (current && current.pageIndex !== selectedPage && review)
      patchToolState(OCR_ID, { wordReview: { ...review, open: false } });
    if (!current && !extracting && returnFocus.current) {
      const target =
        returnFocus.current === "result"
          ? readyMessage
          : returnFocus.current === "apply" && !applyButton.current?.disabled
            ? applyButton
            : reviewButton;
      returnFocus.current = null;
      target.current?.focus();
    }
  }, [current, selectedPage, review, extracting, patchToolState]);

  const step = (index: number) => {
    if (!review) return;
    const target = review.words[index];
    if (target) setSelectedPage(target.pageIndex);
    else returnFocus.current = "apply";
    patchToolState(OCR_ID, { wordReview: { ...review, index, open: !!target } });
  };

  const extract = async () => {
    if (!doc || busy || pending || extracting) return;
    const controller = new AbortController();
    request.current?.abort();
    request.current = controller;
    const { signal } = controller;
    setExtracting(true);
    setError(null);
    setProgress("Reading pages…");
    patchToolState(OCR_ID, { notice: null });
    try {
      const pages = await extractTextGeometry(docToFile(doc), {
        language,
        ocr: "image-only",
        signal,
        onProgress: (done, total) => {
          if (!signal.aborted)
            setProgress(
              done === total ? "Checking scanned pages…" : `Reading page ${done} of ${total}…`,
            );
        },
        onOcrPage: (done, total) => {
          if (!signal.aborted) setProgress(`Recognised ${done} of ${total} scanned pages…`);
        },
      });
      if (signal.aborted) return;
      // A fresh scan only replaces the review it started from. The full-word
      // editor remains usable while the new language model is being loaded.
      if (slice.layout !== latestLayout.current) {
        setError("A word changed during the scan. Your corrections are still ready to apply.");
        return;
      }
      if (newPages && !pages.some((page) => page.source === "ocr" && page.items.length)) {
        setError(
          "The new scan found no words on the scanned pages. Your previous text is still available.",
        );
        return;
      }
      if (
        document.activeElement === document.body ||
        scanSettings.current?.contains(document.activeElement)
      ) {
        returnFocus.current = "result";
      }
      if (scanSettings.current) scanSettings.current.open = false;
      patchToolState(OCR_ID, {
        sourceDoc: doc,
        layout: pages,
        previewView: "text",
        wordReview: prepareWordReview(pages),
      });
    } catch (e) {
      if (!signal.aborted)
        setError(
          e instanceof Error
            ? `Couldn't extract text. ${e.message}`
            : "Couldn't extract text. Please try again.",
        );
    } finally {
      if (!signal.aborted) {
        setExtracting(false);
        setProgress(null);
      }
    }
  };

  const makeSearchable = async () => {
    if (!hasPreview || !newPages || missingPositions || pending || busy || extracting) return;
    try {
      let applied = false;
      await applyTransform(async (d) => {
        if (d !== slice.sourceDoc) throw new Error("Document changed. Extract text again first.");
        const bytes = await createSearchablePdfFromLayout(docToFile(d), layout);
        applied = true;
        return { bytes, label: "OCR — searchable text" };
      });
      if (applied)
        patchToolState(OCR_ID, {
          sourceDoc: null,
          layout: null,
          wordReview: null,
          notice: "Searchable text added. You can undo this change.",
        });
    } catch {
      /* The editor's error banner preserves the preview for retry/copy. */
    }
  };

  if (doc && review && current && current.pageIndex === selectedPage) {
    const page = layout[current.pageIndex];
    return (
      <OcrWordReview
        bytes={doc.bytes}
        page={page}
        word={page.items[current.wordIndex]}
        review={review}
        onChange={(value) =>
          patchToolState(OCR_ID, { layout: correctWord(layout, page, current.wordIndex, value) })
        }
        onStep={step}
        onClose={() => {
          returnFocus.current = "review";
          patchToolState(OCR_ID, { wordReview: { ...review, open: false } });
        }}
      />
    );
  }

  const languageField = (
    <div>
      <label htmlFor="ocr-language" className="air-label">
        Text language
      </label>
      <Select
        id="ocr-language"
        value={language}
        options={LANGUAGES}
        disabled={extracting || busy}
        onChange={(value) => {
          setError(null);
          patchToolState(OCR_ID, { language: value, notice: null });
        }}
      />
    </div>
  );

  return (
    <div className="pdf-ocr-panel">
      {!hasPreview && (
        <>
          <p>
            Make scanned pages searchable. Review the recognised text before adding it to your PDF.
          </p>
          {languageField}
        </>
      )}
      {pending && (
        <div className="air-notice pdf-ocr-panel__notice" role="status">
          <p>Apply pending marks before extracting text, so recognition uses the finished page.</p>
          {hasPendingDestructive(doc) && (
            <button
              type="button"
              className="air-button"
              disabled={busy}
              onClick={() => {
                void applyTransform(async (d) => ({
                  bytes: d.bytes,
                  label: "Apply redactions & erase marks",
                })).catch(() => {});
              }}
            >
              Apply redactions & erase marks
            </button>
          )}
          {placedMarkTools
            .filter((t) => doc?.objects.some((o) => o.kind === t.kind))
            .map((t) => (
              <button
                key={t.id}
                type="button"
                className="air-button"
                disabled={busy}
                onClick={() => setActiveTool(t.id)}
              >
                Review {t.label}
              </button>
            ))}
        </div>
      )}
      {hasPreview ? (
        <>
          <p ref={readyMessage} tabIndex={-1} className="air-help" role="status">
            {reviewed &&
              (review.words.length === 1
                ? "Word reviewed. "
                : `Reviewed all ${review.words.length} uncertain words. `)}
            {missingPositions
              ? "Word positions are missing. Open Scan settings to scan these pages again."
              : newPages
                ? `${newPages} scanned ${newPages === 1 ? "page is" : "pages are"} ready.`
                : layout.some((p) => p.items.length)
                  ? "This document already has searchable text. Its existing text layer will be kept."
                  : "No text detected. Check the source and language, then try again."}
          </p>
          {review && review.words.length > 0 && (
            <button
              ref={reviewButton}
              type="button"
              className="air-button"
              disabled={busy || extracting}
              onClick={() => step(reviewed ? 0 : review.index)}
            >
              {reviewed
                ? "Review again"
                : review.index
                  ? `Resume word review (${review.index + 1} of ${review.words.length})`
                  : `Review uncertain words (${review.words.length})`}
            </button>
          )}
          <button
            type="button"
            className="air-button air-button--primary"
            ref={applyButton}
            onClick={() => void makeSearchable()}
            disabled={busy || extracting || !newPages || missingPositions || pending}
            aria-busy={busy}
          >
            Make searchable
          </button>
          <details ref={scanSettings} className="pdf-ocr-scan-settings">
            <summary className="air-button air-button--quiet">
              Scan settings <ChevronDown aria-hidden="true" size={16} />
            </summary>
            <div className="pdf-ocr-panel">
              {languageField}
              <p className="air-help">A new scan replaces the current text and corrections.</p>
              <button
                type="button"
                className="air-button"
                disabled={busy || pending || extracting}
                aria-busy={extracting}
                onClick={() => void extract()}
              >
                {extracting ? "Scanning…" : "Replace scan"}
              </button>
            </div>
          </details>
        </>
      ) : (
        <button
          type="button"
          className="air-button air-button--primary"
          onClick={() => void extract()}
          disabled={!doc || extracting || busy || pending}
          aria-busy={extracting}
        >
          {extracting ? (
            <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
          ) : (
            <ScanText className="size-4" aria-hidden="true" />
          )}
          {extracting ? "Working…" : "Extract text"}
        </button>
      )}
      {progress && (
        <p role="status" className="air-help">
          {progress}
        </p>
      )}
      {typeof slice.notice === "string" && (
        <p role="status" className="air-help">
          {slice.notice}
        </p>
      )}
      {error && (
        <p role="alert" className="air-notice air-notice--error">
          <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
      {!hasPreview && (
        <p className="air-help">
          Recognition runs on your device. The first scan downloads the selected language model.
        </p>
      )}
    </div>
  );
}
