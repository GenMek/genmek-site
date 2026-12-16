"use client";

import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/site";
import { WHATSAPP_MSG, WHATSAPP_MSGS } from "@/app/posicionamento/content";

/**
 * Registra o clique como conversão nas ferramentas que estiverem carregadas
 * (Google Analytics e/ou pixel da Meta). Se nenhuma estiver na página, não faz nada.
 */
function trackLead(position: string) {
  window.gtag?.("event", "generate_lead", { page: "posicionamento", position });
  window.fbq?.("track", "Contact", { content_name: `posicionamento-${position}` });
}

/** Escolhe a mensagem pela origem (?origem=visita|placa|anuncio), para medir o que converte. */
function msgByOrigin(): string {
  const o = new URLSearchParams(window.location.search).get("origem");
  return o && o in WHATSAPP_MSGS ? WHATSAPP_MSGS[o as keyof typeof WHATSAPP_MSGS] : WHATSAPP_MSG;
}

type CtaProps = {
  children: ReactNode;
  /** Onde o botão fica na página, para medir qual CTA converte. */
  position: string;
  variant?: "primary" | "white" | "outline";
  className?: string;
  icon?: "arrow" | "whatsapp";
  /** Mensagem fixa do WhatsApp (ex.: plano escolhido). Sem ela, usa a mensagem por origem. */
  message?: string;
};

const variants = {
  primary:
    "bg-[#0b0ee8] text-white shadow-[0_10px_30px_-8px_rgba(11,14,232,0.65),inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#2a3cf5]",
  white:
    "bg-white text-[#0b0ee8] shadow-[0_10px_30px_-10px_rgba(5,11,46,0.5)] hover:bg-[#eef2ff]",
  outline:
    "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};

export function CtaButton({
  children,
  position,
  variant = "primary",
  className = "",
  icon = "arrow",
  message,
}: CtaProps) {
  return (
    <motion.a
      href={whatsappLink(message ?? WHATSAPP_MSG)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={`posicionamento-${position}`}
      onClick={(e) => {
        e.currentTarget.href = whatsappLink(message ?? msgByOrigin());
        trackLead(position);
      }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold tracking-tight transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3d5afe]/40 ${variants[variant]} ${className}`}
    >
      {icon === "whatsapp" && <MessageCircle className="size-[18px]" />}
      <span>{children}</span>
      {icon === "arrow" && (
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </motion.a>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        dark
          ? "border border-white/20 bg-white/10 text-white/90"
          : "border border-[#d7e1fb] bg-white text-[#0b0ee8] shadow-[0_2px_10px_-4px_rgba(11,14,232,0.25)]"
      }`}
    >
      <span className={`size-1.5 rounded-full ${dark ? "bg-[#8fb0ff]" : "bg-[#0b0ee8]"}`} />
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-[#0a1440] sm:text-[44px]">
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-pretty text-base leading-relaxed text-[#4a5a7d] sm:text-lg ${center ? "mx-auto max-w-2xl" : ""}`}>
          {text}
        </p>
      )}
    </div>
  );
}

/** Superfície de card clara, com borda e sombra azulada suaves. */
export const card =
  "rounded-3xl border border-[#e1e8f8] bg-white shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_20px_50px_-30px_rgba(11,20,80,0.35)]";
