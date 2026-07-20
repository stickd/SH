"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { company } from "@/content/company";
import { navigation } from "@/content/navigation";

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => media.matches && setOpen(false);
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const toggleButton = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const focusFirst = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFirst);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      document.removeEventListener("keydown", onKeyDown);
      window.requestAnimationFrame(() => toggleButton?.focus());
    };
  }, [open]);

  return (
    <div className="flex items-center xl:hidden">
      <button ref={toggleRef} type="button" onClick={() => setOpen((value) => !value)} className={`fixed right-5 top-[max(.875rem,env(safe-area-inset-top))] z-[110] grid size-11 place-items-center rounded-full border border-[var(--dark)] bg-[var(--accent)] text-[var(--dark)] shadow-[0_4px_16px_rgba(20,32,31,.18)] transition-transform duration-300 hover:scale-[1.03] ${open ? "scale-[.96]" : ""}`} aria-label={open ? "Menü schließen" : "Menü öffnen"} aria-expanded={open} aria-controls={menuId}>
        <span className="relative block size-5" aria-hidden="true">
          <motion.i className="absolute left-0 top-[4px] h-px w-5 bg-current" animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25, ease: "easeOut" }} />
          <motion.i className="absolute left-0 top-[9px] h-px w-5 bg-current" animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.3 : 1 }} transition={{ duration: 0.18 }} />
          <motion.i className="absolute left-0 top-[14px] h-px w-5 bg-current" animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.25, ease: "easeOut" }} />
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div ref={dialogRef} id={menuId} role="dialog" aria-modal="true" aria-label="Mobile Navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[100] h-[100dvh] overflow-y-auto overscroll-contain bg-[var(--background)] px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] text-[var(--dark)]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }} className="mx-auto flex min-h-[calc(100dvh-3rem)] max-w-2xl flex-col">
              <div className="flex items-center justify-between"><span className="text-lg font-bold tracking-[-.04em]">Krahe <span className="text-sm font-medium text-[var(--foreground-muted)]">Sanitär & Heizung</span></span><button ref={closeRef} type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-[var(--border)]" aria-label="Menü schließen"><X size={20} /></button></div>
              <nav className="mt-12 grid gap-1" aria-label="Hauptnavigation">
                {navigation.map((item, index) => <motion.div key={item.href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}><Link onClick={() => setOpen(false)} href={item.href} className="flex items-center justify-between border-b border-[var(--border)] py-5 text-[clamp(2.1rem,11vw,4rem)] font-semibold leading-none tracking-[-.06em]"><span>{item.label}</span><span className="text-sm font-bold tracking-normal text-[var(--primary)]">0{index + 1}</span></Link></motion.div>)}
              </nav>
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42, duration: 0.42 }} className="mt-auto pt-10"><p className="mb-3 text-xs font-bold tracking-[.12em] text-[var(--foreground-muted)] uppercase">Remagen und Umgebung</p><Link onClick={() => setOpen(false)} href="/#anfrage" className="flex min-h-14 items-center justify-between rounded-full bg-[var(--accent)] px-6 text-base font-bold text-[var(--dark)]">Projekt anfragen <ArrowUpRight size={19} /></Link><a href={company.phoneHref} className="mt-5 flex min-h-11 items-center gap-3 text-sm font-semibold text-[var(--foreground)]"><Phone size={17} className="text-[var(--primary)]" />{company.phoneDisplay}</a></motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
