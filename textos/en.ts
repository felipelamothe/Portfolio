import type { Textos } from "./index";

// Si falta una clave (o un elemento de una lista), TypeScript marca el error acá.
export const en: Textos = {
  meta: {
    titulo: "Felipe Lamothe, Full Stack developer",
    descripcion:
      "Portfolio of Felipe Lamothe, a programming student at UTN and Full Stack trainee at Fundación Pescar + J.P. Morgan. Projects, tech stack and contact details.",
    imagen: "The name Felipe Lamothe split in two: solid letters on the outside, letters made of technologies on the inside.",
  },

  cabecera: {
    saltar: "Skip to content",
    menu: "Sections",
    abrirMenu: "Open menu",
    cerrarMenu: "Close menu",
    idioma: "Language",
    cambiarIdioma: "ES, view in Spanish",
    modoOscuro: "Dark mode",
  },

  secciones: {
    sobreMi: { id: "about", nombre: "About" },
    formacion: { id: "education", nombre: "Education" },
    proyectos: { id: "projects", nombre: "Projects" },
    tecnologias: { id: "tech", nombre: "Tech stack" },
    contacto: { id: "contact", nombre: "Contact" },
  },

  inicio: {
    rol: "Full Stack developer in training.",
    busco: "Looking for my first junior role.",
    verProyectos: "See projects",
    escribirme: "Email me",
    porFuera: "Outside",
    porDentro: "Inside",
    control: "Move the cut to see what my name is made of",
  },

  sobreMi: {
    titulo: "I prefer the part you don’t see.",
    texto:
      "I work on both ends of an application, but the backend is what I enjoy most: building the API, modeling the data and making everything behind the interface work.",
    datos: {
      centro: {
        titulo: "A real client",
        texto: "I’m the sole developer of CETIS, the management system for a therapy center. It’s now at the MVP stage.",
      },
      lider: {
        titulo: "Tech Lead",
        texto:
          "I led the technical side of an academic team project. On EstudioYA, I work with branches, pull requests and code review.",
      },
      ingles: { titulo: "B2 English", texto: "With a Cambridge certificate." },
    },
  },

  formacion: {
    titulo: "Education",
    clave: "Solid letters: in progress. Outlined: completed.",
    enCurso: "In progress",
    finalizado: "Completed",
    estudios: {
      utn: {
        periodo: "Aug 2025 to now",
        titulo: "Tecnicatura Universitaria en Programación",
        aclaracion: "University technical degree in programming",
        lugar: "Universidad Tecnológica Nacional (UTN)",
      },
      python: {
        periodo: "Apr to Jun 2026",
        titulo: "Introduction to Python",
        aclaracion: "",
        lugar: "Talento Tech",
      },
      pescar: {
        periodo: "Nov 2026 to now",
        titulo: "Full Stack development training scholarship",
        aclaracion: "",
        lugar: "Fundación Pescar + J.P. Morgan",
      },
    },
  },

  proyectos: {
    titulo: "Projects",
    porFuera: "Outside",
    porDentro: "Inside",
    aporte: "What I did",
    tecnologias: "Tech stack",
    equipo: "Teamwork",
    desafio: "Challenge",
    repositorio: "View repository",
    enGitHub: "on GitHub (opens in a new tab)",
    capturas: "Screenshots",

    cetis: {
      estado: "Real client, MVP stage",
      nombreCompleto: "Centro Terapéutico de Intervención en Salud",
      resumen:
        "The management system for a real therapy center. It brings appointments, schedules, and patient and practitioner data together in one place.",
      rol: "I build all of it: architecture, frontend, backend and database.",
      fuera: ["Patient website", "Front desk dashboard", "PWA for practitioners"],
      dentro: ["REST API with NestJS", "Passport, JWT and Argon2", "PostgreSQL and Prisma"],
      detalle: [
        "Three interfaces: a patient website, a front desk dashboard and a PWA for practitioners.",
        "Appointments, schedules and availability for each practitioner.",
        "REST API built with NestJS, authentication with Passport and JWT, and passwords hashed with Argon2.",
        "Monorepo with pnpm workspaces and Turborepo.",
      ],
    },

    estudioya: {
      estado: "MVP in development",
      resumen: "A private tutoring platform that connects students and teachers to find, post and book lessons.",
      rol: "Full Stack developer on a team of three.",
      detalle: [
        "Sign-up, login and logout with private routes.",
        "API client that renews the session automatically, using TanStack Query and a session hook.",
        "Backend support module: FAQs, a contact form and tools to manage both from the admin panel.",
        "Research on payments with Mercado Pago, a sandbox test and an ADR documenting the decision.",
      ],
      equipo:
        "All three of us work across frontend and backend rather than splitting by area. We use feature branches, reviewed pull requests and CI.",
      desafio:
        "Mercado Pago was the hardest part to implement. We tested it in the sandbox and documented our research; payments for bookings and subscriptions are on the roadmap.",
    },

    avengers: {
      estado: "Academic project",
      resumen: "A themed web app with a frontend, our own backend and an external API provided by the course.",
      rol: "Tech Lead and Full Stack developer, on a team.",
      detalle: [
        "Technical coordination of the team as Tech Lead.",
        "Team setup and final battle features, on both the frontend (Angular) and the backend (NestJS).",
        "Integration between the frontend, the backend and the external API.",
      ],
      desafio:
        "Setting up a team took many API calls, and at first I found it hard to follow the data from one to the next. The final battle relied on features my teammates were building, so my part depended on their progress.",
    },
  },

  tecnologias: {
    titulo: "Tech stack",
    usadas: "Used in my projects",
    grupos: {
      lenguajes: "Languages",
      frontend: "Frontend",
      backend: "Backend",
      datos: "Databases",
      herramientas: "Tools",
    },
    apiRest: "REST APIs",
    cursada: "Studied at UTN and in courses",
    materias: {
      programacion: { tecnologias: "C# and C++", lugar: "Programming I, II and III (UTN)" },
      bases: { tecnologias: "MySQL and MongoDB", lugar: "Databases I and II (UTN)" },
      python: { tecnologias: "Python", lugar: "Introduction to Python (Talento Tech)" },
    },
  },

  contacto: {
    titulo: "Contact",
    texto: "If you’re hiring for a junior role or want to talk about any of my projects, send me an email.",
    copiar: "Copy email",
    copiado: "Email copied",
    error: "Couldn’t copy it. Select the email address and copy it manually.",
    otraPestana: "(opens in a new tab)",
  },

  pie: { arriba: "Back to top" },
};
