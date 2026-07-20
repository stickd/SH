import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";

export function ServiceCard({ service }: Readonly<{ service: Service }>) {
  return (
    <article className="group overflow-hidden rounded-[var(--radius-lg)] border bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-muted)]">
        <Image
          src={service.image}
          alt="Ersetzbares Platzhalterbild für die Leistung"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-[-0.03em]">{service.title}</h3>
        <p className="mt-3 leading-7 text-[var(--foreground-muted)]">{service.shortDescription}</p>
        <Link
          href={`/leistungen/${service.slug}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--primary)]"
        >
          Mehr erfahren <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
