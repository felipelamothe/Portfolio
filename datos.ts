import type { Idioma } from "./textos";

// Datos que no cambian con el idioma.

// PENDIENTE (Felipe): completar con la dirección final (por ejemplo, "https://...").
// Con eso se activan la imagen para compartir, la URL canónica y los enlaces entre idiomas.
export const URL_SITIO: string = "";

export const rutas: Record<Idioma, string> = { es: "/", en: "/en/" };

export const CORREO = "felipelamothe0206@gmail.com";
export const GITHUB = "https://github.com/felipelamothe";
export const LINKEDIN = "https://www.linkedin.com/in/felipelamothe/";

type Captura = { archivo: string; ancho: number; alto: number; descripcion: Record<Idioma, string> };

export type Proyecto = { nombre: string; tecnologias: string[]; repositorio?: string; capturas: Captura[] };

// PENDIENTE (Felipe): sumar capturas con datos ficticios. Mientras la lista está vacía, no se muestra nada.
// Van en public/capturas/ y se agregan así:
// { archivo: "/capturas/cetis-recepcion.webp", ancho: 1280, alto: 800,
//   descripcion: { es: "Agenda del día en el panel de recepción.", en: "Daily schedule in the front desk dashboard." } }
export const proyectos: Record<"cetis" | "estudioya" | "avengers", Proyecto> = {
  cetis: {
    nombre: "CETIS",
    tecnologias: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "NestJS", "Passport",
      "JWT", "Argon2", "PostgreSQL", "Prisma", "Docker", "Turborepo",
    ],
    repositorio: "https://github.com/felipelamothe/Cetis",
    capturas: [],
  },
  estudioya: {
    nombre: "EstudioYA",
    tecnologias: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Node.js", "NestJS",
      "RabbitMQ", "PostgreSQL", "Prisma", "Docker",
    ],
    repositorio: "https://github.com/Isidrofer/EstudioYA",
    capturas: [],
  },
  avengers: {
    nombre: "Avengers",
    tecnologias: ["Angular", "NestJS", "Avengers Game API"],
    // PENDIENTE (Felipe): enlace al repositorio.
    capturas: [],
  },
};

// Año y mes de inicio y de fin. Sin fin: en curso.
export const estudios = [
  { clave: "utn", inicio: [2025, 8] },
  { clave: "python", inicio: [2026, 4], fin: [2026, 6] },
  { clave: "pescar", inicio: [2026, 11] },
] as const;
