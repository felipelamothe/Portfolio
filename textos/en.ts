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

  proyectos: {
    ver: "View project",
    cetis: {
      bajada: "Appointments and management for a real therapy center that currently runs on WhatsApp, phone calls and spreadsheets.",
      detalle:
        "I’m the only developer, from the data model to the interface. It’s a work in progress: the technical foundation, API accounts and first screens are up and running.",
      stack: "Next.js, NestJS, PostgreSQL, Prisma, Turborepo",
      captura: "Cetis home page with six specialties to choose from",
    },
    estudioya: {
      bajada: "Private tutoring by students, for students.",
      detalle:
        "There are three of us, and we all work on both frontend and backend. I built registration and login, the API client that renews the session, and the support module. MVP in development.",
      stack: "Next.js, NestJS, PostgreSQL, RabbitMQ, Docker",
      captura: "EstudioYA home page: private tutoring by students, for students",
    },
    avengers: {
      bajada: "Pick six characters, plan your strategy, simulate battles and make it to the final battle against Doom.",
      detalle:
        "An academic project by a team of ten. I was the Tech Lead: I tracked everyone’s progress and helped those who fell behind. The repository is private.",
      stack: "Angular, NestJS, external API provided by the course",
      captura: "",
    },
  },

  sobreMi: {
    frase:
      "I’ve been drawn to this world since I was a kid, but I started coding when I finished high school and began my degree. Away from the computer, music is my passion.",
    detalle:
      "I’m from Buenos Aires. I work on frontend and backend, solo and in teams, with branches, pull requests and code review. I speak English at a B2 level, with a Cambridge certificate.",
    formacion: "Education",
    estudios: [
      { titulo: "Full Stack Programming Scholarship", lugar: "Fundación Pescar + J.P. Morgan. Since November 2026" },
      { titulo: "University Technical Degree in Programming", lugar: "UTN. Since August 2025" },
      { titulo: "Introduction to Python", lugar: "Talento Tech. April to June 2026" },
    ],
  },

  tecnologias: {
    grupos: [
      { nombre: "Frontend", lista: "TypeScript, React, Next.js, Angular, Tailwind CSS, TanStack Query" },
      { nombre: "Backend", lista: "Node.js, NestJS, REST APIs, Prisma, PostgreSQL, RabbitMQ" },
      { nombre: "Tools", lista: "Git, GitHub, Docker, Turborepo" },
    ],
    vistas: { nombre: "Studied at UTN and in courses", lista: "C#, C++, Python, MySQL, MongoDB" },
  },

  contacto: {
    titulo: "Email me",
    texto: "If you’re hiring for a junior role or want to talk about one of my projects, drop me an email and I’ll get back to you.",
    copiar: "Copy email",
    copiado: "Email copied",
    error: "Couldn’t copy it. Select the email address and copy it manually.",
  },
};
