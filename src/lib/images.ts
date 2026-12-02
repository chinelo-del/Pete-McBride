import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** Widths never exceed the original, so nothing is upscaled. */
export const clampWidths = (img: ImageMetadata, widths: number[]): number[] => {
  const out = widths.filter((w) => w < img.width);
  out.push(Math.min(img.width, widths[widths.length - 1] ?? img.width));
  return [...new Set(out)].sort((a, b) => a - b);
};

/** A WebP srcset string for images swapped in by script (lightbox, loupe, Silence mode). */
export async function srcsetFor(img: ImageMetadata, widths: number[]): Promise<{ src: string; srcset: string }> {
  const ws = clampWidths(img, widths);
  const results = await Promise.all(ws.map((w) => getImage({ src: img, width: w, format: 'webp', quality: 78 })));
  const srcset = results.map((r, i) => `${r.src} ${ws[i]}w`).join(', ');
  const largest = results[results.length - 1];
  return { src: largest ? largest.src : '', srcset };
}

/** A single optimised URL at a given width. */
export async function urlAt(img: ImageMetadata, width: number, format: 'webp' | 'avif' | 'jpg' = 'webp'): Promise<string> {
  const r = await getImage({ src: img, width: Math.min(width, img.width), format, quality: 80 });
  return r.src;
}
