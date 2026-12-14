import { Approach } from "@/components/Approach";
import { ClosingCta } from "@/components/ClosingCta";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { ServiceGrid } from "@/components/ServiceGrid";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <Approach />
      <ServiceGrid />
      <Leadership />
      <ClosingCta />
    </div>
  );
}
