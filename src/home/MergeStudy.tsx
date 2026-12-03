/** Two numbered field notes bound together. Only the illustrative leaves move. */
export function MergeStudy() {
  return (
    <svg className="pdf-merge-study" viewBox="0 0 264 158" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="merge-spine">
          <stop stopColor="var(--pdf-glass-pigment)" />
          <stop offset=".46" stopColor="var(--air-paper-ink)" />
          <stop offset="1" stopColor="var(--pdf-glass-pigment)" />
        </linearGradient>
      </defs>
      <g transform="translate(44 24) rotate(-5 87 54) skewX(-5)">
        <g data-merge-cover="">
          <use href="#pdf-glass-leaf" x="-14" y="-9" width="199" height="131" />
          <path d="M81 0q4 2 8 0v113q-4 2-8 0z" fill="url(#merge-spine)" />
          <path className="pdf-merge-rule" d="M84 8v96" />
        </g>
        <g data-merge-leaf="1">
          <use href="#pdf-glass-leaf" x="-5" y="-5" width="92" height="118" />
          <text className="pdf-merge-number" x="10" y="24">
            01
          </text>
          <path className="pdf-merge-rule" d="M10 31H71M10 86h43m-43 5h30" />
          <use
            className="pdf-field-etch"
            href="#pdf-field-ridge"
            x="8"
            y="38"
            width="65"
            height="43"
          />
        </g>
        <g transform="translate(86)">
          <g data-merge-leaf="2">
            <use href="#pdf-glass-leaf" x="-4" y="-5" width="92" height="118" />
            <text className="pdf-merge-number" x="11" y="24">
              02
            </text>
            <path className="pdf-merge-rule" d="M11 31h60m-60 55h46m-46 5h27" />
            <use
              className="pdf-field-etch"
              href="#pdf-field-bridge"
              x="9"
              y="37"
              width="64"
              height="43"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
