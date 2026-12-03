export type Unidade = {
  slug: string;
  nome: string;
  cidade: string;
  bairro: string;
  endereco: string;
  /** Link do Google Maps para "Ver rota". */
  mapa: string;
  /** Caminho da foto em /public (ex.: "/unidades/setor-bueno.webp"). */
  foto: string;
  horario: string;
  /** true = dados de exemplo, ainda não recebidos. */
  pendente?: boolean;
};

/**
 * Lista de unidades. As três abaixo são ESPAÇOS RESERVADOS para mostrar o
 * funcionamento da busca; substituir pelos dados reais da Oral Gold.
 */
export const unidades: Unidade[] = [
  {
    slug: "unidade-1",
    nome: "Unidade 1",
    cidade: "Cidade A",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "",
    horario: "",
    pendente: true,
  },
  {
    slug: "unidade-2",
    nome: "Unidade 2",
    cidade: "Cidade A",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "",
    horario: "",
    pendente: true,
  },
  {
    slug: "unidade-3",
    nome: "Unidade 3",
    cidade: "Cidade B",
    bairro: "",
    endereco: "",
    mapa: "",
    foto: "",
    horario: "",
    pendente: true,
  },
];

export const cidades = () =>
  Array.from(new Set(unidades.map((u) => u.cidade))).sort((a, b) => a.localeCompare(b, "pt-BR"));
