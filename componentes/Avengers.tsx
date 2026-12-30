import type { Textos } from "@/textos";
import { Bloque, Pasos } from "./piezas";

// En claro, los pasos en los que trabajó Felipe.
const VERDES = ["bg-panel text-tinta", "bg-titular text-panel", "bg-panel text-tinta", "bg-titular text-panel"];

// PENDIENTE (Felipe): capturas de configurar equipo, simulación y batalla final, con <Captura /> debajo de los pasos.
export function Avengers({ t: { paginas: { avengers: t } } }: { t: Textos }) {
  return (
    <>
      <Bloque titulo={t.juego.titulo}>
        <Pasos pasos={t.juego.pasos} colores={VERDES} />
      </Bloque>

      <Bloque titulo={t.equipo.titulo}>
        <div className="grid gap-x-[6vw] gap-y-6 md:grid-cols-2">
          <p className="text-bajada font-semibold">{t.equipo.frase}</p>
          <div>
            <p className="mb-4">{t.equipo.ayuda}</p>
            <p>{t.equipo.aporte}</p>
          </div>
        </div>
      </Bloque>
    </>
  );
}
