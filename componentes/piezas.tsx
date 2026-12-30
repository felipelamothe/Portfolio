import type { ReactNode } from "react";

// Piezas que se repiten en las páginas de proyecto.

export function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="aparece">
      <h2 className="mb-[clamp(1.25rem,2.4vw,2.125rem)] max-w-[17em] text-subtitulo">{titulo}</h2>
      {children}
    </section>
  );
}

type PropsCaptura = { archivo: string; celular?: boolean; alt: string; epigrafe: string; prioridad?: boolean; recorte?: string };

// Todas las capturas miden 1920 x 1200, y las de celular, 780 x 1688. recorte: clase para mostrar solo la parte de arriba.
export function Captura({ archivo, celular, alt, epigrafe, prioridad, recorte = "" }: PropsCaptura) {
  return (
    <figure>
      <img
        src={`/imagenes/${archivo}.webp`}
        width={celular ? 780 : 1920}
        height={celular ? 1688 : 1200}
        alt={alt}
        loading={prioridad ? undefined : "lazy"}
        className={`h-auto w-full rounded-[10px] object-cover object-top transition-transform duration-300 hover:-translate-y-1 outline outline-linea ${recorte}`}
      />
      <figcaption className="mt-2.5 text-suave">{epigrafe}</figcaption>
    </figure>
  );
}

export function Lista({ titulo, items }: { titulo: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="mb-1 text-2xl font-bold">{titulo}</h3>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-b border-linea py-3.5">{item}</li>
        ))}
      </ul>
    </div>
  );
}

// colores: una clase por paso, en orden.
export function Pasos({ pasos, colores }: { pasos: readonly { titulo: string; texto: string }[]; colores: string[] }) {
  return (
    <ol className="grid gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
      {pasos.map(({ titulo, texto }, i) => (
        <li key={titulo} className={`rounded-[10px] px-6 pt-5 pb-6 ${colores[i]}`}>
          <strong className="mb-2 block text-2xl leading-tight">{titulo}</strong>
          {texto}
        </li>
      ))}
    </ol>
  );
}

export function Enlaces({ enlaces }: { enlaces: { texto: string; href: string }[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-7">
      {enlaces.map(({ texto, href }) => (
        <li key={href}>
          <a href={href} className="inline-block py-2 font-bold underline underline-offset-4 hover:decoration-2">{texto}</a>
        </li>
      ))}
    </ul>
  );
}
