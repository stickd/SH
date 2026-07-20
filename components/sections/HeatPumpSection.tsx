"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const points = [
  ["Gebäude verstehen", "Wir schauen auf die Voraussetzungen vor Ort und sprechen über das, was Ihnen wichtig ist."],
  ["Passend planen", "Die Komponenten werden als System gedacht – nicht als Einzelteile."],
  ["Sorgfältig integrieren", "Wir achten auf eine saubere Umsetzung und eine verständliche Übergabe."],
];

export function HeatPumpSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(Number(entry.target.getAttribute("data-step")))), { threshold: .6 });
    ref.current?.querySelectorAll("[data-step]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <section id="waermepumpen" ref={ref} className="py-24 sm:py-32"><Container className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-20"><div className="lg:py-16"><p className="eyebrow text-[var(--primary)]">Wärmepumpen</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">Wärme, die zu Ihrem Gebäude passt.</h2><p className="mt-6 max-w-lg text-lg leading-8 text-[var(--foreground-muted)]">Eine Wärmepumpe ist Teil eines größeren Ganzen. Wir beraten, planen und integrieren die Anlage mit Blick auf Ihr Gebäude.</p><div className="mt-12 grid gap-16">{points.map(([title, text], index) => <article key={title} data-step={index} className={`transition-opacity duration-500 ${active === index ? "opacity-100" : "opacity-40"}`}><span className="text-sm font-bold text-[var(--primary)]">0{index + 1}</span><h3 className="mt-2 text-2xl font-semibold tracking-[-.04em]">{title}</h3><p className="mt-3 max-w-md leading-7 text-[var(--foreground-muted)]">{text}</p></article>)}</div><div className="mt-12"><Button href="/#anfrage">Wärmepumpen-Beratung anfragen</Button></div></div><div className="relative min-h-[32rem] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface-muted)] lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)]"><Image src="/images/services/heat-pump-placeholder.webp" alt="Ersetzbares Platzhalterbild einer Wärmepumpenanlage" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#17221d]/45 to-transparent" />{[["35%","29%"],["66%","48%"],["45%","72%"]].map(([left, top], index) => <span key={left} aria-hidden="true" className={`absolute size-3 rounded-full border-2 border-white bg-[var(--accent)] transition-transform duration-500 ${active === index ? "scale-150" : "scale-100"}`} style={{ left, top }} />)}<p className="absolute bottom-6 left-6 right-6 text-sm font-medium text-white">Technik wird verständlich, wenn Planung, Gebäude und Nutzung zusammenkommen.</p></div></Container></section>;
}
