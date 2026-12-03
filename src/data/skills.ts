import type { IconName } from '../lib/icons';

/** Tecnologías de la esfera 3D. Sin ícono se muestran como texto. */
export const sphere: { label: string; icon?: IconName }[] = [
  { label: 'HTML5', icon: 'html5' },
  { label: 'CSS3', icon: 'css' },
  { label: 'JAVASCRIPT', icon: 'javascript' },
  { label: 'REACT', icon: 'react' },
  { label: 'NODE.JS', icon: 'nodejs' },
  { label: 'PHP', icon: 'php' },
  { label: 'MYSQL', icon: 'mysql' },
  { label: 'GIT', icon: 'git' },
  { label: 'GITHUB', icon: 'github' },
  { label: 'PYTHON', icon: 'python' },
  { label: 'JAVA', icon: 'java' },
  { label: 'ANGULAR', icon: 'angular' },
  { label: 'C#' },
  { label: 'C++' },
  { label: 'SQL' },
  { label: 'TAILWIND' },
  { label: 'REST API' },
  { label: 'IA' },
];

/** Barras de nivel (0–100). */
export const bars: { label: string; icon: IconName; level: number }[] = [
  { label: 'HTML5', icon: 'html5', level: 92 },
  { label: 'CSS / TailwindCSS', icon: 'css', level: 90 },
  { label: 'JavaScript', icon: 'javascript', level: 88 },
  { label: 'React', icon: 'react', level: 85 },
  { label: 'Node.js', icon: 'nodejs', level: 82 },
  { label: 'MySQL', icon: 'database', level: 80 },
  { label: 'PHP', icon: 'php', level: 78 },
  { label: 'Git / GitHub', icon: 'github', level: 86 },
];
