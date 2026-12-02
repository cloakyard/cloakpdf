import { Check, FileText } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActionButton } from "../components/ActionButton.tsx";
import { AlertBox } from "../components/AlertBox.tsx";
import { FileDropZone } from "../components/FileDropZone.tsx";
import { FileQueue } from "../components/FileQueue.tsx";
import { SegmentedControl } from "../components/SegmentedControl.tsx";
import { useAsyncProcess } from "../hooks/useAsyncProcess.ts";
import { useFileQueue } from "../hooks/useFileQueue.ts";
import { downloadPdf } from "../utils/file-helpers.ts";
import { openEditorWithFile } from "../utils/nav.ts";
import { mergePdfs } from "../utils/pdf-operations.ts";
import { alternateScanPages } from "../utils/pdf/pages.ts";
import { readUnlockedPdf } from "../utils/pdf-security.ts";

function useScanThumbnails(file: File, count: number, reverse: boolean) {
  const [result, setResult] = useState<{
    file: File;
    reverse: boolean;
    images: (string | null)[];
  } | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const indices = Array.from({ length: Math.min(2, count) }, (_, i) =>
      reverse ? count - 1 - i : i,
    );
    let release: (() => void) | undefined;
    void import("../utils/pdf-renderer.ts")
      .then(async ({ renderPagePreviews, revokeThumbnails }) => {
        const images = await renderPagePreviews(file, indices, undefined, controller.signal, 192);
        release = () => revokeThumbnails(images.filter((url): url is string => url !== null));
        if (controller.signal.aborted) release();
        else setResult({ file, reverse, images });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ file, reverse, images: [] });
      });
    return () => {
      controller.abort();
      release?.();
    };
  }, [file, count, reverse]);
  return result?.file === file && result.reverse === reverse ? result.images : null;
}

function ScanPairPreview({
  front,
  back,
  fronts,
  backs,
  reverse,
}: {
  front: File;
  back: File;
  fronts: number;
  backs: number;
  reverse: boolean;
}) {
  const frontImages = useScanThumbnails(front, fronts, false);
  const backImages = useScanThumbnails(back, backs, reverse);
  const order = alternateScanPages(Math.min(fronts, 2), Math.min(backs, 2), false);
  const extra = Math.abs(fronts - backs);
  return (
    <section className="pdf-scan-preview" aria-label="Scan order preview">
      <p className="air-help">
        Fronts from <strong>{front.name}</strong> · Backs from <strong>{back.name}</strong>
      </p>
      <ol aria-label="First pages in the merged PDF">
        {order.map(({ side, page }) => {
          const image = (side ? backImages : frontImages)?.[page];
          const number = side && reverse ? backs - page : page + 1;
          return (
            <li key={side + "-" + page}>
              <div className="pdf-scan-thumbnail">
                {image ? <img src={image} alt="" /> : <FileText size={18} aria-hidden="true" />}
              </div>
              <span>
                {side ? "Back" : "Front"} {number}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="air-help" role="status">
        {fronts + backs} pages in total.
        {extra > 0 &&
          ` The ${extra === 1 ? "unpaired page goes" : `${extra} unpaired pages go`} at the end.`}
      </p>
    </section>
  );
}

export default function MergePdf() {
  const queue = useFileQueue();
  const task = useAsyncProcess();
  const [encryptedFile, setEncryptedFile] = useState<File | null>(null);
  const [checking, setChecking] = useState(false);
  const [completed, setCompleted] = useState<symbol | null>(null);
  const accepting = useRef<AbortController | null>(null);
  const [pageCounts] = useState(() => new WeakMap<File, number>());
  const [scan, setScan] = useState<{ pair: string; reverseBacks: boolean } | null>(null);
  const pair = queue.displayed.length === 2 ? queue.displayed.map(({ id }) => id).join(":") : null;
  const alternate = scan?.pair === pair ? scan : null;
  useEffect(() => () => accepting.current?.abort(), []);
  const handleFiles = async (files: File[]) => {
    if (task.processing || accepting.current) return;
    if (files.some((file) => file.type !== "application/pdf" && !/\.pdf$/i.test(file.name))) {
      task.setError("Choose PDF files only. Your existing file order has been kept.");
      return;
    }
    const controller = new AbortController();
    accepting.current = controller;
    setChecking(true);
    task.setError(null);
    try {
      for (const file of files) {
        const pdf = await readUnlockedPdf(file, controller.signal);
        controller.signal.throwIfAborted();
        if (!pdf) {
          setEncryptedFile(file);
          return;
        }
        pageCounts.set(file, pdf.getPageCount());
      }
      setEncryptedFile(null);
      queue.append(files);
    } catch {
      if (!controller.signal.aborted)
        task.setError(
          "Couldn’t read these PDFs. Choose valid PDF files and try again; your file order has been kept.",
        );
    } finally {
      accepting.current = null;
      if (!controller.signal.aborted) setChecking(false);
    }
  };
  const clearEncrypted = useCallback(() => setEncryptedFile(null), []);
  const runMerge = async (edit: boolean) => {
    if (queue.displayed.length < 2 || accepting.current) return;
    setCompleted(null);
    const input = queue.displayed;
    await task.run(async (signal) => {
      const bytes = await mergePdfs(
        input.map((item) => item.file),
        alternate ?? undefined,
        signal,
      );
      signal.throwIfAborted();
      if (edit)
        openEditorWithFile(new File([bytes.slice()], "merged.pdf", { type: "application/pdf" }));
      else {
        downloadPdf(bytes, "merged.pdf");
        setCompleted(queue.revision);
      }
    }, "Failed to merge PDFs. Please check your files and try again.");
  };
  return (
    <div className="pdf-constructor">
      <FileDropZone
        accept=".pdf,application/pdf"
        multiple
        onFiles={handleFiles}
        disabled={checking || task.processing}
        encryptedFile={encryptedFile}
        onClearEncrypted={clearEncrypted}
        label="Drop PDF files here"
        hint="Select 2 or more PDF files to merge"
      />
      <span className="sr-only" role="status">
        {checking ? "Checking PDF files…" : ""}
      </span>
      <FileQueue queue={queue} disabled={checking || task.processing} />
      {pair && (
        <section className="pdf-scan-options" aria-label="Merge order">
          <SegmentedControl
            ariaLabel="Merge order"
            value={alternate ? "alternate" : "append"}
            disabled={checking || task.processing}
            options={[
              { value: "append", label: "File order" },
              { value: "alternate", label: "Alternate pages" },
            ]}
            onChange={(mode) => {
              if ((mode === "alternate") === Boolean(alternate)) return;
              setCompleted(null);
              setScan(mode === "alternate" ? { pair, reverseBacks: false } : null);
            }}
          />
          {alternate && (
            <>
              <label className="air-check-label">
                <input
                  type="checkbox"
                  className="air-check"
                  checked={alternate.reverseBacks}
                  disabled={checking || task.processing}
                  onChange={(e) => {
                    setCompleted(null);
                    setScan({ pair, reverseBacks: e.target.checked });
                  }}
                />
                Reverse backs
              </label>
              <ScanPairPreview
                front={queue.displayed[0].file}
                back={queue.displayed[1].file}
                fronts={pageCounts.get(queue.displayed[0].file)!}
                backs={pageCounts.get(queue.displayed[1].file)!}
                reverse={alternate.reverseBacks}
              />
            </>
          )}
        </section>
      )}
      {queue.displayed.length > 0 && (
        <ActionButton
          onClick={() => runMerge(false)}
          processing={task.processing}
          disabled={checking || queue.displayed.length < 2}
          label={`Merge ${queue.displayed.length} files & download`}
          processingLabel="Merging…"
          secondaryLabel="Merge & edit"
          onSecondaryClick={() => runMerge(true)}
        />
      )}
      {queue.displayed.length === 1 && (
        <p className="air-help">Add one more PDF to merge these files.</p>
      )}
      {completed === queue.revision && (
        <div className="air-notice air-notice--success pdf-result" role="status">
          <Check size={18} strokeWidth={1.6} aria-hidden="true" />
          <p>
            merged.pdf is ready. Download requested. Your files remain here to combine again or open
            in the editor.
          </p>
        </div>
      )}
      {task.error && <AlertBox message={task.error} />}
    </div>
  );
}
