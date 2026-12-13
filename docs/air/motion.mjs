/** Air motion primitives. Native semantics and focus remain with the element. */
const resting = { opacity: 1, transform: "translateY(0) scale(1)" };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)");
const immediate = (event, preference) => event.detail === 0 || preference.matches;
const snapshot = (element) => {
  const style = getComputedStyle(element);
  return { opacity: style.opacity, transform: style.transform };
};
/** CSS optimizers may serialize a time in seconds; WAAPI always expects milliseconds. */
export function motionMilliseconds(value) {
  const time = value.trim();
  return parseFloat(time) * (time.endsWith("ms") ? 1 : 1000);
}
function timing(element, token, sheet = false) {
  const style = getComputedStyle(element);
  return {
    duration: motionMilliseconds(style.getPropertyValue(`--air-motion-${token}`)),
    easing: style.getPropertyValue(sheet ? "--air-ease-sheet" : "--air-ease-out").trim(),
    fill: "both",
  };
}

/** Scope smooth scrolling to a deliberate section link. The native anchor
 * still owns focus and history. Skip links, modified clicks and Back stay instant. */
export function prepareSectionScroll(event) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return;
  const link = event.target?.closest?.('a[href^="#"]');
  if (!link?.hash || link.target || link.hasAttribute("download")) return;
  const doc = link.ownerDocument;
  const target = doc.getElementById(link.hash.slice(1));
  if (!target || target.matches("main") || !target.closest("main")) return;
  const win = doc.defaultView;
  if (win.navigator.connection?.saveData || win.navigator.deviceMemory <= 4) return;
  doc.documentElement.dataset.airSectionScroll = "";
  win.requestAnimationFrame(() => delete doc.documentElement.dataset.airSectionScroll);
}

/** Resolve fragment offsets against the collapsed header, including in WebKit
 * where scroll anchoring cannot compensate for an outgoing menu. */
export function closeNavigationMenu(menu, link) {
  if (!menu.open) return;
  if (link.getAttribute("href")?.startsWith("#")) {
    menu.dataset.airMotion = "immediate";
    requestAnimationFrame(() => delete menu.dataset.airMotion);
  }
  menu.open = false;
  menu.querySelector("summary")?.focus({ preventScroll: true });
}

export function createDialogMotion(dialog) {
  const preference = reduced();
  let active = null;
  let closingValue = "cancel";
  function cancel() {
    active?.cancel();
    active = null;
  }
  function state(value) {
    dialog.dataset.airMotion = value;
  }
  function reset() {
    cancel();
    state(dialog.open ? "open" : "closed");
  }
  function settle() {
    const closing = dialog.dataset.airMotion === "closing";
    cancel();
    if (closing && dialog.open) dialog.close(closingValue);
    state(dialog.open ? "open" : "closed");
  }
  function preferenceChanged() {
    if (preference.matches) settle();
  }
  function move(enter, from) {
    const sheet = matchMedia("(max-width: 640px)").matches;
    const displaced = {
      opacity: sheet ? 1 : 0,
      transform: sheet ? "translateY(100%)" : "translateY(4px) scale(.98)",
    };
    const animation = dialog.animate(
      [from || displaced, enter ? resting : displaced],
      timing(dialog, enter ? "dialog" : "exit", sheet),
    );
    active = animation;
    state(enter ? "entering" : "closing");
    animation.finished
      .then(() => {
        if (active !== animation) return;
        settle();
      })
      .catch(() => {});
  }
  const onCancel = (event) => {
    event.preventDefault();
    controls.close(event);
  };
  dialog.addEventListener("cancel", onCancel);
  dialog.addEventListener("close", reset);
  preference.addEventListener("change", preferenceChanged);
  const controls = {
    enter(_event) {
      const from = active ? snapshot(dialog) : null;
      cancel();
      if (preference.matches) state("open");
      else move(true, from);
    },
    close(_event, value = "cancel") {
      closingValue = value;
      if (preference.matches) {
        cancel();
        dialog.close(value);
        state("closed");
        return;
      }
      if (dialog.dataset.airMotion === "closing") return;
      // Read the current composited pose before cancelling an interrupted entrance.
      const from = snapshot(dialog);
      cancel();
      move(false, from);
    },
    destroy() {
      reset();
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", reset);
      preference.removeEventListener("change", preferenceChanged);
      delete dialog.dataset.airMotion;
    },
  };
  return controls;
}

export function createCompletionMotion(element) {
  const preference = reduced();
  let active = null;
  function cancel() {
    active?.cancel();
    active = null;
  }
  function preferenceChanged() {
    if (preference.matches) cancel();
  }
  preference.addEventListener("change", preferenceChanged);
  return {
    play(event) {
      const continuing = active?.playState === "running";
      const from = continuing
        ? snapshot(element)
        : { opacity: 0.3, transform: "translateY(8px) scale(.9)" };
      cancel();
      if (immediate(event, preference)) return;
      const options = timing(element, "dialog");
      if (continuing)
        options.duration *= Math.max(0, Math.min(1, (1 - Number(from.opacity)) / 0.7));
      if (!options.duration) return;
      const animation = element.animate([from, resting], options);
      active = animation;
      animation.finished
        .then(() => {
          if (active === animation) cancel();
        })
        .catch(() => {});
    },
    destroy() {
      cancel();
      preference.removeEventListener("change", preferenceChanged);
    },
  };
}
