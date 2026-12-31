import Link from "next/link";
import { ViewTransition } from "react";
import { proyectos, ruta, type Clave } from "@/datos";
import { textos, type Idioma } from "@/textos";
import { Avengers } from "./Avengers";
import { Cabecera } from "./Cabecera";
import { Cetis } from "./Cetis";
import { EstudioYA } from "./EstudioYA";
import { FinDeEntrada } from "./FinDeEntrada";

const contenidos = { cetis: Cetis, estudioya: EstudioYA, avengers: Avengers };

export function PaginaProyecto({ clave, idioma }: { clave: Clave; idioma: Idioma }) {
  const t = textos[idioma];
  const { resumen, ficha } = t.paginas[clave];
  const indice = proyectos.findIndex((p) => p.clave === clave);
  const { nombre, repositorio } = proyectos[indice];
  const siguiente = proyectos[(indice + 1) % proyectos.length];
  const Contenido = contenidos[clave];

  return (
    <>
      <FinDeEntrada />
      <Cabecera t={t} idioma={idioma} clave={clave} />
      <main id="contenido">
        <div className={`${clave} bg-panel text-tinta`}>
          <div className="px-margen pt-[clamp(1.75rem,4vw,3.75rem)] pb-[clamp(1.875rem,5.5vw,5.25rem)]">
            <ViewTransition name={`nombre-${clave}`} share="crecer" default="none">
              <h1 className="w-fit text-portada-proyecto text-titular">{nombre}</h1>
            </ViewTransition>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-x-[5vw] gap-y-6 px-margen pb-[clamp(1.75rem,3vw,2.75rem)]">
            <p className="max-w-[26em] flex-[1_1_21rem] text-resumen font-semibold">{resumen}</p>
            {repositorio ? (
              <a href={repositorio} className="boton bg-(--boton) text-(--sobre-boton)">{t.paginas.verRepositorio}</a>
            ) : (
              <p className="font-bold">{t.paginas.repositorioPrivado}</p>
            )}
          </div>
          <dl className="grid gap-x-[4vw] gap-y-4 border-t border-tinta px-margen pt-5 pb-8 sm:grid-cols-3">
            {ficha.map(({ nombre, valor }) => (
              <div key={nombre}>
                <dt className="text-[0.9375rem]">{nombre}</dt>
                <dd className="mt-0.5 text-[1.1875rem] leading-snug font-bold">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* El primer bloque no aparece con el scroll: ya se ve al entrar. */}
        <div className={`${clave} grid gap-y-bloque px-margen py-bloque *:not-first:aparece`}>
          <Contenido t={t} />
        </div>
      </main>

      <Link href={ruta(idioma, siguiente.clave)} className={`${siguiente.clave} group block bg-panel -outline-offset-8 px-margen pt-[clamp(1.75rem,3.5vw,3.25rem)] pb-[clamp(2.25rem,5vw,4.75rem)] text-tinta`}>
        <span className="mb-3.5 block font-semibold">{t.paginas.siguiente}</span>
        <span className="block w-fit text-siguiente font-extrabold text-titular transition-transform duration-300 group-hover:translate-x-2">{siguiente.nombre}</span>
      </Link>
    </>
  );
}
