import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/**
 * Site images that pages render through astro:assets (resized, srcset, intrinsic width/height).
 *
 * The files are copies of public/images/*. The public/ originals are kept on purpose (old links
 * and data such as rooms.ts still use the "/images/<name>.webp" paths), but pages should pass
 * those paths through `siteImage()` instead of putting them in a plain <img>.
 */
const localImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/*.{webp,png,jpg,jpeg}',
  { eager: true }
);

/** Resolve a "/images/<name>.webp" path to its importable copy in src/assets/images/. */
export function siteImage(path: string): ImageMetadata {
  const name = path.split('/').pop();
  const mod = localImages[`../assets/images/${name}`];
  if (!mod) {
    throw new Error(`siteImage(): missing src/assets/images/${name} (copy of public${path})`);
  }
  return mod.default;
}

export interface LightboxItem {
  src: string;
  srcset?: string;
  alt: string;
}

/**
 * Build the URLs a lightbox needs for one image: a large version (at most `maxWidth`, never
 * upscaled) plus a srcset so phones don't download the 1600px file.
 * Never reads `image.src`, so the full-resolution original isn't copied into the build.
 */
export async function lightboxImage(
  image: ImageMetadata,
  alt: string,
  maxWidth = 1600
): Promise<LightboxItem> {
  const width = Math.min(maxWidth, image.width);
  const widths = [800, 1200].filter((w) => w < width).concat(width);
  const result = await getImage({ src: image, width, widths });
  return { src: result.src, srcset: result.srcSet.attribute || undefined, alt };
}

/**
 * <Image> props for a "/images/…" path shown at most `maxWidth` CSS px wide (pass ~2× the
 * layout width for sharp retina output): never upscaled, with a half-size srcset step.
 * Pair it with a `sizes` attribute that matches the layout.
 */
export function responsiveImage(path: string, maxWidth: number) {
  const src = siteImage(path);
  const width = Math.min(maxWidth, src.width);
  const half = Math.round(width / 2);
  return { src, width, widths: half >= 320 ? [half, width] : [width] };
}
