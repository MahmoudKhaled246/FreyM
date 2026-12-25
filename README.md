# Frey-M Group

A faithful, responsive reconstruction of the supplied Frey-M Group website references. The experience is Arabic-first and includes complete English localization, RTL/LTR layouts, persistent dark and light themes, accessible navigation, and restrained motion.

## Stack

- Next.js 16 App Router, React 19, and TypeScript
- Tailwind CSS 4 with semantic CSS theme tokens
- Self-hosted Cairo and Inter fonts, `next/image`, and Lucide icons
- Server Components by default; Client Components only for preferences and interaction

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production checks:

```bash
npm run lint
npm run build
npm run start
```

## Routes

- `/` — home
- `/about` — company profile
- `/services` — services
- `/services/[slug]` — six dedicated service pages with project references and enquiry links
- `/projects` — project archive with category filters
- `/projects/operating-rooms` — project detail
- `/profile` — current programs and the searchable bilingual work archive with the original PDF
- `/contact` — contact information, FAQs, and enquiry form
- `/news` and `/news/[slug]` — news and article details
- `/privacy` and `/terms` — privacy and terms

English versions use `/en` with the same paths, such as `/en/services/construction`. Each language has its own canonical URL, title, description, and sharing metadata. Both versions appear in `/sitemap.xml`. Service, project and news detail pages include localized breadcrumb structured data; service pages also describe the service and its provider in structured data. Service page copy lives in `src/lib/service-details.ts`.

## Deploy on Hostinger

1. Use hPanel **Websites → Add Website → Node.js Web App**. [Hostinger's deployment guide](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) lists Node.js support on Single, Premium, Business/Unlimited, and Cloud plans. Import the reviewed GitHub repository from `main`, then check that the preset is **Next.js**, the runtime is Node.js **24.x**, the package manager is npm, the directory is the repository root, and the build command is `npm run build`. Leave `SITES_STATIC_EXPORT` unset so the contact API runs on the deployed server.
2. Before public launch, run `npm audit --omit=dev`, `npm run lint`, and `npm run build` from a clean checkout with the committed lockfile. Check the installed Next.js version against the [official advisories](https://github.com/vercel/next.js/security/advisories).
3. Use [`.env.example`](.env.example) to set the hPanel variable names. Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS URL before building. The default is `https://freym-group.com`, with a permanent redirect from `www.freym-group.com`. Confirm the domain and canonical address with the company before publishing. Use `SITE_INDEXABLE=false` for a preview deployment and omit it on Hostinger production. Vercel deployments default to noindex. Only set SITE_INDEXABLE=true on Vercel if it becomes the official production host. `GOOGLE_SITE_VERIFICATION` applies only when using the HTML tag method for a Search Console URL-prefix property.
4. Add the contact settings below in hPanel. After deploying, confirm the HTTPS site and canonical host redirect, open `/robots.txt` and `/sitemap.xml`, and submit a test enquiry from the production contact form to confirm receipt. Then submit the sitemap in Google Search Console.
5. If the company already owns the domain, keep it and point the existing DNS records for the website to Hostinger using the exact targets shown in hPanel. Preserve existing MX, SPF, DKIM, DMARC and verification records. Confirm the existing domain and canonical host before switching public traffic.

## HTTP security headers

Node.js builds set Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and production Strict-Transport-Security through `next.config.ts`. The policy permits local images, fonts, videos and scripts, the configured contact API origin, and Google Maps frames. It blocks external scripts and inline event handlers, plugins and framing of the website by other websites. Production does not permit `unsafe-eval`.

The CSP deliberately permits inline scripts and styles to preserve Next.js static prerendering, hydration, theme initialization and existing layouts. It is not a strict nonce-based CSP; a strict policy would require a separate rendering/caching strategy and regression testing. For static exports, configure equivalent response headers at the hosting server or CDN (Next.js cannot send them from exported HTML). On the real HTTPS production domain, verify headers with `curl -I` and [SecurityHeaders](https://securityheaders.com/).

The contact page lazy-loads the company’s Google Maps pin. The home and contact address cards and the footer open the same pin. Update `link` and `embedUrl` in `src/lib/company-location.ts` together if the office moves. The CSP permits `https://www.google.com` in frames on `/contact` and `/en/contact`.

## Search launch checklist (SEO, AEO, GEO)

- Confirm the final canonical domain in `NEXT_PUBLIC_SITE_URL`; all page canonicals, language alternates, structured data and sitemap links use it. Production must be indexable; preview sites should have `SITE_INDEXABLE=false`.
- Ask the company account owner to add a **Domain** property in [Google Search Console](https://search.google.com/search-console/) and generate the verification TXT value. Add the record at the active DNS provider and leave it in place after verification. The owner can then grant the developer **Full** access under **Settings → Users and permissions**. Once the final HTTPS site and sitemap are live, submit `sitemap.xml`, inspect the homepage and priority service/project URLs, and request indexing for new or changed priority pages once.
- Import the verified property into [Bing Webmaster Tools](https://www.bing.com/webmasters/) and confirm the sitemap. Consider IndexNow for future changed URLs.
- Confirm the production `robots.txt` allows Googlebot, Bingbot, OAI-SearchBot and PerplexityBot; ensure the host's CDN/WAF does not block legitimate search crawler requests. The preview no-index rules must not be used in production.
- Test schema at [Schema Markup Validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results). The site has organization, website, service and breadcrumb structured data; visible service-specific questions and answers are intended to help users and search systems understand the content, not to guarantee rich results or AI citations.
- Claim and verify a [Google Business Profile](https://www.google.com/business/) if the company meets Google's eligibility criteria. Confirm the actual business name, location, phone, hours and official website with the company. Add the website to its official social accounts.
- Publish verified project case studies, original company photos, clear project scope and results, and named technical reviewers where available. Only add certifications, statistics, customer names or testimonials when the company can substantiate them.
- Track indexing, branded queries, service queries, clicks and impressions in Search Console and Bing. Check [PageSpeed Insights](https://pagespeed.web.dev/) on the real production domain. Search crawling and indexing can take days or weeks, and ranking or AI mentions cannot be guaranteed.

## Contact email through SMTP

1. Create or select the sending mailbox in the Hostinger Emails panel. Use the full address and password for that mailbox.
2. Add the following variables to the Next.js host, or to `.env.local` for local testing. This configuration uses SMTP on port 465 with TLS.

   ```dotenv
   CONTACT_SMTP_HOST=smtp.hostinger.com
   CONTACT_SMTP_USER=info@freym-group.com
   CONTACT_SMTP_PASSWORD=your_hostinger_mailbox_password
   CONTACT_TO_EMAIL=info@freym-group.com
   ```

3. Replace `info@freym-group.com` with the actual sending mailbox if it has a different name. Restart or redeploy Next.js, submit an enquiry from `/contact`, and verify receipt of the company email and the separate Arabic or English confirmation in the submitter's inbox. Replies to the company notification go to the address entered in the form.

The form uses `POST /api/contact` on a Next.js server. Allow outbound TCP connections on port 465 from this server. If the website is published as a static export, run a server build on an HTTPS host for this endpoint. Set `CONTACT_ALLOWED_ORIGIN` on that server to the static website's exact origin, such as `https://freym-group.com`, and set `NEXT_PUBLIC_CONTACT_ENDPOINT` to the full server URL (including `/api/contact`) before building the static website. Keep the SMTP credentials on the server.

## Theme and localization

Dark mode is the default. The theme is stored in `localStorage` and applied before hydration. Semantic colors live in `src/app/globals.css` under `[data-theme]` selectors.

Shared copy lives in `src/lib/content.ts`. The route determines the document's `lang` and `dir` on the server. Arabic uses Cairo and English uses Inter. The font files are served locally from `public/fonts`.

## Structure

```text
src/
  app/                 routes, metadata, and global styles
  components/          layout, controls, cards, forms, and motion
  lib/content.ts       localized content and structured data
public/images/         hero, project, service, team, and company imagery
```

## Reference assumptions

Field photography comes from the company’s supplied images. The service and project illustrations supplement the field photography, and the office illustration uses the Frey-M brand artwork.
