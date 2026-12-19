# ASR Finance – website

Corporate website for ASR Finance, built with Next.js (App Router), React, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # production build
npm start          # serve the production build
```

Node.js 20 or newer is required.

---

## 1. Before launch: details to confirm with ASR Finance

The site does not publish anything that has not been confirmed. Fill these in first.

| What | Where |
| --- | --- |
| Live domain | `NEXT_PUBLIC_SITE_URL` environment variable (see `.env.example`) |
| Phone, WhatsApp number, email | `src/lib/site.ts` → `contact` |
| Office address | `src/lib/site.ts` → `address` |
| Office hours | `src/lib/site.ts` → `hours` |
| Registered legal name | `src/lib/site.ts` → `legalName` |
| Regulatory registration (e.g. RBI CoR no.), if applicable | `src/lib/site.ts` → `registration` |
| Social media profiles | `src/lib/site.ts` → `social` |
| Any further specific products | `src/app/other-finance-services/page.tsx` → `additionalServices` |

Any contact line left empty is hidden automatically. Once filled in, these details appear in the header, footer, contact page,
privacy policy and structured data.

**The enquiry form** has no server. It writes the visitor's message and opens WhatsApp, if a WhatsApp number is set, or
otherwise the visitor's email app. Until one of the two is configured, it shows a notice instead of sending.

**Content to review with the client.** Please have ASR Finance check the following before launch:

- Eligibility criteria (minimum ages, income requirements) and document lists on each service page. They follow common
  practice in Indian lending and are labelled as indicative, but they should match ASR Finance's actual policy.
- Statements about how gold is handled (valued in the customer's presence, sealed storage, pledge receipt) and references
  to "the branch".
- Whether pre-owned car finance and electric two-wheeler finance are offered.
- Privacy Policy and Terms and Conditions, which should be reviewed by ASR Finance's legal adviser.

No interest rates, approval times, approval guarantees or partner names appear anywhere on the site.

---

## 2. Brand and design system

- **Logo:** the supplied file `ASR Logo .jpeg` (640×640 JPEG, white ground) is used unaltered:
  - `public/images/asr-finance-logo.jpg` – full logo (structured data)
  - `public/images/asr-finance-mark.jpg` – the same image with only the white margin cropped (header, footer)
  - `src/app/icon.png`, `src/app/apple-icon.png` – favicon and touch icon (resized)
  - `src/app/opengraph-image.jpg`, `public/images/og-default.jpg` – logo centred on white for social sharing
  
  Because the logo has a white background, it is always placed on white surfaces.
- **Colours** (from the logo, defined in `src/app/globals.css`): navy `#0b1233` (primary), violet `#7019d6` (accent,
  used sparingly), with warm neutrals (paper `#f7f6f2`, sand `#efe9dc`).
- **Type:** Manrope for headings and Inter for text, both loaded through `next/font`, which self-hosts them so there are
  no external font requests.
- **Photography:** 12 photographs from the WordPress Photo Directory, all licensed CC0 1.0 (public domain, free for
  commercial use, no attribution required). Sources are listed in `photo-credits.json`. Replacing them later with ASR
  Finance's own photographs of its office and staff would make the site even more credible. Keep the same file names in
  `public/images/` and update the alt text in `src/lib/images.ts`.

## 3. Project structure

```
src/
  app/                    one folder per page, plus sitemap.ts, robots.ts, manifest.ts
  components/             Header, Footer, Logo, EnquiryForm, FaqList, ProcessSteps, …
  lib/
    site.ts               business details (edit this first)
    services.ts           service list used by navigation, menus and links
    faqs.ts               FAQ content
    metadata.ts           per-page title, description, canonical, Open Graph
    schema.ts             JSON-LD structured data
    routes.ts             pages included in sitemap.xml
public/images/            logo and photography
```

## 4. SEO

- Every page has a unique title, meta description, canonical URL, and Open Graph and Twitter card metadata.
- `/sitemap.xml` is generated from `src/lib/routes.ts`. **Add any new page there.**
- `/robots.txt` allows all crawlers and points to the sitemap.
- JSON-LD structured data: `Organization` + `FinancialService` and `WebSite` (every page), `Service` (each service page),
  `BreadcrumbList` (inner pages), and `FAQPage` (FAQ page). Contact and address fields are added automatically once they
  are filled in `site.ts`.
- One `<h1>` per page, descriptive alt text on all images, and service pages link to each other.
- The 404 page is marked `noindex`.

Check structured data after deployment with Google's Rich Results Test (https://search.google.com/test/rich-results)
and the Schema Markup Validator (https://validator.schema.org).

## 5. Google Search Console

1. **Deploy** the site with `NEXT_PUBLIC_SITE_URL` set to the final domain, e.g. `https://www.asrfinance.in`. Use the exact
   form, `www` or not, that the site redirects to.
2. Open https://search.google.com/search-console and click **Add property**.
3. **Verify ownership**, using either method:
   - **Domain property (recommended):** enter the bare domain, copy the `TXT` record Google provides, and add it at your
     domain registrar's DNS settings. Click **Verify**. DNS changes can take a few hours.
   - **URL-prefix property with HTML tag:** enter the full URL, choose **HTML tag**, and copy only the `content` value. Set
     it as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in your hosting environment, redeploy, then click **Verify**.
4. **Submit the sitemap:** go to **Indexing → Sitemaps**, enter `sitemap.xml` and click **Submit**.
5. **Request indexing:** use the **URL inspection** bar at the top. Paste the homepage URL, click **Request indexing**, and
   repeat for each service page.
6. **Monitor:** after a few days, use **Performance** for searches, clicks and position, **Pages** for indexing status,
   and **Core Web Vitals** and **HTTPS** for technical health.

Also recommended: create a **Google Business Profile** for the office, using the same name, address and phone number as
in `site.ts`.

## 6. Deployment (Hostinger)

The site is a **static export** (`output: "export"` in `next.config.ts`). `npm run build` writes a plain
HTML/CSS/JS website to the `out/` folder, which any web host can serve. No Node.js server is needed.

### Build

1. Create `.env.local` with the live domain (exactly as it will be used, no trailing slash):

   ```
   NEXT_PUBLIC_SITE_URL=https://www.your-domain.in
   ```

2. Run `npm run build`. The finished site is in `out/`.

### Upload with Hostinger File Manager

1. hPanel → **Websites** → your site → **File Manager**, then open `public_html`.
2. Delete Hostinger's placeholder `default.php` / `index.php` if present.
3. Upload a zip of the **contents** of `out/` (not the `out` folder itself), then right-click → **Extract** into
   `public_html`. `index.html`, `.htaccess`, `_next/` and `images/` must sit directly inside `public_html`.
4. Turn on **SSL** for the domain in hPanel (free). The included `.htaccess` then redirects all visits to HTTPS.

`.htaccess` is a hidden file. If you cannot see it in File Manager, enable *Show hidden files* in its settings.

### Images

Hostinger cannot resize images on request, so photos are pre-resized into `public/images/sized/` and
`src/lib/image-loader.ts` picks the right size. After adding or replacing a photo in `public/images/`, run
`python scripts/make-image-sizes.py` before building.
