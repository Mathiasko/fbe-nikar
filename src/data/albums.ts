import type { ImageMetadata } from 'astro';

// Import sample gallery images (legacy)

// Dynamic imports for nikar albums
const nikarPriestoryImages = import.meta.glob<{ default: ImageMetadata }>(
  ['../assets/gallery/nikar-priestory/*.webp', '../assets/gallery/nikar-priestory/*.webp'],
  { eager: true }
);
const otvorenieImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/otvorenie/*.webp',
  { eager: true }
);
const nagyInuImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/nagy-inu/*.webp',
  { eager: true }
);
const varcholaImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/varchola/*.webp',
  { eager: true }
);
const cabanovaImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/cabanova/*.webp',
  { eager: true }
);
const sickovaCzingeImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/sickova-czinege/*.webp',
  { eager: true }
);
const nagyIdentikit2Images = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/nagy-identikit2/*.webp',
  { eager: true }
);

// Helper to extract images from glob result
// Sorts by the glob key (source file path), numerically by the trailing number.
// Don't read `image.src` here: touching `.src` of an imported image marks it as
// referenced and makes Astro copy the full-resolution original into the build.
function getImagesFromGlob(
  glob: Record<string, { default: ImageMetadata }>
): ImageMetadata[] {
  const fileNumber = (path: string) => parseInt(path.match(/(\d+)\.webp$/)?.[1] || '0');
  return Object.entries(glob)
    .sort(([aPath], [bPath]) => fileNumber(aPath) - fileNumber(bPath))
    .map(([, module]) => module.default);
}

// Pre-process images
const nikarPriestory = getImagesFromGlob(nikarPriestoryImages);
const otvorenie = getImagesFromGlob(otvorenieImages);
const nagyInu = getImagesFromGlob(nagyInuImages);
const varchola = getImagesFromGlob(varcholaImages);
const cabanova = getImagesFromGlob(cabanovaImages);
const sickovaCzinge = getImagesFromGlob(sickovaCzingeImages);
const nagyIdentikit2 = getImagesFromGlob(nagyIdentikit2Images);

export interface Album {
  slug: string;
  title: { sk: string; en: string };
  subtitle?: { sk: string; en: string };
  description?: { sk: string; en: string };
  category: 'premises' | 'exhibition' | 'saleExhibition' | 'opening';
  categoryColor: string;
  coverImage: ImageMetadata;
  images: ImageMetadata[];
}

// Category colors matching existing GalleryCard usage
const CATEGORY_COLORS = {
  premises: '#6B4423',
  exhibition: '#66743E', // darkened from #7B8B4B so the white badge text passes WCAG AA
  saleExhibition: '#6B7B00',
  opening: '#6B7B00',
};

export const albums: Album[] = [
  {
    slug: 'nikar-priestory',
    title: {
      sk: 'NIKAR Training Center',
      en: 'NIKAR Training Center',
    },
    subtitle: {
      sk: 'Priestory',
      en: 'Premises',
    },
    description: {
      sk: 'Naše priestory zahŕňajú konferenčné a školiace miestnosti vybavené modernou technikou.',
      en: 'Our premises include conference and training rooms equipped with modern technology.',
    },
    category: 'premises',
    categoryColor: CATEGORY_COLORS.premises,
    coverImage: nikarPriestory[0],
    images: nikarPriestory,
  },
  {
    slug: 'otvorenie-nikar',
    title: {
      sk: 'Slávnostné otvorenie',
      en: 'Grand Opening',
    },
    subtitle: {
      sk: 'NIKAR Training Center',
      en: 'NIKAR Training Center',
    },
    description: {
      sk: 'Fotografie zo slávnostného otvorenia NIKAR Training Center.',
      en: 'Photos from the grand opening of NIKAR Training Center.',
    },
    category: 'opening',
    categoryColor: CATEGORY_COLORS.opening,
    coverImage: otvorenie[0],
    images: otvorenie,
  },
  {
    slug: 'julo-nagy-inu',
    title: {
      sk: 'Julo Nagy',
      en: 'Julo Nagy',
    },
    subtitle: {
      sk: 'INU',
      en: 'INU',
    },
    description: {
      sk: 'Výstava diel Jula Nagya.',
      en: 'Exhibition of Julo Nagy\'s works.',
    },
    category: 'exhibition',
    categoryColor: CATEGORY_COLORS.exhibition,
    coverImage: nagyInu[0],
    images: nagyInu,
  },
  {
    slug: 'peter-varchola',
    title: {
      sk: 'Peter Varchola',
      en: 'Peter Varchola',
    },
    subtitle: {
      sk: 'Výstava',
      en: 'Exhibition',
    },
    description: {
      sk: 'Výstava diel Petra Varcholu.',
      en: 'Exhibition of Peter Varchola\'s works.',
    },
    category: 'exhibition',
    categoryColor: CATEGORY_COLORS.exhibition,
    coverImage: varchola[0],
    images: varchola,
  },
  {
    slug: 'alena-cabanova',
    title: {
      sk: 'Alena Cábañová',
      en: 'Alena Cábañová',
    },
    subtitle: {
      sk: 'Výstava',
      en: 'Exhibition',
    },
    description: {
      sk: 'Výstava diel Aleny Cábañovej.',
      en: 'Exhibition of Alena Cábañová\'s works.',
    },
    category: 'exhibition',
    categoryColor: CATEGORY_COLORS.exhibition,
    coverImage: cabanova[0],
    images: cabanova,
  },
  {
    slug: 'sickova-czinege',
    title: {
      sk: 'Šicková, Czinege',
      en: 'Šicková, Czinege',
    },
    subtitle: {
      sk: 'Výstava',
      en: 'Exhibition',
    },
    description: {
      sk: 'Spoločná výstava diel Šickovej a Czinegeho.',
      en: 'Joint exhibition of Šicková and Czinege\'s works.',
    },
    category: 'exhibition',
    categoryColor: CATEGORY_COLORS.exhibition,
    coverImage: sickovaCzinge[0],
    images: sickovaCzinge,
  },
  {
    slug: 'julo-nagy-identikit2',
    title: {
      sk: 'Julo Nagy',
      en: 'Julo Nagy',
    },
    subtitle: {
      sk: 'Identikit II.',
      en: 'Identikit II.',
    },
    description: {
      sk: 'Predajná výstava diel Jula Nagya zo série Identikit.',
      en: 'Sale exhibition of Julo Nagy\'s works from the Identikit series.',
    },
    category: 'saleExhibition',
    categoryColor: CATEGORY_COLORS.saleExhibition,
    coverImage: nagyIdentikit2[0],
    images: nagyIdentikit2,
  },
];

export function getAllAlbums(): Album[] {
  return albums;
}
