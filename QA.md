# Homepage release check — December 19, 2026

Local preview: http://127.0.0.1:8765/ (served from `src/`).

| Area | Status | Evidence / remaining check |
|---|---|---|
| Content and five-section structure | Pass | Five sections, four service categories, first pain point about substantial unclear monthly fees, portrait below hero. Copy follows `docs/05 - Homepage.md`; Zac approved the draft for launch. |
| Visual design | Pass for inspected widths | Edge device emulation rendered and full-page screenshots were inspected at 320, 375, 768 and 1440px. Measured document scroll widths were 305, 360, 753 and 1425px respectively, all below the viewport widths. Portrait loaded at its intrinsic 800px width when scrolled into view. |
| Navigation and contact | Pass | All in-page targets resolve. Every primary CTA uses the same `mailto:zac@zacemmel.com` destination. Zac confirmed the mailbox receives mail. |
| Accessibility | Pass for structure, contrast and sampled keyboard sequence; Not Tested for zoom | One H1, ordered sections, landmarks, skip link, visible focus CSS, reduced-motion rule, image alt and dimensions. Sampled body, muted, card, button and eyebrow text contrast ratios are all above 4.5:1. Five simulated Tabs reached skip link, brand, Services, Approach and About in order. Zoom/reflow beyond the four viewport tests remains untested. |
| SEO | Pass locally | Title, description, canonical, Open Graph, parseable ProfessionalService JSON-LD, robots.txt and valid sitemap.xml. Live indexing and canonical response remain untested. |
| Performance | Pass for asset budget; Not Tested for lab/field metrics | No JavaScript, framework, external font or tracking. Portrait WebP is 65,032 bytes with intrinsic dimensions. LCP, INP and CLS have not been measured. |
| Security and privacy | Pass locally | `src/` contains only public files. Local HTTP requests for AGENTS.md, START-HERE.md, docs and .git return 404. No forms, analytics or secrets in browser code. |
| Deployment | Not Tested | Azure's workflow arrived on `origin/main` after this checkout. Its existing deployment token secret is preserved; only its public app path was changed to `src/` with no build. Live domain behavior remains to be verified after push. |

Zac approved the draft and confirmed the mailbox on December 19, 2026. After push, observe the Azure workflow and verify the live and www URLs.
