import type { Textos } from "@/textos";

export function SobreMi({ t }: { t: Textos }) {
  const { titulo, texto, datos } = t.sobreMi;

  return (
    <section id={t.secciones.sobreMi.id} aria-label={t.secciones.sobreMi.nombre} className="border-t border-linea px-margen py-seccion">
      <h2 className="angosta max-w-[13ch] text-[clamp(3.5rem,1.2rem+10vw,10.5rem)] leading-[0.88]">{titulo}</h2>
      <p className="mt-8 ml-auto max-w-[36rem] text-guia">{texto}</p>

      <ul className="mt-16 grid gap-x-12 gap-y-10 md:mt-24 md:grid-cols-[1.35fr_1fr_1fr]">
        {[datos.centro, datos.lider, datos.ingles].map((dato) => (
          <li key={dato.titulo} className="border-t-4 border-acento pt-5">
            <h3 className="text-[clamp(2rem,1.2rem+2.2vw,3.5rem)] leading-none">{dato.titulo}</h3>
            <p className="mt-4 max-w-[34ch] text-suave">{dato.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
