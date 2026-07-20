import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section id="unternehmen" className="py-20 sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="relative mx-auto aspect-[3/2] w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface-muted)]">
          <Image
            src="/images/company/team-krahe.jpg"
            alt="Teamfoto von Krahe Sanitär & Heizung"
            fill
            sizes="(min-width: 1024px) 35vw, 90vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Aus Remagen"
            title="Handwerk und persönliche Beratung"
            text="Krahe Sanitär & Heizung ist in Remagen ansässig und begleitet Kunden bei Projekten rund um Heizung, Sanitär, Bad, Klima und erneuerbare Energien."
          />
          <p className="mt-6 max-w-xl leading-7 text-[var(--foreground-muted)]">
            Von der Beratung über die Planung bis zur Umsetzung stehen passende Lösungen für Gebäude
            und Anforderungen im Mittelpunkt.
          </p>
        </div>
      </Container>
    </section>
  );
}
