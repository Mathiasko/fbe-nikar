# Deployment Guide

This document describes how to build and deploy the NIKAR Training Center website.

## Prerequisites

- Node.js 18+ installed
- npm (comes with Node.js)

## Building the Site

1. Install dependencies (first time only):
   ```bash
   npm install
   ```

2. Build the production site:
   ```bash
   npm run build
   ```

3. The build creates a `dist/` folder containing the complete static website.

## Deploying to FTP Server

1. Connect to your web hosting via FTP (using FileZilla, WinSCP, or similar)

2. Upload the **contents** of the `dist/` folder to your web server root
   - Upload all files and folders inside `dist/`
   - Do NOT upload the `dist/` folder itself - upload its contents
   - **Do NOT overwrite the live `prices.json`** unless you re-downloaded it
     first — see "Prices" below

3. The site structure should look like this on your server:
   ```
   /                     (web root)
   ├── .htaccess         (redirects, 404 page, caching)
   ├── index.html        (fallback redirect to /sk/)
   ├── 404.html          (page not found)
   ├── prices.json       (edited on the server, see below)
   ├── robots.txt
   ├── sitemap-index.xml
   ├── sk/               (Slovak pages)
   │   ├── index.html
   │   ├── cennik/
   │   ├── kontakt/
   │   └── ...
   ├── en/               (English pages)
   │   ├── index.html
   │   ├── pricing/
   │   ├── contact/
   │   └── ...
   └── _astro/           (CSS and images)
   ```

## Prices (`prices.json`) — edited on the server

> **Warning:** room and catering prices are loaded by the browser from
> `/prices.json`, and the owner edits that file **directly on the server**.
> The copy in `public/prices.json` (and therefore `dist/prices.json`) can be
> out of date. Uploading `dist/` blindly will overwrite the live prices.
>
> Before every upload, do **one** of these:
>
> 1. Re-download the live file into `public/` and rebuild:
>    ```bash
>    curl -s https://nikar.sk/prices.json -o public/prices.json
>    ```
>    then check it is valid JSON and run the build again, **or**
> 2. Skip `prices.json` when uploading the contents of `dist/`.

To change prices, edit `prices.json` on the server (keep it valid JSON). No
rebuild is needed; browsers pick up the change within about 5 minutes
(the cache time set in `.htaccess`).

## `.htaccess`, 404 page, sitemap

- `dist/.htaccess` (from `public/.htaccess`) holds the HTTPS/www redirects, the
  old-site `?t=..&p=..` redirects, the `/` → `/sk/` redirect, the custom 404
  page and the browser-caching rules. Many FTP clients hide dot-files: make
  sure it is uploaded.
- `dist/404.html` is the bilingual "page not found" page.
- `dist/sitemap-index.xml` (+ `sitemap-0.xml`) and `dist/robots.txt` are
  generated for search engines; the site URL comes from `site` in
  `astro.config.mjs` (`https://nikar.sk`).

## Development

Preview the site locally:
```bash
npm run dev
```

The site runs at `http://localhost:4321`

## Technical Notes

- **Static site**: No server-side processing required; JavaScript is only used
  for the cookie banner, consent-gated Google content (reviews, map) and
  loading `prices.json`
- **No database**: All content is built into static HTML files
- **Bilingual**: Slovak (sk) and English (en) versions at separate URLs

## Troubleshooting

### Images not loading
- Ensure the `_astro/` folder is uploaded
- Check that image paths start with `/_astro/`

### Styles not applying
- Verify that CSS files in `_astro/` are uploaded
- Check browser console for 404 errors

### Pricing not updating
- Check that `prices.json` on the server is valid JSON
- Browsers may cache it for up to 5 minutes
- Make sure a recent upload of `dist/` did not overwrite it with an older copy

## Support

For questions about this website, contact your developer.

## Google rating (home page)

The rating badge (e.g. "Vynikajúce ★★★★★ 4,8 · na základe 21 recenzií") updates
**automatically** — no rebuild needed when new reviews arrive:

1. At build time the current rating is baked into the HTML (instant display,
   works even if PHP is off).
2. In the browser, the page then asks `/api/google-rating.php` for the latest
   numbers. That PHP script asks Google **at most once a day** and caches the
   answer on the server (~30 API requests/month, within Google's free usage).

Setup:

- `.env` needs `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` (see
  `.env.example`). Without them the section is left out; the build still works.
- The build writes `dist/api/google-rating.config.php` (contains the API key)
  — it's executed by PHP, never shown, and `api/.htaccess` blocks downloading
  it. It is git-ignored with the rest of `dist/`.
- **Upload the `api/` folder with everything else**, including the hidden
  `api/.htaccess`.
- After uploading, check that https://nikar.sk/api/google-rating.php shows
  `{"rating":…}` and that https://nikar.sk/api/google-rating.config.php is
  **403 Forbidden**.

Google does not return review texts to API keys billed in the EU (Maps Platform
EEA terms, July 2025), so the site shows the rating badge with links to all
reviews on Google. Review cards render automatically if review data is ever
returned at build time.
