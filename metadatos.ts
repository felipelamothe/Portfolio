import type { Metadata, Viewport } from "next";
import { proyectos, ruta, URL_SITIO, type Clave } from "./datos";
import { textos, type Idioma } from "./textos";

// Sin clave, los del inicio.
export function crearMetadatos(idioma: Idioma, clave?: Clave): Metadata {
  const t = textos[idioma];
  const proyecto = proyectos.find((p) => p.clave === clave);
  const titulo = proyecto ? `${proyecto.nombre} | Felipe Lamothe` : t.meta.titulo;
  const descripcion = clave ? t.paginas[clave].resumen : t.meta.descripcion;

  return {
    metadataBase: new URL(URL_SITIO),
    title: titulo,
    description: descripcion,
    alternates: {
      canonical: ruta(idioma, clave),
      languages: { "es-AR": ruta("es", clave), en: ruta("en", clave), "x-default": ruta("es", clave) },
    },
    openGraph: {
      type: "website",
      title: titulo,
      description: descripcion,
      url: ruta(idioma, clave),
      siteName: "Felipe Lamothe",
      locale: idioma === "es" ? "es_AR" : "en_US",
      alternateLocale: idioma === "es" ? "en_US" : "es_AR",
      images: [{ url: `/compartir/${idioma}-${clave ?? "inicio"}.jpg`, width: 1200, height: 630, alt: titulo }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// La barra del navegador en celulares toma el color de arriba de la página.
export function crearViewport(clave?: Clave): Viewport {
  return { themeColor: proyectos.find((p) => p.clave === clave)?.color ?? "#2b44f0" };
}
