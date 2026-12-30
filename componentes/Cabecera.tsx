import Link from "next/link";
import { rutas } from "@/datos";
import type { Idioma, Textos } from "@/textos";
import { BotonTema } from "./BotonTema";

export function Cabecera({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const otro = idioma === "es" ? "en" : "es";
  const { proyectos, sobreMi, tecnologias, contacto } = t.secciones;

  return (
    <header className="flex flex-wrap items-center gap-x-[clamp(0.75rem,2vw,1.75rem)] gap-y-1 bg-azul px-margen py-3.5 text-white">
      <Link href={rutas[idioma]} className="mr-auto py-2 text-lg font-bold hover:underline">
        Felipe Lamothe
      </Link>

      {/* En celular baja a un segundo renglón. */}
      <nav aria-label={t.cabecera.menu} className="max-sm:order-1 max-sm:w-full">
        <ul className="flex flex-wrap gap-x-[clamp(0.5rem,1.8vw,1.625rem)] font-medium max-sm:justify-between max-sm:text-[0.96875rem]">
          {[proyectos, sobreMi, tecnologias, contacto].map(({ id, nombre }) => (
            <li key={id}>
              <a href={`#${id}`} className="block py-2.5 underline-offset-4 hover:underline">
                {nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Link href={rutas[otro]} hrefLang={otro} aria-label={t.cabecera.cambiarIdioma} className="grid min-h-11 min-w-8 place-content-center font-bold underline underline-offset-4 hover:decoration-2">
        {otro.toUpperCase()}
      </Link>
      <BotonTema etiqueta={t.cabecera.modoOscuro} />
    </header>
  );
}
