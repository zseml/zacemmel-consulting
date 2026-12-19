# Start here — Build and publish zacemmel.com

## For Zac
Extract this ZIP directly into the root of your existing local GitHub repository (not a new nested folder). Preserve its hidden .git directory and existing .github/workflows configuration. If an AGENTS.md already exists, reconcile it before overwriting.

Open the repository in VS Code and start Codex. Paste this single instruction:

> Read AGENTS.md and START-HERE.md, then execute the homepage implementation and Azure deployment task described in START-HERE.md. Do the work, not just a plan.

## Implementation task for Codex
Build a polished initial homepage for Zac Emmel Consulting using the supplied project specifications and existing GitHub/Azure Static Web Apps infrastructure. The repository is currently almost empty. Take ownership of engineering, testing and deployment preparation.

1. Inspect the repository, git status, current branch and existing Azure workflow. Read AGENTS.md and all five documents in docs/ in full. Report missing inputs only if truly blocking. Do not overwrite unrelated work or reinitialize Git.
2. Establish a simple maintainable structure. Prefer src/ as the public website directory with index.html, shared CSS, optional minimal JS, optimized assets, favicon and SEO files. Move or copy assets/zac-emmel-portrait.webp into the public image directory when implementing. Use the existing workflow with its app location adjusted as necessary; deploy only public assets. Preserve secrets and private documentation. No React, Next.js or unnecessary build toolchain.
3. Build the exact five homepage sections and shared navigation/footer described in 05 - Homepage.md. Use its copy as the first draft. Follow the current design system and place the supplied portrait beside the hero copy on desktop and below the CTA on mobile, following Zac's later approved change. Emphasize unclear recurring website management fees as the first pain point. Use working in-page navigation instead of links to missing supporting pages. Do not build extra pages unless necessary for a functional first release.
4. Use a single consistent contact CTA. Ask Zac to confirm the working business email address if not already verified; a clearly labeled mailto link is sufficient for the initial release. Avoid complex backend/contact form or tracking until approved. Do not claim a free consultation or an unverified service guarantee. Prepare a local preview even if email or publication approval is still pending.
5. Run the page-level and site-wide acceptance criteria in the documents. Render and inspect desktop/mobile layouts where tooling permits, fix defects, and record Pass/Fail/Not Tested with evidence. Include metadata, accessibility, performance, site navigation, and privacy/security checks. Keep the page uncluttered and original.
6. Show Zac the finished local preview, draft copy and release blockers. Obtain approval of the homepage and confirmation of operational contact before making it public. If needed, ask a concise question rather than adding unnecessary planning.
7. After approval, commit and push the implementation to the existing production branch or follow the existing repository's PR workflow. Observe the GitHub Actions/Azure deployment, fix failures, and verify https://zacemmel.com/ and www behavior, HTTPS, canonical URL, assets and contact links. Do not create another Azure resource, alter DNS unnecessarily or expose secrets. If access is unavailable, report the exact manual action required rather than claiming deployment.
8. Summarize the implementation, changes, test results, live URL or blocker, and follow-up items. Keep the remaining supporting pages, detailed pricing, analytics and case studies for separate work.

The goal is a working homepage, not another set of planning documents.
