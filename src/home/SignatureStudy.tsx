/** The ink lands first. The glass certificate seal presses against the same sheet. */
export function SignatureStudy() {
  return (
    <svg
      className="pdf-chapter-study pdf-sign-study"
      viewBox="0 0 270 166"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="pdf-seal-face" cx=".34" cy=".18" r=".94">
          <stop stopColor="#e4f1fb" />
          <stop offset=".55" stopColor="#b7d6ef" />
          <stop offset="1" stopColor="#82a8cc" />
        </radialGradient>
      </defs>
      <g transform="translate(51 4) rotate(-8 77 91)">
        <g transform="scale(.69)">
          <use href="#pdf-approval" width="176" height="224" />
          <g className="pdf-sign-ink">
            <use href="#pdf-autograph" />
          </g>
        </g>
      </g>
      <g transform="translate(185 100) rotate(8)">
        <g className="pdf-sign-seal">
          <path d="m-13 15-5 32 10-5 6 7 6-31m-1 1 4 27 7-7 9 4-6-32" fill="url(#pdf-blue-glass)" />
          <circle r="32" cy="1.7" fill="var(--pdf-glass-rim)" />
          <circle
            r="32"
            fill="url(#pdf-seal-face)"
            stroke="var(--pdf-glass-rim)"
            strokeWidth=".9"
          />
          <circle r="31" fill="url(#pdf-surface-grain)" opacity=".12" />
          <circle r="27.4" fill="none" stroke="#f2f8ff" strokeWidth="1.2" />
          <circle r="25.3" fill="none" stroke="#688aaf" strokeWidth=".8" />
          <g fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path
              d="m0-15 13 5v9q-1 9-13 17Q-12 8-13-1v-9Z"
              stroke="#eff8ff"
              strokeWidth="2.2"
              transform="translate(.5 1.1)"
            />
            <path
              d="m0-15 13 5v9q-1 9-13 17Q-12 8-13-1v-9Z"
              stroke="var(--pdf-print)"
              strokeWidth="1.7"
            />
            <path d="m-6 0 4.2 4.2 8.5-9" stroke="var(--pdf-pen)" strokeWidth="2.6" />
          </g>
        </g>
      </g>
    </svg>
  );
}
