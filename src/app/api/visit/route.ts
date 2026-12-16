import { NextResponse, type NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { recordView, redis } from "@/lib/stats";

export const dynamic = "force-dynamic";

const PAGES = new Set(["/posicionamento"]);
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|monitor/i;

const ratelimit = redis
  ? new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(30, "10 s"), prefix: "genmek:visit_rl", analytics: false })
  : null;

/** Conta uma visita, sem cookie. Chamado uma vez por carregamento da página. */
export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
  const ua = request.headers.get("user-agent") ?? "";
  if (BOT.test(ua)) return new NextResponse(null, { status: 204 });
  if (ratelimit && !(await ratelimit.limit(ip)).success) return new NextResponse(null, { status: 429 });

  let page = "";
  try {
    page = String((await request.json()).page ?? "");
  } catch {}
  if (!PAGES.has(page)) return new NextResponse(null, { status: 400 });

  await recordView(page, ip, ua);
  return new NextResponse(null, { status: 204 });
}
