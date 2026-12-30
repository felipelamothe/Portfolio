import type { Metadata, Viewport } from "next";
import { proyectos, ruta, URL_SITIO, type Clave } from "./datos";
import { textos, type Idioma } from "./textos";

// Sin clave, los del inicio.
export function crearMetadatos(idioma: Idioma, clave?: Clave): Metadata {
  const t = textos[idioma];
  const proyecto = proyectos.find((p) => p.clave === clave);
  const titulo = proyecto ? `${proyecto.nombre} | Felipe Lamothe` : t.meta.titulo;
  const descripcion = clave ? t.paginas[clave].resumen : t.meta.descripcion;

  const metadatos: Metadata = {
    title: titulo,
    description: descripcion,
    openGraph: {
      type: "website",
      title: titulo,
      description: descripcion,
      locale: idioma === "es" ? "es_AR" : "en_US",
      alternateLocale: idioma === "es" ? "en_US" : "es_AR",
    },
  };

  // Todo esto necesita direcciones absolutas: se activa al completar URL_SITIO en datos.ts.
  if (!URL_SITIO) return metadatos;

  return {
    ...metadatos,
    metadataBase: new URL(URL_SITIO),
    alternates: { canonical: ruta(idioma, clave), languages: { "es-AR": ruta("es", clave), en: ruta("en", clave) } },
    openGraph: { ...metadatos.openGraph, url: ruta(idioma, clave) },
  };
}

// La barra del navegador en celulares toma el color de arriba de la página.
export function crearViewport(clave?: Clave): Viewport {
  return { themeColor: proyectos.find((p) => p.clave === clave)?.color ?? "#2b44f0" };
}
