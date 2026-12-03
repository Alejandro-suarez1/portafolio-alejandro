import type { ImageMetadata } from 'astro';

/**
 * Certificados del carrusel 3D.
 * Para agregar uno: copia la imagen en src/assets/certs/ y añade una línea aquí.
 * El orden de esta lista es el orden del carrusel.
 */
export interface Cert {
  file: string;
  name: string;
  inst: string;
  year: string;
  /** Color del borde cuando el certificado está al centro */
  color: string;
}

export const certs: Cert[] = [
  { file: '01-challenge-portafolio.jpg', name: "Challenge Portafolio", inst: "Alura", year: '2023', color: '#ff2040' },
  { file: '02-challenge-aluraflix.jpg', name: "Challenge Aluraflix", inst: "Alura", year: '2023', color: '#00e5ff' },
  { file: '03-certificado-de-css.jpg', name: "Certificado de CSS", inst: "Alura", year: '2023', color: '#39ff6e' },
  { file: '04-desarrollador-responsivo.jpg', name: "Desarrollador Responsivo", inst: "Alura", year: '2023', color: '#ff6b6b' },
  { file: '05-finalizacion-one.jpg', name: "Finalización ONE", inst: "Alura", year: '2023', color: '#61dafb' },
  { file: '06-front-end-alurageek.jpg', name: "Front End: AluraGeek", inst: "Alura", year: '2023', color: '#00758f' },
  { file: '07-front-end-development.jpg', name: "Front-end Development", inst: "Alura", year: '2023', color: '#339933' },
  { file: '08-full-stack-development.jpg', name: "Full-stack Development", inst: "Alura", year: '2023', color: '#ff2d55' },
  { file: '09-hooks-en-reactjs.jpg', name: "Hooks en ReactJS", inst: "Alura", year: '2023', color: '#ffa500' },
  { file: '10-introduccion-a-javascript.jpg', name: "Introducción a JavaScript", inst: "Certificador", year: '2023', color: '#f7df1e' },
  { file: '11-javascript-para-web.jpg', name: "JavaScript para web", inst: "Alura", year: '2023', color: '#f7df1e' },
  { file: '12-javascript-essential.jpg', name: "JavaScript Essential", inst: "Alura", year: '2023', color: '#f7df1e' },
  { file: '13-javascript-y-apis.jpg', name: "JavaScript y APIs", inst: "Alura", year: '2023', color: '#f7df1e' },
  { file: '14-login-php-y-mysql.jpg', name: "Login PHP y MySQL", inst: "Alura", year: '2023', color: '#777bb4' },
  { file: '15-certificado-pylatino-25.jpg', name: "Certificado PYLATINO 25", inst: "PYLATINO", year: '2025', color: '#3776ab' },
  { file: '16-react-router-spa.jpg', name: "React Router: SPA", inst: "Alura", year: '2023', color: '#61dafb' },
  { file: '17-react-componentes.jpg', name: "React: componentes", inst: "Alura", year: '2023', color: '#61dafb' },
  { file: '18-react-con-javascript.jpg', name: "React con JavaScript", inst: "Alura", year: '2023', color: '#61dafb' },
  { file: '19-react-styled-components.jpg', name: "React: Styled Components", inst: "Alura", year: '2023', color: '#61dafb' },
  { file: '20-certificado-de-sql.jpg', name: "Certificado de SQL", inst: "Alura", year: '2023', color: '#336791' },
  { file: '21-git-y-github.jpg', name: "Git y GitHub", inst: "GitHub", year: '2023', color: '#888' },
  { file: '22-certificado-extra-alura.jpg', name: "Certificado Extra Alura", inst: "Alura", year: '2023', color: '#ff2040' },
  { file: '23-alfabetizacion-con-ia.jpg', name: "Alfabetización con IA", inst: "Alura", year: '2024', color: '#ff6b6b' },
  { file: '24-analisis-de-datos-con-ia.jpg', name: "Análisis de Datos con IA", inst: "Alura", year: '2024', color: '#00e5ff' },
  { file: '25-angular.jpg', name: "Angular", inst: "Alura", year: '2024', color: '#dd0031' },
  { file: '26-c-intermediate.jpg', name: "C# Intermediate", inst: "Alura", year: '2024', color: '#9b4f96' },
  { file: '27-c-intermedio.jpg', name: "C++ Intermedio", inst: "Alura", year: '2024', color: '#004482' },
  { file: '28-talento-tech.jpg', name: "Talento Tech", inst: "MinTIC", year: '2026', color: '#61dafb' },
  { file: '29-coding-for-data.jpg', name: "Coding for Data", inst: "Alura", year: '2024', color: '#ff6600' },
  { file: '30-introduction-to-c.jpg', name: "Introduction to C#", inst: "Alura", year: '2024', color: '#9b4f96' },
  { file: '31-introduction-to-c.jpg', name: "Introduction to C++", inst: "Alura", year: '2024', color: '#004482' },
  { file: '32-introduccion-a-java.jpg', name: "Introducción a Java", inst: "Alura", year: '2024', color: '#e76f00' },
  { file: '33-introduccion-a-python.jpg', name: "Introducción a Python", inst: "Alura", year: '2024', color: '#3776ab' },
  { file: '34-introduccion-a-sql.jpg', name: "Introducción a SQL", inst: "Alura", year: '2024', color: '#336791' },
  { file: '35-investigacion-con-ia.jpg', name: "Investigación con IA", inst: "Alura", year: '2024', color: '#ff2040' },
  { file: '36-java-intermediate.jpg', name: "Java Intermediate", inst: "Alura", year: '2024', color: '#e76f00' },
  { file: '37-javascript-intermediate.jpg', name: "JavaScript Intermediate", inst: "Alura", year: '2024', color: '#f7df1e' },
  { file: '38-pruebas-con-ia.jpg', name: "Pruebas con IA", inst: "Alura", year: '2024', color: '#61dafb' },
  { file: '39-python-developer.jpg', name: "Python Developer", inst: "Alura", year: '2024', color: '#3776ab' },
  { file: '40-python-intermediate.jpg', name: "Python Intermediate", inst: "Alura", year: '2024', color: '#3776ab' },
  { file: '41-seo-con-ia.jpg', name: "SEO con IA", inst: "Alura", year: '2024', color: '#00c853' },
  { file: '42-sql-intermediate.jpg', name: "SQL Intermediate", inst: "Alura", year: '2024', color: '#336791' },
  { file: '43-tecnico-en-programacion.jpg', name: "Técnico en Programación", inst: "Alura", year: '2024', color: '#ff2040' },
  { file: '44-tech-for-everyone.jpg', name: "Tech for Everyone", inst: "Alura", year: '2024', color: '#ffa500' },
  { file: '45-web-development.jpg', name: "Web Development", inst: "Alura", year: '2024', color: '#e44d26' },
  { file: '46-escritura-con-ia.jpg', name: "Escritura con IA", inst: "Alura", year: '2024', color: '#888888' },
];

const images = import.meta.glob<ImageMetadata>('../assets/certs/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

export function certImage(file: string): ImageMetadata {
  const img = images[`../assets/certs/${file}`];
  if (!img) throw new Error(`Falta la imagen del certificado: src/assets/certs/${file}`);
  return img;
}
