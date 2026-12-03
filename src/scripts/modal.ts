/**
 * Gestor de modales: bloqueo de scroll, foco accesible, Esc y clic en el fondo.
 * Cada modal es un elemento `.modal` con role="dialog".
 */
const stack: HTMLElement[] = [];
const returnFocus = new WeakMap<HTMLElement, HTMLElement | null>();

export function openModal(el: HTMLElement): void {
  if (el.classList.contains('open')) return;
  returnFocus.set(el, document.activeElement as HTMLElement | null);
  el.classList.add('open');
  el.removeAttribute('aria-hidden');
  stack.push(el);
  document.documentElement.style.overflow = 'hidden';
  const target = el.querySelector<HTMLElement>('[data-autofocus]') ?? el.querySelector<HTMLElement>('button');
  target?.focus({ preventScroll: true });
}

export function closeModal(el: HTMLElement | null): void {
  if (!el || !el.classList.contains('open')) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  stack.splice(stack.indexOf(el), 1);
  if (!stack.length) document.documentElement.style.overflow = '';
  returnFocus.get(el)?.focus?.({ preventScroll: true });
  el.dispatchEvent(new CustomEvent('modal:close'));
}

export const anyModalOpen = (): boolean => stack.length > 0;
export const topModal = (): HTMLElement | undefined => stack[stack.length - 1];

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && stack.length) closeModal(topModal()!);
});

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t.classList?.contains('modal') && t.classList.contains('open')) closeModal(t);
  const closer = t.closest?.('[data-close-modal]');
  if (closer) closeModal(closer.closest<HTMLElement>('.modal'));
});
