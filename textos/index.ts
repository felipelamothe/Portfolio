import { en } from "./en";
import { es } from "./es";

export type Idioma = "es" | "en";

// Copia la forma de es.ts y cambia cada texto literal por string.
// Conserva las claves y el largo de las listas, así TypeScript detecta lo que falte en en.ts.
type Traduccion<T> = T extends string ? string : { [Clave in keyof T]: Traduccion<T[Clave]> };

export type Textos = Traduccion<typeof es>;

export const textos: Record<Idioma, Textos> = { es, en };
