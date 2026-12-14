"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & leadership" },
  { href: "/contact", label: "Contact us" },
] as const;

const UTILITY =
  "flex items-center gap-2 whitespace-nowrap transition-colors hover:text-white";
const UTILITY_ICON = "size-3.5 shrink-0 text-[#E0BC6C] max-[359px]:hidden";

function Logo() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <div className="relative flex items-center justify-center shrink-0 w-9 h-9 sm:w-11 sm:h-11">
        <Image
          src="/brand/shobha-mark.png"
          alt={site.brand.legalName}
          width={48}
          height={48}
          className="w-full h-full object-contain drop-shadow-xs"
          loading="eager"
        />
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-base sm:text-xl tracking-wider leading-none text-white">
          {site.brand.shortName}
        </span>
        <span className="text-[7px] sm:text-[9px] font-medium uppercase tracking-[0.04em] sm:tracking-[0.18em] text-[#D6B265] mt-1 leading-none whitespace-nowrap">
          {site.brand.subTitle}
        </span>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0E3B2C]/95 backdrop-blur-md shadow-lg shadow-[#061A13]/20 ">
      <div className="border-b border-[#FAF6EE]/10 bg-[#0A2A1F] px-4 text-xs text-[#C5D8CF] sm:px-8 xl:px-12">
        <div className="mx-auto flex h-9 max-w-[100rem] items-center justify-between gap-4">
          <p className="hidden items-center gap-6 md:flex">
            <a
              href={site.contact.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={UTILITY}
            >
              <MapPin aria-hidden className={UTILITY_ICON} />
              {site.contact.shortLocation}
            </a>
            <span className="hidden items-center gap-2 lg:flex">
              <Clock aria-hidden className={UTILITY_ICON} />
              {site.contact.officeHours}
            </span>
          </p>
          <div className="flex w-full items-center justify-between gap-3 sm:gap-6 md:w-auto md:justify-end">
            <a href={site.contact.phoneHref} className={UTILITY}>
              <Phone aria-hidden className={UTILITY_ICON} />
              {site.contact.phoneDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`} className={UTILITY}>
              <Mail aria-hidden className={UTILITY_ICON} />
              {site.contact.email}
            </a>
          </div>
        </div>
      </div>

      <nav className="border-b border-[#1D5B47]/70 px-4 sm:px-8 xl:px-12">
        <div className="mx-auto flex h-16 max-w-[100rem] items-center justify-between sm:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="flex shrink-0 items-center justify-self-start">
            <Logo />
          </Link>

          <ul className="hidden h-full items-stretch gap-2 lg:flex">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className="flex">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex items-center px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-[#D6B265] ${active ? "text-white" : "text-[#A9C4B8] hover:text-white"}`}
                  >
                    {item.label}
                    {/* Sits on the header's bottom border; fades, never slides. */}
                    <span
                      aria-hidden
                      className={`absolute inset-x-5 -bottom-px h-0.5 transition-opacity duration-200 ${active ? "bg-[#E0BC6C]" : "bg-[#FAF6EE] opacity-0 group-hover:opacity-35"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2 justify-self-end sm:gap-4">
            <Link
              href="/contact"
              className="btn btn-gold btn-sm"
            >
              <span className="sm:hidden">Consult</span>
              <span className="hidden sm:inline">Book consultation</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-1 sm:p-1.5 text-white hover:text-[#D6B265] transition-colors lg:hidden shrink-0"
              aria-label="Toggle Menu"
              aria-expanded={open}
            >
              {open ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6 stroke-[2]" />
              )}
            </button>
          </div>
        </div>

        {open && (
          <div className="bg-[#0A2E22] border-t border-[#1D5B47] py-2 lg:hidden">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`block border-l-2 px-4 py-3 text-sm font-medium transition-colors ${pathname === item.href ? "border-[#E0BC6C] text-white" : "border-transparent text-[#A9C4B8] hover:text-white"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
