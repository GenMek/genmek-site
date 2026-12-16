"use client";

import { motion } from "motion/react";
import { ClipboardList, Rocket, Search, TrendingUp, Wrench } from "lucide-react";
import { PROCESS, CTA_LABEL } from "@/app/posicionamento/content";
import { Reveal, staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { CtaButton, SectionTitle } from "./ui";

const ICONS = [Search, ClipboardList, Wrench, Rocket, TrendingUp];

export function Process() {
  return (
    <section id="como-funciona" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTitle eyebrow="Como funciona" title={PROCESS.title} />
        </Reveal>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="relative mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <span
            aria-hidden
            className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-[repeating-linear-gradient(90deg,#9fbaff_0_6px,transparent_6px_12px)] lg:block"
          />
          {PROCESS.steps.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <motion.li key={s.name} variants={staggerItem} className="relative flex flex-col lg:items-center lg:text-center">
                <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-[#dbe5fb] bg-white text-[#0b0ee8] shadow-[0_12px_30px_-16px_rgba(11,14,232,0.5)]">
                  <Icon className="size-6" />
                  <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-[#0b0ee8] text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#0a1440]">{s.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4a5a7d]">{s.text}</p>
              </motion.li>
            );
          })}
        </motion.ol>

        <Reveal className="mt-16 flex flex-col items-center gap-5 text-center">
          <p className="font-display text-lg font-medium text-[#0a1440] sm:text-xl">{PROCESS.deadline}</p>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#4a5a7d]">{PROCESS.needs}</p>
          <CtaButton position="processo">{CTA_LABEL}</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
