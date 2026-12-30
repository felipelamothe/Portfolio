"use client";

import { useState } from "react";
import type { Textos } from "@/textos";
import { hora, sePisan, type Turno } from "./turnos";

const DESDE = 600; // 10:00
const HASTA = 735; // 12:15
const DURACION = 45;
const HORARIOS = [600, 615, 630, 645, 660, 675, 690];
const MARCAS = [600, 645, 690, 735];
const OCUPADO: Turno = { inicio: 645, fin: 690 };

const porcentaje = (minutos: number) => `${(minutos / (HASTA - DESDE)) * 100}%`;

export function DemoTurnos({ t }: { t: Textos["paginas"]["cetis"]["demo"] }) {
  const [guardados, setGuardados] = useState([OCUPADO]);
  const [ultimo, setUltimo] = useState<(Turno & { aceptado: boolean }) | null>(null);

  function reservar(inicio: number) {
    const turno = { inicio, fin: inicio + DURACION };
    const aceptado = !guardados.some((otro) => sePisan(otro, turno));
    if (aceptado) setGuardados([...guardados, turno]);
    setUltimo({ ...turno, aceptado });
  }

  function reiniciar() {
    setGuardados([OCUPADO]);
    setUltimo(null);
  }

  const rango = ({ inicio, fin }: Turno) => t.rango.replace("{inicio}", hora(inicio)).replace("{fin}", hora(fin));
  const posicion = ({ inicio }: Turno) => ({ left: porcentaje(inicio - DESDE), width: porcentaje(DURACION) });
  const barra = "absolute rounded-md border-2 px-2.5 py-2 text-[0.9375rem] leading-tight font-bold";

  return (
    <div>
      <p id="demo-consigna" className="mb-4 font-semibold">{t.consigna}</p>

      <div role="group" aria-labelledby="demo-consigna" className="mb-7 flex flex-wrap gap-2">
        {HORARIOS.map((inicio) => (
          <button
            key={inicio}
            type="button"
            onClick={() => reservar(inicio)}
            className="min-h-11 rounded-md border-2 border-current px-3 font-bold transition-colors hover:bg-texto hover:text-fondo"
          >
            {hora(inicio)}
          </button>
        ))}
      </div>

      {/* El dibujo repite lo que dice el mensaje de abajo, por eso los lectores de pantalla lo saltean. */}
      <div aria-hidden="true">
        <div className="relative h-7 border-b border-linea text-[0.9375rem] text-suave">
          {MARCAS.map((minutos) => (
            <span key={minutos} className="absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full" style={{ left: porcentaje(minutos - DESDE) }}>
              {hora(minutos)}
            </span>
          ))}
        </div>
        {/* Los guardados comparten renglón, porque nunca se pisan. El rechazado va abajo. */}
        <div className="relative mt-3.5 h-[5.75rem]">
          {guardados.map((turno) => (
            <div key={turno.inicio} style={posicion(turno)} className={`${barra} top-0 border-fondo bg-panel text-tinta`}>
              {turno === OCUPADO ? t.ocupado : t.tuyo}
            </div>
          ))}
          {ultimo && !ultimo.aceptado && (
            <div style={posicion(ultimo)} className={`${barra} top-11 border-dashed border-rechazo text-rechazo`}>
              {t.rechazado}
            </div>
          )}
        </div>
      </div>

      <div className="flex min-h-14 flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <p role="status" className={`max-w-[26em] font-semibold ${ultimo && !ultimo.aceptado ? "text-rechazo" : ""}`}>
          {ultimo && `${rango(ultimo)} ${ultimo.aceptado ? t.mensajeGuardado : t.mensajeRechazado}`}
        </p>
        {ultimo && (
          <button type="button" onClick={reiniciar} className="min-h-6 font-bold underline underline-offset-4 hover:decoration-2">
            {t.reiniciar}
          </button>
        )}
      </div>

      <p className="mt-3 text-suave">{t.aclaracion}</p>
    </div>
  );
}
