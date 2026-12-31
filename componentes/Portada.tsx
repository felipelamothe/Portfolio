import type { Textos } from "@/textos";
import { Contorno } from "./Contorno";

export function Portada({ t }: { t: Textos }) {
  return (
    <>
      <div className="inicio portada bg-panel text-tinta">
        <h1 className="px-margen">
          <span>
            <Contorno palabra="Felipe" />
            <span className="relleno">Felipe</span>
          </span>{" "}
          <span>
            <Contorno palabra="Lamothe" desde={6} />
            <span className="relleno">Lamothe</span>
          </span>
        </h1>
        <img
          src="/imagenes/felipe-585.webp"
          srcSet="/imagenes/felipe-400.webp 400w, /imagenes/felipe-585.webp 585w"
          sizes="(min-width: 48rem) 26vw, 204px"
          width={585}
          height={934}
          alt={t.portada.foto}
          fetchPriority="high"
        />
      </div>

      {/* Oscura en los dos temas, como en el boceto. */}
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 bg-noche px-margen py-[clamp(1.75rem,2.4vw,2.25rem)] text-white">
        <p className="max-w-[27em] text-guia font-semibold">{t.portada.presentacion}</p>
        <div className="flex flex-wrap gap-3">
          <a href={`#${t.secciones.proyectos.id}`} className="boton bg-white text-noche">
            {t.portada.verProyectos}
          </a>
          <a href={t.portada.cv} download className="boton border-white">
            {t.portada.descargarCv}
          </a>
        </div>
      </div>
    </>
  );
}
