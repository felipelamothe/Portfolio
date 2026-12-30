import { codigo } from "@/datos";
import type { Textos } from "@/textos";
import { DemoTurnos } from "./DemoTurnos";
import { Bloque, Captura, Enlaces, Lista } from "./piezas";

export function Cetis({ t: { paginas: { cetis: t } } }: { t: Textos }) {
  return (
    <>
      <div className="grid grid-cols-2 items-start gap-x-[2.5vw] gap-y-7 md:grid-cols-[2.8fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Captura archivo="cetis/inicio" {...t.capturas.inicio} prioridad />
        </div>
        <Captura archivo="cetis/inicio-celular" medidas={[780, 1688]} {...t.capturas.celular} />
        <Captura archivo="cetis/talleres-celular" medidas={[780, 1688]} {...t.capturas.talleres} />
      </div>

      <Bloque titulo={t.desafio.titulo}>
        <div className="grid gap-x-[6vw] gap-y-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="mb-4">{t.desafio.problema}</p>
            <p>{t.desafio.solucion}</p>
            <Enlaces
              enlaces={[
                { texto: t.enlaces.restricciones, href: codigo.restricciones },
                { texto: t.enlaces.prueba, href: codigo.pruebaSimultanea },
              ]}
            />
          </div>
          <DemoTurnos t={t.demo} />
        </div>
      </Bloque>

      <Bloque titulo={t.hoy.titulo}>
        <div className="grid gap-x-[6vw] gap-y-9 md:grid-cols-2">
          <Lista {...t.hoy.funciona} />
          <Lista {...t.hoy.sigue} />
        </div>
        <Enlaces enlaces={[{ texto: t.enlaces.permisos, href: codigo.permisos }]} />
      </Bloque>
    </>
  );
}
