"use client";

import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { PlayInView } from "@/components/PlayInView";
import { Select } from "@/components/Select";
import { site } from "@/lib/site";

const { brand, contact, leadership } = site;

const SHELL = "px-4 py-14 sm:px-8 sm:py-20 xl:px-12";
const WRAP = "mx-auto max-w-[100rem]";
const H2 = "text-2xl font-semibold leading-tight sm:text-[1.75rem]";

/* 16px text on phones stops iOS from zooming into a focused field. */
const FIELD =
  "w-full rounded-lg border border-[#D8CEBA] bg-white px-3.5 py-2.5 text-base text-[#172B23] outline-none transition-colors placeholder:text-[#7D8C84] hover:border-[#BFB196] focus:border-[#0E3B2C] focus:ring-2 focus:ring-[#D6B265]/40 user-invalid:border-[#B42318] sm:text-sm";
const LABEL = "mb-1.5 block text-sm font-medium text-[#22372E]";
const CHIP =
  "cursor-pointer rounded-lg border border-[#D8CEBA] bg-white px-3.5 py-2 text-sm text-[#31463D] transition-colors hover:border-[#0E3B2C] has-checked:border-[#0E3B2C] has-checked:bg-[#0E3B2C] has-checked:text-[#FAF6EE] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#B88728]";

/* Each service carries its own requirements, so the two can never disagree.
   `value` is what goes into the message. */
const SERVICES = [
  {
    label: "Loans",
    value: "Loan Services",
    needs: [
      "Business Loan / MSME Loan",
      "Home Loan / Loan Against Property",
      "Personal / Education / Used Car Loan",
      "Agricultural / Machinery & Equipment Loan",
    ],
  },
  {
    label: "Wealth management",
    value: "Wealth Management Services",
    needs: ["Financial / Investment / Tax / Retirement / Estate Planning"],
  },
  {
    label: "Asset management",
    value: "Asset Management Services",
    needs: ["Equities / Mutual Funds / Fixed Income / Insurance / AIF"],
  },
  {
    label: "Education and careers",
    value: "Education and Career Consulting",
    needs: ["Education & Career Consulting"],
  },
  {
    label: "Trainings",
    value: "Trainings (Individuals / Students / Corporate)",
    needs: ["Individual / Student / Corporate Training"],
  },
];

const PROFILES = [
  "Entrepreneur / Business Owner",
  "Individual / Salaried Professional",
  "Student / Career Aspirant",
  "Corporate / Institutional Team",
];

const EMPTY = {
  fullName: "",
  companyName: "",
  phone: "",
  email: "",
  service: SERVICES[0].value,
  need: SERVICES[0].needs[0],
  profile: PROFILES[0],
  message: "",
};

type Field = keyof typeof EMPTY;

const CHANNELS = [
  {
    icon: Phone,
    label: "Call the office",
    value: contact.phoneDisplay,
    href: contact.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: contact.whatsappDisplay,
    href: contact.whatsappHref,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
];

const STEPS = [
  "Fill in the form.",
  "WhatsApp opens with your message written out.",
  "Press send. Email works too.",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function ContactPageContent() {
  const [form, setForm] = useState(EMPTY);
  const [inquiry, setInquiry] = useState<{
    text: string;
    whatsappUrl: string;
    mailUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const service = SERVICES.find((s) => s.value === form.service) ?? SERVICES[0];

  const bind = (field: Field) => ({
    id: field,
    name: field,
    value: form[field],
    onChange: (event: { target: { value: string } }) =>
      setForm({ ...form, [field]: event.target.value }),
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      `*New Consultation Request - ${brand.legalName}*`,
      "--------------------------------------------------",
      `Name: ${form.fullName}`,
      form.companyName ? `Company / Profession: ${form.companyName}` : null,
      `Contact Number: ${form.phone}`,
      `Email: ${form.email}`,
      `Service Vertical: ${form.service}`,
      `Specific Requirement: ${form.need}`,
      `Client Profile: ${form.profile}`,
      form.message ? `Details / Goals: ${form.message}` : null,
      "--------------------------------------------------",
    ]
      .filter(Boolean)
      .join("\n");
    const plain = message.replaceAll("*", "");
    const whatsappUrl = `${contact.whatsappHref}&text=${encodeURIComponent(message)}`;
    const subject = encodeURIComponent(
      `Consultation Inquiry: ${form.service} — ${form.fullName}`,
    );
    const mailUrl = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(plain)}`;
    setInquiry({ text: plain, whatsappUrl, mailUrl });
    setCopied(false);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    if (!inquiry) return;
    try {
      await navigator.clipboard.writeText(inquiry.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access can be refused; the WhatsApp and email links still work.
    }
  };

  return (
    <div className="bg-[#FAF6EE] text-[#172B23]">
      <section className={`${SHELL} bg-[#0A2A1F] text-[#FAF6EE]`}>
        <div
          className={`${WRAP} animate-fade-in grid items-end gap-10 lg:grid-cols-12 lg:gap-x-16`}
        >
          <div className="lg:col-span-6">
            <h1 className="max-w-xl text-[2.025rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.475rem] lg:text-[clamp(2.025rem,min(3.06vw,5.4vh),2.7rem)]">
              Talk to us about your next financial decision.
            </h1>
            <p className="mt-6 max-w-[29rem] text-[0.84375rem] leading-relaxed text-[#C5D8CF] sm:text-[0.9rem]">
              Loans, wealth, education or training. Reach {leadership.founder.name}{" "}
              and the team in whichever way suits you.
            </p>
          </div>

          <PlayInView className="lg:col-span-6">
            <ul className="border-t border-[#FAF6EE]/15">
              {CHANNELS.map(({ icon: Icon, label, value, href, external }, i) => (
                <li key={label} className="border-b border-[#FAF6EE]/15">
                  <article data-motion="wait">
                    <a
                      href={href}
                      {...(external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      style={{ "--i": i } as CSSProperties}
                      className="group grid grid-cols-[auto_1fr] items-center gap-x-4 py-4 sm:grid-cols-[auto_10rem_1fr]"
                    >
                      <Icon
                        aria-hidden
                        className="draw row-span-2 size-5 text-[#E0BC6C] sm:row-span-1"
                      />
                      <span className="text-xs text-[#A9C4B8] sm:text-sm">
                        {label}
                      </span>
                      <span className="break-all text-[0.9375rem] font-semibold underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-[#E0BC6C] sm:justify-self-end">
                        {value}
                      </span>
                    </a>
                  </article>
                </li>
              ))}
            </ul>
          </PlayInView>
        </div>
      </section>

      <section aria-labelledby="enquiry-heading" className={SHELL}>
        <div className={`${WRAP} grid gap-10 lg:grid-cols-12 lg:gap-x-16`}>
          <div data-reveal className="lg:col-span-4">
            <h2 id="enquiry-heading" className={H2}>
              Send an enquiry
            </h2>
            <ol className="mt-6 max-w-sm border-t border-[#D8CEBA]">
              {STEPS.map((step, i) => (
                <li
                  key={step}
                  className="flex items-baseline gap-4 border-b border-[#D8CEBA] py-3.5 text-sm text-[#41544B]"
                >
                  <span className="font-semibold tabular-nums text-[#8F6B1D]">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal className="lg:col-span-8">
            {inquiry ? (
              <div className="rounded-xl border border-[#D8CEBA] bg-white p-6 sm:p-10">
                <h3
                  tabIndex={-1}
                  ref={(el) => el?.focus()}
                  className="text-xl font-semibold outline-none"
                >
                  Your message is ready
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#586C62]">
                  Press send in WhatsApp to reach us. If it did not open, use one
                  of these.
                </p>
                <pre className="mt-6 max-h-60 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-[#F4EFE6] p-4 font-sans text-sm leading-relaxed text-[#31463D]">
                  {inquiry.text}
                </pre>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={inquiry.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    Open WhatsApp
                  </a>
                  <a href={inquiry.mailUrl} className="btn btn-green">
                    Send by email
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    className="btn btn-outline-light"
                  >
                    {copied ? (
                      <Check aria-hidden className="size-4" />
                    ) : (
                      <Copy aria-hidden className="size-4" />
                    )}
                    <span aria-live="polite">
                      {copied ? "Copied" : "Copy message"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiry(null)}
                    className="btn btn-outline-light"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-7">
                <fieldset>
                  <legend className={LABEL}>What do you need help with?</legend>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((s) => (
                      <label key={s.value} className={CHIP}>
                        <input
                          type="radio"
                          name="service"
                          value={s.value}
                          checked={form.service === s.value}
                          onChange={() =>
                            setForm({
                              ...form,
                              service: s.value,
                              need: s.needs[0],
                            })
                          }
                          className="sr-only"
                        />
                        {s.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  {service.needs.length > 1 && (
                    <Select
                      label="Type of loan"
                      value={form.need}
                      options={service.needs}
                      onChange={(need) => setForm({ ...form, need })}
                    />
                  )}
                  <Select
                    label="You are"
                    value={form.profile}
                    options={PROFILES}
                    onChange={(profile) => setForm({ ...form, profile })}
                  />
                </div>

                <div className="grid gap-5 border-t border-[#D8CEBA] pt-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={LABEL}>
                      Full name
                    </label>
                    <input
                      required
                      autoComplete="name"
                      className={FIELD}
                      {...bind("fullName")}
                    />
                  </div>
                  <div>
                    <label htmlFor="companyName" className={LABEL}>
                      Company or profession{" "}
                      <span className="font-normal text-[#6B7C73]">
                        (optional)
                      </span>
                    </label>
                    <input
                      autoComplete="organization"
                      className={FIELD}
                      {...bind("companyName")}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={LABEL}>
                      Phone number
                    </label>
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      className={FIELD}
                      {...bind("phone")}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={LABEL}>
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      className={FIELD}
                      {...bind("email")}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={LABEL}>
                      Your goals{" "}
                      <span className="font-normal text-[#6B7C73]">
                        (optional)
                      </span>
                    </label>
                    <textarea rows={4} className={FIELD} {...bind("message")} />
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <button type="submit" className="btn btn-gold">
                    Continue on WhatsApp
                  </button>
                  <p className="text-xs text-[#586C62]">
                    What you share is kept confidential.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="visit-heading"
        className={`${SHELL} bg-[#0E3B2C] text-[#FAF6EE]`}
      >
        <div className={`${WRAP} grid gap-10 lg:grid-cols-12 lg:gap-x-16`}>
          <div data-reveal className="lg:col-span-4">
            <h2 id="visit-heading" className={H2}>
              Visit the office
            </h2>
            <address className="mt-3 max-w-xs text-sm not-italic leading-relaxed text-[#C5D8CF]">
              {contact.fullAddress}
            </address>

            <ul
              aria-hidden
              className="mt-8 grid max-w-sm grid-cols-7 gap-1 text-center text-xs font-medium"
            >
              {DAYS.map((day) => (
                <li
                  key={day}
                  className={`rounded-md py-2 ${
                    day === "Sun"
                      ? "border border-dashed border-[#FAF6EE]/25 text-[#7FA091]"
                      : "bg-[#FAF6EE]/10"
                  }`}
                >
                  {day}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-[#B5CEC2]">{contact.officeHours}</p>

            <a
              href={contact.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold mt-8"
            >
              Get directions
            </a>
          </div>

          <div data-reveal className="h-80 overflow-hidden rounded-xl bg-[#123F30] lg:col-span-8 lg:h-[26rem]">
            <iframe
              title={`Map showing ${brand.legalName}`}
              src={contact.mapsEmbedUrl}
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
