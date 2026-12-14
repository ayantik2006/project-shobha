import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const { brand, contact, leadership } = site;

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & leadership" },
  { href: "/contact", label: "Contact us" },
];

const SERVICES = [
  "Business, home and personal loans",
  "Wealth management",
  "Asset management",
  "Education and career consulting",
  "Trainings",
];

const PEOPLE = [leadership.founder, ...leadership.directors];

const HEADING = "text-sm font-semibold text-[#FAF6EE]";
const LINK =
  "underline decoration-transparent underline-offset-4 transition-colors hover:text-[#FAF6EE] hover:decoration-[#E0BC6C]";

export function Footer() {
  return (
    <footer className="border-t border-[#FAF6EE]/10 bg-[#071F16] px-4 pt-14 text-sm text-[#A9C4B8] sm:px-8 sm:pt-16 xl:px-12">
      <div className="mx-auto max-w-[100rem]">
        <div data-reveal className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/shobha-mark.png"
                alt=""
                width={44}
                height={44}
                className="size-11 object-contain"
              />
              <span className="flex flex-col">
                <span className="text-xl font-bold leading-none tracking-wider text-white">
                  {brand.shortName}
                </span>
                <span className="mt-1 text-[9px] font-medium leading-none tracking-[0.18em] text-[#D6B265]">
                  {brand.subTitle}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs leading-relaxed">
              Loans, wealth and career advice from Rajarhat, Kolkata, backed by
              19+ years in banking.
            </p>
          </div>

          <nav aria-labelledby="footer-pages" className="lg:col-span-2">
            <h2 id="footer-pages" className={HEADING}>
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5">
              {PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={LINK}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={HEADING}>Services</h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h2 className={HEADING}>Office</h2>
            <address className="mt-4 space-y-2.5 not-italic">
              <p className="max-w-xs leading-relaxed">
                <a
                  href={contact.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  {contact.fullAddress}
                </a>
              </p>
              <p>
                <a href={contact.phoneHref} className={LINK}>
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  WhatsApp {contact.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className={`${LINK} break-all`}
                >
                  {contact.email}
                </a>
              </p>
              <p>{contact.officeHours}</p>
            </address>
          </div>
        </div>

        <ul
          data-reveal
          aria-label="Founder and directors"
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#FAF6EE]/10 pt-6 lg:grid-cols-4 lg:gap-x-8"
        >
          {PEOPLE.map((person) => (
            <li key={person.name}>
              <p className="font-medium text-[#FAF6EE]">{person.name}</p>
              <p className="mt-0.5 text-xs">{person.role}</p>
            </li>
          ))}
        </ul>

        {/* The extra space keeps the floating WhatsApp button off this row. */}
        <div className="mt-8 flex flex-col gap-2 border-t border-[#FAF6EE]/10 pb-24 pt-6 text-xs text-[#8FAEA0] sm:flex-row sm:items-center sm:justify-between sm:pb-8 sm:pr-20">
          <p>© 2026 {brand.legalName}. All rights reserved.</p>
          <p>
            Made by{" "}
            <a
              href="https://www.linkedin.com/in/ayantiksarkar/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#DFC688] underline underline-offset-2 transition-colors hover:text-white"
            >
              Ayantik Sarkar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
