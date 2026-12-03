export type Unidade = {
  slug: string;
  nome: string;
  cidade: string;
  bairro: string;
  endereco: string;
  /** Link do Google Maps para "Ver rota". */
  mapa: string;
  /** Caminho da foto em /public (ex.: "/fotos/fachada-x.webp"). */
  foto: string;
  horario: string;
  /** true = ainda há dados desta unidade a confirmar ou preencher. */
  pendente?: boolean;
};

/**
 * Unidades montadas a partir das fotos de fachada recebidas.
 * Nomes, cidades, endereços, mapas e horários ainda precisam ser informados.
 * O endereço de Ceilândia foi lido da placa na foto ("CNM 1 Bloco G") e deve ser confirmado.
 */
export const unidades: Unidade[] = [
  {
    slug: "unidade-1",
    nome: "Unidade 1",
    cidade: "Cidade a confirmar",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "/fotos/fachada-espelhada.webp",
    horario: "",
    pendente: true,
  },
  {
    slug: "ceilandia",
    nome: "Ceilândia",
    cidade: "Ceilândia - DF",
    bairro: "Ceilândia",
    endereco: "CNM 1, Bloco G, Ceilândia - DF",
    mapa: "",
    foto: "/fotos/fachada-ceilandia.webp",
    horario: "",
    pendente: true,
  },
  {
    slug: "unidade-3",
    nome: "Unidade 3",
    cidade: "Cidade a confirmar",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "/fotos/fachada-galeria.webp",
    horario: "",
    pendente: true,
  },
  {
    slug: "unidade-4",
    nome: "Unidade 4",
    cidade: "Cidade a confirmar",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "/fotos/fachada-esquina-frente.webp",
    horario: "",
    pendente: true,
  },
];

export const cidades = () =>
  Array.from(new Set(unidades.map((u) => u.cidade))).sort((a, b) => a.localeCompare(b, "pt-BR"));
