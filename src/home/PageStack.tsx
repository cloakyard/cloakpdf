import { useLayoutEffect, useRef } from "react";
import { mountAirArtwork } from "../../docs/air/artwork.mjs";

import { PdfGlassDefinitions } from "./PdfGlass.tsx";

const sheets = [
  {
    closed: "translate(-10px, 11px) rotate(-3deg)",
    open: "translate(-80px, 11px) rotate(-12deg)",
    delay: 120,
    subject: "#pdf-file-cover",
  },
  {
    closed: "translate(10px, 9px) rotate(3deg)",
    open: "translate(92px, 9px) rotate(12deg)",
    delay: 180,
    subject: "#pdf-approval",
  },
  {
    closed: "translate(-4px, 1px) rotate(-2deg)",
    open: "translate(-44px, 1px) rotate(-6deg)",
    delay: 0,
    subject: "#pdf-paper-leaf",
  },
  {
    closed: "translate(4px, 0px) rotate(1deg)",
    open: "translate(44px, 0px) rotate(5deg)",
    delay: 60,
    subject: "#pdf-paper-leaf",
  },
];

/** Illustrative pages unveil once per run; file acquisition never waits for the artwork. */
export function PageStack() {
  const stack = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = stack.current;
    if (!root) return;
    const pages = [...root.querySelectorAll<HTMLElement>(".pdf-page-stack-rear")];
    const artwork = mountAirArtwork(root, {
      settle() {}, // The rendered styles already describe the final, opened stack.
      run: (animate) =>
        animate(
          pages.map((element, index) => ({
            element,
            keyframes: [{ transform: sheets[index].closed }, { transform: sheets[index].open }],
            options: {
              duration: 2200,
              delay: sheets[index].delay,
              easing: getComputedStyle(root).getPropertyValue("--air-ease-in-out").trim(),
            },
          })),
        ),
    });
    return () => artwork.destroy();
  }, []);

  return (
    <div className="pdf-page-stack air-artwork" ref={stack}>
      <PdfGlassDefinitions />
      <div className="pdf-page-stack-board" aria-hidden="true">
        {sheets.map((sheet, index) => (
          <div
            className="pdf-page-stack-sheet pdf-page-stack-rear"
            key={sheet.open}
            style={{ transform: sheet.open, zIndex: index + 1 }}
          >
            <svg className="pdf-leaf-face" viewBox="0 0 176 224" preserveAspectRatio="none">
              <use href={sheet.subject} width="176" height="224" />
            </svg>
          </div>
        ))}
        <div className="pdf-page-stack-sheet pdf-page-stack-front">
          <svg className="pdf-leaf-face" viewBox="0 0 176 224" preserveAspectRatio="none">
            <use href="#pdf-sleeve-back" />
            <use href="#pdf-markup" width="176" height="224" />
            <g clipPath="url(#pdf-inside-sleeve)">
              <use
                href="#pdf-markup"
                width="176"
                height="224"
                filter="url(#pdf-pocket-diffusion)"
              />
            </g>
            <use href="#pdf-sleeve-front" />
          </svg>
        </div>
      </div>
      <button
        className="air-artwork-replay"
        type="button"
        aria-label="Replay CloakPDF animation"
        hidden
      />
    </div>
  );
}
