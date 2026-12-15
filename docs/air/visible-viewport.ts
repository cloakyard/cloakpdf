import { useLayoutEffect } from "react";

/**
 * Follow keyboards that resize only the visual viewport. Both the editor and
 * dialogs portaled to body need the same coordinates. Leave zoom to the browser.
 */
export function useAirVisibleViewport() {
  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement;
    const reset = () => {
      root.removeAttribute("data-air-short-viewport");
      root.style.removeProperty("--air-visible-height");
      root.style.removeProperty("--air-visible-top");
    };
    let lastHeight = window.innerHeight;
    const sync = () => {
      if (Math.abs(viewport.scale - 1) > 0.01 || viewport.height >= window.innerHeight - 1) {
        if (root.hasAttribute("data-air-short-viewport")) reset();
        lastHeight = window.innerHeight;
        return;
      }
      const shrinking = viewport.height < lastHeight - 1;
      lastHeight = viewport.height;
      root.toggleAttribute("data-air-short-viewport", true);
      root.style.setProperty("--air-visible-height", viewport.height + "px");
      root.style.setProperty("--air-visible-top", viewport.offsetTop + "px");
      const field = document.activeElement;
      if (
        shrinking &&
        field instanceof HTMLElement &&
        field.matches("input, textarea, [contenteditable=true]")
      ) {
        field.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      }
    };
    sync();
    viewport.addEventListener("resize", sync);
    viewport.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      viewport.removeEventListener("resize", sync);
      viewport.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      reset();
    };
  }, []);
}
