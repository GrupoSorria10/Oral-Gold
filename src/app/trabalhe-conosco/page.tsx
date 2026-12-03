import type { Metadata } from "next";
import { CapaInterna, Contato } from "@/components/Secoes";

export const metadata: Metadata = {
  title: "Trabalhe conosco",
  description: "Manifeste interesse em oportunidades no Studio Oral Gold, como colaborador ou dentista parceiro.",
};

export default function TrabalheConosco() {
  return (
    <>
      <CapaInterna sobre="Faça parte do time" texto="Buscamos pessoas que gostam de receber bem e de fazer bem feito. Escolha o seu perfil abaixo e fale com a nossa equipe pelo WhatsApp.">
        Trabalhe <em className="gold-text italic">com a gente.</em>
      </CapaInterna>
      <Contato so="carreiras" />
    </>
  );
}
