import type { ImageMetadata } from 'astro';

const fichiers = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });

/** Résout un chemin de config (relatif à src/assets/) ; échoue au build si l'image manque. */
export function image(src: string): ImageMetadata {
  const f = fichiers[`/src/assets/${src}`];
  if (!f) throw new Error(`Image introuvable : src/assets/${src}`);
  return f.default;
}
