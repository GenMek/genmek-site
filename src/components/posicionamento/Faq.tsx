"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { FAQ } from "@/app/posicionamento/content";
import { Reveal } from "@/components/ui/Reveal";
import { track } from "@/lib/track";
import { SectionTitle } from "./ui";

export function Faq() {
  // Perguntas sem resposta confirmada (null) ficam fora da página.
  const items = FAQ.filter((f): f is { q: string; a: string } => Boolean(f.a));
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="perguntas" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" />
        </Reveal>
        <Reveal className="mt-12 space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? "border-[#9fbaff] shadow-[0_20px_40px_-30px_rgba(11,14,232,0.5)]" : "border-[#e1e8f8]"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      if (!isOpen) track("faq_open", { question: f.q });
                      setOpen(isOpen ? null : i);
                    }}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[16px] font-semibold text-[#0a1440] sm:px-6 sm:py-5"
                  >
                    {f.q}
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-[#0b0ee8] text-white" : "bg-[#eef3ff] text-[#0b0ee8]"
                      }`}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-[#4a5a7d] sm:px-6">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
