/** The field report and approval page register against a single spine as the reader reaches Combine & convert. */
export function MergeStudy() {
  return (
    <svg
      className="pdf-chapter-study pdf-merge-study"
      viewBox="0 0 270 166"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(37 24) rotate(-5 98 62) skewX(-3)">
        <g data-merge-cover="">
          <path
            d="M1 .5 91 3q6 0 9 2 3-2 9-2l85-1q4 0 4 4v119q0 4-4 4l-88 .5-7 2-9-2L1 127q-4 0-4-4V5q0-4.5 4-4.5Z"
            fill="url(#pdf-frost)"
            stroke="var(--pdf-binding-dark)"
            strokeWidth="1.2"
          />
          <path d="M94 4q5-2 10 .2l1 124-6 2-5-2Z" fill="url(#pdf-blue-glass)" />
          <path
            d="m1 124 90 2 8 2.5 8-2 87-.5"
            fill="none"
            stroke="var(--pdf-binding-light)"
            strokeWidth="1.5"
          />
        </g>
        {([1, 2] as const).map((number) => (
          <g key={number} transform={number === 1 ? "translate(0 0)" : "translate(99 0)"}>
            <g data-merge-leaf={number}>
              <use href={number === 1 ? "#pdf-markup" : "#pdf-approval"} width="98" height="126" />
              {number === 2 && (
                <path
                  className="pdf-scan-corners"
                  d="M3 14V3h12m67 0h13v11m0 98v11H83m-67 0H3v-11"
                  fill="none"
                  stroke="var(--pdf-print)"
                  strokeWidth="1.5"
                />
              )}
            </g>
          </g>
        ))}
        <g data-merge-binding="" fill="none" strokeLinecap="round">
          <path d="M98 8v111" stroke="var(--pdf-binding-dark)" strokeWidth="2.3" />
          <path d="M99.5 9v110" stroke="var(--pdf-binding-light)" />
          <path
            d="M93 21q5-2.5 11 0m-11 84q5-2.5 11 0"
            stroke="var(--pdf-binding-dark)"
            strokeWidth="2.7"
          />
          <path d="M93 20.5q5-2 11 0m-11 84q5-2 11 0" stroke="var(--pdf-binding-light)" />
        </g>
      </g>
    </svg>
  );
}
