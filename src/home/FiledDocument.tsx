import { PdfGlassDefinitions } from "./PdfGlass.tsx";

/** The approval page follows one path, both above and behind the glass. */
export function FiledDocument() {
  return (
    <>
      <PdfGlassDefinitions />
      <svg
        className="pdf-filed-document"
        viewBox="0 0 300 264"
        aria-hidden="true"
        focusable="false"
      >
        <g transform="translate(64 31) rotate(-6 88 130)">
          <use href="#pdf-sleeve-back" />
          <g className="pdf-filed-leaf">
            <use href="#pdf-signature" width="176" height="224" />
          </g>
          <g clipPath="url(#pdf-inside-sleeve)">
            <g className="pdf-filed-leaf">
              <use
                href="#pdf-signature"
                width="176"
                height="224"
                filter="url(#pdf-pocket-diffusion)"
              />
            </g>
          </g>
          <use href="#pdf-sleeve-front" />
        </g>
      </svg>
    </>
  );
}
