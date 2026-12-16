import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { normalizarCodigo } from "@/lib/placas-codigos";
import { SITE, COOKIE_NAME, contarScan, getPlaca, redis, sessaoValida } from "@/lib/placas";

export const dynamic = "force-dynamic";

function go(url: string | URL) {
  const res = NextResponse.redirect(url, 302);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ codigo: string }> },
) {
  try {
    const codigo = normalizarCodigo((await params).codigo);
    if (!codigo || !redis) return go(SITE);

    const sp = request.nextUrl.searchParams;
    const placa = await getPlaca(codigo);
    const editar = sp.get("editar") === "1";

    if (placa?.destino && !editar) {
      await contarScan(codigo, sp.get("s"));
      return go(placa.destino);
    }

    const logado = sessaoValida((await cookies()).get(COOKIE_NAME)?.value);
    return go(
      new URL(`/p/${codigo}/${logado ? "ativar" : "em-breve"}`, request.nextUrl.origin),
    );
  } catch {
    return go(SITE);
  }
}
