/** Datos generales del portafolio. Edita aquí nombre, enlaces y textos globales. */
export const site = {
  name: 'Alejandro Suarez',
  fullName: 'David Alejandro Jaramillo Suarez',
  shortName: 'ALEJANDRO',
  role: 'Full-Stack Developer',
  city: 'Medellín, Colombia',
  country: 'CO',
  email: 'djaramillosuarez5@gmail.com',
  title: 'Alejandro Suarez | Full-Stack Developer',
  description:
    'Desarrollador web Full-Stack en Medellín, Colombia. Frontend, backend y diseño con React, Node.js, PHP y MySQL. Proyectos, certificados y hoja de vida.',
  github: 'https://github.com/Alejandro-suarez1',
  githubUser: 'Alejandro-suarez1',
  linkedin: 'https://www.linkedin.com/in/david-alejandro-jaramillo-suarez-5ba329265/',
  linkedinLabel: 'linkedin.com/in/davidjaramillo',
  cv: {
    url: '/cv/hoja-de-vida-2026.pdf',
    downloadName: 'Hoja de vida 2026.pdf',
    sizeLabel: '167 KB',
  },
  /** El formulario usa FormSubmit (gratis). Los mensajes llegan a este correo. */
  formEndpoint: 'https://formsubmit.co/ajax/djaramillosuarez5@gmail.com',
  version: '5.0.0',
  year: 2026,
} as const;

/** Secciones en el orden de la página (canales del HUD lateral). */
export const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'skills', label: 'Skills' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'estadisticas', label: 'Estadísticas' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'contacto', label: 'Contacto' },
] as const;

export type SectionId = (typeof sections)[number]['id'];
