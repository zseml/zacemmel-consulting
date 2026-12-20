# Zac Emmel Consulting — Website Requirements

**Version:** 1.2 (working draft)
**Date:** December 19, 2026

## 1. Purpose and authority

Define site-wide requirements for zacemmel.com (canonical URL: https://zacemmel.com/). Follow `01 - Business Foundations.md`, `02 - Brand and Design System.md` version 1.3 or later, and `03 - Customer Needs and Services.md`. Page specifications define page-specific copy and layout. Do not silently change approved business or brand decisions. Record conflicts and assumptions. Test results belong in `QA.md`.

## 2. Objectives

Help local service-based business owners recognize relevant problems, understand the four services, establish trust in Zac, and initiate a conversation. Prioritize qualified inquiries over traffic or visual novelty. Present a concise, professional, authentic personal consulting brand.

## 3. Sitemap and navigation

| Page | Proposed path | Purpose | Release |
|---|---|---|---|
| Home | `/` | Value proposition, pain points, services, trust and CTA | Initial |
| Services | `/services/` | Introduction, assessment process, six service topics including website care, eight expandable owner questions with monthly website fees first and contact CTA | Initial supporting page |
| About | `/about/` | Why Zac works with small businesses, relevant experience and what clients can expect | Local draft |
| Contact | `/contact/` | Initiate a conversation | Initial supporting page |
| Work | `/work/` | Approved client case studies | Later, when evidence and permissions exist |
| Privacy | `/privacy/` | Accurate notice for actual data collection and processing | Before applicable collection/tracking |

Header: monogram and wordmark link home; Home, Services, About, primary "Request Free Consultation" CTA. On phones, place the menu button at the right edge and put the consultation link inside the expanded navigation instead of showing a separate header button. Footer: brand, relevant navigation, verified contact details and applicable privacy notice. Do not publish links to nonexistent pages or placeholder content. During homepage-only preview, use real in-page anchors for available content and omit unavailable links; restore full navigation when destinations are implemented. Use /services/#approach for the homepage approach link. Keep /problems-i-solve/ as a compatibility link to /services/#problems and preserve existing question fragments.

Footer contact details: Zac supplied `(425) 891-9951` for business contact. Display it as a tap-to-call link (`tel:+14258919951`) alongside `zac@zacemmel.com`. Use three clear groups: brand and brief business description, Get in touch, and Explore navigation. Keep the footer bright, with readable text and a separated copyright row. The location describes where Zac is based without restricting the audience to the Eastside.

### About Zac page structure (draft)

The page answers “Why would I trust Zac with my business?” Use the personal story in [Business Foundations](<01 - Business Foundations.md#why-zac-works-with-small-businesses>) as the source for Zac’s motivation. Write in his voice.

1. **Meet Zac.** Pair a brief first-person introduction with his portrait. Open with his connection to people who run small businesses.
2. **Why I work with small businesses.** Give the story room here. Start with the pride his friends and family take in their work. Describe the uncertainty of choosing help online and the disappointment of paying too much for unnecessary services and getting poor work. Close with what Zac finds rewarding about helping owners focus on their customers and earn a living doing what they love.
3. **Experience I bring to your business.** Connect more than 20 years in technology and Fortune 500 digital marketing experience to everyday decisions. For example, explain how testing online checkouts helps Zac spot where customers get stuck. Keep the employer unnamed and omit unapproved metrics.
4. **What you can expect from me.** Show how those experiences influence Zac’s advice. Give a concrete example of recommending a small fix, explaining costs and keeping what works. Link to `/services/#approach` for the full process.
5. **Let’s talk about your business.** Invite owners to share what they’d like to improve, even if they don’t know which service to ask for. Link to `/contact/`.

Keep friends and family anonymous. Their experiences are background for Zac’s story, not client testimonials.

## 4. Architecture and deployment

Local layout refinement: use consistent container alignment on the contact page, a 32–40px/600 page title, 24–28px/600 form headings and 18px introductory text. Keep the contact introduction compact with 48px vertical padding, and place the form 48px below it. Footer defaults: 40px top padding, 32px column gaps, 15px group labels and contact text, 24px spacing before the copyright divider. Use compact 30px minimum-height footer link rows on desktop and 44px minimum-height rows on devices with coarse pointers for touch access. Preserve responsive stacking. These are local implementation refinements for review.

- Lightweight semantic HTML, centralized CSS design tokens, minimal JavaScript, no application framework unless justified and approved.
- GitHub source control and GitHub Actions deployment to Azure Static Web Apps; Cloudflare registrar/DNS. Use personal commercial accounts, not employer resources.
- Proposed repository layout: `docs/` for source specifications, `src/` for public HTML and assets, `AGENTS.md` for coding guidance. Existing repository configuration takes precedence until inspected. If moving site files into `src/`, update Azure workflow app location accordingly; use an explicit public deployment directory or equivalent exclusion/build strategy so internal documents, credentials and repository metadata are not served. Do not assume the existing root deployment is safe for internal files.
- Canonical host: `zacemmel.com`; configure `www` to redirect where supported and test HTTPS, redirects and canonical tags. Verify Azure domain validation and deployment rather than assuming they succeeded.
- Keep secrets out of source control and browser code. Do not create unnecessary cloud services or paid subscriptions without approval.
- Maintain GitHub copies of the canonical Markdown files and synchronize approved changes with project sources. Do not silently diverge the two copies.

## 5. Visual and content requirements

Use the approved v1.3 design system: light Apple-inspired Premium Simplicity, Inter/system sans, ZE monogram with wordmark, Classic Blue #0071E3, 8px buttons, 12px bordered cards, white and soft gray sections. Follow all typography, spacing and accessibility tokens in that document. Customer value first, with Zac's owner-approved portrait at a supporting scale in the hero. Do not add a public production-method caption or describe the portrait as unedited photography. Use original design, not copied Apple assets. No generic stock imagery presented as actual client work. Use plain language, factual claims and first-person voice. Final logo artwork and real photographs remain pending; an accessible text-based implementation of the approved lockup is acceptable for preview.

## 6. Contact and conversion

Primary action: "Request Free Consultation," linking to `/contact/` from the header and primary page CTAs. Offer a free, no-obligation, 50-minute consultation where owners can ask questions and receive practical advice that is useful whether or not they hire Zac. Coordinate scheduling personally after form submission; a request does not book a meeting. The implemented contact form fields are name, email, optional business name, optional website URL and optional description of needed help. It posts to the managed Azure Static Web Apps API, which validates and stores each inquiry in Azure Table Storage before attempting notification through Azure Communication Services Email. Keep required fields minimal. Credentials remain server-side in Azure application settings. Validate inputs server-side, provide a honeypot and best-effort rate limit, accessible error/success states and a real tested delivery path. No client-side secrets or simulated successful submissions.

For an initial preview, a clearly identified email link is acceptable only after the business address is confirmed operational. Otherwise keep preview nonpublic and mark contact not ready. Zac confirmed the first conversation is free. Explain that paid work begins after agreement on work and price. Keep phone and email in the footer rather than the contact introduction, and accept website addresses without a protocol. Do not promise a response time or scheduling availability without approval. Do not collect sensitive personal information unnecessarily.

## 7. Search and AI discoverability

Each page must have distinct search intent, natural relevant headings, unique title and description, canonical URL, crawlable internal links and meaningful alt text. Provide robots.txt and sitemap.xml containing real public canonical URLs only. Use semantic server-delivered HTML for core content, accurate business name, service area and service descriptions. Add appropriate JSON-LD (e.g., Organization or ProfessionalService where factual and applicable); never invent an address, ratings, reviews, credentials or business hours. Avoid duplicating conflicting entities. Validate structured data and indexability on deployment. Do not guarantee rankings, citations or AI recommendations; no special AI-only file is a release requirement.

## 8. Accessibility, responsiveness and performance

Target WCAG 2.2 AA, including keyboard access, visible focus, semantic landmarks, proper heading hierarchy, labeled forms, contrast, reduced motion, descriptive links, and reflow without horizontal overflow at 320px. Test mobile, tablet and desktop, including 320, 375, 768 and 1440px widths as initial defaults. Aim for 44px interactive targets. Optimize images with appropriate dimensions and formats, avoid layout shifts, defer noncritical scripts, and use efficient font loading. Proposed performance targets: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile when sufficient field data exists; lab tests are indicative, not field measurements. Record actual results and conditions.

## 9. Analytics and privacy

Measure meaningful actions: CTA clicks, contact starts and genuine successful submissions (or email-link clicks, not assumed leads). Zac approved Google Tag Manager container `GTM-K9X78834` for the site. Its published container includes Google Analytics destination `G-B3BPLD4FGW` and automatic detection of user-provided contact details, which Zac intentionally approved. Zac chose to load this container directly without an in-site consent prompt. Explain the actual collection in the privacy notice. Do not put form message text or extra personal data in custom analytics events. Verify actual tags and events after release, and review the container when its configuration changes.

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

Payment terms, detailed project scope, further consultation boundaries and response-time commitments remain open. Public starting prices approved for the Services page are website improvements from $350, a new website from $2,000, and custom projects and consulting at $150 per hour. Specific scope and price must be agreed before paid work begins; hosting, domains, advertising spend and other third-party services are separate. Analytics provider, privacy text if applicable, final logo assets, a genuine portrait if desired and client permissions remain open. The owner-approved AI-assisted portrait and `zac@zacemmel.com` email route are current implementation choices. Do not fabricate or silently select paid services. See `QA.md` for testing and deployment results.
