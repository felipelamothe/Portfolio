import type { Textos } from "@/textos";

export function Tecnologias({ t }: { t: Textos }) {
  const { titulo, usadas, grupos, apiRest, cursada, materias } = t.tecnologias;

  const listas = [
    { nombre: grupos.backend, items: ["Node.js", "NestJS", apiRest, "Passport", "JWT", "RabbitMQ"] },
    { nombre: grupos.datos, items: ["PostgreSQL", "Prisma ORM"] },
    { nombre: grupos.frontend, items: ["React", "Next.js", "Angular", "Tailwind CSS", "TanStack Query", "HTML", "CSS"] },
    { nombre: grupos.lenguajes, items: ["TypeScript", "JavaScript"] },
    { nombre: grupos.herramientas, items: ["Git", "GitHub", "Docker", "Turborepo"] },
  ];

  return (
    <section id={t.secciones.tecnologias.id} className="border-t border-linea px-margen py-seccion">
      <h2 className="text-titulo">{titulo}</h2>

      <h3 className="mt-12 text-sub">{usadas}</h3>
      <dl className="mt-6">
        {listas.map(({ nombre, items }) => (
          <div key={nombre} className="grid items-baseline gap-x-8 gap-y-1 border-t border-linea py-4 md:grid-cols-[12rem_1fr]">
            <dt className="text-suave">{nombre}</dt>
            <dd>
              <ul className="angosta flex flex-wrap gap-x-7 gap-y-1 text-sub font-extrabold">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      {/* En contorno, como en Formación: lo visto en clase, no usado en proyectos. */}
      <h3 className="mt-16 text-sub">{cursada}</h3>
      <dl className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-3">
        {Object.values(materias).map(({ tecnologias, lugar }) => (
          <div key={tecnologias} className="border-t border-linea pt-4">
            <dt className="contorno text-[clamp(1.75rem,1.4rem+0.9vw,2.25rem)] leading-tight font-extrabold tracking-wide">{tecnologias}</dt>
            <dd className="mt-1 text-suave">{lugar}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
