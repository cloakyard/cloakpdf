import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { pdfjsLib, renderPage } from "../utils/pdf-renderer.ts";
import { PDFJS_WASM_URL } from "../utils/pdfjs-config.ts";

function releaseCanvas(canvas: HTMLCanvasElement) {
  canvas.remove();
  canvas.width = canvas.height = 0;
}

export function FinalPdfPreview({
  file,
  initialPage,
  initialZoom = 1,
  onPageChange,
  onZoomChange,
  source = false,
}: {
  file: File;
  initialPage: number;
  initialZoom?: number;
  onPageChange?: (zeroBasedPage: number) => void;
  onZoomChange?: (zoom: number) => void;
  source?: boolean;
}) {
  const pageLabel = source ? "Document" : "Final PDF";
  const [loaded, setLoaded] = useState<{ file: File; pdf: PDFDocumentProxy } | null>(null);
  const pdf = loaded?.file === file ? loaded.pdf : null;
  const [pageNumber, setPageNumber] = useState(initialPage + 1);
  const [entry, setEntry] = useState(String(initialPage + 1));
  const [submitted, setSubmitted] = useState(false);
  const [zoom, setZoom] = useState(initialZoom);
  const [retry, setRetry] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const [paint, setPaint] = useState<"loading" | "ready" | "error">("loading");
  const paper = useRef<HTMLDivElement>(null);
  const displayed = useRef<{
    pdf: PDFDocumentProxy;
    page: number;
    canvas: HTMLCanvasElement;
  } | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [space, setSpace] = useState({ width: 0, height: 0 });
  const anchor = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  useEffect(() => {
    let active = true;
    const url = URL.createObjectURL(file);
    const task = pdfjsLib.getDocument({ url, wasmUrl: PDFJS_WASM_URL });
    setLoadError(false);
    setLoaded(null);
    setPaint("loading");
    void task.promise.then(
      (pdf) => {
        if (!active) return;
        setLoaded({ file, pdf });
      },
      () => {
        if (active) setLoadError(true);
      },
    );
    return () => {
      active = false;
      if (displayed.current) releaseCanvas(displayed.current.canvas);
      displayed.current = null;
      const release = () => URL.revokeObjectURL(url);
      void task.destroy().then(release, release);
    };
  }, [file, retry]);

  useEffect(() => {
    const host = viewport.current;
    if (!host) return;
    const measure = () =>
      setSpace((old) =>
        old.width === host.clientWidth && old.height === host.clientHeight
          ? old
          : { width: host.clientWidth, height: host.clientHeight },
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = paper.current;
    if (!pdf || !host || !space.width || !space.height) return;
    const controller = new AbortController();
    const previous = displayed.current;
    if (!previous || previous.pdf !== pdf || previous.page !== pageNumber) {
      if (previous) releaseCanvas(previous.canvas);
      displayed.current = null;
      setPaint("loading");
    }
    void (async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (controller.signal.aborted) return;
        const natural = page.getViewport({ scale: 1 });
        const fit = Math.min(space.width / natural.width, space.height / natural.height);
        const width = natural.width * fit * zoom;
        const scale = fit * zoom * (window.devicePixelRatio || 1);
        const { canvas } = await renderPage(pdf, pageNumber, scale, true, controller.signal);
        if (controller.signal.aborted) {
          canvas.width = canvas.height = 0;
          return;
        }
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", `${pageLabel}, page ${pageNumber} of ${pdf.numPages}`);
        host.style.width = width + "px";
        // Keep the last sharp view visible while the same page is being redrawn.
        host.replaceChildren(canvas);
        if (displayed.current) releaseCanvas(displayed.current.canvas);
        displayed.current = { pdf, page: pageNumber, canvas };
        const scroll = viewport.current;
        if (scroll && anchor.current) {
          const point = anchor.current;
          const box = host.getBoundingClientRect();
          const frame = scroll.getBoundingClientRect();
          scroll.scrollBy(
            box.x + box.width * point.x - frame.x - point.left,
            box.y + box.height * point.y - frame.y - point.top,
          );
          anchor.current = null;
        }
        setPaint("ready");
      } catch {
        if (!controller.signal.aborted) {
          if (displayed.current) releaseCanvas(displayed.current.canvas);
          displayed.current = null;
          setPaint("error");
        }
      }
    })();
    return () => controller.abort();
  }, [pdf, pageLabel, pageNumber, space, zoom]);

  const magnify = (factor: number) => {
    const box = paper.current?.getBoundingClientRect();
    const frame = viewport.current?.getBoundingClientRect();
    if (box?.width && box.height && frame) {
      const x = (Math.max(box.left, frame.left) + Math.min(box.right, frame.right)) / 2;
      const y = (Math.max(box.top, frame.top) + Math.min(box.bottom, frame.bottom)) / 2;
      anchor.current = {
        x: (x - box.left) / box.width,
        y: (y - box.top) / box.height,
        left: x - frame.left,
        top: y - frame.top,
      };
    }
    setZoom(factor);
    onZoomChange?.(factor);
  };

  const go = (value: number) => {
    if (!pdf || !Number.isSafeInteger(value) || value < 1 || value > pdf.numPages) return;
    anchor.current = null;
    setPageNumber(value);
    onPageChange?.(value - 1);
    setEntry(String(value));
    setSubmitted(false);
    viewport.current?.scrollTo(0, 0);
  };
  const typedPage = /^\d+$/.test(entry.trim()) ? Number(entry) : NaN;
  const editing = entry !== String(pageNumber);
  const invalid = submitted && !!pdf && !(typedPage >= 1 && typedPage <= pdf.numPages);
  const failed = loadError || paint === "error";
  return (
    <>
      {pdf && (
        <div className="pdf-proof-controls">
          {pdf.numPages === 1 ? (
            <span className="air-help">Page 1 of 1</span>
          ) : (
            <form
              aria-label="Preview page navigation"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                go(typedPage);
              }}
            >
              <button
                type="button"
                className="air-icon-button air-button--quiet"
                aria-label="Previous preview page"
                disabled={pageNumber <= 1}
                onClick={() => go(pageNumber - 1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <label htmlFor="pdf-proof-page" className="air-help">
                Page
              </label>
              <input
                id="pdf-proof-page"
                name="preview-page"
                autoComplete="off"
                type="text"
                inputMode="numeric"
                enterKeyHint="go"
                className="air-field"
                aria-label="Preview page number"
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? "pdf-proof-page-error" : "pdf-proof-page-count"}
                value={entry}
                onChange={(e) => {
                  setEntry(e.currentTarget.value);
                  setSubmitted(false);
                }}
              />
              <span className="air-help" id="pdf-proof-page-count">
                of {pdf.numPages}
              </span>
              <button
                type={editing ? "submit" : "button"}
                className="air-icon-button air-button--quiet"
                aria-label={editing ? "Go to preview page" : "Next preview page"}
                disabled={!editing && pageNumber >= pdf.numPages}
                onClick={editing ? undefined : () => go(pageNumber + 1)}
              >
                {editing ? "Go" : <ChevronRight aria-hidden="true" />}
              </button>
            </form>
          )}
          <div role="group" aria-label="Preview zoom">
            <button
              type="button"
              className="air-icon-button air-button--quiet"
              aria-label="Zoom out of preview"
              disabled={zoom === 1}
              onClick={() => magnify(zoom / 2)}
            >
              <ZoomOut aria-hidden="true" />
            </button>
            <span className="air-help">{zoom === 1 ? "Fit" : `${zoom}×`}</span>
            <button
              type="button"
              className="air-icon-button air-button--quiet"
              aria-label="Zoom into preview"
              disabled={zoom === 8}
              onClick={() => magnify(zoom * 2)}
            >
              <ZoomIn aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      {invalid && (
        <p id="pdf-proof-page-error" role="alert" className="air-help air-help--error">
          Enter a page from 1 to {pdf?.numPages}.
        </p>
      )}
      <div
        className="pdf-proof-viewport air-scroll"
        data-zoomed={zoom > 1 || undefined}
        ref={viewport}
        role="region"
        aria-label={`${pageLabel} page preview`}
        tabIndex={zoom > 1 ? 0 : undefined}
      >
        {(!pdf || paint !== "ready") && (
          <div className="pdf-proof-status">
            <p role="status">
              {failed
                ? "This page couldn’t be displayed."
                : source
                  ? "Rendering document…"
                  : "Rendering final PDF…"}
            </p>
            {failed && (
              <button
                type="button"
                className="air-button"
                onClick={() => {
                  setPaint("loading");
                  setRetry((n) => n + 1);
                }}
              >
                Retry preview
              </button>
            )}
          </div>
        )}
        {pdf && <div ref={paper} className="pdf-proof-paper" />}
      </div>
    </>
  );
}
