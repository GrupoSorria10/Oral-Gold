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
};

/** Espaços reservados: substituir por casos reais, divulgados com autorização. */
export const casos: Caso[] = [
  { id: "caso-1", titulo: "Caso 01", tipo: "video", capa: "", instagramUrl: "" },
  { id: "caso-2", titulo: "Caso 02", tipo: "video", capa: "", instagramUrl: "" },
  { id: "caso-3", titulo: "Caso 03", tipo: "post", capa: "", instagramUrl: "" },
  { id: "caso-4", titulo: "Caso 04", tipo: "video", capa: "", instagramUrl: "" },
];
