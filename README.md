# Portfolio

Portfolio personal de **Felipe Lamothe**, estudiante de la Tecnicatura Universitaria en Programación (UTN) y becario de formación Full Stack de Fundación Pescar + J.P. Morgan.

Presenta mi perfil, mi formación, una primera selección de proyectos, las tecnologías con las que trabajo y mis datos de contacto. Forma parte del desafío de cierre del Módulo 4.

**Estado actual:** Preentrega en desarrollo.

## Tecnologías utilizadas

- HTML5 semántico
- CSS3 (variables, Grid, Flexbox y media queries)
- JavaScript puro

No usa frameworks ni dependencias externas. La tipografía, [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), está incluida en el proyecto con su licencia (SIL Open Font License).

## Estructura de carpetas

```text
Portfolio/
├── index.html                    Contenido y estructura
├── styles.css                    Diseño y adaptación a cada pantalla
├── app.js                        Interacciones
├── README.md
└── assets/
    ├── fonts/
    │   ├── schibsted-grotesk.woff2
    │   └── LICENSE.txt
    └── images/
        ├── capas-full-stack.svg  Ilustración del inicio
        └── favicon.svg           Ícono de la pestaña
```

## Cómo ejecutarlo localmente

No requiere instalación. Se puede abrir `index.html` directamente en el navegador o usar un servidor local, desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Luego, abrir <http://localhost:8000>. El servidor se detiene con `Ctrl + C`.

## Funcionalidades

- Diseño adaptable a computadoras, tablets y celulares.
- Menú hamburguesa en pantallas chicas.
- Desplazamiento suave e indicador de la sección actual.
- Modo oscuro: sigue la preferencia del sistema, se cambia con un botón y recuerda la elección.
- Detalle de cada proyecto desplegable con `<details>`, que funciona sin JavaScript.
- Botón para copiar el correo, con confirmación visible y para lectores de pantalla.
- Metadatos Open Graph para compartir el sitio en LinkedIn.
- Diagramas de proyectos interactivos: al elegir una capa se resaltan sus tecnologías.
- Navegación con teclado y respeto por la preferencia de movimiento reducido.
- Año del footer automático.

## Modo oscuro

- Los colores están al principio de `styles.css`. `light-dark(claro, oscuro)` elige uno según `color-scheme`, sin repetir reglas para cada tema. Requiere un navegador de mayo de 2024 o posterior.
- Sin elección guardada, manda la preferencia del sistema.
- El botón guarda la elección en `localStorage`. Un script corto en el `<head>` la aplica antes de que se dibuje la página, para que no parpadee.

## Capturas

Las capturas van en `assets/images/proyectos/`. Cada proyecto tiene en `index.html` un comentario `PENDIENTE` con la plantilla (`.capturas` > `.captura`).

- Usar solo datos ficticios: nunca datos reales de pacientes.
- Formato WebP, de 1280 px de ancho y menos de 200 KB cada una.
- Completar `width` y `height` con las medidas reales, para que la página no salte al cargar.
- `alt` que describa lo que se ve, no "captura de pantalla".
- Mantener `loading="lazy"` y `decoding="async"`.

## Pendiente para la entrega final

- Publicar el sitio.
- Completar `og:url` y `og:image` en `index.html` con la dirección final y una imagen de 1200 x 627 px.
- Completar en `index.html` los comentarios `PENDIENTE` con el desafío y la decisión técnica de cada proyecto.
- Agregar capturas reales de los proyectos.
- Sumar el enlace al repositorio de Avengers cuando esté disponible.

## Contacto

- Correo: [felipelamothe0206@gmail.com](mailto:felipelamothe0206@gmail.com)
- GitHub: [felipelamothe](https://github.com/felipelamothe)
- LinkedIn: [Felipe Lamothe](https://www.linkedin.com/in/felipelamothe/)
