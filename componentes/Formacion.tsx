import { estudios } from "@/datos";
import type { Textos } from "@/textos";

type Mes = readonly [anio: number, mes: number];

const enMeses = ([anio, mes]: Mes) => anio * 12 + mes;

export function Formacion({ t }: { t: Textos }) {
  // "Hoy" es el día en que se genera el sitio: la barra se actualiza con cada publicación.
  const hoy = new Date();
  const comienzo = Math.min(...estudios.map(({ inicio }) => enMeses(inicio)));
  const total = enMeses([hoy.getFullYear(), hoy.getMonth() + 1]) + 1 - comienzo;

  return (
    <section id={t.secciones.formacion.id} className="scroll-mt-10 overflow-x-clip px-margen pb-seccion">
      <h2 className="text-titulo">{t.formacion.titulo}</h2>
      <p className="mt-5 text-guia text-suave">{t.formacion.clave}</p>

      <ol className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-[max-content_1fr] lg:gap-x-12">
        {estudios.map((estudio) => {
          const { periodo, titulo, aclaracion, lugar } = t.formacion.estudios[estudio.clave];
          const terminado = "fin" in estudio;
          const desde = ((enMeses(estudio.inicio) - comienzo) / total) * 100;
          const hasta = terminado ? ((enMeses(estudio.fin) + 1 - comienzo) / total) * 100 : 100;

          return (
            <li key={estudio.clave} className="lg:col-span-2 lg:grid lg:grid-cols-subgrid lg:items-end">
              <p className={`angosta text-[clamp(2.5rem,1.1rem+8vw,8.5rem)] leading-[0.95] font-black whitespace-nowrap ${terminado ? "contorno" : ""}`}>
                {periodo}
              </p>
              <div className="mt-4 lg:mt-0 lg:pb-2">
                <h3 className="text-guia leading-tight">{titulo}</h3>
                {aclaracion && <p>{aclaracion}</p>}
                <p className="text-suave">
                  {lugar}. <strong className="text-texto">{terminado ? t.formacion.finalizado : t.formacion.enCurso}</strong>
                </p>
              </div>

              {/* Barra de tiempo: lo que sigue en curso llega hasta el borde de la página. */}
              <div aria-hidden="true" className="relative mt-5 h-3 border-b border-linea lg:col-span-2">
                <span
                  className={`absolute inset-y-0 ${terminado ? "border-2 border-texto" : "bg-acento"}`}
                  style={{ left: `${desde}%`, right: terminado ? `${100 - hasta}%` : "calc(var(--spacing-margen) * -1)" }}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
