import type { Textos } from "@/textos";

export function SobreMi({ t }: { t: Textos }) {
  const { id, nombre } = t.secciones.sobreMi;

  return (
    <section id={id} aria-labelledby="titulo-sobre-mi" className="bg-calido px-margen py-seccion">
      <h2 id="titulo-sobre-mi" className="aparece mb-[clamp(1.75rem,4vw,3.5rem)] text-titulo">
        {nombre}
      </h2>
      <div className="aparece grid gap-x-[6vw] gap-y-5 md:grid-cols-[1.4fr_1fr]">
        <p className="text-frase font-semibold">{t.sobreMi.frase}</p>
        <div className="grid max-w-[36em] gap-y-4 text-suave">
          {t.sobreMi.detalle.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
