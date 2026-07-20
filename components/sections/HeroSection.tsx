import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--dark)] py-20 text-white sm:py-28 lg:py-36">
      <Image
        src="/images/hero/hero-placeholder.webp"
        alt="Ersetzbares Platzhalterbild: modernes Wohnhaus mit Wärmepumpe"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14201f] via-[#14201f]/85 to-[#14201f]/25" />
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.16em] text-[#b8d8d3] uppercase">
            Sanitär · Heizung · Klima aus Remagen
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
            Moderne Wärme- und Badlösungen für Ihr Zuhause
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#e0e9e7]">
            Krahe begleitet Sie von der persönlichen Beratung über die Planung bis zur fachgerechten
            Umsetzung und Betreuung Ihrer Anlage.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#anfrage">Projekt anfragen</Button>
            <Button href="/#leistungen" variant="secondary">
              Leistungen ansehen
            </Button>
          </div>
          <p className="mt-12 text-sm font-medium text-[#d6e6e3]">
            Fachbetrieb aus Remagen · Persönliche Beratung · Lösungen für Modernisierung und Neubau
          </p>
        </div>
      </Container>
    </section>
  );
}
