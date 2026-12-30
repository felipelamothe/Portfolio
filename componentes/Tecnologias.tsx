import type { Textos } from "@/textos";

export function Tecnologias({ t }: { t: Textos }) {
  const { id, nombre } = t.secciones.tecnologias;
  const { grupos, vistas } = t.tecnologias;
  const fila = "aparece grid gap-x-[5vw] gap-y-1 border-t border-linea py-6 md:grid-cols-[12rem_1fr]";

  return (
    <section id={id} aria-labelledby="titulo-tecnologias" className="px-margen pb-seccion">
      <h2 id="titulo-tecnologias" className="aparece mb-[clamp(1.25rem,3vw,2.5rem)] text-titulo">
        {nombre}
      </h2>
      <dl>
        {grupos.map(({ nombre, lista }) => (
          <div key={nombre} className={fila}>
            <dt className="text-suave md:pt-2">{nombre}</dt>
            <dd className="text-lista font-bold">{lista}</dd>
          </div>
        ))}
        <div className={`${fila} pb-0`}>
          <dt className="text-suave">{vistas.nombre}</dt>
          <dd className="text-bajada font-medium">{vistas.lista}</dd>
        </div>
      </dl>
    </section>
  );
}
