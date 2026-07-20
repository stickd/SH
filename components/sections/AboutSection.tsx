import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company } from "@/content/company";
import { values } from "@/content/reviews";

export function AboutSection() {
  return (
    <section id="unternehmen" className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="relative mx-auto aspect-[3/2] w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface-muted)]">
            <Image
              src="/images/company/team-placeholder.jpg"
              alt="Ersetzbares Platzhalterbild: Team von Haustechnik Rhein-Ahr"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Über uns"
              title="Ein junger Meisterbetrieb aus Remagen"
              text="Bei der Hesseler-Hammoudi GmbH schaffen wir gemeinsam mit unseren Kundinnen und Kunden Lösungen für eine bessere Energieeffizienz – für das Heute und für eine gemeinsame Zukunft."
            />
            <blockquote className="mt-6 max-w-xl border-l-2 border-[var(--primary)] pl-5 text-lg leading-8 text-[var(--foreground)] italic">
              „Wir bedienen einen Kunden nicht einfach nur, sondern schaffen gemeinsam Lösungen, die
              Sorge dafür tragen, dass Haustechnik auch mit Blick auf die Zukunft ein gutes Gefühl
              hinterlässt – bei Ihnen und bei uns.“
              <footer className="mt-4 text-sm font-bold not-italic text-[var(--foreground-muted)]">
                {company.responsiblePerson}, Geschäftsführer
              </footer>
            </blockquote>
          </div>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {values.map((value) => (
            <li key={value.title} className="rounded-[var(--radius-lg)] border bg-white p-6">
              <h3 className="text-lg font-semibold tracking-[-0.02em]">{value.title}</h3>
              <p className="mt-3 leading-7 text-[var(--foreground-muted)]">{value.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
