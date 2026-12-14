import Link from "next/link";
import {
  ArrowLeftRight,
  Briefcase,
  Building2,
  Car,
  Cog,
  GraduationCap,
  House,
  Sprout,
  Store,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PlayInView } from "@/components/PlayInView";

/* Interactions are CSS only (see "Service grid" in globals.css): no movement,
   and every label stays visible without hovering. */

const BUSINESS: [LucideIcon, string, string][] = [
  [Store, "Business & MSME", "Growth and working capital"],
  [Cog, "Machinery & equipment", "Finance to expand capacity"],
  [Sprout, "Agriculture", "Credit matched to your venture"],
];

const RETAIL: [LucideIcon, string][] = [
  [House, "Home loan"],
  [Building2, "Loan against property"],
  [GraduationCap, "Education loan"],
  [UserRound, "Personal loan"],
  [Car, "Used car loan"],
  [ArrowLeftRight, "Balance transfer"],
];

const WEALTH = ["Plan", "Invest", "Tax", "Retire", "Estate"];

const ASSETS = [
  "Equities",
  "Commodities",
  "Fixed income",
  "Mutual funds",
  "Insurance",
  "Alternatives",
];

const EDUCATION = [
  ["Higher education", "Courses and institutions that fit you"],
  ["Career and study finances", "Plan the path and how to fund it"],
  ["Personal mentoring", "One-to-one, for aspiring professionals"],
];

const AUDIENCES: [LucideIcon, string, string][] = [
  [GraduationCap, "Students", "Financial literacy and career-readiness sessions."],
  [Briefcase, "Professionals", "Upskilling modules built around your role."],
  [Users, "Corporate teams", "Risk, compliance and AML awareness."],
];

// Six equal arcs: the ring shows breadth, not a recommended allocation.
const RADIUS = 52;
const ARC = (2 * Math.PI * RADIUS) / ASSETS.length;

function Tile({
  title,
  detail,
  className,
  dark = false,
  children,
}: {
  title: string;
  detail: string;
  className: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article
      data-reveal
      className={`flex flex-col rounded-xl border p-5 transition-[border-color,box-shadow] duration-200 sm:p-7 ${dark ? "border-[#0E3B2C] bg-[#0E3B2C] text-[#FAF6EE] hover:shadow-lg hover:shadow-[#0E3B2C]/25" : "border-[#172B23]/10 bg-white hover:border-[#A57C28]/55 hover:shadow-lg hover:shadow-[#172B23]/5"} ${className}`}
    >
      <h3 className="text-base font-semibold">{title}</h3>
      <p
        className={`mt-1.5 max-w-md text-sm leading-relaxed ${dark ? "text-[#B5CEC2]" : "text-[#586C62]"}`}
      >
        {detail}
      </p>
      <div className="mt-6 flex-1">{children}</div>
      <Link
        href="/contact"
        className={`mt-6 self-start text-[0.8125rem] font-semibold underline decoration-1 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A57C28] ${dark ? "text-[#E0BC6C] decoration-[#E0BC6C]/35 hover:decoration-[#E0BC6C]" : "text-[#8C6D2B] decoration-[#8C6D2B]/35 hover:decoration-[#8C6D2B]"}`}
      >
        Inquire about {title.toLowerCase()}
      </Link>
    </article>
  );
}

export function ServiceGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-28 bg-[#F8F6F0] px-4 py-14 text-[#172B23] sm:px-8 sm:py-20 xl:px-12"
    >
      <div className="mx-auto max-w-[100rem]">
        <h2
          data-reveal
          id="services-heading"
          className="text-2xl font-semibold leading-tight sm:text-[1.75rem]"
        >
          What we can help you with
        </h2>
        <p data-reveal className="mt-3 max-w-md text-sm leading-relaxed text-[#586C62]">
          For individuals, students, entrepreneurs and companies.
        </p>

        <PlayInView className="mt-8 grid gap-4 lg:grid-cols-12">
          <Tile
            dark
            className="lg:col-span-7"
            title="Business loans"
            detail="Structured credit for enterprises, traders and agricultural ventures."
          >
            <ul className="grid h-full gap-2 sm:grid-cols-3">
              {BUSINESS.map(([Icon, name, note], i) => (
                <li
                  key={name}
                  className="group/item flex items-center gap-4 rounded-lg border border-[#FAF6EE]/12 bg-[#FAF6EE]/[0.03] p-4 transition-colors duration-200 hover:border-[#E0BC6C]/70 hover:bg-[#FAF6EE]/[0.08] sm:min-h-40 sm:flex-col sm:items-start sm:justify-between"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.25}
                    style={{ "--i": i } as React.CSSProperties}
                    className={`draw size-9 shrink-0 transition-[color,rotate] duration-700 group-hover/item:text-[#E0BC6C] ${Icon === Cog ? "motion-safe:group-hover/item:rotate-90" : ""}`}
                  />
                  <span>
                    <span className="block text-[0.8125rem] font-semibold">
                      {name}
                    </span>
                    <span className="mt-1 block text-xs leading-normal text-[#A9C4B8]">
                      {note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Tile>

          <Tile
            className="lg:col-span-5"
            title="Personal loans"
            detail="Clear documentation and smooth coordination with banks."
          >
            <ul className="grid h-full grid-cols-2 gap-2 sm:grid-cols-3">
              {RETAIL.map(([Icon, name], i) => (
                <li
                  key={name}
                  className="group/item flex flex-col items-center justify-center gap-2 rounded-lg bg-[#F8F6F0] px-2 py-4 text-center transition-colors duration-200 hover:bg-[#0E3B2C] hover:text-[#FAF6EE]"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.25}
                    style={{ "--i": i } as React.CSSProperties}
                    className="draw size-6 text-[#8C6D2B] transition-colors duration-200 group-hover/item:text-[#E0BC6C]"
                  />
                  <span className="text-xs font-medium leading-snug">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </Tile>

          <Tile
            className="lg:col-span-5"
            title="Wealth management"
            detail="Planning built around your milestones, cash flow and family."
          >
            <ol className="wealth-steps grid h-full grid-cols-5 items-center py-4">
              {WEALTH.map((step, i) => (
                <li
                  key={step}
                  style={{ "--i": i } as React.CSSProperties}
                  className="flex flex-col items-center gap-3 text-xs font-medium"
                >
                  <span className="step-track relative flex w-full justify-center">
                    <span className="step-dot relative z-10 size-3.5 rounded-full border-2 border-[#A57C28] bg-white" />
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Tile>

          <Tile
            className="lg:col-span-7"
            title="Asset management"
            detail="Diversified allocation that balances growth, stability and protection."
          >
            <div className="asset-mix flex h-full flex-col items-center gap-6 sm:flex-row sm:gap-10">
              <svg
                aria-hidden
                viewBox="0 0 128 128"
                className="size-36 shrink-0 -rotate-90"
                fill="none"
              >
                {ASSETS.map((asset, i) => (
                  <circle
                    key={asset}
                    className="segment"
                    style={{ "--i": i } as React.CSSProperties}
                    cx="64"
                    cy="64"
                    r={RADIUS}
                    strokeWidth="14"
                    strokeDasharray={`${ARC - 2.5} ${2 * Math.PI * RADIUS}`}
                    strokeDashoffset={-i * ARC}
                  />
                ))}
              </svg>
              <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-1">
                {ASSETS.map((asset) => (
                  <li
                    key={asset}
                    className="border-b border-[#172B23]/10 py-2.5 text-[0.8125rem] font-medium transition-colors duration-200 hover:border-[#A57C28] hover:text-[#8C6D2B]"
                  >
                    {asset}
                  </li>
                ))}
              </ul>
            </div>
          </Tile>

          <Tile
            className="lg:col-span-6"
            title="Education and career consulting"
            detail="Structured guidance for academic choices and long-term careers."
          >
            <ol>
              {EDUCATION.map(([name, note], i) => (
                <li
                  key={name}
                  style={{ "--i": i } as React.CSSProperties}
                  className="group/item relative flex gap-4 pb-5 last:pb-0"
                >
                  {i < EDUCATION.length - 1 && (
                    <span
                      aria-hidden
                      className="rail absolute top-7 bottom-0 left-[0.8125rem] w-px bg-[#A57C28]/35"
                    />
                  )}
                  <span className="step-number flex size-7 shrink-0 items-center justify-center rounded-full border border-[#A57C28] text-xs font-semibold text-[#8C6D2B] transition-colors duration-200 group-hover/item:bg-[#0E3B2C] group-hover/item:text-[#FAF6EE]">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-[0.8125rem] font-semibold">
                      {name}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#586C62]">
                      {note}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Tile>

          <Tile
            className="lg:col-span-6"
            title="Trainings"
            detail="Practical workshops drawn from nearly two decades in banking."
          >
            {/* Native radios: keyboard accessible without any script. */}
            <fieldset className="audience">
              <legend className="sr-only">Who is the training for?</legend>
              <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F1EDE3] p-1">
                {AUDIENCES.map(([, name], i) => (
                  <label
                    key={name}
                    className="flex min-h-9 cursor-pointer items-center justify-center rounded-md px-2 text-center text-xs font-medium text-[#586C62] transition-colors duration-200 hover:text-[#172B23] has-checked:bg-white has-checked:text-[#172B23] has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-[#A57C28]"
                  >
                    <input
                      type="radio"
                      name="audience"
                      defaultChecked={i === 0}
                      className="sr-only"
                    />
                    {name}
                  </label>
                ))}
              </div>
              {/* Own wrapper so nth-of-type counts only the panels. */}
              <div>
                {AUDIENCES.map(([Icon, name, text]) => (
                  <div key={name} className="audience-panel mt-6">
                    <Icon
                      aria-hidden
                      strokeWidth={1}
                      className="draw size-14 text-[#8C6D2B]"
                    />
                    <p className="mt-3 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </fieldset>
          </Tile>
        </PlayInView>
      </div>
    </section>
  );
}
