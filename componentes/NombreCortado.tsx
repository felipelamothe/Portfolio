"use client";

import { useRef } from "react";
import type { Textos } from "@/textos";

// El nombre dibujado dos veces, una capa sobre la otra. La de arriba ("por fuera")
// se recorta en --corte y deja ver la de abajo ("por dentro"). Un control nativo
// de rango, invisible y del tamaño del bloque, mueve ese corte con mouse, dedo o teclado.
export function NombreCortado({ t, trama }: { t: Textos["inicio"]; trama: string }) {
  const bloque = useRef<HTMLDivElement>(null);

  function moverCorte(evento: React.ChangeEvent<HTMLInputElement>) {
    const estilo = bloque.current?.style;
    estilo?.setProperty("animation", "none"); // corta la animación de entrada si sigue en curso
    estilo?.setProperty("--corte", `${evento.target.value}%`);
  }

  return (
    <div ref={bloque} className="nombre relative isolate grid min-h-[52svh] grid-cols-[minmax(0,1fr)] overflow-hidden">
      <h1 className="sr-only">Felipe Lamothe</h1>

      <div aria-hidden="true" className="relative isolate [grid-area:1/1]">
        <p className="nombre__trama absolute inset-0 overflow-hidden px-1">{`${trama} `.repeat(45)}</p>
        <Letras className="nombre__mascara absolute inset-0" />
        <p className="absolute right-margen bottom-5 font-bold text-sobre-bordo">{t.porDentro}</p>
      </div>

      <div aria-hidden="true" className="nombre__fuera relative z-10 grid bg-fondo [grid-area:1/1]">
        <Letras />
        <p className="absolute bottom-5 left-margen font-bold">{t.porFuera}</p>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        defaultValue={57}
        aria-label={t.control}
        onChange={moverCorte}
        className="peer absolute inset-0 z-30 size-full cursor-ew-resize touch-pan-y touch-pinch-zoom opacity-0"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-(--corte) z-20 -ml-0.5 w-1 bg-texto peer-focus-visible:[&>span]:outline-4">
        <span className="absolute bottom-3 left-1/2 grid size-14 -translate-x-1/2 place-content-center rounded-full bg-texto text-fondo outline-offset-3 outline-acento">
          <svg width="32" height="20" viewBox="0 0 32 20" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M10 3 3 10l7 7M22 3l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  );
}

function Letras({ className = "" }: { className?: string }) {
  return (
    <div className={`nombre__letras px-margen pb-10 ${className}`}>
      <span>Felipe</span>
      <span>Lamothe</span>
    </div>
  );
}
