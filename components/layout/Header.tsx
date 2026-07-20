import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "@/components/layout/MobileNav";
import { company } from "@/content/company";
import { navigation } from "@/content/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-[rgba(244,241,235,.92)] backdrop-blur">
      <Container className="flex min-h-20 items-center justify-between gap-5">
        <Link href="/" className="leading-tight">
          <span className="block text-lg font-bold tracking-[-0.04em] text-[var(--dark)]">
            Haustechnik Rhein-Ahr
          </span>
          <span className="block text-xs font-medium tracking-wide text-[var(--foreground-muted)]">
            Heizung · Sanitär · Klima
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Hauptnavigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--foreground-muted)] hover:text-[var(--primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={company.phoneHref} className="inline-flex items-center gap-2 text-sm font-bold">
            <Phone size={16} aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <Button href="/#anfrage">Projekt anfragen</Button>
        </div>
        <MobileNav />
      </Container>
    </header>
  );
}
