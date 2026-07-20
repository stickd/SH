"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { company } from "@/content/company";
import { navigation } from "@/content/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <a href={company.phoneHref} className="grid size-11 place-items-center rounded-full border border-white/30 bg-white text-[var(--dark)]" aria-label={`${company.phoneDisplay} anrufen`}><Phone size={18} /></a>
      <button type="button" onClick={() => setOpen((value) => !value)} className={`relative z-[110] grid size-11 place-items-center rounded-full transition-colors duration-300 ${open ? "bg-white text-[var(--dark)]" : "bg-[var(--dark)] text-white"}`} aria-label={open ? "Menü schließen" : "Menü öffnen"} aria-expanded={open} aria-controls={menuId}>
        <span className="relative block size-5" aria-hidden="true">
          <motion.i className="absolute left-0 top-[4px] h-px w-5 bg-current" animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25, ease: "easeOut" }} />
          <motion.i className="absolute left-0 top-[9px] h-px w-5 bg-current" animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.3 : 1 }} transition={{ duration: 0.18 }} />
          <motion.i className="absolute left-0 top-[14px] h-px w-5 bg-current" animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25, ease: "easeOut" }} />
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id={menuId} role="dialog" aria-modal="true" aria-label="Mobile Navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.24 }} className="fixed inset-0 z-[100] overflow-y-auto bg-[var(--dark)] px-6 pb-8 pt-6 text-white">
            <div className="mx-auto flex min-h-[calc(100svh-3rem)] max-w-2xl flex-col">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold tracking-[-.04em]">Krahe <span className="text-sm font-medium text-white/55">Sanitär & Heizung</span></span>
                <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-white/30" aria-label="Menü schließen"><X size={20} /></button>
              </div>
              <motion.nav initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } } }} className="mt-14 grid gap-1" aria-label="Hauptnavigation">
                {navigation.map((item, index) => (
                  <motion.div key={item.href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.12 + index * 0.09, ease: [0.16, 1, 0.3, 1] }}>
                    <Link onClick={() => setOpen(false)} href={item.href} className="flex items-center justify-between border-b border-white/15 py-5 text-[clamp(2.1rem,11vw,4rem)] font-semibold leading-none tracking-[-.06em]"><span>{item.label}</span><span className="text-sm font-bold tracking-normal text-[#c8e64b]">0{index + 1}</span></Link>
                  </motion.div>
                ))}
              </motion.nav>
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.45 }} className="mt-auto pt-10">
                <Link onClick={() => setOpen(false)} href="/#anfrage" className="flex min-h-14 items-center justify-between rounded-full bg-[var(--accent)] px-6 text-base font-bold text-[var(--dark)]">Projekt anfragen <ArrowUpRight size={19} /></Link>
                <a href={company.phoneHref} className="mt-5 flex items-center gap-3 text-sm font-semibold text-white/75"><Phone size={17} className="text-[#c8e64b]" />{company.phoneDisplay}</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
