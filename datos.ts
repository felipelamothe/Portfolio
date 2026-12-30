import type { Idioma } from "./textos";

// Datos que no cambian con el idioma.

// Vercel define esta variable al publicar: el dominio propio si hay uno conectado o, si no, el .vercel.app.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const URL_SITIO = dominio ? `https://${dominio}` : "http://localhost:3000";

// ruta("en", "cetis") es /en/cetis/; sin proyecto, el inicio de ese idioma.
export const ruta = (idioma: Idioma, clave?: Clave) => (idioma === "es" ? "/" : "/en/") + (clave ? `${clave}/` : "");

export const CORREO = "felipelamothe0206@gmail.com";
export const GITHUB = "https://github.com/felipelamothe";
export const LINKEDIN = "https://www.linkedin.com/in/felipelamothe/";

export type Clave = "cetis" | "estudioya" | "avengers";

// En el orden en que se muestran. Con capturas: true, el panel del inicio usa inicio.webp (1920 x 1200)
// e inicio-celular.webp (780 x 1688) de public/imagenes/<clave>/.
// color: el mismo que --panel en globals.css, para la barra del navegador en celulares.
type Proyecto = { clave: Clave; nombre: string; color: string; capturas: boolean; repositorio?: string };

export const proyectos: Proyecto[] = [
  { clave: "cetis", nombre: "Cetis", color: "#ffd3d0", capturas: true, repositorio: "https://github.com/felipelamothe/Cetis" },
  { clave: "estudioya", nombre: "EstudioYA", color: "#fb7a26", capturas: true, repositorio: "https://github.com/Isidrofer/EstudioYA" },
  // PENDIENTE (Felipe): capturas de Avengers.
  { clave: "avengers", nombre: "Avengers", color: "#0f3d2e", capturas: false },
];

// Enlaces al código exacto. Apuntan a un commit fijo para que las líneas no se corran.
const CETIS = "https://github.com/felipelamothe/Cetis/blob/582012402fde302157f2fd2a5af1f75466c13160/apps/api";
const ESTUDIOYA = "https://github.com/Isidrofer/EstudioYA/blob/d0960116e7b4812c3048ff8400bff30f9598f0d7";

export const codigo = {
  restricciones: `${CETIS}/prisma/migrations/20261215222538_constraints/migration.sql#L11-L26`,
  pruebaSimultanea: `${CETIS}/test/integration/constraints.spec.ts#L47-L58`,
  permisos: `${CETIS}/src/common/guards/roles.guard.ts`,
  renovacion: `${ESTUDIOYA}/apps/web/src/lib/api.ts#L79-L106`,
  investigacionPagos: `${ESTUDIOYA}/docs/adr/0002-pagos-mercado-pago.md`,
  decisionPagos: `${ESTUDIOYA}/docs/adr/0003-pago-directo-y-suscripciones.md`,
};

export const companeros = [
  // PENDIENTE (Felipe): nombre completo de Isidrofer.
  { nombre: "Isidrofer", github: "https://github.com/Isidrofer" },
  { nombre: "Manuel Anchaval", github: "https://github.com/manchaval" },
];
