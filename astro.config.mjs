import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { getAlternateLanguagePath } from './src/i18n/utils.ts';

const site = 'https://nikar.sk';

// Pages live physically under src/pages/sk/ and src/pages/en/, so both locales
// are URL-prefixed (/sk/..., /en/...) and the root / only redirects to /sk/.
// Astro's built-in i18n routing is not used (it had no effect on the output).

/**
 * Sitemap hreflang alternates. Slugs differ per language (/sk/kontakt/ vs
 * /en/contact/), so the sitemap's own path-based i18n matching can't pair
 * them; reuse the same helper the language switcher and <head> use instead.
 */
function withAlternates(item) {
  const { pathname } = new URL(item.url);
  const lang = pathname.startsWith('/sk/') ? 'sk' : pathname.startsWith('/en/') ? 'en' : null;
  if (!lang) return item;
  const skPath = lang === 'sk' ? pathname : getAlternateLanguagePath(pathname, 'sk');
  const enPath = lang === 'en' ? pathname : getAlternateLanguagePath(pathname, 'en');
  if (!skPath || !enPath) return item;
  item.links = [
    { lang: 'sk', url: site + skPath },
    { lang: 'en', url: site + enPath },
    { lang: 'x-default', url: site + skPath },
  ];
  return item;
}

export default defineConfig({
  output: 'static',
  // Astro 7 defaults to 'jsx' whitespace handling, which drops the space between
  // inline elements written on separate lines ("Adresa:</span><span>…").
  // `true` keeps the Astro 5 behaviour: collapse whitespace, keep one space.
  compressHTML: true,
  build: {
    format: 'directory'
  },
  site,
  image: {
    // Google review avatars are downloaded and optimized at build time
    // (src/components/GoogleReviews.astro), so visitors never hit Google.
    remotePatterns: [{ protocol: 'https', hostname: '**.googleusercontent.com' }],
  },
  integrations: [
    sitemap({
      // The root / is only a redirect to /sk/; 404 is not a real page.
      filter: (page) => page !== `${site}/` && !page.includes('/404'),
      serialize: withAlternates,
    }),
  ],
});
