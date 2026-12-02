import { useEffect, useRef } from "react";
import { PdfSourceCrop } from "./PdfSourceCrop.tsx";
import type { LayoutItem, LayoutPage } from "../../utils/layout-extract.ts";

export interface WordReview {
  words: { pageIndex: number; wordIndex: number }[];
  index: number;
  open: boolean;
}

export function prepareWordReview(layout: LayoutPage[]): WordReview {
  // A score is a triage signal. Every other word remains available in Correct a word.
  const words = layout.flatMap((page, pageIndex) =>
    page.source === "ocr"
      ? page.items.flatMap((word, wordIndex) =>
          typeof word.confidence === "number" && word.confidence >= 0 && word.confidence < 80
            ? [{ pageIndex, wordIndex }]
            : [],
        )
      : [],
  );
  return { words, index: 0, open: false };
}

export function OcrWordReview({
  bytes,
  page,
  word,
  review,
  onChange,
  onStep,
  onClose,
}: {
  bytes: Uint8Array;
  page: LayoutPage;
  word: LayoutItem;
  review: WordReview;
  onChange: (value: string) => void;
  onStep: (index: number) => void;
  onClose: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const composing = useRef(false);
  const confirmingCandidate = useRef(false);
  useEffect(() => {
    heading.current?.focus();
  }, [review.index]);
  const left = Math.max(0, word.x - 0.3 * word.height);
  const top = Math.max(0, word.y - 0.55 * word.height);
  const right = Math.min(page.width, word.x + word.width + 0.3 * word.height);
  const bottom = Math.min(page.height, word.y + 1.65 * word.height);
  const last = review.index === review.words.length - 1;
  return (
    <section className="pdf-ocr-panel" aria-label="Review uncertain words">
      <h3 className="air-label" tabIndex={-1} ref={heading}>
        Word {review.index + 1} of {review.words.length} · Page {page.pageNumber}
      </h3>
      <PdfSourceCrop
        bytes={bytes}
        pageNumber={page.pageNumber}
        area={{
          xPct: left / page.width,
          yPct: top / page.height,
          wPct: (right - left) / page.width,
          hPct: (bottom - top) / page.height,
        }}
        label={`Original scan around the word on page ${page.pageNumber}`}
      />
      <form
        className="pdf-ocr-panel"
        aria-label="Correct the recognised word"
        onSubmit={(event) => {
          event.preventDefault();
          if (!composing.current && !confirmingCandidate.current) onStep(review.index + 1);
        }}
      >
        <label className="pdf-property-field">
          Recognised word
          <input
            className="air-field"
            name="recognised-word"
            value={word.text}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint={last ? "done" : "next"}
            onCompositionStart={() => {
              composing.current = true;
            }}
            onCompositionEnd={() => {
              composing.current = false;
            }}
            onKeyDown={(event) => {
              confirmingCandidate.current =
                event.key === "Enter" &&
                (composing.current ||
                  event.nativeEvent.isComposing ||
                  event.nativeEvent.keyCode === 229);
            }}
            onKeyUp={() => {
              confirmingCandidate.current = false;
            }}
            onBlur={() => {
              composing.current = false;
              confirmingCandidate.current = false;
            }}
            onChange={(event) => onChange(event.currentTarget.value)}
          />
        </label>
        <div className="pdf-ocr-review-actions">
          {review.index > 0 && (
            <button type="button" className="air-button" onClick={() => onStep(review.index - 1)}>
              Previous word
            </button>
          )}
          <button type="submit" className="air-button air-button--primary">
            {last ? "Finish review" : "Next word"}
          </button>
        </div>
      </form>
      <button type="button" className="air-button air-button--quiet" onClick={onClose}>
        Back to OCR
      </button>
    </section>
  );
}
