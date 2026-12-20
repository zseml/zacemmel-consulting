# Zac Emmel Consulting — Codebase Instructions

## Source of truth
Read all six files in docs/ before implementing or revising the site. Business Foundations governs business commitments; Brand and Design System v1.3 governs the visual identity; Customer Needs and Services defines customer problems and service scope; Website Requirements defines site-wide requirements; Homepage defines page-specific requirements and proposed copy; Small Business Owner Messaging Persona defines the plain-language audience and messaging review standard. Respect approved decisions, distinguish drafts from approved commitments, and report conflicts. Keep documents synchronized when Zac approves changes.

## Engineering
Use semantic HTML, centralized CSS tokens, and minimal JavaScript. Inspect existing Git branches, remotes, worktree and Azure Static Web Apps workflow before changes. Preserve existing configuration unless a justified change is needed. Keep docs/, AGENTS.md, credentials and repository metadata outside the public deployment directory. Prefer a dedicated src/ directory for public assets and adapt the existing workflow to match. No new infrastructure, frameworks, dependencies or paid services without approval. Never expose secrets.

## Brand and content
Never use em dashes in newly written or revised content, including website copy, project documents and assistant responses. Use periods, commas, colons or parentheses as appropriate.

Follow the bright, original Premium Simplicity aesthetic: Inter/system sans, white and soft gray backgrounds, classic blue #0071E3, ZE monogram plus wordmark, 8px buttons and 12px bordered cards. Lead with customer value, introduce Zac briefly in the hero, and use the provided owner-approved portrait at a supporting scale beside the hero copy on desktop and below the CTA on mobile. Treat the portrait as AI-assisted internally, without a public production-method caption; do not claim it is an unedited photograph. Do not fabricate customer results, endorsements, pricing or guarantees. Make unclear substantial monthly website management fees a prominent pain point. Keep the homepage to the four specified sections, ending with the why-work-with-me CTA before the footer.

## Quality and release
Use documents 02, 04 and 05 as acceptance criteria. Verify responsive layout at 320/375/768/1440px, keyboard access, contrast, navigation, contact, metadata, structured data, performance and public asset boundaries. Render and inspect mobile and desktop when browser tooling allows. Report Pass/Fail/Not Tested honestly and fix critical defects. Never publish broken links, fake submission success, unverified contact details or unsupported claims. Obtain Zac's review of the draft and confirmation of a working business mailbox before production publication; if blocked, provide a local preview and precise next steps. Use the existing GitHub Actions workflow and Azure resource; verify the live result rather than assuming success.
