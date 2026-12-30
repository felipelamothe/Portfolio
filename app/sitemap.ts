import type { MetadataRoute } from "next";
import { proyectos, ruta, URL_SITIO } from "@/datos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [undefined, ...proyectos.map((p) => p.clave)].flatMap((clave) => {
    const languages = { "es-AR": URL_SITIO + ruta("es", clave), en: URL_SITIO + ruta("en", clave) };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
