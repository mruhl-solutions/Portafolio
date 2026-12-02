export const profile = {
  name: "Matías Agustín Ruhl",
  shortName: "Matías Ruhl",
  role: "Desarrollador de Software",
  location: "Buenos Aires, Argentina",
  siteUrl: "https://matiasruhl.com",
  available: false,
  tagline:
    "Construyo aplicaciones web y móviles eficientes y escalables, con interfaces simples e intuitivas que garantizan una excelente experiencia de usuario.",
  intro: [
    "Soy desarrollador full-stack con 8 años de experiencia, 5 de ellos en el sector seguros, especializado en el ecosistema .NET (C#, ASP.NET MVC, Entity Framework), SQL Server y APIs para sistemas críticos de negocio. También trabajo con DevOps e infraestructura, gestionando pipelines y releases con Azure DevOps.",
    "En paralelo amplié mi perfil hacia frontend y mobile (Angular, React, Next.js, React Native) para desarrollar proyectos de punta a punta. Fuera del trabajo soy un apasionado del deporte, y eso me llevó a crear aplicaciones a medida para ese ámbito, como las que ves en la sección de proyectos.",
  ],
  email: "matiasruhl1@gmail.com",
  phone: "+54 11 6043-3616",
  whatsapp: "https://wa.me/5491160433616",
  socials: {
    linkedin: "https://www.linkedin.com/in/matias-agustin-ruhl/",
    instagramDev: "https://www.instagram.com/mruhl.code/",
  },
  stats: [
    { value: "8+", label: "años de experiencia" },
    { value: "+200", label: "usuarios en mis apps" },
    { value: "+1.300", label: "entrenamientos completados" },
  ],
  skills: [
    "Next.js",
    "React",
    "React Native + Expo",
    "Angular",
    ".NET / C# / ASP.NET",
    "Entity Framework",
    "SQL Server",
    "Firebase",
    "Supabase",
    "TypeScript",
    "Tailwind CSS",
    "Azure DevOps",
    "Clean Architecture",
    "CQRS",
    "Desarrollo Mobile",
  ],
} as const;

export const skillGroups = [
  {
    title: "Backend y datos",
    icon: "backend",
    items: [
      "C#",
      ".NET",
      "ASP.NET MVC",
      "Entity Framework",
      "LINQ",
      "SQL Server",
      "Stored Procedures",
      "Firebase",
      "Supabase",
      "Cloudflare Storage",
    ],
  },
  {
    title: "Frontend y mobile",
    icon: "frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Angular",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Bootstrap",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Herramientas y proceso",
    icon: "tools",
    items: [
      "Git / GitHub",
      "Azure DevOps",
      "Postman",
      "SoapUI",
      "Vercel",
      "App Store Connect",
      "Google Play Console",
      "IA aplicada al código (Codex, Claude Code, Copilot)",
      "Scrum",
    ],
  },
] as const;

export const education = [
  {
    type: "Educación",
    title: "Ingeniería Informática",
    place: "Universidad Nacional Arturo Jauretche",
    period: "2019 — En curso",
    description:
      "Formación en ingeniería informática con foco en desarrollo de software, bases de datos y arquitectura de sistemas. Restan 9 materias para el título intermedio.",
  },
  {
    type: "Certificación",
    title: "React Native + Expo",
    place: "Udemy",
    period: "",
    description: "Desarrollo de aplicaciones móviles multiplataforma con React Native y Expo.",
    link: "https://www.udemy.com/certificate/UC-88a31e6d-9a2a-4330-b8e0-68f5ab98e0f7/",
  },
  {
    type: "Certificación",
    title: "Bootcamp Desarrollador Back End .NET",
    place: "MindHub",
    period: "",
    description: "Especialización backend en el ecosistema .NET (C#, ASP.NET, Entity Framework).",
    link: "https://www.credly.com/badges/62fde3fb-f043-4e45-80b2-5709e9312183?source=linked_in_profile",
  },
  {
    type: "Certificación",
    title: "SQL Server – Optimización",
    place: "EducaciónIT",
    period: "",
    description: "Optimización de consultas, índices y rendimiento en SQL Server.",
    link: "https://www.educacionit.com/perfil/matias-agustin-ruhl-630115/certificado/75994",
  },
  {
    type: "Certificación",
    title: "Angular 13",
    place: "EducaciónIT",
    period: "",
    description: "Desarrollo de aplicaciones frontend modernas con Angular.",
    link: "https://www.educacionit.com/perfil/matias-agustin-ruhl-630115/certificado/73934",
  },
  {
    type: "Certificación",
    title: "Angular 20",
    place: "Udemy",
    period: "En curso",
    description: "Actualización a las últimas funcionalidades de Angular.",
  },
] as const;

export const experience = [
  {
    company: "AbsaNet",
    role: "Desarrollador de Software",
    period: "Enero 2022 — Presente",
    location: "Provincia de Buenos Aires, Argentina",
    summary:
      "Plataforma web para administrar y gestionar el negocio de brokers, organizadores e intermediarios de seguros.",
    stack: ["ASP.NET MVC", "C#", "SQL Server", "Entity Framework", "Azure DevOps", "Scrum"],
    achievements: [
      "Desarrollo y mantenimiento de sistemas ASP.NET MVC sobre múltiples versiones del framework",
      "Diseño de APIs para el uso interno del sistema y la conexión segura con plataformas externas",
      "Gestión de base de datos en SQL Server: Stored procedures, consultas, LINQ y Entity Framework",
      "DevOps e infraestructura: control de versiones, pipelines y releases con Azure DevOps",
      "Soporte y calidad, resolución de incidencias, análisis de logs y corrección de bugs",
      "Refactorización de código constante para asegurar un sistema limpio, escalable y fácil de mantener",
      "Gestión del ciclo de desarrollo: estimación de tareas y planificación bajo metodología Scrum",
    ],
  },
  {
    company: "CardioTotal",
    role: "Desarrollador de Software Freelance",
    period: "Agosto 2025 — Presente",
    location: "Remoto",
    summary: "Plataforma web y móvil a medida para un centro de entrenamiento de alto rendimiento.",
    stack: ["React Native", "Expo", "Firebase", "Cloudflare Storage"],
    achievements: [
      "App móvil desarrollada en React Native + Expo, publicada para Android e iOS",
      "En producción: +200 usuarios y +1.300 entrenamientos completados en 2 centros",
      "Integración con Firebase y Cloudflare Storage",
    ],
  },
  {
    company: "REactivate",
    role: "Desarrollador de Software Freelance",
    period: "Abril 2026 — Presente",
    location: "Remoto",
    summary: "Plataforma web para la gestión administrativa de un centro de entrenamiento.",
    stack: ["Next.js", "React", "Supabase"],
    achievements: ["Aplicación web desarrollada con React, Next.js y Supabase"],
  },
] as const;

export type Project = {
  title: string;
  kind: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  tags: string[];
  images: string[];
  links: { label: string; href: string; type: "appstore" | "playstore" | "web" }[];
};

export const projects: Project[] = [
  {
    title: "CardioTotal",
    kind: "App móvil · iOS y Android",
    role: "Desarrollador de Software Freelance",
    period: "Agosto 2025 — Actualidad",
    description:
      "Plataforma web y móvil a medida para un centro de entrenamiento de alto rendimiento. App para entrenadores y alumnos con planificación por sesión, seguimiento real y video en cada ejercicio.",
    highlights: [
      "Planificación por sesión",
      "Rutinas con video",
      "Check-in previo al entrenamiento",
      "Seguimiento de lesiones",
    ],
    metrics: [
      { value: "+200", label: "usuarios registrados" },
      { value: "+1.300", label: "entrenamientos completados" },
      { value: "279", label: "ejercicios en el catálogo" },
      { value: "+120", label: "rutinas creadas" },
      { value: "2", label: "centros" },
      { value: "32", label: "divisiones" },
    ],
    tags: ["React Native + Expo", "Firebase", "Cloudflare Storage"],
    images: [
      "/projects/cardiototal/cardiototal-01.jpg",
      "/projects/cardiototal/cardiototal-02.jpg",
      "/projects/cardiototal/cardiototal-03.jpg",
      "/projects/cardiototal/cardiototal-04.jpg",
      "/projects/cardiototal/cardiototal-05.jpg",
      "/projects/cardiototal/cardiototal-06.jpg",
      "/projects/cardiototal/cardiototal-07.jpg",
      "/projects/cardiototal/cardiototal-08.jpg",
      "/projects/cardiototal/cardiototal-09.jpg",
      "/projects/cardiototal/cardiototal-10.jpg",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ar/app/cardiototal/id6759209179",
        type: "appstore",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.matiasruhl.CardioTotal",
        type: "playstore",
      },
    ],
  },
  {
    title: "REactivate",
    kind: "Aplicación web · Portal de gestión",
    role: "Desarrollador de Software Freelance",
    period: "Abril 2026 — Actualidad",
    description:
      "Plataforma web para la gestión administrativa de un centro de entrenamiento: agenda de turnos, evaluaciones físicas, seguimiento de progreso y administración.",
    highlights: ["Agenda de turnos", "Evaluaciones físicas", "Seguimiento de progreso", "Contabilidad"],
    metrics: [],
    tags: ["Next.js", "React", "Supabase"],
    images: [
      "/projects/reactivate/1.jpg",
      "/projects/reactivate/2.jpg",
      "/projects/reactivate/3.jpg",
      "/projects/reactivate/4.jpg",
      "/projects/reactivate/5.jpg",
    ],
    links: [],
  },
];
