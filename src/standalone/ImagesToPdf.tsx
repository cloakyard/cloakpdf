import { Check } from "lucide-react";
import { useState } from "react";
import { ActionButton } from "../components/ActionButton.tsx";
import { AlertBox } from "../components/AlertBox.tsx";
import { FileDropZone } from "../components/FileDropZone.tsx";
import { FileQueue } from "../components/FileQueue.tsx";
import { ProgressBar } from "../components/ProgressBar.tsx";
import { SegmentedControl } from "../components/SegmentedControl.tsx";
import { useAsyncProcess } from "../hooks/useAsyncProcess.ts";
import { useFileQueue } from "../hooks/useFileQueue.ts";
import { downloadPdf } from "../utils/file-helpers.ts";
import { openEditorWithFile } from "../utils/nav.ts";
import { IMAGE_ACCEPT, isImageFile } from "../utils/image-formats.ts";
import { pdfImageFiles } from "../utils/pdf/image-input.ts";
import { imagesToPdf } from "../utils/pdf-operations.ts";

export default function ImagesToPdf() {
  const queue = useFileQueue();
  const task = useAsyncProcess();
  // Keep original names and file sizes in the queue. Prepared pixels live
  // only as long as their source (including the single Undo removal).
  const [images] = useState(() => new WeakMap<File, File>());
  const imageFor = (file: File) => images.get(file) ?? file;
  const [pageSize, setPageSize] = useState<"a4" | "letter" | "fit">("a4");
  const [progress, setProgress] = useState({ done: 0, total: 0, importing: false });
  const [completed, setCompleted] = useState<{
    revision: symbol;
    pageSize: string;
  } | null>(null);
  const handleFiles = (files: File[]) => {
    if (task.processing) return;
    const invalid = files.find((file) => !isImageFile(file));
    if (invalid) {
      task.setError(
        `Choose an image file instead of “${invalid.name}”. Your existing image order has been kept.`,
      );
      return;
    }
    void task.run(async (signal) => {
      let done = 0;
      setProgress({ done: 0, total: files.length, importing: true });
      for await (const file of pdfImageFiles(files, signal, "import")) {
        images.set(files[done], file);
        done++;
        setProgress({ done, total: files.length, importing: true });
      }
      signal.throwIfAborted();
      queue.append(files);
    }, "Could not read these images. Choose another copy and try again.");
  };
  const runConvert = async (edit: boolean) => {
    if (!queue.displayed.length) return;
    setCompleted(null);
    const input = queue.displayed;
    setProgress({ done: 0, total: input.length, importing: false });
    await task.run(async (signal) => {
      const bytes = await imagesToPdf(
        input.map((item) => imageFor(item.file)),
        pageSize,
        (done, total) => {
          setProgress({ done, total, importing: false });
        },
        signal,
      );
      signal.throwIfAborted();
      if (edit)
        openEditorWithFile(new File([bytes.slice()], "images.pdf", { type: "application/pdf" }));
      else {
        downloadPdf(bytes, "images.pdf");
        setCompleted({ revision: queue.revision, pageSize });
      }
    }, "Failed to create PDF from images. Please try again.");
  };
  return (
    <div className="pdf-constructor">
      <FileDropZone
        accept={IMAGE_ACCEPT}
        multiple
        disabled={task.processing}
        onFiles={handleFiles}
        label="Drop images here"
        hint="HEIC, HEIF, JPEG, PNG, WebP, TIFF and more. One page per file."
      />
      {queue.items.length > 0 && (
        <div className="pdf-page-size">
          <p className="air-label">Page size</p>
          <SegmentedControl
            fullWidth
            ariaLabel="Page size"
            value={pageSize}
            onChange={setPageSize}
            disabled={task.processing}
            options={[
              { value: "a4", label: "A4" },
              { value: "letter", label: "Letter" },
              { value: "fit", label: "Fit" },
            ]}
          />
        </div>
      )}
      <FileQueue queue={queue} disabled={task.processing} preview={imageFor} />
      {task.processing && (
        <ProgressBar
          current={progress.done}
          total={progress.total}
          label={progress.importing ? "Reading images…" : "Creating PDF…"}
        />
      )}
      {queue.items.length > 0 && (
        <ActionButton
          onClick={() => runConvert(false)}
          processing={task.processing && !progress.importing}
          disabled={task.processing}
          label={
            queue.items.length === 1
              ? "Create PDF & download"
              : `Combine ${queue.items.length} images & download`
          }
          secondaryLabel={queue.items.length === 1 ? "Create & edit" : "Combine & edit"}
          onSecondaryClick={() => runConvert(true)}
          processingLabel="Creating PDF…"
        />
      )}
      {completed?.revision === queue.revision && completed.pageSize === pageSize && (
        <div className="air-notice air-notice--success pdf-result" role="status">
          <Check size={18} strokeWidth={1.6} aria-hidden="true" />
          <p>
            images.pdf is ready. Download requested. Your images remain here to combine again or
            open in the editor.
          </p>
        </div>
      )}
      {task.error && <AlertBox message={task.error} />}
    </div>
  );
}
