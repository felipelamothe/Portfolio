import { textos, type Idioma } from "@/textos";
import { Cabecera } from "./Cabecera";
import { Portada } from "./Portada";

export function Portfolio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];

  return (
    <>
      <Cabecera t={t} idioma={idioma} />
      <main id="contenido">
        <Portada t={t} />
      </main>
    </>
  );
}
