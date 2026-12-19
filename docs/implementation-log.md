# Implementation Log — Portfolio Website

| Field | Value |
|---|---|
| Project | Project 01 — Personal Portfolio Website |
| Owner | Anurag Sarkar |
| Repository | Local workspace; repository URL not created |
| Production URL | Not created or verified |

## Task status

| Task | Status | Started | Completed | Approved by owner |
|---|---|---|---|---|
| T01 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T02 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T03 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T04 | Awaiting review | 2026-12-19 | 2026-12-19 | No |
| T05 | Not started | | | |

---

## T01 — Project scaffolding, dependency installation, development configuration and GitHub Copilot instructions

**Date:** 2026-12-19
**Status:** Awaiting review

### Readiness assessment

- The workspace contained only `docs/` before implementation.
- Node.js 22.24.0 and npm 10.9.9 were confirmed.
- The approved specification and owner decisions are recorded in `docs/Project_01_Portfolio_Specification.md`.
- The initial Vite 5/Vitest 2 dependency baseline was audited and found to have 6 dev-tool vulnerabilities (3 moderate, 3 critical). A minimal security-driven correction was applied to Vite 7.3.8, `@vitejs/plugin-react` 5.2.0 and Vitest 5.1.2.
- React 18.3.1, TypeScript 5.6.3, Tailwind CSS 3.4.19, jsdom 25.0.1 and lucide-react 0.468.0 were retained.

### Owner decisions recorded

- Implementation uses the CV-derived professional information in the specification.
- Independent CV verification remains pending manual owner action before production deployment.
- Public email display is disabled.
- Download CV remains disabled because no approved public `resume.pdf` was supplied.
- Project 3 and Project 5 wording was corrected without changing numerical achievements or business outcomes.
- Existing external links remain in the specification and require manual verification before deployment.
- No commit or push was performed.

### Work completed

- Scaffolded the application in the existing workspace root, preserving `docs/`.
- Replaced the latest-template React 19/Vite 8 demo scaffold with the approved React 18/Tailwind 3 toolchain.
- Configured strict TypeScript, ESLint 9, Tailwind, PostCSS, Vitest, jsdom and Testing Library.
- Created the placeholder App and smoke test.
- Created the project favicon, README placeholder, `.gitignore` and GitHub Copilot instructions.
- Added the approved specification corrections.

### Files created or modified

- `package.json`, `package-lock.json`
- `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- `eslint.config.js`, `tailwind.config.js`, `postcss.config.js`
- `index.html`, `public/favicon.svg`
- `src/main.tsx`, `src/App.tsx`, `src/index.css`
- `src/App.test.tsx`, `src/test/setup.ts`
- `.github/copilot-instructions.md`, `.gitignore`, `README.md`
- `docs/Project_01_Portfolio_Specification.md`, `docs/implementation-log.md`

### Commands run and results

| Command | Result | Notes |
|---|---|---|
| `npx --yes create-vite@latest .t01-scaffold --template react-ts` | Pass | Scaffolded into a temporary named directory because `docs/` made the root non-empty |
| `npm install` | Pass | Initial install completed; npm reported 6 dev-tool vulnerabilities |
| `npm ls --depth=0` | Pass | Initial and final direct dependency trees resolved |
| `npm outdated` | Exit 1 | Recorded newer major and minor versions; no automatic upgrades were performed beyond the security correction |
| `npm audit --omit=dev` | Pass | 0 production vulnerabilities |
| `npm audit` | Fail before correction | Found 3 moderate and 3 critical dev-tool vulnerabilities |
| `npm install --save-dev vite@^7.3.1 @vitejs/plugin-react@^5.1.1 vitest@^5.1.2` | Pass | Security-driven compatible correction |
| `npm audit` | Pass after correction | 0 vulnerabilities |
| `npm run lint` | Pass | ESLint completed with exit code 0 |
| `npm run test` | Pass | 1 test file passed, 1 test passed |
| `npm run build` | Pass after Jest DOM type fix | TypeScript and Vite production build completed |
| `npm run dev -- --host 127.0.0.1` | Pass | Started successfully; `curl.exe -I http://127.0.0.1:5173/` returned HTTP 200 |

### Completed checks

- Node.js 22 environment confirmed.
- Direct dependency versions resolved and no peer-dependency warnings were reported.
- Security audit reports 0 vulnerabilities after the Vite/Vitest correction.
- Strict TypeScript mode and unused-code compiler checks are enabled.
- ESLint 9 flat configuration is active and forbids explicit `any`.
- Tailwind directives and design tokens are configured.
- Vitest 5/jsdom 25 smoke test passes.
- Production build exits with code 0.
- Dev server responds with HTTP 200.
- No commit or push was performed.
- `public/resume.pdf` was not created.

### Manual checks pending

- Visual confirmation of the dark navy placeholder and Tailwind rendering in a browser.
- Independent CV verification.
- Verification of LinkedIn, GitHub, existing portfolio and project links.
- Sanitized public CV approval and `resume.pdf` addition.
- Production deployment and production URL verification.

### Issues encountered and resolutions

1. The latest create-vite template generated React 19/Vite 8/demo files and oxlint. It was replaced with the approved React 18/Vite/Tailwind/ESLint/Vitest configuration.
2. The initial Vite 5/Vitest 2 baseline had 6 audit findings. It was replaced with Vite 7.3.8, plugin-react 5.2.0 and Vitest 5.1.2, retaining the other approved major generations.
3. The first build failed because `toBeInTheDocument` lacked Vitest-specific type augmentation. The setup changed to `@testing-library/jest-dom/vitest`; lint, test and build then passed.

### Deviations from the specification

- Vite and Vitest were upgraded from their original baseline because the approved baseline had actual published security findings.
- Lucide React is exact-pinned to 0.468.0 rather than a range.
- `@testing-library/dom` is explicitly installed.
- The T01 template is implemented at the repository root, not in a nested project directory.

### Open items / not verified

- Browser visual check.
- Independent CV verification.
- External-link verification.
- Approved public resume PDF.
- Production deployment.

### Suggested commit message

`chore: scaffold Vite React TypeScript project with Tailwind, ESLint, Vitest and Copilot instructions`

### Owner review

- [ ] Code reviewed
- [ ] Content checked against the CV
- [ ] Approved to proceed

**Review notes:**

T02 must not begin until the owner approves T01.

---

## T02 — Centralized portfolio data, application layout, Header and Hero

**Date:** 2026-12-19
**Status:** Awaiting review

### Readiness and scope

- T01 was approved by the owner's implementation authorization.
- T02 implemented only the typed data layer, reusable UI components, layout, Header and Hero.
- T03 and later section implementations were not added.
- No professional facts were fabricated.
- Public email display remains disabled.
- Download CV remains disabled because no approved `public/resume.pdf` exists.

### Work completed

- Created `src/types/portfolio.ts` with the Section 11 interfaces.
- Created `src/data/portfolio.ts` with the complete CV-derived content from Section 12.
- Set `resume.enabled` to `false`.
- Set `showEmailPublicly` to `false`.
- Added reusable Container, Section, Button, Badge, Card and ExternalLink components.
- Added SkipLink and the sticky responsive Header.
- Added Header desktop/mobile navigation with Escape and link-click closing behavior.
- Added the Hero with designation, availability, name, tagline, introduction, four CV-backed stats and primary buttons.
- Added temporary T03/T04 placeholders and kept all navigation anchors targetable.
- Added data, Header and Hero tests.
- Removed the immediate-joiner/availability badge and its availability field from the portfolio data model and Hero UI.

### Files created or modified

- `src/types/portfolio.ts`
- `src/data/portfolio.ts`
- `src/data/portfolio.test.ts`
- `src/components/ui/Container.tsx`
- `src/components/ui/Section.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Badge.tsx`
- `src/components/ui/Card.tsx`
- `src/components/ui/ExternalLink.tsx`
- `src/components/layout/SkipLink.tsx`
- `src/components/layout/Header.tsx`
- `src/components/layout/Header.test.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/Hero.test.tsx`
- `src/App.tsx`
- `src/App.test.tsx`
- `docs/implementation-log.md`

### Commands run and results

| Command | Result | Notes |
|---|---|---|
| `npm run lint` | Pass | ESLint completed with exit code 0 |
| `npm run test` | Pass | 4 test files passed; 8 tests passed |
| `npm run build` | Pass | Strict TypeScript build and Vite production build completed |
| `npm run dev -- --host 127.0.0.1` | Pass | Server served the T02 page at `http://127.0.0.1:5173/` |

### Automated checks performed

- Portfolio required data fields are non-empty.
- Experience is ordered Affine Analytics before Financial Fabric LLC.
- Every defined project URL begins with `https://`.
- Resume is disabled by default.
- No `phone` property or phone-like text exists in the serialized portfolio data.
- Header navigation labels render.
- Mobile menu toggle changes `aria-expanded`.
- Escape closes the mobile menu.
- Hero renders name, designation and primary buttons.
- Download CV is absent when disabled and present when enabled.
- App renders the Anurag Sarkar h1.

### Manual/browser checks performed

| Check | Result | Notes |
|---|---|---|
| 375px layout | Pass | Mobile hamburger visible; no horizontal overflow detected |
| 768px layout | Pass | Desktop breakpoint navigation visible; no horizontal overflow detected |
| 1280px layout | Pass | Desktop navigation visible; no horizontal overflow detected |
| Mobile menu open/close | Pass | `aria-expanded` changed true to false; menu panel opened and Escape closed it |
| Download CV visibility | Pass | No Download CV link rendered with `resume.enabled: false` |
| Page title | Pass | Browser reported "Anurag Sarkar — Senior BI & Data Analyst" |

### Issues encountered and resolutions

- No T02 implementation errors or test failures occurred.
- The initial App smoke test was updated from the T01 placeholder heading to the T02 Anurag Sarkar heading.

### Deviations from the specification

- No T02 dependency additions or upgrades were introduced.
- Temporary T03/T04 placeholders are present as required and will be replaced in later tasks.
- No external-link verification was performed; existing links remain pending manual verification.

### Open items / not verified

- Independent CV verification before production deployment.
- Manual verification of LinkedIn, GitHub, portfolio and project links.
- Approved public `resume.pdf`.
- T03 and T04 content sections.
- Final production deployment.

### Suggested commit message

`feat: add typed portfolio data, shared UI components, Header and Hero`

### Owner review

- [ ] Code reviewed
- [ ] Content checked against the CV
- [ ] Approved to proceed

**Review notes:**

T03 must not begin until the owner approves T02.

---

## T03 — About Me, Professional Experience, Technical Skills, Featured Projects, Education and Certifications

**Date:** 2026-12-19
**Status:** Awaiting review

### Work completed

- Added the About Me section with the CV summary, two domain expertise cards, career highlights and current-focus note.
- Added the reverse-chronological Professional Experience timeline with responsibilities and achievements.
- Added the Technical Skills section with five categories and badge-only skill lists.
- Visually distinguished the Currently Learning category.
- Added the five-card Featured Projects grid.
- Added exact project links for the two personal projects and confidential-case-study labels for professional projects.
- Added Education and Certifications cards.
- Integrated all T03 sections into `App.tsx` and removed the T03 placeholders.

### Files created or modified

- `src/components/sections/About.tsx`
- `src/components/sections/Experience.tsx`
- `src/components/sections/Experience.test.tsx`
- `src/components/sections/Skills.tsx`
- `src/components/sections/Skills.test.tsx`
- `src/components/sections/Projects.tsx`
- `src/components/sections/Projects.test.tsx`
- `src/components/sections/EducationCertifications.tsx`
- `src/components/sections/EducationCertifications.test.tsx`
- `src/App.tsx`
- `src/App.test.tsx`
- `docs/implementation-log.md`

### Commands run and results

| Command | Result | Notes |
|---|---|---|
| `npm run lint` | Pass | ESLint completed with exit code 0 |
| `npm run test` | Pass | 8 test files passed; 12 tests passed |
| `npm run build` | Pass | Strict TypeScript and Vite production build completed |
| `npm run dev -- --host 127.0.0.1` | Pass | Live page served and checked at `http://127.0.0.1:5173/` |

### Automated checks performed

- Experience renders Affine Analytics before Financial Fabric LLC.
- Skills render all category titles and known skills.
- Skills contain no `%` text.
- Projects render five cards.
- Exactly two GitHub and two Live App links render.
- Project external links have `target="_blank"` and `rel="noopener noreferrer"`.
- Professional project cards contain no link buttons.
- Both degrees and the certification render.
- App exposes `about`, `experience`, `skills`, `projects`, `education` and `contact` section IDs.

### Manual/browser checks performed

| Check | Result | Notes |
|---|---|---|
| 375px layout | Pass | All T03 section IDs rendered; no horizontal overflow at 375px |
| 768px layout | Pass | No horizontal overflow detected |
| 1280px layout | Pass | No horizontal overflow detected |
| Project section | Pass | Five project headings, three professional labels, two GitHub links and two Live App links |
| Nav targets | Pass | All T03 and T04 placeholder section IDs exist |

### Issues encountered and resolutions

- The first production build found a test-only DOM typing mismatch in the Projects test: `Element` was passed where `HTMLElement` was required.
- The test now narrows the matched card with `instanceof HTMLElement`; the build and test suite then passed.

### Deviations from the specification

- No T03 dependency additions or upgrades were introduced.
- T04 Contact and Footer remain unchanged.
- External project destinations and navigation links remain subject to manual verification before production deployment.

### Open items / not verified

- Independent CV verification before production deployment.
- Manual verification of external URLs.
- Approved public `resume.pdf`.
- T04 Contact, Footer and CV download functionality.
- Production deployment.

### Suggested commit message

`feat: add About, Experience, Skills, Projects and Education sections`

### Owner review

- [ ] Code reviewed
- [ ] Content checked against the CV
- [ ] Approved to proceed

**Review notes:**

T04 must not begin until the owner approves T03.

---

## T04 — Contact, Footer, Download CV functionality, responsive layouts and accessibility

**Date:** 2026-12-19
**Status:** Awaiting review

### Work completed

- Added the Contact section from centralized contact data.
- Hid the email entry because `showEmailPublicly` is `false`.
- Added LinkedIn, GitHub and existing portfolio contact cards.
- Added no contact form or input fields.
- Added a Footer with the full name, dynamic year, footer navigation and professional social links.
- Confirmed `public/resume.pdf` does not exist, so `resume.enabled` remains `false` and no download button is rendered.
- Added overflow protection and reduced-motion-aware smooth scrolling.
- Retained visible focus-ring styles and distinct Header/Footer navigation labels.
- Integrated Contact and Footer into `App.tsx`.
- Removed the remaining T04 placeholder.

### Files created or modified

- `src/components/sections/Contact.tsx`
- `src/components/sections/Contact.test.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Footer.test.tsx`
- `src/App.tsx`
- `src/App.test.tsx`
- `src/index.css`
- `docs/implementation-log.md`

### Commands run and results

| Command | Result | Notes |
|---|---|---|
| `npm run lint` | Pass | ESLint completed with exit code 0 |
| `npm run test` | Pass | 10 test files passed; 15 tests passed |
| `npm run build` | Pass | Strict TypeScript and Vite production build completed |
| `npm run dev -- --host 127.0.0.1` | Pass | Live page served and checked at `http://127.0.0.1:5173/` |

### Automated checks performed

- Contact shows LinkedIn and GitHub while hiding email.
- Contact contains no form or input element.
- Footer renders the name, current year and Footer navigation.
- App exposes exactly one `h1`.
- App renders `main`, every section ID and `footer`.
- All T04 placeholders are removed.
- Download CV state is disabled and no CV link renders.

### Manual/browser checks performed

| Check | Result | Notes |
|---|---|---|
| 320px layout | Pass | No horizontal overflow |
| 375px layout | Pass | No horizontal overflow |
| 768px layout | Pass | No horizontal overflow |
| 1024px layout | Pass | No horizontal overflow |
| 1280px layout | Pass | No horizontal overflow |
| Navigation targets | Pass | Every Header anchor resolves to an existing section ID |
| Mobile menu Escape behavior | Pass | `aria-expanded` changed true to false |
| Professional links | Pass | LinkedIn, GitHub and existing portfolio links resolve from data with `target="_blank"` and `rel="noopener noreferrer"` |
| Download CV | Pass / pending file | No button rendered because `public/resume.pdf` is absent |

### Issues encountered and resolutions

- No T04 implementation or validation errors occurred.

### Deviations from the specification

- No mirrored CV button was added to Contact because CV download remains disabled.
- No public resume file was created or enabled.
- Public email remains hidden.

### Open items / not verified

- Independent CV verification.
- Manual verification of LinkedIn, GitHub and existing portfolio destinations.
- Manual verification of project links.
- Approval and sanitized supply of `public/resume.pdf`.
- Full keyboard-only end-to-end Tab walk.
- Production deployment and production URL verification.

### Suggested commit message

`feat: add Contact, Footer, CV download, responsive polish and accessibility fixes`

### Owner review

- [ ] Code reviewed
- [ ] Content checked against the CV
- [ ] Approved to proceed

**Review notes:**

T05 must not begin until the owner approves T04.

---

## T05 readiness status

- T05 is not started.
- T05 is ready to begin only after written owner approval of T04.
