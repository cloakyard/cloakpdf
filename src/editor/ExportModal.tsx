// Export choices transform private document bytes; the working document and history stay intact.
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  Download,
  FileCode2,
  FileText,
  Image as ImageIcon,
  type LucideIcon,
  LayoutGrid,
  Scissors,
  Type,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ModalCloseButton, ModalShell } from "../components/ModalShell.tsx";
import { downloadBlob, downloadPdf, pdfFilename } from "../utils/file-helpers.ts";
import { extractLayout, extractMarkdown, layoutToPlainText } from "../utils/layout-extract.ts";
import {
  compressPdf,
  flattenPdf,
  grayscalePdf,
  nupPages,
  repairPdf,
  splitPdfIntoParts,
  stripMetadata,
} from "../utils/pdf-operations.ts";
import { readChapterOutline, renderPagesToBlobs } from "../utils/pdf-renderer.ts";
import { FinalPdfPreview } from "./FinalPdfPreview.tsx";
import { docToFile, placedMarkTools, flattenDestructiveObjects } from "./doc.ts";
import { useEditorActions, useEditorRead, useToolSlice } from "./EditorContext.tsx";
import { hasPendingPageChanges, ORGANIZE_ID } from "./panels/OrganizeTool.tsx";

const IMAGE_DPI = 150;

type Intent = "preview" | "download";

function outputSize(bytes: number) {
  const exact = `${bytes.toLocaleString()} bytes`;
  if (bytes < 1000) return exact;
  const mb = bytes >= 1_000_000;
  const amount = (bytes / (mb ? 1_000_000 : 1000)).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });
  return `${amount} ${mb ? "MB" : "kB"} (${exact})`;
}

type Quality = "low" | "medium" | "high";
type Format = "pdf" | "images" | "contact" | "split" | "text" | "markdown";

// Compression is smart per-page: light text/vector pages are kept lossless
// (text stays selectable), and scanned / image-heavy pages are re-rendered only
// when that's actually smaller — so the level below controls those pages' detail.
const COMPRESS_INFO: Record<Quality, string> = {
  low: "Text pages kept sharp & selectable; image pages at high detail (2×, JPEG 82%).",
  medium: "Text pages kept selectable; image pages balanced (1.5×, JPEG 68%).",
  high: "Text pages kept selectable; image pages smallest & softest (1×, JPEG 50%).",
};

const FORMATS: { value: Format; icon: LucideIcon; label: string; hint: string }[] = [
  { value: "pdf", icon: FileText, label: "PDF", hint: "The edited document" },
  { value: "images", icon: ImageIcon, label: "Images", hint: "PNG pages; ZIP for multiple" },
  { value: "contact", icon: LayoutGrid, label: "Contact sheet", hint: "3×3 overview PDF" },
  {
    value: "split",
    icon: Scissors,
    label: "Split pages (.zip)",
    hint: "One PDF per page or chapter",
  },
  { value: "text", icon: Type, label: "Text (.txt)", hint: "Reading-order plain text" },
  {
    value: "markdown",
    icon: FileCode2,
    label: "Markdown (.md)",
    hint: "Headings, lists & links",
  },
];

/** One labelled native switch; PDF transforms remain independent choices. */
function OptionRow({
  label,
  hint,
  checked,
  onChange,
  children,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  children?: React.ReactNode;
}) {
  const id = `export-${label.toLowerCase().replaceAll(" ", "-")}`;
  return (
    <div>
      <label className="air-switch-row pdf-export-option">
        <span>
          <span>{label}</span>
          <small id={`${id}-hint`}>{hint}</small>
        </span>
        <input
          type="checkbox"
          role="switch"
          className="air-switch"
          aria-label={label}
          aria-describedby={`${id}-hint`}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
      </label>
      {checked && children}
    </div>
  );
}

export function ExportButton() {
  const { doc, busyLabel, layout, selectedPage } = useEditorRead();
  const compact = layout !== "desktop";
  const { setActiveTool, setViewMode, setSelectedPage } = useEditorActions();
  const unapplied = placedMarkTools.filter((t) => doc?.objects.some((o) => o.kind === t.kind));
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const running = useRef<{ intent: Intent; controller: AbortController } | null>(null);
  const [intent, setIntent] = useState<Intent>("download");
  const [showPreview, setShowPreview] = useState(false);
  const previewButton = useRef<HTMLButtonElement>(null);
  const previewTitle = useRef<HTMLHeadingElement>(null);
  useEffect(() => () => running.current?.controller.abort(), []);

  // Output selection + modifiers. Modifiers only apply to a PDF output.
  const [format, setFormat] = useState<Format>("pdf");
  const [compress, setCompress] = useState(false);
  const [quality, setQuality] = useState<Quality>("medium");
  const [grayscale, setGrayscale] = useState(false);
  const [flatten, setFlatten] = useState(false);
  const [repair, setRepair] = useState(false);
  const [stripMeta, setStripMeta] = useState(false);

  const splitBytes = open && format === "split" ? doc?.bytes : null;
  const [chaptersFor, setChaptersFor] = useState<Uint8Array | null>(null);
  const [outline, setOutline] = useState<{
    bytes: Uint8Array;
    plan: Awaited<ReturnType<typeof readChapterOutline>>["plan"];
    partial: boolean;
  } | null>(null);
  const [outlineAttempt, setOutlineAttempt] = useState(0);
  useEffect(() => {
    if (!splitBytes) return;
    const controller = new AbortController();
    void readChapterOutline(splitBytes, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setOutline({ bytes: splitBytes, ...result });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setOutline((previous) => ({
            bytes: splitBytes,
            plan: previous?.bytes === splitBytes ? previous.plan : [],
            partial: true,
          }));
      });
    return () => controller.abort();
  }, [splitBytes, outlineAttempt]);
  const directory = outline?.bytes === splitBytes ? outline : null;
  const chapters = chaptersFor === splitBytes && directory?.plan.length ? directory.plan : null;

  const busy = phase !== null;

  const baseName = doc ? doc.fileName.replace(/\.pdf$/i, "") : "document";
  // Pending redaction / erase marks are flattened into the bytes at export — so
  // every output path starts from the burned document, never the live bytes
  // (which still hold the original text). Surfaced as a note in the modal too.
  const pendingMarks = doc
    ? doc.objects.filter((o) => o.kind === "redaction" || o.kind === "erase").length
    : 0;
  // Unapplied Organize changes (rotate / reorder / delete) live in tool state,
  // not the bytes — export builds from the committed bytes, so without an "Apply
  // changes" they'd be silently dropped from the download. Warn so they aren't.
  const organizeSlice = useToolSlice(ORGANIZE_ID);
  const pendingPageChanges = hasPendingPageChanges(organizeSlice);

  // The document with every destructive mark burned in, wrapped as a File for
  // the writers. The single source of bytes for every export format.
  const flattenedFile = useCallback(
    async (signal: AbortSignal): Promise<File> => {
      if (!doc) throw new Error("No document");
      const bytes = await flattenDestructiveObjects(doc, signal);
      signal.throwIfAborted();
      return docToFile({ bytes, fileName: doc.fileName });
    },
    [doc],
  );

  // Build the final PDF by applying the enabled modifiers in a fixed order:
  // flatten (bake vectors) → grayscale → compress (rasterise) → repair (clean up).
  // Each op takes a File and returns bytes, so we re-wrap between steps.
  const buildPdf = useCallback(
    async (signal: AbortSignal): Promise<File> => {
      if (!doc) throw new Error("No document");
      const tags: string[] = [];
      let file = await flattenedFile(signal);
      signal.throwIfAborted();
      const next = (b: Uint8Array) => {
        signal.throwIfAborted();
        file = docToFile({ bytes: b, fileName: doc.fileName });
      };
      if (flatten) {
        next(await flattenPdf(file));
        tags.push("flattened");
      }
      if (grayscale) {
        next(await grayscalePdf(file, undefined, signal));
        tags.push("grayscale");
      }
      if (compress) {
        next(await compressPdf(file, quality, undefined, signal));
        tags.push("compressed");
      }
      if (repair) {
        next(await repairPdf(file));
        tags.push("repaired");
      }
      // Strip last so it also clears any metadata the rasterising / rebuild steps
      // (compress, grayscale, repair) may have stamped on the way out.
      if (stripMeta) {
        next(await stripMetadata(file));
        tags.push("no-metadata");
      }
      const suffix = tags.length ? `_${tags.join("-")}` : "_edited";
      return new File([file], pdfFilename(doc.fileName, suffix), { type: "application/pdf" });
    },
    [doc, flattenedFile, flatten, grayscale, compress, repair, stripMeta, quality],
  );

  const [prepared, setPrepared] = useState<{
    build: typeof buildPdf;
    file: File;
    page: number;
  } | null>(null);
  const current = prepared?.build === buildPdf && format === "pdf" ? prepared : null;
  const proof = showPreview && current;
  const lastBuild = useRef(buildPdf);
  lastBuild.current = buildPdf;
  const close = () => {
    if (running.current?.intent === "download") return;
    running.current?.controller.abort();
    running.current = null;
    setPhase(null);
    setOpen(false);
  };
  const wasPreview = useRef(false);
  useEffect(() => {
    if (open && proof) previewTitle.current?.focus({ preventScroll: true });
    else if (open && wasPreview.current) previewButton.current?.focus();
    wasPreview.current = Boolean(open && proof);
  }, [open, proof]);

  // Export owns its progress/error state. The modal protects the working doc;
  // transforms receive private bytes and never create editor history entries.
  const prepare = async (action: Intent) => {
    if (!doc || running.current || busyLabel !== null) return;
    const request = { intent: action, controller: new AbortController() };
    const { signal } = request.controller;
    running.current = request;
    setIntent(action);
    setError(null);
    setPhase(action === "preview" ? "Preparing the final PDF…" : "Preparing your download…");
    try {
      if (format === "images") {
        setPhase("Rendering PNG pages…");
        const indices = Array.from({ length: doc.pageCount }, (_, i) => i);
        const rendered = await renderPagesToBlobs(
          await flattenedFile(signal),
          indices,
          IMAGE_DPI,
          "image/png",
          undefined,
          undefined,
          signal,
        );
        signal.throwIfAborted();
        if (rendered.length === 1) {
          downloadBlob(rendered[0].blob, `${baseName}.png`);
        } else {
          const { makeZip } = await import("../utils/zip.ts");
          const zip = await makeZip(
            rendered.map(({ pageIndex, blob }) => ({
              name: `${baseName}_p${String(pageIndex + 1).padStart(3, "0")}.png`,
              data: blob,
            })),
            signal,
          );
          signal.throwIfAborted();
          downloadBlob(zip, `${baseName}_images.zip`);
        }
      } else if (format === "contact") {
        setPhase("Building contact sheet…");
        const sheet = await nupPages(await flattenedFile(signal), "3x3");
        signal.throwIfAborted();
        downloadPdf(sheet, pdfFilename(doc.fileName, "_contact-sheet"));
      } else if (format === "split") {
        setPhase(chapters ? "Splitting chapters…" : "Splitting pages…");
        const entries =
          chapters ??
          Array.from({ length: doc.pageCount }, (_, i) => ({
            first: i + 1,
            last: i + 1,
            fileName: `${baseName}_p${String(i + 1).padStart(3, "0")}.pdf`,
          }));
        const parts = entries.map(({ first, last }) =>
          Array.from({ length: last - first + 1 }, (_, i) => first - 1 + i),
        );
        const pdfs = await splitPdfIntoParts(await flattenedFile(signal), parts, signal);
        const { makeZip } = await import("../utils/zip.ts");
        const zip = await makeZip(
          pdfs.map((bytes, i) => ({
            name: entries[i].fileName,
            data: bytes,
          })),
          signal,
        );
        signal.throwIfAborted();
        downloadBlob(zip, `${baseName}_${chapters ? "chapters" : "pages"}.zip`);
      } else if (format === "text" || format === "markdown") {
        const isMd = format === "markdown";
        setPhase(isMd ? "Building Markdown…" : "Extracting text…");
        const onOcrPage = (done: number, total: number) =>
          setPhase(`Recognising page ${done} / ${total}…`);
        const file = await flattenedFile(signal);
        const content = isMd
          ? await extractMarkdown(file, { onOcrPage, signal })
          : layoutToPlainText(await extractLayout(file, { onOcrPage, signal }));
        signal.throwIfAborted();
        downloadBlob(
          new Blob([content], {
            type: isMd ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8",
          }),
          `${baseName}.${isMd ? "md" : "txt"}`,
        );
      } else {
        const file = current?.file ?? (await buildPdf(request.controller.signal));
        request.controller.signal.throwIfAborted();
        if (lastBuild.current !== buildPdf)
          throw new Error("The document changed. Please prepare it again.");
        if (action === "preview") {
          setPrepared({ file, build: buildPdf, page: selectedPage });
          setShowPreview(true);
          return;
        }
        downloadBlob(file, file.name);
      }
      setOpen(false);
    } catch (cause) {
      if (request.controller.signal.aborted) return;
      setError(
        cause instanceof Error
          ? cause.message
          : "The download could not be prepared. Please try again.",
      );
    } finally {
      if (running.current === request) {
        running.current = null;
        setPhase(null);
      }
    }
  };

  const isPdf = format === "pdf";
  const isText = format === "text" || format === "markdown";

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          event.currentTarget.focus();
          setError(null);
          setShowPreview(false);
          setOpen(true);
        }}
        disabled={!doc || busyLabel !== null || busy}
        aria-haspopup="dialog"
        aria-label="Export"
        title="Export document"
        className={
          compact
            ? "air-icon-button air-button--quiet pdf-export-trigger"
            : "air-button air-button--primary pdf-export-trigger"
        }
      >
        <Download size={18} strokeWidth={1.6} aria-hidden="true" />
        {!compact && <span>Export</span>}
      </button>
      <ModalShell
        open={open}
        onClose={close}
        onAfterClose={() => {
          setPrepared(null);
          setShowPreview(false);
          setChaptersFor(null);
          setOutline(null);
        }}
        dismissOnBackdrop={!busy || intent === "preview"}
        dismissOnEscape={!busy || intent === "preview"}
        panelClassName={proof ? "pdf-dialog--proof" : undefined}
        labelledBy="export-dialog-title"
        describedBy="export-dialog-description"
        testId="export-dialog"
      >
        <header className="pdf-dialog__header">
          {proof && (
            <button
              type="button"
              className="air-icon-button air-button--quiet"
              aria-label="Back to export settings"
              title="Back to export settings"
              onClick={() => {
                setError(null);
                setShowPreview(false);
              }}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <h2
              id="export-dialog-title"
              className="pdf-dialog__title"
              ref={previewTitle}
              tabIndex={-1}
            >
              {proof ? "PDF preview" : "Export document"}
            </h2>
          </div>
          <ModalCloseButton
            onClick={close}
            label="Close export"
            disabled={busy && intent === "download"}
          />
        </header>
        <div className="air-scroll pdf-dialog__body pdf-export-body">
          {proof ? (
            <>
              <FinalPdfPreview file={proof.file} initialPage={proof.page} />
              <p id="export-dialog-description" className="pdf-dialog__description">
                <strong>{outputSize(proof.file.size)}</strong>
                <br />
                {proof.file.name}
              </p>
            </>
          ) : (
            <>
              <p id="export-dialog-description" className="pdf-dialog__description">
                {doc
                  ? `${doc.fileName} · ${doc.pageCount} ${doc.pageCount === 1 ? "page" : "pages"}`
                  : "Choose a format for your download."}
              </p>
              {isPdf && (
                <button
                  type="button"
                  ref={previewButton}
                  className="air-button pdf-export-preview-button"
                  disabled={!doc || unapplied.length > 0}
                  aria-disabled={busy || unapplied.length > 0}
                  aria-busy={busy && intent === "preview"}
                  onClick={() => void prepare("preview")}
                >
                  <Eye size={18} aria-hidden="true" />
                  {busy && intent === "preview"
                    ? "Preparing preview…"
                    : error && intent === "preview"
                      ? "Retry preview"
                      : "Preview final PDF"}
                </button>
              )}
              {pendingMarks > 0 && (
                <div className="air-notice air-notice--warning" role="note">
                  <AlertTriangle size={18} strokeWidth={1.6} aria-hidden="true" />
                  <p>
                    {pendingMarks} redaction/erase mark{pendingMarks === 1 ? "" : "s"} will be
                    permanently burned into the pages on export. Marked pages become images, lose
                    selectable text and may increase the file size.
                  </p>
                </div>
              )}
              {unapplied.length > 0 && (
                <section className="air-notice" aria-label="Unapplied edits">
                  <p>These placed edits still need to be applied before downloading.</p>
                  {unapplied.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className="air-button"
                      onClick={() => {
                        close();
                        const first = doc?.objects.find((o) => o.kind === t.kind);
                        if (first) setSelectedPage(first.pageIndex);
                        setActiveTool(t.id);
                        setViewMode("focus");
                      }}
                    >
                      Review and apply {t.label}
                    </button>
                  ))}
                </section>
              )}
              {pendingPageChanges && (
                <div className="air-notice air-notice--warning" role="alert">
                  <AlertTriangle size={18} strokeWidth={1.6} aria-hidden="true" />
                  <p>
                    You have unapplied page changes (rotate / reorder / delete). Close this and
                    choose <strong>Apply changes</strong> in Organize first, or they won't be in the
                    download.
                  </p>
                </div>
              )}
              <fieldset className="air-choice-group" disabled={busy}>
                <legend>Export format</legend>
                <div
                  className="pdf-export-formats"
                  onKeyDown={(event) => {
                    // Native radios own arrows/Space; preserve the existing Home/End shortcuts.
                    if (event.key !== "Home" && event.key !== "End") return;
                    event.preventDefault();
                    const inputs = event.currentTarget.querySelectorAll<HTMLInputElement>("input");
                    const input = inputs[event.key === "Home" ? 0 : inputs.length - 1];
                    input?.focus();
                    input?.click();
                  }}
                >
                  {FORMATS.map(({ value, icon: Icon, label, hint }) => (
                    <label key={value} className="air-check-label pdf-export-format">
                      <input
                        type="radio"
                        name="export-format"
                        value={value}
                        className="air-check"
                        aria-label={label}
                        aria-describedby={`export-${value}-hint`}
                        checked={format === value}
                        onChange={() => {
                          setFormat(value);
                          setError(null);
                        }}
                        data-dialog-initial-focus={format === value ? "true" : undefined}
                      />
                      <span>
                        <span className="pdf-export-format-title">
                          <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                          {label}
                        </span>
                        <small id={`export-${value}-hint`}>{hint}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {format === "split" && (
                <div className="pdf-chapter-options">
                  {Boolean(directory?.plan.length) && (
                    <fieldset className="air-choice-group" disabled={busy}>
                      <legend>Split by</legend>
                      <div className="air-segments">
                        {(["Page", "Chapter"] as const).map((label) => (
                          <label className="air-segment" key={label}>
                            <input
                              type="radio"
                              name="split-by"
                              checked={Boolean(chapters) === (label === "Chapter")}
                              onChange={() =>
                                setChaptersFor(label === "Chapter" ? (splitBytes ?? null) : null)
                              }
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}
                  <p className="air-help" role="status">
                    {!directory
                      ? "Reading chapter bookmarks…"
                      : directory.partial
                        ? "Some bookmarks could not be read. You can retry or download by page."
                        : !directory.plan.length
                          ? "One file per page. To split by chapter, add top-level page bookmarks in the Bookmarks tool."
                          : chapters
                            ? `${chapters.length} ${chapters.length === 1 ? "PDF" : "PDFs"} in page order, named from the chapter bookmarks.`
                            : "One file per page."}
                  </p>
                  {directory?.partial && (
                    <button
                      type="button"
                      className="air-button"
                      disabled={busy}
                      onClick={() => {
                        if (!directory.plan.length) setOutline(null);
                        setOutlineAttempt((value) => value + 1);
                      }}
                    >
                      Retry bookmarks
                    </button>
                  )}
                  {chapters && (
                    <ul className="pdf-chapter-list" aria-label="Files in chapter download">
                      {chapters.map(({ fileName, first, last }) => (
                        <li key={first}>
                          <span>{fileName}</span>
                          <small className="air-help">
                            {first === last ? `Page ${first}` : `Pages ${first}–${last}`}
                          </small>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              {isText && (
                <p className="air-help">
                  {format === "markdown"
                    ? "Headings, lists and links are detected on-device. "
                    : "Reading order is reconstructed on-device. "}
                  Scanned pages use OCR, which may need a one-time engine download. Your document
                  stays here.
                </p>
              )}
              {format === "images" && (
                <p className="air-help">
                  PNG images at {IMAGE_DPI} DPI. One page downloads as a PNG; multiple pages
                  download together in a ZIP.
                </p>
              )}
              {isPdf && (
                <fieldset className="air-choice-group pdf-export-options" disabled={busy}>
                  <legend>
                    PDF options <span className="pdf-export-optional">Optional</span>
                  </legend>
                  <OptionRow
                    label="Compress"
                    hint="Keep text sharp; reduce image size where possible"
                    checked={compress}
                    onChange={setCompress}
                  >
                    <fieldset
                      className="air-choice-group pdf-export-quality"
                      aria-describedby="export-quality-hint"
                    >
                      <legend>Compression</legend>
                      <div className="air-segments">
                        {(
                          [
                            { value: "low", label: "Light" },
                            { value: "medium", label: "Balanced" },
                            { value: "high", label: "Maximum" },
                          ] as const
                        ).map((item) => (
                          <label key={item.value} className="air-segment">
                            <input
                              type="radio"
                              name="export-quality"
                              value={item.value}
                              checked={quality === item.value}
                              onChange={() => setQuality(item.value)}
                            />
                            {item.label}
                          </label>
                        ))}
                      </div>
                      <p id="export-quality-hint" className="air-help">
                        {COMPRESS_INFO[quality]}
                      </p>
                    </fieldset>
                  </OptionRow>
                  <OptionRow
                    label="Grayscale"
                    hint="Remove all colour"
                    checked={grayscale}
                    onChange={setGrayscale}
                  />
                  <OptionRow
                    label="Flatten"
                    hint="Bake in forms and annotations"
                    checked={flatten}
                    onChange={setFlatten}
                  />
                  <OptionRow
                    label="Repair"
                    hint="Rebuild the file structure"
                    checked={repair}
                    onChange={setRepair}
                  />
                  <OptionRow
                    label="Strip metadata"
                    hint="Remove title, author, dates and XMP"
                    checked={stripMeta}
                    onChange={setStripMeta}
                  />
                </fieldset>
              )}
            </>
          )}
        </div>
        <footer className="pdf-dialog__footer pdf-export-footer">
          <div
            className="pdf-export-feedback"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            hidden={!!proof && !error && !phase}
          >
            {error ? (
              <div className="air-notice air-notice--error">
                <AlertTriangle size={18} strokeWidth={1.6} aria-hidden="true" />
                <p>
                  <strong>
                    {intent === "preview"
                      ? "Couldn’t prepare the preview."
                      : "Couldn’t prepare the download."}
                  </strong>{" "}
                  {error} Your document and options are unchanged. Try again.
                </p>
              </div>
            ) : (
              <p>
                {phase ?? "Your document stays on this device."}
                {busy && intent === "download" && " Keep this window open while it finishes."}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => void prepare("download")}
            disabled={!doc || unapplied.length > 0}
            aria-disabled={busy || unapplied.length > 0}
            aria-busy={busy && intent === "download"}
            className="air-button air-button--primary"
            data-export-download
          >
            <Download size={18} strokeWidth={1.6} aria-hidden="true" />
            <span className="air-action-labels">
              {["Download", "Preparing…", "Retry download"].map((label) => {
                const active =
                  label ===
                  (intent === "download" && busy
                    ? "Preparing…"
                    : intent === "download" && error
                      ? "Retry download"
                      : "Download");
                return (
                  <span key={label} data-active={active ? "" : undefined} aria-hidden={!active}>
                    {label}
                  </span>
                );
              })}
            </span>
          </button>
        </footer>
      </ModalShell>
    </>
  );
}
