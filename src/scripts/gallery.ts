/** Galería de capturas de proyectos (modal #photoModal). */
import { openModal, topModal } from './modal';

let photos: string[] = [];
let idx = 0;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function render(): void {
  const img = $<HTMLImageElement>('pmImg');
  img.src = photos[idx];
  img.alt = `${$('pmTitle').textContent} — captura ${idx + 1} de ${photos.length}`;
  $('pmCounter').textContent = `${idx + 1} / ${photos.length}`;
  $('pmDots').querySelectorAll('button').forEach((d, j) => d.classList.toggle('active', j === idx));
  // Precarga la siguiente
  const next = new Image();
  next.src = photos[(idx + 1) % photos.length];
}

export function goTo(i: number): void {
  idx = (i + photos.length) % photos.length;
  render();
}

export function openGallery(title: string, list: string[]): void {
  if (!list.length) return;
  photos = list;
  idx = 0;
  $('pmTitle').textContent = title;
  const dots = $('pmDots');
  dots.replaceChildren(...list.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pm-dot';
    b.setAttribute('aria-label', `Captura ${i + 1}`);
    b.addEventListener('click', () => goTo(i));
    return b;
  }));
  render();
  openModal($('photoModal'));
}

const modal = document.getElementById('photoModal');
if (modal) {
  $('pmPrev').addEventListener('click', () => goTo(idx - 1));
  $('pmNext').addEventListener('click', () => goTo(idx + 1));
  document.addEventListener('keydown', (e) => {
    if (topModal() !== modal) return;
    if (e.key === 'ArrowRight') goTo(idx + 1);
    if (e.key === 'ArrowLeft') goTo(idx - 1);
  });
  // Deslizar en celular
  let sx = 0;
  $('pmImg').addEventListener('pointerdown', (e) => { sx = e.clientX; });
  $('pmImg').addEventListener('pointerup', (e) => { const dx = e.clientX - sx; if (Math.abs(dx) > 40) goTo(idx + (dx < 0 ? 1 : -1)); });
}
