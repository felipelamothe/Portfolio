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
    volver: "Back to home",
    cambiarIdioma: "ES, view in Spanish",
    modoOscuro: "Dark mode",
  },

  secciones: {
    sobreMi: { id: "about", nombre: "About" },
    proyectos: { id: "projects", nombre: "Projects" },
    formacion: {
      id: "education",
      nombre: "Education",
      estudios: [
        { titulo: "Full Stack Programming Scholarship", lugar: "Fundación Pescar + J.P. Morgan", fecha: "Since November 2026" },
        { titulo: "University Technical Degree in Programming", lugar: "Universidad Tecnológica Nacional (UTN)", fecha: "Since August 2025" },
        { titulo: "Introduction to Python", lugar: "Talento Tech", fecha: "April to June 2026" },
      ],
    },
    tecnologias: { id: "tech", nombre: "Tech stack" },
    musica: { id: "music", nombre: "What I listen to" },
    contacto: { id: "contact", nombre: "Contact" },
  },

  portada: {
    foto: "Portrait of Felipe Lamothe in a dark navy blazer and white shirt",
    presentacion:
      "Junior Full Stack developer. I study programming at UTN, I’m a trainee at Fundación Pescar + J.P. Morgan, and I’m looking for my first job in tech.",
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
      bajada: "Build a team of six heroes, choose your strategy, simulate a tournament and play the final battle.",
      detalle:
        "An academic project by a team of ten. I was the Tech Lead: I tracked everyone’s progress and helped those who fell behind. The repository is private.",
      stack: "Angular, NestJS, external API provided by the course",
      captura: "Avengers final battle: your team, the rival team and the turn’s play-by-play",
    },
  },

  paginas: {
    verRepositorio: "View repository",
    repositorioPrivado: "Private repository",
    siguiente: "Next project",

    cetis: {
      resumen:
        "Appointments and management for Centro Terapéutico de Intervención en Salud, a therapy center. It will replace WhatsApp, phone calls and spreadsheets.",
      ficha: [
        { nombre: "Role", valor: "Solo full stack developer" },
        { nombre: "Status", valor: "In development" },
        { nombre: "Stack", valor: "Next.js, NestJS, PostgreSQL, Prisma" },
      ],
      capturas: {
        inicio: { alt: "Cetis home page on desktop, with six specialties to choose from", epigrafe: "Home page with the center’s specialties" },
        celular: { alt: "Cetis home page on mobile", epigrafe: "On mobile" },
        talleres: { alt: "Sample workshops and courses on mobile, with days and times", epigrafe: "Workshops" },
      },
      desafio: {
        titulo: "Two people can’t book the same time slot",
        problema:
          "If two patients tap the same slot at the same moment, checking before saving isn’t enough: both can pass the check.",
        solucion:
          "That’s why PostgreSQL has the final say. One exclusion constraint keeps a practitioner’s appointments from overlapping, and another does the same for each room.",
      },
      demo: {
        consigna: "Someone has already booked 10:45 to 11:30. Your appointment lasts 45 minutes: pick a start time.",
        ocupado: "Taken",
        tuyo: "Yours",
        rechazado: "Rejected",
        rango: "{inicio} to {fin}:",
        mensajeGuardado: "the slot was free, so your appointment is saved.",
        mensajeRechazado: "rejected, it overlaps a saved appointment.",
        reiniciar: "Start over",
        aclaracion: "This is a simulation in your browser that follows the same rule. In Cetis, the database does the rejecting.",
      },
      hoy: {
        titulo: "Where it stands today",
        funciona: {
          titulo: "Already working",
          items: [
            "Sign-up, login, sessions and role-based permissions in the API",
            "Complete data model with no overlapping appointments",
            "Home and workshops connected to the API",
            "Tests, build and CI on every pull request",
          ],
        },
        sigue: {
          titulo: "Coming next",
          items: [
            "Login and sign-up screens",
            "Online booking in three steps",
            "Mobile schedule for practitioners",
            "Admin panel",
          ],
        },
      },
      enlaces: {
        restricciones: "See the SQL constraints",
        prueba: "See the test with two simultaneous bookings",
        permisos: "See the role-based permissions code",
      },
    },

    estudioya: {
      resumen:
        "Private tutoring by students, for students: find a tutor, book a slot on their calendar and pay them directly.",
      ficha: [
        { nombre: "Role", valor: "Full stack, on a team of three" },
        { nombre: "Status", valor: "MVP in development" },
        { nombre: "Stack", valor: "Next.js, NestJS, PostgreSQL, Prisma, RabbitMQ" },
      ],
      capturas: {
        inicio: { alt: "EstudioYA home page, with buttons to sign up and find tutors", epigrafe: "Home page" },
        registro: { alt: "Sign-up form with name, email and password", epigrafe: "Sign-up" },
        ingreso: { alt: "Login form with email and password", epigrafe: "Login" },
        buscar: { alt: "Tutor search with filters and two sample tutors", epigrafe: "Tutor search, already working. Sample data" },
        agenda: { alt: "Design proposal for the tutor’s weekly schedule", epigrafe: "Tutor schedule, a design proposal: not built yet" },
      },
      aporte: {
        titulo: "What I built",
        frontend: {
          titulo: "Frontend",
          items: [
            "Sign-up, login and logout, with private routes",
            "API client that renews the session on its own",
            "Session hook with TanStack Query",
          ],
        },
        backend: {
          titulo: "Backend",
          items: [
            "Support module: FAQs and contact form",
            "Managing support requests from the admin panel",
            "Mercado Pago research, tested in the sandbox",
          ],
        },
        equipo: "I’m building this project with",
        y: "and",
      },
      sesion: {
        titulo: "Many requests, a single renewal",
        texto:
          "Each refresh token works only once. If the session expires and two requests try to renew it with the same token, the API treats it as theft and closes every session. So the client I wrote groups those requests together.",
        pasos: [
          { titulo: "The session expires", texto: "Several requests fail at almost the same time." },
          { titulo: "Only one renews it", texto: "The first asks for a renewal and the rest wait for that same result." },
          { titulo: "They all retry", texto: "Every request goes out again with the new session, and the user never notices." },
        ],
      },
      pagos: {
        titulo: "From charging a fee to staying out of the money",
        texto:
          "We looked into charging for each lesson through Mercado Pago, a Latin American payment platform, and keeping a commission. Every tutor would have had to open and link a seller account, which is a lot to ask of students. The team decided that students would transfer the money straight to the tutor, and we recorded it in a decision document.",
        pasos: [
          { titulo: "The student books", texto: "They see the tutor’s bank alias, name and amount. The spot is held." },
          { titulo: "They pay and report it", texto: "From their own bank. Attaching the receipt is optional." },
          { titulo: "The tutor confirms", texto: "Only then is the lesson confirmed." },
        ],
      },
      hoy: "What works now and what’s next",
      enlaces: {
        renovacion: "See the renewal code",
        investigacion: "Read the research (in Spanish)",
        decision: "Read the team’s decision (in Spanish)",
      },
    },

    avengers: {
      resumen:
        "A web app where you play through a hero tournament: build a team of six, choose your strategy and make it to the final battle.",
      ficha: [
        { nombre: "Role", valor: "Tech Lead and full stack developer" },
        { nombre: "Team", valor: "Ten people, academic project" },
        { nombre: "Stack", valor: "Angular, NestJS, external API provided by the course" },
      ],
      capturas: {
        equipo: { alt: "Team setup screen: hero catalog on the left and the six chosen heroes on the right", epigrafe: "Team setup" },
        batalla: { alt: "Final battle: the player’s team, the rival team and the turn’s play-by-play", epigrafe: "Final battle" },
      },
      juego: {
        titulo: "How it works",
        pasos: [
          { titulo: "Set up the team", texto: "Add five heroes to your leader, then choose who starts and your strategy. I built this part, backend and frontend." },
          { titulo: "Simulate the tournament", texto: "32 teams, with a group stage and knockout rounds." },
          { titulo: "Prepare for the final", texto: "Spend the points you earned on upgrades." },
          { titulo: "Final battle", texto: "Turn by turn, against the other finalist. I built it with two teammates." },
        ],
      },
      equipo: {
        titulo: "Coordinating ten people",
        frase:
          "It was my biggest challenge. As Tech Lead, I kept track of everyone’s progress and helped those who fell behind.",
        ayuda:
          "If someone broke something on their branch, I helped them fix it. If they were lost, we’d get on a call and work through it together.",
        aporte:
          "Each of us owned one feature. Mine was the team setup, end to end: the Angular screen, which calls our NestJS backend, which in turn calls the API provided by the course.",
      },
    },
  },

  sobreMi: {
    frase:
      "I’ve been drawn to technology since I was a kid. When I finished high school I decided to turn that interest into my career, and that’s when I started coding.",
    detalle: [
      "I’m from General Villegas, in Buenos Aires Province, and I live in Recoleta, Buenos Aires City. I’m studying for a University Technical Degree in Programming at UTN, and I’m a trainee in the Diseñá tu Futuro program at Fundación Pescar + J.P. Morgan, where I keep learning full stack web development and artificial intelligence.",
      "I chose full stack because I enjoy building the interface as much as working out the logic and structure behind it. I’ve worked on projects solo and in teams, with branches, pull requests and code review. On the largest one, a team of ten, I was the Tech Lead.",
      "Now I want to join a development team, take on new challenges and start my professional career in tech.",
      "I speak English at a B2 level, with a Cambridge certificate. In my free time I enjoy listening to music and going to concerts.",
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

  musica: {
    escuchar: "Listen on Spotify",
    anterior: "Previous record",
    siguiente: "Next record",
  },

  contacto: {
    titulo: "Email me",
    texto: "If you’re hiring for a junior role or want to talk about one of my projects, drop me an email and I’ll get back to you.",
    copiar: "Copy email",
    copiado: "Email copied",
    error: "Couldn’t copy it. Select the email address and copy it manually.",
  },
};
