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

## Small business positioning review, December 20, 2026

Tested site revision `0ef7a1e` on `feature/owner-first-positioning` against `4b0cc82`. Local preview at `http://127.0.0.1:8773` serving only `src/`. Reviewed against documents 02, 04, 05 and 07. Results below apply to this draft.

| Local check | Result | Evidence |
|---|---|---|
| Diff, validator and syntax | Pass | `git diff --check`, `node scripts/validate-site.mjs` (six routes) and the workflow command `find api -type f -name '*.js' -print0 \| xargs -0 -r -n1 node --check` passed under Git Bash and Node 20.20.2. Both API files and both browser scripts passed syntax checks. |
| Layout and design | Pass | Inspected headless Edge screenshots of all five pages at 320, 375, 768 and 1440px, 900px high, scale 1. No horizontal overflow in 20 combinations or with all Services details open. White and gray sections, ZE lockup, blue actions, 8px buttons and 12px cards. Balanced hero headline and changed tablet form fields to one column. Images decoded at all widths. |
| Keyboard, contrast and interaction | Pass | Tab reached skip link, logo, menu toggle where visible and navigation with a visible outline. Enter opened the menu and each of 11 disclosures. Checked focus on form fields, summary controls and links. Computed visible text contrast at least 4.70:1 on page backgrounds. Stronger field borders and focus outlines. Reduced motion enabled. |
| Home `/` | Pass | Four sections, unchanged H1, personal introduction and four benefits, explicit monthly fee concern, hypothetical class example and free consultation close. Portrait 220px below CTA on phones, 280px below at tablet and beside text at desktop. Hero CTA opens Contact. Approach link reaches Services. |
| Services `/services/` | Pass | Price order and amounts verified ($350 and $2,000 starting prices, $150/hour). Scope, outside expenses, ownership and optional support visible. Three pricing details and eight owner questions expand without overflow. Monthly costs first. |
| About `/about/` | Pass | Motivation, Fortune 500 experience, checkout experiments, store speed and automation tied to owner decisions. Repeat help optional. No case study or unsupported outcome published. |
| Contact `/contact/` | Pass locally | Labels and two required fields intact. Static server failure retained input, focused the error and kept the confirmation closed at all widths. Existing local demo mode separately exercised busy state, focused confirmation and keyboard dismissal. No real inquiry sent. |
| Privacy `/privacy/` | Pass | Tracking and inquiry disclosures intact. Confirmed common header, footer, readable text and keyboard navigation. |
| Search, links and public boundary | Pass | Unique metadata, Open Graph, canonical URLs, one H1 per indexable page, semantic HTML, image alternatives, links and single factual ProfessionalService JSON-LD reviewed. Parsed sitemap XML, five canonical URLs and robots rules. `/problems-i-solve/` remains noindex and outside sitemap. Tested legacy AI and redesign links via that route. No private files or credentials found in public root. |
| Local performance | Pass | Unthrottled loopback with analytics blocked. Early lab LCP samples 28 to 132 ms, observed CLS 0 during initial render. No new dependencies, scripts or image assets. Existing About PNG remains 2.25 MB, a potential slow-network cost. |
| Routing or deployment configuration change | Not Applicable | No changes to routing, workflow, API or infrastructure. |

### Owner perspective

Editorial walkthrough using 06, without customer testing. The headline still leads with websites. The first paragraph adds customer growth and everyday technology help. The owner can bring an unfinished project, see how Zac looks for opportunities and understand who will do the work. A weekday class and an ad leading to the wrong page illustrate initiative without claiming results. Pricing and examples take more scrolling on phones, so the fee terms stay visible above the cards and the consultation requires no service selection. Business Foundations owns the positioning, 03 owns commercial terms and 05 describes the four-section draft.

### Release scope

Production deployment, live HTTPS and www checks for this revision, analytics events, field performance and end-to-end inquiry delivery are **Not Tested**. The December 19 record documents prior mailbox confirmation and delivery. Retain the mailbox and owner review gates. Verify the pull request preview and required checks before merge. No production release is authorized by this review.

### Azure preview, PR #3

**Pass** on [the preview](https://orange-glacier-0d38a4810-3.centralus.4.azurestaticapps.net/) for site revision `0ef7a1e` and PR head `3592b00`. [GitHub Actions run 50675278039](https://github.com/zseml/zacemmel-consulting/actions/runs/50675278039) passed validation and deployment. The close job only applies when the PR closes.

- All six HTML routes, the stylesheet, both scripts, robots.txt and the sitemap returned HTTPS 200 and matched the local files after line ending normalization.
- Edge passed at 320, 375, 768 and 1440px on each public page. Checked portrait placement, image decoding, contrast, visible keyboard focus, menu access, all 11 Services disclosures, consultation navigation, contact field access, approach link and legacy question links. No overflow. Initial lab LCP samples were 52 to 660 ms with no observed layout shift and analytics blocked.
- An empty POST to the preview contact endpoint returned 422 with name and email errors. No valid request or notification was sent.
- The follow-up changes only this QA record. Rechecked the diff, validator and JavaScript syntax. New visual and routing tests for this record alone are Not Applicable because the reviewed site and configuration are unchanged.

## Flexible initial consultation, December 20, 2026

Zac reviewed the homepage draft, clarified the flexible duration and approved the revised offer and deployment. The December 19 QA record confirms the business mailbox and a delivered notification. Contact routing, required fields, prices and analytics configuration are unchanged.

| Local check for PR #3 | Result | Evidence |
|---|---|---|
| Diff, static site and syntax | Pass | `git diff --check`, `node scripts/validate-site.mjs` (all six routes), workflow Git Bash command `find api -type f -name '*.js' -print0 \| xargs -0 -r -n1 node --check` on both API files and syntax checks on both browser scripts. Node 20.20.2. |
| Content and SEO | Pass | Home, About and Services invite a conversation without a time commitment. Only the Contact introduction offers a 15-minute phone call or up to 50 minutes. Search and social descriptions omit duration. Checked against 03, 04 and 05. Sitemap XML, metadata, structured data, links and public boundaries passed. |
| Browser and accessibility | Pass | Local Edge at 320, 375, 768 and 1440px across all five pages. Inspected the revised copy, CTA positions and wrapping. No horizontal overflow, minimum measured text contrast 4.70:1. Keyboard navigation, visible focus, approach link, consultation CTA and 11 expanded details passed. Initial lab LCP samples 28 to 100 ms, observed CLS 0 with analytics blocked. |
| Contact | Pass locally | Kept five fields and two required inputs. Checked keyboard focus and error recovery on a static server. Tested busy state, confirmation and dismissal with the local demo only. Live delivery was not retested. |
| Routing or configuration change | Not Applicable | Content changes only. No deployment configuration or route changes. |

### Flexible consultation preview

**Pass** for `04267b6` in [PR #3](https://github.com/zseml/zacemmel-consulting/pull/3). [Run 50677613623](https://github.com/zseml/zacemmel-consulting/actions/runs/50677613623) passed. All six routes, two scripts, CSS, sitemap and robots returned HTTPS 200 and matched the reviewed files. At 320, 375, 768 and 1440px, Edge passed navigation, focus, contrast, contact access, expanded Services content and layout checks. An empty POST returned 422 with both required field errors. Only Contact mentions the flexible timing. The follow-up updates QA evidence only. Visual and routing changes for this record are Not Applicable. The local validator, diff and syntax checks were repeated.

### Production verification, December 20, 2026

Zac explicitly approved publication after the revised preview. PR #3 at `3df67a2` passed [final preview checks](https://github.com/zseml/zacemmel-consulting/actions/runs/50677939117) and merged as `e967884`. [Production run 50678210950](https://github.com/zseml/zacemmel-consulting/actions/runs/50678210950) passed validation and Azure deployment.

| Check | Result | Evidence |
|---|---|---|
| Production files | Pass | At `https://zacemmel.com`, all six HTML routes, styles.css, site.js, contact.js, sitemap.xml and robots.txt returned 200 and matched the approved files after normalizing line endings. Favicon returned 200. The absent ARD resource returned 404. |
| Owner experience | Pass | Live Edge checks at 320, 375, 768 and 1440px on all five public pages. No horizontal overflow, images loaded, minimum measured text contrast 4.70:1. Keyboard navigation, visible focus, consultation link, Contact fields, all 11 disclosures and legacy question links passed. Only Contact mentions the 15-minute call or up to 50 minutes. |
| Contact validation | Pass | An empty POST to `/api/contact` returned 422 with name and email errors. No inquiry was created. |
| HTTPS | Pass | HTTP redirected to the HTTPS apex in one hop. |
| www redirect | Fail (existing) | `https://www.zacemmel.com/` still returns 200 directly. No DNS or host configuration changed in this release. |
| Delivery and analytics | Not Tested | No live message sent. Analytics blocked for browser checks. GitHub reported an existing checkout action runtime deprecation warning. |

For the QA-only follow-up, diff, site validation and API syntax checks passed. Visual, interaction and routing changes are Not Applicable because only this record changed.
