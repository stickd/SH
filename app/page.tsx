import { AboutSection } from "@/components/sections/AboutSection";
import { BathroomSection } from "@/components/sections/BathroomSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { HeatPumpSection } from "@/components/sections/HeatPumpSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { TechnologyShowcase } from "@/components/sections/TechnologyShowcase";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <TechnologyShowcase />
      <HeatPumpSection />
      <BathroomSection />
      <ProcessSection />
      <AboutSection />
      <ContactSection />
      <FinalCTASection />
    </>
  );
}
