"use client";

import { motion } from "motion/react";
import { Globe, MapPin, MousePointer2, Nfc } from "lucide-react";
import { HERO, CTA_LABEL } from "@/app/posicionamento/content";
import { CtaButton } from "./ui";
import { HeroMockups } from "./HeroMockups";

const STARS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 7) % 100,
  top: (i * 23 + 5) % 55,
  size: i % 4 === 0 ? 2 : 1,
  delay: (i % 7) * 0.6,
}));

const TRUST_ICONS = [MapPin, Globe, Nfc];

// Só desloca (sem opacidade 0): o texto já aparece no HTML do servidor,
// antes do JavaScript carregar. Importante para quem chega pelo anúncio.
const rise = (delay: number) => ({
  initial: { y: 18 },
  animate: { y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  return (
    <section id="topo" className="relative isolate overflow-hidden">
      {/* Fundo: céu azul-escuro que vira um arco de luz e clareia até o branco. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[1050px] sm:h-[980px]"
        style={{
          background:
            "linear-gradient(180deg, #02061c 0%, #041056 30%, #0b2fd6 52%, #4f86ff 66%, #b9d0ff 80%, #f4f7ff 94%)",
        }}
      />
      <div
        aria-hidden
        data-gsap="parallax"
        className="absolute left-1/2 top-[300px] -z-10 h-[600px] w-[1400px] -translate-x-1/2 rounded-[50%] opacity-80 blur-3xl sm:top-[330px]"
        style={{ background: "radial-gradient(closest-side, rgba(120,170,255,0.9), rgba(40,90,255,0.35) 55%, transparent)" }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[560px]">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="twinkle absolute rounded-full bg-white"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40">
        {/* Cursores decorativos, como alguém pesquisando a empresa. */}
        <CursorTag className="-left-16 top-[58%] hidden xl:flex" label="Seu próximo cliente" delay={1.2} />
        <CursorTag className="-right-20 top-[24%] hidden xl:flex" label="Pesquisando no Google…" delay={1.5} flip />

        <motion.div {...rise(0.1)} className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/90 backdrop-blur">
            {HERO.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          {...rise(0.2)}
          className="mx-auto mt-6 max-w-4xl text-balance font-display text-[34px] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl"
        >
          {HERO.headlineStart}{" "}
          <span className="bg-gradient-to-r from-[#a9c4ff] via-white to-[#a9c4ff] bg-clip-text italic text-transparent">
            {HERO.headlineEnd}
          </span>
        </motion.h1>

        <motion.p
          {...rise(0.35)}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg"
        >
          {HERO.sub}
        </motion.p>

        <motion.div {...rise(0.5)} className="mt-9 flex flex-col items-center gap-3">
          <CtaButton position="hero" variant="white" className="w-full max-w-xs sm:w-auto sm:max-w-none">
            {CTA_LABEL}
          </CtaButton>
          <p className="text-sm text-white/75">{HERO.micro}</p>
        </motion.div>
      </div>

      <HeroMockups />

      <motion.ul
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-14 flex max-w-5xl flex-col items-stretch gap-3 px-5 pb-6 sm:flex-row sm:items-stretch sm:justify-center sm:px-8"
      >
        {HERO.trust.map((t, i) => {
          const Icon = TRUST_ICONS[i];
          return (
            <li
              key={t}
              className="flex flex-1 items-center gap-3 rounded-2xl border border-[#e1e8f8] bg-white/90 px-4 py-3 text-left text-sm font-medium text-[#0a1440] shadow-[0_10px_30px_-20px_rgba(11,20,80,0.4)]"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#eef3ff] text-[#0b0ee8]">
                <Icon className="size-4" />
              </span>
              {t}
            </li>
          );
        })}
      </motion.ul>
    </section>
  );
}

function CursorTag({
  label,
  className,
  delay,
  flip = false,
}: {
  label: string;
  className: string;
  delay: number;
  flip?: boolean;
}) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        scale: { delay, duration: 0.6 },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`absolute items-start gap-1 ${flip ? "flex-row-reverse" : ""} ${className}`}
    >
      <MousePointer2 className={`size-5 fill-white/20 text-white ${flip ? "-scale-x-100" : ""}`} />
      <span className="mt-4 rounded-md border border-white/25 bg-[#0b1a7a]/60 px-2 py-1 text-[11px] font-medium text-white/90 backdrop-blur">
        {label}
      </span>
    </motion.div>
  );
}
