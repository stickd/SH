import Image from "next/image";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/content/services";

export function BathroomSection() {
  const service = services.find(({ slug }) => slug === "bad-sanitaer")!;
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
          <Image
            src={service.image}
            alt="Ersetzbares Platzhalterbild eines modernen Badezimmers"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[var(--primary)] uppercase">
            Bad & Sanitär
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Ihr neues Bad – durchdacht, modern und passend zu Ihrem Zuhause
          </h2>
          <p className="mt-6 text-lg leading-8 text-[var(--foreground-muted)]">
            Ob Neubau, Sanierung oder ein kleines Bad: Wir finden gemeinsam eine Lösung, die
            Funktion und Gestaltung verbindet.
          </p>
          <ul className="mt-8 grid gap-3">
            {service.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <Check size={18} className="text-[var(--primary)]" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button href="/leistungen/bad-sanitaer">Badprojekt anfragen</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
