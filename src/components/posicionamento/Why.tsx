"use client";

import { motion } from "motion/react";
import { Gauge, MapPin, Ruler } from "lucide-react";
import { WHY, PENDING } from "@/app/posicionamento/content";
import { Reveal, staggerContainer, staggerItem } from "@/components/ui/Reveal";
import { SectionTitle, card } from "./ui";

const ICONS = [Ruler, Gauge, MapPin];

export function Why() {
  return (
    <section id="por-que" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTitle eyebrow="Por que a GenMek" title={WHY.title} />
        </Reveal>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {WHY.items.map((it, i) => {
            const Icon = ICONS[i];
            return (
              <motion.li key={it.name} variants={staggerItem} className={`p-6 ${card}`}>
                <span className="grid size-10 place-items-center rounded-xl bg-[#eef3ff] text-[#0b0ee8]">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-[17px] font-semibold leading-snug text-[#0a1440]">{it.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4a5a7d]">{it.text}</p>
              </motion.li>
            );
          })}
        </motion.ul>

        {PENDING.prova && (
          <Reveal className={`mx-auto mt-6 max-w-3xl p-6 text-center text-[15px] leading-relaxed text-[#33415f] ${card}`}>
            {PENDING.prova}
          </Reveal>
        )}
      </div>
    </section>
  );
}
