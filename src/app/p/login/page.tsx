import { LoginForm } from "./form";
import { nextSeguro } from "@/lib/placas";

export const dynamic = "force-dynamic";

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <div className="space-y-6 pt-16">
      <h1 className="text-2xl font-bold">Placas GenMek</h1>
      <LoginForm next={nextSeguro(next)} />
    </div>
  );
}
