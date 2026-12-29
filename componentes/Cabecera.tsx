"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { rutas } from "@/datos";
import type { Idioma, Textos } from "@/textos";
import { BotonTema } from "./BotonTema";

type Seccion = { id: string; nombre: string; idOtro: string };
type Props = { t: Textos["cabecera"]; idioma: Idioma; secciones: Seccion[] };

export function Cabecera({ t, idioma, secciones }: Props) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const actual = useSeccionActual(secciones);

  // Al cambiar de idioma se vuelve a la misma sección, con el ancla del otro idioma.
  const rutaOtro = rutas[idioma === "es" ? "en" : "es"] + (actual ? `#${actual.idOtro}` : "");

  // Con Escape se cierra el menú y el foco vuelve al botón.
  function alPresionar(evento: React.KeyboardEvent) {
    if (evento.key !== "Escape" || !menuAbierto) return;
    setMenuAbierto(false);
    document.getElementById("boton-menu")?.focus();
  }

  // Si con Tab se sale de la cabecera, el menú se cierra para no tapar lo que tiene el foco.
  function alSalir({ currentTarget, relatedTarget }: React.FocusEvent) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) setMenuAbierto(false);
  }

  return (
    <header onKeyDown={alPresionar} onBlur={alSalir} className="sticky top-0 z-40 border-b border-linea bg-fondo">
      <div className="flex min-h-16 items-center gap-2 px-margen">
        <a href="#contenido" className="mr-auto py-2 font-extrabold tracking-tight lg:mr-6">
          Felipe Lamothe
        </a>

        <div role="group" aria-label={t.idioma} className="flex font-bold">
          <Idiomas idioma={idioma} rutaOtro={rutaOtro} etiqueta={t.cambiarIdioma} />
        </div>

        <BotonTema etiqueta={t.modoOscuro} />

        <button
          id="boton-menu"
          type="button"
          aria-expanded={menuAbierto}
          aria-controls="menu"
          aria-label={menuAbierto ? t.cerrarMenu : t.abrirMenu}
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="-mr-3 grid size-12 place-content-center hover:text-acento lg:hidden"
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d={menuAbierto ? "M5 5l16 16M21 5L5 21" : "M2 8h22M2 18h22"} />
          </svg>
        </button>

        <nav
          id="menu"
          aria-label={t.menu}
          className={`${menuAbierto ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-linea bg-fondo px-margen pb-6 lg:static lg:block lg:ml-auto lg:border-0 lg:p-0`}
        >
          <ul className="lg:flex lg:gap-7">
            {secciones.map(({ id, nombre }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={actual?.id === id ? "true" : undefined}
                  onClick={() => setMenuAbierto(false)}
                  className="block py-2.5 text-guia font-semibold decoration-2 underline-offset-8 hover:underline aria-[current]:text-acento aria-[current]:underline lg:text-base"
                >
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

// ES / EN siempre en el mismo orden: el actual es texto y el otro, un enlace.
function Idiomas({ idioma, rutaOtro, etiqueta }: { idioma: Idioma; rutaOtro: string; etiqueta: string }) {
  const codigos: Idioma[] = ["es", "en"];

  return codigos.map((codigo) =>
    codigo === idioma ? (
      <span key={codigo} aria-current="true" className="grid h-9 w-10 place-content-center bg-texto text-fondo">
        {codigo.toUpperCase()}
      </span>
    ) : (
      <Link
        key={codigo}
        href={rutaOtro}
        hrefLang={codigo}
        aria-label={etiqueta}
        className="grid h-9 w-10 place-content-center border-2 border-texto hover:bg-linea"
      >
        {codigo.toUpperCase()}
      </Link>
    ),
  );
}

// Devuelve la sección que cruza una línea imaginaria al 40 % de la pantalla.
function useSeccionActual(secciones: Seccion[]) {
  const [idActual, setIdActual] = useState<string | null>(null);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (isIntersecting) setIdActual(target.id);
          else setIdActual((anterior) => (anterior === target.id ? null : anterior));
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const { id } of secciones) {
      const elemento = document.getElementById(id);
      if (elemento) observador.observe(elemento);
    }
    return () => observador.disconnect();
  }, [secciones]);

  return secciones.find(({ id }) => id === idActual);
}
