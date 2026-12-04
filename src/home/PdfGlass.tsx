/** Reusable paper, printed content and etched glass for the landing illustrations. */
export function PdfGlassDefinitions() {
  return (
    <svg width="0" height="0" className="pdf-glass-defs" aria-hidden="true" focusable="false">
      <defs>
        <style>{`
          .pdf-home {
            --pdf-binding: light-dark(#327de5, #285c9a);
            --pdf-binding-light: light-dark(#83c8ff, #78a9ce);
            --pdf-binding-dark: light-dark(#194d94, #244574);
            --pdf-paper: light-dark(#fcfaf5, #edece6);
            --pdf-print: light-dark(#345a83, #304f72);
            --pdf-pen: #203853;
            --pdf-glass-rim: #6785a0;
          }
        `}</style>
        <linearGradient id="pdf-blue-glass" x2=".68" y2="1">
          <stop stopColor="var(--pdf-binding-light)" />
          <stop offset=".42" stopColor="var(--pdf-binding)" />
          <stop offset="1" stopColor="var(--pdf-binding-dark)" />
        </linearGradient>
        <linearGradient id="pdf-frost" x1=".12" y1="0" x2=".8" y2="1">
          <stop stopColor="#ffffff" stopOpacity=".68" />
          <stop offset=".48" stopColor="var(--pdf-binding-light)" stopOpacity=".37" />
          <stop offset="1" stopColor="#9ebbd6" stopOpacity=".67" />
        </linearGradient>
        <linearGradient id="pdf-back-tint" x2=".9" y2="1">
          <stop stopColor="#bddef1" />
          <stop offset=".52" stopColor="#82accc" />
          <stop offset="1" stopColor="var(--pdf-binding)" />
        </linearGradient>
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
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id="pdf-surface-grain" patternUnits="userSpaceOnUse" width="48" height="48">
          <rect width="48" height="48" filter="url(#pdf-grain)" />
        </pattern>
        <filter id="pdf-pocket-diffusion" x="-.06" y="-.08" width="1.12" height="1.16">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <symbol id="pdf-file-cover" viewBox="0 0 176 224" preserveAspectRatio="none">
          <rect
            x="6"
            y="5"
            width="162"
            height="213"
            rx="6"
            fill="url(#pdf-frost)"
            stroke="var(--pdf-glass-rim)"
          />
          <rect
            x="6"
            y="5"
            width="162"
            height="213"
            rx="6"
            fill="url(#pdf-surface-grain)"
            opacity=".1"
          />
          <path d="M12 5h7v213h-7q-6 0-6-6V11q0-6 6-6Z" fill="url(#pdf-blue-glass)" />
          <path d="M19 7h140q7 0 7 7" fill="none" stroke="white" strokeOpacity=".85" />
        </symbol>
        <symbol id="pdf-paper-leaf" viewBox="0 0 176 224" preserveAspectRatio="none">
          <rect
            x="9"
            y="7"
            width="158"
            height="209"
            rx="2.5"
            fill="var(--pdf-paper)"
            stroke="#b4bab9"
          />
        </symbol>
        <symbol id="pdf-markup" viewBox="0 0 176 224" preserveAspectRatio="none">
          <path
            d="M12 7h130l25 25v181q0 3-3 3H12q-3 0-3-3V10q0-3 3-3Z"
            fill="var(--pdf-paper)"
            stroke="#b4bab9"
          />
          <path d="m142 7 25 25-21 1q-4 0-4-4Z" fill="#cbd0cf" />
          <path d="m142 7 25 25-21-2q-3 0-3-3Z" fill="url(#pdf-blue-glass)" />
          <text x="24" y="54" className="pdf-report-title">
            Field notes
          </text>
          <path d="M24 65h123" stroke="#aab8be" />
          <text x="24" y="85" className="pdf-report-label">
            Site visit
          </text>
          <rect
            x="22"
            y="92"
            width="61"
            height="23"
            rx="2"
            fill="var(--pdf-binding-light)"
            fillOpacity=".5"
          />
          <text x="26" y="109" className="pdf-report-date">
            18 May
          </text>
          <g fill="none" stroke="#8fa6a6" strokeWidth="1">
            <path d="M25 148c15-2 22-19 39-17s21 17 34 15 21-15 48-13m-121 26c18-3 25-23 41-21s20 17 36 15 23-14 44-13m-121 30c22-5 26-28 44-24s20 18 36 14 21-12 41-12" />
          </g>
          <path
            d="m39 164 15-13 15 3 22-20 14 4 20-13"
            fill="none"
            stroke="var(--pdf-print)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
          />
          <circle cx="125" cy="125" r="3.5" fill="var(--pdf-binding)" />
          <text className="pdf-page-folio" x="148" y="198" textAnchor="end">
            01
          </text>
        </symbol>
        <symbol id="pdf-approval" viewBox="0 0 176 224" preserveAspectRatio="none">
          <use href="#pdf-paper-leaf" width="176" height="224" />
          <text x="24" y="54" className="pdf-report-title">
            Approval
          </text>
          <path d="M24 65h123" stroke="#aab8be" />
          <text x="24" y="85" className="pdf-report-label">
            Field notes
          </text>
          <path
            d="M24 98h90m-90 8h71"
            fill="none"
            stroke="#9ba5a6"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path d="M24 154h122" stroke="var(--pdf-print)" strokeWidth="1.2" />
          <text className="pdf-page-folio" x="148" y="198" textAnchor="end">
            02
          </text>
        </symbol>
        <path
          id="pdf-autograph"
          d="M29 145c13-4 19-15 26-26 5-8 9-13 11-10 3.5 5-9 27-11 34-2 6 12-3 18-9 5-5 8-6 7-2-2 5-1 9 5 5l7-5c3-2 3 0 3 2 0 5 8 3 14 .4 10-4 22-7 37-5"
          fill="none"
          stroke="var(--pdf-pen)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <symbol id="pdf-signature" viewBox="0 0 176 224" preserveAspectRatio="none">
          <use href="#pdf-approval" width="176" height="224" />
          <use href="#pdf-autograph" />
        </symbol>
        <path id="pdf-corner-front" d="M4 166q0-3 3-4l161-46q4-1 4 3v95q0 6-6 6H10q-6 0-6-6Z" />
        <clipPath id="pdf-inside-sleeve">
          <use href="#pdf-corner-front" />
        </clipPath>
        <g id="pdf-sleeve-front">
          <use
            href="#pdf-corner-front"
            fill="url(#pdf-frost)"
            stroke="var(--pdf-glass-rim)"
            strokeWidth="1.1"
          />
          <use href="#pdf-corner-front" fill="url(#pdf-surface-grain)" opacity=".09" />
          <path
            d="m7 163.5 161-46"
            fill="none"
            stroke="white"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>
        <rect
          id="pdf-sleeve-back"
          x="4"
          y="104"
          width="168"
          height="116"
          rx="6"
          fill="url(#pdf-back-tint)"
          stroke="var(--pdf-glass-rim)"
        />
      </defs>
    </svg>
  );
}
