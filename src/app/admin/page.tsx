import type { Metadata } from "next";
import { Painel } from "@/components/Painel";

export const metadata: Metadata = {
  title: "Área administrativa",
  robots: { index: false, follow: false },
};

export default function Pagina() {
  return <Painel />;
}
