"use client";

import { useEffect } from "react";

/** Botões magnéticos (.btn) e cartões com inclinação 3D (.inclina). Só em telas com mouse. */
export function Efeitos() {
  useEffect(() => {
    const mq = (q: string) => window.matchMedia(q).matches;
    if (!mq("(hover: hover) and (pointer: fine)") || mq("(prefers-reduced-motion: reduce)")) return;
    let alvo: HTMLElement | null = null;
    const soltar = (el: HTMLElement) => ["--mx", "--my", "--rx", "--ry"].forEach((v) => el.style.removeProperty(v));
    const mover = (e: PointerEvent) => {
      const t = e.target instanceof Element ? (e.target.closest(".btn, .inclina") as HTMLElement | null) : null;
      if (alvo && alvo !== t) soltar(alvo);
      alvo = t;
      if (!t) return;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (t.classList.contains("btn")) {
        t.style.setProperty("--mx", `${(x * 10).toFixed(1)}px`);
        t.style.setProperty("--my", `${(y * 8).toFixed(1)}px`);
      } else {
        t.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
        t.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      }
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, []);
  return null;
}
