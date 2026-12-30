import type { Textos } from "@/textos";

export function SobreMi({ t }: { t: Textos }) {
  const { id, nombre } = t.secciones.sobreMi;

  return (
    <section id={id} aria-labelledby="titulo-sobre-mi" className="px-margen py-seccion">
      <h2 id="titulo-sobre-mi" className="aparece mb-[clamp(1.75rem,4vw,3.5rem)] text-titulo">
        {nombre}
      </h2>
      <div className="aparece grid gap-x-[7vw] gap-y-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-6 text-frase font-semibold">{t.sobreMi.frase}</p>
          <p className="max-w-[36em] text-suave">{t.sobreMi.detalle}</p>
        </div>
        <div>
          <h3 className="text-[1.375rem] font-bold">{t.sobreMi.formacion}</h3>
          <ul className="divide-y divide-linea">
            {t.sobreMi.estudios.map(({ titulo, lugar }) => (
              <li key={titulo} className="py-[1.125rem]">
                <strong className="block text-[1.1875rem] leading-snug">{titulo}</strong>
                <span className="text-suave">{lugar}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
