export type Caso = {
  id: string;
  titulo: string;
  tipo: "video" | "post";
  /** Capa em /public (ex.: "/casos/caso-1.jpg"). */
  capa: string;
  /** Link da publicação no Instagram (ex.: "https://www.instagram.com/reel/XXXX/"). */
  instagramUrl: string;
  /** Arquivo de vídeo em /public (ex.: "/videos/caso-1.mp4"). Se existir, toca no próprio site. */
  video?: string;
  /** Profissional responsável pelo caso (ex.: "Dra. Fulana · CRO/GO 00000"). */
  credito?: string;
};

/** Caso 01: reel do @studiooralgold indicado pelo cliente. Os demais são espaços reservados, trocados pelo painel. */
export const casos: Caso[] = [
  {
    id: "caso-1",
    titulo: "Reabilitação do sorriso",
    tipo: "video",
    capa: "",
    instagramUrl: "https://www.instagram.com/reel/DZQG7H3R5VL/",
    credito: "Dra. Jéssica Galbiati · CRO/GO 15659",
  },
  { id: "caso-2", titulo: "Caso 02", tipo: "video", capa: "", instagramUrl: "" },
  { id: "caso-3", titulo: "Caso 03", tipo: "post", capa: "", instagramUrl: "" },
  { id: "caso-4", titulo: "Caso 04", tipo: "video", capa: "", instagramUrl: "" },
];
