import { AboutSection } from "@/components/sections/AboutSection";
import { BathroomSection } from "@/components/sections/BathroomSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { HeatPumpSection } from "@/components/sections/HeatPumpSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { company } from "@/content/company";
import { reviews } from "@/content/reviews";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haustechnik-rhein-ahr.de";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: company.name,
  legalName: company.legalName,
  url: siteUrl,
  telephone: company.phoneDisplay,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    postalCode: company.postalCode,
    addressLocality: company.city,
    addressCountry: "DE",
  },
  areaServed: "Remagen und Umgebung (Rhein-Ahr)",
  openingHours: "Mo-Fr 09:00-17:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: (
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    ).toFixed(1),
    reviewCount: reviews.length,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <HeatPumpSection />
      <BathroomSection />
      <ProcessSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <FinalCTASection />
    </>
  );
}
