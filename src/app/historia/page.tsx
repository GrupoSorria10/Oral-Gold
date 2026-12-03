import type { Metadata } from "next";
import { Pendente } from "@/components/Base";
import { Surgir } from "@/components/Movimento";
import { CapaInterna, ChamadaFinal, Numeros } from "@/components/Secoes";
import { historia } from "@/content/site";

export const metadata: Metadata = {
  title: "Nossa história",
  description: "Conheça a trajetória do Studio Oral Gold e os valores que inspiram o nosso cuidado.",
};

export default function Historia() {
  return (
    <>
      <CapaInterna sobre="Nossa história" texto={historia.resumo || <Pendente o="resumo da história do Studio Oral Gold" />}>
        Uma história construída <em className="gold-text italic">sorriso a sorriso.</em>
      </CapaInterna>

      <section className="on-ivory bg-ivory py-20 text-espresso sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8"><Numeros /></div>
      </section>

      <section className="bg-coal py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="eyebrow">Linha do tempo</p>
          {historia.capitulos.length === 0 ? (
            <div className="card mt-10 p-10">
              <Pendente o="marcos da história (ano, título e texto de cada etapa)" />
              <p className="mt-4 leading-relaxed text-mist">
                Aqui entra a linha do tempo do Studio Oral Gold: fundação, novas unidades e conquistas, cada uma com ano, título e um parágrafo.
              </p>
            </div>
          ) : (
            <ol className="mt-12 border-l border-gold/25">
              {historia.capitulos.map((c, i) => (
                <li key={c.ano + c.titulo} className="relative pb-14 pl-10 last:pb-0">
                  <span className="absolute -left-[5px] top-3 h-2.5 w-2.5 rotate-45 bg-gold" />
                  <Surgir atraso={i * 0.05}>
                    <p className="gold-text font-display text-5xl">{c.ano}</p>
                    <h2 className="display mt-3 text-3xl">{c.titulo}</h2>
                    <p className="mt-3 leading-relaxed text-mist">{c.texto}</p>
                  </Surgir>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
      <ChamadaFinal />
    </>
  );
}
