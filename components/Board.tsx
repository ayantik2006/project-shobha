import Image from "next/image";
import { site } from "@/lib/site";

/* The three source photos are framed very differently. These only re-crop them
   so faces sit at a similar size and height; the images are not altered. */
const FRAMING: Record<string, string> = {
  "Kaustav Sengupta": "object-top",
  "Oindrila Mukherjee": "object-top origin-[50%_10%] scale-[1.18]",
  "Dr. Vaskar Sarkar": "object-[60%_top]",
};

export function Board() {
  return (
    <section
      aria-labelledby="board-heading"
      className="bg-[#0E3B2C] px-4 py-14 text-[#FAF6EE] sm:px-8 sm:py-20 xl:px-12"
    >
      <div className="mx-auto grid max-w-[100rem] gap-8 lg:grid-cols-12 lg:gap-x-16">
        <div data-reveal className="lg:col-span-4">
          <h2
            id="board-heading"
            className="text-2xl font-semibold leading-tight sm:text-[1.75rem]"
          >
            Board of directors
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#B5CEC2]">
            Guiding governance and how the firm delivers on its advice.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-x-5 lg:col-span-8">
          {site.leadership.directors.map((person) => (
            <li key={person.name} data-reveal="media" className="group flex items-center gap-4 sm:block">
              <div className="relative aspect-4/5 w-28 shrink-0 overflow-hidden rounded-xl bg-[#123F30] sm:w-full">
                <Image
                  src={person.imagePath}
                  alt={person.name}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 33vw, 140px"
                  className={`object-cover ${FRAMING[person.name] ?? "object-top"}`}
                />
              </div>
              <div className="min-w-0 flex-1 transition-colors duration-200 sm:mt-4 sm:border-t sm:border-[#FAF6EE]/15 sm:pt-3 sm:group-hover:border-[#E0BC6C]">
                <h3 className="text-[0.9375rem] font-semibold leading-snug">
                  {person.name}
                </h3>
                <p className="mt-1 text-xs text-[#A9C4B8]">{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
