/** Trayectoria (sección History). Orden cronológico: el último es el commit actual (HEAD). */
export interface TimelineEntry {
  hash: string;
  branch: 'main' | 'work';
  date: string;
  /** Año corto que aparece de fondo en la tarjeta */
  year: string;
  type: 'feat' | 'work' | 'merge';
  message: string;
  title: string;
  org: string;
  description: string;
  stack: string[];
}

export const timeline: TimelineEntry[] = [
  {
    hash: '7c1e9a2', branch: 'main', date: '2023', year: '23', type: 'feat',
    message: 'técnico en programación de software',
    title: 'Técnico en Programación', org: 'SENA',
    description: 'Formación técnica en desarrollo de software, frontend y fundamentos de backend.',
    stack: ['HTML/CSS', 'JavaScript', 'PHP'],
  },
  {
    hash: 'b42f0d8', branch: 'main', date: '2023', year: '23', type: 'feat',
    message: 'oracle next education — desarrollo web',
    title: 'ONE - Oracle Next Education', org: 'Alura LATAM',
    description: 'Programa de formación intensiva en desarrollo web. React, JavaScript y buenas prácticas.',
    stack: ['React', 'JS', 'Responsive'],
  },
  {
    hash: 'e9a31c5', branch: 'work', date: '2023 → 2024', year: '23', type: 'work',
    message: 'analista y supervisor de operaciones',
    title: 'Analista / Supervisor', org: 'ConceptBPO/GTR',
    description: 'Reportes corporativos, monitoreo de operaciones, supervisión de asesores.',
    stack: ['Excel', 'Reportes', 'Liderazgo'],
  },
  {
    hash: 'f05d7b1', branch: 'main', date: '2024 → PRESENTE', year: '24', type: 'merge',
    message: 'ingeniería de software (en curso)',
    title: 'Ingeniería de Software', org: 'Tecnológico de Antioquia',
    description: 'Estudiante de Ingeniería de Software desde 2024. Proyectos académicos con metodologías ágiles.',
    stack: ['React', 'JavaScript', 'BD'],
  },
];
