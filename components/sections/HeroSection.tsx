"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const move = (event: MouseEvent) => {
      if (!media.matches || !imageRef.current) return;
      imageRef.current.style.transform = `scale(1.02) translate(${(event.clientX / innerWidth - 0.5) * 1.2}%, ${(event.clientY / innerHeight - 0.5) * 1.2}%)`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[var(--dark)] pb-14 pt-32 text-white sm:min-h-[96svh] sm:pb-20">
      <Image
        src="/images/hero/remagen-heat-pump-hero.png"
        alt="Modernes Wohnhaus mit integrierter Wärmepumpe"
        fill
        priority
        sizes="100vw"
        ref={imageRef}
        className="hero-image -z-20 object-cover object-center transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17221d]/72 via-[#17221d]/37 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[#17221d]/58 to-transparent" />
      <Container>
        <div className="max-w-4xl">
          <p className="hero-copy eyebrow text-[10px] tracking-[.1em] text-[#d8e8c6] sm:text-[.7rem] sm:tracking-[.15em]"><span className="sm:hidden">SHK aus Remagen</span><span className="hidden sm:inline">Sanitär · Heizung · Klima aus Remagen</span></p>
          <h1 className="mt-5 max-w-[22rem] text-[clamp(2.3rem,10vw,3rem)] font-semibold tracking-[-0.065em] text-balance sm:max-w-4xl sm:text-6xl lg:text-8xl">
            <span className="hero-line block">Moderne Wärme-<br className="sm:hidden" /> und Badlösungen</span>
            <span className="hero-line block">für Ihr Zuhause.</span>
          </h1>
          <p className="hero-copy mt-7 max-w-[21rem] text-lg leading-8 text-white/88 sm:max-w-xl">
            Krahe begleitet Sie von der persönlichen Beratung über die Planung bis zur fachgerechten Umsetzung und Betreuung Ihrer Anlage.
          </p>
          <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#anfrage" className="w-full bg-[var(--accent)] text-[var(--dark)] hover:bg-[#d8f560] sm:w-auto">Projekt anfragen</Button>
            <Button href="/#leistungen" variant="secondary" className="w-full sm:w-auto">Leistungen ansehen</Button>
          </div>
        </div>
        <div className="hero-copy mt-12 max-w-xs border-l border-white/45 pl-5 text-sm leading-6 text-white/90 sm:absolute sm:bottom-20 sm:right-8">
          <strong className="block text-base">Seit über 80 Jahren in Remagen</strong>
          Persönliche Beratung<br />Heizung · Sanitär · Klima
        </div>
        <a href="#leistungen" className="hero-copy absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-bold tracking-[.14em] uppercase text-white/85 sm:inline-flex" aria-label="Zu den Leistungen">
          Scrollen <ArrowDown size={15} />
        </a>
      </Container>
    </section>
  );
}
