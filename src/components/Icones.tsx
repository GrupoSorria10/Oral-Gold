import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const IconeWhatsApp = (p: P) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24ZM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.42Z" />
  </svg>
);
export const IconeInstagram = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
export const IconeSeta = (p: P) => (
  <svg {...base} width={16} height={16} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const IconePin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const IconeBusca = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
export const IconePlay = (p: P) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);
export const IconeFechar = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const IconeCoracao = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
  </svg>
);
export const IconeBalao = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 5h16v11H9l-5 4V5Z" />
  </svg>
);
export const IconeCarta = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const IconeRelogio = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const Losango = (p: P) => (
  <svg width={10} height={10} viewBox="0 0 10 10" fill="currentColor" aria-hidden {...p}>
    <path d="M5 0 10 5 5 10 0 5Z" />
  </svg>
);

/** Ícones de linha fina dos tratamentos, na mesma ordem da lista em content/site.ts. */
const dente =
  "M8 3.5c-2.2 0-3.8 1.7-3.8 4.2 0 1.9.8 3.1 1.2 4.9.4 1.9.5 4.7 1.2 6.6.4 1.1 1.5 1 1.8-.2.5-1.7.6-4.3 1.6-4.3s1.1 2.6 1.6 4.3c.3 1.2 1.4 1.3 1.8.2.7-1.9.8-4.7 1.2-6.6.4-1.8 1.2-3 1.2-4.9 0-2.5-1.6-4.2-3.8-4.2-1.4 0-2 .8-3 .8s-1.6-.8-3-.8Z";
const extras: React.ReactNode[] = [
  <path key="0" d="M7 9c0-3 2-5 5-5s5 2 5 5c0 1.5-1 2.5-2 2.5H9C8 11.5 7 10.5 7 9ZM12 11.5V21M9.5 14h5M9.5 16.5h5M10.5 19h3" />,
  <path key="1" d="M19 2v3.5M17.25 3.75h3.5" />,
  <path key="2" d="M12 3l1.6 4.9 4.9 1.6-4.9 1.6L12 16l-1.6-4.9-4.9-1.6 4.9-1.6ZM18 16v4M16 18h4" />,
  <path key="3" d="M2.5 9.5h19M10 8h4v3h-4Z" />,
  <path key="4" d="M4 6c0 6 3.5 11 8 11s8-5 8-11M7.5 9v2.5M12 10.5V13M16.5 9v2.5" />,
  <circle key="5" cx="12" cy="8.5" r="1.8" fill="currentColor" />,
  <path key="6" d="M9.8 8.5v6M14.2 8.5v6" />,
  <path key="7" d="M2.5 13c2-2 4-2 6 0s4.5 2 7 0 4-2 6 0" />,
  <path key="8" d="M17 3v6M14 6h6M4 20l10-10 3 3L8 22H4Z" />,
  <path key="9" d="M8.5 9.5h.01M15.5 9.5h.01M8 14c1.1 1.6 2.4 2.4 4 2.4s2.9-.8 4-2.4" />,
];
const semDente = new Set([0, 2, 4, 8]);
const comRosto = 9;

export function IconeTratamento({ i, ...p }: P & { i: number }) {
  return (
    <svg {...base} width={30} height={30} strokeWidth={1.15} {...p}>
      {i === comRosto ? <circle cx="12" cy="12" r="9" /> : !semDente.has(i) && <path d={dente} />}
      {extras[i % extras.length]}
    </svg>
  );
}
