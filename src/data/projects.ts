import type { ImageMetadata } from 'astro';

import majestic1 from '../assets/projects/majestic-1.jpg';
import majestic2 from '../assets/projects/majestic-2.jpg';
import majestic3 from '../assets/projects/majestic-3.jpg';
import majestic4 from '../assets/projects/majestic-4.jpg';
import majestic5 from '../assets/projects/majestic-5.jpg';
import devgenius1 from '../assets/projects/devgenius-1.jpg';
import devgenius2 from '../assets/projects/devgenius-2.jpg';
import devgenius3 from '../assets/projects/devgenius-3.jpg';
import devgenius4 from '../assets/projects/devgenius-4.jpg';
import devgenius5 from '../assets/projects/devgenius-5.jpg';
import devgenius6 from '../assets/projects/devgenius-6.jpg';
import uberCover from '../assets/projects/uberclone-cover.jpg';
import uber1 from '../assets/projects/uberclone-1.jpg';
import uber2 from '../assets/projects/uberclone-2.jpg';
import uber3 from '../assets/projects/uberclone-3.jpg';
import uber4 from '../assets/projects/uberclone-4.jpg';
import uber5 from '../assets/projects/uberclone-5.jpg';
import expertclean from '../assets/projects/expertclean.jpg';
import linktree from '../assets/projects/linktree.jpg';

export interface ProjectLink {
  label: string;
  href: string;
  ghost?: boolean;
}

export interface Project {
  title: string;
  description: string;
  /** Color de acento de la tarjeta */
  accent: string;
  tags: { label: string; alt?: boolean }[];
  cover: ImageMetadata;
  coverAlt: string;
  /** Encuadre de la portada dentro de la tarjeta */
  coverPosition?: 'top' | 'center' | 'left';
  /** Capturas para la galería (botón CAPTURAS) */
  gallery?: ImageMetadata[];
  links: ProjectLink[];
  live?: boolean;
  url?: string;
}

/** El primero es el proyecto principal (tarjeta grande). */
export const projects: Project[] = [
  {
    title: 'Majestic Lüxx · E-commerce',
    description:
      'Tienda de relojes en producción con dominio propio. Catálogo por marcas, carrito, pagos con tarjeta vía Wompi o contra entrega, precios mayoristas por volumen con calculadora de ganancia y envíos a toda Colombia.',
    accent: 'var(--amber)',
    tags: [{ label: 'NEXT.JS' }, { label: 'SUPABASE' }, { label: 'WOMPI' }, { label: 'CLOUDINARY', alt: true }, { label: 'VERCEL', alt: true }],
    cover: majestic1,
    coverAlt: 'Página de inicio de la tienda Majestic Lüxx',
    coverPosition: 'left',
    gallery: [majestic1, majestic2, majestic3, majestic4, majestic5],
    links: [{ label: '↗ VISITAR TIENDA', href: 'https://www.majesticluxx.com' }],
    live: true,
    url: 'majesticluxx.com',
  },
  {
    title: 'DevGenius',
    description:
      'Plataforma para aprender programación: cursos por nivel, lecciones con ejemplos de código, quizzes con XP y panel de administración de usuarios, cursos y lecciones.',
    accent: '#00e5ff',
    tags: [{ label: 'REACT' }, { label: 'NODE.JS' }, { label: 'SQL SERVER' }, { label: 'JWT', alt: true }],
    cover: devgenius1,
    coverAlt: 'Plataforma DevGenius',
    gallery: [devgenius1, devgenius2, devgenius3, devgenius4, devgenius5, devgenius6],
    links: [{ label: 'GITHUB', href: 'https://github.com/Alejandro-suarez1/DevGenius', ghost: true }],
  },
  {
    title: 'UberClone · Conductor',
    description:
      'App móvil para conductores: registro con documentos, solicitudes de viaje en tiempo real, cobro con Mercado Pago (modo prueba) o efectivo, historial y ganancias.',
    accent: '#a855f7',
    tags: [{ label: 'REACT NATIVE' }, { label: 'EXPO' }, { label: 'FIREBASE', alt: true }],
    cover: uberCover,
    coverAlt: 'App UberClone para conductores',
    coverPosition: 'center',
    gallery: [uber1, uber2, uber3, uber4, uber5],
    links: [{ label: 'GITHUB', href: 'https://github.com/Alejandro-suarez1/UberClone', ghost: true }],
  },
  {
    title: 'Expert Clean · Landing',
    description:
      'Landing para una empresa de limpieza en Medellín: servicios, proceso, antes y después, testimonios, planes, preguntas frecuentes y cotización directa por WhatsApp.',
    accent: '#39ff6e',
    tags: [{ label: 'HTML' }, { label: 'CSS' }, { label: 'JAVASCRIPT' }, { label: 'VERCEL', alt: true }],
    cover: expertclean,
    coverAlt: 'Landing de Expert Clean',
    links: [
      { label: '↗ DEMO', href: 'https://expert-clean-services.vercel.app/' },
      { label: 'GITHUB', href: 'https://github.com/AlejandroDevSite/ExpertClean', ghost: true },
    ],
  },
  {
    title: 'Link Tree Majestic',
    description: 'Link en bio de la marca: tienda, catálogo de WhatsApp, TikTok e información de envíos y medios de pago.',
    accent: '#00e5ff',
    tags: [{ label: 'JAVASCRIPT' }, { label: 'RESPONSIVE', alt: true }],
    cover: linktree,
    coverAlt: 'Link en bio de Majestic Lüxx',
    coverPosition: 'center',
    links: [
      { label: '↗ DEMO', href: 'https://link-tree-green-two.vercel.app/' },
      { label: 'GITHUB', href: 'https://github.com/Alejandro-suarez1/LinkTree', ghost: true },
    ],
  },
];
