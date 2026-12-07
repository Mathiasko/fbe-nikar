import { ui, defaultLang, slugs, type Lang } from './ui';

export type { Lang };

/**
 * Get the current language from a URL
 */
export function getCurrentLang(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'sk' || lang === 'en') {
    return lang;
  }
  return defaultLang;
}

/**
 * Get a translation function for the given language
 */
export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

/**
 * Get the slug for a page in a given language
 */
export function getSlug(pageKey: keyof typeof slugs['sk'], lang: Lang): string {
  return slugs[lang][pageKey];
}

/**
 * Get the path for a page in a given language
 */
export function getLocalizedPath(pageKey: keyof typeof slugs['sk'], lang: Lang): string {
  const slug = getSlug(pageKey, lang);
  if (slug === '') {
    return `/${lang}/`;
  }
  return `/${lang}/${slug}/`;
}

/** Slug of the room detail pages (/sk/miestnost/<id>/, /en/room/<id>/) */
const roomSlugs = { sk: 'miestnost', en: 'room' } as const;

/**
 * Get the path of a room detail page in a given language
 */
export function getRoomPath(roomId: string, lang: Lang): string {
  return `/${lang}/${roomSlugs[lang]}/${roomId}/`;
}

/**
 * Get the path of a photo album page in a given language
 * (album slugs are shared between languages, see src/data/albums.ts)
 */
export function getAlbumPath(albumSlug: string, lang: Lang): string {
  return `${getLocalizedPath('photo-gallery', lang)}${albumSlug}/`;
}

/**
 * Get the equivalent path in another language
 * Converts from one language's path to another
 */
export function getAlternateLanguagePath(currentPath: string, targetLang: Lang): string {
  const currentLang = currentPath.startsWith('/sk/') ? 'sk' : 'en';

  // Extract the slug from the current path
  const pathParts = currentPath.split('/').filter(Boolean);
  const currentSlug = pathParts[1] || '';

  // Handle room detail pages: /en/room/[id] <-> /sk/miestnost/[id]
  if (currentSlug === roomSlugs.en || currentSlug === roomSlugs.sk) {
    return getRoomPath(pathParts[2] || '', targetLang);
  }

  // Handle album pages: /sk/fotogaleria/[slug] <-> /en/photo-gallery/[slug]
  // (album slugs are shared between languages, see src/data/albums.ts)
  const albumSlug = pathParts[2];
  if (albumSlug && currentSlug === slugs[currentLang]['photo-gallery']) {
    return getAlbumPath(albumSlug, targetLang);
  }

  // Find the page key from the current slug
  let pageKey: keyof typeof slugs['sk'] = 'index';

  for (const [key, slug] of Object.entries(slugs[currentLang])) {
    if (slug === currentSlug) {
      pageKey = key as keyof typeof slugs['sk'];
      break;
    }
  }

  return getLocalizedPath(pageKey, targetLang);
}

/**
 * Get navigation items for a given language
 */
export function getNavItems(lang: Lang) {
  const t = useTranslations(lang);

  return [
    { href: getLocalizedPath('index', lang), label: t('nav.home') },
    { href: getLocalizedPath('room-overview', lang), label: t('nav.roomOverview') },
    { href: getLocalizedPath('room-equipment', lang), label: t('nav.roomEquipment') },
    { href: getLocalizedPath('support-services', lang), label: t('nav.supportServices') },
    { href: getLocalizedPath('pricing', lang), label: t('nav.pricing') },
    { href: getLocalizedPath('parking', lang), label: t('nav.parking') },
    { href: getLocalizedPath('photo-gallery', lang), label: t('nav.photoGallery') },
    { href: getLocalizedPath('contact', lang), label: t('nav.contact') }
  ];
}
