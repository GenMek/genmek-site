"use client";
import { useActionState } from "react";
import { loginAction } from "../actions";
import { btnCls, inputCls } from "../ui";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="next" value={next} />
      <input name="senha" type="password" placeholder="Senha" autoFocus required className={inputCls} />
      {state?.erro && <p className="text-sm text-red-600">{state.erro}</p>}
      <button disabled={pending} className={btnCls}>{pending ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
