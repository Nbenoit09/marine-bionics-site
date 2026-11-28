# Marine Bionics website

The production website for **Marine Bionics**: a single-page site for **Algae Radiance Serum** (marine algae + PDRN, 30 mL cobalt glass airless pump, $110), plus Shipping & Returns, Privacy, Terms and a 404 page.

The design is the approved agency concept "Skin & Sea". The product photo is the brand's own bottle photo, exported to WebP with **no edits**. Do not retouch, recolor or replace the bottle image.

> **Live (v4):** https://nbenoit09.github.io/marine-bionics-site/ (GitHub Pages). The domain marine-bionics.com is not pointed at it.

## What's in here

```
index.html              Home page (all sections)
shipping.html           Shipping & Returns (short page until the full policy is published)
privacy.html            Privacy Policy (short page until the full policy is published)
terms.html              Terms of Use (short page until the full terms are published)
404.html                Not-found page (links are root-relative so it works at any path)
robots.txt, sitemap.xml SEO files (sitemap uses the assumed domain, see below)
site.webmanifest        Icons for Android / home screen
favicon.ico, favicon.svg, favicon-32.png, apple-touch-icon.png
_config.yml             GitHub Pages (Jekyll): keeps README.md from being published
assets/
  css/site.css          All styles
  js/config.js          Site settings: waitlist endpoint and analytics ID (both blank on purpose)
  js/site.js            Scroll reveals, lazy video, pause-motion button, waitlist form, consent hook
  img/                  WebP photography, logos (logo-*.svg), OG image (og-image-1200x630.jpg), app icons
  video/                One muted 8-second loop (lazy-loaded only when scrolled into view)
  fonts/                Cormorant Garamond + Jost (self-hosted woff2, preloaded)
```

Hidden in `index.html`, but the markup is kept. Search for `PRODUCTION-HIDDEN`:
- **sample-reviews**: layout-only sample cards. They are not reviews. Replace them with real, verified customer reviews, then remove the comment markers.
- **founder-note**: the founder quote, hidden until it is final.
- **Scent** line in "The feel": hidden until confirmed.

## Putting it on GitHub
Create a **private** repo (suggested name `marine-bionics-site`), then from inside this folder:

```bash
git init -b main          # skip if the folder already has a .git
git add -A
git commit -m "Marine Bionics website: initial production build"
git remote add origin git@github.com:<account>/marine-bionics-site.git
git push -u origin main
```
Or use "Add file → Upload files" on GitHub and drag the folder contents in. Make sure the hidden files `.gitignore` and `_config.yml` come along.

## Preview locally

```bash
cd marine-bionics-site
python3 -m http.server 8000
# open http://localhost:8000
```
(Open it through a local server rather than double-clicking `index.html`, so the fonts and video load correctly.)

## Settings (`assets/js/config.js`)

```js
window.MB_CONFIG = { waitlistEndpoint: "", ga4Id: "" };
```

### Waitlist form
- **While `waitlistEndpoint` is blank**, the form says *"Our waitlist is not open yet. Please check back soon."* It never shows a fake "thank you".
- When it's set, the form POSTs the `email` field (as form data, `Accept: application/json`). It shows *"Thank you. You are on the waitlist."* **only if the provider returns a 2xx**, and an error message otherwise. A hidden `_gotcha` honeypot field filters out bots.
- **Formspree** (simplest): create a form and paste `https://formspree.io/f/XXXXXXX` into `waitlistEndpoint`.
- **Klaviyo**: the client Subscriptions API needs a JSON body (`https://a.klaviyo.com/client/subscriptions/?company_id=PUBLIC_KEY`, with revision header). Either change the `fetch` call in `site.js` to send that JSON, or embed Klaviyo's own signup form in place of the `<form>`.
- **Shopify**: if the site moves into a Shopify theme, replace the form with Shopify's `{% form 'customer' %}` (tags: `waitlist`) and drop the JS handler.
- Keep the opt-in wording next to the form in line with the published Privacy Policy. If SMS signup is added, it needs proper SMS consent language.

### Analytics (optional)
- **No analytics or cookies load while `ga4Id` is blank.** The "Cookie preferences" footer button stays hidden.
- If a GA4 ID is set, a small consent bar appears, and GA loads **only after "Allow analytics"**. A browser Global Privacy Control signal is treated as "Essential only". The choice is stored in `localStorage` (`mb-consent`).
- Any other pixels (Meta, TikTok, Klaviyo onsite) must be added **only inside `loadAnalytics()`** in `site.js`, and the Privacy Policy must describe them.

## Domain (assumption)
Canonical URLs, Open Graph URLs, `robots.txt` and `sitemap.xml` all assume **`https://marine-bionics.com`**. If the domain is different, find and replace `https://marine-bionics.com` in `index.html`, `privacy.html`, `terms.html`, `shipping.html`, `robots.txt` and `sitemap.xml`.

## Deploying (hosting not decided yet)
Nothing here is tied to one host. It's plain static HTML/CSS/JS with no build step.

- **GitHub Pages**: repo → Settings → Pages → deploy from branch `main`, folder `/ (root)`. Add a custom domain and a `CNAME` file when ready. This repo is live on GitHub Pages at https://nbenoit09.github.io/marine-bionics-site/ (v4). Note: Pages from a private repo needs a paid GitHub plan (Pro/Team), and even then the published site is **public** (access-restricted Pages is Enterprise-only). So only turn it on at launch.
- **Cloudflare Pages**: connect the repo, framework preset "None", build command empty, output directory `/`. You can use a preview URL for review before attaching the domain.
- **Shopify**: Shopify serves themes rather than static sites. Either (a) move these sections into a theme (sections/blocks + `assets/`), with the waitlist switched to Shopify's customer form and the product connected to checkout, or (b) keep this site on Pages/Cloudflare and link "Shop" to the Shopify store.

Pointing marine-bionics.com at a host is a separate, deliberate step; it has not been done for this version.

## Rebuilding
This package was generated from the design source by `build_launch.py` (kept outside the repo in the design workspace). Edits can now be made directly in these files.

