"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { linkWhatsApp, mensagens, site } from "@/content/site";
import { linkUnidade, rota, type Unidade } from "@/content/unidades";
import { Foto, Pendente } from "./Base";
import { IconeBusca, IconePin, IconeSeta } from "./Icones";

const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function Unidades({ unidades, cidades }: { unidades: Unidade[]; cidades: string[] }) {
  const [busca, setBusca] = useState("");
  const [cidade, setCidade] = useState("");

  const lista = useMemo(() => {
    const q = semAcento(busca.trim());
    return unidades.filter(
      (u) =>
        (!cidade || u.cidade === cidade) &&
        (!q || semAcento(`${u.nome} ${u.cidade} ${u.bairro} ${u.endereco}`).includes(q)),
    );
  }, [busca, cidade, unidades]);

  const chip = (ativo: boolean) =>
    `rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
      ativo ? "border-gold bg-gold text-ink" : "border-gold/25 text-ivory/70 hover:border-gold/70 hover:text-gold-soft"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-md">
          <span className="sr-only">Buscar unidade por nome, cidade ou bairro</span>
          <IconeBusca className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-gold" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Busque por nome, cidade ou bairro"
            className="h-14 w-full rounded-full border border-gold/25 bg-white/[0.03] pl-14 pr-6 text-ivory placeholder:text-mist/70 focus:border-gold focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por cidade">
          <button type="button" className={chip(!cidade)} aria-pressed={!cidade} onClick={() => setCidade("")}>Todas</button>
          {cidades.map((c) => (
            <button key={c} type="button" className={chip(cidade === c)} aria-pressed={cidade === c} onClick={() => setCidade(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-mist" aria-live="polite">
        {lista.length === 1 ? "1 unidade encontrada" : `${lista.length} unidades encontradas`}
      </p>

      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {lista.map((u) => (
          <li key={u.slug} data-unidade={u.slug} className="card card-hover inclina group flex flex-col overflow-hidden">
            <Link href={linkUnidade(u.slug)} className="relative block aspect-[16/10] overflow-hidden" aria-label={`Ver a unidade ${u.nome}`}>
              <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105">
                <Foto src={u.foto} alt={`Fachada da unidade ${u.nome}`} rotulo={`fachada ${u.nome}`} />
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold-soft backdrop-blur">
                {u.cidade}
              </span>
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="display text-3xl">
                <Link href={linkUnidade(u.slug)} className="transition-colors hover:text-gold-soft">{u.nome}</Link>
              </h3>
              <p className="mt-3 flex flex-1 gap-2 text-sm leading-relaxed text-mist">
                <IconePin width={16} height={16} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {u.endereco || <Pendente o="endereço" />}
                  {u.enderecoConfirmar && <span className="mt-2 block"><Pendente o="confirmar endereço" /></span>}
                </span>
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-gold/12 pt-5">
                <a href={linkWhatsApp(mensagens.agendarUnidade(u.nome), u.whatsapp || site.whatsappCentral)} target="_blank" rel="noopener" className="link-gold">
                  Agendar <IconeSeta />
                </a>
                <a href={rota(u)} target="_blank" rel="noopener" className="link-gold !text-ivory/70">Ver rota <IconeSeta /></a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {lista.length === 0 && (
        <div className="card mt-6 p-10 text-center">
          <p className="display text-3xl">Nenhuma unidade encontrada</p>
          <p className="mt-3 text-mist">Tente outro nome, cidade ou bairro, ou fale com a nossa central.</p>
          <button type="button" className="btn btn-ghost mt-6" onClick={() => { setBusca(""); setCidade(""); }}>Limpar filtros</button>
        </div>
      )}
    </div>
  );
}
