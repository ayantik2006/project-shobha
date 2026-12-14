import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const BANKS = ["HDFC Bank", "Bank of America", "Standard Chartered"];

// The source photos are framed very differently; keep each face in the crop.
const CROP: Record<string, string> = {
  "Kaustav Sengupta": "object-top",
  "Oindrila Mukherjee": "object-top",
  "Dr. Vaskar Sarkar": "object-[62%_top]",
};

/** Shared with the About page. */
export function DirectorCards({ className = "" }: { className?: string }) {
  return site.leadership.directors.map((person) => (
    <article
      data-reveal
      key={person.name}
      className={`flex items-center overflow-hidden rounded-xl border border-[#FAF6EE]/12 bg-[#123F30] transition-colors duration-200 hover:border-[#E0BC6C]/60 sm:flex-col sm:items-stretch ${className}`}
    >
      <div className="relative size-28 shrink-0 sm:size-auto sm:min-h-64 sm:flex-1">
        <Image
          src={person.imagePath}
          alt={person.name}
          fill
          sizes="(min-width: 640px) 33vw, 112px"
          className={`object-cover ${CROP[person.name] ?? "object-top"}`}
        />
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-semibold leading-snug">
          {person.name}
        </h3>
        <p className="mt-1 text-sm text-[#E0BC6C]">{person.role}</p>
      </div>
    </article>
  ));
}

export function Leadership() {
  const { founder } = site.leadership;

  return (
    <section
      aria-labelledby="leadership-heading"
      className="bg-[#0E3B2C] px-4 py-14 text-[#FAF6EE] sm:px-8 sm:py-20 xl:px-12"
    >
      <div className="mx-auto max-w-[100rem]">
        <div data-reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="leadership-heading"
              className="text-2xl font-semibold leading-tight sm:text-[1.75rem]"
            >
              The people behind the advice
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B5CEC2]">
              A founder with 19+ years in banking, and a board of three
              directors.
            </p>
          </div>
          <Link href="/about" className="btn btn-outline-dark self-start sm:self-auto">
            Read full profiles
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-12">
          <article data-reveal className="grid overflow-hidden rounded-xl border border-[#FAF6EE]/12 bg-[#123F30] transition-colors duration-200 hover:border-[#E0BC6C]/60 sm:col-span-3 sm:grid-cols-2 lg:col-span-6">
            {/* Shot on pure black: mix-blend-lighten swaps it for the tile colour. */}
            <div className="relative aspect-square sm:aspect-auto sm:min-h-80">
              <Image
                src={founder.imagePath}
                alt={founder.name}
                fill
                sizes="(min-width: 1024px) 700px, 900px"
                className="object-cover object-bottom pt-4 mix-blend-lighten"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <h3 className="text-base font-semibold">{founder.name}</h3>
              <p className="mt-1 text-sm text-[#E0BC6C]">{founder.role}</p>
              <p className="mt-6 text-xs text-[#A9C4B8]">Previously with</p>
              <ul className="mt-2 divide-y divide-[#FAF6EE]/12 border-y border-[#FAF6EE]/12">
                {BANKS.map((bank) => (
                  <li key={bank} className="py-2.5 text-[0.8125rem] font-medium">
                    {bank}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[#B5CEC2]">
                Finance, risk, compliance and business advisory.
              </p>
            </div>
          </article>

          <DirectorCards className="lg:col-span-2" />
        </div>
      </div>
    </section>
  );
}
