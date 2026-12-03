/**
 * Dados gerais do site. Tudo o que está vazio ("" ou null) aparece no site
 * com a marca "A preencher" até receber o valor real.
 */
export const site = {
  nome: "Oral Gold",
  assinatura: "Odontologia de alto padrão",
  descricao:
    "Oral Gold: odontologia de alto padrão, com atendimento reservado, planejamento individual e ambientes pensados para o seu conforto. Agende sua avaliação pelo WhatsApp.",

  /** Endereço final do site, com https:// (ex.: "https://oralgold.com.br"). */
  dominio: "",

  /** Somente números, com 55 + DDD (ex.: "5562999999999"). */
  whatsappCentral: "",
  whatsappCentralExibicao: "",
  whatsappSac: "",
  whatsappSacExibicao: "",

  /** Usuário do Instagram, sem @. */
  instagram: "",

  /** ID do Google Tag Manager (ex.: "GTM-XXXXXXX"). Só carrega após o aceite de cookies. */
  gtmId: "",

  /** Dados legais do rodapé. */
  razaoSocial: "",
  cnpj: "",
  responsavelTecnico: "",

  /** Caminhos em /public. Vazio = espaço reservado visível. */
  fotos: {
    logo: "",
    destaque: "",
    estrutura: ["", "", "", ""],
    historia: "",
  },
};

export const mensagens = {
  agendar: "Olá! Vim pelo site da Oral Gold e gostaria de agendar uma avaliação.",
  agendarUnidade: (unidade: string) =>
    `Olá! Vim pelo site da Oral Gold e gostaria de agendar uma avaliação na unidade ${unidade}.`,
  colaborador:
    "Olá! Vim pelo site da Oral Gold e tenho interesse em oportunidades para colaboradores.",
  dentista:
    "Olá! Vim pelo site da Oral Gold e tenho interesse em atuar como dentista parceiro.",
  sac: (assunto: string) =>
    `Olá! Vim pelo SAC do site da Oral Gold e gostaria de registrar ${assunto}.`,
};

export function linkWhatsApp(mensagem: string, numero: string = site.whatsappCentral) {
  const base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(mensagem)}`;
}

export const linkInstagram = () =>
  site.instagram ? `https://www.instagram.com/${site.instagram}/` : "";

export const menu = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Estrutura", href: "/#estrutura" },
  { rotulo: "Unidades", href: "/#unidades" },
  { rotulo: "Nossa história", href: "/historia/" },
  { rotulo: "Casos", href: "/#casos" },
  { rotulo: "Trabalhe conosco", href: "/#carreiras" },
  { rotulo: "SAC", href: "/#sac" },
];

/** Textos de marca (rascunho para aprovação). */
export const diferenciais = [
  {
    titulo: "Atendimento reservado",
    texto: "Hora marcada, sem pressa, com atenção inteira para você.",
  },
  {
    titulo: "Planejamento individual",
    texto: "Cada sorriso começa por uma avaliação e um plano feito para a sua história.",
  },
  {
    titulo: "Ambientes de alto padrão",
    texto: "Espaços pensados para o seu conforto, do primeiro café à última consulta.",
  },
  {
    titulo: "Cuidado em cada detalhe",
    texto: "Da recepção ao acompanhamento, uma experiência à altura do resultado.",
  },
];

/** Números da história. valor: null = a preencher. */
export const numerosHistoria: { valor: number | null; rotulo: string }[] = [
  { valor: null, rotulo: "Ano de fundação" },
  { valor: null, rotulo: "Unidades Oral Gold" },
  { valor: null, rotulo: "Cidades atendidas" },
  { valor: null, rotulo: "Sorrisos transformados" },
];

/** Texto da página Nossa história. Vazio = a preencher. */
export const historia = {
  resumo: "",
  capitulos: [] as { ano: string; titulo: string; texto: string }[],
};
