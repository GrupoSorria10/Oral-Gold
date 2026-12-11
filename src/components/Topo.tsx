"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useConteudo } from "@/content/conteudo";
import { linkWhatsApp, mensagens, menu } from "@/content/site";
import { Logo } from "./Base";
import { IconeFechar, IconeSeta } from "./Icones";

export function Topo() {
  useConteudo();
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    let antes = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      if (Math.abs(y - antes) > 6) {
        setOculto(y > antes && y > 500);
        antes = y;
      }
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [aberto]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${oculto && !aberto ? "-translate-y-full" : ""} ${
          rolou
            ? "border-b border-gold/15 bg-ink/90 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 ${rolou ? "h-16" : "h-20"}`}>
          <Link href="/" aria-label="Studio Oral Gold — início" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-6 xl:flex">
            {menu.slice(1).map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ivory/75 transition-colors hover:text-gold-soft"
              >
                {m.rotulo}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" className="btn btn-gold !hidden !min-h-11 !px-5 sm:!inline-flex">
              Agendar avaliação <IconeSeta />
            </a>
            <button
              type="button"
              onClick={() => setAberto(true)}
              aria-label="Abrir menu"
              aria-expanded={aberto}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-gold/35 xl:hidden"
            >
              <span className="h-px w-5 bg-gold-soft" />
              <span className="h-px w-5 bg-gold-soft" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu em tela cheia (celular e tablet) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-2xl transition-all duration-500 xl:hidden ${
          aberto ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-5 sm:px-8">
          <Logo />
          <button type="button" onClick={() => setAberto(false)} aria-label="Fechar menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 text-gold-soft">
            <IconeFechar />
          </button>
        </div>
        <nav aria-label="Menu" className="flex flex-1 flex-col justify-center gap-1 px-7">
          {menu.map((m, i) => (
            <Link
              key={m.href}
              href={m.href}
              onClick={() => setAberto(false)}
              className="display border-b border-gold/10 py-3 text-[2rem] transition-all duration-500 hover:text-gold-soft"
              style={{ transitionDelay: aberto ? `${80 + i * 45}ms` : "0ms", transform: aberto ? "none" : "translateY(14px)", opacity: aberto ? 1 : 0 }}
            >
              {m.rotulo}
            </Link>
          ))}
        </nav>
        <div className="p-7">
          <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" className="btn btn-gold w-full">
            Agendar avaliação <IconeSeta />
          </a>
        </div>
      </div>
    </>
  );
}
