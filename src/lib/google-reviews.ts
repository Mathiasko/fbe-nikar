/**
 * Google reviews, fetched at BUILD TIME from the Google Places API (New).
 *
 * Env (in .env, never PUBLIC_ — the key must not reach the browser):
 *   GOOGLE_PLACES_API_KEY  API key restricted to "Places API (New)"
 *   GOOGLE_PLACE_ID        Place ID of NIKAR Training Center
 *
 * The API returns the overall rating, the total review count and at most
 * 5 reviews (Google picks the "most relevant" ones). Reviews are rendered into
 * static HTML, so the site has to be rebuilt to pick up new ones; Google's
 * Places terms expect cached content to be refreshed, so rebuild at least
 * monthly.
 *
 * Any failure (missing env, network, API error) returns null and logs a
 * warning: the reviews section is then simply left out of the page and the
 * build still succeeds.
 *
 * For offline development, GOOGLE_REVIEWS_FIXTURE can point to a JSON file
 * with the same shape as the API response; it is used instead of the API.
 */
import { readFile } from 'node:fs/promises';
import type { Lang } from '../i18n/utils';

export interface GoogleReview {
  authorName: string;
  authorUri?: string;
  authorPhotoUri?: string;
  rating: number;
  /** Review text in the requested language (may be a Google translation) */
  text: string;
  /** True when `text` was machine-translated from another language */
  translated: boolean;
  /** ISO timestamp */
  publishTime: string;
}

export interface GoogleReviewsData {
  rating: number;
  reviewCount: number;
  /** Google Maps page listing all reviews */
  reviewsUri: string;
  /** Opens the "write a review" dialog on Google */
  writeReviewUri?: string;
  reviews: GoogleReview[];
}

interface ApiLocalizedText {
  text?: string;
  languageCode?: string;
}

interface ApiReview {
  rating?: number;
  text?: ApiLocalizedText;
  originalText?: ApiLocalizedText;
  publishTime?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
}

interface ApiPlace {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string };
  reviews?: ApiReview[];
}

const FIELD_MASK = 'rating,userRatingCount,googleMapsUri,googleMapsLinks,reviews';

// One request per language per build (and per dev-server process).
const cache = new Map<Lang, Promise<GoogleReviewsData | null>>();

export function getGoogleReviews(lang: Lang): Promise<GoogleReviewsData | null> {
  let pending = cache.get(lang);
  if (!pending) {
    pending = load(lang);
    cache.set(lang, pending);
  }
  return pending;
}

async function load(lang: Lang): Promise<GoogleReviewsData | null> {
  try {
    const place = await fetchPlace(lang);
    return place ? normalize(place) : null;
  } catch (error) {
    console.warn(`[google-reviews] Reviews skipped (${lang}): ${(error as Error).message}`);
    return null;
  }
}

async function fetchPlace(lang: Lang): Promise<ApiPlace | null> {
  const fixture = import.meta.env.GOOGLE_REVIEWS_FIXTURE?.trim();
  if (fixture) {
    return JSON.parse(await readFile(fixture, 'utf8')) as ApiPlace;
  }

  const apiKey = import.meta.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = import.meta.env.GOOGLE_PLACE_ID?.trim();
  if (!apiKey || !placeId) {
    // Not configured: silently hide the section (normal for local dev).
    return null;
  }

  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${lang}`;
  const response = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': FIELD_MASK,
    },
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    // The error body explains e.g. a disabled API or a bad key; never log the key.
    const body = await response.text();
    throw new Error(`Places API HTTP ${response.status}: ${body.slice(0, 300)}`);
  }
  return (await response.json()) as ApiPlace;
}

function normalize(place: ApiPlace): GoogleReviewsData | null {
  if (!place.rating || !place.userRatingCount) return null;

  const reviews: GoogleReview[] = (place.reviews ?? [])
    .filter((r) => r.authorAttribution?.displayName && r.rating && r.publishTime)
    .map((r) => {
      const text = r.text?.text?.trim() ?? '';
      const original = r.originalText;
      return {
        authorName: r.authorAttribution!.displayName!,
        authorUri: r.authorAttribution!.uri,
        authorPhotoUri: r.authorAttribution!.photoUri,
        rating: r.rating!,
        text,
        translated: Boolean(
          text && original?.languageCode && r.text?.languageCode &&
          original.languageCode !== r.text.languageCode,
        ),
        publishTime: r.publishTime!,
      };
    })
    // Reviews with text first (they say more than a bare rating), newest first.
    .sort((a, b) => Number(!!b.text) - Number(!!a.text) || b.publishTime.localeCompare(a.publishTime));

  const reviewsUri = place.googleMapsLinks?.reviewsUri ?? place.googleMapsUri;
  if (!reviewsUri) return null;

  return {
    rating: place.rating,
    reviewCount: place.userRatingCount,
    reviewsUri,
    writeReviewUri: place.googleMapsLinks?.writeAReviewUri,
    reviews,
  };
}
