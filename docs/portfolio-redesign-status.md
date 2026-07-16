# Portfolio Redesign Status

## Locked decisions

- Branch: `redesign/portfolio-v2`
- Astro static site on GitHub Pages at `https://aegroyon.github.io`
- Visual direction: Warm Systems Atelier
- Primary positioning: “Full-stack developer and systems analyst building practical software across web, mobile, and AI.”
- Main portrait: `adriel-hero-cutout.png`
- Circular avatar: `adriel-avatar-cutout.png`
- Featured-work order: QRAP, Kusho’, Airphabets, Tala
- QRAP uses `/practicum/` as its complete editorial case study; there is no thin duplicate project route.
- The résumé and public narrative report supplied for this milestone are approved publication files.
- Raw QRAP references remain local-only in ignored `private-reference/qrap/`.
- Direct contact actions are used instead of a contact form. The full phone number is not printed visibly.
- No commit, push, merge, publication, or deployment until explicit approval.

## Palette

- Canvas: `#F7F2EA`
- Surface: `#EBE0DB`
- Ink: `#1B1818`
- Muted text: `#675C56`
- Accent: `#9E4F2F`
- Accent hover: `#783820`
- Soft accent: `#E9C6B2`
- Border: `#CFC2B7`

## Current milestone

- Milestone 1 continuation: content, project case studies, practicum, publication-safe assets, visual polish, accessibility, performance, and local release readiness
- Status: complete locally and approved for final redesign-branch backup and review
- Commit readiness: authorized for one final commit and push on `redesign/portfolio-v2`; production merge and deployment remain separately gated

## Completed experience

- Rebuilt the homepage around the approved professional positioning, concise introduction, featured work, prominent practicum story, capabilities, résumé access, and direct contact actions.
- Added a Featured Work and visually quieter Earlier Work hierarchy on `/work/`.
- Added complete case studies for Kusho’, Airphabets, and Tala with only verified facts and repository-supported technology labels.
- Expanded `/practicum/` into a concise 16-part editorial QRAP case study with a table of contents, publication-safe timeline, report cover, view/download actions, and a large-screen PDF viewer with fallback.
- Updated `/about/` with developer/systems-analyst positioning, System Analyst Intern experience, a restrained circular avatar, résumé actions, and contact channels.
- Added a custom 404 page, responsive navigation, skip link, visible focus treatment, mobile Escape handling, no-JavaScript navigation/content fallbacks, and reduced-motion handling.
- Added restrained entrance, cover, hover, focus, button, and navigation motion using CSS transforms and opacity without a motion library.
- Added page-specific titles/descriptions, canonical URLs, Open Graph/X metadata, an original 1200×630 social image, favicon, robots metadata, and accurate Person structured data.
- Reorganized project and practicum images under `src/assets/images/` and used Astro’s responsive image pipeline.
- Updated `README.md` with `npm install`, `npm run dev`, `npm run check`, `npm run build`, and `npm run preview`; `dist/` is documented as generated and deployed by GitHub Actions.

## Routes

- `/`
- `/work/`
- `/work/kusho/`
- `/work/airphabets/`
- `/work/tala/`
- `/practicum/`
- `/about/`
- `/404.html`

## Project facts used

### QRAP / practicum

- System Analyst Intern at OPTODEV, Inc., IT Department, April 20–July 20, 2026, for 480 hours.
- Intern development team lead and primary contributor under supervisor and stakeholder guidance.
- Role-based web application, unattended worker service, and SQL Server data layer.
- Supported stack: ASP.NET Core, C#, .NET 9, SQL Server, and Bootstrap.
- The case study describes requirements, prototyping, implementation, integration, validation, deployment support, documentation, and handover without claiming independent organization-wide ownership.

### Kusho’

- Thesis project for early learners, including English-alphabet tutorial content and CVC words, using an Android phone and Samsung Galaxy smartwatch.
- Full-stack developer and co-founder in a four-member JojiTech team; developed for approximately one year.
- Thesis defended and currently undergoing minor revisions.
- Public-school context: St. Therese School of Southville – Hawaii Campus.
- Repository is labeled as a public code snapshot. Supported stack: Kotlin, Jetpack Compose, Wear OS, TensorFlow Lite, and Room.
- No learning-outcome, adoption, deployment, or model-performance claim is made.

### Airphabets

- Mobile-and-smartwatch learning experience built by a four-member JojiTech team over approximately one year.
- Adriel’s role is limited to full-stack developer responsible for core application functions.
- Recognition is stated only as: “Selected among the Top 16 teams in the ASEAN AI Hackathon 2026.”
- Supported stack: Kotlin, Jetpack Compose, Wear OS, TensorFlow Lite, and Room.
- The supplied result link was inaccessible during verification, and the supplied public repository URL currently returned 404; no stronger claim was added.

### Tala

- Mobile-first progressive web application built by a four-member JojiTech team during a 24-hour Innolympics hackathon.
- Adriel’s role is limited to full-stack developer responsible for core application functions.
- Framed as an AI-assisted emotional-reflection application providing encouraging, non-diagnostic feedback with guardrails and crisis-response boundaries; it is not presented as a therapist or diagnostic tool.
- Repository-supported stack: Next.js, TypeScript, Tailwind CSS, LangGraph/LangChain, Gemini, Neon/Postgres, Drizzle, Serwist, and Vitest. The concise card uses a supported subset.
- No placement, award, specific model-performance, validation, or therapeutic claim is made.

## Practicum sections

1. Opening overview and role
2. Host company and IT Department context
3. Objectives and responsibilities
4. Timeline and milestones
5. Intern development team leadership
6. QRAP problem and purpose
7. Architecture and system workflow
8. Web application contributions
9. Worker service contributions
10. Technical-support activities
11. Stakeholder and supervisor collaboration
12. Challenges and responses
13. Skills developed
14. Professional reflection
15. Selected publication-safe visual
16. Final narrative report viewer and download

## Published-safe assets

- `public/documents/adriel-groyon-resume.pdf`
- `public/documents/adriel-groyon-practicum-narrative-report.pdf`
- `public/social-preview.png` — original 1200×630 Warm Systems Atelier composition
- `public/favicon.png` — 96×96 monogram
- `src/assets/images/practicum/report-cover.png` — rendered from report page 1
- `src/assets/images/practicum/practicum-timeline.png` — copied from the reviewed `Figure_3_Practicum_Timeline.png`
- Organized Kusho’, Airphabets, Tala, portrait, and Earlier Work source images under `src/assets/images/`, with responsive generated output.

## Omitted or private QRAP assets

Every supplied QRAP image was inspected individually. Only the practicum timeline was approved for publication.

- `qrap_complete_mockup_v1_1_fixed.html`: rejected because it contains realistic internal/demo records, names, email/user identifiers, credential-like values, product/supplier values, and Work Order/ticket-like data.
- `QRAP-Dashboard.png`, `Qrap-Login.png`, and `QRAP-Setup.png`: rejected because visible interface data or credential-like/private operational details were not safe to publish unchanged.
- `Revised QRAP Suggested Workflow.png`: rejected because it exposes internal workflow details.
- `Figure_4_QRAP_Technical_Architecture.png`, `Figure_9_QRAP_Worker_Service_Flowchart.png`, and `Figure_10_QRAP_Logical_Data_Domains (1).png`: rejected because their implementation/infrastructure or data-domain detail exceeded the safe public boundary.
- All originals are preserved in ignored `private-reference/qrap/`; none are linked, embedded, copied into `public/`, or present in `dist/`.

## PDF verification

- The one-page résumé was text-scanned and visually rendered. It contains the intended résumé contact/profile information and no unintended private attachment or extra page.
- The 27-page Narrative Report was text-scanned and every rendered page was reviewed. It is the main public report only and contains no appendix, DTR, journal, acceptance form, waiver, signature page, student number, or other prohibited document.
- SHA-256 comparison confirms each public PDF is byte-for-byte identical to its supplied source. The old filenames are not exposed in user-facing URLs.

## Validation results

- Homepage hero portrait responsive fix: restored intrinsic `width`/`height` behavior, constrained the bottom-anchored image by both its grid column and available viewport height, centered the contained image, and removed the hero wrapper’s completed-state clip mask while retaining its opacity/transform entrance. Verified complete-head visibility, balanced panel overlap, exact image aspect ratio, and no horizontal overflow at 1366×768, 1440×900, 1920×1080, 1024×768, 768×900, 360×800, and a 1600×700 wide-short viewport. Reduced-motion/no-motion styling leaves the unclipped portrait immediately visible.
- `npm run check`: 21 Astro files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: 8 static pages generated successfully; 135 responsive image variants processed.
- Generated-output audit: 8 HTML pages and 172 total files; 21 local targets checked with 0 missing; 0 forms; 0 images missing alt text; 0 metadata failures.
- HTTP preview check: all 8 routes, both PDFs, social image, and favicon return 200.
- Browser console: no warnings or errors.
- Responsive inspection at approximately 360×800, 768×900, 1024×900, and 1440×900 found no horizontal overflow.
- Mobile navigation opens by pointer/keyboard, exposes state accessibly, locks background scroll, closes with Escape, and returns focus to the control.
- The practicum PDF viewer appears at sufficiently large widths and is replaced by the report cover and actions on small screens.
- Internal navigation, project image crops, portrait transparency, résumé/report view and download links, email, LinkedIn, GitHub, Call, and 404 behavior were checked.
- Required content remains available when JavaScript fails; enhanced reveal styles only apply after JavaScript enables motion.
- `prefers-reduced-motion` disables smooth scrolling and reduces transition/animation durations.
- Source search found no `define:vars`, server islands, or `server:defer` usage.

## Privacy build audit

- No raw QRAP mockup, rejected QRAP filename, private appendix, DTR, journal, waiver, signed form, credential, internal URL, supplier/product record, ticket/Work Order record, barcode/private QR data, or local private-reference path is included in `dist/`.
- No visible full phone number is present.
- The intended public contact actions are limited to `adrielgroyon@gmail.com`, `https://www.linkedin.com/in/adriel-groyon`, `https://github.com/aegroyon`, and `tel:+639498233220`.
- The static site has no contact form and collects no visitor-submitted data.

## Dependency advisory status

- Installed direct build framework: `astro@5.18.2`.
- `npm audit` reports two vulnerable packages: one aggregated high-severity entry for Astro and one low-severity entry for esbuild.
- Astro advisory IDs: `GHSA-j687-52p2-xcff`, `GHSA-xr5h-phrj-8vxv`, `GHSA-8hv8-536x-4wqp`, `GHSA-jrpj-wcv7-9fh9`, and `GHSA-2pvr-wf23-7pc7` through `aegroyon-portfolio > astro@5.18.2`.
- esbuild advisory: `GHSA-g7r4-m6w7-qqqr` through `aegroyon-portfolio > astro@5.18.2 > esbuild@0.27.7`. Vite separately resolves `esbuild@0.25.12`.
- The deployed result is static HTML/CSS/client JavaScript. Astro and esbuild are not shipped as runtime dependencies, and this project does not use the affected `define:vars` or server-island features.
- The esbuild issue concerns the local Windows development server. Local preview should remain bound to loopback and should not be exposed to untrusted networks.
- `npm audit fix --force` was not run. The available automated remediation requires an Astro 7 major upgrade, which should be a separate reviewed maintenance task with regression testing.

## Legacy cleanup

- Removed obsolete root `index.html`, `assets/css/styles.css`, `assets/js/main.js`, and `assets/sass/styles.scss` after confirming Astro no longer referenced them.
- Retained legacy project images used for Earlier Work.
- Retained distinct user-supplied profile/source images because they were not confirmed duplicates; user source material was not deleted merely because it is currently unused.
- Added `tmp/` and `private-reference/` to `.gitignore`.

## Remaining factual TODOs

- Recheck the Airphabets public repository URL if the safety-oriented mirror becomes available.
- Recheck the supplied Facebook result link if it becomes publicly accessible. Until then, retain the exact approved Top 16 wording and no stronger claim.
- No blocker remains for local visual and factual review.

## Handoff state

- Local preview: `http://127.0.0.1:4322/`
- The implementation has completed final visual, factual, responsive, build, and privacy review.
- The redesign branch is authorized for remote backup and review. Merging to `main`, publishing, and deployment remain unapproved.
