"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { company } from "@/content/company";
import { navigation } from "@/content/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-2 lg:hidden">
      <a
        href={company.phoneHref}
        className="grid size-11 place-items-center rounded-full border bg-white"
        aria-label={`${company.phoneDisplay} anrufen`}
      >
        <Phone size={18} />
      </a>
      <button
        type="button"
        className="grid size-11 place-items-center rounded-full bg-[var(--dark)] text-white"
        aria-label="Menü öffnen"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu size={20} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--dark)] p-6 text-white"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold">Krahe Sanitär & Heizung</span>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full border border-white/30"
                onClick={() => setOpen(false)}
                aria-label="Menü schließen"
              >
                <X />
              </button>
            </div>
            <nav className="mt-20 grid gap-6" aria-label="Mobile Navigation">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  onClick={() => setOpen(false)}
                  href={item.href}
                  className="text-3xl font-semibold tracking-[-0.04em]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                onClick={() => setOpen(false)}
                href="/#anfrage"
                className="mt-4 text-xl font-bold text-[#b8d8d3]"
              >
                Projekt anfragen
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
