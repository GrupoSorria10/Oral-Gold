import { arquivo, site } from "@/content/site";

/** Marca visível de conteúdo que ainda precisa ser enviado. */
export function Pendente({ o = "" }: { o?: string }) {
  return <span className="pendente">A preencher{o ? `: ${o}` : ""}</span>;
}

export function Logo({ className = "" }: { className?: string }) {
  if (site.fotos.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={arquivo(site.fotos.logo)} alt={site.nome} className={`h-10 w-auto ${className}`} />;
  }
  // Letreiro provisório, inspirado na fachada; trocar pelo arquivo oficial do logo.
  return (
    <span className={`inline-flex items-center gap-3 font-sans leading-none ${className}`} aria-label={site.nome}>
      <span aria-hidden className="relative text-[1.9rem] font-extralight tracking-[-0.12em]">
        S<span className="relative z-10 font-normal text-gold">O</span>G
      </span>
      <span aria-hidden className="flex flex-col border-l border-gold/30 pl-3">
        <span className="text-[0.5rem] font-bold tracking-[0.42em] opacity-80">STUDIO</span>
        <span className="mt-1 text-[1.12rem] tracking-[0.06em]">
          <span className="font-light">ORAL</span>
          <span className="font-extrabold">GOLD</span>
        </span>
      </span>
    </span>
  );
}

/** Foto real quando houver; caso contrário, um espaço reservado identificado. */
export function Foto({
  src,
  alt,
  rotulo,
  className = "",
  prioridade = false,
}: {
  src?: string;
  alt: string;
  rotulo: string;
  className?: string;
  prioridade?: boolean;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={arquivo(src)}
        alt={alt}
        loading={prioridade ? "eager" : "lazy"}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Espaço reservado para foto: ${rotulo}`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_20%_10%,#3a2f1a_0%,#1b1710_45%,#0b0906_100%)] ${className}`}
    >
      <span className="anel left-1/2 top-1/2 h-[70%] aspect-square -translate-x-1/2 -translate-y-1/2" />
      <span className="absolute font-sans text-[4rem] font-extralight leading-none tracking-[-0.1em] text-gold/15 select-none">SOG</span>
      <span className="pendente pendente-escura absolute bottom-4 left-4">Foto a enviar: {rotulo}</span>
    </div>
  );
}

export function TituloSecao({
  sobre,
  children,
  texto,
  centro = false,
}: {
  sobre: string;
  children: React.ReactNode;
  texto?: React.ReactNode;
  centro?: boolean;
}) {
  return (
    <div className={centro ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow ${centro ? "justify-center" : ""}`}>{sobre}</p>
      <h2 className="display mt-5 text-[2.6rem] sm:text-6xl">{children}</h2>
      {texto && <p className="mt-6 text-lg leading-relaxed opacity-70">{texto}</p>}
    </div>
  );
}
