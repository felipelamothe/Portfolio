// Textos en español. Es el idioma de referencia: el tipo Textos (ver index.ts)
// sale de este objeto, y en.ts tiene que tener exactamente las mismas claves.
export const es = {
  meta: {
    titulo: "Felipe Lamothe, desarrollador Full Stack",
    descripcion:
      "Portfolio de Felipe Lamothe, estudiante de Programación en la UTN y becario Full Stack de Fundación Pescar + J.P. Morgan. Proyectos, tecnologías y contacto.",
  },

  cabecera: {
    saltar: "Saltar al contenido",
    menu: "Secciones",
    cambiarIdioma: "EN, ver en inglés",
    modoOscuro: "Modo oscuro",
  },

  // id: el ancla en la dirección (por ejemplo, /#proyectos).
  secciones: {
    proyectos: { id: "proyectos", nombre: "Proyectos" },
    sobreMi: { id: "sobre-mi", nombre: "Sobre mí" },
    tecnologias: { id: "tecnologias", nombre: "Tecnologías" },
    contacto: { id: "contacto", nombre: "Contacto" },
  },

  portada: {
    foto: "Retrato de Felipe Lamothe, de saco azul oscuro y camisa blanca",
    presentacion:
      "Desarrollador Full Stack en formación. Estudio en la UTN, soy becario de Fundación Pescar + J.P. Morgan y busco mi primer trabajo como Junior.",
    verProyectos: "Ver proyectos",
    descargarCv: "Descargar CV",
    cv: "/cv/Felipe-Lamothe-CV-es.pdf",
  },

  contacto: {
    copiar: "Copiar correo",
    copiado: "Correo copiado",
    error: "No se pudo copiar. Seleccioná el correo y copialo a mano.",
  },
} as const;
