import { textos, type Idioma } from "@/textos";
import { Cabecera } from "./Cabecera";
import { Contacto } from "./Contacto";
import { Formacion } from "./Formacion";
import { Musica } from "./Musica";
import { Portada } from "./Portada";
import { Proyectos } from "./Proyectos";
import { SobreMi } from "./SobreMi";
import { Tecnologias } from "./Tecnologias";

export function Portfolio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];

  return (
    <>
      <Cabecera t={t} idioma={idioma} />
      <main id="contenido">
        <Portada t={t} />
        <SobreMi t={t} />
        <Proyectos t={t} idioma={idioma} />
        <Formacion t={t} />
        <Tecnologias t={t} />
        <Musica seccion={t.secciones.musica} t={t.musica} />
        <Contacto t={t} />
      </main>
      <footer className="bg-azul px-margen pt-[clamp(2.5rem,6vw,5rem)] pb-7 text-white">
        Felipe Lamothe, Buenos Aires, {new Date().getFullYear()}
      </footer>
    </>
  );
}
