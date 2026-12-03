"use client";

import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const suave = [0.22, 1, 0.36, 1] as const;

/** Entrada suave ao rolar. */
export function Surgir({
  children,
  atraso = 0,
  className,
  y = 32,
}: {
  children: React.ReactNode;
  atraso?: number;
  className?: string;
  y?: number;
}) {
  const reduz = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduz ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={reduz ? { duration: 0 } : { duration: 0.9, delay: atraso, ease: suave }}
    >
      {children}
    </motion.div>
  );
}

/** Número que conta até o valor ao aparecer. */
export function Contador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduz = useReducedMotion();
  const [n, setN] = useState(reduz ? valor : 0);

  useEffect(() => {
    if (!visivel || reduz) return;
    const c = animate(0, valor, { duration: 1.8, ease: suave, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [visivel, valor, reduz]);

  // Anos (4 dígitos entre 1900 e 2100) não levam separador de milhar.
  const ano = valor >= 1900 && valor <= 2100;
  return <span ref={ref}>{ano ? n : n.toLocaleString("pt-BR")}</span>;
}

/** Camada que se desloca devagar com a rolagem (paralaxe). */
export function Paralaxe({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduz = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const escala = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full w-full" style={reduz ? undefined : { y, scale: escala }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Título que revela linha por linha. */
export function TituloRevela({ linhas, className }: { linhas: React.ReactNode[]; className?: string }) {
  const reduz = useReducedMotion();
  return (
    <h1 className={className}>
      {linhas.map((l, i) => (
        <span key={i} className="-mr-4 block overflow-hidden pb-[0.12em] pr-4">
          <motion.span
            className="block"
            initial={reduz ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: suave }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
