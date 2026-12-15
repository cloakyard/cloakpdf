/**
 * Root application module.
 *
 * Manages which view is active (home / tool / editor / privacy) and delegates
 * rendering to the matching child component. The home page is editor-first:
 * dropping a PDF opens the unified editor; only multi-input + special tools
 * remain as standalone cards.
 *
 * Tool metadata and lazy components live in `config/tool-registry.ts`.
 */

import { useAirVisibleViewport } from "../docs/air/visible-viewport.ts";
import {
  type ComponentType,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Layout } from "./components/Layout.tsx";
import { LoadingState } from "./components/LoadingState.tsx";
import { ReloadPrompt } from "./components/ReloadPrompt.tsx";
import { HomeScreen } from "./home/HomeScreen.tsx";
import {
  findTool,
  findToolComponent,
  type StandaloneLoader,
  type StandaloneToolId,
  type ToolId,
} from "./config/tool-registry.ts";
// Plain metadata (no editor component graph) — safe on the home critical path.
import { EDITOR_TOOL_IDS } from "./editor/tools.ts";
import type { Tool } from "./types.ts";
import { isMobileDevice } from "./utils/device-memory.ts";
import { NAVIGATE_TOOL_EVENT, OPEN_EDITOR_EVENT } from "./utils/nav.ts";
// The canvas editor is the primary single-PDF surface (editor-first redesign).
// Lazy-loaded so its pdf-lib / PDF.js graph stays off the home critical path,
// and rendered full-screen outside <Layout> (it owns its own chrome).
const EditorView = lazy(() => import("./editor/EditorView.tsx"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy.tsx"));

// ═══════════════════════════════════════════════════════════════════
//  Sub-components (defined at module level per rerender-no-inline-
//  components best practice)
// ═══════════════════════════════════════════════════════════════════

/** A visible, immediate status while the editor chunk becomes available. */
function EditorLoadingFallback() {
  return <LoadingState label="Opening the PDF editor…" fullPage />;
}

// ── ToolView ─────────────────────────────────────────────────────

interface ToolViewProps {
  /** Metadata for the currently active tool. */
  tool: Tool;
  load: StandaloneLoader;
}

/**
 * Renders the active tool's header (title + description) and its
 * lazily-loaded component wrapped in a `Suspense` boundary. For
 * `desktopOnly` tools on a mobile UA, renders a placeholder explaining
 * why the tool isn't available instead of mounting it — the home grid
 * already hides the card, but a saved URL / shared link could still
 * land a phone user here directly.
 *
 * No width wrapper here: every tool spans the same responsive shell as
 * the home page (one container, uniform edges). Content-intrinsic caps
 * (chat-bubble measure, diff-image width) live inside the tools.
 */
function ToolView({ tool, load }: ToolViewProps) {
  const Icon = tool.icon;
  const blockedOnMobile = tool.desktopOnly && isMobileDevice();
  return (
    <div className="pdf-utility air-page">
      <header className="pdf-utility-header">
        <p className="air-page-kicker">
          <Icon className="size-4" aria-hidden="true" /> PDF tools
          {tool.beta && <span className="pdf-utility-beta">Beta</span>}
        </p>
        <h1>{tool.title}</h1>
        <p className="air-page-lede">{tool.description}</p>
        {tool.requirements && (
          <p className="air-help pdf-utility-requirement">{tool.requirements}</p>
        )}
      </header>
      <section className="pdf-utility-workspace" aria-label={`${tool.title} workspace`}>
        {blockedOnMobile ? (
          <DesktopOnlyNotice tool={tool} />
        ) : (
          <ToolWorkspace load={load} title={tool.title} />
        )}
      </section>
    </div>
  );
}

/** Show the route's status immediately, then mount as soon as its chunk resolves.
 * A newly suspended React.lazy boundary can hold a ready tool behind its fallback. */
function ToolWorkspace({ load, title }: { load: StandaloneLoader; title: string }) {
  const [result, setResult] = useState<{ Component: ComponentType } | { error: unknown }>();
  useEffect(() => {
    let active = true;
    void load().then(
      ({ default: Component }) => {
        if (active) setResult({ Component });
      },
      (error: unknown) => {
        if (active) setResult({ error });
      },
    );
    return () => {
      active = false;
    };
  }, [load]);
  if (result && "error" in result) throw result.error;
  const loading = <LoadingState label={`Opening ${title}…`} />;
  if (!result) return loading;
  return (
    <Suspense fallback={loading}>
      <result.Component />
    </Suspense>
  );
}

/**
 * Calm placeholder shown when a `desktopOnly` tool is opened on a
 * mobile device. Says *why* (mobile WebGPU / RAM ceilings make the
 * on-device AI tools unreliable) so the user understands this isn't
 * a generic "feature unavailable" message but a deliberate gate.
 */
function DesktopOnlyNotice({ tool }: { tool: Tool }) {
  return (
    <div className="air-recovery-preview pdf-desktop-notice">
      <h2>{tool.title} needs a laptop or desktop</h2>
      <p>
        This on-device AI tool loads large models and needs more memory than most phone browsers can
        provide. Open CloakPDF on a laptop or desktop to use it.
      </p>
      <p className="air-help">Your other PDF tools remain available here.</p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  Root component
// ═══════════════════════════════════════════════════════════════════

/**
 * View state for the app — discriminated union so the active payload
 * (active tool id, edited file) lives next to the view tag.
 *
 * Kept here at module scope rather than as a `type View = ...` inside
 * `App` so the union is easier to read in isolation.
 */
type View =
  | { kind: "home" }
  | { kind: "tool"; toolId: ToolId }
  | { kind: "editor"; file: File | null; tool?: string | null }
  | { kind: "privacy" };

/**
 * Root application component.
 *
 * Manages which view is active and delegates rendering to the matching
 * child component. Keeps its own state minimal so that child-local
 * state (e.g. search) doesn't bubble up unnecessarily.
 */
export function App() {
  useAirVisibleViewport();
  useEffect(() => {
    // Missing the acquisition target must not replace the app with a dropped
    // file. Text/link dragging keeps its normal browser behaviour.
    const preventFileNavigation = (event: DragEvent) => {
      if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
    };
    document.addEventListener("dragover", preventFileNavigation);
    document.addEventListener("drop", preventFileNavigation);
    return () => {
      document.removeEventListener("dragover", preventFileNavigation);
      document.removeEventListener("drop", preventFileNavigation);
    };
  }, []);
  const [view, setView] = useState<View>(() => ({
    kind: new URLSearchParams(location.search).get("view") === "privacy" ? "privacy" : "home",
  }));
  const previousView = useRef(view);
  useEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    // Immediate routes keep keyboard navigation responsive. Announce the new
    // main region without scrolling again; the full-screen editor owns focus.
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [view]);

  // Every view transition routes through navigate() so scroll-to-top happens
  // synchronously in the click/event path (before paint — no post-render scroll
  // jump) instead of as a [view] effect that also re-ran on same-view setView.
  const navigate = useCallback((next: View) => {
    if (new URLSearchParams(location.search).get("view") === "privacy" && next.kind !== "privacy") {
      const url = new URL(location.href);
      url.searchParams.delete("view");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    setView(next);
    window.scrollTo(0, 0);
  }, []);

  const goHome = useCallback(() => navigate({ kind: "home" }), [navigate]);

  // Editor-first routing: single-PDF tools that live in the editor open it (with
  // that tool preselected); multi-file / terminal / AI surfaces stay standalone.
  const handleSelectTool = useCallback(
    (id: ToolId) => {
      if (EDITOR_TOOL_IDS.has(id)) navigate({ kind: "editor", file: null, tool: id });
      else navigate({ kind: "tool", toolId: id });
    },
    [navigate],
  );

  const openEditor = useCallback(
    (file: File | null = null, tool: string | null = null) => {
      navigate({ kind: "editor", file, tool });
    },
    [navigate],
  );

  // Cross-component deep-link: a tool fires `navigateToTool(id)` and we
  // route to it. Currently used by the encrypted-PDF notice in
  // `usePdfFile` to deep-link into the PDF Password tool.
  useEffect(() => {
    function onNavigate(event: Event) {
      const id = (event as CustomEvent<StandaloneToolId>).detail;
      if (findTool(id)) navigate({ kind: "tool", toolId: id });
    }
    // A tool's secondary "& edit" action finished and handed its output PDF
    // to the editor (Merge / Images-to-PDF / PDF Password unlock).
    function onOpenEditor(event: Event) {
      const file = (event as CustomEvent<File>).detail;
      navigate({ kind: "editor", file, tool: null });
    }
    window.addEventListener(NAVIGATE_TOOL_EVENT, onNavigate);
    window.addEventListener(OPEN_EDITOR_EVENT, onOpenEditor);
    return () => {
      window.removeEventListener(NAVIGATE_TOOL_EVENT, onNavigate);
      window.removeEventListener(OPEN_EDITOR_EVENT, onOpenEditor);
    };
  }, [navigate]);

  // The editor owns the full viewport and its own chrome, so it renders
  // outside <Layout> (no centered max-width, no app header/footer). All routes
  // adapt to the available viewport without requesting an orientation lock.
  if (view.kind === "editor") {
    return (
      <div className="pdf-workspace air-safe-frame">
        <Suspense fallback={<EditorLoadingFallback />}>
          <EditorView initialFile={view.file} initialTool={view.tool ?? null} onExit={goHome} />
        </Suspense>
        <ReloadPrompt deferUpdate />
      </div>
    );
  }

  // Route identity resets local state when switching tools.
  const viewKey = view.kind === "tool" ? `tool:${view.toolId}` : view.kind;

  return (
    <div className="pdf-app">
      <Layout view={view.kind} onToolHome={view.kind === "tool" ? goHome : undefined}>
        <div key={viewKey}>
          <ViewContent view={view} onSelectTool={handleSelectTool} onOpenEditor={openEditor} />
        </div>
      </Layout>
      <ReloadPrompt deferUpdate={view.kind === "tool"} />
    </div>
  );
}

interface ViewContentProps {
  view: Exclude<View, { kind: "editor" }>;
  onSelectTool: (id: ToolId) => void;
  onOpenEditor: (file?: File | null) => void;
}

function ViewContent({ view, onSelectTool, onOpenEditor }: ViewContentProps) {
  switch (view.kind) {
    case "home":
      return <HomeScreen onSelectTool={onSelectTool} onOpenEditor={onOpenEditor} />;
    case "tool": {
      const meta = findTool(view.toolId);
      const load = findToolComponent(view.toolId);
      if (!meta || !load)
        return <HomeScreen onSelectTool={onSelectTool} onOpenEditor={onOpenEditor} />;
      return <ToolView tool={meta} load={load} />;
    }
    case "privacy":
      return (
        <Suspense fallback={<LoadingState label="Opening the privacy policy…" />}>
          <PrivacyPolicy />
        </Suspense>
      );
    default: {
      // Exhaustiveness check — TypeScript will flag missing cases.
      view satisfies never;
      return null;
    }
  }
}
