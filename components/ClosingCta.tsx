import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { PlayInView } from "@/components/PlayInView";
import { site } from "@/lib/site";

const { contact } = site;

const CHANNELS: {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: Phone,
    label: "Call the office desk",
    value: contact.phoneDisplay,
    note: contact.officeHours,
    href: contact.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "Chat on WhatsApp",
    value: contact.whatsappDisplay,
    note: "Send your question as a message",
    href: contact.whatsappHref,
    external: true,
  },
  {
    icon: Mail,
    label: "Write to us",
    value: contact.email,
    note: "For details and documents",
    href: `mailto:${contact.email}`,
  },
  {
    icon: MapPin,
    label: "Visit the office",
    value: contact.shortLocation,
    note: "Sree Tower, Shop No. 3, Tentultala",
    href: contact.mapsQueryUrl,
    external: true,
  },
];

export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="bg-[#F8F6F0] px-4 py-14 text-[#172B23] sm:px-8 sm:py-20 xl:px-12"
    >
      <PlayInView className="mx-auto grid max-w-[100rem] gap-8 lg:grid-cols-12 lg:gap-4">
        <div data-reveal className="flex flex-col items-start justify-center lg:col-span-4 lg:pr-8">
          <h2
            id="closing-heading"
            className="text-2xl font-semibold leading-tight sm:text-[1.75rem]"
          >
            Let&apos;s talk about your plan
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#586C62]">
            We review your profile in confidence and suggest a practical way
            forward.
          </p>
          <Link href="/contact" className="btn btn-gold mt-7">
            Book a consultation
          </Link>
        </div>

        <article className="lg:col-span-8">
          <ul className="grid h-full gap-4 sm:grid-cols-2">
            {CHANNELS.map(({ icon: Icon, label, value, note, href, external }, i) => (
              <li key={label} data-reveal>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex h-full items-start gap-5 rounded-xl border border-[#172B23]/10 bg-white p-5 transition-[border-color,box-shadow] duration-200 hover:border-[#A57C28]/55 hover:shadow-lg hover:shadow-[#172B23]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A57C28] sm:p-6"
                >
                  <Icon
                    aria-hidden
                    strokeWidth={1.25}
                    style={{ "--i": i } as React.CSSProperties}
                    className="draw size-8 shrink-0 text-[#8C6D2B]"
                  />
                  <span className="min-w-0">
                    <span className="block text-xs text-[#586C62]">{label}</span>
                    <span className="mt-1 block text-base font-semibold break-words">
                      {value}
                    </span>
                    <span className="mt-1 block text-xs leading-normal text-[#586C62]">
                      {note}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </article>
      </PlayInView>
    </section>
  );
}
