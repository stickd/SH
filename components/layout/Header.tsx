"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "@/components/layout/MobileNav";
import { company } from "@/content/company";
import { navigation } from "@/content/navigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-42% 0px -48%" },
    );
    ["leistungen", "waermepumpen", "bad-sanitaer", "unternehmen", "anfrage"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", update); };
  }, []);

  return (
    <header className={`fixed top-0 z-[90] w-full transition-all duration-500 ${scrolled ? "border-b border-[var(--border)] bg-[rgba(247,245,240,.86)] shadow-[0_6px_28px_rgba(29,40,35,.05)] backdrop-blur-md" : "bg-transparent"}`}>
      <Container className={`flex items-center justify-between gap-5 transition-all duration-500 ${scrolled ? "min-h-[68px] xl:min-h-16" : "min-h-[72px] xl:min-h-20"}`}>
        <Link href="/" className="leading-tight">
          <span className={`block text-lg font-bold tracking-[-0.04em] ${scrolled ? "text-[var(--dark)]" : "text-white"}`}>Krahe</span>
          <span className={`block text-xs font-medium tracking-wide ${scrolled ? "text-[var(--foreground-muted)]" : "text-white/70"}`}>Sanitär & Heizung</span>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Hauptnavigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={`text-sm font-medium transition-colors ${active === item.href.slice(2) ? "text-[var(--primary)]" : scrolled ? "text-[var(--foreground-muted)] hover:text-[var(--primary)]" : "text-white/80 hover:text-white"}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 xl:flex">
          <a href={company.phoneHref} className={`inline-flex items-center gap-2 text-sm font-bold ${scrolled ? "text-[var(--dark)]" : "text-white"}`}><Phone size={16} aria-hidden="true" />{company.phoneDisplay}</a>
          <Button href="/#anfrage">Projekt anfragen</Button>
        </div>
        <MobileNav />
      </Container>
    </header>
  );
}
