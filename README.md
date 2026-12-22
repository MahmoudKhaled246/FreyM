# Frey M Company Group

A faithful, responsive reconstruction of the supplied Frey M Company Group website references. The experience is Arabic-first and includes complete English localization, RTL/LTR layouts, persistent dark and light themes, accessible navigation, and restrained motion.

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
- `/contact` — contact information, FAQs, and enquiry form
- `/news` and `/news/[slug]` — news and article details
- `/privacy` and `/terms` — privacy and terms

English versions use `/en` with the same paths, such as `/en/services/construction`. Each language has its own canonical URL, title, description, and sharing metadata. Both versions appear in `/sitemap.xml`. Service, project and news detail pages include localized breadcrumb structured data; service pages also describe the service and its provider in structured data. Service page copy lives in `src/lib/service-details.ts`.

## Deploy on Hostinger

1. Use hPanel **Websites → Create site → Web App** on a plan with Node.js support. Hostinger's December 2026 documentation lists Single, Premium, Business/Unlimited and Cloud plans as supporting Node.js web apps. Premium is a practical starting point for this company website; monitor actual resource use. Import the reviewed private GitHub repository from its `main` branch (recommended for automatic redeployments), using the **Next.js** preset, Node.js **24.x**, npm, the repository root, and `npm run build`. Leave `SITES_STATIC_EXPORT` unset so the contact API runs on the deployed server.
2. Before a public launch, install a patched stable Next.js release and matching `eslint-config-next`, commit the regenerated lockfile, and rerun `npm audit --omit=dev`, `npm run lint`, and `npm run build`. As of December 22, 2026, Next.js 16.5.2 patches the [December image optimization advisories](https://github.com/vercel/next.js/security/advisories); use a newer patched stable release if available. The installed 16.3.3 is not the recommended public launch version.
3. Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS URL before building. The default is `https://freymcompanygroup.com` (the host found on the legacy public company website), with a permanent redirect from `www.freymcompanygroup.com`. Confirm the existing domain and canonical address with the company before publishing. Use `SITE_INDEXABLE=false` for a preview deployment and omit it for production. Set `GOOGLE_SITE_VERIFICATION` if verifying Search Console through an HTML meta tag.
4. Add the contact settings below in hPanel. After deploying, confirm the HTTPS site and canonical host redirect, open `/robots.txt` and `/sitemap.xml`, and submit a test enquiry from the production contact form to confirm receipt. Then submit the sitemap in Google Search Console.
5. If the company already owns the domain, keep it and point the existing DNS records for the website to Hostinger using the exact targets shown in hPanel. Preserve existing MX, SPF, DKIM, DMARC and verification records. Confirm the existing domain and canonical host before switching public traffic.

## HTTP security headers

Node.js builds set Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and production Strict-Transport-Security through `next.config.ts`. The policy permits local images, fonts, videos and scripts, the configured contact API origin, and Google Maps frames. It blocks external scripts and inline event handlers, plugins and framing of the website by other websites. Production does not permit `unsafe-eval`.

The CSP deliberately permits inline scripts and styles to preserve Next.js static prerendering, hydration, theme initialization and existing layouts. It is not a strict nonce-based CSP; a strict policy would require a separate rendering/caching strategy and regression testing. For static exports, configure equivalent response headers at the hosting server or CDN (Next.js cannot send them from exported HTML). On the real HTTPS production domain, verify headers with `curl -I` and [SecurityHeaders](https://securityheaders.com/).

The contact page's lazy-loaded Google Maps iframe and the clickable footer address are prepared but remain hidden until the exact company pin is confirmed. Fill `link` and `embedUrl` in `src/lib/company-location.ts` with the verified Google Maps place and embed URLs. The CSP then permits Google Maps frames; otherwise all frames are blocked. The existing text address remains visible.

## Search launch checklist (SEO, AEO, GEO)

- Confirm the final canonical domain in `NEXT_PUBLIC_SITE_URL`; all page canonicals, language alternates, structured data and sitemap links use it. Production must be indexable; preview sites should have `SITE_INDEXABLE=false`.
- Verify the domain in [Google Search Console](https://search.google.com/search-console/) using the exact DNS TXT value Google supplies. Submit `sitemap.xml`, inspect the homepage and priority service/project URLs, and request indexing for new or changed priority pages once.
- Import the verified property into [Bing Webmaster Tools](https://www.bing.com/webmasters/) and confirm the sitemap. Consider IndexNow for future changed URLs.
- Confirm the production `robots.txt` allows Googlebot, Bingbot, OAI-SearchBot and PerplexityBot; ensure the host's CDN/WAF does not block legitimate search crawler requests. The preview no-index rules must not be used in production.
- Test schema at [Schema Markup Validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results). The site has organization, website, service and breadcrumb structured data; visible service-specific questions and answers are intended to help users and search systems understand the content, not to guarantee rich results or AI citations.
- Claim and verify a [Google Business Profile](https://www.google.com/business/) if the company meets Google's eligibility criteria. Confirm the actual business name, location, phone, hours and official website with the company. Add the website to its official social accounts.
- Publish verified project case studies, original company photos, clear project scope and results, and named technical reviewers where available. Only add certifications, statistics, customer names or testimonials when the company can substantiate them.
- Track indexing, branded queries, service queries, clicks and impressions in Search Console and Bing. Check [PageSpeed Insights](https://pagespeed.web.dev/) on the real production domain. Search crawling and indexing can take days or weeks, and ranking or AI mentions cannot be guaranteed.

## Contact email through SMTP

1. Choose the mailbox that will send enquiries. For Gmail, enable 2-Step Verification and create a [Google App Password](https://myaccount.google.com/apppasswords) if the account supports it. For Hostinger Email, use the mailbox credentials from its Emails panel.
2. Add the following variables to the Next.js host, or to `.env.local` for local testing. This configuration uses SMTP on port 465 with TLS.

   ```dotenv
   CONTACT_SMTP_HOST=smtp.gmail.com
   CONTACT_SMTP_USER=your_sending_mailbox@gmail.com
   CONTACT_SMTP_PASSWORD=your_google_app_password
   CONTACT_TO_EMAIL=freymcompanygroup@gmail.com
   ```

3. For Hostinger Email, change the host to `smtp.hostinger.com` and use the full mailbox address and mailbox password. Restart or redeploy Next.js, submit an enquiry from `/contact`, and check the recipient's inbox. Replying to the enquiry goes to the address entered in the form.

The form uses `POST /api/contact` on a Next.js server. Allow outbound TCP connections on port 465 from this server. If the website is published as a static export, run a server build on an HTTPS host for this endpoint. Set `CONTACT_ALLOWED_ORIGIN` on that server to the static website's exact origin, such as `https://freymcompanygroup.com`, and set `NEXT_PUBLIC_CONTACT_ENDPOINT` to the full server URL (including `/api/contact`) before building the static website. Keep the SMTP credentials on the server.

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
