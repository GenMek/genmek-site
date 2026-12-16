"use client";

import { Check, Clock, CreditCard, Globe, Percent, RefreshCw } from "lucide-react";
import { OFFER, PENDING, CTA_LABEL } from "@/app/posicionamento/content";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButton, SectionTitle, card } from "./ui";

const ICONS = { card: CreditCard, percent: Percent, clock: Clock, refresh: RefreshCw, globe: Globe };

export function Offer() {
  return (
    <section id="opcoes" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionTitle eyebrow="Opções" title={OFFER.title} />
        </Reveal>

        <Reveal className="mt-14 grid gap-5 md:grid-cols-3 md:items-stretch">
          {OFFER.plans.map((p) => (
            <article
              key={p.name}
              data-gsap="plan"
              className={
                p.featured
                  ? "relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#050b2e] via-[#0b1f8f] to-[#1747ff] p-7 text-white shadow-[0_30px_60px_-25px_rgba(11,14,232,0.6)]"
                  : `flex flex-col p-7 ${card}`
              }
            >
              {p.featured && (
                <div aria-hidden className="absolute -bottom-24 -right-20 size-64 rounded-full bg-[#6d9bff]/40 blur-3xl" />
              )}
              <div className="relative h-6">
                {p.featured && (
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-[#0b0ee8]">
                    Recomendado
                  </span>
                )}
              </div>
              <h3 className={`relative font-display text-xl font-semibold mt-4 ${p.featured ? "" : "text-[#0a1440]"}`}>{p.name}</h3>
              <p className={`relative mt-2 text-[15px] font-medium ${p.featured ? "text-white/85" : "text-[#4a5a7d]"}`}>{p.tag}</p>
              <ul className="relative mt-6 flex-1 space-y-3">
                {p.items.map((i) => (
                  <li key={i} className={`flex items-start gap-2.5 text-[15px] leading-snug ${p.featured ? "text-white" : "text-[#0a1440]"}`}>
                    <span data-gsap="check" className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${p.featured ? "bg-white text-[#0b0ee8]" : "bg-[#0b0ee8] text-white"}`}>
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
              <div className="relative mt-8">
                <CtaButton
                  position={`plano-${p.name.toLowerCase()}`}
                  variant={p.featured ? "white" : "primary"}
                  message={`Oi! Quero o plano ${p.name}.`}
                  className="w-full"
                >
                  {p.cta}
                </CtaButton>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-5xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#8a98b8]">{OFFER.allPlansLabel}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {OFFER.allPlans.map((i) => {
              const Icon = ICONS[i.icon];
              return (
                <li key={i.title} data-gsap="tile" className={`flex flex-col items-center p-5 text-center ${card}`}>
                  <span data-gsap="tile-icon" className="grid size-11 place-items-center rounded-2xl bg-[#eef2ff] text-[#0b0ee8]">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-4 font-display text-[17px] font-semibold leading-tight text-[#0a1440]">{i.title}</p>
                  <p className="mt-1 text-sm leading-snug text-[#4a5a7d]">{i.text}</p>
                </li>
              );
            })}
          </ul>

          <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center text-center">
            <p className="text-pretty text-[15px] leading-relaxed text-[#4a5a7d]">{OFFER.calc}</p>
            {PENDING.urgencia && <p className="mt-4 text-sm font-semibold text-[#0b0ee8]">{PENDING.urgencia}</p>}
            <div className="mt-6 flex flex-col items-center gap-3">
              <CtaButton position="oferta">{CTA_LABEL}</CtaButton>
              <p className="text-xs text-[#6b7a99]">{OFFER.micro}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
