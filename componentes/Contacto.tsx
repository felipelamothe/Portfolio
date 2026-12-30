import { CORREO, GITHUB, LINKEDIN } from "@/datos";
import type { Textos } from "@/textos";
import { CopiarCorreo } from "./CopiarCorreo";

export function Contacto({ t }: { t: Textos }) {
  const { titulo, texto } = t.contacto;
  const enlace = "inline-block py-2.5 underline underline-offset-4 hover:decoration-2";

  return (
    <section
      id={t.secciones.contacto.id}
      aria-labelledby="titulo-contacto"
      className="grid gap-x-[6vw] gap-y-8 bg-azul px-margen pt-seccion text-white md:grid-cols-[1.4fr_1fr]"
    >
      <div className="aparece">
        <h2 id="titulo-contacto" className="mb-4 text-titulo">{titulo}</h2>
        <p className="max-w-[30em] text-bajada">{texto}</p>
      </div>
      <div className="aparece">
        <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={`mailto:${CORREO}`} className={`${enlace} text-bajada font-bold [overflow-wrap:anywhere]`}>{CORREO}</a>
          <CopiarCorreo t={t.contacto} />
        </div>
        <ul className="flex flex-wrap gap-x-7 border-t border-white/40 pt-3 font-semibold">
          <li><a href={LINKEDIN} className={enlace}>LinkedIn</a></li>
          <li><a href={GITHUB} className={enlace}>GitHub</a></li>
          <li><a href={t.portada.cv} download className={enlace}>{t.portada.descargarCv}</a></li>
        </ul>
      </div>
    </section>
  );
}
