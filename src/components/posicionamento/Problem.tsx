"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { CircleHelp, Search, X } from "lucide-react";
import { PROBLEM } from "@/app/posicionamento/content";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, card } from "./ui";

export function Problem() {
  return (
    <section id="problema" className="relative py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>O problema</Eyebrow>
          <h2 className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-[#0a1440] sm:text-[44px]">
            {PROBLEM.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#4a5a7d]">{PROBLEM.intro}</p>
          <p className="mt-2 text-lg font-semibold text-[#0a1440]">{PROBLEM.question}</p>
        </Reveal>

        <Reveal from="left">
          <SearchDemo />
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-16 max-w-3xl px-5 text-center sm:px-8">
        <p className="text-pretty text-lg leading-relaxed text-[#4a5a7d] sm:text-xl">{PROBLEM.outcome}</p>
        <p className="mt-10 text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-[#0a1440] sm:text-5xl">
          {PROBLEM.turn[0]}{" "}
          <span className="bg-gradient-to-r from-[#0b0ee8] to-[#3d8bff] bg-clip-text text-transparent">
            {PROBLEM.turn[1]}
          </span>
        </p>
      </Reveal>

      <div className="mx-auto mt-20 grid max-w-6xl gap-5 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className={`p-7 sm:p-9 ${card}`}>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0a1440]">{PROBLEM.test.title}</h3>
          <p className="mt-3 text-[16px] font-medium leading-relaxed text-[#33415f]">{PROBLEM.test.intro}</p>
          <ul className="mt-6 space-y-3">
            {PROBLEM.test.questions.map((q) => (
              <li key={q} className="flex gap-3 text-[15px] leading-relaxed text-[#33415f]">
                <CircleHelp className="mt-0.5 size-5 shrink-0 text-[#0b0ee8]" />
                {q}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl bg-[#fff7f7] p-4 text-[15px] font-semibold text-[#8a2b2f] ring-1 ring-[#fde2e2]">
            {PROBLEM.test.outcome}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#050b2e] via-[#0b1f8f] to-[#1747ff] p-7 text-white shadow-[0_30px_60px_-30px_rgba(5,11,46,0.7)] sm:p-9">
          <div aria-hidden className="absolute -right-20 -top-20 size-64 rounded-full bg-[#4f86ff]/40 blur-3xl" />
          <div className="relative">
            <h3 className="font-display text-2xl font-semibold tracking-tight">{PROBLEM.calc.title}</h3>
            <CalcFields />

          </div>
        </Reveal>
      </div>
    </section>
  );
}

const QUERY = "sua empresa em Campo Grande";

/**
 * Simula alguém digitando a busca e os resultados ruins aparecendo, em loop.
 * Os itens reservam espaço desde o início (só mudam a opacidade), então o layout não pula.
 */
function SearchDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [typed, setTyped] = useState(QUERY.length); // sem JS/antes de entrar na tela, mostra completo
  const [shown, setShown] = useState(PROBLEM.findings.length);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));

    const run = () => {
      setTyped(0);
      setShown(0);
      let t = 500;
      for (let i = 1; i <= QUERY.length; i++) {
        t += 55 + (i % 4 === 0 ? 45 : 0);
        at(t, () => setTyped(i));
      }
      t += 600; // "Enter"
      PROBLEM.findings.forEach((_, i) => {
        t += 650;
        at(t, () => setShown(i + 1));
      });
      at(t + 4500, run);
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const typing = typed < QUERY.length;

  return (
    <div ref={ref} className={`relative p-5 sm:p-7 ${card}`}>
      <div className="flex items-center gap-3 rounded-full border border-[#e1e8f8] bg-[#f6f8ff] px-4 py-3 text-sm text-[#4a5a7d]">
        <Search className="size-4 shrink-0 text-[#0b0ee8]" />
        <span className="min-h-5" aria-label={QUERY}>
          {QUERY.slice(0, typed)}
          <span aria-hidden className={`ml-px inline-block h-4 w-px translate-y-0.5 bg-[#0b0ee8] ${typing ? "" : "animate-pulse"}`} />
        </span>
      </div>
      <ul className="mt-5 space-y-3">
        {PROBLEM.findings.map((f, i) => (
          <motion.li
            key={f}
            animate={i < shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 rounded-2xl border border-[#fde2e2] bg-[#fff7f7] px-4 py-3.5 text-[15px] text-[#3a2a33]"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ffe1e1] text-[#e5484d]">
              <X className="size-4" strokeWidth={2.5} />
            </span>
            {f}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Mantém só dígitos (limite de 7, para o cálculo não estourar). */
const onlyDigits = (v: string) => v.replace(/\D/g, "").slice(0, 7);
const toNumber = (v: string) => Number(v) || 0;

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function CalcFields() {
  const [valor, setValor] = useState("");
  const [qtd, setQtd] = useState("");
  const month = toNumber(valor) * toNumber(qtd);
  const field =
    "mt-2 flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 ring-1 ring-white/20 focus-within:ring-white/60";
  const input = "w-full bg-transparent text-lg font-semibold text-white outline-none placeholder:text-white/30";

  return (
    <>
      <label className="mt-6 block text-[15px] leading-relaxed text-white/90">
        {PROBLEM.calc.q1}
        <span className={field}>
          <span className="text-white/70">R$</span>
          <input value={valor} onChange={(e) => setValor(onlyDigits(e.target.value))} inputMode="numeric" pattern="[0-9]*" className={input} placeholder="0" />
        </span>
      </label>
      <label className="mt-5 block text-[15px] leading-relaxed text-white/90">
        {PROBLEM.calc.q2}
        <span className={field}>
          <input value={qtd} onChange={(e) => setQtd(onlyDigits(e.target.value))} inputMode="numeric" pattern="[0-9]*" className={input} placeholder="0" />
        </span>
      </label>

      <div className="mt-6 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20" aria-live="polite">
        {month > 0 ? (
          <>
            <p className="text-sm text-white/75">Em um mês, isso representa</p>
            <p className="mt-1 font-display text-4xl font-semibold tracking-tight">{brl(month)}</p>
            <p className="mt-1 text-sm text-white/75">
              Em um ano: <strong className="text-white">{brl(month * 12)}</strong>
            </p>
          </>
        ) : (
          <p className="text-sm text-white/70">Preencha os dois campos para ver quanto isso pode estar custando por mês.</p>
        )}
        <p className="mt-4 text-[15px] font-semibold text-[#b9d0ff]">{PROBLEM.calc.outcome}</p>
      </div>
    </>
  );
}
