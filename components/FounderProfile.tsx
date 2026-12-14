import Image from "next/image";
import {
  ClipboardCheck,
  Network,
  Scale,
  Search,
  ShieldCheck,
  Siren,
  X,
  type LucideIcon,
} from "lucide-react";
import { PlayInView } from "@/components/PlayInView";
import { site } from "@/lib/site";

const EXPERTISE: [LucideIcon, string][] = [
  [ShieldCheck, "Financial risk management"],
  [ClipboardCheck, "Regulatory compliance"],
  [Siren, "Financial crime prevention"],
  [Scale, "Corporate governance"],
  [Search, "Internal audit"],
  [Network, "Business transformation"],
];

const BANKS = ["HDFC Bank", "Bank of America", "Standard Chartered"];
const MARKETS = ["India", "APAC", "EMEA", "Middle East"];

const ROW =
  "grid gap-3 border-t border-[#172B23]/12 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6";
const TERM = "text-[0.8125rem] text-[#586C62]";

export function FounderProfile() {
  const { founder } = site.leadership;

  return (
    <section
      aria-labelledby="founder-heading"
      className="px-4 py-14 sm:px-8 sm:py-20 xl:px-12"
    >
      <div className="mx-auto grid max-w-[90rem] gap-y-8 lg:grid-cols-12 lg:gap-x-16">
        <h2
          data-reveal
          id="founder-heading"
          className="text-2xl font-semibold leading-tight sm:text-[1.75rem] lg:col-span-8 lg:col-start-5 lg:row-start-1"
        >
          Meet the founder
        </h2>

        {/* Fixed shape, so nothing beside it can stretch the portrait. */}
        <figure data-reveal className="w-full max-w-md self-start lg:sticky lg:top-36 lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
          <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-[#0E3B2C]">
            {/* Shot on pure black: mix-blend-lighten swaps it for the green. */}
            <div className="absolute inset-x-0 top-[5%] bottom-0">
              <Image
                src={founder.imagePath}
                alt={founder.name}
                fill
                sizes="(min-width: 1024px) 900px, 700px"
                loading="eager"
                className="object-cover object-bottom mix-blend-lighten"
              />
            </div>
          </div>
          <figcaption className="mt-4">
            <p className="text-base font-semibold">{founder.name}</p>
            <p className="mt-0.5 text-sm text-[#8C6D2B]">{founder.role}</p>
          </figcaption>
        </figure>

        <div className="lg:col-span-8 lg:col-start-5">
          <blockquote data-reveal className="max-w-2xl border-l-2 border-[#C6A15B] pl-5 text-lg leading-relaxed sm:text-xl">
            &ldquo;My vision is to empower individuals, entrepreneurs, and
            businesses to make informed financial decisions, mitigate risks,
            and achieve sustainable growth.&rdquo;
          </blockquote>
          <button
            type="button"
            popoverTarget="founder-message"
            className="btn btn-outline-light mt-6"
          >
            Read the full message
          </button>

          <PlayInView className="mt-10">
            <article>
              <dl className="border-b border-[#172B23]/12">
                <div data-reveal className={ROW}>
                  <dt className={TERM}>Expertise</dt>
                  <dd>
                    <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                      {EXPERTISE.map(([Icon, label], i) => (
                        <li
                          key={label}
                          className="group/item flex items-center gap-3 text-sm font-medium"
                        >
                          <Icon
                            aria-hidden
                            strokeWidth={1.25}
                            style={{ "--i": i } as React.CSSProperties}
                            className="draw size-6 shrink-0 text-[#8C6D2B] transition-colors duration-200 group-hover/item:text-[#0E3B2C]"
                          />
                          {label}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div data-reveal className={ROW}>
                  <dt className={TERM}>Banking career</dt>
                  <dd>
                    <ul className="grid divide-y divide-[#172B23]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                      {BANKS.map((bank) => (
                        <li
                          key={bank}
                          className="py-2 text-base font-semibold first:pt-0 last:pb-0 sm:px-5 sm:py-0 sm:first:pl-0"
                        >
                          {bank}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div data-reveal className={ROW}>
                  <dt className={TERM}>Markets worked across</dt>
                  <dd className="text-sm font-medium">
                    {MARKETS.join("  ·  ")}
                  </dd>
                </div>
                <div data-reveal className={ROW}>
                  <dt className={TERM}>Qualifications</dt>
                  <dd className="text-sm font-medium leading-relaxed">
                    {founder.credentials.join("  ·  ")}
                  </dd>
                </div>
              </dl>
            </article>
          </PlayInView>
        </div>
      </div>

      {/* Native popover: opens over the page, closes on Esc or outside click. */}
      <div
        id="founder-message"
        popover="auto"
        role="dialog"
        aria-labelledby="founder-message-title"
        className="animate-fade-in m-auto max-h-[85svh] w-[min(40rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-xl border border-[#172B23]/10 bg-white p-6 text-[#172B23] shadow-2xl backdrop:bg-[#0A2A1F]/70 sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="founder-message-title" className="text-xl font-semibold">
              A message from the founder
            </h2>
            <p className="mt-1 text-sm text-[#8C6D2B]">{founder.name}</p>
          </div>
          <button
            type="button"
            popoverTarget="founder-message"
            popoverTargetAction="hide"
            aria-label="Close"
            className="btn btn-outline-light btn-sm"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>
        <div className="mt-6 space-y-4 text-[0.9375rem] leading-7 text-[#31463D]">
          {founder.bioParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
