/** The directory’s photographic plate and a clear field for the product’s own engravings. */
export function PdfGlassDefinitions() {
  const texture = `${import.meta.env.BASE_URL}glass/pdf.webp`;
  return (
    <svg width="0" height="0" className="pdf-glass-defs" aria-hidden="true" focusable="false">
      <defs>
        <image id="pdf-glass-photo" href={texture} width="276" height="332" />
        <filter
          id="pdf-glass-pigment"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 0 1"
          />
          <feComponentTransfer result="engraving">
            <feFuncR type="table" tableValues={toneCurve} />
            <feFuncG type="table" tableValues={toneCurve} />
            <feFuncB type="table" tableValues={toneCurve} />
          </feComponentTransfer>
          <feFlood floodColor="var(--pdf-glass-pigment)" result="pigment" />
          <feBlend in="engraving" in2="pigment" mode="hard-light" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <symbol id="pdf-report-grid" viewBox="42 58 45 30">
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <rect x="45" y="61" width="39" height="24" rx="2" strokeWidth="1.8" />
            <path d="M45.8 69.5h37.3M61.5 70v14" strokeWidth="1.5" />
          </g>
        </symbol>
        <symbol id="pdf-glass-leaf" viewBox="0 0 276 332" preserveAspectRatio="none">
          <image
            href={`${import.meta.env.BASE_URL}glass/pdf-blank.webp`}
            width="276"
            height="332"
            filter="url(#pdf-glass-pigment)"
          />
        </symbol>
      </defs>
    </svg>
  );
}

const toneCurve = "0 .08 .14 .2 .27 .34 .41 .5 .575 .74 .985";
