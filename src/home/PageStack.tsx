import { useLayoutEffect, useRef } from "react";
import { mountAirArtwork } from "../../docs/air/artwork.mjs";

import { PdfGlassDefinitions } from "./PdfGlass.tsx";

const sheets = [
  {
    closed: "translate(-10px, 11px) rotate(-3deg)",
    open: "translate(-92px, 11px) rotate(-13deg)",
    delay: 120,
  },
  {
    closed: "translate(10px, 9px) rotate(3deg)",
    open: "translate(92px, 9px) rotate(12deg)",
    delay: 180,
  },
  {
    closed: "translate(-4px, 1px) rotate(-2deg)",
    open: "translate(-44px, 1px) rotate(-6deg)",
    delay: 0,
  },
  {
    closed: "translate(4px, 0px) rotate(1deg)",
    open: "translate(44px, 0px) rotate(5deg)",
    delay: 60,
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
            <svg className="pdf-glass-face" viewBox="0 0 276 332" preserveAspectRatio="none">
              {index === 0 ? (
                <use href="#pdf-glass-photo" filter="url(#pdf-glass-pigment)" />
              ) : (
                <use href="#pdf-glass-leaf" width="276" height="332" />
              )}
              {index === 1 && (
                <use
                  className="pdf-field-etch"
                  href="#pdf-field-bridge"
                  x="102"
                  y="195"
                  width="137"
                  height="73"
                />
              )}
            </svg>
          </div>
        ))}
        <div className="pdf-page-stack-sheet pdf-page-stack-front">
          <svg className="pdf-glass-face" viewBox="0 0 276 332" preserveAspectRatio="none">
            <use href="#pdf-glass-leaf" width="276" height="332" />
            <use
              className="pdf-field-etch"
              href="#pdf-field-ridge"
              x="49"
              y="159"
              width="167"
              height="88"
            />
            <g className="pdf-field-etch" fill="none" stroke="currentColor" strokeLinecap="round">
              <path d="M49 263h55m-55 8h38m56-11 5 4 9-12" strokeWidth="2.2" />
              <path d="M48 283h172" opacity=".48" />
            </g>
            <text className="pdf-folio-number" x="198" y="274">
              01
            </text>
          </svg>
          <p>
            An idea
            <br />
            worth keeping.
          </p>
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
