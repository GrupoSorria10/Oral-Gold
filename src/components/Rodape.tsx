"use client";

import Link from "next/link";
import { useConteudo } from "@/content/conteudo";
import { linkInstagram, linkWhatsApp, mensagens, menu, site } from "@/content/site";
import { Logo, Pendente } from "./Base";
import { IconeInstagram, IconeWhatsApp } from "./Icones";

export function Rodape() {
  useConteudo();
  const insta = linkInstagram();
  return (
    <footer className="relative border-t border-gold/15 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed text-mist">
            {site.assinatura}. Encontre sua unidade e fale com nossa central para agendar sua avaliação.
          </p>
          <div className="mt-7 flex gap-3">
            <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-soft transition-colors hover:bg-gold hover:text-ink">
              <IconeWhatsApp />
            </a>
            {insta ? (
              <a href={insta} target="_blank" rel="noopener" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-soft transition-colors hover:bg-gold hover:text-ink">
                <IconeInstagram />
              </a>
            ) : (
              <span className="flex items-center"><Pendente o="Instagram" /></span>
            )}
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Explore</h3>
          <ul className="mt-5 space-y-3 text-mist">
            {menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="transition-colors hover:text-gold-soft">{m.rotulo}</Link>
              </li>
            ))}
            <li><Link href="/fale-conosco/" className="transition-colors hover:text-gold-soft">Fale conosco</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Atendimento</h3>
          <ul className="mt-5 space-y-3 text-mist">
            <li>
              WhatsApp:{" "}
              {site.whatsappCentralExibicao ? (
                <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" className="text-ivory transition-colors hover:text-gold-soft">{site.whatsappCentralExibicao}</a>
              ) : (
                <Pendente o="número da central" />
              )}
            </li>
            <li><Link href="/privacidade/" className="transition-colors hover:text-gold-soft">Privacidade e proteção de dados</Link></li>
            <li><Link href="/cookies/" className="transition-colors hover:text-gold-soft">Política de cookies</Link></li>
          </ul>
        </div>
      </div>

      <p aria-hidden className="marca-gigante contorno select-none px-4 text-center font-sans font-extrabold uppercase">
        <span className="font-light">Oral</span>Gold
      </p>
      <div className="hairline" />
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-sm text-mist/80 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.</p>
        <p className="flex flex-wrap items-center gap-2">
          {site.razaoSocial && site.cnpj ? <span>{site.razaoSocial} · CNPJ {site.cnpj}</span> : <Pendente o="razão social e CNPJ" />}
          {site.responsavelTecnico ? <span>· Resp. técnico: {site.responsavelTecnico}</span> : <Pendente o="responsável técnico e CRO" />}
        </p>
      </div>
    </footer>
  );
}
