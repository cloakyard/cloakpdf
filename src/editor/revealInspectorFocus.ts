import type { FocusEvent } from "react";

/** Keep the focused control and its ring inside the inspector's own scroll area. */
export function revealInspectorFocus({ currentTarget: panel, target }: FocusEvent<HTMLDivElement>) {
  if (!panel.contains(target) || !target.matches(":focus-visible")) return;
  const control = target.getBoundingClientRect();
  const bounds = panel.getBoundingClientRect();
  const inset = 4;
  if (control.top < bounds.top + inset) panel.scrollTop += control.top - bounds.top - inset;
  else if (control.bottom > bounds.bottom - inset)
    panel.scrollTop += control.bottom - bounds.bottom + inset;
}
