# Portafolio · Alejandro Suarez

Portafolio personal de **Alejandro Suarez — Full-Stack Developer** (Medellín, Colombia).
Versión 5: reconstruida con tecnologías modernas, mismo diseño, mucho más rápida.

## Tecnologías

| | |
|---|---|
| **[Astro 7](https://astro.build)** | Genera HTML estático; solo carga JavaScript donde hace falta |
| **TypeScript** | Todo el código y los datos están tipados |
| **Three.js** | Esfera de partículas 3D del inicio (se carga en diferido) |
| **astro:assets** | Optimiza las imágenes a WebP/AVIF en varios tamaños |
| **Fontsource** | Fuentes alojadas en el propio sitio (sin Google Fonts) |
| **simple-icons** | Íconos SVG en línea (sin Font Awesome) |
| **@astrojs/sitemap** | Sitemap automático para Google |

## Requisitos

- [Node.js](https://nodejs.org) **22.23.4 o superior** (`node -v` para revisar)

## Uso local

```bash
npm install       # instala dependencias (solo la primera vez)
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # revisa tipos y genera el sitio en /dist
npm run preview   # sirve /dist para probar el resultado final
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "Portafolio v5 con Astro"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portafolio.git
git push -u origin main
```

(Crea antes el repositorio vacío en github.com → **New repository**.)

## Publicar en Vercel (gratis)

1. Entra a [vercel.com](https://vercel.com) con tu cuenta de GitHub.
2. **Add New… → Project** y elige el repositorio.
3. Vercel detecta **Astro** solo. No cambies nada y pulsa **Deploy**.
4. Cada `git push` a `main` vuelve a publicar el sitio automáticamente.

La URL del sitio (para Open Graph, canonical y sitemap) se detecta sola en Vercel.
Si conectas un **dominio propio**, agrega en Vercel → *Settings → Environment Variables*
la variable `SITE_URL` con tu dominio (ej. `https://tudominio.com`) y vuelve a publicar.

## Editar el contenido

Todo el contenido está en `src/data/`; no hace falta tocar el diseño:

| Archivo | Qué contiene |
|---|---|
| `site.ts` | Nombre, rol, correo, redes, hoja de vida, textos globales |
| `projects.ts` | Proyectos (el primero es el principal), capturas y enlaces |
| `certs.ts` | Certificados del carrusel |
| `timeline.ts` | Trayectoria (sección History) |
| `skills.ts` | Esfera de tecnologías y barras de nivel |
| `stats.ts` | Cifras de la franja de estadísticas |

**Agregar un proyecto:** copia la portada (y capturas, si quieres galería) en
`src/assets/projects/`, impórtalas al inicio de `projects.ts` y añade un objeto a la lista.

**Agregar un certificado:** copia la imagen en `src/assets/certs/` y añade una línea en `certs.ts`.

**Cambiar la hoja de vida:** reemplaza `public/cv/hoja-de-vida-2026.pdf` y la vista previa
`src/assets/cv-preview.jpg`.

## Formulario de contacto

Usa [FormSubmit](https://formsubmit.co) (gratis, sin backend). Los mensajes llegan al correo de
`site.ts`. La primera vez que alguien envíe el formulario, FormSubmit manda un correo de
activación a esa dirección: hay que confirmarlo una sola vez.

## Estructura

```
src/
├── assets/        imágenes originales (se optimizan al compilar)
├── components/    una sección = un componente (.astro)
├── data/          contenido editable
├── layouts/       HTML base, SEO y metadatos
├── lib/icons.ts   íconos SVG
├── pages/         index.astro y robots.txt
├── scripts/       lógica compartida (3D, modales, galería)
└── styles/        estilos globales y variables
public/            favicon, imagen para redes (og.png) y la hoja de vida
```

## Extras

- Accesible: navegación por teclado, modales con foco controlado y `Esc`, textos para lectores de pantalla.
- Respeta *reducir movimiento* del sistema operativo (sin animaciones ni loader).
- El loader solo aparece en la primera visita de cada sesión.
- 🕹️ Prueba el código Konami: ↑ ↑ ↓ ↓ ← → ← → B A
