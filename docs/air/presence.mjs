/** Air surface presence. Focus, transactions and positioning stay with the caller. */
import { motionMilliseconds } from "./motion.mjs";

export function createPresenceMotion(element, kind = "dialog", onExit = () => {}) {
  const reduced = globalThis.matchMedia?.(
    "(prefers-reduced-motion: reduce), (forced-colors: active)",
  );
  const composition =
    kind === "panel"
      ? globalThis.matchMedia?.(
          "(min-width: 536px) and (max-width: 1023px) and (max-height: 499px)",
        )
      : kind === "dialog"
        ? globalThis.matchMedia?.("(max-width: 640px)")
        : undefined;
  const surface = element.querySelector("[data-air-surface]") || element;
  const backdrop = element.querySelector("[data-air-backdrop]");
  let animations = [];
  let target;
  let disposed = false;

  function cancel() {
    for (const animation of animations) animation.cancel();
    animations = [];
  }
  function settle() {
    const alreadyClosed = element.dataset.airPresence === "closed";
    cancel();
    element.dataset.airPresence = target ? "open" : "closed";
    if (!target && !disposed && !alreadyClosed) onExit();
  }
  function offset(style, sheet) {
    if (sheet) return "translateY(100%)";
    if (kind === "panel")
      return style.getPropertyValue("--editor-panel-offset").trim() || "translateY(12px)";
    if (kind === "dock") return "translateY(4px)";
    if (kind === "notice") return "translateY(-4px)";
    if (kind === "fade") return "none";
    return surface.dataset.placement === "above"
      ? "translateY(-4px) scale(.98)"
      : "translateY(4px) scale(.98)";
  }
  function update(open) {
    if (disposed || target === open) return;
    const continuing = animations.length > 0;
    const current = getComputedStyle(surface);
    const from = { opacity: current.opacity, transform: current.transform };
    const scrimOpacity = backdrop ? getComputedStyle(backdrop).opacity : "1";
    cancel();
    target = open;
    const sheet = kind === "sheet" || (kind === "dialog" && composition?.matches);
    const displaced = {
      opacity: sheet ? 1 : 0,
      transform: offset(current, sheet),
    };
    const rest = { opacity: 1, transform: "none" };
    const large = kind === "dialog" || kind === "sheet" || kind === "panel";
    const token = open ? (large ? "dialog" : "popover") : "exit";
    let duration = motionMilliseconds(current.getPropertyValue(`--air-motion-${token}`));
    // Dock and panel opacity share the transform's eased progress. A reversal
    // a few pixels from rest should take only the remaining part of the trip.
    if (continuing && (kind === "panel" || kind === "dock")) {
      duration = Math.round(duration * Math.abs(Number(open) - Number(from.opacity)));
    }
    if (
      kind === "none" ||
      !reduced ||
      reduced?.matches ||
      !surface.animate ||
      !Number.isFinite(duration) ||
      duration <= 0
    ) {
      settle();
      return;
    }
    const options = {
      duration,
      easing: current
        .getPropertyValue(sheet || kind === "panel" ? "--air-ease-sheet" : "--air-ease-out")
        .trim(),
      fill: "both",
    };
    element.dataset.airPresence = open ? "entering" : "closing";
    const animation = surface.animate(
      [continuing || !open ? from : displaced, open ? rest : displaced].map((pose) =>
        kind === "fade" ? { opacity: pose.opacity } : pose,
      ),
      options,
    );
    animations.push(animation);
    if (backdrop)
      animations.push(
        backdrop.animate(
          [{ opacity: continuing || !open ? scrimOpacity : 0 }, { opacity: open ? 1 : 0 }],
          { ...options, easing: current.getPropertyValue("--air-ease-out").trim() },
        ),
      );
    animation.finished
      .then(() => {
        if (animations[0] === animation) settle();
      })
      .catch(() => {});
  }
  // A text field may be focused in the very first frame. Keep the caret
  // and software keyboard anchored, including during an interrupted opening.
  function onFieldFocus(event) {
    if (target && animations.length && event.target.matches("input, textarea, [contenteditable]"))
      settle();
  }
  if (kind === "panel") surface.addEventListener("focusin", onFieldFocus);
  const preferenceChanged = () => {
    if (reduced?.matches && target !== undefined) settle();
  };
  // A changed sheet composition settles the current pose rather than moving in the wrong direction.
  const resized = () => {
    if (target !== undefined) settle();
  };
  reduced?.addEventListener("change", preferenceChanged);
  composition?.addEventListener("change", resized);
  return {
    update,
    destroy() {
      disposed = true;
      if (kind === "panel") surface.removeEventListener("focusin", onFieldFocus);
      cancel();
      reduced?.removeEventListener("change", preferenceChanged);
      composition?.removeEventListener("change", resized);
      delete element.dataset.airPresence;
    },
  };
}
