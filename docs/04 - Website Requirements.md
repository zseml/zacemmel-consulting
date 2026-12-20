# Zac Emmel Consulting | Website Requirements

**Version:** 1.4 (working draft)

**Revised:** December 20, 2026

## 1. Purpose and authority

Define site-wide requirements for zacemmel.com (canonical URL: https://zacemmel.com/). Follow `01 - Business Foundations.md`, `02 - Brand and Design System.md` version 1.4 or later, and `03 - Customer Needs and Services.md`. Page specifications define page-specific copy and layout. Do not silently change approved business or brand decisions. Record conflicts and assumptions. Test results belong in `QA.md`.

## 2. Objectives

Make it easy for a busy owner to recognize a situation, see how Zac could help and request a consultation. Use the positioning and four benefits in Business Foundations. Show how Zac can discover an opportunity, recommend a practical step, carry out the agreed work and evaluate it. Owners can bring an unfinished idea without choosing a service. Prioritize qualified inquiries and use the review questions in 06 and the search checks in 07.

## 3. Sitemap and navigation

| Page | Path | Job |
|---|---|---|
| Home | `/` | Introduce Zac, acknowledge owner pressures, explain benefits, demonstrate the approach and invite a conversation |
| Services | `/services/` | Explain how to start, what work can cost, examples and common questions |
| About | `/about/` | Explain motivation, experience, accountability and the value of returning when needs change |
| Contact | `/contact/` | Invite questions or ideas and request a free consultation |
| Privacy | `/privacy/` | Explain current data collection, tracking and processing |
| Work (future only) | `/work/` | Consider approved stories when evidence and permissions exist |

Use the ZE lockup, Home, Services, About and “Request Free Consultation” in the header. Keep the menu at the right edge on phones with the consultation action inside it. Make the toggle reachable before the links it reveals. Keep `/services/#approach` as the process destination and `/problems-i-solve/` as a compatibility link to `/services/#problems`. Preserve existing fragments. Exclude the utility route from indexing and the sitemap.

Footer contact details: Zac supplied `(425) 891-9951` for business contact. Display it as a tap-to-call link (`tel:+14258919951`) alongside `zac@zacemmel.com`. Use three clear groups: brand and brief business description, Get in touch, and Explore navigation. Keep the footer bright, with readable text and a separated copyright row. The location describes where Zac is based without restricting the audience to the Eastside.

### Services

Open with a goal or frustration and make the free starting point clear. Give the process in three steps at `#approach`. At `#pricing`, show the three approved categories from 03 section 7 with their prices, the consultation link and examples of possible work. Make agreement on scope, price and separate expenses visible before expanding anything. Explain ownership, licensing and optional support. Show how a custom project can move from an idea to an experiment or finished work.

Keep six brief examples, including website care, local marketing, online shopping and time-saving tools. Keep the eight expandable questions at `#problems`, leading with substantial unclear monthly management fees. End with the free consultation invitation. Do not turn the service areas, project examples or questions into additional pricing tiers.

### About Zac page structure (draft)

The page answers “Why would I trust Zac with my business?” Use the personal story in [Business Foundations](<01 - Business Foundations.md#why-zac-works-with-small-businesses>) as the source for Zac’s motivation. Write in his voice.

1. **Meet Zac.** Pair a brief first-person introduction with his portrait. Introduce Zac’s Sammamish base and the sort of business question he enjoys tackling.
2. **Why I work with small businesses.** Draw on Zac’s experience helping friends who own small businesses. Describe their investment of time and the disappointment of paying for services they didn’t understand. Close with what Zac finds rewarding about helping owners focus on their customers and earn a living doing what they love.
3. **What I bring to your business.** Connect more than 20 years in technology and Fortune 500 digital marketing experience to everyday decisions. For example, explain how testing online checkouts helps Zac spot where customers get stuck. Keep the employer unnamed and omit unapproved metrics.
4. **A partner who gets to know your business.** Use a hypothetical example to connect marketing, customer behavior and hands-on changes. Explain how later projects can build on earlier learning, with no required retainer. Link to `/services/#approach`.
5. **Let’s talk about your business.** Invite owners to share what they’d like to improve, even if they don’t know which service to ask for. Link to `/contact/`.

Keep friends and family anonymous. Their experiences are background for Zac’s story, not client testimonials.

### Future client stories

“Real businesses. Real improvements.” is a possible future heading. Keep this material out of public pages and navigation until Zac and the client approve publication and the supporting evidence is checked. Reed Elite Training is a candidate only. There is no approved story or result to publish.

1. Introduce the business and its objectives in the owner’s terms.
2. Describe the challenge or opportunity and the starting situation.
3. Explain what discovery revealed, including any assumptions that changed.
4. Show the solution, why it was chosen and what Zac implemented.
5. Report verified results with the source, time period, baseline where relevant and limits on attribution. Keep estimates distinct.
6. Include authentic, approved customer feedback where available. Omit quotations without permission.

## 4. Architecture and deployment

Local layout refinement: use consistent container alignment on the contact page, a 32–40px/600 page title, 24–28px/600 form headings and 18px introductory text. Keep the contact introduction compact with 48px vertical padding, and place the form 48px below it. Footer defaults: 40px top padding, 32px column gaps, 15px group labels and contact text, 24px spacing before the copyright divider. Use compact 30px minimum-height footer link rows on desktop and 44px minimum-height rows on devices with coarse pointers for touch access. Preserve responsive stacking. These are local implementation refinements for review.

- Lightweight semantic HTML, centralized CSS design tokens, minimal JavaScript, no application framework unless justified and approved.
- GitHub source control and GitHub Actions deployment to Azure Static Web Apps; Cloudflare registrar/DNS. Use personal commercial accounts, not employer resources.
- The existing workflow serves only `src/` and deploys the managed functions in `api/` separately. Keep project documents, credentials, repository metadata and testing tools outside the public root.
- Canonical host: `zacemmel.com`; configure `www` to redirect where supported and test HTTPS, redirects and canonical tags. Verify Azure domain validation and deployment rather than assuming they succeeded.
- Keep secrets out of source control and browser code. Do not create unnecessary cloud services or paid subscriptions without approval.
- Maintain GitHub copies of the canonical Markdown files and synchronize approved changes with project sources. Do not silently diverge the two copies.

## 5. Visual and content requirements

Retain the approved v1.3 visual decisions documented in 02 v1.4, including light Apple-inspired Premium Simplicity, Inter/system sans, ZE monogram with wordmark, Classic Blue #0071E3, 8px buttons, 12px bordered cards, white and soft gray sections. Follow all typography, spacing and accessibility tokens in that document. Customer value first, with Zac's owner-approved portrait at a supporting scale in the hero. Do not add a public production-method caption or describe the portrait as unedited photography. Use original design, not copied Apple assets. No generic stock imagery presented as actual client work. Use plain language, factual claims and first-person voice. Keep the accessible text-based lockup until a replacement is approved.

## 6. Contact and conversion

Use “Request Free Consultation” to link to `/contact/` from the header and primary page actions. Welcome quick questions and offer practical advice with no obligation to hire Zac. Reserve timing details for the Contact introduction, following 03 section 5. Offer a brief 15-minute phone call or up to 50 minutes for a deeper discussion. Keep durations out of the other pages and search descriptions. Zac follows up personally to agree on a time and length. The form requests a conversation without booking a slot or asking the owner to choose a duration.

The implemented contact form fields are name, email, optional business name, optional website URL and optional description of needed help. It posts to the managed Azure Static Web Apps API, which validates and stores each inquiry in Azure Table Storage before attempting notification through Azure Communication Services Email. Keep required fields minimal. Credentials remain server-side in Azure application settings. Validate inputs server-side, provide a honeypot and best-effort rate limit, accessible error/success states and a real tested delivery path. No client-side secrets or simulated successful submissions.

Keep phone and email in the footer. Accept website addresses without a protocol. Explain that work and pricing are agreed before paid work starts. Avoid promises about response times or availability and discourage submission of sensitive information.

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
| Design | Matches 02 tokens, logo direction, white aesthetic and responsive layout |
| Conversion | Primary action clear; all links and contact route actually work |
| Accessibility | Automated and manual keyboard/contrast/semantic checks completed; findings resolved or explicitly documented |
| SEO | Unique metadata, semantic content, crawlable links, valid applicable schema, canonical and sitemap correct |
| Performance | Optimized assets, no avoidable layout shifts or unnecessary dependencies; test results recorded |
| Security/privacy | No exposed secrets or internal files; applicable notices and data handling in place |
| Deployment | HTTPS, canonical host, navigation and contact tested on deployed site |

Follow the mandatory gate in `AGENTS.md`. Record all applicable local checks before opening or updating a review-ready pull request. Require passing GitHub checks and preview review, Zac’s review of the draft and confirmed business mailbox operation before merging to `main`. Verify the live result after deployment.

## 11. Open decisions

See 03 section 7 for approved pricing and remaining commercial decisions. Analytics is already configured as described in section 9. Keep the current portrait, lockup and contact routes unless Zac approves changes. Client publication permissions and any future replacement artwork remain open. Record testing and deployment results in `QA.md`.
