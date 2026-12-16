"use client";
import { useActionState } from "react";
import { ativarManualAction, ativarPlacesAction, buscarAction } from "../../actions";
import { btnCls, btn2Cls, inputCls } from "../../ui";

export function Busca({ codigo }: { codigo: string }) {
  const [state, action, pending] = useActionState(buscarAction, undefined);
  return (
    <section className="space-y-3">
      <h2 className="font-semibold">Buscar empresa no Google</h2>
      <form action={action} className="space-y-3">
        <input name="q" defaultValue={state?.q} placeholder="Nome da empresa + cidade" required className={inputCls} />
        <button disabled={pending} className={btnCls}>{pending ? "Buscando…" : "Buscar"}</button>
      </form>
      {state?.erro && <p className="text-sm text-red-600">{state.erro}</p>}
      <ul className="space-y-3">
        {state?.resultados?.map((r) => (
          <li key={r.id} className="rounded-xl border border-white/25 p-3">
            <p className="font-semibold">{r.nome}</p>
            <p className="mb-3 text-sm opacity-70">{r.endereco}</p>
            <form action={ativarPlacesAction}>
              <input type="hidden" name="codigo" value={codigo} />
              <input type="hidden" name="place_id" value={r.id} />
              <input type="hidden" name="nome" value={r.nome} />
              <input type="hidden" name="endereco" value={r.endereco} />
              <button className={btnCls}>Ativar para esta empresa</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Manual({ codigo }: { codigo: string }) {
  const [state, action, pending] = useActionState(ativarManualAction, undefined);
  return (
    <section className="space-y-3">
      <h2 className="font-semibold">Ou colar o link manualmente</h2>
      <form action={action} className="space-y-3">
        <input type="hidden" name="codigo" value={codigo} />
        <input name="cliente" defaultValue={state?.cliente} placeholder="Nome do cliente" required className={inputCls} />
        <input name="link" type="url" defaultValue={state?.link} placeholder="Link de avaliação (https://…)" required className={inputCls} />
        {state?.erro && <p className="text-sm text-red-600">{state.erro}</p>}
        <button disabled={pending} className={btn2Cls}>{pending ? "Salvando…" : "Ativar com link"}</button>
      </form>
    </section>
  );
}
