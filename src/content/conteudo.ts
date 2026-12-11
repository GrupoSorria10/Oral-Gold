"use client";

import { useSyncExternalStore } from "react";
import { casos, type Caso } from "./casos";
import { site } from "./site";
import { unidades, type Unidade } from "./unidades";

/** Conteúdo que o painel de ADM edita. Os arquivos desta pasta são o valor padrão. */
export type Config = {
  site: {
    whatsappCentral: string;
    whatsappCentralExibicao: string;
    whatsappSac: string;
    whatsappSacExibicao: string;
    instagram: string;
    razaoSocial: string;
    cnpj: string;
    responsavelTecnico: string;
    fotos: { logo: string; destaque: string; historia: string };
  };
  unidades: Unidade[];
  casos: Caso[];
};

const copia = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

/** Conteúdo padrão (o que está no código), usado pelo painel enquanto nada foi salvo. */
export const padrao: Config = copia({
  site: {
    whatsappCentral: site.whatsappCentral,
    whatsappCentralExibicao: site.whatsappCentralExibicao,
    whatsappSac: site.whatsappSac,
    whatsappSacExibicao: site.whatsappSacExibicao,
    instagram: site.instagram,
    razaoSocial: site.razaoSocial,
    cnpj: site.cnpj,
    responsavelTecnico: site.responsavelTecnico,
    fotos: site.fotos,
  },
  unidades,
  casos,
});

/** Junta o que veio do painel com o padrão (campos novos do código continuam valendo). */
export function completar(c: Partial<Config> | null | undefined): Config {
  const base = copia(padrao);
  if (!c) return base;
  return {
    site: { ...base.site, ...c.site, fotos: { ...base.site.fotos, ...c.site?.fotos } },
    unidades: Array.isArray(c.unidades) ? c.unidades : base.unidades,
    casos: Array.isArray(c.casos) ? c.casos : base.casos,
  };
}

let versao = 0;
let pronto = false;
let iniciou = false;
const ouvintes = new Set<() => void>();
const avisar = () => {
  versao += 1;
  ouvintes.forEach((f) => f());
};

function aplicar(c: Config) {
  const { fotos, ...resto } = c.site;
  Object.assign(site, resto);
  Object.assign(site.fotos, fotos);
  unidades.splice(0, unidades.length, ...c.unidades);
  casos.splice(0, casos.length, ...c.casos);
}

function iniciar() {
  if (iniciou || typeof window === "undefined") return;
  iniciou = true;
  const fim = () => {
    pronto = true;
    avisar();
  };
  // Na cópia de demonstração (GitHub Pages) não existe painel: fica o conteúdo padrão.
  if (process.env.NEXT_PUBLIC_BASE_PATH) {
    queueMicrotask(fim);
    return;
  }
  fetch("/api/site")
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && d.config) aplicar(completar(d.config));
    })
    .catch(() => {})
    .finally(fim);
}

function assinar(f: () => void) {
  ouvintes.add(f);
  iniciar();
  return () => {
    ouvintes.delete(f);
  };
}

/** Faz o componente se redesenhar quando o conteúdo do painel chega. */
export function useConteudo() {
  return useSyncExternalStore(assinar, () => versao, () => 0);
}

/** true depois que a consulta ao painel terminou (com ou sem conteúdo salvo). */
export const conteudoPronto = () => pronto;
