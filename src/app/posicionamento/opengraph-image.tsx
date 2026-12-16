import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "GenMek: quando o cliente pesquisar sua empresa no Google, ele precisa escolher você.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHIPS = ["Perfil no Google", "Site profissional", "Plaquinha NFC"];

/** Imagem que aparece ao compartilhar o link no WhatsApp, Instagram, LinkedIn etc. */
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/image/logo-transparente-genmek.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "white",
          background: "linear-gradient(160deg, #02061c 0%, #07197a 55%, #1747ff 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 32,
              background: "#050b2e",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={56} height={56} alt="" />
          </div>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>
            Gen<span style={{ color: "#8fb0ff" }}>Mek</span>
          </div>
          <div style={{ display: "flex", marginLeft: "auto", fontSize: 26, color: "#b9d0ff" }}>Campo Grande, MS</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 70, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>
            Quando o cliente pesquisar sua empresa no Google,
          </div>
          <div style={{ display: "flex", fontSize: 70, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, color: "#a9c4ff" }}>
            ele precisa escolher você.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {CHIPS.map((c) => (
            <div
              key={c}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                fontSize: 28,
                background: "rgba(255,255,255,0.14)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
