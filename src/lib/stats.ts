import { createHash } from "node:crypto";
import { Redis } from "@upstash/redis";

/**
 * Contagem de visitas SEM cookies e sem guardar dado pessoal.
 * - Visitas: um contador por dia e por página.
 * - Visitantes únicos (aproximado): HyperLogLog com um hash de IP + navegador + dia.
 *   O hash muda todo dia (não dá para acompanhar uma pessoa de um dia para o outro)
 *   e o IP nunca é guardado.
 * - Cliques no WhatsApp: um contador por dia.
 */
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
export const redis = url && token ? new Redis({ url, token }) : null;

const TTL = 60 * 60 * 24 * 400; // ~13 meses

// Sem Redis (desenvolvimento local): guarda na memória, só para testar.
const memCount = new Map<string, number>();
const memSet = new Map<string, Set<string>>();

/** "2026-12-16", no fuso de Campo Grande (MS). */
export function dayKey(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Campo_Grande" }).format(d);
}

export const keys = {
  views: (day: string, page: string) => `genmek:stats:${day}:views:${page}`,
  uniques: (day: string, page: string) => `genmek:stats:${day}:uv:${page}`,
  clicks: (day: string) => `genmek:stats:${day}:wa`,
};

async function incr(key: string) {
  if (redis) {
    await redis.incr(key);
    await redis.expire(key, TTL);
  } else memCount.set(key, (memCount.get(key) ?? 0) + 1);
}

async function addUnique(key: string, member: string) {
  if (redis) {
    await redis.pfadd(key, member);
    await redis.expire(key, TTL);
  } else {
    const s = memSet.get(key) ?? new Set<string>();
    s.add(member);
    memSet.set(key, s);
  }
}

export function visitorHash(ip: string, ua: string, day: string): string {
  const salt = process.env.STATS_SALT ?? "genmek";
  return createHash("sha256").update(`${salt}|${day}|${ip}|${ua}`).digest("hex").slice(0, 24);
}

export async function recordView(page: string, ip: string, ua: string) {
  const day = dayKey();
  await Promise.all([incr(keys.views(day, page)), addUnique(keys.uniques(day, page), visitorHash(ip, ua, day))]);
}

export async function recordWhatsappClick() {
  await incr(keys.clicks(dayKey()));
}

export type DayStats = { day: string; views: number; uniques: number; clicks: number };

export async function readStats(page: string, days: number): Promise<DayStats[]> {
  const out: DayStats[] = [];
  for (let i = 0; i < days; i++) {
    const day = dayKey(new Date(Date.now() - i * 86_400_000));
    if (redis) {
      const [views, uniques, clicks] = await Promise.all([
        redis.get<number>(keys.views(day, page)),
        redis.pfcount(keys.uniques(day, page)),
        redis.get<number>(keys.clicks(day)),
      ]);
      out.push({ day, views: Number(views ?? 0), uniques: Number(uniques ?? 0), clicks: Number(clicks ?? 0) });
    } else {
      out.push({
        day,
        views: memCount.get(keys.views(day, page)) ?? 0,
        uniques: memSet.get(keys.uniques(day, page))?.size ?? 0,
        clicks: memCount.get(keys.clicks(day)) ?? 0,
      });
    }
  }
  return out;
}
