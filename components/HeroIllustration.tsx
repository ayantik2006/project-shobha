/*
  Four things clients come to us to finance, on rising plinths. Line art is drawn
  in place on load, then each stage is highlighted in turn. Styles: globals.css.
*/

const PLINTH_WIDTH = 108;
const BASELINE = 420;

// Drawings share an 84 x 84 box. pathLength="1" lets CSS draw any shape.
const STAGES = [
  {
    label: "Education",
    product: "Study loans",
    height: 120,
    paths: [
      "M6 30 L42 14 L78 30 L42 46 Z",
      "M22 37 V55 C32 64 52 64 62 55 V37",
      "M78 30 V54",
      "M16 70 H68 V84 H16 Z",
      "M25 70 V84",
    ],
  },
  {
    label: "Home",
    product: "Home loans",
    height: 165,
    paths: [
      "M6 44 L42 12 L78 44",
      "M16 35 V84 H68 V35",
      "M34 84 V60 H50 V84",
      "M57 25 V14 H66 V33",
      "M22 48 H32 V58 H22 Z",
      "M52 48 H62 V58 H52 Z",
    ],
  },
  {
    label: "Business",
    product: "MSME loans",
    height: 210,
    paths: [
      "M6 40 L15 18 H69 L78 40",
      "M6 40 Q15 53 24 40 Q33 53 42 40 Q51 53 60 40 Q69 53 78 40 Z",
      "M11 46 V84",
      "M73 46 V84",
      "M21 84 V60 H40 V84",
      "M48 60 H64 V73 H48 Z",
    ],
  },
  {
    label: "Wealth",
    product: "Investments",
    height: 255,
    paths: [
      "M34 6 C47 6 55 13 55 22 C67 24 68 46 52 50 C44 57 24 57 16 50 C0 46 1 24 13 22 C13 13 21 6 34 6 Z",
      "M34 84 V32",
      "M34 52 L23 41",
      "M34 45 L45 34",
      "M55 66 C55 61 79 61 79 66 C79 71 55 71 55 66 Z",
      "M55 66 V81 C55 86 79 86 79 81 V66",
      "M55 74 C55 79 79 79 79 74",
    ],
  },
];

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[520px]">
      <svg
        role="img"
        aria-label="Rising steps: education with study loans, a home with home loans, a business with MSME loans, and wealth with investments"
        viewBox="0 20 480 401"
        className="hero-art block h-auto w-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Growth line, echoing the arrow in the logo */}
        <g stroke="#E0BC6C" strokeWidth="2">
          <path className="art-trend" pathLength="1" d="M24 190 L450 36" />
          <path className="art-trend-head" d="M433 33 L450 36 L439 49" />
        </g>

        {STAGES.map((stage, i) => {
          const x = i * (PLINTH_WIDTH + 16);
          const top = BASELINE - stage.height;
          const centre = x + PLINTH_WIDTH / 2;
          const delay = { "--stage": i } as React.CSSProperties;

          return (
            <g key={stage.label} style={delay}>
              <rect
                x={x}
                y={top}
                width={PLINTH_WIDTH}
                height={stage.height}
                fill="#123D2E"
              />
              <rect
                className="art-highlight"
                x={x}
                y={top}
                width={PLINTH_WIDTH}
                height={stage.height}
                fill="#E0BC6C"
                fillOpacity="0.14"
              />
              <path
                d={`M${x} ${top} h${PLINTH_WIDTH}`}
                stroke="#E0BC6C"
                strokeWidth="2"
                strokeLinecap="butt"
              />

              <g
                transform={`translate(${centre - 42} ${top - 96})`}
                stroke="#FAF6EE"
                strokeWidth="1.75"
              >
                {stage.paths.map((d) => (
                  <path key={d} className="art-line" pathLength="1" d={d} />
                ))}
              </g>
            </g>
          );
        })}

        <path d={`M0 ${BASELINE} H480`} stroke="#E0BC6C" strokeOpacity="0.5" />
      </svg>
      {/* HTML, not SVG text, so the sizes match the services strip at any width.
          Column gap is the 16-unit plinth gap as a share of the 480 viewBox. */}
      <ul
        aria-hidden
        className="absolute inset-x-0 bottom-[4%] grid grid-cols-4 gap-x-[3.333%] text-center"
      >
        {STAGES.map((stage) => (
          <li key={stage.label}>
            <span className="block text-[0.9375rem] font-semibold leading-tight text-[#FAF6EE] max-[359px]:text-xs">
              {stage.label}
            </span>
            <span className="mt-1 block text-xs leading-normal text-[#A9C4B8] max-[359px]:text-[0.625rem]">
              {stage.product}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
