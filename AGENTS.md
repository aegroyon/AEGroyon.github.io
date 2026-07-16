# Project

- This is Adriel Groyon's professional portfolio.
- Production URL: https://aegroyon.github.io
- Deployment is GitHub Pages.
- The redesign uses Astro static output.
- Preserve the production URL and GitHub Pages compatibility.

# Context efficiency

- Read `AGENTS.md` and `docs/portfolio-redesign-status.md` before asking the user to repeat project context.
- Inspect only files relevant to the current task.
- Do not repeatedly re-audit stable facts unless the related files changed.
- Use `rg` or `rg --files` for repository searches.
- Ask for personal details only when they block the current milestone.
- Update `docs/portfolio-redesign-status.md` at the end of every milestone with completed work, validation results, decisions, pending items, and user-data blockers.
- Keep progress reports concise.

# Git safety

- Work on `redesign/portfolio-v2` during the redesign.
- The two Adriel cutout PNGs are approved user assets.
- Do not create milestone commits.
- Do not commit unless the user explicitly requests the final portfolio commit.
- Do not push, merge, publish, or deploy without separate explicit approval.
- Never use destructive Git commands.
- Preserve unrelated user changes.
- The eventual commit must follow `<type>(<scope>): <concise imperative summary>`.
- Preferred final message: `feat(portfolio): redesign portfolio experience`.

# Accuracy and privacy

- Never invent contact information, project outcomes, metrics, links, roles, technologies, or business impact.
- Never publish placeholder phone numbers or nonfunctional forms.
- Do not expose credentials, internal emails, tickets, Work Orders, supplier/product data, infrastructure details, signed documents, DTRs, journals, forms, waivers, barcodes, or private identifiers.
- The public practicum PDF under `public/documents/` is the verified main-report-only publication copy; do not substitute older report files or private appendices.
- The raw QRAP HTML mockup is blocked from publication because it contains unsafe internal/demo information.
- Only the privacy-reviewed practicum timeline is approved from the supplied QRAP visual set; keep the rejected QRAP materials under ignored `private-reference/`.
- Describe Adriel's practicum role as intern development team lead and primary contributor under supervisor and stakeholder guidance.

# Implementation quality

- Use semantic, mobile-first Astro.
- Minimize client JavaScript and dependencies.
- Respect `prefers-reduced-motion`.
- Preserve keyboard navigation, focus visibility, screen-reader usability, and WCAG-conscious contrast.
- Use responsive optimized images and avoid layout shift.
- Test production builds and desktop, tablet, and mobile layouts.
- Use the `portfolio-ui-ux` skill for visual, responsive, accessibility, or motion work.
