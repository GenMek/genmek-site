"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CTA_LABEL } from "@/app/posicionamento/content";
import { CtaButton } from "./ui";

/** Barra fixa de WhatsApp no celular: aparece depois que o visitante sai do topo. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e1e8f8] bg-white/90 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur-xl md:hidden"
        >
          <CtaButton position="sticky-mobile" icon="whatsapp" className="w-full">
            {CTA_LABEL}
          </CtaButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
