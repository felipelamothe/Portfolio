import Link from "next/link";
import { ViewTransition } from "react";
import { proyectos, ruta } from "@/datos";
import type { Idioma, Textos } from "@/textos";

export function Proyectos({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const { id, nombre: titulo } = t.secciones.proyectos;

  return (
    <section id={id} aria-labelledby="titulo-proyectos">
      {/* Con el color del primer proyecto: el título y su panel son una sola pieza. */}
      <div className={`${proyectos[0].clave} bg-panel px-margen pt-bloque text-tinta`}>
        <h2 id="titulo-proyectos" className="aparece text-titulo">{titulo}</h2>
      </div>

      {proyectos.map(({ clave, nombre, capturas }) => {
        const { bajada, detalle, stack, captura } = t.proyectos[clave];
        const compacto = clave === "cetis"; // nombre corto: comparte renglón con las capturas
        const conCola = clave === "avengers"; // la "g" baja y necesita más aire

        return (
          <article
            key={clave}
            className={`${clave} group grid items-end gap-x-[5vw] overflow-hidden bg-panel px-margen pt-panel text-tinta md:grid-cols-[1fr_1.3fr]`}
          >
            <ViewTransition name={`nombre-${clave}`} share="crecer" default="none">
              <h3 className={`aparece w-fit text-nombre text-titular ${conCola ? "mb-[clamp(2.25rem,5.5vw,5.25rem)]" : "mb-7"} ${compacto ? "self-start" : "md:col-span-2"}`}>{nombre}</h3>
            </ViewTransition>

            <div className={`aparece pb-panel ${capturas ? "" : "md:col-span-2"}`}>
              <p className="mb-3.5 max-w-[24em] text-bajada font-semibold">{bajada}</p>
              <p className="mb-6 max-w-[34em] text-tinta-suave">{detalle}</p>
              <p className={`mb-7 font-semibold ${conCola ? "text-titular" : ""}`}>{stack}</p>
              <Link href={ruta(idioma, clave)} className="boton bg-(--boton) text-(--sobre-boton)">
                {t.proyectos.ver} <span className="sr-only">{nombre}</span>
              </Link>
            </div>

            {capturas && (
              // El margen negativo tapa el hueco que deja la imagen al subir.
              <div className={`aparece -mb-2 flex items-end justify-center gap-[3%] transition-transform duration-300 group-hover:-translate-y-2 ${compacto ? "md:col-start-2 md:row-span-2 md:row-start-1" : ""}`}>
                <img
                  src={`/imagenes/${clave}/inicio.webp`}
                  width={1920}
                  height={1200}
                  alt={captura}
                  loading="lazy"
                  className={`hidden rounded-t-xl md:block ${compacto ? "w-[71%]" : `${conCola ? "aspect-[1135/629]" : "aspect-[1280/755]"} w-full object-cover object-top`}`}
                />
                <img
                  src={`/imagenes/${clave}/inicio-celular.webp`}
                  width={780}
                  height={1688}
                  alt={captura}
                  loading="lazy"
                  className={`aspect-[3/4] w-4/5 max-w-80 rounded-t-2xl object-cover object-top ${compacto ? "md:aspect-auto md:w-[26%]" : "md:hidden"}`}
                />
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
