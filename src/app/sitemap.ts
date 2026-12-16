import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: "https://genmek.com.br", lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: "https://genmek.com.br/posicionamento", lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: "https://genmek.com.br/politica-de-privacidade", lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
