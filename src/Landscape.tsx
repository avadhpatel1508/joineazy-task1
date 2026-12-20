// Layered alpine silhouettes. Deterministic spacing keeps the scene still on rerender.
export function Landscape() {
  return (
    <svg
      aria-hidden="true"
      className="scene"
      viewBox="0 0 720 200"
      preserveAspectRatio="xMaxYMax slice"
    >
      <defs>
        <path
          id="pine"
          d="M0 0L-5 16 -2 15 -9 28 -5 27 -12 40 -7 38 -16 54 -2 51 -2 60 2 60 2 51 16 54 8 38 12 40 5 27 9 28 3 15 5 16Z"
        />
        <path
          id="cloud"
          fill="white"
          d="M0 0q3-8 18-7a19 19 0 0 1 34-5q14-3 19 6q17 0 22 6Z"
        />
      </defs>
      <circle cx="522" cy="71" r="41" fill="#ffce77" />
      <g opacity=".88">
        <use href="#cloud" x="213" y="77" />
        <use href="#cloud" transform="translate(555 49) scale(.78)" />
        <use href="#cloud" transform="translate(423 84) scale(.55)" />
      </g>
      <path
        fill="#b1d4ff"
        d="M0 194L170 129 218 133 309 86 335 93 365 78 475 129 558 83 590 91 664 56 725 93V210H0"
      />
      <path
        fill="#82b5f6"
        d="M94 200L260 129 300 140 408 60 436 86 447 85 535 153 628 90 666 104 720 74V200"
      />
      <path
        fill="#f6fbff"
        d="M352 102L408 60 436 86 447 85 477 109 440 95 446 105 415 84 403 98 399 85Z"
      />
      <path
        fill="#5898e8"
        d="M408 60L436 86 447 85 545 159 427 134 395 120 419 98Z"
        opacity=".6"
      />
      <path
        fill="#639fe9"
        d="M50 200Q214 119 311 146T510 162Q627 113 720 115V200"
      />
      <path fill="#397ace" d="M203 200Q338 133 460 161T720 133V200" />
      {[0, 1, 2].map((i) => (
        <g key={i} fill={["#326cc0", "#2054a0", "#133e80"][i]}>
          {Array.from({ length: 65 }, (_, j) => {
            const x = 303 + j * 7 + i * 42,
              y = 216 - (x - 350) * 0.22 + i * 22 + 9 * Math.sin(x / 46 + i);
            const scale =
              (0.15 + i * 0.1 + ((j * 31) % 13) / 48) * (x > 640 ? 1.9 : 1);
            return (
              <use
                key={j}
                href="#pine"
                transform={`translate(${x} ${y - scale * 54}) scale(${scale})`}
              />
            );
          })}
          <path d={`M300 230L720 ${140 + i * 23}V250H300`} />
        </g>
      ))}
      <g fill="#123974">
        <use href="#pine" transform="translate(692 39) scale(2.8)" />
        <use href="#pine" transform="translate(647 85) scale(2)" />
        <use href="#pine" transform="translate(597 116) scale(1.6)" />
      </g>
      <path
        d="M324 42q7-1 11 5q2-8 10-9M360 29q5 0 8 4q2-5 7-6M364 56q4 0 7 4q2-5 7-6"
        fill="none"
        stroke="#28548b"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
