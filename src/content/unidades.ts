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
  /** Segunda foto, mostrada na página da unidade. */
  fotoExtra?: string;
  /** Enquadramento da foto nos quadros verticais (classe object-[x_y]). */
  posicao?: string;
  horario: string;
  /** true = ainda há dados desta unidade a confirmar ou preencher. */
  pendente?: boolean;
};

/**
 * Nomes e cidades confirmados pelo Diego (dez/2026).
 * Endereços, mapas e horários ainda precisam ser informados.
 * O endereço de Ceilândia foi lido da placa na foto ("CNM 1 Bloco G") e deve ser confirmado.
 * A foto do Plano Piloto foi deduzida por eliminação e deve ser confirmada.
 */
export const unidades: Unidade[] = [
  {
    slug: "setor-bueno",
    nome: "Setor Bueno",
    cidade: "Goiânia - GO",
    bairro: "Setor Bueno",
    endereco: "",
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
    endereco: "CNM 1, Bloco G, Ceilândia - DF",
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
    bairro: "Plano Piloto",
    endereco: "",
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

export const cidades = () =>
  Array.from(new Set(unidades.map((u) => u.cidade))).sort((a, b) => a.localeCompare(b, "pt-BR"));
