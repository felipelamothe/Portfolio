import type { Textos } from "@/textos";

const COLORES = ["text-menta", "text-rosa", "text-naranja"]; // uno por grupo, en orden

// Espacios duros dentro de cada nombre, para que "Tailwind CSS" no quede en dos renglones.
const sinCortes = (lista: string) => lista.replace(/([^,]) /g, "$1\u00a0");

export function Tecnologias({ t }: { t: Textos }) {
  const { id, nombre } = t.secciones.tecnologias;
  const { grupos, vistas } = t.tecnologias;

  // Oscura en los dos temas, como la presentación de la portada.
  return (
    <section id={id} aria-labelledby="titulo-tecnologias" className="bg-noche px-margen py-bloque text-white">
      <h2 id="titulo-tecnologias" className="aparece mb-[clamp(2rem,4vw,3.5rem)] text-titulo text-violeta">
        {nombre}
      </h2>
      {/* Los dos primeros grupos, a todo el ancho; en pantallas grandes, Herramientas comparte renglón con las vistas en cursos. */}
      <dl className="grid gap-x-[clamp(1rem,1.8vw,1.75rem)] gap-y-[clamp(1.75rem,2.6vw,2.5rem)] lg:grid-cols-[auto_1fr]">
        {grupos.map(({ nombre, lista }, i) => (
          <div key={nombre} className={`marco aparece ${COLORES[i]} ${i < 2 ? "lg:col-span-2" : ""}`}>
            <dt className="rotulo bg-noche">{nombre}</dt>
            <dd className="text-muro font-extrabold">{sinCortes(lista)}</dd>
          </div>
        ))}
        <div className="marco aparece content-center">
          <dt className="rotulo bg-noche">{vistas.nombre}</dt>
          <dd className="text-bajada font-medium">{vistas.lista}</dd>
        </div>
      </dl>
    </section>
  );
}
