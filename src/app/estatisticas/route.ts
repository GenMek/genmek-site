import { NextResponse, type NextRequest } from "next/server";
import { readStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

const PAGE = "/posicionamento";
const DAYS = 14;

function unauthorized() {
  return new NextResponse("Acesso restrito", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="GenMek estatisticas"', "X-Robots-Tag": "noindex" },
  });
}

/** Painel simples de visitas. Protegido por senha (variável STATS_PASSWORD); sem ela, a rota não existe. */
export async function GET(request: NextRequest) {
  const password = process.env.STATS_PASSWORD;
  if (!password) return new NextResponse("Not found", { status: 404 });

  const auth = request.headers.get("authorization") ?? "";
  const given = auth.startsWith("Basic ") ? atob(auth.slice(6)).split(":").slice(1).join(":") : "";
  if (given !== password) return unauthorized();

  const rows = await readStats(PAGE, DAYS);
  const sum = (f: (r: (typeof rows)[number]) => number) => rows.reduce((a, r) => a + f(r), 0);
  const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1)}%` : "–");
  const tr = (r: (typeof rows)[number]) =>
    `<tr><td>${r.day}</td><td>${r.views}</td><td>${r.uniques}</td><td>${r.clicks}</td><td>${pct(r.clicks, r.uniques)}</td></tr>`;

  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Estatísticas · GenMek</title>
<style>body{font-family:system-ui,sans-serif;background:#f4f7ff;color:#0a1440;margin:0;padding:32px 16px}
main{max-width:720px;margin:auto;background:#fff;border:1px solid #e1e8f8;border-radius:20px;padding:24px}
h1{margin:0 0 4px;font-size:22px}p{color:#4a5a7d;font-size:14px;margin:4px 0 16px}
.k{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0}
.k div{background:#eef3ff;border-radius:14px;padding:14px}.k b{display:block;font-size:26px}.k span{font-size:12px;color:#4a5a7d}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:right;padding:8px;border-top:1px solid #e1e8f8}
th:first-child,td:first-child{text-align:left}th{color:#4a5a7d;font-weight:600}</style></head><body><main>
<h1>Visitas em ${PAGE}</h1><p>Últimos ${DAYS} dias, sem cookies. Únicos é uma estimativa por dia. Cliques incluem todos os botões de WhatsApp do site.</p>
<div class="k"><div><b>${sum((r) => r.views)}</b><span>visitas</span></div><div><b>${sum((r) => r.uniques)}</b><span>visitantes (soma dos dias)</span></div><div><b>${sum((r) => r.clicks)}</b><span>cliques no WhatsApp</span></div></div>
<table><thead><tr><th>Dia</th><th>Visitas</th><th>Únicos</th><th>Cliques</th><th>Cliques/únicos</th></tr></thead><tbody>${rows.map(tr).join("")}</tbody></table>
</main></body></html>`;

  return new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
