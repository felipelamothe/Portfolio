import { textos, type Idioma } from "@/textos";
import { Cabecera } from "./Cabecera";

export function Portfolio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];

  return (
    <>
      <Cabecera t={t} idioma={idioma} />
      <main id="contenido" />
    </>
  );
}
