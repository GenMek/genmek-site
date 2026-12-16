"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { normalizarCodigo } from "@/lib/placas-codigos";
import {
  COOKIE_NAME,
  SESSION_SECONDS,
  ativarPlaca,
  criarSessao,
  linkValido,
  liberarPlaca,
  loginRatelimit,
  nextSeguro,
  senhaCorreta,
  sessaoValida,
} from "@/lib/placas";

export type Estado = { erro?: string; cliente?: string; link?: string; resultados?: Resultado[]; q?: string } | undefined;
export type Resultado = { id: string; nome: string; endereco: string };

async function exigirAdmin() {
  if (!sessaoValida((await cookies()).get(COOKIE_NAME)?.value)) {
    redirect("/p/login");
  }
}

export async function loginAction(_: Estado, fd: FormData): Promise<Estado> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (loginRatelimit) {
    const { success } = await loginRatelimit.limit(ip);
    if (!success) return { erro: "Muitas tentativas. Aguarde alguns minutos." };
  }
  if (!process.env.PLACAS_SECRET || !senhaCorreta(String(fd.get("senha") ?? ""))) {
    return { erro: "Senha incorreta." };
  }
  (await cookies()).set(COOKIE_NAME, criarSessao(), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/p",
    maxAge: SESSION_SECONDS,
  });
  // /p/CODIGO é um route handler (só GET): vai direto para a tela de ativação.
  const destino = nextSeguro(String(fd.get("next") ?? ""));
  const m = destino.match(/^\/p\/([A-Za-z0-9]{6})$/);
  redirect(m && normalizarCodigo(m[1]) ? `/p/${normalizarCodigo(m[1])}/ativar` : destino);
}

export async function logoutAction() {
  (await cookies()).delete({ name: COOKIE_NAME, path: "/p" });
  redirect("/p/login");
}

export async function buscarAction(_: Estado, fd: FormData): Promise<Estado> {
  await exigirAdmin();
  const q = String(fd.get("q") ?? "").trim();
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key || !q) return { q };
  try {
    const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress",
      },
      body: JSON.stringify({ textQuery: q, languageCode: "pt-BR", regionCode: "BR" }),
      cache: "no-store",
    });
    if (!r.ok) return { q, erro: "Erro na busca do Google. Use o link manual." };
    const data = (await r.json()) as {
      places?: { id: string; displayName?: { text?: string }; formattedAddress?: string }[];
    };
    const resultados = (data.places ?? []).map((p) => ({
      id: p.id,
      nome: p.displayName?.text ?? "",
      endereco: p.formattedAddress ?? "",
    }));
    return { q, resultados, erro: resultados.length ? undefined : "Nada encontrado." };
  } catch {
    return { q, erro: "Falha ao buscar. Use o link manual." };
  }
}

export async function ativarPlacesAction(fd: FormData) {
  await exigirAdmin();
  const codigo = normalizarCodigo(String(fd.get("codigo")));
  const id = String(fd.get("place_id") ?? "");
  const nome = String(fd.get("nome") ?? "").slice(0, 200);
  if (!codigo || !/^[\w-]{10,200}$/.test(id) || !nome) redirect("/p/admin");
  await ativarPlaca(codigo, {
    destino: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(id)}`,
    cliente: nome,
    endereco: String(fd.get("endereco") ?? "").slice(0, 300),
    place_id: id,
  });
  redirect(`/p/${codigo}/ativar?ok=1`);
}

export async function ativarManualAction(_: Estado, fd: FormData): Promise<Estado> {
  await exigirAdmin();
  const codigo = normalizarCodigo(String(fd.get("codigo")));
  if (!codigo) redirect("/p/admin");
  const cliente = String(fd.get("cliente") ?? "").trim().slice(0, 200);
  const destino = linkValido(String(fd.get("link") ?? ""));
  const link = String(fd.get("link") ?? "");
  if (!cliente) return { erro: "Informe o nome do cliente.", cliente, link };
  if (!destino) {
    return {
      cliente,
      link,
      erro: "Link inválido. Use um link https:// do Google (google.com, g.page, goo.gl, maps.app.goo.gl…).",
    };
  }
  await ativarPlaca(codigo, { destino, cliente });
  redirect(`/p/${codigo}/ativar?ok=1`);
}

export async function liberarAction(fd: FormData) {
  await exigirAdmin();
  const codigo = normalizarCodigo(String(fd.get("codigo")));
  if (codigo) await liberarPlaca(codigo);
  redirect("/p/admin");
}
