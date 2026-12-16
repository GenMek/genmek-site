import type { Metadata, Viewport } from "next";
import { Header } from "@/components/posicionamento/Header";
import { Hero } from "@/components/posicionamento/Hero";
import { Problem } from "@/components/posicionamento/Problem";
import { Solution } from "@/components/posicionamento/Solution";
import { Process } from "@/components/posicionamento/Process";
import { Audience } from "@/components/posicionamento/Audience";
import { Why } from "@/components/posicionamento/Why";
import { Offer } from "@/components/posicionamento/Offer";
import { Faq } from "@/components/posicionamento/Faq";
import { FinalCta } from "@/components/posicionamento/FinalCta";
import { GsapMotionLazy } from "@/components/posicionamento/GsapMotionLazy";
import { Tracking } from "@/components/posicionamento/Tracking";
import { StickyCta } from "@/components/posicionamento/StickyCta";

const TITLE = "Seja a escolha quando o cliente pesquisar sua empresa";
const DESCRIPTION =
  "Site profissional, perfil no Google e plaquinha NFC com QR Code. A estrutura de posicionamento digital da GenMek, feita sob medida em Campo Grande, MS.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/posicionamento" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/posicionamento",
    siteName: "GenMek",
    title: `${TITLE} · GenMek`,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#02061c",
};

export default function OfertaPage() {
  return (
    <div className="min-h-screen bg-[#f4f7ff] text-[#0a1440] [color-scheme:light]">
      <GsapMotionLazy />
      <Tracking />
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Process />
        <Audience />
        <Why />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <StickyCta />
    </div>
  );
}
