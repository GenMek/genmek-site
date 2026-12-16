import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PLACAS } from "@/lib/placas-codigos";
import { COOKIE_NAME, getPlaca, sessaoValida } from "@/lib/placas";
import { liberarAction, logoutAction } from "../actions";
import { btn2Cls } from "../ui";
import { ConfirmButton } from "./confirm";

export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!sessaoValida((await cookies()).get(COOKIE_NAME)?.value)) {
    redirect("/p/login?next=/p/admin");
  }
  const dados = await Promise.all(
    PLACAS.map(async (p) => ({ ...p, d: await getPlaca(p.codigo) })),
  );
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Placas</h1>
        <form action={logoutAction}>
          <button className="text-sm underline">Sair</button>
        </form>
      </div>
      {dados.map(({ codigo, cor, d }) => (
        <div key={codigo} className="space-y-2 rounded-xl border border-white/25 p-3">
          <div className="flex justify-between">
            <b>{codigo} <span className="font-normal opacity-60">({cor})</span></b>
            <span className="text-sm">{d?.destino ? d.cliente : "livre"}</span>
          </div>
          <p className="text-sm opacity-70">
            {d?.ativada_em ? `Ativada em ${new Date(d.ativada_em).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })} · ` : ""}
            QR {d?.scans_qr ?? 0} · NFC {d?.scans_nfc ?? 0} · Total {(d?.scans_qr ?? 0) + (d?.scans_nfc ?? 0) + (d?.scans_outro ?? 0)}
          </p>
          <div className="flex gap-2">
            <Link href={`/p/${codigo}/ativar`} className={btn2Cls}>Editar</Link>
            {d?.destino && (
              <form action={liberarAction} className="w-full">
                <input type="hidden" name="codigo" value={codigo} />
                <ConfirmButton />
              </form>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
