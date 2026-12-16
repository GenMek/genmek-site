"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Transições leves da página, feitas com GSAP. Quase nada aqui esconde texto (exceção: os passos do fluxo, que aparecem em sequência):
 * o conteúdo já está no HTML do servidor e as animações só dão movimento
 * por cima (importante para quem chega pelo anúncio). Os elementos são
 * achados por `data-gsap="..."`; quem tem animação do `motion` mantém a dele.
 * Com "reduzir movimento" ligado no sistema, nada anima.
 */
export function GsapMotion() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = <T extends Element>(name: string) => gsap.utils.toArray<T>(`[data-gsap="${name}"]`);

      // Barra de progresso de leitura no topo.
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        },
      );

      // Brilho do hero se afasta um pouco mais devagar que a rolagem.
      q("parallax").forEach((el) => {
        gsap.to(el, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: "#topo", start: "top top", end: "bottom top", scrub: true },
        });
      });

      // Ícones dos pilares entram com um leve "pop" quando o card aparece.
      q("pillar-icon").forEach((el) => {
        gsap.from(el, {
          scale: 0.6,
          rotate: -12,
          duration: 0.6,
          ease: "back.out(2.2)",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Linha do fluxo "Como os três se conectam" se desenha conforme você rola.
      q<HTMLElement>("flow-line").forEach((el) => {
        const horizontal = window.matchMedia("(min-width: 768px)").matches;
        gsap.fromTo(
          el,
          horizontal ? { scaleX: 0, transformOrigin: "left center" } : { scaleY: 0, transformOrigin: "center top" },
          {
            ...(horizontal ? { scaleX: 1 } : { scaleY: 1 }),
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.4 },
          },
        );
      });
      // Passos do fluxo aparecem um após o outro, com subida curta e suave.
      const items = q<HTMLElement>("flow-item");
      if (items.length) {
        gsap.from(items, {
          opacity: 0,
          y: 18,
          duration: 0.7,
          stagger: 0.45,
          ease: "power2.out",
          scrollTrigger: { trigger: items[0].parentElement, start: "top 80%", once: true },
        });
        gsap.from(items.map((el) => el.firstElementChild), {
          scale: 0.7,
          duration: 0.5,
          stagger: 0.45,
          ease: "back.out(2)",
          scrollTrigger: { trigger: items[0].parentElement, start: "top 80%", once: true },
        });
      }

      // Planos: os ✓ aparecem em sequência dentro de cada card.
      q<HTMLElement>("plan").forEach((card) => {
        const checks = card.querySelectorAll('[data-gsap="check"]');
        gsap.from(checks, {
          scale: 0,
          duration: 0.45,
          stagger: 0.09,
          ease: "back.out(2.4)",
          scrollTrigger: { trigger: card, start: "top 80%", once: true },
        });
      });

      // Blocos de pagamento/entrega: ícone sobe e gira de leve ao passar o mouse.
      q<HTMLElement>("tile").forEach((tile) => {
        const icon = tile.querySelector('[data-gsap="tile-icon"]');
        if (!icon) return;
        const enter = () => gsap.to(icon, { y: -4, rotate: 8, scale: 1.1, duration: 0.3, ease: "power2.out" });
        const leave = () => gsap.to(icon, { y: 0, rotate: 0, scale: 1, duration: 0.4, ease: "elastic.out(1, 0.5)" });
        tile.addEventListener("pointerenter", enter);
        tile.addEventListener("pointerleave", leave);
        return () => {
          tile.removeEventListener("pointerenter", enter);
          tile.removeEventListener("pointerleave", leave);
        };
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#0b0ee8] to-[#6d9bff]" />
    </div>
  );
}
