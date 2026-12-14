const GOLD = "#E0BC6C";

// Each drawing shares a 120 x 80 box; cream is the object, gold is the point.
const PILLARS = [
  {
    title: "Risk management",
    detail: "What could go wrong is weighed before you commit.",
    art: (
      <>
        <path pathLength="1" d="M16 66 A44 44 0 0 1 104 66" />
        <path pathLength="1" d="M8 66 H112" />
        <path pathLength="1" d="M60 22 V30 M91 35 L85 41" />
        <path pathLength="1" d="M16 66 A44 44 0 0 1 38 28" stroke={GOLD} strokeWidth="4" />
        <path pathLength="1" d="M60 66 L40 44" stroke={GOLD} />
        <circle cx="60" cy="66" r="4" fill="#0E3B2C" />
      </>
    ),
  },
  {
    title: "Regulatory compliance",
    detail: "Documents and rules are checked, not assumed.",
    art: (
      <>
        <path pathLength="1" d="M32 6 H74 L88 20 V74 H32 Z" />
        <path pathLength="1" d="M74 6 V20 H88" />
        <path pathLength="1" d="M58 33 H78 M58 47 H78 M58 61 H70" />
        <path pathLength="1" d="M41 33 l4 4 l7 -8 M41 47 l4 4 l7 -8 M41 61 l4 4 l7 -8" stroke={GOLD} />
      </>
    ),
  },
  {
    title: "Practical strategy",
    detail: "You leave with a plan you can actually act on.",
    art: (
      <>
        <circle pathLength="1" cx="18" cy="66" r="6" />
        <path d="M24 66 C54 66 36 40 62 40 S84 66 96 56" strokeDasharray="4 6" />
        <path pathLength="1" d="M96 56 V10" />
        <path pathLength="1" d="M96 10 H116 L109 18 L116 26 H96" stroke={GOLD} />
      </>
    ),
  },
];

const MARKETS = ["India", "APAC", "EMEA", "Middle East"];

export function Approach() {
  return (
    <section
      aria-labelledby="approach-heading"
      className="border-y border-[#C6A15B]/25 bg-[#0E3B2C] text-[#FAF6EE]"
    >
      {/* Full bleed, like the services strip: heading and checks share one row. */}
      <div className="grid lg:grid-cols-[1.15fr_1fr_1fr_1fr]">
        <div data-reveal className="self-center px-5 py-10 sm:px-8 lg:py-14 xl:px-12">
          <h2
            id="approach-heading"
            className="max-w-sm text-2xl font-semibold leading-tight sm:text-[1.75rem]"
          >
            Advice with a banker&apos;s discipline
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#B5CEC2]">
            Every loan, wealth and asset mandate gets the same three checks.
          </p>
        </div>

        <ul className="contents">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.title}
              data-reveal
              className="flex items-center gap-6 border-t border-[#FAF6EE]/15 px-5 py-8 sm:px-8 lg:flex-col lg:items-start lg:gap-0 lg:border-l lg:border-t-0 lg:py-14 xl:px-12"
            >
              <svg
                aria-hidden
                viewBox="0 0 120 80"
                className="h-16 w-24 shrink-0 sm:h-20 sm:w-[7.5rem] lg:h-28 lg:w-[10.5rem]"
                fill="none"
                stroke="#FAF6EE"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {pillar.art}
              </svg>
              <div className="lg:mt-8">
                <h3 className="text-base font-semibold">{pillar.title}</h3>
                <p className="mt-1.5 max-w-[18rem] text-sm leading-relaxed text-[#B5CEC2]">
                  {pillar.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dl data-reveal className="flex flex-col gap-5 border-t border-[#FAF6EE]/15 px-5 py-6 text-sm sm:px-8 lg:flex-row lg:justify-between xl:px-12">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
          <dt className="text-xs text-[#A9C4B8]">Markets worked across</dt>
          <dd>{MARKETS.join("  ·  ")}</dd>
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
          <dt className="text-xs text-[#A9C4B8]">Founder&apos;s qualifications</dt>
          <dd>MBA (Finance) · CAME · NCFM · FRM Level I · KYC &amp; AML</dd>
        </div>
      </dl>
    </section>
  );
}
