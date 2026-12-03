/** Preferencias del usuario/dispositivo, evaluadas una sola vez. */
export const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FINE_POINTER = matchMedia('(hover: hover) and (pointer: fine)').matches;
