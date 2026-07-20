import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceMetadata } from "@/lib/metadata";
import { services, serviceBySlug } from "@/content/services";

type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = serviceBySlug[(await params).slug as keyof typeof serviceBySlug];
  return service ? serviceMetadata(service) : {};
}
export default async function ServicePage({ params }: PageProps) {
  const service = serviceBySlug[(await params).slug as keyof typeof serviceBySlug];
  if (!service) notFound();
  return (
    <>
      <section className="bg-[var(--dark)] py-20 text-white sm:py-28">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#b8d8d3] uppercase">
              Leistungen
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#d7e2df]">{service.intro}</p>
            <div className="mt-8">
              <Button href="/kontakt">Beratung anfragen</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src={service.image}
              alt="Ersetzbares Platzhalterbild für diese Leistung"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>
      <section className="py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Leistungsumfang" title={`Rund um ${service.title}`} />
            <ul className="mt-8 grid gap-4">
              {service.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-lg">
                  <Check className="mt-1 shrink-0 text-[var(--primary)]" size={18} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] bg-[var(--surface-muted)] p-8">
            <h2 className="text-2xl font-semibold">Geeignet für</h2>
            <ul className="mt-6 grid gap-3">
              {service.suitableFor.map((item) => (
                <li key={item} className="rounded-[var(--radius-sm)] bg-white px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-10 text-2xl font-semibold">Der nächste Schritt</h2>
            <p className="mt-3 leading-7 text-[var(--foreground-muted)]">
              Beschreiben Sie Ihr Vorhaben. Im Gespräch klären wir gemeinsam die Anforderungen und
              möglichen Lösungen.
            </p>
          </div>
        </Container>
      </section>
      <section className="bg-[var(--surface-muted)] py-20">
        <Container>
          <SectionHeading
            eyebrow="Ablauf"
            title="In vier Schritten zum passenden Projekt"
            text="Der konkrete Ablauf richtet sich immer nach Ihrem Vorhaben und den Gegebenheiten vor Ort."
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {["Anfrage", "Beratung", "Planung", "Umsetzung"].map((item, index) => (
              <li key={item} className="rounded-[var(--radius-md)] bg-white p-6">
                <p className="text-sm font-bold text-[var(--primary)]">0{index + 1}</p>
                <p className="mt-8 text-lg font-semibold">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Häufige Fragen" />
          <div className="mt-10 max-w-3xl divide-y rounded-[var(--radius-lg)] border bg-white">
            {[
              [
                "Kann ich mich auch ohne konkrete Planung melden?",
                "Ja. Beschreiben Sie Ihre Ausgangssituation und Ihr Vorhaben möglichst kurz. Im Gespräch können die nächsten Schritte geklärt werden.",
              ],
              [
                "Eignet sich die Leistung für eine Modernisierung?",
                "Neben neuen Projekten begleiten wir auch Modernisierungsvorhaben. Welche Lösung passt, hängt vom Gebäude und den Anforderungen ab.",
              ],
              [
                "Wie starte ich eine Anfrage?",
                "Nutzen Sie das Anfrageformular oder rufen Sie uns an. So können wir Ihr Anliegen zunächst einordnen.",
              ],
            ].map(([question, answer]) => (
              <details key={question} className="group px-6 py-5">
                <summary className="cursor-pointer list-none pr-8 font-semibold marker:hidden">
                  {question}
                </summary>
                <p className="mt-4 leading-7 text-[var(--foreground-muted)]">{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t bg-white py-20">
        <Container>
          <SectionHeading
            eyebrow="Fragen?"
            title="Ihr Projekt beginnt mit einer Anfrage."
            text="Wir freuen uns darauf, mehr über Ihr Vorhaben zu erfahren."
          />
          <div className="mt-8">
            <Button href={`/kontakt?leistung=${service.slug}`}>Projekt anfragen</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
