import { textos, type Idioma, type Textos } from "@/textos";
import { Cabecera } from "./Cabecera";
import { Contacto } from "./Contacto";
import { Formacion } from "./Formacion";
import { Inicio } from "./Inicio";
import { Pie } from "./Pie";
import { Proyectos } from "./Proyectos";
import { SobreMi } from "./SobreMi";
import { Tecnologias } from "./Tecnologias";

export function Portfolio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const otro = idioma === "es" ? "en" : "es";

  // De cada sección, la cabecera necesita su nombre y su ancla en los dos idiomas.
  const claves = Object.keys(t.secciones) as (keyof Textos["secciones"])[];
  const secciones = claves.map((clave) => ({
    ...t.secciones[clave],
    idOtro: textos[otro].secciones[clave].id,
  }));

  return (
    <>
      <Cabecera t={t.cabecera} idioma={idioma} secciones={secciones} />
      <main id="contenido">
        <Inicio t={t} />
        <SobreMi t={t} />
        <Formacion t={t} />
        <Proyectos t={t} idioma={idioma} />
        <Tecnologias t={t} />
        <Contacto t={t} />
      </main>
      <Pie t={t} />
    </>
  );
}
