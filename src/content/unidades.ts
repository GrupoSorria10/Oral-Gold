export type Unidade = {
  slug: string;
  nome: string;
  cidade: string;
  bairro: string;
  endereco: string;
  /** true = endereço vindo de cadastro público, ainda não confirmado pela clínica. */
  enderecoConfirmar?: boolean;
  /** Link do Google Maps para "Ver rota". */
  mapa: string;
  /** Caminho da foto em /public (ex.: "/fotos/fachada-x.webp"). */
  foto: string;
  /** Segunda foto, mostrada na página da unidade. */
  fotoExtra?: string;
  /** Enquadramento da foto nos quadros verticais (classe object-[x_y]). */
  posicao?: string;
  horario: string;
  /** WhatsApp próprio da unidade (só números, com 55 + DDD). Vazio = usa a central. */
  whatsapp?: string;
  /** true = unidade escondida do site (definido no painel). */
  oculta?: boolean;
  /** true = ainda há dados desta unidade a confirmar ou preencher. */
  pendente?: boolean;
};

/**
 * Nomes e cidades confirmados pelo Diego (dez/2026).
 * Endereços pesquisados em cadastros públicos das empresas (dez/2026):
 *  - Setor Bueno: confirmado em duas fontes.
 *  - Plano Piloto e Ceilândia: uma fonte cada (falta bloco/loja do Plano Piloto); confirmar.
 *  - Catalão: não encontrado.
 * Horários ainda precisam ser informados.
 * A foto do Plano Piloto foi deduzida por eliminação e deve ser confirmada.
 */
export const unidades: Unidade[] = [
  {
    slug: "setor-bueno",
    nome: "Setor Bueno",
    cidade: "Goiânia - GO",
    bairro: "Setor Bueno",
    endereco: "Rua T-37, 2577, Qd. 112, Lt. 07, Setor Bueno, Goiânia - GO, 74230-022",
    mapa: "",
    foto: "/fotos/fachada-espelhada.webp",
    fotoExtra: "/fotos/totem-setor-bueno.webp",
    posicao: "object-[50%_45%]",
    horario: "",
    pendente: true,
  },
  {
    slug: "ceilandia",
    nome: "Ceilândia",
    cidade: "Ceilândia - DF",
    bairro: "Ceilândia",
    endereco: "CNM 1, Bloco G, Lote 1, Ceilândia Centro, Brasília - DF, 72215-507",
    enderecoConfirmar: true,
    mapa: "",
    foto: "/fotos/fachada-ceilandia.webp",
    posicao: "object-[42%_50%]",
    horario: "",
    pendente: true,
  },
  {
    slug: "plano-piloto",
    nome: "Plano Piloto",
    cidade: "Brasília - DF",
    bairro: "Asa Sul",
    endereco: "SCS Quadra 06, Asa Sul, Brasília - DF, 70306-901",
    enderecoConfirmar: true,
    mapa: "",
    foto: "/fotos/fachada-galeria.webp",
    posicao: "object-[50%_28%]",
    horario: "",
    pendente: true,
  },
  {
    slug: "catalao",
    nome: "Catalão",
    cidade: "Catalão - GO",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "/fotos/fachada-esquina-frente.webp",
    posicao: "object-[72%_60%]",
    horario: "",
    pendente: true,
  },
];

/** Unidades que aparecem no site. */
export const visiveis = () => unidades.filter((u) => !u.oculta);

export const cidades = () =>
  Array.from(new Set(visiveis().map((u) => u.cidade).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/** Unidades que têm página própria gerada na publicação; as criadas pelo painel usam /unidade/?u=. */
const comPagina = unidades.map((u) => u.slug);
export const linkUnidade = (slug: string) => (comPagina.includes(slug) ? `/clinicas/${slug}/` : `/unidade/?u=${slug}`);

const busca = (u: Unidade) => (u.endereco ? `Studio Oral Gold, ${u.endereco}` : `Studio Oral Gold ${u.nome} ${u.cidade}`);

/** Link "Ver rota": o mapa informado ou, na falta dele, uma busca no Google Maps. */
export const rota = (u: Unidade) =>
  u.mapa || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca(u))}`;

/** Mapa incorporado na página da unidade (só quando há endereço). */
export const mapaIncorporado = (u: Unidade) =>
  u.endereco ? `https://www.google.com/maps?q=${encodeURIComponent(u.endereco)}&output=embed` : "";
