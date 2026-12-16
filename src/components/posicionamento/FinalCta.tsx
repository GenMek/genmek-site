"use client";

import Image from "next/image";
import Link from "next/link";
import { FINAL, FOOTER, CTA_LABEL } from "@/app/posicionamento/content";
import { SOCIAL } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { CookieSettingsButton } from "@/components/ui/CookieConsent";
import { CtaButton } from "./ui";

export function FinalCta() {
  return (
    <>
      <section id="final" className="relative px-3 pb-10 pt-12 sm:px-6">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] px-6 py-20 text-center sm:px-12 sm:py-28">
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 110%, #8db5ff 0%, #2f6bff 30%, #0b1fb8 60%, #050b2e 100%)",
            }}
          />
          <div aria-hidden className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000,transparent)]" />
          <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-[52px]">
            {FINAL.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg">{FINAL.text}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaButton position="final" variant="white" className="w-full sm:w-auto">
              {CTA_LABEL}
            </CtaButton>
            <CtaButton position="final-whatsapp" variant="outline" icon="whatsapp" className="w-full sm:w-auto">
              {FINAL.secondary}
            </CtaButton>
          </div>
        </Reveal>
      </section>

      <footer className="px-5 pb-28 pt-6 sm:px-8 md:pb-10">
        <div className="mx-auto max-w-6xl border-t border-[#e1e8f8] pt-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <a href="https://genmek.com.br" className="flex items-center gap-2.5" aria-label="GenMek">
              <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-[#050b2e]">
                <Image src="/image/logo-transparente-genmek.png" alt="" width={32} height={32} />
              </span>
              <span className="font-display font-semibold text-[#0a1440]">
                Gen<span className="text-[#0b0ee8]">Mek</span>
              </span>
            </a>
            <ul className="flex flex-col items-center gap-2 text-sm text-[#55657f] sm:flex-row sm:gap-6">
              <li>{FOOTER.location}</li>
              <li>
                <a href={`mailto:${FOOTER.email}`} className="transition-colors hover:text-[#0b0ee8]">
                  {FOOTER.email}
                </a>
              </li>
              <li>
                <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#0b0ee8]">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div className="mt-8 flex flex-col items-center gap-2 text-xs text-[#58688a] sm:flex-row sm:justify-center sm:gap-5">
            <span>© {new Date().getFullYear()} GenMek. Todos os direitos reservados.</span>
            <Link href="/politica-de-privacidade" className="transition-colors hover:text-[#0b0ee8]">
              Política de Privacidade e Cookies
            </Link>
            <CookieSettingsButton className="transition-colors hover:text-[#0b0ee8]" />
          </div>
        </div>
      </footer>
    </>
  );
}
