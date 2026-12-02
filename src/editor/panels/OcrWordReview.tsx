import { useEffect, useRef, useState } from "react";
import type { RenderTask, PDFDocumentLoadingTask, PDFPageProxy } from "pdfjs-dist";
import { pdfjsLib } from "../../utils/pdf-renderer.ts";
import { PDFJS_WASM_URL } from "../../utils/pdfjs-config.ts";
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

/** Render a small window of the original, already-rotated PDF page. Rendering
 * the window directly avoids upscaling a page thumbnail or allocating a large
 * zoomed page canvas. Consecutive words share the same PDF.js document. */
function WordCrop({
  bytes,
  page,
  word,
}: {
  bytes: Uint8Array;
  page: LayoutPage;
  word: LayoutItem;
}) {
  const task = useRef<PDFDocumentLoadingTask | null>(null);
  const decodedPage = useRef<PDFPageProxy | null>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const { x, y, width, height } = word;
  const { pageNumber, width: pageWidth, height: pageHeight } = page;

  useEffect(() => {
    const loading = pdfjsLib.getDocument({ data: bytes.slice(), wasmUrl: PDFJS_WASM_URL });
    task.current = loading;
    return () => {
      task.current = null;
      decodedPage.current = null;
      void loading.destroy();
    };
  }, [bytes, attempt]);

  useEffect(() => {
    const canvas = surface.current;
    const loading = task.current;
    if (!canvas || !loading) return;
    let active = true;
    let rendering: RenderTask | undefined;
    setStatus("loading");
    const render = async () => {
      const pdf = await loading.promise;
      if (!active) return;
      const source = await pdf.getPage(pageNumber);
      if (!active) return;
      // Reuse decoded page images across nearby words, releasing them at page boundaries.
      if (decodedPage.current !== source) {
        decodedPage.current?.cleanup();
        decodedPage.current = source;
      }
      const left = Math.max(0, x - 0.3 * height);
      const top = Math.max(0, y - 0.55 * height);
      const right = Math.min(pageWidth, x + width + 0.3 * height);
      const bottom = Math.min(pageHeight, y + 1.65 * height);
      if (right <= left || bottom <= top || height <= 0) throw new Error("Empty source region");
      const scale = Math.min(8, 56 / height, 1000 / (right - left), 220 / (bottom - top));
      canvas.width = Math.max(1, Math.ceil((right - left) * scale));
      canvas.height = Math.max(1, Math.ceil((bottom - top) * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Source preview unavailable");
      rendering = source.render({
        canvas,
        canvasContext: ctx,
        viewport: source.getViewport({ scale }),
        transform: [1, 0, 0, 1, -left * scale, -top * scale],
        background: "#ffffff",
      });
      await rendering.promise;
      if (active) setStatus("ready");
    };
    void render().catch(() => {
      if (active) setStatus("error");
    });
    return () => {
      active = false;
      rendering?.cancel();
    };
  }, [bytes, attempt, pageNumber, pageWidth, pageHeight, x, y, width, height]);

  return (
    <div className="pdf-ocr-word-crop">
      <canvas
        key={`${pageNumber}-${x}-${y}-${width}-${height}-${attempt}`}
        ref={surface}
        hidden={status !== "ready"}
        role="img"
        aria-label={`Original scan around the word on page ${pageNumber}`}
      />
      {status === "loading" && (
        <span className="air-help" role="status">
          Opening original…
        </span>
      )}
      {status === "error" && (
        <>
          <span className="air-help" role="status">
            Original preview unavailable.
          </span>
          <button type="button" className="air-button" onClick={() => setAttempt(attempt + 1)}>
            Retry preview
          </button>
        </>
      )}
    </div>
  );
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
  const last = review.index === review.words.length - 1;
  return (
    <section className="pdf-ocr-panel" aria-label="Review uncertain words">
      <h3 className="air-label" tabIndex={-1} ref={heading}>
        Word {review.index + 1} of {review.words.length} · Page {page.pageNumber}
      </h3>
      <WordCrop bytes={bytes} page={page} word={word} />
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
