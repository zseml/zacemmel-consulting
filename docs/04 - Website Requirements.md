# Zac Emmel Consulting — Website Requirements

**Version:** 1.0 (working draft)  
**Date:** December 19, 2026

## 1. Purpose and authority

Define site-wide requirements for zacemmel.com (canonical URL: https://zacemmel.com/). Follow `01 - Business Foundations.md`, `02 - Brand and Design System.md` version 1.3 or later, and `03 - Customer Needs and Services.md`. Page specifications define page-specific copy and layout. Do not silently change approved business or brand decisions. Record conflicts and assumptions. Test results belong in `QA.md`.

## 2. Objectives

Help local service-based business owners recognize relevant problems, understand the four services, establish trust in Zac, and initiate a conversation. Prioritize qualified inquiries over traffic or visual novelty. Present a concise, professional, authentic personal consulting brand.

## 3. Sitemap and navigation

| Page | Proposed path | Purpose | Release |
|---|---|---|---|
| Home | `/` | Value proposition, pain points, services, trust and CTA | Initial |
| Services | `/services/` | Scope and benefits of four services | Initial supporting page |
| Approach | `/approach/` | Discovery-first process and transparent engagement | Initial supporting page |
| About | `/about/` | Zac's background, motivation and pillars | Initial supporting page |
| Contact | `/contact/` | Initiate a conversation | Initial supporting page |
| Work | `/work/` | Approved client case studies | Later, when evidence and permissions exist |
| Privacy | `/privacy/` | Accurate notice for actual data collection and processing | Before applicable collection/tracking |

Header: monogram and wordmark link home; Services, Approach, About, primary “Let's talk” CTA. Footer: brand, relevant navigation, verified contact details and applicable privacy notice. Do not publish links to nonexistent pages or placeholder content. During homepage-only preview, use real in-page anchors for available content and omit unavailable links; restore full navigation when destinations are implemented. Four service links may target anchors on Services once available.

## 4. Architecture and deployment

- Lightweight semantic HTML, centralized CSS design tokens, minimal JavaScript, no application framework unless justified and approved.
- GitHub source control and GitHub Actions deployment to Azure Static Web Apps; Cloudflare registrar/DNS. Use personal commercial accounts, not employer resources.
- Proposed repository layout: `docs/` for source specifications, `src/` for public HTML and assets, `AGENTS.md` for coding guidance. Existing repository configuration takes precedence until inspected. If moving site files into `src/`, update Azure workflow app location accordingly; use an explicit public deployment directory or equivalent exclusion/build strategy so internal documents, credentials and repository metadata are not served. Do not assume the existing root deployment is safe for internal files.
- Canonical host: `zacemmel.com`; configure `www` to redirect where supported and test HTTPS, redirects and canonical tags. Verify Azure domain validation and deployment rather than assuming they succeeded.
- Keep secrets out of source control and browser code. Do not create unnecessary cloud services or paid subscriptions without approval.
- Maintain GitHub copies of the canonical Markdown files and synchronize approved changes with project sources. Do not silently diverge the two copies.

## 5. Visual and content requirements

Use the approved v1.3 design system: light Apple-inspired Premium Simplicity, Inter/system sans, ZE monogram with wordmark, Classic Blue #0071E3, 8px buttons, 12px bordered cards, white and soft gray sections. Follow all typography, spacing and accessibility tokens in that document. Customer value first, with Zac's owner-approved portrait at a supporting scale in the hero. Do not add a public production-method caption or describe the portrait as unedited photography. Use original design, not copied Apple assets. No generic stock imagery presented as actual client work. Use plain language, factual claims and first-person voice. Final logo artwork and real photographs remain pending; an accessible text-based implementation of the approved lockup is acceptable for preview.

## 6. Contact and conversion

Primary action: “Let's talk” / “Let's talk about your business,” directing to a genuine introductory inquiry, not an unconfirmed booking workflow. The implemented contact form fields are name, email, optional business name, optional website URL and optional description of needed help. It posts to the managed Azure Static Web Apps API, which validates and stores each inquiry in Azure Table Storage before attempting notification through Azure Communication Services Email. Keep required fields minimal. Credentials remain server-side in Azure application settings. Validate inputs server-side, provide a honeypot and best-effort rate limit, accessible error/success states and a real tested delivery path. No client-side secrets or simulated successful submissions.

For an initial preview, a clearly identified email link is acceptable only after the business address is confirmed operational. Otherwise keep preview nonpublic and mark contact not ready. Do not claim a free consultation, response time or scheduling availability without approval. Do not collect sensitive personal information unnecessarily.

## 7. Search and AI discoverability

Each page must have distinct search intent, natural relevant headings, unique title and description, canonical URL, crawlable internal links and meaningful alt text. Provide robots.txt and sitemap.xml containing real public canonical URLs only. Use semantic server-delivered HTML for core content, accurate business name, service area and service descriptions. Add appropriate JSON-LD (e.g., Organization or ProfessionalService where factual and applicable); never invent an address, ratings, reviews, credentials or business hours. Avoid duplicating conflicting entities. Validate structured data and indexability on deployment. Do not guarantee rankings, citations or AI recommendations; no special AI-only file is a release requirement.

## 8. Accessibility, responsiveness and performance

Target WCAG 2.2 AA, including keyboard access, visible focus, semantic landmarks, proper heading hierarchy, labeled forms, contrast, reduced motion, descriptive links, and reflow without horizontal overflow at 320px. Test mobile, tablet and desktop, including 320, 375, 768 and 1440px widths as initial defaults. Aim for 44px interactive targets. Optimize images with appropriate dimensions and formats, avoid layout shifts, defer noncritical scripts, and use efficient font loading. Proposed performance targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile when sufficient field data exists; lab tests are indicative, not field measurements. Record actual results and conditions.

## 9. Analytics and privacy

Measure meaningful actions: CTA clicks, contact starts and genuine successful submissions (or email-link clicks, not assumed leads). Configure only an approved analytics provider, verify events and avoid sending form contents or personal data in analytics. Document privacy and consent requirements for the actual tools and audience before enabling tracking. Analytics is optional for preview and not a reason to install unnecessary tracking.

## 10. Release evaluation

Record Pass / Fail / Not Tested with evidence for each page. Do not claim a check passed without running it.

| Check | Pass condition |
|---|---|
| Content | Accurate, approved or explicitly reviewed copy; aligned with pillars; no unsupported claims |
| Design | Matches v1.3 tokens, logo direction, white aesthetic and responsive layout |
| Conversion | Primary action clear; all links and contact route actually work |
| Accessibility | Automated and manual keyboard/contrast/semantic checks completed; findings resolved or explicitly documented |
| SEO | Unique metadata, semantic content, crawlable links, valid applicable schema, canonical and sitemap correct |
| Performance | Optimized assets, no avoidable layout shifts or unnecessary dependencies; test results recorded |
| Security/privacy | No exposed secrets or internal files; applicable notices and data handling in place |
| Deployment | HTTPS, canonical host, navigation and contact tested on deployed site |

Preview may proceed with clearly marked open items. Public launch requires real contact functionality, reviewed copy, verified links and deployment, and resolution of critical accessibility, security and privacy defects.

## 11. Open decisions

Analytics provider, privacy text if applicable, final logo assets, a genuine portrait if desired, client permissions and commercial terms remain open. The owner-approved AI-assisted portrait and `zac@zacemmel.com` email route are current implementation choices. Do not fabricate or silently select paid services. See `QA.md` for testing and deployment results.
