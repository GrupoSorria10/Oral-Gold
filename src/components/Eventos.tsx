"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Evento = "visita" | "whatsapp" | "rota" | "instagram";

function enviar(event: Evento, unitId: string) {
  // Só conta o tipo de clique e a unidade: nenhum dado de quem clicou é enviado.
  const corpo = JSON.stringify({ event, unitId: unitId || undefined });
  try {
    if (navigator.sendBeacon?.("/api/events", new Blob([corpo], { type: "application/json" }))) return;
    fetch("/api/events", { method: "POST", headers: { "content-type": "application/json" }, body: corpo, keepalive: true }).catch(() => {});
  } catch {}
}

function unidadeDaPagina() {
  const m = window.location.pathname.match(/\/clinicas\/([a-z0-9-]+)/);
  return m ? m[1] : new URLSearchParams(window.location.search).get("u") || "";
}

/** Registra visitas e cliques (WhatsApp, rota e Instagram) para o relatório do painel. */
export function Eventos() {
  const caminho = usePathname();
  const ativo = !process.env.NEXT_PUBLIC_BASE_PATH;

  useEffect(() => {
    if (ativo && !caminho.startsWith("/admin")) enviar("visita", unidadeDaPagina());
  }, [ativo, caminho]);

  useEffect(() => {
    if (!ativo) return;
    const clique = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a || window.location.pathname.startsWith("/admin")) return;
      const href = a.getAttribute("href") || "";
      const evento: Evento | "" = href.includes("wa.me/")
        ? "whatsapp"
        : href.includes("google.com/maps") || href.includes("maps.app.goo.gl")
          ? "rota"
          : href.includes("instagram.com/")
            ? "instagram"
            : "";
      if (!evento) return;
      const marcado = a.closest("[data-unidade]");
      enviar(evento, marcado?.getAttribute("data-unidade") || unidadeDaPagina());
    };
    document.addEventListener("click", clique, true);
    return () => document.removeEventListener("click", clique, true);
  }, [ativo]);

  return null;
}
