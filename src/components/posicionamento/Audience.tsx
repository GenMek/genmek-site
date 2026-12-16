"use client";

import { CircleCheck, CircleX } from "lucide-react";
import { AUDIENCE } from "@/app/posicionamento/content";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "./ui";

export function Audience() {
  return (
    <section id="para-quem" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#050b2e] via-[#0b1f8f] to-[#1747ff] p-7 text-white shadow-[0_30px_60px_-30px_rgba(5,11,46,0.7)] sm:p-10">
            <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-[#4f86ff]/40 blur-3xl" />
            <div className="relative">
              <Eyebrow dark>Para quem é</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{AUDIENCE.title}</h2>
              <ul className="mt-8 space-y-4">
                {AUDIENCE.yes.map((y) => (
                  <li key={y} className="flex gap-3 text-[16px] leading-relaxed text-white/90">
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-[#9fd8ff]" />
                    {y}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-dashed border-[#cdd8f2] bg-white/60 p-7 sm:p-10">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0a1440]">{AUDIENCE.noTitle}</h3>
            <ul className="mt-8 space-y-4">
              {AUDIENCE.no.map((n) => (
                <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-[#4a5a7d]">
                  <CircleX className="mt-0.5 size-5 shrink-0 text-[#9aa6c2]" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
