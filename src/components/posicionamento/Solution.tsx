"use client";

import { motion } from "motion/react";
import { Globe, MapPin, Nfc } from "lucide-react";
import { SOLUTION } from "@/app/posicionamento/content";
import { Reveal, staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { SectionTitle, card } from "./ui";

const ICONS = [MapPin, Globe, Nfc];

export function Solution() {
  return (
    <section id="estrutura" className="relative scroll-mt-20 overflow-hidden py-16 sm:py-24">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-full"
        style={{ background: "linear-gradient(180deg, transparent, #e9f0ff 35%, #e9f0ff 70%, transparent)" }}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTitle eyebrow="A solução" title={SOLUTION.title} text={SOLUTION.text} />
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-5 md:grid-cols-3 md:items-stretch"
        >
          {SOLUTION.pillars.map((p, i) => {
            const Icon = ICONS[i];
            const featured = i === 1;
            return (
              <motion.article
                key={p.title}
                variants={staggerItem}
                className={
                  featured
                    ? "relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1a7a] via-[#1235f0] to-[#4f86ff] p-7 text-white shadow-[0_30px_60px_-25px_rgba(11,14,232,0.6)] md:-my-4 md:py-11"
                    : `relative p-7 ${card}`
                }
              >
                {featured && <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-white/15 blur-3xl" />}
                <div className="relative flex items-center gap-3">
                  <span
                    data-gsap="pillar-icon"
                    className={`grid size-11 place-items-center rounded-2xl ${
                      featured ? "bg-white/15 text-white ring-1 ring-white/30" : "bg-[#eef3ff] text-[#0b0ee8]"
                    }`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className={`font-display text-sm font-semibold ${featured ? "text-white/70" : "text-[#8a98b8]"}`}>
                    0{i + 1}
                  </span>
                </div>
                <h3 className={`relative mt-6 font-display text-xl font-semibold leading-snug ${featured ? "" : "text-[#0a1440]"}`}>
                  {p.title}
                </h3>
                <p className={`relative mt-2 text-[15px] leading-relaxed ${featured ? "text-white/85" : "text-[#4a5a7d]"}`}>
                  {p.lead}
                </p>
                <p
                  className={`relative mt-5 rounded-2xl p-4 text-[14px] leading-relaxed ${
                    featured ? "bg-white/10 text-white/95 ring-1 ring-white/15" : "bg-[#eef3ff] text-[#33415f]"
                  }`}
                >
                  <strong className={featured ? "text-white" : "text-[#0b0ee8]"}>{SOLUTION.changeLabel}</strong> {p.change}
                </p>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Como os três se conectam */}
        <Reveal className={`mt-24 p-6 sm:p-10 ${card}`}>
          <h3 className="text-center font-display text-2xl font-semibold tracking-tight text-[#0a1440] sm:text-3xl">
            {SOLUTION.flowTitle}
          </h3>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            <span
              aria-hidden
              data-gsap="flow-line"
              className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-[#0b0ee8] to-[#9fbaff] md:left-[12.5%] md:right-[12.5%] md:h-px md:w-auto md:bg-gradient-to-r"
            />
            {SOLUTION.flow.map((step, i) => (
              <li key={step} data-gsap="flow-item" className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-[#0b0ee8] font-display text-sm font-semibold text-white ring-[6px] ring-white">
                  {i + 1}
                </span>
                <p className="pt-2 text-[15px] leading-relaxed text-[#33415f] md:pt-0">{step}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
