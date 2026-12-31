# Portfolio de Felipe Lamothe

Mi sitio personal: quién soy, mis proyectos, qué música escucho y cómo contactarme. Tiene el inicio y una página por proyecto (Cetis, EstudioYA y Avengers), en español (`/`) y en inglés (`/en/`), con tema claro y oscuro. Es un sitio estático: no tiene backend ni base de datos.

## Cómo ejecutarlo

Requiere Node.js 20.9 o superior (22.18 para los tests) y [pnpm](https://pnpm.io/es/).

```bash
pnpm install
pnpm dev      # desarrollo, en http://localhost:3000
pnpm lint     # revisa el código
pnpm tipos    # revisa los tipos y que no falten traducciones
pnpm test     # prueba la regla de los turnos que se pisan
pnpm build    # genera el sitio en out/
```

Para ver el resultado final: `python3 -m http.server 8000 -d out` y abrir <http://localhost:8000>.

## Tecnologías

- Next.js (App Router, exportación estática), React y TypeScript
- Tailwind CSS
- Tipografía [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), incluida en el proyecto con su licencia (SIL Open Font License)

## Estructura

```text
app/
├── (es)/                Español: inicio y [proyecto]
├── en/                  Inglés: inicio y [proyecto]
├── Documento.tsx        <html> compartido: idioma, tipografía, tema y marca de la primera visita
├── globals.css          Colores, tamaños de letra y animaciones
├── global-not-found.tsx Página 404, en los dos idiomas
├── sitemap.ts, robots.ts
└── fuentes/
componentes/             Una pieza por sección y por página de proyecto
textos/
├── es.ts                Textos en español (referencia)
├── en.ts                Textos en inglés
└── index.ts             Tipo que obliga a que coincidan
datos.ts                 Enlaces, proyectos, discos y compañeros
metadatos.ts             Título, descripción e imagen para compartir de cada página
cv/                      Fuente de los CV
public/                  Imágenes, CV en PDF e imágenes para compartir
```

## Cómo editarlo

**Un texto.** Cambialo en `textos/es.ts` y en `textos/en.ts`. Si falta una clave o un elemento de una lista en inglés, el build falla.

**Un proyecto nuevo**, por ejemplo `tienda`:

1. En `datos.ts`, agregá `"tienda"` a `Clave` y una línea a `proyectos`.
2. En `app/globals.css`, copiá el bloque `.cetis` como `.tienda` y cambiá los colores.
3. En los dos archivos de `textos/`, agregá `tienda` en `proyectos` (el panel del inicio) y en `paginas` (su página).
4. Creá `componentes/Tienda.tsx` con el contenido y sumalo a `contenidos` en `componentes/PaginaProyecto.tsx`.
5. Guardá las capturas en `public/imagenes/tienda/`: `inicio.webp` (1920 x 1200) e `inicio-celular.webp` (780 x 1688). Sin capturas, poné `capturas: false`.
6. Guardá las imágenes para compartir en `public/compartir/`: `es-tienda.jpg` y `en-tienda.jpg` (1200 x 630).

TypeScript avisa si falta alguno de los pasos 1, 3 o 4. Las rutas, el sitemap y el enlace al siguiente proyecto salen solos.

**Un disco.** Sumá una línea a `discos`, en `datos.ts`: título, artista, enlace a Spotify, `fondo` y `texto` (los colores de la sección, con buen contraste entre sí) y `tapa`. Para la tapa, abrí `https://open.spotify.com/oembed?url=` seguido del enlace del disco, copiá `thumbnail_url` y cambiá `ab67616d00001e02` por `ab67616d0000b273`, que es la versión de 640 px. El orden de la lista es el de la sección.

**El CV.** Editá el HTML en `cv/`, abrilo en Chrome, elegí Imprimir y Guardar como PDF (sin encabezados ni pies de página) y reemplazá el archivo en `public/cv/`.

## Cómo publicarlo

En [Vercel](https://vercel.com/new), importá el repositorio y aceptá la configuración que propone. Cada push a `main` publica una versión nueva. El dominio se conecta en Settings > Domains.

La dirección del sitio no está escrita en el código: `datos.ts` la toma de la variable `VERCEL_PROJECT_PRODUCTION_URL`, que Vercel define sola. En otro hosting hay que definirla antes del build (sin `https://`). De ella dependen la URL canónica, el sitemap y las imágenes para compartir. Después de conectar el dominio, volvé a publicar.

## Decisiones

- **Idiomas.** Cada idioma tiene su propio `<html>`, con el atributo `lang` correcto. El tipo `Textos` sale de `es.ts`, y por eso una traducción incompleta no compila.
- **Tema.** Los colores usan `light-dark()` de CSS, que sigue al sistema aun sin JavaScript. El botón guarda la elección y un script corto en el `<head>` la aplica antes de dibujar la página, para que no parpadee. Requiere un navegador de mayo de 2024 o posterior.
- **Animaciones.** Son CSS, sin librerías. Las secciones aparecen según el scroll (`animation-timeline`) y, donde el navegador no lo soporta, se ven directamente. El nombre del proyecto crece del panel a su página con `ViewTransition`, de React. Todo se desactiva con `prefers-reduced-motion`.
- **Entrada.** La primera vez que se entra por el inicio, el nombre de la portada se dibuja con un trazo y se rellena, en 2 segundos. Un script en el `<head>` lo decide con `sessionStorage` antes de dibujar la página. El relleno es el texto real del `h1`; el contorno es un SVG (`componentes/Contorno.tsx`) sacado de la tipografía en peso 800, con las uniones de cada letra resueltas. Si cambian la fuente, el peso o el espaciado del nombre, hay que generarlo de nuevo.
- **Música.** El cambio de disco son transiciones CSS 3D encadenadas, sin Three.js ni GSAP. Las tapas se cargan desde Spotify, sin copiarlas al repositorio. No se cambia con la rueda del mouse, para no trabar el scroll, y no hay audio, solo un enlace a Spotify.
- **Demo de turnos.** Usa en el navegador la misma regla que las restricciones de PostgreSQL en Cetis: dos turnos se pisan si cada uno empieza antes de que termine el otro.
- **Imágenes.** Son WebP ya preparadas, con `<img>`: `next/image` no optimiza en una exportación estática.

## Contacto

- Correo: [felipelamothe0206@gmail.com](mailto:felipelamothe0206@gmail.com)
- GitHub: [felipelamothe](https://github.com/felipelamothe)
- LinkedIn: [Felipe Lamothe](https://www.linkedin.com/in/felipelamothe/)
