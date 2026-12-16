"use client";
export function ConfirmButton() {
  return (
    <button
      onClick={(e) => {
        if (!confirm("Liberar esta plaquinha? O cliente será removido.")) e.preventDefault();
      }}
      className="w-full rounded-xl border border-red-600 px-4 py-3 font-semibold text-red-600"
    >
      Liberar
    </button>
  );
}
