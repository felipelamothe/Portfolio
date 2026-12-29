# Portfolio

Portfolio personal de **Felipe Lamothe**, estudiante de la Tecnicatura Universitaria en Programación (UTN) y becario de formación Full Stack de Fundación Pescar + J.P. Morgan.

Está en español (`/`) y en inglés (`/en`), en modo claro y oscuro. Es un sitio estático: no tiene backend ni base de datos.

## Tecnologías

- Next.js (App Router, exportación estática), React y TypeScript
- Tailwind CSS
- Tipografía [Archivo](https://fonts.google.com/specimen/Archivo), incluida en el proyecto con su licencia (SIL Open Font License)

## Cómo ejecutarlo

Requiere Node.js 20.9 o superior y [pnpm](https://pnpm.io/es/).

```bash
pnpm install
pnpm dev      # desarrollo, en http://localhost:3000
pnpm lint     # revisa el código
pnpm build    # genera el sitio en out/
```

Para ver el resultado final: `python3 -m http.server 8000 -d out` y abrir <http://localhost:8000>.

## Estructura

```text
app/
├── (es)/                Página en español: /
├── en/                  Página en inglés: /en
├── Documento.tsx        <html> compartido: idioma, tipografía y tema
├── globals.css          Colores, escala de letras y estilos propios
├── global-not-found.tsx Página 404, en los dos idiomas
└── fuentes/
componentes/             Una pieza por sección, más los controles
textos/
├── es.ts                Textos en español (referencia)
├── en.ts                Textos en inglés
└── index.ts             Tipo que obliga a que coincidan
datos.ts                 Enlaces, tecnologías, fechas y capturas
metadatos.ts             Título, descripción y Open Graph por idioma
public/                  Imágenes para compartir
```

## Decisiones

- **Idea visual.** El sitio distingue lo que se ve de una aplicación de lo que la hace funcionar. El nombre del inicio se corta para mostrar las tecnologías que tiene adentro, y el bordó siempre marca lo que está "por dentro".
- **Lleno y contorno.** Las letras llenas son lo que curso o uso ahora; las de contorno, lo terminado o visto en clase.
- **Idiomas.** Cada idioma tiene su propio `<html>`, con el atributo `lang` correcto. El tipo `Textos` sale de `es.ts`: si en `en.ts` falta una clave o un elemento de una lista, el build falla.
- **Tema.** Los colores usan `light-dark()` de CSS, que sigue al sistema aun sin JavaScript. El botón guarda la elección, y un script corto en el `<head>` la aplica antes de dibujar la página para que no parpadee. Requiere un navegador de mayo de 2024 o posterior.
- **JavaScript en el navegador.** Solo lo usan los controles: cabecera, tema, corte del nombre y copiar correo. El resto se genera como HTML.
- **Sin librería de animación.** Las pocas animaciones son CSS y se desactivan con `prefers-reduced-motion`.

## Cómo editarlo

- **Un texto:** cambiarlo en `textos/es.ts` y en `textos/en.ts`.
- **Una captura:** guardar la imagen en `public/capturas/` y agregarla en `datos.ts`, con su descripción en los dos idiomas. Solo datos ficticios, nunca de pacientes reales.
- **Los colores:** están al principio de `app/globals.css`.

## Pendiente

- Publicar el sitio y completar `URL_SITIO` en `datos.ts`. Eso activa la imagen para compartir, la URL canónica y los enlaces entre idiomas.
- Capturas de los proyectos.
- Enlace al repositorio de Avengers.
- Completar los comentarios `PENDIENTE` de `textos/es.ts`: desafío y decisión técnica de CETIS, Mercado Pago en EstudioYA y llamadas a la API en Avengers.

## Contacto

- Correo: [felipelamothe0206@gmail.com](mailto:felipelamothe0206@gmail.com)
- GitHub: [felipelamothe](https://github.com/felipelamothe)
- LinkedIn: [Felipe Lamothe](https://www.linkedin.com/in/felipelamothe/)
