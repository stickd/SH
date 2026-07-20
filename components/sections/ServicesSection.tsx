import { Droplets, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/content/services";

export function ServicesSection() {
  return (
    <section id="leistungen" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <SectionHeading eyebrow="Leistungen" title="Technik, die zu Ihrem Zuhause passt" text="Von der Heizung bis zum Bad: Wir begleiten Projekte rund um Wärme, Wasser und Raumklima." />
          <p className="max-w-sm justify-self-end border-l border-[var(--border)] pl-5 text-sm leading-6 text-[var(--foreground-muted)]">Wir planen nicht von der Stange. Entscheidend ist, was zu Ihrem Gebäude, Ihrem Alltag und Ihrem Vorhaben passt.</p>
        </div>
        <div className="editorial-grid mt-14 grid auto-rows-[14rem] gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}
          <article className="flex min-h-72 flex-col justify-between rounded-[var(--radius-md)] border border-dashed border-[var(--primary)]/35 bg-[var(--surface-muted)] p-7">
            <Droplets className="text-[var(--primary)]" size={27} />
            <div><span className="text-xs font-bold tracking-[.15em] text-[var(--primary)]">06</span><h3 className="mt-3 text-2xl font-semibold tracking-[-.04em]">Wasserhygiene</h3><p className="mt-3 max-w-sm text-sm leading-6 text-[var(--foreground-muted)]">Ein Themenbereich unseres Angebots. Die Leistungsbeschreibung wird nach fachlicher Abstimmung ergänzt.</p></div>
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">Im Gespräch klären <ArrowUpRight size={16} /></span>
          </article>
        </div>
      </Container>
    </section>
  );
}
