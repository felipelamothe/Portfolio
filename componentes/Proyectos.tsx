import Image from "next/image";
import type { ReactNode } from "react";
import { proyectos, type Proyecto } from "@/datos";
import type { Idioma, Textos } from "@/textos";

type Props = { t: Textos; idioma: Idioma };

export function Proyectos({ t, idioma }: Props) {
  return (
    <section id={t.secciones.proyectos.id}>
      <Cetis t={t} idioma={idioma} />
      <div className="px-margen">
        <ProyectoEnEquipo clave="estudioya" t={t} idioma={idioma} />
        <ProyectoEnEquipo clave="avengers" t={t} idioma={idioma} />
      </div>
    </section>
  );
}

// El proyecto principal: ocupa todo el ancho y se cuenta por fuera y por dentro, como el nombre.
function Cetis({ t, idioma }: Props) {
  const texto = t.proyectos.cetis;
  const proyecto = proyectos.cetis;

  return (
    <div className="bg-bordo text-sobre-bordo">
      <div className="px-margen pt-seccion pb-12 md:pb-16">
        <h2 className="text-sub">{t.proyectos.titulo}</h2>
        <h3 className="ancha mt-8 -ml-[0.04em] text-[25.5vw] leading-[0.8]">{proyecto.nombre}</h3>
        <div className="mt-10 grid gap-x-16 gap-y-6 md:mt-14 md:grid-cols-[1.5fr_1fr]">
          <p className="max-w-[26ch] text-sub font-bold tracking-tight">{texto.resumen}</p>
          <div className="grid content-start gap-4">
            <p className="text-guia font-bold">{texto.estado}</p>
            <p className="text-guia">{texto.rol}</p>
            <p>{texto.nombreCompleto}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <Cara titulo={t.proyectos.porFuera} partes={texto.fuera} className="bg-fondo text-texto" />
        <Cara titulo={t.proyectos.porDentro} partes={texto.dentro} className="bg-bordo-hondo" />
      </div>

      <div className="grid items-start gap-x-16 gap-y-8 px-margen py-10 md:grid-cols-[1fr_auto]">
        <Detalle resumen={t.proyectos.aporte} nombre={proyecto.nombre}>
          <Lista items={texto.detalle} />
          <Tecnologias titulo={t.proyectos.tecnologias} proyecto={proyecto} />
          <Capturas titulo={t.proyectos.capturas} proyecto={proyecto} idioma={idioma} />
        </Detalle>
        <Repositorio t={t} proyecto={proyecto} />
      </div>
    </div>
  );
}

function Cara({ titulo, partes, className }: { titulo: string; partes: readonly string[]; className: string }) {
  return (
    <div className={`px-margen py-10 md:py-14 ${className}`}>
      <h4 className="text-guia font-bold">{titulo}</h4>
      <ul className="angosta mt-4 grid gap-3 text-[clamp(1.875rem,1.2rem+2.4vw,3.5rem)] leading-none font-extrabold">
        {partes.map((parte) => (
          <li key={parte}>{parte}</li>
        ))}
      </ul>
    </div>
  );
}

function ProyectoEnEquipo({ clave, t, idioma }: Props & { clave: "estudioya" | "avengers" }) {
  const texto = t.proyectos[clave];
  const proyecto = proyectos[clave];

  return (
    <article className="grid gap-x-16 gap-y-6 border-b border-linea py-14 last:border-0 md:grid-cols-[1fr_1.25fr] md:py-20">
      <div>
        <h3 className="angosta text-[clamp(3.25rem,1.4rem+6.4vw,7.5rem)] leading-[0.9]">{proyecto.nombre}</h3>
        <p className="mt-4 text-guia font-bold text-acento">{texto.estado}</p>
      </div>
      <div className="grid gap-5">
        <p className="text-sub font-bold tracking-tight">{texto.resumen}</p>
        <p className="text-suave">{texto.rol}</p>
        <Detalle resumen={t.proyectos.aporte} nombre={proyecto.nombre}>
          <Lista items={texto.detalle} />
          {"equipo" in texto && <Apartado titulo={t.proyectos.equipo}>{texto.equipo}</Apartado>}
          <Apartado titulo={t.proyectos.desafio}>{texto.desafio}</Apartado>
          <Tecnologias titulo={t.proyectos.tecnologias} proyecto={proyecto} />
          <Capturas titulo={t.proyectos.capturas} proyecto={proyecto} idioma={idioma} />
        </Detalle>
        <Repositorio t={t} proyecto={proyecto} />
      </div>
    </article>
  );
}

/* ---------- Piezas compartidas ---------- */

function Detalle({ resumen, nombre, children }: { resumen: string; nombre: string; children: ReactNode }) {
  return (
    <details className="group">
      <summary className="flex w-fit items-center gap-3 py-2 text-guia font-bold underline-offset-8 hover:underline [&::-webkit-details-marker]:hidden">
        {/* Un signo más que, al abrir, pierde la línea vertical y queda en menos. */}
        <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d="M1 10h18" />
          <path d="M10 1v18" className="origin-center transition-transform duration-200 group-open:scale-y-0" />
        </svg>
        <span>
          {resumen}
          <span className="sr-only">: {nombre}</span>
        </span>
      </summary>
      <div className="grid max-w-[42rem] gap-6 pt-5 pb-2">{children}</div>
    </details>
  );
}

function Lista({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid list-disc gap-2.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Apartado({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-bold">{titulo}</h4>
      <p>{children}</p>
    </div>
  );
}

function Tecnologias({ titulo, proyecto }: { titulo: string; proyecto: Proyecto }) {
  return <Apartado titulo={titulo}>{proyecto.tecnologias.join(", ")}</Apartado>;
}

// Sin capturas cargadas en datos.ts no muestra nada.
function Capturas({ titulo, proyecto, idioma }: { titulo: string; proyecto: Proyecto; idioma: Idioma }) {
  if (proyecto.capturas.length === 0) return null;

  return (
    <div>
      <h4 className="font-bold">{titulo}</h4>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {proyecto.capturas.map(({ archivo, ancho, alto, descripcion }) => (
          <li key={archivo}>
            <Image src={archivo} width={ancho} height={alto} alt={descripcion[idioma]} unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Repositorio({ t, proyecto }: { t: Textos; proyecto: Proyecto }) {
  if (!proyecto.repositorio) return null;

  return (
    <a href={proyecto.repositorio} target="_blank" rel="noopener noreferrer" className="boton w-fit hover:bg-texto hover:text-fondo">
      {t.proyectos.repositorio}
      <span className="sr-only">
        : {proyecto.nombre} {t.proyectos.enGitHub}
      </span>
    </a>
  );
}
