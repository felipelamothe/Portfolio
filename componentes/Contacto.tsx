import { CORREO, GITHUB, LINKEDIN } from "@/datos";
import type { Textos } from "@/textos";
import { CopiarCorreo } from "./CopiarCorreo";

export function Contacto({ t }: { t: Textos }) {
  const { titulo, texto } = t.contacto;
  const enlace = "py-2.5 underline underline-offset-4 hover:decoration-2";

  return (
    <section id={t.secciones.contacto.id} aria-labelledby="titulo-contacto" className="bg-azul px-margen pt-[clamp(3rem,6vw,5.625rem)] text-white">
      <h2 id="titulo-contacto" className="aparece mb-[clamp(1.5rem,3vw,2.75rem)] text-afiche">
        {titulo}
      </h2>
      <p className="mb-4 max-w-[30em] text-[1.1875rem]">{texto}</p>
      <div className="flex flex-wrap items-end justify-between gap-x-[5vw] gap-y-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${CORREO}`}
            className="text-[clamp(1.25rem,2.8vw,2.5rem)] leading-tight font-bold tracking-[-0.02em] underline decoration-2 underline-offset-[0.18em] [overflow-wrap:anywhere] hover:decoration-4"
          >
            {CORREO}
          </a>
          <CopiarCorreo t={t.contacto} />
        </div>
        <div className="flex flex-wrap gap-x-7 text-[1.1875rem] font-bold">
          <a href={LINKEDIN} className={enlace}>LinkedIn</a>
          <a href={GITHUB} className={enlace}>GitHub</a>
          <a href={t.portada.cv} download className={enlace}>{t.portada.descargarCv}</a>
        </div>
      </div>
    </section>
  );
}
