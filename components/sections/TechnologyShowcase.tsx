"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";

const stages = [
  "Effizient geplant",
  "Leise im Betrieb",
  "Sauber integriert",
  "Zukunftssicher modernisiert",
];
const annotations = [
  { label: "PLANUNG", left: "15%", top: "23%", at: 0 },
  { label: "EINHEIT", left: "54%", top: "42%", at: 0.24 },
  { label: "INTEGRATION", left: "25%", top: "68%", at: 0.48 },
  { label: "BETRIEB", left: "64%", top: "75%", at: 0.72 },
];

export function TechnologyShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let disposed = false;
    let frame: number | null = null;
    let revertContext: (() => void) | undefined;

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      // Strict Mode can clean up this effect while these imports are resolving.
      // Do not let a stale effect create a pin-spacer after React has unmounted it.
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const media = gsap.matchMedia();
        media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          const trigger = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=170%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (frame !== null) cancelAnimationFrame(frame);
              frame = requestAnimationFrame(() => {
                if (!disposed) setProgress(self.progress);
              });
            },
          });
          return () => trigger.kill();
        });
        return () => media.revert();
      }, section);

      revertContext = () => context.revert();
      if (disposed) revertContext();
    };

    void setup();
    return () => {
      disposed = true;
      if (frame !== null) cancelAnimationFrame(frame);
      revertContext?.();
    };
  }, []);

  const active = Math.min(stages.length - 1, Math.floor(progress * stages.length));
  return (
    <section ref={sectionRef} className="overflow-hidden bg-[var(--dark)] py-20 text-white sm:py-24">
      <Container className="grid min-h-[70svh] items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow text-[#c8e64b]">Moderne Gebäudetechnik</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-6xl">
            Technik, die perfekt zusammenspielt.
          </h2>
          <div className="mt-10 grid gap-4">
            {stages.map((stage, index) => (
              <p key={stage} className={`border-l pl-4 text-base transition-all duration-500 ${index === active ? "border-[var(--accent)] text-white" : "border-white/20 text-white/45"}`}>
                <span className="mr-3 text-xs font-bold tracking-widest">0{index + 1}</span>
                {stage}
              </p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-[#d9ddd4]">
          <Image src="/images/services/heat-pump-placeholder.webp" alt="Ersetzbares Platzhalterbild einer Heizungsanlage" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-300" style={{ transform: `scale(${1 + progress * 0.045})` }} />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(200,230,75,.28),transparent_42%)]" />
          <div aria-hidden="true" className="absolute inset-0 text-[10px] font-bold tracking-[.12em] text-white">
            {annotations.map((item) => {
              const visible = progress >= item.at;
              return <div key={item.label} className="absolute transition-all duration-500" style={{ left: item.left, top: item.top, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)" }}><span className="inline-flex rounded bg-[#17221d]/75 px-2 py-1">{item.label}</span><i className="ml-2 inline-block h-px w-16 origin-left bg-[var(--accent)] align-middle" style={{ transform: `scaleX(${visible ? 1 : 0})` }} /></div>;
            })}
          </div>
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/50 pt-3 text-xs font-bold tracking-[.12em] text-white"><span>SYSTEMÜBERSICHT</span><span>{Math.round(progress * 100).toString().padStart(2, "0")} / 100</span></div>
        </div>
      </Container>
    </section>
  );
}
