import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  ["01", "Anfrage", "Sie schildern Ihr Vorhaben über das Formular oder telefonisch."],
  ["02", "Beratung", "Wir besprechen Objekt, Anforderungen und mögliche Lösungen."],
  ["03", "Planung", "Für Ihr Vorhaben entsteht eine technisch passende Konzeption."],
  ["04", "Umsetzung", "Die vereinbarte Lösung wird fachgerecht umgesetzt."],
];
export function ProcessSection() {
  return (
    <section className="bg-[var(--surface-muted)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="So läuft Ihr Projekt ab"
          title="Klar begleitet – vom ersten Gespräch bis zur Umsetzung"
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--border)] md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <li key={number} className="bg-white p-7">
              <p className="text-sm font-bold text-[var(--primary)]">{number}</p>
              <h3 className="mt-10 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-[var(--foreground-muted)]">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
