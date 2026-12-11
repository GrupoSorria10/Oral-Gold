"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useConteudo } from "@/content/conteudo";
import { linkWhatsApp, mensagens, site } from "@/content/site";
import { IconeWhatsApp } from "./Icones";

const CHAVE = "oralgold-cookies";

function carregarGtm(id: string) {
  if (!id || document.getElementById("gtm-oralgold")) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-oralgold";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

/** Botão fixo de WhatsApp e aviso de cookies. */
export function Flutuantes() {
  useConteudo();
  const [aviso, setAviso] = useState(false);

  useEffect(() => {
    let escolha: string | null = null;
    try {
      escolha = localStorage.getItem(CHAVE);
    } catch {}
    if (escolha === "aceito") carregarGtm(site.gtmId);
    const t = setTimeout(() => setAviso(!escolha), 1200);
    const reabrir = () => setAviso(true);
    window.addEventListener("oralgold:cookies", reabrir);
    return () => {
      clearTimeout(t);
      window.removeEventListener("oralgold:cookies", reabrir);
    };
  }, []);

  const decidir = (v: "aceito" | "recusado") => {
    try {
      localStorage.setItem(CHAVE, v);
    } catch {}
    if (v === "aceito") carregarGtm(site.gtmId);
    setAviso(false);
  };

  return (
    <>
      <a
        href={linkWhatsApp(mensagens.agendar)}
        target="_blank"
        rel="noopener"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#f0dca6] via-gold to-[#a9832f] text-ink shadow-[0_14px_40px_-10px_rgba(201,162,75,.8)] transition-transform duration-300 hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30 [animation-duration:2.8s] motion-reduce:hidden" />
        <IconeWhatsApp width={26} height={26} className="relative" />
      </a>

      {aviso && (
        <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-gold/25 bg-coal/95 p-5 shadow-2xl backdrop-blur-xl sm:bottom-6">
          <p className="text-sm leading-relaxed text-ivory/80">
            Usamos cookies para entender como o site é usado e melhorar sua experiência. Você pode aceitar ou recusar os cookies de medição.{" "}
            <Link href="/cookies/" className="text-gold-soft underline underline-offset-4">Saiba mais</Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => decidir("aceito")} className="btn btn-gold !min-h-11 !px-5">Aceitar</button>
            <button type="button" onClick={() => decidir("recusado")} className="btn btn-ghost !min-h-11 !px-5">Recusar</button>
          </div>
        </div>
      )}
    </>
  );
}

export function BotaoPreferenciasCookies() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("oralgold:cookies"))} className="btn btn-ghost">
      Rever preferências de cookies
    </button>
  );
}
