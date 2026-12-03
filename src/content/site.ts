/**
 * Dados gerais do site. Tudo o que está vazio ("" ou null) aparece no site
 * com a marca "A preencher" até receber o valor real.
 */
export const site = {
  nome: "Studio Oral Gold",
  assinatura: "Odontologia de alto padrão",
  descricao:
    "Studio Oral Gold: odontologia de alto padrão, com atendimento reservado, planejamento individual e ambientes pensados para o seu conforto. Agende sua avaliação pelo WhatsApp.",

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
    destaque: "/fotos/fachada-espelhada.webp",
    estrutura: [
      "/fotos/fachada-galeria.webp",
      "/fotos/fachada-ceilandia.webp",
      "/fotos/fachada-esquina-frente.webp",
      "/fotos/fachada-esquina.webp",
    ],
    historia: "/fotos/fachada-esquina.webp",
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

/** Tratamentos anunciados nas fachadas das unidades. Descrições: rascunho para aprovação. */
export const tratamentos = [
  { nome: "Implantes", texto: "Reposição de dentes com planejamento individual." },
  { nome: "Facetas", texto: "Forma e cor do sorriso desenhadas para o seu rosto." },
  { nome: "Estética", texto: "Procedimentos para harmonizar e valorizar o sorriso." },
  { nome: "Aparelho ortodôntico", texto: "Alinhamento dos dentes e correção da mordida." },
  { nome: "Próteses", texto: "Reabilitação para voltar a mastigar e sorrir com conforto." },
  { nome: "Restaurações", texto: "Recuperação de dentes com aparência natural." },
  { nome: "Tratamento de canal", texto: "Cuidado para preservar o dente e aliviar a dor." },
  { nome: "Tratamento periodontal", texto: "Saúde da gengiva e dos tecidos que sustentam os dentes." },
  { nome: "Cirurgia", texto: "Procedimentos cirúrgicos odontológicos com acompanhamento." },
  { nome: "Atendimento infantil", texto: "Cuidado acolhedor para os primeiros sorrisos." },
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
