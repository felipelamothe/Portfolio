import type { Textos } from "@/textos";

export function Formacion({ t }: { t: Textos }) {
  const { id, nombre, estudios } = t.secciones.formacion;

  return (
    <section id={id} aria-labelledby="titulo-formacion" className="bg-lila px-margen py-bloque text-noche">
      <h2 id="titulo-formacion" className="aparece mb-[clamp(2rem,4vw,3.5rem)] text-titulo text-violeta">
        {nombre}
      </h2>
      <ul className="grid gap-y-[clamp(1.75rem,2.6vw,2.5rem)]">
        {estudios.map(({ titulo, lugar, fecha }) => (
          <li key={titulo} className="marco aparece grid items-end gap-x-[4vw] gap-y-2 border-violeta md:grid-cols-[1.6fr_1fr]">
            <strong className="text-subtitulo font-extrabold text-balance">{titulo}</strong>
            <span className="text-bajada font-semibold">{lugar}</span>
            <span className="rotulo bg-lila">{fecha}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
