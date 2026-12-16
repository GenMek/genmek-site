import { createHmac, timingSafeEqual } from "node:crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
export const redis = url && token ? new Redis({ url, token }) : null;

export const loginRatelimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "5 m"),
      prefix: "genmek:placas_login_rl",
      analytics: false,
    })
  : null;

export const COOKIE_NAME = "placas_admin";
export const SESSION_SECONDS = 180 * 24 * 60 * 60;
export const SITE = "https://genmek.com.br";

export type Placa = {
  destino: string;
  cliente: string;
  endereco: string;
  place_id: string;
  ativada_em: string;
  scans_qr: number;
  scans_nfc: number;
  scans_outro: number;
};

const key = (codigo: string) => `genmek:placa:${codigo}`;
const str = (v: unknown) => (v == null ? "" : String(v));
const num = (v: unknown) => Number(v) || 0;

export async function getPlaca(codigo: string): Promise<Placa | null> {
  if (!redis) return null;
  const h = await redis.hgetall<Record<string, unknown>>(key(codigo));
  return {
    destino: str(h?.destino),
    cliente: str(h?.cliente),
    endereco: str(h?.endereco),
    place_id: str(h?.place_id),
    ativada_em: str(h?.ativada_em),
    scans_qr: num(h?.scans_qr),
    scans_nfc: num(h?.scans_nfc),
    scans_outro: num(h?.scans_outro),
  };
}

export async function ativarPlaca(
  codigo: string,
  d: { destino: string; cliente: string; endereco?: string; place_id?: string },
) {
  if (!redis) throw new Error("Redis indisponível");
  await redis.hset(key(codigo), {
    destino: d.destino,
    cliente: d.cliente,
    endereco: d.endereco ?? "",
    place_id: d.place_id ?? "",
    ativada_em: new Date().toISOString(),
  });
}

export async function liberarPlaca(codigo: string) {
  if (!redis) throw new Error("Redis indisponível");
  await redis.hset(key(codigo), {
    destino: "",
    cliente: "",
    endereco: "",
    place_id: "",
    ativada_em: "",
  });
}

export async function contarScan(codigo: string, s: string | null) {
  if (!redis) return;
  const campo =
    s === "qr" ? "scans_qr" : s === "nfc" ? "scans_nfc" : "scans_outro";
  await redis.hincrby(key(codigo), campo, 1);
}

// ---- Sessão (cookie assinado com HMAC) ----

function sign(payload: string): string {
  const secret = process.env.PLACAS_SECRET;
  if (!secret) throw new Error("PLACAS_SECRET ausente");
  return createHmac("sha256", secret).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function criarSessao(): string {
  const exp = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return `${exp}.${sign(exp)}`;
}

export function sessaoValida(valor: string | undefined): boolean {
  if (!valor || !process.env.PLACAS_SECRET) return false;
  const [exp, sig] = valor.split(".");
  if (!exp || !sig) return false;
  if (!safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}

export function senhaCorreta(tentativa: string): boolean {
  const senha = process.env.PLACAS_SENHA;
  if (!senha) return false;
  // Compara hashes de tamanho fixo para tempo constante.
  const h = (s: string) => createHmac("sha256", "placas").update(s).digest();
  return timingSafeEqual(h(tentativa), h(senha));
}

export function nextSeguro(next: string | null | undefined): string {
  return next && /^\/p(\/|$)/.test(next) && !next.startsWith("//") ? next : "/p/admin";
}

const HOSTS_OK = [
  "google.com",
  "google.com.br",
  "g.page",
  "goo.gl",
  "maps.app.goo.gl",
  "search.google.com",
];

export function linkValido(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:") return null;
    const h = u.hostname.toLowerCase();
    return HOSTS_OK.some((d) => h === d || h.endsWith("." + d)) ? u.toString() : null;
  } catch {
    return null;
  }
}
