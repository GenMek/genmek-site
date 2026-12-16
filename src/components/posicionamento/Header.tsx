"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { CtaButton } from "./ui";

const NAV = [
  { href: "#estrutura", label: "A estrutura" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#opcoes", label: "Opções" },
  { href: "#perguntas", label: "Perguntas" },
];

/** Cabeçalho mínimo: só marca + um botão. Página com um único objetivo. */
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/60 bg-white/85 py-1.5 pl-1.5 pr-1.5 shadow-[0_10px_40px_-15px_rgba(5,11,46,0.45)] backdrop-blur-xl">
        <a href="#topo" className="flex items-center gap-2.5" aria-label="GenMek, voltar ao topo">
          <span className="grid size-9 place-items-center overflow-hidden rounded-full bg-[#050b2e]">
            <Image src="/image/logo-transparente-genmek.png" alt="" width={36} height={36} />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-tight text-[#0a1440]">
            Gen<span className="text-[#0b0ee8]">Mek</span>
          </span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Seções da página" className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-[#33415f] transition-colors hover:bg-[#eef3ff] hover:text-[#0b0ee8]"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <CtaButton position="header" className="!px-5 !py-2.5 !text-[13px] sm:!text-sm">
            Diagnóstico grátis
          </CtaButton>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-10 place-items-center rounded-full text-[#0a1440] transition-colors hover:bg-[#eef3ff] md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Seções da página"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 flex max-w-5xl flex-col rounded-3xl border border-white/60 bg-white/95 p-2 shadow-[0_10px_40px_-15px_rgba(5,11,46,0.45)] backdrop-blur-xl md:hidden"
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-[15px] font-medium text-[#33415f] hover:bg-[#eef3ff] hover:text-[#0b0ee8]"
              >
                {n.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
