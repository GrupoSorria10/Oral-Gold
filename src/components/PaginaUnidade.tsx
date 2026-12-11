"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { conteudoPronto, useConteudo } from "@/content/conteudo";
import { linkWhatsApp, mensagens, site } from "@/content/site";
import { mapaIncorporado, rota, unidades } from "@/content/unidades";
import { Foto, Pendente } from "./Base";
import { IconePin, IconeRelogio, IconeSeta, IconeWhatsApp } from "./Icones";
import { Surgir } from "./Movimento";
import { ChamadaFinal } from "./Secoes";

export function PaginaUnidade({ slug }: { slug: string }) {
  useConteudo();
  const u = unidades.find((x) => x.slug === slug && !x.oculta);

  if (!u) {
    return (
      <section className="grain relative flex min-h-[70svh] items-center bg-ink pb-20 pt-36">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          {conteudoPronto() && (
            <>
              <p className="eyebrow justify-center">Studio Oral Gold</p>
              <h1 className="display mt-5 text-5xl sm:text-6xl">Unidade <em className="gold-text italic">não encontrada.</em></h1>
              <p className="mt-8"><Link href="/#unidades" className="link-gold">Ver todas as unidades <IconeSeta /></Link></p>
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-20 pt-36 sm:pt-44">
        <span className="aura -right-40 -top-20 h-[32rem] w-[32rem] opacity-40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Surgir>
            <div><Link href="/#unidades" className="link-gold !text-ivory/60">← Todas as unidades</Link></div>
            <p className="eyebrow mt-8">Studio Oral Gold{u.cidade ? ` · ${u.cidade}` : ""}</p>
            <h1 className="display mt-5 text-6xl sm:text-7xl">
              Unidade <em className="gold-text italic">{u.nome.replace(/^Unidade /, "")}</em>
            </h1>

            <ul className="mt-9 space-y-5 text-lg text-ivory/80">
              <li className="flex gap-4">
                <IconePin className="mt-1 shrink-0 text-gold" />
                <span>
                  {u.endereco || <Pendente o="endereço" />}
                  {u.enderecoConfirmar && <span className="mt-2 block"><Pendente o="confirmar endereço" /></span>}
                </span>
              </li>
              <li className="flex gap-4">
                <IconeRelogio className="mt-1 shrink-0 text-gold" />
                <span>{u.horario || <Pendente o="horário de atendimento" />}</span>
              </li>
            </ul>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={linkWhatsApp(mensagens.agendarUnidade(u.nome), u.whatsapp || site.whatsappCentral)} target="_blank" rel="noopener" data-unidade={u.slug} className="btn btn-gold">
                <IconeWhatsApp width={18} height={18} /> Agendar nesta unidade
              </a>
              <a href={rota(u)} target="_blank" rel="noopener" data-unidade={u.slug} className="btn btn-ghost">Ver rota <IconeSeta /></a>
            </div>
          </Surgir>
          <Surgir atraso={0.15} className={`relative ${u.fotoExtra ? "pb-16 sm:pb-20" : ""}`}>
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] border border-gold/20">
              <Foto src={u.foto} alt={`Fachada da unidade ${u.nome}`} rotulo={`fachada ${u.nome}`} prioridade />
            </div>
            {u.fotoExtra && (
              <div className="absolute bottom-0 right-5 aspect-[3/4] w-36 overflow-hidden rounded-2xl border border-gold/40 shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)] sm:right-8 sm:w-48">
                <Foto src={u.fotoExtra} alt={`Detalhe da unidade ${u.nome}`} rotulo={`detalhe ${u.nome}`} />
              </div>
            )}
          </Surgir>
        </div>
      </section>
      {mapaIncorporado(u) && (
        <section className="border-t border-gold/10 bg-coal py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Surgir>
              <p className="eyebrow">Como chegar</p>
              <div className="mapa mt-7 aspect-[16/10] overflow-hidden rounded-[2rem] border border-gold/20 sm:aspect-[21/9]">
                <iframe src={mapaIncorporado(u)} title={`Mapa da unidade ${u.nome}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full" />
              </div>
            </Surgir>
          </div>
        </section>
      )}
      <ChamadaFinal />
    </>
  );
}

const semMudanca = () => () => {};
function useSlugDoEndereco() {
  return useSyncExternalStore(
    semMudanca,
    () => new URLSearchParams(window.location.search).get("u") || "",
    () => "",
  );
}

/** Página das unidades criadas pelo painel: /unidade/?u=identificador */
export function UnidadePorEndereco() {
  const slug = useSlugDoEndereco();
  return <PaginaUnidade slug={slug} />;
}
