"use client";

import { useEffect, useState } from "react";
import type { Caso } from "@/content/casos";
import { arquivo } from "@/content/site";
import { Foto, Pendente } from "./Base";
import { IconeFechar, IconePlay } from "./Icones";

const embed = (url: string) => `${url.replace(/\/?(\?.*)?$/, "")}/embed`;

export function Casos({ casos }: { casos: Caso[] }) {
  const [aberto, setAberto] = useState<Caso | null>(null);

  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(null);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [aberto]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {casos.map((c) => (
          <li key={c.id} className="deriva">
            <button
              type="button"
              onClick={() => setAberto(c)}
              className="card card-hover brilho-passa group relative block aspect-[9/14] w-full overflow-hidden text-left"
              aria-label={`${c.tipo === "video" ? "Assistir" : "Ver"} ${c.titulo}`}
            >
              <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105">
                {c.video ? (
                  <video src={arquivo(c.video)} poster={c.capa ? arquivo(c.capa) : undefined} muted loop playsInline autoPlay preload="metadata" className="h-full w-full object-cover" />
                ) : (
                  <Foto src={c.capa} alt={c.titulo} rotulo={`capa ${c.titulo}`} />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              {c.tipo === "video" && (
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-ink/50 text-gold-soft backdrop-blur transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink">
                  <IconePlay />
                </span>
              )}
              <span className="absolute inset-x-5 bottom-14">
                <span className="block text-[0.66rem] font-bold uppercase tracking-[0.24em] text-gold">{c.tipo === "video" ? "Vídeo" : "Publicação"}</span>
                <span className="display mt-1 block text-2xl sm:text-3xl">{c.titulo}</span>
                {c.credito && <span className="mt-1 block text-[0.68rem] leading-snug text-ivory/60">{c.credito}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {aberto && (
        <div role="dialog" aria-modal="true" aria-label={aberto.titulo} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-lg" onClick={() => setAberto(null)}>
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gold/30 bg-coal" onClick={(e) => e.stopPropagation()}>
            <button type="button" autoFocus onClick={() => setAberto(null)} aria-label="Fechar" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 text-gold-soft">
              <IconeFechar />
            </button>
            {aberto.video ? (
              <video src={arquivo(aberto.video)} controls autoPlay playsInline className="max-h-[82vh] w-full bg-black" />
            ) : aberto.instagramUrl ? (
              <iframe src={embed(aberto.instagramUrl)} title={aberto.titulo} className="h-[78vh] w-full bg-white" loading="lazy" allow="encrypted-media" />
            ) : (
              <div className="flex aspect-[9/14] flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="display text-3xl">{aberto.titulo}</p>
                <Pendente o="link da publicação" />
                <p className="text-sm text-mist">Aqui abre o vídeo ou a publicação do Instagram, sem sair do site.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
