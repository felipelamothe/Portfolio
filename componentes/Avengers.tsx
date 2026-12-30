import type { Textos } from "@/textos";
import { Bloque, Captura, Pasos } from "./piezas";

// En claro, los pasos en los que trabajó Felipe.
const VERDES = ["bg-titular text-panel", "bg-panel text-tinta", "bg-panel text-tinta", "bg-titular text-panel"];

export function Avengers({ t: { paginas: { avengers: t } } }: { t: Textos }) {
  return (
    <>
      <Bloque titulo={t.juego.titulo}>
        <Pasos pasos={t.juego.pasos} colores={VERDES} />
        <div className="mt-8 grid gap-x-[2.5vw] gap-y-6 sm:grid-cols-2">
          <Captura archivo="avengers/equipo" medidas={[1135, 629]} {...t.capturas.equipo} />
          <Captura archivo="avengers/inicio" medidas={[1135, 629]} {...t.capturas.batalla} />
        </div>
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
