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
    volver: "Volver al inicio",
    cambiarIdioma: "EN, ver en inglés",
    modoOscuro: "Modo oscuro",
  },

  // id: el ancla en la dirección (por ejemplo, /#proyectos).
  secciones: {
    sobreMi: { id: "sobre-mi", nombre: "Sobre mí" },
    proyectos: { id: "proyectos", nombre: "Proyectos" },
    formacion: {
      id: "formacion",
      nombre: "Formación",
      estudios: [
        { titulo: "Beca de Programación Full Stack", lugar: "Fundación Pescar + J.P. Morgan", fecha: "Desde noviembre de 2026" },
        { titulo: "Tecnicatura Universitaria en Programación", lugar: "Universidad Tecnológica Nacional (UTN)", fecha: "Desde agosto de 2025" },
        { titulo: "Iniciación con Python", lugar: "Talento Tech", fecha: "Abril a junio de 2026" },
      ],
    },
    tecnologias: { id: "tecnologias", nombre: "Tecnologías" },
    musica: { id: "musica", nombre: "Lo que escucho" },
    contacto: { id: "contacto", nombre: "Contacto" },
  },

  portada: {
    foto: "Retrato de Felipe Lamothe, de saco azul oscuro y camisa blanca",
    presentacion:
      "Desarrollador Full Stack Junior. Estudio en la UTN, soy becario de Fundación Pescar + J.P. Morgan y busco mi primer trabajo en IT.",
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
      bajada: "Armás un equipo de seis héroes, elegís la estrategia, simulás un torneo y jugás la batalla final.",
      detalle:
        "Proyecto académico de diez personas. Fui el Tech Lead: seguí el avance de cada uno y ayudé a los que se atrasaban. El repositorio es privado.",
      stack: "Angular, NestJS, API externa de la cátedra",
      captura: "Batalla final de Avengers: tu equipo, el equipo rival y el relato del turno",
    },
  },

  paginas: {
    verRepositorio: "Ver el repositorio",
    repositorioPrivado: "Repositorio privado",
    siguiente: "Siguiente proyecto",

    cetis: {
      resumen:
        "Turnos y gestión para el Centro Terapéutico de Intervención en Salud. Va a reemplazar WhatsApp, llamadas y planillas.",
      ficha: [
        { nombre: "Rol", valor: "Desarrollo individual, full stack" },
        { nombre: "Estado", valor: "En desarrollo" },
        { nombre: "Stack", valor: "Next.js, NestJS, PostgreSQL, Prisma" },
      ],
      capturas: {
        inicio: { alt: "Inicio de Cetis en computadora, con seis especialidades para elegir", epigrafe: "Inicio, con las especialidades del centro" },
        celular: { alt: "Inicio de Cetis en el celular", epigrafe: "En el celular" },
        talleres: { alt: "Talleres y cursos de ejemplo en el celular, con días y horarios", epigrafe: "Talleres" },
      },
      desafio: {
        titulo: "Dos personas no pueden reservar el mismo horario",
        problema:
          "Si dos pacientes tocan el mismo turno a la vez, revisar antes de guardar no alcanza: los dos pueden pasar la revisión.",
        solucion:
          "Por eso la última palabra la tiene PostgreSQL. Una restricción de exclusión impide que dos turnos se superpongan para la misma profesional, y otra hace lo mismo con cada sala.",
      },
      // {inicio} y {fin} se reemplazan por la hora.
      demo: {
        consigna: "Otra persona ya reservó de 10:45 a 11:30. Elegí a qué hora empieza tu turno de 45 minutos.",
        ocupado: "Ocupado",
        tuyo: "Tu turno",
        rechazado: "Rechazado",
        rango: "De {inicio} a {fin}:",
        mensajeGuardado: "horario libre, turno guardado.",
        mensajeRechazado: "rechazado, se pisa con un turno ya guardado.",
        reiniciar: "Empezar de nuevo",
        aclaracion: "Es una simulación en tu navegador, con la misma regla. En Cetis, quien rechaza el turno es la base de datos.",
      },
      hoy: {
        titulo: "Dónde está hoy",
        funciona: {
          titulo: "Ya funciona",
          items: [
            "Registro, ingreso, sesiones y permisos por rol en la API",
            "Modelo de datos completo, sin turnos superpuestos",
            "Inicio y talleres conectados a la API",
            "Tests, build y CI en cada pull request",
          ],
        },
        sigue: {
          titulo: "Lo que sigue",
          items: [
            "Pantallas de ingreso y registro",
            "Reserva online en tres pasos",
            "Agenda de profesionales para el celular",
            "Panel de administración",
          ],
        },
      },
      enlaces: {
        restricciones: "Ver las restricciones en SQL",
        prueba: "Ver el test con dos reservas simultáneas",
        permisos: "Ver los permisos por rol en el código",
      },
    },

    estudioya: {
      resumen:
        "Clases particulares hechas por estudiantes, para estudiantes: buscás un profesor, reservás en su calendario y le pagás directo.",
      ficha: [
        { nombre: "Rol", valor: "Full stack, en un equipo de tres" },
        { nombre: "Estado", valor: "MVP en desarrollo" },
        { nombre: "Stack", valor: "Next.js, NestJS, PostgreSQL, Prisma, RabbitMQ" },
      ],
      capturas: {
        inicio: { alt: "Inicio de EstudioYA, con botones para registrarse y buscar profes", epigrafe: "Inicio del sitio" },
        registro: { alt: "Formulario para crear una cuenta, con nombre, correo y contraseña", epigrafe: "Registro" },
        ingreso: { alt: "Formulario de ingreso, con correo y contraseña", epigrafe: "Ingreso" },
        buscar: { alt: "Búsqueda de profesores con filtros, y dos profesores de ejemplo", epigrafe: "Búsqueda de profesores, ya funciona. Datos de ejemplo" },
        agenda: { alt: "Propuesta de la agenda semanal del profesor", epigrafe: "Agenda del profesor, propuesta de diseño: todavía no está hecha" },
      },
      aporte: {
        titulo: "Qué hice yo",
        frontend: {
          titulo: "Frontend",
          items: [
            "Registro, ingreso y salida, con rutas privadas",
            "Cliente de la API que renueva la sesión solo",
            "Hook de sesión con TanStack Query",
          ],
        },
        backend: {
          titulo: "Backend",
          items: [
            "Módulo de soporte: preguntas frecuentes y contacto",
            "Gestión de las consultas desde el panel",
            "Investigación de Mercado Pago, probada en sandbox",
          ],
        },
        equipo: "Hago el proyecto junto con",
        y: "y",
      },
      sesion: {
        titulo: "Varios pedidos, una sola renovación",
        texto:
          "Cada token de renovación sirve una sola vez. Si la sesión vence y dos pedidos intentan renovarla con el mismo token, la API lo toma como un robo y cierra todas las sesiones. Por eso el cliente que programé junta esos pedidos.",
        pasos: [
          { titulo: "Vence la sesión", texto: "Varios pedidos fallan casi al mismo tiempo." },
          { titulo: "Renueva uno solo", texto: "El primero pide la renovación y los demás esperan ese mismo resultado." },
          { titulo: "Se repiten todos", texto: "Cada pedido vuelve a salir con la sesión nueva, sin que la persona lo note." },
        ],
      },
      pagos: {
        titulo: "De cobrar comisión a no tocar la plata",
        texto:
          "Investigamos cobrar cada clase con Mercado Pago y quedarnos con una comisión. Obligaba a cada profesor a tener y vincular una cuenta de vendedor, una barrera alta para estudiantes. El equipo decidió que el alumno le transfiera directo al profesor, y lo dejamos escrito en un documento de decisión.",
        pasos: [
          { titulo: "El alumno reserva", texto: "Ve el alias, el titular y el monto. El lugar queda guardado." },
          { titulo: "Transfiere y avisa", texto: "Desde su banco. Puede adjuntar el comprobante." },
          { titulo: "El profesor confirma", texto: "Recién ahí la clase queda confirmada." },
        ],
      },
      hoy: "Lo que ya funciona y lo que viene",
      enlaces: {
        renovacion: "Ver la renovación en el código",
        investigacion: "Leer la investigación",
        decision: "Leer la decisión del equipo",
      },
    },

    avengers: {
      resumen:
        "Una web para jugar un torneo de héroes: armás un equipo de seis, elegís la estrategia y llegás a la batalla final.",
      ficha: [
        { nombre: "Rol", valor: "Tech Lead y full stack" },
        { nombre: "Equipo", valor: "Diez personas, proyecto académico" },
        { nombre: "Stack", valor: "Angular, NestJS, API externa de la cátedra" },
      ],
      capturas: {
        equipo: { alt: "Pantalla para configurar el equipo: catálogo de héroes a la izquierda y los seis elegidos a la derecha", epigrafe: "Configurar equipo" },
        batalla: { alt: "Batalla final: el equipo del jugador, el equipo rival y el relato del turno", epigrafe: "Batalla final" },
      },
      juego: {
        titulo: "Cómo se juega",
        pasos: [
          { titulo: "Configurás el equipo", texto: "Sumás cinco héroes al líder, elegís quiénes arrancan y la estrategia. Esta parte la hice yo, backend y frontend." },
          { titulo: "Simulás el torneo", texto: "32 equipos, con fase de grupos y eliminatorias." },
          { titulo: "Preparás la final", texto: "Usás los puntos que ganaste para comprar mejoras." },
          { titulo: "Batalla final", texto: "Por turnos, contra el otro finalista. La programé con dos compañeros." },
        ],
      },
      equipo: {
        titulo: "Coordinar a diez personas",
        frase:
          "Fue mi mayor desafío. Como Tech Lead, seguía el avance de cada uno y ayudaba a los que se atrasaban.",
        ayuda:
          "Si alguien rompía algo en su rama, lo ayudaba a arreglarlo. Si estaba perdido, hacíamos una llamada y lo veíamos juntos.",
        aporte:
          "Cada uno tenía una funcionalidad a cargo. La mía fue configurar el equipo, de punta a punta: la pantalla en Angular, que consulta a nuestro backend en NestJS, que a su vez consulta a la API de la cátedra.",
      },
    },
  },

  sobreMi: {
    frase:
      "Me interesa la tecnología desde chico. Cuando terminé el secundario decidí convertir ese interés en mi carrera, y ahí empecé a programar.",
    detalle: [
      "Soy de General Villegas, provincia de Buenos Aires, y vivo en Recoleta, Capital Federal. Estudio la Tecnicatura Universitaria en Programación en la UTN y soy becario del programa Diseñá tu Futuro, de Fundación Pescar + J.P. Morgan, donde sigo aprendiendo desarrollo web full stack e inteligencia artificial.",
      "Elegí el full stack porque disfruto tanto de construir la interfaz como de pensar la lógica y la estructura que hay detrás. Hice proyectos solo y en equipo, con ramas, pull requests y revisión de código. En el más grande, de diez personas, fui el Tech Lead.",
      "Ahora quiero sumarme a un equipo de desarrollo, afrontar nuevos desafíos y dar mis primeros pasos profesionales en IT.",
      "Tengo nivel B2 de inglés, con certificado de Cambridge. En mis ratos libres me gusta disfrutar de la música e ir a recitales.",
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

  musica: {
    escuchar: "Escuchar en Spotify",
    anterior: "Disco anterior",
    siguiente: "Disco siguiente",
  },

  contacto: {
    titulo: "Escribime",
    texto: "Si tenés una búsqueda junior o querés hablar de alguno de mis proyectos, te respondo por mail.",
    copiar: "Copiar correo",
    copiado: "Correo copiado",
    error: "No se pudo copiar. Seleccioná el correo y copialo a mano.",
  },
} as const;
