/**
 * Dados gerais do site. Tudo o que está vazio ("" ou null) aparece no site
 * com a marca "A preencher" até receber o valor real.
 */
export const site = {
  nome: "Studio Oral Gold",
  assinatura: "Odontologia de alto padrão",
  descricao:
    "Studio Oral Gold: odontologia de alto padrão em Goiânia, Brasília, Ceilândia e Catalão. Atendimento reservado, planejamento individual e ambientes pensados para o seu conforto. Agende sua avaliação.",

  /** Endereço final do site, com https:// (ex.: "https://oralgold.com.br"). */
  dominio: "",

  /** Somente números, com 55 + DDD (ex.: "5562999999999"). */
  whatsappCentral: "",
  whatsappCentralExibicao: "",
  whatsappSac: "",
  whatsappSacExibicao: "",

  /** Usuário do Instagram, sem @. */
  instagram: "studiooralgold",

  /** ID do Google Tag Manager (ex.: "GTM-XXXXXXX"). Só carrega após o aceite de cookies. */
  gtmId: "",

  /** Dados legais do rodapé. */
  razaoSocial: "",
  cnpj: "",
  responsavelTecnico: "",

  /** Caminhos em /public. Vazio = espaço reservado visível. */
  fotos: {
    logo: "",
    destaque: "/fotos/fachada-espelhada.webp",
    historia: "/fotos/totem-setor-bueno.webp",
  },
};

/** Prefixa arquivos de /public com a subpasta de publicação, quando houver. */
export const arquivo = (caminho: string) =>
  caminho.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${caminho}` : caminho;

export const mensagens = {
  agendar: "Olá! Vim pelo site do Studio Oral Gold e gostaria de agendar uma avaliação.",
  tratamento: (nome: string) =>
    `Olá! Vim pelo site do Studio Oral Gold e gostaria de saber mais sobre ${nome}.`,
  agendarUnidade: (unidade: string) =>
    `Olá! Vim pelo site do Studio Oral Gold e gostaria de agendar uma avaliação na unidade ${unidade}.`,
  colaborador:
    "Olá! Vim pelo site do Studio Oral Gold e tenho interesse em oportunidades para colaboradores.",
  dentista:
    "Olá! Vim pelo site do Studio Oral Gold e tenho interesse em atuar como dentista parceiro.",
  sac: (assunto: string) =>
    `Olá! Vim pelo SAC do site do Studio Oral Gold e gostaria de registrar ${assunto}.`,
};

export function linkWhatsApp(mensagem: string, numero: string = site.whatsappCentral) {
  const base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(mensagem)}`;
}

export const linkInstagram = () =>
  site.instagram ? `https://www.instagram.com/${site.instagram}/` : "";

export const menu = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Tratamentos", href: "/#tratamentos" },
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
    texto: "Hora marcada e atenção integral, no seu tempo.",
  },
  {
    titulo: "Planejamento individual",
    texto: "Cada plano nasce de uma avaliação cuidadosa e da sua história.",
  },
  {
    titulo: "Ambientes de alto padrão",
    texto: "Espaços desenhados para o seu conforto, da recepção ao consultório.",
  },
  {
    titulo: "Cuidado em cada detalhe",
    texto: "Uma experiência conduzida com delicadeza, do início ao fim.",
  },
];

/** Tratamentos anunciados nas fachadas das unidades. Descrições: rascunho para aprovação. */
export const tratamentos = [
  { nome: "Implantes", texto: "Planejamento individual para repor dentes com naturalidade." },
  { nome: "Facetas", texto: "Forma, cor e proporção em harmonia com o seu rosto." },
  { nome: "Estética", texto: "Procedimentos que valorizam a beleza natural do sorriso." },
  { nome: "Aparelho ortodôntico", texto: "Alinhamento e equilíbrio da mordida, com acompanhamento próximo." },
  { nome: "Próteses", texto: "Reabilitação para sorrir e mastigar com conforto." },
  { nome: "Restaurações", texto: "Dentes recuperados com aparência natural e discreta." },
  { nome: "Tratamento de canal", texto: "Cuidado delicado para preservar o dente." },
  { nome: "Tratamento periodontal", texto: "Saúde da gengiva, a base de todo sorriso." },
  { nome: "Cirurgia", texto: "Procedimentos conduzidos com planejamento e atenção." },
  { nome: "Atendimento infantil", texto: "Acolhimento e paciência para os primeiros sorrisos." },
];

/** Números da história. valor: null = a preencher. */
export const numerosHistoria: { valor: number | null; rotulo: string }[] = [
  { valor: null, rotulo: "Ano de fundação" },
  { valor: null, rotulo: "Unidades" },
  { valor: null, rotulo: "Cidades atendidas" },
  { valor: null, rotulo: "Sorrisos transformados" },
];

/** Texto da página Nossa história. Vazio = a preencher. */
export const historia = {
  resumo: "",
  capitulos: [] as { ano: string; titulo: string; texto: string }[],
};
