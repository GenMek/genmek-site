"use client";

import dynamic from "next/dynamic";

// O GSAP só carrega depois da página aparecer, para não atrasar o primeiro toque.
const GsapMotion = dynamic(() => import("./GsapMotion").then((m) => m.GsapMotion), { ssr: false });

export function GsapMotionLazy() {
  return <GsapMotion />;
}
