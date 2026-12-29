"use strict";

// Avisa al CSS que hay JavaScript disponible (activa el menú hamburguesa).
document.documentElement.classList.add("js");

/* ---------- 1. Menú para celulares ---------- */
const botonMenu = document.querySelector("#menu-boton");
const menu = document.querySelector("#menu");

function cambiarMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  // Estos atributos informan el estado del menú a los lectores de pantalla.
  botonMenu.setAttribute("aria-expanded", String(abrir));
  botonMenu.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

function menuEstaAbierto() {
  return menu.classList.contains("abierto");
}

botonMenu.addEventListener("click", () => cambiarMenu(!menuEstaAbierto()));

// Se cierra al elegir una sección o al tocar fuera del header.
document.addEventListener("click", (evento) => {
  const tocoEnlace = evento.target.closest("#menu a");
  const tocoFuera = !evento.target.closest(".header");
  if (tocoEnlace || tocoFuera) cambiarMenu(false);
});

// Se cierra con Escape y el foco vuelve al botón.
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menuEstaAbierto()) {
    cambiarMenu(false);
    botonMenu.focus();
  }
});

/* ---------- 2. Sección actual en el menú ----------
   El desplazamiento suave se resuelve en CSS (scroll-behavior: smooth).
   Acá se marca en el menú qué sección se está viendo. */
const enlacesMenu = document.querySelectorAll("#menu a");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      const enlace = document.querySelector(`#menu a[href="#${entrada.target.id}"]`);

      if (entrada.isIntersecting) {
        enlace.setAttribute("aria-current", "true");
      } else {
        enlace.removeAttribute("aria-current");
      }
    });
  },
  // Reduce el área observada a una línea en el 40 % de la pantalla:
  // así hay una sola sección activa por vez.
  { rootMargin: "-40% 0px -60% 0px" }
);

enlacesMenu.forEach((enlace) => {
  observador.observe(document.querySelector(enlace.getAttribute("href")));
});

/* ---------- 3. Capas de los proyectos ----------
   Al elegir una capa del diagrama:
   - se resaltan sus tecnologías en la lista del proyecto, y
   - se escriben debajo de las capas (.diagrama__resultado), para que en
     celular el resultado se vea al lado de lo que se tocó.
   Al elegirla de nuevo, se quita todo. */
document.querySelector("#ayuda-capas").hidden = false;

// Une una lista en castellano: ["A", "B", "C"] → "A, B y C".
const unirLista = new Intl.ListFormat("es", { type: "conjunction" });

document.querySelectorAll(".proyecto").forEach((proyecto) => {
  const capas = proyecto.querySelectorAll(".capa");
  const tecnologias = proyecto.querySelectorAll(".tecnologias li");
  const resultado = proyecto.querySelector(".diagrama__resultado");

  capas.forEach((capa) => {
    capa.addEventListener("click", () => {
      const yaEstabaElegida = capa.getAttribute("aria-pressed") === "true";
      const elegida = yaEstabaElegida ? null : capa.dataset.capa;

      capas.forEach((otra) => {
        otra.setAttribute("aria-pressed", String(otra.dataset.capa === elegida));
      });

      const nombres = [];
      tecnologias.forEach((tecnologia) => {
        // data-capas puede tener más de un valor: "interfaz api".
        const susCapas = (tecnologia.dataset.capas ?? "").split(" ");
        const pertenece = susCapas.includes(elegida);
        tecnologia.classList.toggle("resaltada", pertenece);
        if (pertenece) nombres.push(tecnologia.textContent);
      });

      mostrarResultado(resultado, elegida ? capa : null, nombres);
    });
  });
});

// Escribe "Capa: tecnología, tecnología y tecnología." o vacía el párrafo.
// Se usa textContent (no innerHTML) para no interpretar HTML.
function mostrarResultado(resultado, capa, nombres) {
  resultado.replaceChildren();
  if (!capa) return;

  const titulo = document.createElement("strong");
  titulo.textContent = `${capa.querySelector(".capa__nombre").textContent}: `;
  resultado.append(titulo, `${unirLista.format(nombres)}.`);

  // Si el resultado quedó fuera de la pantalla, se desplaza lo justo para mostrarlo.
  // Con movimiento reducido, el CSS desactiva el desplazamiento suave.
  resultado.scrollIntoView({ block: "nearest" });
}

/* ---------- 4. Modo oscuro ----------
   Los colores se definen en CSS con light-dark(), que responde a color-scheme.
   Acá solo se cambia color-scheme y se guarda la elección. Al recargar, la aplica
   el script del <head>. */
const raiz = document.documentElement;
const botonTema = document.querySelector("#tema-boton");
const sistemaOscuro = window.matchMedia("(prefers-color-scheme: dark)");

function mostrarTema() {
  const elegido = raiz.style.colorScheme; // vacío si nunca se tocó el botón
  const oscuro = elegido ? elegido === "dark" : sistemaOscuro.matches;
  botonTema.setAttribute("aria-pressed", String(oscuro));

  // Color de la barra del navegador en celulares: el mismo del header.
  const colorHeader = getComputedStyle(document.querySelector(".header")).backgroundColor;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.content = colorHeader;
  });
}

botonTema.addEventListener("click", () => {
  const nuevo = botonTema.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  raiz.style.colorScheme = nuevo;
  // Si el navegador bloquea el almacenamiento, el tema cambia igual pero no se recuerda.
  try { localStorage.setItem("tema", nuevo); } catch {}
  mostrarTema();
});

sistemaOscuro.addEventListener("change", mostrarTema);
mostrarTema();

/* ---------- 5. Copiar el correo ----------
   El mensaje va en un elemento con role="status": se ve y además
   los lectores de pantalla lo anuncian sin mover el foco. */
const enlaceCorreo = document.querySelector('.contacto a[href^="mailto:"]');
const estadoCopiar = document.querySelector("#copiar-estado");

document.querySelector("#copiar-correo").addEventListener("click", async () => {
  estadoCopiar.textContent = ""; // para que se anuncie de nuevo si se copia otra vez
  try {
    await navigator.clipboard.writeText(enlaceCorreo.pathname); // mailto:correo → correo
    estadoCopiar.textContent = "Correo copiado";
  } catch {
    estadoCopiar.textContent = "No se pudo copiar. Seleccioná el correo y copialo a mano.";
  }
});

/* ---------- 6. Año actual en el footer ---------- */
document.querySelector("#anio").textContent = new Date().getFullYear();
