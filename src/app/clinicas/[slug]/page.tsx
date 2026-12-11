import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaUnidade } from "@/components/PaginaUnidade";
import { site } from "@/content/site";
import { rota, unidades } from "@/content/unidades";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => unidades.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const u = unidades.find((x) => x.slug === slug);
  if (!u) return {};
  return {
    title: `${u.nome} · ${u.cidade}`,
    description: `Studio Oral Gold ${u.nome}, em ${u.cidade}. Veja o endereço, abra a rota e agende sua avaliação pelo WhatsApp.`,
  };
}

export default async function Pagina({ params }: Props) {
  const { slug } = await params;
  const u = unidades.find((x) => x.slug === slug);
  if (!u) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: `${site.nome} ${u.nome}`,
    ...(u.endereco ? { address: u.endereco } : {}),
    hasMap: rota(u),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PaginaUnidade slug={slug} />
    </>
  );
}
