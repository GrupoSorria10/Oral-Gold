import type { Metadata } from "next";
import { Pendente } from "@/components/Base";
import { CapaInterna } from "@/components/Secoes";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacidade e proteção de dados" };

export default function Privacidade() {
  return (
    <>
      <CapaInterna sobre="Privacidade">Privacidade e <em className="gold-text italic">proteção de dados</em></CapaInterna>
      <section className="bg-coal py-20">
        <div className="prosa mx-auto max-w-3xl px-5 sm:px-8">
          <p><Pendente o="revisão jurídica deste texto (minuta)" /></p>
          <p>
            Esta página explica, de forma resumida, como a {site.nome} trata dados pessoais neste site, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>
          <h2>Quem é o responsável</h2>
          <p>{site.razaoSocial && site.cnpj ? `${site.razaoSocial}, CNPJ ${site.cnpj}.` : <Pendente o="razão social, CNPJ e contato do encarregado de dados" />}</p>
          <h2>Quais dados este site trata</h2>
          <ul>
            <li>Este site não tem formulários de cadastro. O contato acontece pelo WhatsApp, por iniciativa sua.</li>
            <li>Se você aceitar os cookies de medição, coletamos dados de navegação de forma agregada (páginas visitadas, origem do acesso, tipo de aparelho).</li>
          </ul>
          <h2>Para que usamos</h2>
          <ul>
            <li>Atender ao seu pedido de agendamento ou de contato.</li>
            <li>Entender como o site é usado, para melhorá-lo.</li>
          </ul>
          <h2>Seus direitos</h2>
          <p>
            Você pode pedir confirmação, acesso, correção ou exclusão dos seus dados, e revogar o consentimento a qualquer momento, pelos canais de atendimento indicados neste site.
          </p>
        </div>
      </section>
    </>
  );
}
