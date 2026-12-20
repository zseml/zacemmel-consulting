# Zac Emmel Consulting: SEO Checklist

**Version:** 1.0  
**Established:** December 20, 2026  
**Status:** Project checklist

Use this checklist for every public release. It implements the search and AI discoverability requirements in `04 - Website Requirements.md` and the homepage requirements in `05 - Homepage.md`. Record evidence in `QA.md`. Do not treat a checklist result as proof of rankings, traffic, citations or AI recommendations.

## 1. Page inventory

Audit every public HTML page in `src/`:

- `/`
- `/services/`
- `/contact/`
- `/about/`
- `/privacy/`

Utility redirects, aliases and test routes must be either redirected to one canonical page or marked `noindex,follow`. They must not appear in the sitemap unless they are intended indexable destinations.

## 2. Page-level checklist

Run these checks for each indexable page:

- [ ] The page has one unique, descriptive `<title>` that matches its search intent.
- [ ] The page has one unique `<meta name="description">` that accurately summarizes the page without guarantees or invented claims.
- [ ] The description and title use plain language and appropriate customer terms, without keyword stuffing.
- [ ] The page has one clear `<h1>` and a logical heading hierarchy.
- [ ] The page has a self-referencing canonical URL using the verified HTTPS canonical host, `https://zacemmel.com/`.
- [ ] Core content is present in server-delivered semantic HTML and does not depend on JavaScript.
- [ ] Important internal links use crawlable `<a href>` elements with descriptive link text.
- [ ] Every informative image has meaningful `alt` text. Decorative images use empty `alt` text and are hidden from assistive technology.
- [ ] Open Graph `og:type`, `og:title`, `og:description` and `og:url` values are present and page-specific. Add an `og:image` only when a real approved image is available.
- [ ] Applicable JSON-LD is valid, factual and consistent with visible content. Do not invent ratings, reviews, addresses, hours, credentials or results.
- [ ] The page does not contain unsupported SEO, ranking, visibility or AI recommendation promises.
- [ ] The page does not expose internal files, credentials, source documents or repository metadata.

## 3. Site-level checklist

- [ ] `robots.txt` is available at `/robots.txt`, permits intended public pages and names the canonical sitemap.
- [ ] `sitemap.xml` is valid XML, uses only real canonical HTTPS URLs and contains only intended indexable pages.
- [ ] Every sitemap URL returns the intended page with HTTPS and no avoidable redirect.
- [ ] The canonical host and `www` behavior are tested. The intended result is HTTPS on `zacemmel.com`.
- [ ] Internal navigation resolves without broken links, including header, footer and primary consultation CTAs.
- [ ] The public deployment directory contains only public assets. `docs/`, `AGENTS.md`, credentials and repository metadata are not deployed.
- [ ] Structured data is checked for JSON syntax and duplicate or conflicting business entities.
- [ ] Search-facing copy is reviewed against Business Foundations, Customer Needs and Services, Homepage, and the Small Business Owner Messaging Persona.
- [ ] Release evidence records the date, commit, environment, URLs checked and any remaining Not Tested items.

## 4. Validation procedure

1. Enumerate `src/**/index.html` and identify indexable pages and utility redirects.
2. Inspect title, description, canonical, headings, links, images, Open Graph tags and JSON-LD.
3. Validate JSON-LD syntax and check that each canonical URL is unique.
4. Parse `robots.txt` and `sitemap.xml`; compare sitemap URLs with the intended page inventory.
5. Check internal link targets and public asset boundaries locally.
6. Repeat the HTTP checks against the deployed canonical host after deployment.
7. Record Pass, Fail or Not Tested with evidence in `QA.md`.

## 5. Pass standard

A page passes when all applicable page-level checks pass, its canonical URL is unique and its core content is available without JavaScript. A utility redirect may pass as a non-indexable route when it has `noindex,follow`, redirects to the correct destination and is excluded from the sitemap. Any unresolved issue that could create duplicate indexing, expose private material or misrepresent the business is a release blocker.
