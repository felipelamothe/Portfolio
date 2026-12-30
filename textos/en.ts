import type { Textos } from "./index";

// Si falta una clave (o un elemento de una lista), TypeScript marca el error acá.
export const en: Textos = {
  meta: {
    titulo: "Felipe Lamothe, Full Stack developer",
    descripcion:
      "Portfolio of Felipe Lamothe, a programming student at UTN and Full Stack trainee at Fundación Pescar + J.P. Morgan. Projects, tech stack and contact details.",
  },

  cabecera: {
    saltar: "Skip to content",
    menu: "Sections",
    cambiarIdioma: "ES, view in Spanish",
    modoOscuro: "Dark mode",
  },

  secciones: {
    proyectos: { id: "projects", nombre: "Projects" },
    sobreMi: { id: "about", nombre: "About" },
    tecnologias: { id: "tech", nombre: "Tech stack" },
    contacto: { id: "contact", nombre: "Contact" },
  },

  portada: {
    foto: "Portrait of Felipe Lamothe in a dark navy blazer and white shirt",
    presentacion:
      "Full Stack developer in training. I study programming at UTN, I’m a trainee at Fundación Pescar + J.P. Morgan, and I’m looking for my first junior role.",
    verProyectos: "See projects",
    descargarCv: "Download résumé",
    cv: "/cv/Felipe-Lamothe-CV-en.pdf",
  },

  contacto: {
    copiar: "Copy email",
    copiado: "Email copied",
    error: "Couldn’t copy it. Select the email address and copy it manually.",
  },
};
