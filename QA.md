# Homepage release check — December 19, 2026

Published release at `49b8afd`. The table below records that deployment; the portrait hero release is recorded after it.

| Area | Status | Evidence / remaining check |
|---|---|---|
| Content and five-section structure | Pass | Five sections, four service categories, first pain point about substantial unclear monthly fees, portrait below hero. Copy follows `docs/05 - Homepage.md`; Zac approved the draft for launch. |
| Visual design | Pass for inspected widths | Edge device emulation rendered and full-page screenshots were inspected at 320, 375, 768 and 1440px. Measured document scroll widths were 305, 360, 753 and 1425px respectively, all below the viewport widths. Portrait loaded at its intrinsic 800px width when scrolled into view. |
| Navigation and contact | Pass | All in-page targets resolve. Every primary CTA uses the same `mailto:zac@zacemmel.com` destination. Zac confirmed the mailbox receives mail. |
| Accessibility | Pass for structure, contrast and sampled keyboard sequence; Not Tested for zoom | One H1, ordered sections, landmarks, skip link, visible focus CSS, reduced-motion rule, image alt and dimensions. Sampled body, muted, card, button and eyebrow text contrast ratios are all above 4.5:1. Five simulated Tabs reached skip link, brand, Services, Approach and About in order. Zoom/reflow beyond the four viewport tests remains untested. |
| SEO | Pass for published metadata | Live apex returns the page-specific title, description, canonical `https://zacemmel.com/`, Open Graph and ProfessionalService JSON-LD. robots.txt and valid sitemap.xml return 200. Search indexing remains Not Tested. |
| Performance | Pass for asset budget; Not Tested for lab/field metrics | No JavaScript, framework, external font or tracking. Portrait WebP is 65,032 bytes with intrinsic dimensions. LCP, INP and CLS have not been measured. |
| Security and privacy | Pass | `src/` contains only public files. Live requests for AGENTS.md, docs and .git return 404. No forms, analytics or secrets in browser code. |
| Deployment | Pass with one domain issue | Azure workflow run 50527599028 for commit `49b8afd` completed successfully. HTTPS apex, CSS, favicon, portrait, robots and sitemap return 200. HTTP apex and www redirect to HTTPS. |
| Canonical host redirect | Fail | `https://www.zacemmel.com/` returns 200 instead of redirecting to `https://zacemmel.com/`. The page on www has an apex canonical tag. In the existing Azure Static Web App, set `zacemmel.com` as the default custom domain, then retest. |

Zac approved the draft and confirmed the mailbox on December 19, 2026. Azure's default-domain setting is the remaining release follow-up; no DNS change or new resource is needed.

## Portrait hero release — `df639a5`

Zac approved publication on December 19, 2026. Azure workflow run 50530879831 completed successfully.

| Area | Status | Evidence |
|---|---|---|
| Content and structure | Pass | Five sections remain. Portrait appears once in the hero, after the headline and CTA in the document order. A brief first-person introduction now appears beside the portrait; the later introduction focuses on experience and ownership. Zac approved publication of the revision. |
| Responsive layout | Pass for inspected widths | Reduced portrait draft inspected in full-page Edge screenshots at 320, 375 and 1440px; 768px rendered and checked for overflow. Document scroll widths were 305, 360, 753 and 1425px for 320, 375, 768 and 1440px viewports. Portrait is capped at 420px on desktop and uses 82% of the content width on narrow phones. |
| Accessibility and navigation | Pass for sampled checks | Five simulated Tab presses reached the skip link, brand, Services, Approach and About. Existing contrast checks and anchor checks passed. Portrait has descriptive alt text and explicit dimensions. |
| Image performance | Pass for asset preparation; Not Tested for field metrics | Portrait WebP is 65,032 bytes and loads at its intrinsic 800px width. Hero requests it with high fetch priority. LCP, INP and CLS remain unmeasured. |
| Deployment | Pass with existing www issue | `https://zacemmel.com/` returns 200 and contains the new introduction, About copy, hero portrait and confirmed mailto route. CSS, portrait, favicon, robots and sitemap return 200. AGENTS.md, docs and .git return 404. `https://www.zacemmel.com/` still returns 200 without redirecting to the apex domain; setting the apex as the default custom domain in Azure remains open. |

## Contact form implementation

Status: deployed; storage acceptance is verified, but email notification still needs Azure-side diagnosis.

| Area | Status | Evidence / remaining check |
|---|---|---|
| Form fields and accessibility | Pass locally | Required name/email and optional business name, website URL and help fields are labeled, keyboard reachable, length-limited and wired to inline errors and a live status region. |
| Server validation and storage | Pass by deployed endpoint | `POST https://zacemmel.com/api/contact` returned `422` for invalid input and `201 {"ok":true}` for a controlled real submission. The function returns success only after `ContactSubmissions` storage succeeds; independently inspect the table row in Azure for operational confirmation. |
| Email notification | Not verified | The real submission was accepted, but no matching message was found in the connected mailbox. Check the stored row's `EmailStatus`, ACS sender verification and Function logs. |
| Spam protection | Pass for initial proportionate controls | Hidden honeypot plus five submissions per IP per hour per Function instance. This is best effort, not a distributed abuse-control system. |
| Deployment | Pass | JavaScript managed API deployment commit `b1807fa` completed successfully in workflow run `50540683762`. The live route responds at `https://zacemmel.com/api/contact`; invalid input returns `422` and a controlled real submission returns `201`. |

## Free consultation release: `e2dbc7d`

Zac approved publication of the revised Contact page. Azure workflow run `50578028672` completed successfully. The live `/contact/` page returns 200 with the shorter free 50-minute consultation introduction, no phone or email in that introduction, and the updated form. The homepage and supporting pages return 200, and the homepage uses the standard consultation CTA.

The live form accepted one labeled release test with `201 {"ok":true}`. The corresponding email, subject `New consultation request from Release Test`, arrived in the connected mailbox from `donotreply@zacemmel.com` on December 19, 2026. This confirms the storage acceptance and notification path for that submission. Name and email remain the only required fields. Static checks found no broken internal links in the release. The workflow deploys `src/` as the public app directory. Requests for `/AGENTS.md` and `/docs/01%20-%20Business%20Foundations.md` returned the homepage fallback, with no internal file contents.

Responsive rendering, keyboard operation, contrast in the rendered page, and performance metrics were not retested for this release. The existing `www` canonical redirect issue remains open.

## Google Tag Manager release: `3caf72d`

Zac provided container `GTM-K9X78834`, confirmed that automatic collection of user-provided contact details is intentional, and requested direct loading without an in-site consent prompt. The initial consent-panel revision was replaced by `3caf72d`. Azure workflow run `50579021625` completed successfully.

The live Home, Contact, Services, About and Privacy pages each return 200 and include the direct GTM script. None contains the removed tracking-choice button. The public GTM container returns 200 and includes Google Analytics destination `G-B3BPLD4FGW`. The Privacy page describes the configured automatic detection of contact details. Static checks found one H1 on each of the five pages and one GTM script per page. `git diff --check` passed.

Visitor browser execution, consent behavior imposed by the Google account, Analytics reporting, page performance, and rendered mobile and desktop appearance were not tested. Headless Chrome could not produce a screenshot in this environment.

## Phone navigation release: `5106c6a`

Zac reviewed and approved the one-row phone header with the menu button at the right and the consultation link inside the expanded menu. Azure workflow run `50579619830` completed successfully. The live Home, Contact, Services, About and Privacy pages each return 200 with one mobile consultation link, the existing menu toggle, and CSS version 7. The CSS asset returns 200. Static checks found one H1 on each page, the correct `/contact/` destination, and the menu button connected to `main-navigation`. `git diff --check` passed.

Visual rendering at 320, 375, 768 and 1440px, keyboard interaction in a browser, and actual overflow measurements were not retested. Headless browser screenshot generation was unavailable in this environment.

## SEO checklist audit: December 20, 2026

Checklist: `docs/07 - SEO Checklist.md`. This audit covers every HTML route in `src/`, including the non-indexable utility redirect.

| Page or route | Status | Evidence and fixes |
|---|---|---|
| `/` | Pass | Unique title, description, canonical, one H1, Open Graph title/description/type/URL, valid `ProfessionalService` JSON-LD, crawlable navigation and descriptive image text. |
| `/services/` | Pass | Unique title, description and canonical, one H1, page-specific Open Graph metadata, crawlable service and consultation links. |
| `/about/` | Pass | Unique title, description and canonical, one H1, page-specific Open Graph metadata, informative image alt text and crawlable links. |
| `/contact/` | Pass | Unique title, description and canonical, one H1, page-specific Open Graph metadata, server-delivered form content and crawlable navigation. |
| `/privacy/` | Pass | Unique title, description and canonical, one H1, page-specific Open Graph metadata and crawlable navigation. |
| `/problems-i-solve/` | Pass as utility redirect | Added `noindex,follow` and an HTML refresh fallback to `/services/#problems`; removed the duplicate canonical; kept it out of `sitemap.xml`. |
| `robots.txt` and `sitemap.xml` | Pass locally | `robots.txt` names the canonical sitemap. `sitemap.xml` parses as valid XML and contains only the five indexable canonical pages. |
| Internal links and JSON-LD | Pass locally | Local route targets resolve to existing public files. Homepage JSON-LD parses as valid `ProfessionalService` data. |
| Deployed HTTP checks | Not Tested | Run after the SEO changes are deployed. Confirm each canonical URL, robots, sitemap, Open Graph tags and the utility redirect on `https://zacemmel.com/`. |

Open Graph images remain not added because the project does not currently have a real approved social image. Search indexing, rankings, rich-result eligibility and AI discovery remain Not Tested and are not guaranteed by this checklist.

## ARD fallback correction: December 20, 2026

The Lighthouse ARD audit received homepage HTML from `/.well-known/ard.json` because the Azure Static Web Apps navigation fallback rewrote the missing JSON path to `/index.html`. This site does not publish an ARD resource. The feature branch excludes `/.well-known/*` from that fallback so the absent manifest can return 404 instead of HTML.

| Check | Status | Evidence / remaining check |
|---|---|---|
| Static Web Apps config | Pass | `src/staticwebapp.config.json` parses as JSON and excludes `/.well-known/*`. No `src/.well-known/ard.json` exists. |
| Site validator | Pass | Node 20 ran `scripts/validate-site.mjs`; all deterministic checks passed, including the new fallback exclusion check. |
| API JavaScript syntax | Pass | `node --check` passed for both API JavaScript files. |
| Diff formatting | Pass | `git diff --check` passed. |
| Visual layout | Not Applicable | The change only affects request routing and has no HTML, CSS or interaction changes. |
| Pull request checks | Pass | GitHub Actions run `50664065366` completed the site validator and Azure preview deployment successfully on the final PR commit. |
| Pull request preview response | Pass | `GET https://orange-glacier-0d38a4810-1.centralus.4.azurestaticapps.net/.well-known/ard.json` returned `404 Not Found` with Azure's 404 page, not homepage HTML. |
| Production deployment | Pass | PR #1 merged as `c5e04cc`. GitHub Actions run `50664347179` passed the site validator and Azure deployment. The live homepage returned 200 and `https://zacemmel.com/.well-known/ard.json` returned `404 Not Found`. |
