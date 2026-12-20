# Zac Emmel Consulting | Brand and Design System

**Version:** 1.4

**Established:** December 19, 2026  
**Revised:** December 20, 2026

**Status:** Visual decisions from v1.3 retained. Messaging revised for owner review.

## 1. Purpose and authority

This document defines the visual identity, voice and implementation standards for Zac Emmel Consulting (zacemmel.com). It is subordinate to `01 - Business Foundations.md`. Use it as the canonical design reference for website development, marketing materials and AI-assisted implementation. Do not apply this brand automatically to client websites.

## 2. Brand identity and design philosophy

**Premium Simplicity.** Take inspiration from Apple's bright, minimalist aesthetic without copying its proprietary identity, assets or page designs. Communicate clarity, craftsmanship, confidence and genuine care. Every visual element should serve a purpose.

The brand is professional, approachable, understated, personal, timeless and precise. Avoid flashy agency aesthetics, technical clutter, dramatic black sections, excessive gradients and gratuitous decoration.

## 3. Logo and wordmark | Monogram and Wordmark (confirmed)

The approved primary logo is Option D: a minimal, understated **ZE monogram** positioned to the left of the **Zac Emmel** wordmark, with **CONSULTING** in smaller, widely tracked uppercase text beneath the name.

- **Monogram:** clean, geometric, legible and restrained. Use a charcoal (#1D1D1F) rounded-square tile with white ZE lettering as the initial implementation direction, consistent with the selected Option D concept. Avoid ornate letterforms, gradients, shadows and unnecessary decoration.
- **Wordmark:** Inter semibold for the name; smaller uppercase Inter medium for CONSULTING. Use charcoal for the name and slate gray for the descriptor on white or soft gray. Align the descriptor beneath the name.
- **Primary lockup:** use the monogram and wordmark together in the website header, footer and other prominent brand placements.
- **Secondary lockup:** a standalone stacked or horizontal wordmark may be used where the full lockup is unsuitable.
- **Icon mark:** use the standalone ZE monogram for the favicon, social profile image and touch icon. Preserve legibility at small sizes; simplify rather than add detail.
- Keep clear space around the logo; do not stretch, distort or add decorative effects. Reserve blue primarily for interactive elements, not the logo.

Implementation starting point: 48px monogram tile with 8px corner radius, 12px gap between tile and wordmark, name 24px/600 with -0.03em tracking, descriptor 10px/500 with 0.22em tracking. Scale proportionally for placement and smaller screens. Keep the accessible name “Zac Emmel Consulting”; avoid duplicate announcements when the monogram accompanies readable brand text.

The monogram and wordmark direction is approved. Exact letter geometry, dimensions and final SVG artwork are implementation defaults or pending design work, not separately approved final artwork.

## 4. Color system

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | #FFFFFF | Primary background and cards |
| `--color-surface` | #F5F5F7 | Secondary sections |
| `--color-text` | #1D1D1F | Headlines and primary text |
| `--color-muted` | #6E6E73 | Supporting text |
| `--color-accent` | #0071E3 | Links, primary actions and interactive emphasis |
| `--color-border` | #D2D2D7 | Subtle decorative borders |
| `--color-accent-hover` | #005BB8 | Proposed hover/active accent |

Use white and light gray for the overwhelming majority of the page. Reserve blue for interactive elements and intentional emphasis. Do not rely on color alone to communicate status. Validate contrast in context; use stronger borders for controls where required, and darker blue if needed for accessible text on tinted surfaces. No dramatic black backgrounds.

## 5. Typography

Primary font: Inter. Fallback stack: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Prefer self-hosted licensed WOFF2 files, with `font-display: swap`; avoid unnecessary font weights.

| Role | Desktop | Mobile | Weight | Line height |
|---|---:|---:|---:|---:|
| Hero H1 | 64px | 40px | 600 | 1.08–1.15 |
| Section H2 | 40px | 30px | 600 | 1.15–1.25 |
| H3 | 24px | 22px | 600 | 1.3 |
| Body | 18px | 17px | 400 | 1.6–1.65 |
| Navigation | 14px | 16px | 500 | 1.5 |
| Supporting text | 14px | 14px | 400 | 1.5 |

Use fluid scaling between mobile and desktop. Headlines may use restrained negative tracking (-0.035em to -0.045em). Body text uses normal tracking. Keep prose at approximately 60–75 characters per line where practical. Preserve semantic heading hierarchy independently of visual size.

## 6. Layout and spacing

Implementation defaults: 4px base unit; spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120px. Maximum content width 1200px; prose width approximately 720px. Horizontal gutters 24px mobile, 32px tablet, 48px desktop. Typical section padding 64px mobile and 96px desktop. Use consistent alignment and generous whitespace rather than decorative separators.

Start with mobile-first layouts; use flexible grids that collapse naturally, with approximate breakpoints at 640px and 1024px. Ensure no horizontal overflow at 320px viewport width. Keep navigation simple and content hierarchy obvious.

## 7. Components | Modern Professional (confirmed)

- **Primary buttons:** Classic blue fill, white text, 8px radius, medium/semibold Inter. Target minimum height 44px, horizontal padding 20–24px. Clear hover, active, disabled and keyboard-focus states.
- **Secondary buttons:** white or transparent background, blue text and blue outline, 8px radius. Do not compete visually with the primary action.
- **Links:** recognizable blue; underline inline prose links, and provide clear hover and focus states.
- **Cards:** white background, subtle 1px border, 12px radius, 24–32px padding, consistent internal spacing. Minimal or no shadow. Avoid unnecessary card containers.
- **Navigation:** restrained monogram-and-wordmark lockup and straightforward links; accessible mobile menu with keyboard support and visible focus.
- **Forms:** visible persistent labels, readable text, helpful validation, clear success/error feedback, accessible focus, minimal required fields. Use 8px control radius as a starting point.
- **Icons:** consistent simple outline style; decorative icons hidden from assistive technology; meaningful icons have accessible labels. Avoid icons merely for decoration.

## 8. Photography and imagery

Customer value leads the homepage; Zac's owner-approved portrait supports the hero copy at a restrained size, beside it on desktop and below the primary action on mobile. The portrait is AI-assisted, but Zac does not want a public production-method caption. Do not describe it as an unedited photograph. Use authentic, bright, naturally lit, professionally composed photography when available. Prefer real local businesses, actual work and genuine people over generic stock imagery. Obtain permission for client images and case studies. Do not imply stock or generated imagery depicts actual clients. Do not invent project results.

Use responsive images, appropriate dimensions, descriptive alt text for informative images and empty alt text for decorative images. Optimize assets for performance; avoid unnecessary imagery.

## 9. Motion and interaction

Use subtle, purposeful transitions (approximately 150–250ms as a starting point). Respect `prefers-reduced-motion`. Avoid scroll hijacking, autoplaying decorative video, large parallax effects and animations that delay access to content.

## 10. Voice and messaging

Use the positioning in Business Foundations as the single source of business value. The persona in 06 guides the language. Copy in 05 and on the site is an application of these principles, open to revision.

- Write as Zac speaking directly to one owner. Respect their knowledge of the business. Recognize the pressure of a full day without assuming they are struggling.
- Start with a situation they can picture. An owner can bring a half-finished idea or an awkward task without knowing the name of a service.
- Show initiative and creativity through a question, an observation or a possible solution. Explain what Zac can investigate, what he can do himself and how the owner decides.
- Connect experience to a practical benefit. Use familiar actions such as booking, calling or requesting a quote. Explain technical terms only where they help the decision.
- Be clear about what the work costs and what the owner keeps. Lead with quality and usefulness. Avoid price comparisons, inflated claims, invented endorsements and promises about rankings or AI visibility.
- Keep examples hypothetical unless evidence and permission support a client story. Use short paragraphs and give each section a distinct job.

## 11. Accessibility and implementation quality

Target WCAG 2.2 AA. Check text contrast (at least 4.5:1 for normal text and 3:1 for qualifying large text), relevant non-text contrast, keyboard operation, visible focus, semantic landmarks, logical heading order, meaningful labels and zoom/reflow. Aim for 44px interactive targets. Use progressive enhancement and lightweight semantic HTML, CSS and JavaScript; avoid unnecessary frameworks and dependencies. Keep shared design tokens centralized in CSS.

## 12. Design evaluation checklist

Evaluate each page before release and record Pass, Fail or Not Tested. Do not claim checks passed without performing them.

- Does the page reflect Premium Simplicity and the approved palette, typography and monogram-and-wordmark logo?
- Does the hierarchy clearly communicate customer value and a primary next step?
- Are spacing, alignment, components and interactions consistent?
- Is content authentic, accurate and aligned with Business Foundations?
- Is Zac's portrait positioned at a supporting scale according to the approved direction?
- Is the experience usable at mobile, tablet and desktop widths without overflow?
- Are contrast, semantics, keyboard navigation, focus and forms accessible?
- Are images appropriate, optimized and permitted for use?
- Are performance and interaction quality appropriate, with no needless dependencies?
- Are links, forms and navigation functional in the deployed environment?

## 13. Decision record

Confirmed by Zac: Apple-inspired bright aesthetic; white and soft gray backgrounds; no dramatic black sections; Inter/system sans-serif; customer value first; owner-approved portrait at a supporting scale in the hero beside copy on desktop and below the CTA on mobile, without a public production-method caption; minimal, understated monogram and wordmark (D), superseding stacked wordmark (A); Classic Blue accent (A); Modern Professional components (B), including 8px buttons and 12px cards with subtle borders.

Implementation defaults introduced to make the system actionable: detailed monogram and wordmark dimensions, typography weights and line heights, border and hover colors, spacing tokens, widths, breakpoints, form styling, motion timings and accessibility/testing requirements. These are not separately approved visual decisions and may be refined based on implementation and testing. Final logo artwork and genuine photography remain open. Testing results belong in the repository's QA record, not in this design specification.

### Revision history

- **1.0:** Initial approved visual direction and implementation defaults.
- **1.1:** Replaced the primary stacked wordmark with the minimal, understated ZE monogram and wordmark (Option D); updated supporting logo usage, navigation and evaluation references. All other design decisions remain unchanged.
- **1.2:** Moved Zac's owner-approved AI-assisted portrait into the homepage hero after Zac requested a stronger personal introduction. Customer value and the primary action remain first in the reading order.
- **1.3:** Reduced the hero portrait's visual size and removed the public AI-assisted caption at Zac's request. Internal provenance remains documented.
- **1.4** Clarified personal voice, practical examples and the distinction between positioning and draft copy. Visual identity unchanged.
