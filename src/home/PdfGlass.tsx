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
        <symbol id="pdf-field-ridge" viewBox="0 0 100 49">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 39 24 17l10 8L53 4l18 21 8-7 19 21M13 40l14-13 6 5 14-16 6 4 6-7m-8-7-3 13m18 3 6 10 7-5 10 12" />
            <path
              d="M2 43c19-3 30-1 43 0s32 3 52-1M8 47l24-1m11 2 21-1"
              opacity=".64"
              strokeWidth="1.1"
            />
            <circle cx="83" cy="10" r="4" />
          </g>
        </symbol>
        <symbol id="pdf-field-bridge" viewBox="0 0 100 49">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 29h96M4 33h91M18 29V9l3-2 2 2v20m54 0V9l2-2 3 2v20M2 26Q13 22 21 8q27 37 58 0 6 15 19 18" />
            <path
              d="M8 24v5m6-10v10m17-12v12m8-8v8m9-6v6m10-6v6m9-10v10m23-9v9M18 33l-2 9m7-9 2 9m53-9-2 8m6-8 2 7"
              strokeWidth="1.3"
            />
            <path
              d="M2 44q15-3 30 0t32 0 33-1M27 48l19-1m23 0 9-1"
              opacity=".68"
              strokeWidth="1.1"
            />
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
