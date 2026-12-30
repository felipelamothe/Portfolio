import { codigo, companeros } from "@/datos";
import type { Textos } from "@/textos";
import { Bloque, Captura, Enlaces, Lista, Pasos } from "./piezas";

const NARANJAS = ["bg-panel text-tinta", "bg-[#ffb27d] text-tinta", "bg-[#ffe3cf] text-tinta"];

export function EstudioYA({ t: { paginas: { estudioya: t } } }: { t: Textos }) {
  return (
    <>
      <Captura archivo="estudioya/inicio" {...t.capturas.inicio} prioridad recorte="aspect-[1280/755]" />

      <Bloque titulo={t.aporte.titulo}>
        <div className="mb-10 grid gap-x-[6vw] gap-y-9 md:grid-cols-2">
          <Lista {...t.aporte.frontend} />
          <Lista {...t.aporte.backend} />
        </div>
        <div className="grid gap-x-[2.5vw] gap-y-7 md:grid-cols-2">
          <Captura archivo="estudioya/registro" {...t.capturas.registro} />
          <Captura archivo="estudioya/ingreso" {...t.capturas.ingreso} />
        </div>
        <p className="mt-8">
          {t.aporte.equipo}{" "}
          {companeros.map(({ nombre, github }, i) => (
            <span key={github}>
              {i > 0 && ` ${t.aporte.y} `}
              <a href={github} className="font-bold underline underline-offset-4 hover:decoration-2">{nombre}</a>
            </span>
          ))}
          .
        </p>
      </Bloque>

      <Bloque titulo={t.sesion.titulo}>
        <p className="mb-7 max-w-[42em]">{t.sesion.texto}</p>
        <Pasos pasos={t.sesion.pasos} colores={NARANJAS} />
        <Enlaces enlaces={[{ texto: t.enlaces.renovacion, href: codigo.renovacion }]} />
      </Bloque>

      <Bloque titulo={t.pagos.titulo}>
        <p className="mb-7 max-w-[42em]">{t.pagos.texto}</p>
        <Pasos pasos={t.pagos.pasos} colores={NARANJAS} />
        <Enlaces
          enlaces={[
            { texto: t.enlaces.investigacion, href: codigo.investigacionPagos },
            { texto: t.enlaces.decision, href: codigo.decisionPagos },
          ]}
        />
      </Bloque>

      <Bloque titulo={t.hoy}>
        <div className="grid gap-x-[2.5vw] gap-y-7 md:grid-cols-2">
          <Captura archivo="estudioya/buscar" {...t.capturas.buscar} />
          <Captura archivo="estudioya/propuesta-agenda" {...t.capturas.agenda} />
        </div>
      </Bloque>
    </>
  );
}
