"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { discos } from "@/datos";
import type { Textos } from "@/textos";

const CAMBIO = 1280; // milisegundos que tarda en cambiar el disco

// Los colores de la sección y de la etiqueta del vinilo.
const colores = ({ fondo, texto }: { fondo: string; texto: string }) => ({ "--panel": fondo, "--tinta": texto });

export function Musica({ seccion, t }: { seccion: Textos["secciones"]["musica"]; t: Textos["musica"] }) {
  // vuelta suma 1 al avanzar y resta 1 al volver: de ahí salen el disco, el giro y la cara que queda al frente.
  const [{ vuelta, anterior }, setEstado] = useState({ vuelta: 0, anterior: 0 });
  const ultimoCambio = useRef(-CAMBIO);
  const toque = useRef({ x: 0, y: 0 });

  const discoDe = (v: number) => discos[((v % discos.length) + discos.length) % discos.length];
  const disco = discoDe(vuelta);

  // ahora: el momento del evento, para ignorar los que lleguen durante el cambio.
  function cambiar(paso: 1 | -1, ahora: number) {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!quieto && ahora - ultimoCambio.current < CAMBIO) return;
    ultimoCambio.current = ahora;
    setEstado({ vuelta: vuelta + paso, anterior: vuelta });
  }

  function alPulsarTecla({ key, timeStamp }: KeyboardEvent) {
    if (key === "ArrowRight") cambiar(1, timeStamp);
    if (key === "ArrowLeft") cambiar(-1, timeStamp);
  }

  function alSoltar({ pointerType, clientX, clientY, timeStamp }: PointerEvent) {
    const x = clientX - toque.current.x;
    const y = clientY - toque.current.y;
    if (pointerType !== "mouse" && Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) cambiar(x < 0 ? 1 : -1, timeStamp);
  }

  return (
    <section
      id={seccion.id}
      aria-labelledby="titulo-musica"
      onKeyDown={alPulsarTecla}
      onPointerDown={({ clientX, clientY }) => { toque.current = { x: clientX, y: clientY }; }}
      onPointerUp={alSoltar}
      className="musica grid gap-x-[5vw] gap-y-8 bg-panel px-margen py-bloque text-tinta md:grid-cols-[1fr_1.3fr]"
      style={{ ...colores(disco), "--cambio": `${CAMBIO}ms`, "--vuelta": vuelta } as CSSProperties}
    >
      <h2 id="titulo-musica" className="aparece text-titulo">{seccion.nombre}</h2>

      <div aria-hidden="true" className="aparece w-full max-w-[40rem] md:col-start-2 md:row-span-2 md:row-start-1 md:justify-self-end">
        <div className="giro">
          {/* Dos caras, una de cada lado: la que queda atrás guarda el disco anterior. */}
          {[0, 1].map((cara) => {
            const alFrente = Math.abs(vuelta % 2) === cara;
            const suyo = alFrente ? disco : discoDe(anterior);
            return (
              <div key={cara} className={`cara ${alFrente ? "al-frente" : ""}`} style={colores(suyo) as CSSProperties}>
                <div className="vinilo">
                  <div className="etiqueta"><span>{suyo.artista}</span></div>
                </div>
                <div className="funda">
                  {/* Están todas, para que la próxima ya esté cargada cuando gira. */}
                  {discos.map(({ tapa }) => (
                    <img key={tapa} src={tapa} width={640} height={640} alt="" loading="lazy" className={tapa === suyo.tapa ? "" : "invisible"} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="aparece self-end">
        <div aria-live="polite" aria-atomic="true" className="mb-6">
          <h3 className="mb-1.5 text-subtitulo">{disco.titulo}</h3>
          <p className="text-bajada font-semibold">{disco.artista}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={disco.enlace} className="boton border-current">{t.escuchar}</a>
          <div className="flex gap-3 noscript:hidden">
            {([[-1, t.anterior, "M15 5l-7 7 7 7"], [1, t.siguiente, "M9 5l7 7-7 7"]] as const).map(([paso, nombre, flecha]) => (
              <button
                key={paso}
                type="button"
                aria-label={nombre}
                onClick={({ timeStamp }) => cambiar(paso, timeStamp)}
                className="grid size-12 place-content-center rounded-full border-2 border-current transition-opacity hover:opacity-80"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d={flecha} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
