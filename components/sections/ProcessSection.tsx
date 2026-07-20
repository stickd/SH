"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [["01", "Anfrage", "Sie schildern Ihr Vorhaben über das Formular oder telefonisch."], ["02", "Beratung", "Wir besprechen Objekt, Anforderungen und mögliche Lösungen."], ["03", "Planung", "Für Ihr Vorhaben entsteht eine technisch passende Konzeption."], ["04", "Umsetzung", "Die vereinbarte Lösung wird fachgerecht umgesetzt."], ["05", "Betreuung & Service", "Wir bleiben auch nach der Umsetzung Ihr Ansprechpartner."]];
export function ProcessSection() {
  const [active, setActive] = useState(0); const ref = useRef<HTMLOListElement>(null);
  useEffect(() => { const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number(entry.target.getAttribute("data-index")))), { threshold:.65 }); ref.current?.querySelectorAll("li").forEach((el) => observer.observe(el)); return () => observer.disconnect(); }, []);
  return <section className="py-24 sm:py-32"><Container><SectionHeading eyebrow="So läuft Ihr Projekt ab" title="Klar begleitet – vom ersten Gespräch bis zur Umsetzung" /><ol ref={ref} className="relative mt-14 grid gap-2 before:absolute before:bottom-7 before:left-[1.7rem] before:top-7 before:w-px before:bg-[var(--border)] md:grid-cols-5 md:before:bottom-auto md:before:left-7 md:before:right-7 md:before:top-[1.75rem] md:before:h-px md:before:w-auto">{steps.map(([number,title,text], index) => <li key={number} data-index={index} className={`relative px-12 py-7 transition-opacity duration-500 md:px-0 md:pt-16 ${active === index ? "opacity-100" : "opacity-45"}`}><span className={`absolute left-5 top-7 grid size-4 -translate-x-1/2 place-items-center rounded-full border-4 bg-[var(--background)] md:left-7 md:top-[1.75rem] ${active === index ? "border-[var(--accent)]" : "border-[var(--border)]"}`} /><span className="text-5xl font-semibold tracking-[-.08em] text-[var(--primary)]">{number}</span><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-[var(--foreground-muted)]">{text}</p></li>)}</ol></Container></section>;
}
