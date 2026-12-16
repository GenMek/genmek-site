// Lista fechada das placas impressas. Futuras levas: acrescentar aqui.
export const PLACAS: { codigo: string; cor: "branca" | "preta" }[] = [
  { codigo: "2PD6WA", cor: "branca" },
  { codigo: "53MCSA", cor: "branca" },
  { codigo: "7F7TU8", cor: "branca" },
  { codigo: "A44M7S", cor: "branca" },
  { codigo: "ANMG3X", cor: "branca" },
  { codigo: "B8WUEM", cor: "preta" },
  { codigo: "CKHUTD", cor: "preta" },
  { codigo: "EQTDHY", cor: "preta" },
  { codigo: "ETJSY5", cor: "preta" },
  { codigo: "GLU4SM", cor: "preta" },
];

export function normalizarCodigo(raw: string): string | null {
  const c = (raw ?? "").trim().toUpperCase();
  return PLACAS.some((p) => p.codigo === c) ? c : null;
}
