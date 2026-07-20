import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/content/company";

export function FinalCTASection() {
  return (
    <section className="bg-[var(--primary)] py-20 text-white">
      <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.16em] text-[#cbe7e2] uppercase">
            Ihr Projekt
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Sie planen eine neue Heizung, Wärmepumpe oder ein neues Bad?
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#dcecea]">
            Beschreiben Sie uns Ihr Vorhaben. Wir melden uns persönlich bei Ihnen.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/#anfrage" variant="dark">
            Projekt anfragen
          </Button>
          <a
            href={company.phoneHref}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/50 px-5 py-3 text-sm font-semibold hover:bg-white/10"
          >
            <Phone size={17} />
            {company.phoneDisplay} anrufen
          </a>
        </div>
      </Container>
    </section>
  );
}
