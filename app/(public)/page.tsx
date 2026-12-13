import { HeroSection } from "@/components/landing/hero";
import { MetricsStrip } from "@/components/landing/metrics-strip";
import { FeaturesSection } from "@/components/landing/features";
import { CtaSection } from "@/components/landing/cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsStrip />
      <FeaturesSection />
      <CtaSection />
    </>
  );
}
