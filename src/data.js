// =====================================================================
//  Todo el contenido del portafolio está aquí.
//  Edita este archivo para cambiar textos, links y proyectos.
//  Si un link está vacío (""), su botón simplemente no se muestra.
// =====================================================================

export const perfil = {
  nombre: "Diego Sebastián Vidarte Castañeda",
  iniciales: "dv",
  rol: "Desarrollador Frontend",
  ubicacion: "Perú", // TODO: ajustar ciudad si quieres (ej. "Lima, Perú")
  disponible: true,
  titular: "Construyo interfaces web claras, rápidas y bien pensadas.",
  bio: "Desarrollador frontend junior enfocado en React. Me gusta que lo que construyo se vea bien y funcione mejor: cuido la experiencia de usuario, el rendimiento y el código limpio.",
  historia: [
    "Empecé en el desarrollo web por curiosidad y terminé encontrando ahí lo que más me gusta: convertir una idea en una interfaz que la gente pueda usar sin pensarlo dos veces.",
    "Hoy trabajo principalmente con React y Tailwind, y tengo base en Node.js y bases de datos. Disfruto resolver problemas y trabajar en equipo con diseño y backend.",
  ],
  aprendiendo: ["TypeScript", "Next.js", "UX/UI"],
  email: "diegovidarte2022@gmail.com",
  github: "https://github.com/DiegoVidarte20",
  linkedin: "", // TODO: pega aquí tu URL de LinkedIn
  cv: "", // TODO: pon tu CV en /public (ej. "cv-diego-vidarte.pdf", sin "/" al inicio) y escribe la ruta aquí
}

export const stats = [
  { valor: 2, sufijo: "+", label: "años programando" },
  { valor: 3, sufijo: "+", label: "proyectos completados" },
]

export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "MySQL"],
  Herramientas: ["Git", "GitHub", "Figma", "Vite"],
}

// El primer proyecto se muestra destacado (grande).
// imagen: pon una captura en /public/proyectos/ y escribe la ruta (ej. "proyectos/ecommerce.png", sin "/" al inicio).
export const proyectos = [
  {
    titulo: "E-commerce App",
    tipo: "Aplicación web full stack",
    descripcion:
      "Tienda online con catálogo, carrito de compras y pasarela de pago. Manejo de estado del carrito, autenticación y panel de pedidos.",
    tecnologias: ["React", "Node.js", "MongoDB"],
    imagen: "",
    demo: "",
    repo: "",
  },
  {
    titulo: "Task Manager",
    tipo: "Productividad",
    descripcion: "Gestor de tareas diarias con arrastrar y soltar entre columnas y guardado local.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    imagen: "",
    demo: "",
    repo: "",
  },
  {
    titulo: "Weather App",
    tipo: "Consumo de API",
    descripcion: "Clima actual y pronóstico de 5 días consumiendo una API externa, con búsqueda por ciudad.",
    tecnologias: ["React", "API REST", "Tailwind CSS"],
    imagen: "",
    demo: "",
    repo: "",
  },
]

// TODO: reemplazar con tu formación/experiencia real (estos son datos de ejemplo del original)
export const trayectoria = [
  {
    periodo: "En curso",
    titulo: "Certificación en UX/UI Design",
    lugar: "Plataforma online",
    descripcion: "Principios de experiencia de usuario, diseño de interfaces y prototipado.",
    tipo: "Formación",
  },
  {
    periodo: "2023",
    titulo: "Bootcamp de Desarrollo Frontend",
    lugar: "Academia Código",
    descripcion: "Formación intensiva en React, JavaScript moderno y desarrollo de aplicaciones web.",
    tipo: "Formación",
  },
  {
    periodo: "2020 — 2023",
    titulo: "Grado en Desarrollo Web",
    lugar: "Universidad Ejemplo",
    descripcion: "Desarrollo web, programación y diseño de interfaces.",
    tipo: "Educación",
  },
]

export const navLinks = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "trayectoria", label: "Trayectoria" },
  { id: "contacto", label: "Contacto" },
]
