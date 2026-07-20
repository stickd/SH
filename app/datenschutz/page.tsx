import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { legalNotice, legalStatus } from "@/content/legal";
export const metadata: Metadata = { title: "Datenschutz" };
export default function DatenschutzPage() {
  return (
    <Container className="py-20 sm:py-28">
      <p className="text-xs font-bold tracking-[0.16em] text-[var(--primary)] uppercase">
        Status: {legalStatus}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em]">Datenschutzerklärung</h1>
      <p className="mt-6 max-w-3xl rounded-[var(--radius-md)] border bg-[var(--surface-muted)] p-5 leading-7">
        {legalNotice}
      </p>
      <div className="mt-10 max-w-3xl space-y-6 leading-8 text-[var(--foreground-muted)]">
        <p>
          Vor einer Veröffentlichung wird diese Seite für den tatsächlichen Vercel-Hostingbetrieb,
          die Kontaktform, den E-Mail-Versand über Resend, das Rate Limiting sowie weitere
          aktivierte Dienste vollständig rechtlich geprüft und erstellt.
        </p>
        <p>Es werden bewusst keine Inhalte der bisherigen Datenschutzerklärung übernommen.</p>
      </div>
    </Container>
  );
}
