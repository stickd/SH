import { Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/content/services";

export function ServicesSection() {
  return (
    <section id="leistungen" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Leistungen"
          title="Technik, die zu Ihrem Zuhause passt"
          text="Von der Heizung bis zum Bad: Wir begleiten Projekte rund um Wärme, Wasser und Raumklima."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
          <div className="rounded-[var(--radius-lg)] border bg-[var(--surface-muted)] p-7">
            <Building2 className="text-[var(--primary)]" size={28} />
            <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em]">Gewerbliche Lösungen</h3>
            <p className="mt-3 leading-7 text-[var(--foreground-muted)]">
              Bedarfsoptimierte Systeme für Ihre Gewerbeeinheit. Gerne konzipieren wir eine effiziente
              Lösung, die Verbrauch und Kosten senkt.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
