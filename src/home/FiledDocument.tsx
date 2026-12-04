/** The signed leaf from the spread settles into a frosted filing sleeve. */
export function FiledDocument() {
  const pocket =
    "M12 103q0-6 6-6h60q6 0 11 5l7 10q4 4 10 4h138q6 0 5 6l-9 68q-1 7-8 7H27q-8 0-9-7Z";
  return (
    <svg className="pdf-filed-document" viewBox="0 0 360 244" aria-hidden="true" focusable="false">
      <defs>
        <g id="pdf-file-insert" transform="translate(65 -4) rotate(7 68 88)">
          <use href="#pdf-signature" width="141" height="180" />
        </g>
        <clipPath id="pdf-pocket-contents">
          <path d={pocket} />
        </clipPath>
        <filter id="pdf-pocket-diffusion" x="-.06" y="-.08" width="1.12" height="1.16">
          <feGaussianBlur stdDeviation="1.65" />
        </filter>
        <linearGradient id="pdf-sleeve-frost" x1="0" y1="0" x2=".28" y2="1">
          <stop stopColor="var(--pdf-glass-lit)" stopOpacity=".73" />
          <stop offset=".58" stopColor="var(--pdf-glass-mid)" stopOpacity=".50" />
          <stop offset="1" stopColor="var(--pdf-glass-shade)" stopOpacity=".65" />
        </linearGradient>
      </defs>
      <g transform="translate(49 29) rotate(-5 130 106)">
        <path
          d="M9 82q0-6 6-6h69q4 0 8 4l7 7h137q8 0 8 8l-3 94q0 7-7 7H21q-7 0-7-7Z"
          fill="url(#pdf-blue-glass)"
          stroke="var(--pdf-binding-dark)"
          strokeWidth="1.1"
        />
        <path
          d="M13 82q0-2 4-2h66q4 0 7 3l9 8h136"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeOpacity=".64"
        />
        <g className="pdf-filed-leaf">
          <use href="#pdf-file-insert" />
        </g>
        <g clipPath="url(#pdf-pocket-contents)">
          <g className="pdf-filed-leaf">
            <use href="#pdf-file-insert" filter="url(#pdf-pocket-diffusion)" />
          </g>
        </g>
        <path
          d={pocket}
          fill="url(#pdf-sleeve-frost)"
          stroke="var(--pdf-glass-rim)"
          strokeWidth="1.1"
        />
        <path d={pocket} fill="url(#pdf-surface-grain)" opacity=".12" />
        <path
          d="M17 104q0-3 4-3h56q6 0 10 4l7 11q5 4 12 4h28"
          fill="none"
          stroke="white"
          strokeOpacity=".65"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
