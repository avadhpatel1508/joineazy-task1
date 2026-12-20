// Campus print, drawn with reusable architectural details.
export function Campus() {
  return (
    <svg
      className="campus"
      preserveAspectRatio="xMidYMin slice"
      viewBox="0 0 720 540"
      aria-hidden="true"
    >
      <defs>
        <g id="arch">
          <path fill="#123f38" d="M0 74V18a16 16 0 0 1 32 0v56Z" />
          <path stroke="#f7c58f" strokeWidth="2" d="M16 2v72M0 20h32M0 45h32" />
        </g>
        <g id="tree">
          <path d="M0 0Q-48-6-24-100Q-6-190 12-150Q54-8 0 0" />
          <path
            d="M0 13v-139M0-30l16-36M0-53l-13-34"
            stroke="#f7d997"
            fill="none"
            strokeWidth="2"
          />
        </g>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 0V6" stroke="#113f3b" strokeWidth="2" />
        </pattern>
      </defs>
      <circle cx="516" cy="200" r="147" fill="#fa834f" />
      <path
        fill="#ffefc4"
        d="M458 118h192q-8-10-44-11q-25-44-66-8q-21-9-33 8Z M44 199h223l-41-12q-29-58-80-13q-22-16-46 12Z"
      />
      <path
        stroke="#174940"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        d="M138 102q16 0 25 13q9-21 26-25M202 64q10-2 17 6q3-12 15-15M220 121q9-1 15 7q6-13 16-14"
      />
      <path fill="#ccba77" d="M0 297Q118 199 294 298T720 246V540H0" />
      <path fill="#78996c" d="M0 253Q146 236 341 336T720 222V540H0" />
      <g fill="#376c54">
        {[25, 63, 100, 140, 570, 605, 638, 692].map((x, i) => (
          <use
            key={x}
            href="#tree"
            transform={`translate(${x} 388) scale(${1 + (i % 3) * 0.18})`}
          />
        ))}
      </g>
      <path fill="#123f38" d="M64 343l69-76h425l87 76Z" />
      <path fill="#f6b878" d="M80 343h550v144H80Z" />
      <path fill="#cc6641" d="M80 343h550v12H80ZM80 441h550v46H80Z" />
      {[104, 153, 202, 473, 522, 571].map((x) => (
        <use key={x} href="#arch" x={x} y="365" />
      ))}
      <path fill="#f6c68c" d="M290 312V163h119v149Z" />
      <path fill="#cc6641" d="M380 163h29v149h-29Z" />
      <path fill="#153f39" d="M276 164l39-49 31-81 30 81 47 49Z" />
      <path fill="#39745c" d="M276 164l39-49 31-81 4 81 28 49Z" />
      <path
        stroke="#16443b"
        strokeWidth="4"
        d="M346 52V4m-63 166h133m-132 67h129"
      />
      <path fill="#d64b28" d="M348 4l56 11-56 11Z" />
      <circle
        cx="338"
        cy="202"
        r="26"
        fill="#ffefcc"
        stroke="#17433d"
        strokeWidth="5"
      />
      <path d="M338 183v19l14 8" stroke="#17433d" strokeWidth="4" fill="none" />
      <path fill="#ffdfa4" d="M234 331h232v159H234Z" />
      <path fill="#153f39" d="M211 333l139-87 140 87Z" />
      <path fill="#ffe4ae" d="M226 333l124-74 124 74Z" />
      <path fill="#c96943" d="M257 325l93-55 93 55Z" />
      <circle cx="350" cy="303" r="13" fill="#143f39" />
      <path fill="#a55233" d="M233 346h234v133H233Z" />
      <path fill="url(#hatch)" d="M233 346h234v133H233Z" />
      <path fill="#143f39" d="M321 479v-78a29 29 0 0 1 58 0v78Z" />
      {[239, 282, 398, 441].map((x) => (
        <g key={x} fill="#ffdfa4">
          <path d={`M${x} 357h19v119h-19Z`} />
          <path d={`M${x - 5} 349h29v13h-29Zm0 117h29v13h-29Z`} />
        </g>
      ))}
      <path stroke="#ffdfa4" strokeWidth="12" d="M218 340h264M211 483h278" />
      <path
        fill="#17473d"
        d="M0 444q55-72 117-11 73-1 111 60h246q41-62 107-40 53-84 139-34v121H0Z"
      />
      <path fill="#f7cf93" d="M225 489h250l84 51H141Z" />
      <path
        stroke="#b56442"
        strokeWidth="5"
        d="M216 495h268m-287 12h306m-331 16h356"
      />
      <g fill="#123f38">
        <use href="#tree" transform="translate(59 492) scale(1.6)" />
        <use href="#tree" transform="translate(654 498) scale(1.9)" />
        <use href="#tree" transform="translate(586 495) scale(1.1)" />
      </g>
    </svg>
  );
}
