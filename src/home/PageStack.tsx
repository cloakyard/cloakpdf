import { useLayoutEffect, useRef } from "react";
import { mountAirArtwork } from "../../docs/air/artwork.mjs";
import opening from "../artwork/opening.svg?raw";

const report = { __html: opening };

export function PageStack() {
  const stack = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = stack.current;
    if (!root) return;
    const photo = root.querySelector(".pdf-photo")!;
    const sheet = root.querySelector(".pdf-loose-sheet")!;
    const artwork = mountAirArtwork(root, {
      settle() {}, // The native SVG keeps the loose pages in their final positions.
      run: (animate) => {
        const options = {
          duration: 1450,
          easing: getComputedStyle(root).getPropertyValue("--air-ease-in-out").trim(),
        };
        return animate([
          {
            element: photo,
            keyframes: [{ transform: "translate(36px, 8px) rotate(8deg)" }, { transform: "none" }],
            options,
          },
          {
            element: sheet,
            keyframes: [
              { transform: "translate(-18px, 9px) rotate(-5deg)" },
              { transform: "none" },
            ],
            options,
          },
        ]);
      },
    });
    return () => artwork.destroy();
  }, []);

  return (
    <div className="pdf-page-stack air-artwork" ref={stack}>
      <div className="pdf-page-stack-board" aria-hidden="true" dangerouslySetInnerHTML={report} />
      <button
        className="air-artwork-replay"
        type="button"
        aria-label="Replay CloakPDF animation"
        hidden
      />
    </div>
  );
}
