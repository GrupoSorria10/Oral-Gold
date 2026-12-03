import type { Metadata } from "next";
import { CapaInterna, ChamadaFinal, Contato } from "@/components/Secoes";

export const metadata: Metadata = {
  title: "Fale conosco",
  description: "Agendamento, elogios, reclamações e outros assuntos: fale com a equipe do Studio Oral Gold.",
};

export default function FaleConosco() {
  return (
    <>
      <CapaInterna sobre="Fale conosco" texto="Para agendar, use a nossa central. Para elogios, reclamações e outros assuntos, fale com o SAC.">
        Estamos aqui <em className="gold-text italic">para ouvir você.</em>
      </CapaInterna>
      <Contato so="sac" />
      <ChamadaFinal />
    </>
  );
}
