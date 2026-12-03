import Link from "next/link";
import { CapaInterna } from "@/components/Secoes";

export default function NaoEncontrada() {
  return (
    <CapaInterna sobre="Página não encontrada" texto={<Link href="/" className="link-gold">Voltar ao início</Link>}>
      Este endereço <em className="gold-text italic">não existe.</em>
    </CapaInterna>
  );
}
