import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/content/services";

export function HeatPumpSection() {
  const service = services.find(({ slug }) => slug === "waermepumpen")!;
  return (
    <section className="bg-[var(--dark)] py-20 text-white sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#b8d8d3] uppercase">
            Wärmepumpen
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Wärmepumpen sinnvoll planen und fachgerecht umsetzen
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#d7e2df]">
            Wir beraten Sie bei der Auswahl eines passenden Systems, planen die Umsetzung und
            integrieren die Anlage sorgfältig in Ihr Gebäude.
          </p>
          <ul className="mt-8 grid gap-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-[#e5efed]">
                <Check size={18} className="text-[#9ed0c8]" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button href="/leistungen/waermepumpen">Wärmepumpen-Beratung anfragen</Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
          <Image
            src={service.image}
            alt="Ersetzbares Platzhalterbild einer Wärmepumpenanlage"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
