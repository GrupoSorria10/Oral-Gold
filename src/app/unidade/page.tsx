import type { Metadata } from "next";
import { UnidadePorEndereco } from "@/components/PaginaUnidade";

export const metadata: Metadata = {
  title: "Unidade",
  description: "Studio Oral Gold: veja o endereço, abra a rota e agende sua avaliação pelo WhatsApp.",
};

export default function Pagina() {
  return <UnidadePorEndereco />;
}
