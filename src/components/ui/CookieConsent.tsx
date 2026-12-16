"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

const KEY = "genmek:cookie-consent";
const EVENT = "genmek:cookie-consent-change";
const GA_ID = "G-GL3K29FYJQ";

type Status = "granted" | "denied" | "unset" | "unknown";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function read(): Status {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    return "unset";
  }
}

// No servidor (e na primeira renderização) o estado é "unknown": nem banner nem análise.
const readServer = (): Status => "unknown";

function clearAnalyticsCookies() {
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
    }
  });
}

function setConsent(value: "granted" | "denied") {
  const was = read();
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  if (value === "denied" && was === "granted") {
    // O Google Analytics já carregou nesta visita: limpa os cookies e recarrega sem ele.
    clearAnalyticsCookies();
    window.location.reload();
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Reabre o aviso para a pessoa mudar a escolha (link "Gerenciar cookies" no rodapé). */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        try {
          localStorage.removeItem(KEY);
        } catch {}
        window.dispatchEvent(new Event(EVENT));
      }}
    >
      Gerenciar cookies
    </button>
  );
}

/**
 * Aviso de cookies (LGPD). O Google Analytics só é carregado depois que a pessoa
 * aceita. Quem recusa não recebe nenhum cookie de análise.
 */
export function CookieConsent() {
  const status = useSyncExternalStore(subscribe, read, readServer);

  return (
    <>
      {status === "granted" && <GoogleAnalytics gaId={GA_ID} />}
      {status === "unset" && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-3xl rounded-2xl border border-[#e1e8f8] bg-white p-4 text-[#0a1440] shadow-[0_20px_60px_-20px_rgba(5,11,46,0.5)] sm:bottom-5 sm:p-5"
        >
          <p className="text-[14px] leading-relaxed text-[#33415f]">
            Usamos cookies de análise (Google Analytics) para entender como a página é usada e melhorar o site. Só
            ativamos se você aceitar. Saiba mais na{" "}
            <Link href="/politica-de-privacidade" className="font-semibold text-[#0b0ee8] underline underline-offset-2">
              Política de Privacidade e Cookies
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setConsent("denied")}
              className="rounded-full border border-[#d7e1fb] px-5 py-2.5 text-sm font-semibold text-[#33415f] transition-colors hover:bg-[#eef3ff]"
            >
              Recusar
            </button>
            <button
              type="button"
              onClick={() => setConsent("granted")}
              className="rounded-full bg-[#0b0ee8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a3cf5]"
            >
              Aceitar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
