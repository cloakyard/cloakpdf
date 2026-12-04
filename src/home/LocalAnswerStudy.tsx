/** A printed date is the source for the illustrated answer on the laptop. */
export function LocalAnswerStudy() {
  return (
    <svg
      className="pdf-chapter-study pdf-answer-study"
      viewBox="0 0 270 166"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="pdf-device-edge" x2=".8" y2="1">
          <stop stopColor="#d6e0e8" />
          <stop offset=".45" stopColor="#8f9aa6" />
          <stop offset="1" stopColor="#536271" />
        </linearGradient>
      </defs>
      <g transform="translate(25 6) rotate(-9 50 78)">
        <use href="#pdf-markup" width="102" height="130" />
        <rect
          className="pdf-source-rule"
          x="15"
          y="64.9"
          width="33"
          height="2.3"
          rx="1.15"
          fill="var(--pdf-binding)"
        />
      </g>
      <g transform="translate(91 40)">
        <rect x="7" width="148" height="102" rx="6" fill="url(#pdf-device-edge)" stroke="#637381" />
        <rect x="10.4" y="3.4" width="141.2" height="95.2" rx="3.6" fill="#243340" />
        <rect x="13.4" y="7.3" width="135.2" height="86.8" rx="2" fill="var(--pdf-paper)" />
        <circle cx="81" cy="4.8" r="1" fill="#a4b0bd" />
        <text x="22" y="30" className="pdf-device-question">
          When was the visit?
        </text>
        <g className="pdf-cited-answer">
          <text x="22" y="61" className="pdf-device-answer">
            18 May
          </text>
          <g
            transform="translate(23 73)"
            fill="none"
            stroke="var(--pdf-print)"
            strokeWidth="1.1"
            strokeLinejoin="round"
          >
            <path d="M0 0h6l2.5 2.5v8H0Z M6 0v2.5h2.5" />
          </g>
          <text x="36" y="82" className="pdf-device-source">
            Page 1
          </text>
        </g>
        <path
          d="M7 101.5h148l9 5.8q1 1.6-3 2.9H2q-4-.9-3-2.7Z"
          fill="url(#pdf-device-edge)"
          stroke="#697987"
          strokeWidth=".8"
        />
        <path d="M62 102h36l2 2.3H60Z" fill="#7b8996" />
        <path d="M2 107.3h158" stroke="#e7eef1" strokeWidth=".9" />
      </g>
    </svg>
  );
}
