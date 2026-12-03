import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { unidades } from "@/content/unidades";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Enquanto o domínio não for informado em src/content/site.ts, usa um endereço de exemplo.
  const base = site.dominio || "https://example.com";
  const rotas = ["/", "/historia/", "/trabalhe-conosco/", "/fale-conosco/", "/privacidade/", "/cookies/", ...unidades.map((u) => `/clinicas/${u.slug}/`)];
  return rotas.map((r) => ({ url: `${base}${r}`, changeFrequency: "monthly", priority: r === "/" ? 1 : 0.7 }));
}
