"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

const DEPTHS = [25, 50, 75, 100];

/**
 * Medição da página (invisível):
 * - Visita anônima, sem cookie, no nosso próprio servidor (`/api/visit`; painel em `/estatisticas`).
 * - `scroll_depth`: até onde a pessoa rolou (25, 50, 75, 100%).
 * - `view_section`: cada seção que ela de fato viu (pelo id, ou "secao-N").
 * Visitas, origem (anúncio, Instagram...) e tempo na página o próprio GA4 já registra.
 */
export function Tracking() {
  useEffect(() => {
    // Contagem de visitas sem cookie (funciona mesmo para quem recusou os cookies).
    fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page: "/posicionamento" }),
      keepalive: true,
    }).catch(() => {});

    const doneDepth = new Set<number>();
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = (window.scrollY / max) * 100;
      for (const d of DEPTHS) {
        if (pct >= d - 1 && !doneDepth.has(d)) {
          doneDepth.add(d);
          track("scroll_depth", { percent: d });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const name = (e.target as HTMLElement).dataset.trackName!;
          if (seen.has(name)) continue;
          seen.add(name);
          track("view_section", { section: name });
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll<HTMLElement>("main > section").forEach((s, i) => {
      s.dataset.trackName = s.id || `secao-${i + 1}`;
      io.observe(s);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return null;
}
