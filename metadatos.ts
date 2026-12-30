import type { Metadata, Viewport } from "next";
import { rutas, URL_SITIO } from "./datos";
import { textos, type Idioma } from "./textos";

export function crearMetadatos(idioma: Idioma): Metadata {
  const { titulo, descripcion } = textos[idioma].meta;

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
    alternates: { canonical: rutas[idioma], languages: { "es-AR": rutas.es, en: rutas.en } },
    openGraph: { ...metadatos.openGraph, url: rutas[idioma] },
  };
}

// La barra del navegador en celulares toma el azul de la portada.
export const colorNavegador: Viewport = { themeColor: "#2b44f0" };
