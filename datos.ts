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
  { clave: "avengers", nombre: "Avengers", color: "#0f3d2e", capturas: true },
];

// Los de la sección Música, en orden. fondo y texto: los colores de la sección.
// tapa: la imagen de 640 px que publica Spotify. Se carga desde ahí: no se guarda una copia en el repositorio.
export const discos = [
  { titulo: "The Dark Side of the Moon", artista: "Pink Floyd", fondo: "#2a1a4a", texto: "#f4f0ff", enlace: "https://open.spotify.com/album/4LH4d3cOWNNsVw41Gqt2kv", tapa: "https://i.scdn.co/image/ab67616d0000b273db216ca805faf5fe35df4ee6" },
  { titulo: "Back in Black", artista: "AC/DC", fondo: "#161616", texto: "#ffffff", enlace: "https://open.spotify.com/album/6mUdeDZCsExyJLMdAfDuwh", tapa: "https://i.scdn.co/image/ab67616d0000b273ff191d7fbdb5a13eaf84132b" },
  { titulo: "Random Access Memories", artista: "Daft Punk", fondo: "#d9a441", texto: "#1f1503", enlace: "https://open.spotify.com/album/4m2880jivSbbyEGAKfITCa", tapa: "https://i.scdn.co/image/ab67616d0000b2739b9b36b0e22870b9f542d937" },
  { titulo: "Discovery", artista: "Daft Punk", fondo: "#6fd6c9", texto: "#06231f", enlace: "https://open.spotify.com/album/2noRn2Aes5aoNVsU6iWThc", tapa: "https://i.scdn.co/image/ab67616d0000b2731e81bff9807a9e629fce5ade" },
  { titulo: "Brothers in Arms", artista: "Dire Straits", fondo: "#c9dfe8", texto: "#10212e", enlace: "https://open.spotify.com/album/1NF8WUbdC632SIwixiWrLh", tapa: "https://i.scdn.co/image/ab67616d0000b27348cd811e6c34abd3ff00d15f" },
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
