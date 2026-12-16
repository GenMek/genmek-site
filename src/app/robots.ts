import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/estatisticas"] },
    sitemap: "https://genmek.com.br/sitemap.xml",
  };
}
