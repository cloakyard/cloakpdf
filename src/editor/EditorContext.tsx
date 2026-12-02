// EditorContext.tsx — Single source of truth for the canvas editor: the
// document, per-tool state, view (zoom/pan/page/mode), history, and layout.
//
// Ported in spirit from CloakIMG's EditorContext but PDF-shaped: the document
// is multi-page, history is byte+object snapshots (never rasters), and per-tool
// state is namespaced (Record<toolId, slice>) rather than one flat struct.
//
// State is split across focused contexts so a slider drag in one tool doesn't
// re-render the rail / top bar / every other panel:
//   • ActionsCtx    — callbacks independent of per-frame view changes.
//   • ToolStateCtx  — the namespaced per-tool option slices (high-frequency).
//   • ActiveToolCtx — just the active tool id (flips only on tool switch).
//   • ViewCtx       — zoom/pan/page-grid view state (changes EVERY pan/zoom
//                     frame; isolated so the ~20 ReadCtx consumers don't
//                     re-render per frame — only the stage / top bar / grids do).
//   • ReadCtx       — doc, layout, history flags (infrequent).

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { detectLayout } from "./breakpoints.ts";
import {
  type CanvasDoc,
  type CanvasObject,
  createDocFromBytes,
  createDocFromFile,
  docToFile,
  flattenDestructiveObjects,
  hasPendingDestructive,
  nextId,
  placedMarkTools,
  revokeThumbnails,
  withoutDestructive,
} from "./doc.ts";
import {
  deleteDraft,
  type EditorDraft,
  hashDocBytes,
  loadDraft,
  saveDraft,
} from "./draft-store.ts";
import { renderPagePreviews, streamPagePreviews } from "../utils/pdf-renderer.ts";
import { EditorHistory } from "./history.ts";
import { findEditorTool } from "./tools.ts";
import { DEFAULT_VIEW, type Layout, type ViewMode, type ViewState } from "./types.ts";
import { isPdfEncrypted } from "../utils/pdf-security.ts";

/** A serializable byte transform — the single funnel every byte mutation runs
 *  through (canvas Apply buttons, right-panel Apply).
 *  Receives the live doc, returns new bytes + a history label, and optionally
 *  the overlay object list to keep. Destructive/overlay-burn tools (redact,
 *  annotate) return `objects` to DROP the marks they just baked into pixels;
 *  omitting it preserves the current objects (valid in fraction space). */
export type DocTransform = (
  doc: CanvasDoc,
) => Promise<{ bytes: Uint8Array; label: string; objects?: CanvasObject[] }>;

/** The active tool's primary "apply" action, surfaced to the mobile sheet's
 *  labelled Apply. `ready` is false when that apply is currently disabled (no input
 *  yet, or a transform is running) so Apply can be disabled — matching the
 *  desktop Apply button's disabled state. Tools with no single primary apply
 *  (deferred Redact/Erase, multi-action OCR/Attachments) register nothing, so
 *  the sheet shows Close and retains the existing edit semantics. */
export interface PendingApply {
  run: () => void | Promise<void>;
  ready: boolean;
}

interface ActionsValue {
  reportPreviewFailure: (pageIndex: number, url: string) => void;
  retryPreviews: () => Promise<void>;
  loadFile: (file: File) => Promise<void>;
  setActiveTool: (id: string | null) => void;
  patchToolState: (toolId: string, partial: Record<string, unknown>) => void;
  setView: (v: ViewState | ((prev: ViewState) => ViewState)) => void;
  setViewMode: (m: ViewMode) => void;
  setSelectedPage: (i: number) => void;
  /** Apply a byte transform under the busy spinner, re-render pages, commit. */
  applyTransform: (
    t: DocTransform,
    prepareMarks?: (doc: CanvasDoc) => Promise<CanvasDoc>,
  ) => Promise<void>;
  /** Append an overlay object and push one history entry; returns its
   *  freshly-minted id so callers can immediately select it (arm-once). */
  addObject: (obj: Omit<CanvasObject, "id">) => string;
  /** Add many overlay objects in a single history entry (e.g. PII auto-detect).
   *  Returns the minted ids, in order. */
  addObjects: (objs: Omit<CanvasObject, "id">[], label?: string) => string[];
  /** Merge `patch` into the live doc WITHOUT pushing history — for live drag /
   *  in-flight edits the caller commits separately. */
  updateObject: (id: string, patch: Partial<CanvasObject>) => void;
  /** Merge `patch` into one object AND push a single undoable history entry.
   *  Use for a finished move/edit; `updateObject` (no history) is for the
   *  in-flight preview. expectedPayload guards deferred commits against
   *  Undo, Cancel, removal or Apply replacing their source object. */
  moveObject: (
    id: string,
    patch: Partial<CanvasObject>,
    label: string,
    expectedPayload?: unknown,
  ) => void;
  removeObject: (id: string) => void;
  /** Remove many objects in a single undoable history entry (e.g. "Clear all"
   *  pending redaction / erase marks). */
  removeObjects: (ids: string[], label?: string) => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
  registerPendingApply: (action: PendingApply | null) => void;
  flushPendingApply: () => Promise<void>;
  cancelCurrentTool: () => Promise<void>;
  /** Run an async task under the busy spinner WITHOUT committing to history
   *  (export, contact-sheet, etc. don't mutate the doc). The task receives a
   *  `setLabel` updater so long jobs (e.g. on-device OCR during Text/Markdown
   *  export) can report determinate progress ("Recognising page X / Y…") in the
   *  same overlay; callers that don't need it just ignore the argument. */
  runTask: (
    label: string,
    fn: (setLabel: (label: string) => void) => void | Promise<void>,
  ) => Promise<void>;
  /** Restore the draft offered for the just-loaded file (the banner's action). */
  restoreDraft: () => Promise<void>;
  /** Discard the offered draft and keep the freshly-loaded original. */
  dismissDraft: () => void;
  /** Dismiss the error banner. */
  clearError: () => void;
  exit: () => void;
}

interface ReadValue {
  previewRetry: { pending: boolean; failed: boolean };
  doc: CanvasDoc | null;
  opening: { fileName: string; rendered: number; total: number } | null;
  busyLabel: string | null;
  error: string | null;
  /** The dropped PDF is password-protected; the shell shows the unlock notice. */
  encryptedFile: File | null;
  viewMode: ViewMode;
  selectedPage: number;
  layout: Layout;
  canUndo: boolean;
  canRedo: boolean;
  canReset: boolean;
  canCancelCurrentTool: boolean;
  /** The active tool's primary apply (or null). The mobile sheet's Apply disables
   *  when this is present but `ready` is false. */
  pendingApply: PendingApply | null;
  /** Bumps on every history mutation so consumers re-derive from the doc. */
  historyVersion: number;
  /** Unsaved edits recovered for the just-loaded file, pending the user's
   *  Restore / Discard choice (null when none). */
  pendingDraft: EditorDraft | null;
}

interface ToolStateValue {
  toolState: Record<string, Record<string, unknown>>;
}

const ActionsCtx = createContext<ActionsValue | null>(null);
const ReadCtx = createContext<ReadValue | null>(null);
const ToolStateCtx = createContext<ToolStateValue | null>(null);
const ActiveToolCtx = createContext<string | null>(null);
// View (zoom/pan/page grid) lives in its own context because it changes on
// every pan/zoom frame; isolating it keeps per-frame re-renders to the handful
// of consumers that actually paint the viewport (stage, top bar, page grids).
const ViewCtx = createContext<ViewState | null>(null);

interface ProviderProps {
  initialFile?: File | null;
  initialTool?: string | null;
  onExit: () => void;
  children: ReactNode;
}

export function EditorProvider({
  initialFile = null,
  initialTool = null,
  onExit,
  children,
}: ProviderProps) {
  const [doc, setDoc] = useState<CanvasDoc | null>(null);
  // Start in the loading state when the editor opens with a file (the only way
  // in, post-redesign) so the no-doc fallback never flashes before loadFile runs.
  const [opening, setOpening] = useState<ReadValue["opening"]>(
    initialFile ? { fileName: initialFile.name, rendered: 0, total: 0 } : null,
  );
  const loadRequest = useRef(0);
  const loadController = useRef<AbortController | null>(null);
  const [busyLabel, setBusyLabel] = useState<string | null>(null);
  // Synchronous in-flight flag for runBusy's re-entry lock (busyLabel is async
  // state and updates a frame late, too slow to block a fast second invocation).
  const busyRef = useRef(false);
  const [error, setError] = useState<string | null>(null);
  // The dropped PDF turned out to be password-protected — pdf-lib/PDF.js can't
  // parse it, so we surface the PDF Password tool instead of a raw load error.
  const [encryptedFile, setEncryptedFile] = useState<File | null>(null);

  const [activeTool, setActiveToolState] = useState<string | null>(null);
  const [toolState, setToolState] = useState<Record<string, Record<string, unknown>>>({});
  const signatureBackground = useRef<string | undefined>(undefined);
  signatureBackground.current = toolState.signature?.bgEnabled
    ? ((toolState.signature.bgHex as string) ?? "#ffffff")
    : undefined;
  const [view, setViewState] = useState<ViewState>(DEFAULT_VIEW);
  const [viewMode, setViewModeState] = useState<ViewMode>("focus");
  const [selectedPage, setSelectedPageState] = useState(0);
  const [historyVersion, setHistoryVersion] = useState(0);

  // Draft autosave: pendingDraft is offered after loading a file that has saved
  // edits from a previous session.
  const [pendingDraft, setPendingDraft] = useState<EditorDraft | null>(null);
  // SHA-256 of the ORIGINAL loaded bytes — the draft key, stable across byte
  // transforms; null suspends autosave (no file, or hashing in flight).
  const [draftKey, setDraftKey] = useState<string | null>(null);
  const draftSource = useRef<string | null>(null);
  const pendingSave = useRef<EditorDraft | null>(null);
  const savedKey = useRef<string | null>(null);
  const flushDraft = useCallback(() => {
    const draft = pendingSave.current;
    if (!draft) return;
    pendingSave.current = null;
    // A newer edit may already have rendered while its autosave effect is
    // still waiting to run. Never flush a superseded or masked document.
    const current = docRef.current;
    if (current?.bytes !== draft.bytes || current.objects !== draft.objects) return;
    savedKey.current = draft.key;
    void saveDraft(draft);
  }, []);
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flushDraft();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flushDraft);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flushDraft);
      flushDraft();
    };
  }, [flushDraft]);
  const pendingDraftRef = useRef<EditorDraft | null>(null);
  pendingDraftRef.current = pendingDraft;

  const [layout, setLayout] = useState<Layout>(() =>
    typeof window === "undefined" ? "desktop" : detectLayout(window.innerWidth, window.innerHeight),
  );
  useEffect(() => {
    const onResize = () => setLayout(detectLayout(window.innerWidth, window.innerHeight));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Latch the live doc so the (stable-identity) actions below always read the
  // freshest value without re-creating their closures. Mirrors CloakIMG's
  // docRef / undoRef pattern.
  const docRef = useRef<CanvasDoc | null>(null);
  docRef.current = doc;

  const historyRef = useRef(new EditorHistory());
  const [previewVersion, setPreviewVersion] = useState(0);
  const previewRequest = useRef<AbortController | null>(null);
  const [previewRetry, setPreviewRetry] = useState({ pending: false, failed: false });
  useEffect(() => {
    setPreviewRetry({ pending: false, failed: false });
    return () => {
      previewRequest.current?.abort();
      previewRequest.current = null;
    };
  }, [doc?.id, doc?.bytes]);

  const replacePreviews = useCallback(
    (bytes: Uint8Array, replacements: Map<number, string | null>) => {
      const current = docRef.current;
      if (!current || current.bytes !== bytes) return;
      const retired = historyRef.current.replacePreviews(bytes, current.pages, replacements);
      revokeThumbnails(retired);
      // Publish the derived cache change without replacing the document and
      // resetting in-progress tool forms, OCR results or page plans.
      setPreviewVersion((version) => version + 1);
    },
    [],
  );

  const focusPage = useRef(selectedPage);
  focusPage.current = selectedPage;
  const previewBytes = doc?.bytes;
  const previewPages = doc?.pages;
  useEffect(() => {
    if (!previewBytes || !previewPages) return;
    const waiting = new Set(
      previewPages.filter((p) => p.thumbUrl === undefined).map((p) => p.index),
    );
    if (!waiting.size) return;
    const controller = new AbortController();
    const batch = new Map<number, string | null>();
    const flush = () => {
      if (!batch.size) return;
      if (controller.signal.aborted || docRef.current?.pages !== previewPages)
        revokeThumbnails([...batch.values()].filter((url): url is string => Boolean(url)));
      else replacePreviews(previewBytes, batch);
      batch.clear();
    };
    function* order() {
      const remaining = waiting.values();
      while (waiting.size) {
        // Users can jump ahead while the previous page is being encoded.
        const focused = focusPage.current;
        const next = waiting.has(focused) ? focused : remaining.next().value!;
        waiting.delete(next);
        yield next;
      }
    }
    void (async () => {
      try {
        for await (const { index, url } of streamPagePreviews(
          previewBytes,
          order(),
          controller.signal,
        )) {
          batch.set(index, url);
          if (batch.has(focusPage.current) || batch.size >= 8) flush();
        }
      } catch {
        if (!controller.signal.aborted)
          for (const page of previewPages) {
            if (page.thumbUrl === undefined && !batch.has(page.index)) batch.set(page.index, null);
          }
      } finally {
        flush();
      }
    })();
    return () => {
      controller.abort();
    };
  }, [previewBytes, previewPages, replacePreviews]);

  const reportPreviewFailure = useCallback(
    (index: number, url: string) => {
      const current = docRef.current;
      // Late image events cannot invalidate a newer revision or replacement URL.
      if (current?.pages[index]?.thumbUrl === url)
        replacePreviews(current.bytes, new Map([[index, null]]));
    },
    [replacePreviews],
  );

  const retryPreviews = useCallback(async () => {
    const current = docRef.current;
    if (!current || previewRequest.current || busyRef.current) return;
    const missing = current.pages
      .filter((page) => page.thumbUrl === null)
      .map((page) => page.index);
    if (!missing.length) return;
    const controller = new AbortController();
    previewRequest.current = controller;
    setPreviewRetry({ pending: true, failed: false });
    try {
      const urls = await renderPagePreviews(
        docToFile(current),
        missing,
        undefined,
        controller.signal,
      );
      if (controller.signal.aborted || docRef.current?.bytes !== current.bytes) {
        revokeThumbnails(urls.filter((url): url is string => url !== null));
        return;
      }
      replacePreviews(current.bytes, new Map(missing.map((index, i) => [index, urls[i]])));
      setPreviewRetry({ pending: false, failed: urls.some((url) => !url) });
    } catch {
      if (!controller.signal.aborted) setPreviewRetry({ pending: false, failed: true });
    } finally {
      if (previewRequest.current === controller) previewRequest.current = null;
    }
  }, [replacePreviews]);
  const pendingApplyRef = useRef<PendingApply | null>(null);
  const flushingApply = useRef<Promise<void> | null>(null);
  const [pendingApplyVersion, setPendingApplyVersion] = useState(0);

  // Revoke every thumbnail the editor still holds — across ALL history entries
  // (redo branches included) plus the live doc, not just the currently-visible
  // page set. The old teardown only freed the live doc's thumbs, leaking any
  // held by non-current entries (e.g. a redo branch after an undo).
  const revokeAllThumbs = useCallback(() => {
    const urls = new Set(historyRef.current.thumbUrls());
    for (const p of docRef.current?.pages ?? []) if (p.thumbUrl) urls.add(p.thumbUrl);
    revokeThumbnails([...urls]);
  }, []);

  // A history entry's thumbnails stay alive as long as that entry — or one that
  // shares its `pages` array (overlay-only commits do) — is on the stack. When
  // entries drop off (redo-tail discard, cap-trim, clear), revoke only the URLs
  // no surviving entry references. This replaces the old "revoke on every
  // transform" path, which freed blob URLs the prior undo target still pointed
  // at, so Undo restored a state with dead previews.
  useEffect(() => {
    const history = historyRef.current;
    history.setOnEvict((evicted) => {
      const survivors = new Set(history.thumbUrls());
      const dead = new Set<string>();
      for (const pages of new Set(evicted.map((entry) => entry.pages)))
        for (const page of pages)
          if (page.thumbUrl && !survivors.has(page.thumbUrl)) dead.add(page.thumbUrl);
      revokeThumbnails([...dead]);
    });
  }, []);

  // Revoke everything on unmount so previews never leak across sessions.
  useEffect(() => {
    return () => {
      draftSource.current = null;
      revokeAllThumbs();
    };
  }, [revokeAllThumbs]);

  const runBusy = useCallback(
    (
      label: string,
      fn: (setLabel: (label: string) => void) => void | Promise<void>,
    ): Promise<void> => {
      return new Promise<void>((resolve, reject) => {
        // Re-entry lock: every byte transform (Apply) and background task funnels
        // through here, all branching off docRef.current. A second op started
        // before the first resolves would race on the same base and the last
        // commit would silently drop the other's edit. The busy overlay blocks
        // most double-clicks, but not the 2-rAF window below nor tools that don't
        // read busyLabel — so guard synchronously. Re-entrant calls no-op.
        if (busyRef.current) {
          resolve();
          return;
        }
        busyRef.current = true;
        const request = loadRequest.current;
        setError(null); // clear any stale error from a prior operation
        setBusyLabel(label);
        requestAnimationFrame(() => {
          requestAnimationFrame(async () => {
            try {
              // The editor may close before either paint. Abandoned work must
              // not start or update the departed session's status.
              if (request === loadRequest.current)
                await fn((next) => {
                  if (request === loadRequest.current) setBusyLabel(next);
                });
              resolve();
            } catch (e) {
              if (request !== loadRequest.current) {
                resolve();
                return;
              }
              // Surface the failure in the editor's error banner. Every byte
              // transform (Apply) and editor task (draft restore)
              // funnels through here, so this is the one place to wire failure
              // feedback — without it a thrown transform/export just made the
              // spinner vanish with no diagnosis. Still reject so success-only
              // `.then` chains (e.g. OCR "make searchable" clearing its preview)
              // correctly skip on failure.
              if (request === loadRequest.current)
                setError(
                  e instanceof Error ? e.message : "Something went wrong. Please try again.",
                );
              reject(e);
            } finally {
              busyRef.current = false;
              if (request === loadRequest.current) setBusyLabel(null);
            }
          });
        });
      });
    },
    [],
  );

  /** Set a brand-new doc as the base of a fresh history timeline. */
  const installDoc = useCallback((next: CanvasDoc) => {
    // The outgoing doc + its whole timeline are torn down by history.clear()
    // below: its evict sink frees every thumbnail URL no surviving entry holds.
    setDoc(next);
    setSelectedPageState(0);
    setViewState(DEFAULT_VIEW);
    setToolState({});
    historyRef.current.clear();
    historyRef.current.push({
      label: "Open",
      bytes: next.bytes,
      pages: next.pages,
      objects: next.objects,
    });
    historyRef.current.markToolCheckpoint();
    setHistoryVersion((v) => v + 1);
  }, []);

  // After installing a freshly-loaded file, key the autosave to its original
  // bytes and offer back any saved edits for that same file.
  const detectDraft = useCallback(async (next: CanvasDoc) => {
    try {
      const key = await hashDocBytes(next.bytes);
      if (draftSource.current !== next.id) return;
      const existing = await loadDraft(key);
      if (draftSource.current !== next.id) return;
      setPendingDraft(existing);
      setDraftKey(key);
    } catch {
      // IndexedDB / SubtleCrypto unavailable — autosave silently disabled.
    }
  }, []);

  const loadFile = useCallback(
    async (file: File) => {
      if (busyRef.current) return;
      const request = ++loadRequest.current;
      loadController.current?.abort();
      const controller = new AbortController();
      loadController.current = controller;
      setOpening({ fileName: file.name, rendered: 0, total: 0 });
      setError(null);
      setEncryptedFile(null);
      try {
        const next = await createDocFromFile(
          file,
          (rendered, total) => {
            if (request === loadRequest.current)
              setOpening({ fileName: file.name, rendered, total });
          },
          { progressive: true, signal: controller.signal },
        );
        if (request !== loadRequest.current) {
          revokeThumbnails(next.pages.flatMap((page) => (page.thumbUrl ? [page.thumbUrl] : [])));
          return;
        }
        flushDraft();
        savedKey.current = null;
        setPendingDraft(null);
        setDraftKey(null);
        draftSource.current = next.id;
        installDoc(next);
        void detectDraft(next);
      } catch (e) {
        // pdf-lib throws an "is encrypted" error for password-protected PDFs.
        // Re-check and route the user to the PDF Password tool instead of
        // surfacing the raw error (mirrors usePdfFile's gate for standalone
        // tools). `.catch` guards a genuinely corrupt file failing the recheck.
        if (request !== loadRequest.current) return;
        const encrypted = await isPdfEncrypted(file).catch(() => false);
        if (request !== loadRequest.current) return;
        if (encrypted) {
          setEncryptedFile(file);
        } else {
          setError(e instanceof Error ? e.message : "Could not open this PDF.");
        }
      } finally {
        if (request === loadRequest.current) setOpening(null);
      }
    },
    [installDoc, detectDraft, flushDraft],
  );

  // A replaced file or departed editor cannot install late reads/previews/drafts.
  useEffect(() => {
    if (initialFile) void loadFile(initialFile);
    return () => {
      loadRequest.current += 1;
      loadController.current?.abort();
    };
  }, [initialFile, loadFile]);

  /** Commit a new doc state to history and make it live. */
  const commitDoc = useCallback((next: CanvasDoc, label: string) => {
    setDoc(next);
    // A transform can shrink the page count (delete / extract / split) below the
    // focused index; clamp it so the stage doesn't land on a missing page and
    // render blank.
    setSelectedPageState((p) => Math.min(p, Math.max(0, next.pageCount - 1)));
    historyRef.current.push({
      label,
      bytes: next.bytes,
      pages: next.pages,
      objects: next.objects,
    });
    historyRef.current.markToolCheckpoint();
    setHistoryVersion((v) => v + 1);
  }, []);

  const restoreEntry = useCallback(() => {
    const entry = historyRef.current.current();
    const cur = docRef.current;
    if (!entry || !cur) return;
    setDoc({
      ...cur,
      bytes: entry.bytes,
      pages: entry.pages,
      pageCount: entry.pages.length,
      objects: entry.objects,
    });
    setSelectedPageState((p) => Math.min(p, Math.max(0, entry.pages.length - 1)));
    setHistoryVersion((v) => v + 1);
  }, []);

  const undo = useCallback(() => {
    if (busyRef.current || !historyRef.current.undo()) return;
    restoreEntry();
  }, [restoreEntry]);

  const redo = useCallback(() => {
    if (busyRef.current || !historyRef.current.redo()) return;
    restoreEntry();
  }, [restoreEntry]);

  // Hard reset: discard ALL edits and wipe the timeline, so undo/redo have
  // nothing left to restore.
  const reset = useCallback(() => {
    if (busyRef.current || historyRef.current.index() <= 0) return;
    const base = historyRef.current.resetToBase();
    const cur = docRef.current;
    if (!base || !cur) return;
    setDoc({
      ...cur,
      bytes: base.bytes,
      pages: base.pages,
      pageCount: base.pages.length,
      objects: base.objects,
    });
    setSelectedPageState((p) => Math.min(p, Math.max(0, base.pages.length - 1)));
    historyRef.current.markToolCheckpoint();
    setHistoryVersion((v) => v + 1);
  }, []);

  const setActiveTool = useCallback((id: string | null) => {
    if (id !== null && !findEditorTool(id)) return;
    setActiveToolState(id);
    historyRef.current.markToolCheckpoint();
  }, []);

  const patchToolState = useCallback((toolId: string, partial: Record<string, unknown>) => {
    setToolState((prev) => ({ ...prev, [toolId]: { ...prev[toolId], ...partial } }));
  }, []);

  const setView = useCallback((v: ViewState | ((prev: ViewState) => ViewState)) => {
    setViewState((prev) => (typeof v === "function" ? v(prev) : v));
  }, []);
  const setViewMode = useCallback((m: ViewMode) => setViewModeState(m), []);
  const setSelectedPage = useCallback((i: number) => setSelectedPageState(i), []);

  // Preselect the tool the editor was opened with (a home card routed here),
  // once. Mirrors the rail's click behaviour — set the active tool and the view
  // mode it drives. Independent of the file load: the tool stays active through
  // the dropzone until a PDF arrives.
  const initialToolLoadedRef = useRef(false);
  useEffect(() => {
    if (initialToolLoadedRef.current || !initialTool) return;
    initialToolLoadedRef.current = true;
    setActiveTool(initialTool);
    const t = findEditorTool(initialTool);
    if (t?.mode === "focus") setViewModeState("focus");
    else if (t?.mode === "overview") setViewModeState("overview");
  }, [initialTool, setActiveTool]);

  const addObject = useCallback((obj: Omit<CanvasObject, "id">): string => {
    const cur = docRef.current;
    if (!cur) return "";
    const full: CanvasObject = { ...obj, id: nextId(obj.kind) };
    const next: CanvasDoc = { ...cur, objects: [...cur.objects, full] };
    setDoc(next);
    historyRef.current.push({
      label: `Add ${obj.kind}`,
      bytes: next.bytes,
      pages: next.pages,
      objects: next.objects,
    });
    setHistoryVersion((v) => v + 1);
    return full.id;
  }, []);

  const addObjects = useCallback((objs: Omit<CanvasObject, "id">[], label?: string): string[] => {
    const cur = docRef.current;
    if (!cur || objs.length === 0) return [];
    const full = objs.map((o) => ({ ...o, id: nextId(o.kind) }));
    const next: CanvasDoc = { ...cur, objects: [...cur.objects, ...full] };
    setDoc(next);
    historyRef.current.push({
      label: label ?? `Add ${objs.length} objects`,
      bytes: next.bytes,
      pages: next.pages,
      objects: next.objects,
    });
    setHistoryVersion((v) => v + 1);
    return full.map((o) => o.id);
  }, []);

  const updateObject = useCallback((id: string, patch: Partial<CanvasObject>) => {
    const cur = docRef.current;
    if (!cur) return;
    setDoc({
      ...cur,
      objects: cur.objects.map((o) => (o.id === id ? { ...o, ...patch } : o)),
    });
  }, []);

  // Like updateObject, but pushes ONE history entry so a finished move/edit is a
  // single undoable step. (Mirrors removeObject's snapshot; the live preview the
  // caller paints between pointerdown and pointerup never touches the doc.)
  const moveObject = useCallback(
    (id: string, patch: Partial<CanvasObject>, label: string, expectedPayload?: unknown) => {
      const cur = docRef.current;
      if (!cur) return;
      // Deferred overlay edits may finish after Undo, Cancel, removal or Apply.
      // Only snapshot the live payload that scheduled the edit; never revive it.
      if (
        expectedPayload !== undefined &&
        cur.objects.find((o) => o.id === id)?.payload !== expectedPayload
      )
        return;
      const next: CanvasDoc = {
        ...cur,
        objects: cur.objects.map((o) => (o.id === id ? { ...o, ...patch } : o)),
      };
      setDoc(next);
      historyRef.current.push({
        label,
        bytes: next.bytes,
        pages: next.pages,
        objects: next.objects,
      });
      setHistoryVersion((v) => v + 1);
    },
    [],
  );

  const removeObject = useCallback((id: string) => {
    const cur = docRef.current;
    if (!cur) return;
    const next: CanvasDoc = { ...cur, objects: cur.objects.filter((o) => o.id !== id) };
    setDoc(next);
    historyRef.current.push({
      label: "Remove object",
      bytes: next.bytes,
      pages: next.pages,
      objects: next.objects,
    });
    setHistoryVersion((v) => v + 1);
  }, []);

  // Remove many objects in ONE history entry — e.g. "Clear all" of the pending
  // redaction / erase marks, so undo restores them in a single step.
  const removeObjects = useCallback((ids: string[], label?: string) => {
    const cur = docRef.current;
    if (!cur || ids.length === 0) return;
    const drop = new Set(ids);
    const next: CanvasDoc = { ...cur, objects: cur.objects.filter((o) => !drop.has(o.id)) };
    setDoc(next);
    historyRef.current.push({
      label: label ?? `Remove ${ids.length} objects`,
      bytes: next.bytes,
      pages: next.pages,
      objects: next.objects,
    });
    setHistoryVersion((v) => v + 1);
  }, []);

  const applyTransform = useCallback(
    async (t: DocTransform, prepareMarks?: (doc: CanvasDoc) => Promise<CanvasDoc>) => {
      const cur = docRef.current;
      if (!cur) return;
      const request = loadRequest.current;
      await runBusy("Applying…", async () => {
        // Burn any pending destructive marks (redaction / erase) FIRST, so they
        // land on the geometry they were drawn on before this transform changes
        // the bytes or page structure. Redact/erase themselves never call
        // applyTransform (they only add overlay objects), so multiple rounds
        // stay non-destructive — the marks materialise here (a different edit)
        // or at export, never the moment a box is placed.
        let base = prepareMarks ? await prepareMarks(cur) : cur;
        if (request !== loadRequest.current) return;
        if (hasPendingDestructive(base)) {
          // Include editable content on these pages before masking it, even when
          // the user applied a different tool. A later Apply cannot put it back over a redaction.
          const pages = new Set(
            base.objects
              .filter((o) => o.kind === "erase" || o.kind === "redaction")
              .map((o) => o.pageIndex),
          );
          const marks = base.objects.filter(
            (o) => pages.has(o.pageIndex) && placedMarkTools.some((t) => t.kind === o.kind),
          );
          if (marks.length) {
            const { bakePlacedMarks } = await import("./placed-marks.ts");
            base = await bakePlacedMarks(base, marks, signatureBackground.current);
          }
          const burned = await flattenDestructiveObjects(base);
          base = { ...base, bytes: burned, objects: withoutDestructive(base.objects) };
        }
        if (request !== loadRequest.current) return;
        const { bytes, label, objects } = await t(base);
        if (request !== loadRequest.current) return;
        // Re-derive page geometry + thumbnails from the new bytes. Keep the
        // objects the transform returned (used to drop just-burned marks), or
        // preserve the current ones (still valid in fraction space).
        const rebuilt = await createDocFromBytes(bytes, base.fileName, undefined, {
          progressive: true,
          signal: loadController.current?.signal,
        });
        if (request !== loadRequest.current) {
          revokeThumbnails(rebuilt.pages.flatMap((page) => (page.thumbUrl ? [page.thumbUrl] : [])));
          return;
        }
        // Do NOT revoke cur's thumbnails here: the prior history entry (the undo
        // target) still references them. They're freed when that entry is
        // evicted from the stack — see history.setOnEvict above.
        commitDoc({ ...rebuilt, id: cur.id, objects: objects ?? base.objects }, label);
      });
    },
    [runBusy, commitDoc],
  );

  const registerPendingApply = useCallback((action: PendingApply | null) => {
    const prev = pendingApplyRef.current;
    pendingApplyRef.current = action;
    // Re-render only when PRESENCE or READINESS changes — that's all the mobile
    // Apply / Close control uses (disabled when unready, Close when unregistered).
    const changed =
      (prev === null) !== (action === null) || (prev?.ready ?? false) !== (action?.ready ?? false);
    if (changed) setPendingApplyVersion((v) => v + 1);
  }, []);

  const flushPendingApply = useCallback(() => {
    if (flushingApply.current) return flushingApply.current;
    const action = pendingApplyRef.current;
    if (!action?.ready) return Promise.resolve();
    // Validation can reject before readiness changes. Keep that registration
    // available for retry, and make concurrent callers await the same operation.
    const work = Promise.resolve()
      .then(() => action.run())
      .then(() => {
        if (pendingApplyRef.current === action) {
          pendingApplyRef.current = null;
          setPendingApplyVersion((v) => v + 1);
        }
      })
      .finally(() => {
        flushingApply.current = null;
      });
    flushingApply.current = work;
    return work;
  }, []);

  const cancelCurrentTool = useCallback(async () => {
    pendingApplyRef.current = null;
    setPendingApplyVersion((v) => v + 1);
    historyRef.current.cancelToolEdits();
    restoreEntry();
    // Leaving a tool preserves its draft; explicit Cancel discards that draft.
    if (activeTool)
      setToolState((previous) => {
        const next = { ...previous };
        delete next[activeTool];
        return next;
      });
    setActiveToolState(null);
  }, [activeTool, restoreEntry]);

  const clearError = useCallback(() => setError(null), []);

  const exit = useCallback(() => {
    loadRequest.current += 1;
    revokeAllThumbs();
    onExit();
  }, [onExit, revokeAllThumbs]);

  // ── Draft autosave: restore / discard ───────────────────────────────
  const restoreDraft = useCallback(async () => {
    const draft = pendingDraftRef.current;
    if (!draft) return;
    const request = loadRequest.current;
    await runBusy("Restoring your edits…", async () => {
      const restored = await createDocFromBytes(draft.bytes, draft.fileName, undefined, {
        progressive: true,
        signal: loadController.current?.signal,
      });
      if (request !== loadRequest.current) {
        revokeThumbnails(restored.pages.flatMap((page) => (page.thumbUrl ? [page.thumbUrl] : [])));
        return;
      }
      // A prior session's sequential object IDs can collide with this one's.
      restored.objects = draft.objects.map((object) => ({ ...object, id: nextId(object.kind) }));
      setViewState(DEFAULT_VIEW);
      setSelectedPageState(0);
      setToolState({});
      savedKey.current = draft.key;
      commitDoc(restored, "Restore saved edits");
      // Failed reads keep the original and the recovery action available.
      pendingDraftRef.current = null;
      setPendingDraft(null);
    });
  }, [runBusy, commitDoc]);

  const dismissDraft = useCallback(() => {
    const draft = pendingDraftRef.current;
    pendingDraftRef.current = null;
    setPendingDraft(null);
    if (draft) void deleteDraft(draft.key);
  }, []);

  // Persist the live document, debounced, whenever it carries real edits — so
  // an accidental unmount / tab-close doesn't destroy unsaved overlay work.
  useEffect(() => {
    pendingSave.current = null;
    if (!draftKey || !doc || pendingDraft) return;
    if (historyRef.current.index() <= 0) {
      // Undo / Reset to the opened PDF must also retire this session's saved
      // edits. Opening an untouched file alone never deletes a recovery offer.
      if (savedKey.current === draftKey) {
        savedKey.current = null;
        void deleteDraft(draftKey);
      }
      return;
    }
    // Destructive overlays still carry unredacted bytes until flattening.
    if (hasPendingDestructive(doc)) return;
    pendingSave.current = {
      key: draftKey,
      fileName: doc.fileName,
      bytes: doc.bytes,
      objects: doc.objects,
      savedAt: Date.now(),
    };
    const timer = setTimeout(flushDraft, 800);
    return () => clearTimeout(timer);
  }, [doc, draftKey, pendingDraft, historyVersion, flushDraft]);

  const actions = useMemo<ActionsValue>(
    () => ({
      reportPreviewFailure,
      retryPreviews,
      loadFile,
      setActiveTool,
      patchToolState,
      setView,
      setViewMode,
      setSelectedPage,
      applyTransform,
      addObject,
      addObjects,
      updateObject,
      moveObject,
      removeObject,
      removeObjects,
      undo,
      redo,
      reset,
      registerPendingApply,
      flushPendingApply,
      cancelCurrentTool,
      runTask: runBusy,
      restoreDraft,
      dismissDraft,
      clearError,
      exit,
    }),
    [
      reportPreviewFailure,
      retryPreviews,
      loadFile,
      setActiveTool,
      patchToolState,
      setView,
      setViewMode,
      setSelectedPage,
      applyTransform,
      addObject,
      addObjects,
      updateObject,
      moveObject,
      removeObject,
      removeObjects,
      undo,
      redo,
      reset,
      registerPendingApply,
      flushPendingApply,
      cancelCurrentTool,
      runBusy,
      restoreDraft,
      dismissDraft,
      clearError,
      exit,
    ],
  );

  const readValue = useMemo<ReadValue>(
    () => ({
      doc,
      opening,
      busyLabel,
      error,
      previewRetry,
      encryptedFile,
      viewMode,
      selectedPage,
      layout,
      canUndo: historyVersion >= 0 && historyRef.current.canUndo(),
      canRedo: historyVersion >= 0 && historyRef.current.canRedo(),
      canReset: historyVersion >= 0 && historyRef.current.index() > 0,
      canCancelCurrentTool:
        activeTool !== null &&
        pendingApplyVersion >= 0 &&
        (pendingApplyRef.current !== null || historyRef.current.hasToolEdits()),
      // Read fresh on every pendingApplyVersion bump (registration/readiness change).
      pendingApply: pendingApplyVersion >= 0 ? pendingApplyRef.current : null,
      historyVersion,
      pendingDraft,
    }),
    [
      doc,
      opening,
      busyLabel,
      error,
      previewRetry,
      previewVersion,
      encryptedFile,
      viewMode,
      selectedPage,
      layout,
      historyVersion,
      activeTool,
      pendingApplyVersion,
      pendingDraft,
    ],
  );

  const toolStateValue = useMemo<ToolStateValue>(() => ({ toolState }), [toolState]);

  return (
    <ActionsCtx.Provider value={actions}>
      <ToolStateCtx.Provider value={toolStateValue}>
        <ActiveToolCtx.Provider value={activeTool}>
          <ViewCtx.Provider value={view}>
            <ReadCtx.Provider value={readValue}>{children}</ReadCtx.Provider>
          </ViewCtx.Provider>
        </ActiveToolCtx.Provider>
      </ToolStateCtx.Provider>
    </ActionsCtx.Provider>
  );
}

export function useEditorActions(): ActionsValue {
  const v = useContext(ActionsCtx);
  if (!v) throw new Error("useEditorActions must be used inside <EditorProvider />");
  return v;
}

export function useEditorRead(): ReadValue {
  const v = useContext(ReadCtx);
  if (!v) throw new Error("useEditorRead must be used inside <EditorProvider />");
  return v;
}

export function useActiveTool(): string | null {
  return useContext(ActiveToolCtx);
}

/** The zoom/pan/page-grid view state. Separate from useEditorRead() so a
 *  per-frame pan/zoom only re-renders the stage / top bar / page grids, not
 *  every ReadCtx consumer. */
export function useEditorView(): ViewState {
  const v = useContext(ViewCtx);
  if (!v) throw new Error("useEditorView must be used inside <EditorProvider />");
  return v;
}

/** The namespaced option slice for one tool (empty object if unset). */
export function useToolSlice(toolId: string): Record<string, unknown> {
  const v = useContext(ToolStateCtx);
  if (!v) throw new Error("useToolSlice must be used inside <EditorProvider />");
  return v.toolState[toolId] ?? {};
}
