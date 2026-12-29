// Textos en español. Es el idioma de referencia: el tipo Textos (ver index.ts)
// sale de este objeto, y en.ts tiene que tener exactamente las mismas claves.
export const es = {
  meta: {
    titulo: "Felipe Lamothe, desarrollador Full Stack",
    descripcion:
      "Portfolio de Felipe Lamothe, estudiante de Programación en la UTN y becario Full Stack de Fundación Pescar + J.P. Morgan. Proyectos, tecnologías y contacto.",
    imagen: "El nombre Felipe Lamothe partido en dos: por fuera, letras lisas; por dentro, letras hechas de tecnologías.",
  },

  cabecera: {
    saltar: "Saltar al contenido",
    menu: "Secciones",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
    idioma: "Idioma",
    cambiarIdioma: "EN, ver en inglés",
    modoOscuro: "Modo oscuro",
  },

  // id: el ancla en la dirección (por ejemplo, /#proyectos).
  secciones: {
    sobreMi: { id: "sobre-mi", nombre: "Sobre mí" },
    formacion: { id: "formacion", nombre: "Formación" },
    proyectos: { id: "proyectos", nombre: "Proyectos" },
    tecnologias: { id: "tecnologias", nombre: "Tecnologías" },
    contacto: { id: "contacto", nombre: "Contacto" },
  },

  inicio: {
    rol: "Desarrollador Full Stack en formación.",
    busco: "Busco mi primer trabajo como Junior.",
    verProyectos: "Ver proyectos",
    escribirme: "Escribirme",
    porFuera: "Por fuera",
    porDentro: "Por dentro",
    control: "Mover el corte para ver mi nombre por dentro",
  },

  sobreMi: {
    titulo: "Prefiero la parte que no se ve.",
    texto:
      "Trabajo en las dos puntas de una aplicación, pero lo que más disfruto es el backend: armar la API, modelar los datos y hacer que todo funcione detrás de la interfaz.",
    datos: {
      centro: {
        titulo: "Un centro real",
        texto: "Desarrollo solo CETIS, el sistema de gestión de un centro terapéutico. Ya está en etapa de MVP.",
      },
      lider: {
        titulo: "Tech Lead",
        texto:
          "Coordiné la parte técnica de un proyecto académico. En EstudioYA trabajo con ramas, pull requests y revisión de código.",
      },
      ingles: { titulo: "Inglés B2", texto: "Con certificado de Cambridge." },
    },
  },

  formacion: {
    titulo: "Formación",
    clave: "Letras llenas: lo curso ahora. En contorno: terminado.",
    enCurso: "En curso",
    finalizado: "Finalizado",
    estudios: {
      utn: {
        periodo: "Ago 2025 a hoy",
        titulo: "Tecnicatura Universitaria en Programación",
        aclaracion: "",
        lugar: "Universidad Tecnológica Nacional (UTN)",
      },
      python: {
        periodo: "Abr a jun 2026",
        titulo: "Curso de Iniciación con Python",
        aclaracion: "",
        lugar: "Talento Tech",
      },
      pescar: {
        periodo: "Nov 2026 a hoy",
        titulo: "Beca de formación en Programación Full Stack",
        aclaracion: "",
        lugar: "Fundación Pescar + J.P. Morgan",
      },
    },
  },

  proyectos: {
    titulo: "Proyectos",
    porFuera: "Por fuera",
    porDentro: "Por dentro",
    aporte: "Qué hice",
    tecnologias: "Tecnologías",
    equipo: "En equipo",
    desafio: "Desafío",
    repositorio: "Ver repositorio",
    // Se agrega al nombre del enlace para lectores de pantalla.
    enGitHub: "en GitHub (se abre en otra pestaña)",
    capturas: "Capturas",

    cetis: {
      estado: "Cliente real, en etapa de MVP",
      nombreCompleto: "Centro Terapéutico de Intervención en Salud",
      resumen:
        "El sistema de gestión de un centro terapéutico real. Centraliza los turnos, las agendas y los datos de pacientes y profesionales.",
      rol: "Lo hago solo: estructura, frontend, backend y base de datos.",
      fuera: ["Web para pacientes", "Panel de recepción", "PWA para profesionales"],
      dentro: ["API REST con NestJS", "Passport, JWT y Argon2", "PostgreSQL y Prisma"],
      detalle: [
        "Tres interfaces: web para pacientes, panel de recepción y PWA para profesionales.",
        "Turnos, agendas y disponibilidad de cada profesional.",
        "API REST con NestJS, autenticación con Passport y JWT, y contraseñas protegidas con Argon2.",
        "Monorepo con pnpm workspaces y Turborepo.",
      ],
      // PENDIENTE (Felipe): agregar el desafío (problema difícil y cómo lo resolviste)
      // y una decisión técnica (qué elegiste y por qué).
    },

    estudioya: {
      estado: "MVP en desarrollo",
      resumen:
        "Plataforma de clases particulares: conecta estudiantes y profesores para buscar, publicar y contratar clases.",
      rol: "Full Stack Developer en un equipo de tres personas.",
      detalle: [
        "Registro, login y logout con rutas privadas.",
        "Cliente de la API que renueva la sesión automáticamente, con TanStack Query y un hook de sesión.",
        "Módulo de soporte en el backend: preguntas frecuentes, formulario de contacto y su gestión desde el panel de administración.",
        "Investigación de pagos con Mercado Pago, prueba en sandbox y un ADR que documenta la decisión.",
      ],
      equipo:
        "Los tres trabajamos en frontend y backend, sin dividirnos por áreas. Usamos ramas por funcionalidad, pull requests con revisión y CI.",
      // PENDIENTE (Felipe): contar qué fallaba con Mercado Pago y cómo lo destrabaron.
      desafio:
        "Mercado Pago fue lo que más nos costó implementar. Lo probamos en sandbox y dejamos la investigación documentada; los pagos de reservas y suscripciones quedaron en el roadmap.",
    },

    avengers: {
      estado: "Proyecto académico",
      resumen: "Aplicación web temática con frontend, backend propio y una API externa provista por la cátedra.",
      rol: "Tech Lead y Full Stack Developer, en equipo.",
      detalle: [
        "Coordinación técnica del equipo como Tech Lead.",
        "Configuración del equipo y batalla final, en el frontend (Angular) y en el backend (NestJS).",
        "Integración entre el frontend, el backend y la API externa.",
      ],
      // PENDIENTE (Felipe): cómo ordenaste las llamadas a la API y cómo manejaste la dependencia con el equipo.
      desafio:
        "Configurar el equipo requería muchas llamadas a la API, y al principio me costaba seguir el recorrido de los datos. La batalla final usaba funciones que hacían mis compañeros, así que mi parte dependía de su avance.",
    },
  },

  tecnologias: {
    titulo: "Tecnologías",
    usadas: "Usadas en mis proyectos",
    grupos: {
      lenguajes: "Lenguajes",
      frontend: "Frontend",
      backend: "Backend",
      datos: "Bases de datos",
      herramientas: "Herramientas",
    },
    apiRest: "API REST",
    cursada: "Vistas en la UTN y en cursos",
    materias: {
      programacion: { tecnologias: "C# y C++", lugar: "Programación I, II y III (UTN)" },
      bases: { tecnologias: "MySQL y MongoDB", lugar: "Bases de Datos I y II (UTN)" },
      python: { tecnologias: "Python", lugar: "Curso de Iniciación con Python (Talento Tech)" },
    },
  },

  contacto: {
    titulo: "Contacto",
    texto: "Si tenés una búsqueda junior o querés conversar sobre alguno de mis proyectos, escribime.",
    copiar: "Copiar correo",
    copiado: "Correo copiado",
    error: "No se pudo copiar. Seleccioná el correo y copialo a mano.",
    otraPestana: "(se abre en otra pestaña)",
  },

  pie: { arriba: "Volver arriba" },
} as const;
