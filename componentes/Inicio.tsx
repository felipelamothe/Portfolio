import { CORREO, proyectos } from "@/datos";
import type { Textos } from "@/textos";
import { NombreCortado } from "./NombreCortado";

export function Inicio({ t }: { t: Textos }) {
  // Todas las tecnologías de los proyectos, sin repetir: son la trama de las letras.
  const tecnologias = [...new Set(Object.values(proyectos).flatMap((proyecto) => proyecto.tecnologias))];

  return (
    <section aria-label="Felipe Lamothe" className="grid min-h-[calc(100svh-4rem)] grid-rows-[1fr_auto]">
      <NombreCortado t={t.inicio} trama={tecnologias.join(" ")} />

      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 px-margen py-7">
        <p className="text-sub font-bold tracking-tight">
          {t.inicio.rol} <span className="block text-acento">{t.inicio.busco}</span>
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={`#${t.secciones.proyectos.id}`} className="boton border-texto bg-texto text-fondo hover:bg-transparent hover:text-texto">
            {t.inicio.verProyectos}
          </a>
          <a href={`mailto:${CORREO}`} className="boton hover:bg-texto hover:text-fondo">
            {t.inicio.escribirme}
          </a>
        </div>
      </div>
    </section>
  );
}
