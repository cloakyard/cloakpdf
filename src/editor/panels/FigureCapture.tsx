import { Copy, Download } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { downloadBlob } from "../../utils/file-helpers.ts";
import { renderFigure } from "../../utils/pdf-renderer.ts";
import { hasPendingDestructive, nextId, placedMarkTools } from "../doc.ts";
import { useEditorActions, useEditorRead, useToolSlice } from "../EditorContext.tsx";
import { RegionStage } from "../RegionStage.tsx";
import type { FractionRect } from "../types.ts";

const TOOL = "select-text";
interface Figure {
  id: string;
  bytes: Uint8Array;
  page: number;
  area: FractionRect;
}

function useFigure() {
  const { doc, selectedPage, busyLabel } = useEditorRead();
  const saved = useToolSlice(TOOL).figure as Figure | undefined;
  const pending = placedMarkTools.find((tool) =>
    doc?.objects.some((o) => o.kind === tool.kind && o.pageIndex === selectedPage),
  );
  const blocked = hasPendingDestructive(doc) || !!pending;
  const figure =
    !blocked && saved?.bytes === doc?.bytes && saved?.page === selectedPage ? saved : undefined;
  return { doc, selectedPage, figure, busy: busyLabel !== null, blocked, pending };
}

export function FigureStage() {
  const { doc, selectedPage, figure, busy, blocked } = useFigure();
  const { patchToolState } = useEditorActions();
  const onBox = useCallback(
    (area: FractionRect) => {
      if (!doc || blocked || busy) return;
      patchToolState(TOOL, {
        figure: {
          id: nextId("figure"),
          bytes: doc.bytes,
          page: selectedPage,
          area,
        } satisfies Figure,
      });
    },
    [doc, blocked, busy, selectedPage, patchToolState],
  );
  return (
    <RegionStage
      key={selectedPage}
      revision={doc?.bytes}
      area={figure?.area}
      touchMagnifier="figure"
      busy={blocked || busy}
      onBox={onBox}
    />
  );
}

export function FigurePanel() {
  const { doc, selectedPage, figure, busy, pending } = useFigure();
  const { setActiveTool } = useEditorActions();
  return (
    <section aria-label="Figure capture" tabIndex={-1}>
      {pending ? (
        <>
          <p className="air-help">
            Apply the {pending.label} on this page before copying a figure.
          </p>
          <button className="air-button" type="button" onClick={() => setActiveTool(pending.id)}>
            Review {pending.label}
          </button>
        </>
      ) : doc && figure ? (
        <FigureOutput key={figure.id} figure={figure} fileName={doc.fileName} busy={busy} />
      ) : (
        <p className="air-help">
          Drag around the figure and its caption on page {selectedPage + 1}, or tap two opposite
          corners.
        </p>
      )}
      {!pending && (
        <details className="pdf-selection-help">
          <summary>Keyboard selection</summary>
          <p className="air-help">
            Focus the page. Move with the arrow keys and press Enter at each corner. Hold Shift for
            larger steps.
          </p>
        </details>
      )}
    </section>
  );
}

function FigureOutput({
  figure,
  fileName,
  busy,
}: {
  figure: Figure;
  fileName: string;
  busy: boolean;
}) {
  const [image, setImage] = useState<Awaited<ReturnType<typeof renderFigure>>>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [copying, setCopying] = useState(false);
  const copyInFlight = useRef(false);
  const live = useRef(false);
  const canCopy =
    typeof ClipboardItem !== "undefined" &&
    typeof navigator.clipboard?.write === "function" &&
    (ClipboardItem.supports?.("image/png") ?? true);
  useEffect(() => {
    live.current = true;
    const controller = new AbortController();
    void renderFigure(figure.bytes, figure.page, figure.area, controller.signal).then(
      (result) => {
        if (!controller.signal.aborted) setImage(result);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => {
      live.current = false;
      controller.abort();
    };
  }, [figure, retry]);

  const copy = async () => {
    if (!image || busy || copyInFlight.current) return;
    copyInFlight.current = true;
    setCopying(true);
    setFeedback("");
    try {
      // The PNG is already prepared. WebKit requires write() in the tap's activation.
      await navigator.clipboard.write([new ClipboardItem({ "image/png": image.blob })]);
      if (live.current) setFeedback("Image copied.");
    } catch {
      if (live.current) setFeedback("Copy is unavailable. Choose Save PNG to keep this figure.");
    } finally {
      copyInFlight.current = false;
      if (live.current) setCopying(false);
    }
  };
  if (failed)
    return (
      <>
        <p className="air-notice air-notice--error" role="alert">
          Couldn't prepare this image. Retry or select a smaller area.
        </p>
        <button
          type="button"
          className="air-button"
          onClick={(event) => {
            // The retry button is replaced by the image actions while rendering.
            event.currentTarget.closest("section")?.focus({ preventScroll: true });
            setFailed(false);
            setRetry(retry + 1);
          }}
        >
          Retry image
        </button>
      </>
    );
  return (
    <>
      <p className="air-help" role="status">
        {image
          ? `Page ${figure.page + 1} · ${image.width} × ${image.height} px`
          : "Preparing image…"}
      </p>
      <div className="pdf-selection-actions">
        {canCopy && (
          <button
            className="air-button air-button--primary"
            type="button"
            disabled={!image || busy}
            aria-disabled={copying || !image || busy}
            aria-busy={copying}
            onClick={() => void copy()}
          >
            <Copy size={16} aria-hidden="true" />
            Copy image
          </button>
        )}
        <button
          className={canCopy ? "air-button" : "air-button air-button--primary"}
          type="button"
          disabled={!image || busy}
          onClick={() => {
            if (!image) return;
            try {
              downloadBlob(
                image.blob,
                `${fileName.replace(/\.pdf$/i, "")}-page-${figure.page + 1}-figure.png`,
              );
              setFeedback("PNG download requested.");
            } catch {
              setFeedback("Couldn't save this image. Try Save PNG again.");
            }
          }}
        >
          <Download size={16} aria-hidden="true" />
          Save PNG
        </button>
      </div>
      <p className="air-help" role="status">
        <span>{feedback}</span>
      </p>
    </>
  );
}
