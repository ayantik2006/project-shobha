import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ChartPie,
  GraduationCap,
  Landmark,
  TrendingUp,
} from "lucide-react";
import { HeroIllustration } from "@/components/HeroIllustration";

const SERVICES = [
  { title: "Loans", icon: Landmark, detail: "Business, home, education & personal" },
  { title: "Wealth Management", icon: TrendingUp, detail: "Tax, retirement & estate planning" },
  { title: "Asset Management", icon: ChartPie, detail: "Mutual funds, insurance & more" },
  { title: "Career Consulting", icon: GraduationCap, detail: "Higher education & career pathways" },
  { title: "Trainings", icon: Briefcase, detail: "Students, professionals & teams" },
] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col bg-[#0A2A1F] text-[#FAF6EE] lg:min-h-[clamp(600px,calc(100svh-113px),800px)]"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-10 px-5 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-10">
        <div className="animate-fade-in self-center lg:col-span-7 lg:pb-10">
          <h1
            id="hero-heading"
            className="text-[2.025rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.475rem] lg:text-[clamp(2.025rem,min(3.06vw,5.4vh),2.7rem)]"
          >
            Loans, wealth and business advice, backed by{" "}
            <span className="text-[#E0BC6C]">19+&nbsp;years in banking.</span>
          </h1>
          <p className="mt-6 max-w-[29rem] text-[0.84375rem] leading-relaxed text-[#C5D8CF] sm:text-[0.9rem]">
            Practical, confidential guidance for individuals, entrepreneurs and
            businesses, from your first home loan to a long-term wealth plan.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn btn-gold"
            >
              Book a consultation
            </Link>
            <a
              href="#services"
              className="btn btn-outline-dark"
            >
              Explore services
            </a>
          </div>
        </div>

        <div className="flex items-end justify-center self-end lg:col-span-5 lg:justify-end">
          <HeroIllustration />
        </div>
      </div>

      <nav
        aria-label="Our services"
        className="animate-fade-in-delay bg-[#FAF6EE] text-[#172B23]"
      >
        <ul className="grid w-full divide-y divide-[#172B23]/10 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {SERVICES.map(({ title, detail, icon: Icon }) => (
            <li key={title} data-reveal>
              <a
                href="#services"
                className="group relative flex h-full items-center gap-4 px-5 py-4 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#8C6D2B] sm:px-6 lg:flex-col lg:items-stretch lg:gap-3 lg:py-5 xl:px-9"
              >
                <span className="absolute inset-x-0 top-0 hidden h-[3px] bg-[#C6A15B] opacity-0 transition-opacity group-hover:opacity-100 lg:block" />
                <span className="flex shrink-0 items-center justify-between">
                  <Icon
                    aria-hidden
                    className="size-5 text-[#8C6D2B]"
                    strokeWidth={1.5}
                  />
                  <ArrowRight
                    aria-hidden
                    className="hidden size-3.5 text-[#8C6D2B] opacity-40 transition-opacity group-hover:opacity-100 lg:block"
                  />
                </span>
                <span className="flex-1 lg:flex-none">
                  <span className="block text-[0.9375rem] font-semibold leading-tight">
                    {title}
                  </span>
                  <span className="mt-1 block text-xs leading-normal text-balance text-[#586C62]">
                    {detail}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 text-[#8C6D2B] lg:hidden"
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
