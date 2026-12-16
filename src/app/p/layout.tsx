import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Placas GenMek",
  robots: { index: false, follow: false },
};

export default function PlacasLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-4 py-8 text-base">
      {children}
    </main>
  );
}
