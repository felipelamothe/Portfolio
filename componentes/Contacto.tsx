import { CORREO, GITHUB, LINKEDIN } from "@/datos";
import type { Textos } from "@/textos";
import { CopiarCorreo } from "./CopiarCorreo";

export function Contacto({ t }: { t: Textos }) {
  const [usuario, dominio] = CORREO.split("@");

  return (
    <section id={t.secciones.contacto.id} className="bg-bordo px-margen py-seccion text-sobre-bordo">
      <h2 className="text-titulo">{t.contacto.titulo}</h2>
      <p className="mt-5 max-w-[38rem] text-guia">{t.contacto.texto}</p>

      <a
        href={`mailto:${CORREO}`}
        className="angosta mt-12 block w-fit text-[clamp(1.6875rem,0.2rem+6.8vw,7rem)] leading-none font-extrabold decoration-[0.06em] underline-offset-[0.14em] hover:underline"
      >
        {usuario}
        <wbr />@{dominio}
      </a>

      <CopiarCorreo t={t.contacto} />

      <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-3 text-sub font-bold">
        {[{ nombre: "GitHub", url: GITHUB }, { nombre: "LinkedIn", url: LINKEDIN }].map(({ nombre, url }) => (
          <li key={nombre}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-8 hover:decoration-4">
              {nombre}
              <span className="sr-only"> {t.contacto.otraPestana}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
