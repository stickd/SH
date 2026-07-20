import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";

export function ServiceCard({ service, index }: Readonly<{ service: Service; index: number }>) {
  return (
    <article className="service-card group relative min-h-72 overflow-hidden rounded-[var(--radius-md)] bg-[var(--dark)] text-white">
      <Image src={service.image} alt="Ersetzbares Platzhalterbild für die Leistung" fill sizes="(min-width: 1280px) 32vw, (min-width: 768px) 48vw, 100vw" className="object-cover opacity-80 transition duration-700 ease-out group-hover:scale-[1.045]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17221d]/90 via-[#17221d]/16 to-transparent" />
      <div className="relative flex h-full min-h-72 flex-col justify-end p-6 sm:p-8">
        <span className="absolute left-6 top-6 text-xs font-bold tracking-[.15em] text-white/75 sm:left-8 sm:top-8">{String(index + 1).padStart(2, "0")}</span>
        <p className="max-w-sm text-sm leading-6 text-white/80 transition-transform duration-500 group-hover:-translate-y-1">{service.shortDescription}</p>
        <div className="mt-3 flex items-end justify-between gap-4 transition-transform duration-500 group-hover:-translate-y-1">
          <h3 className="text-2xl font-semibold tracking-[-.045em] sm:text-3xl">{service.title}</h3>
          <Link href={`/leistungen/${service.slug}`} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/45 bg-white/10 opacity-70 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-label={`${service.title} ansehen`}><ArrowRight size={18} /></Link>
        </div>
      </div>
    </article>
  );
}
