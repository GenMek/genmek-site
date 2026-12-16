"use client";

import { motion } from "motion/react";
import {
  Globe,
  MapPin,
  MessageCircle,
  Navigation,
  Nfc,
  Phone,
  Star,
} from "lucide-react";

/**
 * Ilustração dos três pilares (perfil no Google, site e plaquinha NFC).
 * É genérica ("Sua Empresa") e não mostra números ou avaliações reais.
 */
export function HeroMockups() {
  return (
    <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-end gap-5 px-5 sm:px-8 md:grid-cols-[1fr_1.25fr_1fr] md:gap-6">
      <Float delay={0.15} y={10} className="hidden md:order-1 md:mb-8 md:block">
        <GoogleCard />
      </Float>
      <Float delay={0} y={14} className="md:order-2">
        <SiteCard />
      </Float>
      <Float delay={0.3} y={10} className="hidden md:order-3 md:mb-14 md:block">
        <PlaqueCard />
      </Float>
    </div>
  );
}

function Float({
  children,
  delay,
  y,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  y: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ y: 40 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, delay: 0.5 + delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -y, 0] }}
        transition={{ duration: 6 + delay * 4, repeat: Infinity, ease: "easeInOut", delay: delay * 3 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const glass =
  "rounded-[22px] border border-white/70 bg-white/80 shadow-[0_30px_60px_-25px_rgba(10,30,120,0.45)] backdrop-blur-xl";

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute -top-3 left-4 rounded-full bg-[#0b0ee8] px-2.5 py-1 text-[11px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(11,14,232,0.8)]">
      {children}
    </span>
  );
}

function GoogleCard() {
  return (
    <div className={`relative p-4 ${glass}`}>
      <Label>Perfil no Google</Label>
      <div className="mt-2 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#3d5afe] to-[#0b0ee8] font-display text-sm font-bold text-white">
          SE
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-[15px] font-semibold text-[#0a1440]">Sua Empresa</p>
          <div className="mt-0.5 flex items-center gap-0.5 text-[#f5b300]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3 fill-current" />
            ))}
          </div>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-[#5b6b8c]">
            <MapPin className="size-3" /> Campo Grande, MS
          </p>
        </div>
      </div>
      <p className="mt-3 text-[11px] font-medium text-[#13a35a]">
        Aberto agora <span className="text-[#5b6b8c]">· Fecha às 18h</span>
      </p>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {[
          { i: Phone, t: "Ligar" },
          { i: Navigation, t: "Rotas" },
          { i: Globe, t: "Site" },
          { i: MessageCircle, t: "Chat" },
        ].map(({ i: Icon, t }) => (
          <span key={t} className="flex flex-col items-center gap-1 rounded-xl bg-[#eef3ff] py-2 text-[10px] font-medium text-[#0b0ee8]">
            <Icon className="size-3.5" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function SiteCard() {
  return (
    <div className={`relative overflow-hidden ${glass} !rounded-[26px]`}>
      <div className="flex items-center gap-2 border-b border-[#e6ecfa] px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff6b6b]" />
          <span className="size-2.5 rounded-full bg-[#ffc94d]" />
          <span className="size-2.5 rounded-full bg-[#3ccf7a]" />
        </span>
        <span className="mx-auto rounded-full bg-[#eef3ff] px-4 py-1 text-[11px] font-medium text-[#4a5a7d]">
          suaempresa.com.br
        </span>
      </div>
      <div className="relative bg-gradient-to-br from-[#0b1a7a] via-[#1a3cff] to-[#6d9bff] px-5 pb-6 pt-5 text-white">
        <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/15 blur-2xl" />
        <div className="flex items-center justify-between text-[10px] text-white/80">
          <span className="font-display text-xs font-semibold text-white">Sua Empresa</span>
          <span className="hidden gap-3 sm:flex">
            <span>Serviços</span>
            <span>Sobre</span>
            <span>Contato</span>
          </span>
        </div>
        <p className="mt-6 max-w-[85%] font-display text-[19px] font-semibold leading-tight">
          A escolha certa para quem procura qualidade.
        </p>
        <div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/30" />
        <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/20" />
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0b0ee8]">
          <MessageCircle className="size-3" /> Fale com a gente
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl bg-[#f3f6ff] p-2.5">
            <span className="block size-5 rounded-md bg-[#d9e3ff]" />
            <span className="mt-2 block h-1.5 w-4/5 rounded-full bg-[#cfdaf7]" />
            <span className="mt-1 block h-1.5 w-3/5 rounded-full bg-[#e0e8fb]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function PlaqueCard() {
  return (
    <div className={`relative p-3 ${glass}`}>
      <Label>Plaquinha NFC</Label>
      <div className="relative mt-2 overflow-hidden rounded-2xl bg-gradient-to-br from-[#050b2e] via-[#0b1f8f] to-[#1747ff] p-4 text-white">
        <div className="absolute -bottom-12 -left-6 size-32 rounded-full bg-[#3d5afe]/50 blur-2xl" />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-sm font-semibold">Sua Empresa</span>
          <Nfc className="size-5 text-[#9fbaff]" />
        </div>
        <div className="relative mx-auto mt-3 w-fit rounded-xl bg-white p-2">
          <QrArt />
        </div>
        <p className="relative mt-3 text-center text-[11px] text-white/80">
          Aproxime o celular ou escaneie
        </p>
      </div>
    </div>
  );
}

/** QR "ilustrativo" (não aponta para lugar nenhum), gerado de forma determinística. */
function QrArt() {
  const n = 21;
  const cells: { x: number; y: number }[] = [];
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (inFinder(x, y)) continue;
      if (((x * 7 + y * 13 + x * y * 3) % 5) < 2) cells.push({ x, y });
    }
  }
  const finder = (ox: number, oy: number) => (
    <g key={`${ox}-${oy}`}>
      <rect x={ox} y={oy} width={7} height={7} rx={1.6} fill="#050b2e" />
      <rect x={ox + 1} y={oy + 1} width={5} height={5} rx={1.1} fill="#fff" />
      <rect x={ox + 2} y={oy + 2} width={3} height={3} rx={0.8} fill="#0b0ee8" />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="size-24" aria-hidden="true">
      {cells.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width={0.8} height={0.8} rx={0.25} fill="#050b2e" />
      ))}
      {finder(0, 0)}
      {finder(n - 7, 0)}
      {finder(0, n - 7)}
    </svg>
  );
}
