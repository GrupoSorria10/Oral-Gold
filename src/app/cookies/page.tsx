import type { Metadata } from "next";
import { Pendente } from "@/components/Base";
import { BotaoPreferenciasCookies } from "@/components/Flutuantes";
import { CapaInterna } from "@/components/Secoes";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Cookies() {
  return (
    <>
      <CapaInterna sobre="Cookies">Política de <em className="gold-text italic">cookies</em></CapaInterna>
      <section className="bg-coal py-20">
        <div className="prosa mx-auto max-w-3xl px-5 sm:px-8">
          <p><Pendente o="revisão jurídica deste texto (minuta)" /></p>
          <p>Cookies são pequenos arquivos guardados no seu navegador. Neste site eles são usados de duas formas:</p>
          <ul>
            <li><strong className="text-ivory">Necessários:</strong> guardam a sua escolha sobre cookies. Não identificam você.</li>
            <li><strong className="text-ivory">Medição:</strong> só são ativados se você aceitar. Ajudam a entender, de forma agregada, como o site é usado.</li>
          </ul>
          <h2>Mudar a sua escolha</h2>
          <p>Você pode rever a sua decisão quando quiser.</p>
          <div className="mt-6"><BotaoPreferenciasCookies /></div>
        </div>
      </section>
    </>
  );
}
