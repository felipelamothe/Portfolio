import type { Idioma } from "./textos";

// Datos que no cambian con el idioma.

// PENDIENTE (Felipe): completar con la dirección final (por ejemplo, "https://...").
// Con eso se activan la URL canónica y los enlaces entre idiomas.
export const URL_SITIO: string = "";

export const rutas: Record<Idioma, string> = { es: "/", en: "/en/" };

export const CORREO = "felipelamothe0206@gmail.com";
export const GITHUB = "https://github.com/felipelamothe";
export const LINKEDIN = "https://www.linkedin.com/in/felipelamothe/";

export type Clave = "cetis" | "estudioya" | "avengers";

// En el orden en que se muestran. Con capturas: true, el panel usa inicio.webp (1920 x 1200)
// e inicio-celular.webp (780 x 1688) de public/imagenes/<clave>/.
export const proyectos: { clave: Clave; nombre: string; capturas: boolean }[] = [
  { clave: "cetis", nombre: "Cetis", capturas: true },
  { clave: "estudioya", nombre: "EstudioYA", capturas: true },
  // PENDIENTE (Felipe): capturas de Avengers.
  { clave: "avengers", nombre: "Avengers", capturas: false },
];
