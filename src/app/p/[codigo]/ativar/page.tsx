import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { normalizarCodigo } from "@/lib/placas-codigos";
import { COOKIE_NAME, getPlaca, sessaoValida } from "@/lib/placas";
import { Busca, Manual } from "./forms";
import { btn2Cls } from "../../ui";

export const dynamic = "force-dynamic";

export default async function Ativar({
  params,
  searchParams,
}: {
  params: Promise<{ codigo: string }>;
  searchParams: Promise<{ ok?: string }>;
}) {
  const codigo = normalizarCodigo((await params).codigo);
  if (!codigo) redirect("https://genmek.com.br");
  if (!sessaoValida((await cookies()).get(COOKIE_NAME)?.value)) {
    redirect(`/p/login?next=${encodeURIComponent(`/p/${codigo}`)}`);
  }
  const placa = await getPlaca(codigo);
  const ok = (await searchParams).ok === "1" && placa?.destino;

  if (ok && placa) {
    return (
      <div className="space-y-4 pt-8 text-center">
        <p className="text-xl font-bold">✅ Plaquinha {codigo} ativada para {placa.cliente}</p>
        <a href={placa.destino} target="_blank" rel="noopener noreferrer" className="block w-full rounded-xl bg-white px-4 py-3 font-semibold text-black">
          Testar agora
        </a>
        <Link href="/p/admin" className={btn2Cls}>Ver todas as plaquinhas</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Ativar plaquinha {codigo}</h1>
      {placa?.destino && (
        <p className="rounded-xl bg-white/10 p-3 text-sm">
          Já ativada para <b>{placa.cliente}</b>. Salvar de novo substitui o cliente.
        </p>
      )}
      {process.env.GOOGLE_PLACES_API_KEY && <Busca codigo={codigo} />}
      <Manual codigo={codigo} />
      <Link href="/p/admin" className="block text-center text-sm underline">Ver todas as plaquinhas</Link>
    </div>
  );
}
