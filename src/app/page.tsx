import CTASection from "@/components/landing/cta-section";
import HeroSection from "@/components/landing/hero-section";
import ServicesGrid from "@/components/landing/service-section";
import StatsSection from "@/components/landing/stats-section";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen stagger-children">
      <HeroSection />
      <ServicesGrid />
      <StatsSection />
      <CTASection />
    </main>
  );
}
