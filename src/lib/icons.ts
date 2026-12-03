import {
  siHtml5, siCss, siJavascript, siReact, siNodedotjs, siPhp, siMysql,
  siGit, siGithub, siPython, siOpenjdk, siAngular,
} from 'simple-icons';

/** Íconos de marca (simple-icons, viewBox 24) + íconos de interfaz propios. */
const brand = {
  html5: siHtml5.path,
  css: siCss.path,
  javascript: siJavascript.path,
  react: siReact.path,
  nodejs: siNodedotjs.path,
  php: siPhp.path,
  mysql: siMysql.path,
  git: siGit.path,
  github: siGithub.path,
  python: siPython.path,
  java: siOpenjdk.path,
  angular: siAngular.path,
};

const ui = {
  linkedin:
    'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.15 1.46-2.15 2.96v5.66H9.38V9h3.41v1.56h.05c.48-.91 1.65-1.86 3.4-1.86 3.64 0 4.31 2.4 4.31 5.52v6.24zM5.34 7.43c-1.14 0-2.06-.93-2.06-2.07C3.28 4.2 4.2 3.28 5.34 3.28s2.06.92 2.06 2.08c0 1.14-.92 2.07-2.06 2.07zm1.77 13.02H3.57V9h3.54v11.45zM22.23 0H1.77C.79 0 0 .78 0 1.75v20.5C0 23.22.79 24 1.77 24h20.46c.98 0 1.77-.78 1.77-1.75V1.75C24 .78 23.21 0 22.23 0z',
  mail: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.99l-8 5.01-8-5.01V6l8 5 8-5v2.99z',
  database:
    'M12 2C7.03 2 3 3.79 3 6v12c0 2.21 4.03 4 9 4s9-1.79 9-4V6c0-2.21-4.03-4-9-4zm0 2c4.42 0 7 1.5 7 2s-2.58 2-7 2-7-1.5-7-2 2.58-2 7-2zm7 14c0 .5-2.58 2-7 2s-7-1.5-7-2v-2.23C6.61 16.55 9.18 17 12 17s5.39-.45 7-1.23V18zm0-5c0 .5-2.58 2-7 2s-7-1.5-7-2v-2.23C6.61 11.55 9.18 12 12 12s5.39-.45 7-1.23V13z',
  eye: 'M12 5C6.5 5 2.1 8.4 1 12c1.1 3.6 5.5 7 11 7s9.9-3.4 11-7c-1.1-3.6-5.5-7-11-7zm0 11.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  download: 'M11 3h2v9.17l3.59-3.58L18 10l-6 6-6-6 1.41-1.41L11 12.17V3zM4 18h16v2H4v-2z',
  expand: 'M4 4h6v2H7.41l3.3 3.29-1.42 1.42L6 7.41V10H4V4zm16 0v6h-2V7.41l-3.29 3.3-1.42-1.42L16.59 6H14V4h6zM4 20v-6h2v2.59l3.29-3.3 1.42 1.42L7.41 18H10v2H4zm16 0h-6v-2h2.59l-3.3-3.29 1.42-1.42 3.29 3.3V14h2v6z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z',
  spinner: 'M12 2a10 10 0 1010 10h-2.5A7.5 7.5 0 1112 4.5V2z',
};

export const icons = { ...brand, ...ui };
export type IconName = keyof typeof icons;
