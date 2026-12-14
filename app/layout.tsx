import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-libre-franklin",
});

export const metadata: Metadata = {
  title: "SHOBHA-FINADVISORS & CONSULTANTS PRIVATE LIMITED | Loans, Wealth & Asset Advisory",
  description:
    "Led by Founder & Director Mr. Subrata Malakar (19+ years across HDFC Bank, Bank of America & Standard Chartered). Offering Loan Services, Wealth Management, Asset Management, Education & Career Consulting, and Corporate Trainings in Kolkata.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${libreFranklin.variable} scroll-smooth`} data-scroll-behavior="smooth">
      <body className="min-h-screen flex flex-col bg-[#09291E] text-[#FAF6EE] antialiased selection:bg-[#D6B46A] selection:text-[#09291E]">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollReveal />
      </body>
    </html>
  );
}
