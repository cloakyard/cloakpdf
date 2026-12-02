import { useEffect, useRef, useState } from "react";
import type { RenderTask, PDFDocumentLoadingTask, PDFPageProxy } from "pdfjs-dist";
import { pdfjsLib } from "../../utils/pdf-renderer.ts";
import { PDFJS_WASM_URL } from "../../utils/pdfjs-config.ts";
import type { FracRect } from "../../utils/text-select.ts";

/** Render a small window of the original, already-rotated PDF page. Rendering
 * the window directly avoids upscaling a page thumbnail or allocating a large
 * zoomed page canvas. Consecutive words share the same PDF.js document. */
export function PdfSourceCrop({
  bytes,
  pageNumber,
  area,
  unrotate = 0,
  label,
  focusAt,
}: {
  bytes: Uint8Array;
  pageNumber: number;
  area: FracRect;
  unrotate?: number;
  label: string;
  /** Keep the edited column in view when a source row extends past the viewport. */
  focusAt?: number;
}) {
  const task = useRef<PDFDocumentLoadingTask | null>(null);
  const decodedPage = useRef<PDFPageProxy | null>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const { xPct, yPct, wPct, hPct } = area;
  const frame = useRef<HTMLDivElement>(null);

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
      const rotation = (source.rotate - unrotate + 360) % 360;
      const natural = source.getViewport({ scale: 1, rotation });
      const left = xPct * natural.width;
      const top = yPct * natural.height;
      const width = wPct * natural.width;
      const height = hPct * natural.height;
      if (width <= 0 || height <= 0) throw new Error("Empty source region");
      const scale = Math.min(8, 120 / height, 2400 / width);
      canvas.style.setProperty("--pdf-source-aspect", String(width / height));
      canvas.width = Math.max(1, Math.ceil(width * scale));
      canvas.height = Math.max(1, Math.ceil(height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Source preview unavailable");
      rendering = source.render({
        canvas,
        canvasContext: ctx,
        viewport: source.getViewport({ scale, rotation }),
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
  }, [bytes, attempt, pageNumber, unrotate, xPct, yPct, wPct, hPct]);

  useEffect(() => {
    const view = frame.current;
    if (view && focusAt !== undefined && status === "ready")
      view.scrollLeft = focusAt * view.scrollWidth - view.clientWidth / 2;
  }, [focusAt, status]);

  return (
    <div
      className={focusAt === undefined ? "pdf-ocr-word-crop" : "pdf-table-row-source air-scroll"}
      ref={frame}
      role={focusAt === undefined ? undefined : "region"}
      aria-label={focusAt === undefined ? undefined : label}
      tabIndex={focusAt === undefined ? undefined : 0}
    >
      <canvas
        key={`${pageNumber}-${xPct}-${yPct}-${wPct}-${hPct}-${unrotate}-${attempt}`}
        ref={surface}
        hidden={status !== "ready"}
        role="img"
        aria-label={label}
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
