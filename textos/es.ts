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

  proyectos: {
    ver: "Ver el proyecto",
    cetis: {
      bajada: "Turnos y gestión para un centro terapéutico real, que hoy se organiza con WhatsApp, llamadas y planillas.",
      detalle:
        "Lo desarrollo solo, del modelo de datos a la interfaz. Está en desarrollo: ya funcionan la base técnica, las cuentas en la API y las primeras pantallas.",
      stack: "Next.js, NestJS, PostgreSQL, Prisma, Turborepo",
      captura: "Inicio de Cetis: seis especialidades para elegir",
    },
    estudioya: {
      bajada: "Clases particulares hechas por estudiantes, para estudiantes.",
      detalle:
        "Somos tres y los tres hacemos frontend y backend. Yo hice el registro y el ingreso, el cliente que renueva la sesión y el módulo de soporte. MVP en desarrollo.",
      stack: "Next.js, NestJS, PostgreSQL, RabbitMQ, Docker",
      captura: "Inicio de EstudioYA: clases particulares hechas por estudiantes, para estudiantes",
    },
    avengers: {
      bajada: "Elegís seis personajes, armás la estrategia, simulás batallas y llegás a la batalla final contra Doom.",
      detalle:
        "Proyecto académico de diez personas. Fui el Tech Lead: seguí el avance de cada uno y ayudé a los que se atrasaban. El repositorio es privado.",
      stack: "Angular, NestJS, API externa de la cátedra",
      captura: "",
    },
  },

  sobreMi: {
    frase:
      "Me interesa este mundo desde chico, pero empecé a programar cuando terminé el secundario y arranqué a estudiar. Fuera de la compu, me apasiona la música.",
    detalle:
      "Soy de Buenos Aires. Trabajo en frontend y backend, solo y en equipo, con ramas, pull requests y revisión de código. Hablo inglés B2, con certificado de Cambridge.",
    formacion: "Formación",
    estudios: [
      { titulo: "Beca de Programación Full Stack", lugar: "Fundación Pescar + J.P. Morgan. Desde noviembre de 2026" },
      { titulo: "Tecnicatura Universitaria en Programación", lugar: "UTN. Desde agosto de 2025" },
      { titulo: "Iniciación con Python", lugar: "Talento Tech. Abril a junio de 2026" },
    ],
  },

  tecnologias: {
    grupos: [
      { nombre: "Frontend", lista: "TypeScript, React, Next.js, Angular, Tailwind CSS, TanStack Query" },
      { nombre: "Backend", lista: "Node.js, NestJS, API REST, Prisma, PostgreSQL, RabbitMQ" },
      { nombre: "Herramientas", lista: "Git, GitHub, Docker, Turborepo" },
    ],
    vistas: { nombre: "Vistas en la UTN y en cursos", lista: "C#, C++, Python, MySQL, MongoDB" },
  },

  contacto: {
    titulo: "Escribime",
    texto: "Si tenés una búsqueda junior o querés hablar de alguno de mis proyectos, te respondo por mail.",
    copiar: "Copiar correo",
    copiado: "Correo copiado",
    error: "No se pudo copiar. Seleccioná el correo y copialo a mano.",
  },
} as const;
