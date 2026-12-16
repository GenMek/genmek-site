declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Envia um evento ao Google Analytics. Só funciona depois que o visitante aceita
 * os cookies (sem consentimento o GA nem é carregado e a chamada não faz nada).
 */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, { page: "posicionamento", ...params });
}
