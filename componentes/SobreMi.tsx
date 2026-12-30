import type { Textos } from "@/textos";

export function SobreMi({ t }: { t: Textos }) {
  const { id, nombre } = t.secciones.sobreMi;

  return (
    <section id={id} aria-labelledby="titulo-sobre-mi" className="px-margen py-seccion">
      <h2 id="titulo-sobre-mi" className="aparece mb-[clamp(1.75rem,4vw,3.5rem)] text-titulo">
        {nombre}
      </h2>
      <div className="aparece grid gap-x-[6vw] gap-y-5 md:grid-cols-[1.4fr_1fr]">
        <p className="text-frase font-semibold">{t.sobreMi.frase}</p>
        <p className="max-w-[36em] text-suave">{t.sobreMi.detalle}</p>
      </div>

      <h3 className="aparece mt-bloque mb-[clamp(1.25rem,2.4vw,2.125rem)] text-subtitulo">{t.sobreMi.formacion}</h3>
      <ul>
        {t.sobreMi.estudios.map(({ titulo, lugar, fecha }) => (
          <li key={titulo} className="aparece grid items-baseline gap-x-[6vw] gap-y-1 border-t-2 border-texto py-6 md:grid-cols-[1.4fr_1fr]">
            <strong className="text-lista">{titulo}</strong>
            <p>
              <span className="block text-bajada font-semibold">{lugar}</span>
              <span className="text-suave">{fecha}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
