// PrimaryAction.tsx — A tool's single "commit this tool's work" button.
//
// Desktop: renders an inline Apply button in the right panel (each tool still
// owns its own primary CTA, since the desktop shell has no global Apply).
//
// Phone/tablet: renders NOTHING and instead hands the action to the fixed tool header's
// Apply button via registerPendingApply — so a phone never shows two
// Apply buttons (the redundant per-tool one). Apply flushes whatever is
// registered, then closes the tool; when nothing is registered (no work, or a
// tool that has no single "apply") the sheet shows Close.
//
// Only tools with ONE redundant "apply this tool's work" CTA use this. Tools
// with several distinct actions keep their own buttons and do NOT use it:
// OCR (Extract / Make searchable), Attachments (add / remove), Redact & Erase
// (marks persist and burn at export — Close keeps them).

import { Loader2 } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { useEditorActions, useEditorRead } from "../EditorContext.tsx";

interface Props {
  /** Button label (desktop). Auto-swaps to "Working…" while a transform runs. */
  label: string;
  /** Commit the tool's work. May return a promise. */
  onApply: () => void | Promise<void>;
  /** Tool-specific disabled condition. Busy is handled internally. */
  disabled?: boolean;
  /** Destructive (red) treatment, e.g. Scrub. */
  danger?: boolean;
  /** Extra classes for the desktop button (e.g. `flex-1` to share a row). */
  className?: string;
}

export function PrimaryAction({
  label,
  onApply,
  disabled = false,
  danger = false,
  className = "",
}: Props) {
  const { layout, busyLabel } = useEditorRead();
  const { registerPendingApply } = useEditorActions();
  const isCompact = layout !== "desktop";
  const busy = busyLabel !== null;
  const ready = !disabled && !busy;

  // Latch the latest onApply so the registration effect doesn't re-run on every
  // render when a caller passes an inline arrow — re-registering identity-only
  // changes would thrash the pendingApply version (and could loop).
  const onApplyRef = useRef(onApply);
  onApplyRef.current = onApply;

  // Register before paint so Close cannot turn into Apply between pointer down/up.
  // The compact header consumes the action; the desktop inspector also needs the
  // registration to expose Cancel for uncommitted work. Readiness stays shared.
  useLayoutEffect(() => {
    registerPendingApply({ run: () => onApplyRef.current(), ready });
    return () => registerPendingApply(null);
  }, [ready, registerPendingApply]);

  if (isCompact) return null;

  return (
    <button
      type="button"
      onClick={() => void Promise.resolve(onApply()).catch(() => {})}
      disabled={!ready}
      aria-busy={busy}
      className={`air-button ${danger ? "air-button--danger" : "air-button--primary"} ${className}`}
    >
      {busy && <Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden="true" />}
      {busy ? "Working…" : label}
    </button>
  );
}
