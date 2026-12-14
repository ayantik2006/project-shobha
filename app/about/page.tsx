import type { Metadata } from "next";
import {
  Handshake,
  Landmark,
  Lock,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { Board } from "@/components/Board";
import { ClosingCta } from "@/components/ClosingCta";
import { FounderProfile } from "@/components/FounderProfile";
import { PlayInView } from "@/components/PlayInView";

export const metadata: Metadata = {
  title:
    "About Us & Leadership | SHOBHA-FINADVISORS & CONSULTANTS PRIVATE LIMITED",
  description:
    "Meet Founder & Director Mr. Subrata Malakar (19+ years across HDFC Bank, Bank of America & Standard Chartered) and the Board of Directors of SHOBHA-FINADVISORS & CONSULTANTS PRIVATE LIMITED.",
};

// Shown as named facts rather than oversized counters.
const FACTS = [
  ["Experience", "19+ years in banking and financial services"],
  ["Founder's banks", "HDFC Bank, Bank of America, Standard Chartered"],
  ["Practice", "Loans, wealth, assets, consulting and trainings"],
];

const STEPS: [LucideIcon, string, string][] = [
  [Lock, "Assess", "We review your goals, cash flow, risk or credit need in confidence."],
  [Waypoints, "Structure", "Risk and compliance checks shape the approach."],
  [Landmark, "Match", "The right bank, NBFC, fund, insurer or programme, clearly documented."],
  [Handshake, "Deliver", "Hands-on support through sanction, investment or training."],
];

const SHELL = "px-4 py-14 sm:px-8 sm:py-20 xl:px-12";
const WRAP = "mx-auto max-w-[100rem]";
const H2 = "text-2xl font-semibold leading-tight sm:text-[1.75rem]";
const TILE = "rounded-xl border border-[#172B23]/10 bg-white p-5 sm:p-7";

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function AboutPage() {
  return (
    <div className="bg-[#F8F6F0] text-[#172B23]">
      <section className={`${SHELL} bg-[#0A2A1F] text-[#FAF6EE]`}>
        <div className={`${WRAP} animate-fade-in grid gap-10 lg:grid-cols-12 lg:items-end`}>
          <div className="lg:col-span-6">
            <h1 className="text-[2.025rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.475rem] lg:text-[clamp(2.025rem,min(3.06vw,5.4vh),2.7rem)]">
              Advice grounded in integrity and{" "}
              <span className="text-[#E0BC6C]">banking discipline.</span>
            </h1>
            <p className="mt-6 max-w-[29rem] text-[0.84375rem] leading-relaxed text-[#C5D8CF] sm:text-[0.9rem]">
              We help individuals, entrepreneurs and businesses decide with
              clarity, manage risk and grow sustainably.
            </p>
          </div>
          <dl className="border-t border-[#FAF6EE]/15 lg:col-span-5 lg:col-start-8">
            {FACTS.map(([term, fact]) => (
              <div
                key={term}
                className="grid gap-1 border-b border-[#FAF6EE]/15 py-3.5 text-[0.8125rem] leading-relaxed sm:grid-cols-[9rem_1fr] sm:gap-4"
              >
                <dt className="text-[#A9C4B8]">{term}</dt>
                <dd className="font-medium">{fact}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FounderProfile />

      <Board />

      <section aria-labelledby="process-heading" className={`${SHELL} bg-[#EDE8DC]`}>
        <div className={WRAP}>
          <h2 data-reveal id="process-heading" className={H2}>
            How we work with you
          </h2>
          <p data-reveal className="mt-3 max-w-md text-sm leading-relaxed text-[#586C62]">
            Four steps, from first conversation to delivery.
          </p>
          <PlayInView className="mt-8">
            <article>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map(([Icon, title, detail], i) => (
                  <li
                    key={title}
                    data-reveal
                    className={`${TILE} group/item transition-colors duration-200 hover:border-[#A57C28]/55`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        style={order(i)}
                        className="step-number flex size-8 items-center justify-center rounded-full border border-[#A57C28] text-xs font-semibold text-[#8C6D2B]"
                      >
                        {i + 1}
                      </span>
                      <Icon
                        aria-hidden
                        strokeWidth={1.25}
                        style={order(i)}
                        className="draw size-10 text-[#0E3B2C] transition-colors duration-200 group-hover/item:text-[#8C6D2B]"
                      />
                    </div>
                    <h3 className="mt-10 text-base font-semibold">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#586C62]">
                      {detail}
                    </p>
                  </li>
                ))}
              </ol>
            </article>
          </PlayInView>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
