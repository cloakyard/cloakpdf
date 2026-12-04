/** Shared document illustrations. The artwork's two appearances use the registered mark's pigments. */
export function PdfGlassDefinitions() {
  return (
    <svg width="0" height="0" className="pdf-glass-defs" aria-hidden="true" focusable="false">
      <defs>
        <style>{`
          .pdf-home {
            --pdf-binding: light-dark(#327de5, #285c9a);
            --pdf-binding-light: light-dark(#83c8ff, #599cce);
            --pdf-binding-dark: light-dark(#194db0, #1c3870);
            --pdf-paper: light-dark(#fcfaf5, #edece6);
            --pdf-print: light-dark(#335da5, #315995);
            --pdf-pen: light-dark(#163675, #183970);
            --pdf-glass-lit: light-dark(#f6f8f8, #e9eef0);
            --pdf-glass-mid: light-dark(#e9eff1, #d9e2e6);
            --pdf-glass-shade: light-dark(#e1e9ed, #cdd9df);
            --pdf-glass-rim: #5e7d9f;
          }
        `}</style>
        <linearGradient id="pdf-blue-glass" x2=".65" y2="1">
          <stop stopColor="var(--pdf-binding-light)" />
          <stop offset=".26" stopColor="var(--pdf-binding)" />
          <stop offset=".7" stopColor="var(--pdf-binding)" />
          <stop offset="1" stopColor="var(--pdf-binding-dark)" />
        </linearGradient>
        <linearGradient id="pdf-frost" x1=".12" y1="0" x2=".8" y2="1">
          <stop stopColor="var(--pdf-glass-lit)" stopOpacity=".74" />
          <stop offset=".55" stopColor="var(--pdf-glass-mid)" stopOpacity=".54" />
          <stop offset="1" stopColor="var(--pdf-glass-shade)" stopOpacity=".68" />
        </linearGradient>
        {/* The etching stays fixed on each glass panel while its contents move. */}
        <filter
          id="pdf-grain"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="48"
          height="48"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".73"
            numOctaves="2"
            seed="13"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values=".33 .34 .33 0 0  .33 .34 .33 0 0  .33 .34 .33 0 0  0 0 0 0 1"
          />
        </filter>
        <pattern id="pdf-surface-grain" patternUnits="userSpaceOnUse" width="48" height="48">
          <rect width="48" height="48" filter="url(#pdf-grain)" />
        </pattern>
        <path id="pdf-pane" d="M11 7h130l26 26v180q0 3-3 3H12q-3 0-3-3V10q0-3 2-3Z" />
        <path id="pdf-dogear" d="m141 7 26 26-22-1q-3-.2-3.3-3.2Z" />
        <symbol id="pdf-file-cover" viewBox="0 0 176 224" preserveAspectRatio="none">
          <rect
            x="6"
            y="5"
            width="162"
            height="213"
            rx="8"
            fill="url(#pdf-frost)"
            stroke="var(--pdf-glass-rim)"
            strokeWidth="1.4"
          />
          <rect
            x="6"
            y="5"
            width="162"
            height="213"
            rx="8"
            fill="url(#pdf-surface-grain)"
            opacity=".12"
          />
          <path d="M17 5h8v213h-8q-10 0-10-10V15q0-10 10-10Z" fill="url(#pdf-blue-glass)" />
          <path
            d="M28 8h130q7 0 7 7"
            fill="none"
            stroke="white"
            strokeOpacity=".8"
            strokeWidth="1.8"
          />
        </symbol>
        <symbol id="pdf-paper-leaf" viewBox="0 0 176 224" preserveAspectRatio="none">
          <rect
            x="9"
            y="7"
            width="158"
            height="209"
            rx="2.5"
            fill="var(--pdf-paper)"
            stroke="#b8bdba"
            strokeWidth="1.15"
          />
        </symbol>
        <symbol id="pdf-folded-page" viewBox="0 0 176 224" preserveAspectRatio="none">
          <use href="#pdf-pane" fill="var(--pdf-paper)" stroke="#b8bdba" strokeWidth="1.15" />
          <use href="#pdf-dogear" transform="translate(.4 1.35)" fill="#adb2b1" opacity=".5" />
          <use href="#pdf-dogear" fill="#e7e7df" stroke="#c1c6c3" strokeWidth=".8" />
        </symbol>
        <symbol id="pdf-markup" viewBox="0 0 176 224" preserveAspectRatio="none">
          <use href="#pdf-folded-page" width="176" height="224" />
          <g fill="none" strokeLinecap="round">
            <path d="M31 48h56" stroke="var(--pdf-binding)" strokeWidth="7" />
            <path d="M31 65h30" stroke="var(--pdf-binding)" strokeWidth="4.4" />
            <path d="M31 98h99" stroke="var(--pdf-print)" strokeWidth="4" />
            <rect
              x="30"
              y="111"
              width="81"
              height="21"
              rx="3"
              fill="var(--pdf-binding-light)"
              fillOpacity=".68"
            />
            <path d="M38 121.5h65" stroke="var(--pdf-pen)" strokeWidth="4.5" />
            <path d="M30 110v23m81-23v23" stroke="var(--pdf-binding)" strokeWidth="3.8" />
            <path d="M31 148h47" stroke="var(--pdf-print)" strokeWidth="4" />
          </g>
          <g fill="var(--pdf-binding)">
            <circle cx="30" cy="108" r="4.7" />
            <circle cx="111" cy="135" r="4.7" />
          </g>
          <text className="pdf-page-folio" x="147" y="194" textAnchor="end">
            01
          </text>
        </symbol>
        <symbol id="pdf-signature" viewBox="0 0 176 224" preserveAspectRatio="none">
          <use href="#pdf-paper-leaf" width="176" height="224" />
          <g fill="none" strokeLinecap="round">
            <path d="M31 48h48" stroke="var(--pdf-binding)" strokeWidth="7" />
            <path d="M31 78h77m-77 13h55" stroke="var(--pdf-print)" strokeWidth="4" />
            <path d="M31 153h112" stroke="var(--pdf-print)" strokeWidth="2.2" />
            <path
              d="M29 145c13-4 19-15 26-26 5-8 9-13 11-10 3.5 5-9 27-11 34-2 6 12-3 18-9 5-5 8-6 7-2-2 5-1 9 5 5l7-5c3-2 3 0 3 2 0 5 8 3 14 .4 10-4 22-7 37-5"
              stroke="var(--pdf-pen)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          </g>
          <text className="pdf-page-folio" x="147" y="194" textAnchor="end">
            02
          </text>
        </symbol>
      </defs>
    </svg>
  );
}
