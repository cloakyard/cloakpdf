import { mountAirArtwork } from "./artwork.mjs";

// Keep the poster in the markup for static and offline visits. Only an eligible,
// visible scene requests its current appearance's frame sheet.
export function mountComposer(root, frames, duration) {
  const still = root.querySelector("picture img");
  const dark = window.matchMedia?.("(prefers-color-scheme: dark)");
  if (!still?.decode || !dark) return;
  let active;

  async function run(animate) {
    const columns = 8;
    const rows = Math.ceil(frames / columns);
    const appearance = dark.matches ? "dark" : "light";
    const parts = document.createElement("div");
    active = parts;
    parts.className = "air-composer-frames";
    parts.setAttribute("aria-hidden", "true");
    const sheet = new Image();
    sheet.alt = "";
    sheet.src = still.src.replace(/-light\.webp$/, "-motion-" + appearance + ".webp");
    sheet.style.width = columns * 100 + "%";
    sheet.style.height = rows * 100 + "%";
    parts.append(sheet);
    await sheet.decode();
    if (active !== parts) return;
    if (sheet.naturalWidth !== columns * 512 || sheet.naturalHeight !== rows * 384)
      throw new Error("Invalid Composer replay sheet");

    // Hold each tile until the next frame. Interpolating across a row boundary
    // would briefly expose every intervening pose.
    const keyframes = Array.from({ length: frames }, (_, i) => ({
      transform: `translate(${(-100 * (i % columns)) / columns}%, ${(-100 * Math.floor(i / columns)) / rows}%)`,
      easing: "steps(1, end)",
    }));
    const press = getComputedStyle(root).getPropertyValue("--air-motion-press").trim();
    const fade = parseFloat(press) * (press.endsWith("ms") ? 1 : 1000);
    const total = duration + 2 * fade;
    // Share one opacity budget across the transparent edges and shadows.
    const blend = [
      { opacity: 1 },
      { opacity: 0, offset: fade / total },
      { opacity: 0, offset: 1 - fade / total },
      { opacity: 1 },
    ];
    const timing = { duration: total, easing: "linear" };
    root.prepend(parts);
    await animate([
      { element: sheet, keyframes, options: { duration, delay: fade, easing: "linear" } },
      { element: still, keyframes: blend, options: timing },
      {
        element: parts,
        keyframes: blend.map((frame) => ({ ...frame, opacity: 1 - frame.opacity })),
        options: timing,
      },
    ]);
  }

  const lifecycle = mountAirArtwork(root, {
    run,
    settle() {
      active?.remove();
      active = null;
    },
  });
  const finish = () => lifecycle.finish();
  dark.addEventListener("change", finish);
  return () => {
    dark.removeEventListener("change", finish);
    lifecycle.destroy();
  };
}
