import { Container } from "@/components/ui/Container";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";

export function ContactSection() {
  return (
    <section id="anfrage" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[var(--primary)] uppercase">
            Projekt anfragen
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Erzählen Sie uns von Ihrem Vorhaben.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[var(--foreground-muted)]">
            Mit wenigen Angaben helfen Sie uns, Ihr Anliegen einzuordnen. Pflichtfelder sind mit
            einem Stern markiert.
          </p>
        </div>
        <ProjectInquiryForm />
      </Container>
    </section>
  );
}
