import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function EmBreve({
  params,
}: {
  params: Promise<{ codigo: string }>;
}) {
  const { codigo } = await params;
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <div className="text-5xl">⭐</div>
      <h1 className="text-2xl font-bold">Em breve</h1>
      <p>Esta plaquinha ainda está sendo configurada.</p>
      <a href="https://genmek.com.br" className="underline">
        genmek.com.br
      </a>
      <Link
        href={`/p/login?next=${encodeURIComponent(`/p/${codigo}`)}`}
        className="mt-8 text-xs opacity-40"
      >
        Entrar
      </Link>
    </div>
  );
}
