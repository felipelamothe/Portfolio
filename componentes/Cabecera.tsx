import Link from "next/link";
import { ruta, type Clave } from "@/datos";
import type { Idioma, Textos } from "@/textos";
import { BotonTema } from "./BotonTema";

// Con clave, es la cabecera de la página de ese proyecto.
export function Cabecera({ t, idioma, clave }: { t: Textos; idioma: Idioma; clave?: Clave }) {
  const otro = idioma === "es" ? "en" : "es";
  const { sobreMi, proyectos, formacion, tecnologias, contacto } = t.secciones;
  // En celular, la navegación baja a un segundo renglón.
  const segundoRenglon = "max-sm:order-1 max-sm:w-full";

  return (
    <header className={`${clave ?? "inicio"} flex flex-wrap items-center gap-x-[clamp(0.75rem,2vw,1.75rem)] gap-y-1 bg-panel px-margen py-3.5 text-tinta`}>
      <Link href={ruta(idioma)} className="mr-auto py-2 text-lg font-bold hover:underline">
        Felipe Lamothe
      </Link>

      {clave ? (
        <div className={segundoRenglon}>
          <Link href={ruta(idioma)} className="inline-block py-2.5 font-bold underline underline-offset-4 hover:decoration-2">
            {t.cabecera.volver}
          </Link>
        </div>
      ) : (
        <nav aria-label={t.cabecera.menu} className={segundoRenglon}>
          <ul className="flex flex-wrap gap-x-[clamp(0.5rem,1.8vw,1.625rem)] font-medium max-sm:justify-between max-sm:text-[0.96875rem]">
            {[sobreMi, proyectos, formacion, tecnologias, contacto].map(({ id, nombre }) => (
              // En pantallas chicas no entran los cinco en un renglón.
              <li key={id} className={id === formacion.id ? "max-md:hidden" : undefined}>
                <a href={`#${id}`} className="block py-2.5 underline-offset-4 hover:underline">
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <Link
        href={ruta(otro, clave)}
        hrefLang={otro}
        aria-label={t.cabecera.cambiarIdioma}
        className="grid min-h-11 min-w-8 place-content-center font-bold underline underline-offset-4 hover:decoration-2"
      >
        {otro.toUpperCase()}
      </Link>
      <BotonTema etiqueta={t.cabecera.modoOscuro} />
    </header>
  );
}
