import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Monograma } from "@/components/Base";
import { Efeitos } from "@/components/Efeitos";
import { Eventos } from "@/components/Eventos";
import { Flutuantes } from "@/components/Flutuantes";
import { Rodape } from "@/components/Rodape";
import { Lanterna } from "@/components/Lanterna";
import { Topo } from "@/components/Topo";
import { linkInstagram, site } from "@/content/site";

const titulo = `${site.nome} | ${site.assinatura}`;

export const metadata: Metadata = {
  ...(site.dominio ? { metadataBase: new URL(site.dominio) } : {}),
  title: { default: titulo, template: `%s | ${site.nome}` },
  description: site.descricao,
  openGraph: {
    title: titulo,
    description: site.descricao,
    siteName: site.nome,
    type: "website",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title: titulo, description: site.descricao },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "Dentist"],
    name: site.nome,
    description: site.descricao,
    ...(site.dominio ? { url: site.dominio } : {}),
    ...(linkInstagram() ? { sameAs: [linkInstagram()] } : {}),
  };
  return (
    <html lang="pt-BR">
      <body className="min-h-screen overflow-x-hidden">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ink">
          Pular para o conteúdo
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="abertura casca-bloco" aria-hidden>
          <Monograma className="abertura-marca" />
          <span className="abertura-fio" />
        </div>
        <span className="progresso" aria-hidden />
        <div className="casca"><Topo /></div>
        <main id="conteudo">{children}</main>
        <div className="casca">
          <Rodape />
          <Flutuantes />
        </div>
        <Lanterna />
        <Efeitos />
        <Eventos />
      </body>
    </html>
  );
}
