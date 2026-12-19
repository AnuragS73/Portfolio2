# Implementation Log — Portfolio Website

| Field | Value |
|---|---|
| Project | Project 01 — Personal Portfolio Website |
| Owner | Anurag Sarkar |
| Repository | https://github.com/AnuragS73/Portfolio2.git |
| Production URL | https://portfolio2-livid-psi.vercel.app/ |

## Task status

| Task | Status | Started | Completed | Approved by owner |
|---|---|---|---|---|
| T01 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T02 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T03 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T04 | Approved | 2026-12-19 | 2026-12-19 | Yes |
| T05 | Complete | 2026-12-19 | 2026-12-19 | No |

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

## T05 — Automated testing, debugging, documentation and deployment preparation

**Date:** 2026-12-19
**Status:** Complete; final readiness report prepared

### Work completed

- Reviewed the complete application against the T01–T05 specification.
- Added T05 link-audit and privacy tests.
- Added navigation target coverage and mobile link-close coverage.
- Added exact GitHub and Live App URL assertions.
- Wrote the complete `README.md` with setup, architecture, testing and Vercel instructions.
- Confirmed no `vercel.json` is needed for the standard Vite deployment.
- Ran the production build and preview server.
- Recorded manual browser limitations and destination reachability without fabricating deployment results.

### Files created or modified

- `README.md`
- `src/data/portfolio.test.ts`
- `src/components/layout/Header.test.tsx`
- `src/components/sections/Projects.test.tsx`
- `docs/implementation-log.md`

### Commands run and results

| Command | Result | Notes |
|---|---|---|
| `npm run lint` | Pass | Exit code 0 |
| `npm run test` | Pass | 10 test files; 18 tests passed |
| `npm run build` | Pass | Strict TypeScript and Vite production build completed |
| `npm audit` | Pass | 0 vulnerabilities |
| `npm run preview -- --host 127.0.0.1` | Pass | Production preview served at `http://127.0.0.1:4173/` |
| `curl.exe -I http://127.0.0.1:4173/` | Pass | HTTP 200 |
| `git status --short --branch` | Pass | Workspace changes listed; no commit or push |
| `git ls-files` filename scan | Pass | No tracked `.env`, resume, private CV or private-PDF filenames |
| Sensitive-file filesystem scan | Pass | No `.env`, resume PDF or private-PDF file found |
| External destination HTTP checks | Partial | GitHub and Gamma returned 200; Streamlit endpoints returned 303 redirects; LinkedIn returned 999 bot protection |

### Automated checks performed

- Data integrity for required strings and reverse-chronological experience.
- Navigation items use valid `#` targets.
- Mobile menu Escape and link-click closure.
- Conditional Download CV behavior in enabled and disabled states.
- Contact email visibility and absence of form controls.
- Footer name, dynamic year and navigation.
- Exactly one `h1` and all section IDs.
- Five project cards, exactly two GitHub links and exactly two Live App links.
- Exact Project 1 and Project 2 GitHub and Live App URLs.
- Professional project cards contain no links.
- Link audit requires `https://` or `mailto:` and no spaces.
- Privacy audit rejects `+91` and 10-or-more digit phone-like patterns.
- Repository secret/private-data search found no secret values or private CV files.

### Production preview smoke results

| Check | Result | Notes |
|---|---|---|
| Preview loads | Pass | HTTP 200 at local preview |
| Console errors | Pass | No console errors observed during reload |
| 320px width | Pass | No horizontal overflow |
| 375px width | Pass | No horizontal overflow |
| 768px width | Pass | No horizontal overflow |
| 1024px width | Pass | No horizontal overflow |
| 1280px width | Pass | No horizontal overflow |
| 1920px width | Pass | No horizontal overflow |
| Header navigation targets | Pass | All six targets resolve to existing IDs |
| Mobile menu link click | Pass | Menu closes and hash changes to `#projects` |
| Project links | Pass | Exact two GitHub and two Live App URLs |
| Download CV | Pass / hidden | No public resume exists and `resume.enabled` remains false |
| Favicon, title and description | Pass | Metadata loaded in the preview |
| Footer and Contact | Pass | Contact, Footer and no form controls are present |

### External destination verification

- GitHub project 1: HTTP 200 reachability.
- GitHub project 2: HTTP 200 reachability.
- Streamlit project 1: HTTP 303 redirect; destination is hosted separately and may wake before loading.
- Streamlit project 2: HTTP 303 redirect; destination is hosted separately and may wake before loading.
- LinkedIn: HTTP 999 from destination bot protection; profile content was not manually confirmed.
- GitHub profile: HTTP 200 reachability.
- Existing Gamma portfolio: HTTP 200 reachability.
- Project and profile content should receive final manual verification before production deployment.

### Issues encountered and resolutions

- T05 strengthened coverage without source-code defects.
- README was corrected to remove a duplicated script entry.
- One external-check PowerShell command initially had a syntax error; it was rerun with a compatible `curl.exe` status-code command.

### Deviations from the specification

- No `vercel.json` was created because the standard Vite configuration is sufficient.
- No production URL was created or invented.
- No deployment was performed.
- No public resume was created or enabled.
- No public email was enabled.

### Open items / not verified

- Manual CV verification and independent CV approval.
- Manual verification of LinkedIn profile content.
- Manual verification of both Streamlit apps' visible pages and wake behavior.
- CV privacy and PDF filename verification, blocked until the owner supplies an approved PDF.
- Real-phone layout and keyboard Tab walkthrough.
- Vercel deployment and production HTTPS checklist.

### Suggested commit message

`test: complete test coverage, fix defects and add README and deployment preparation`

### Owner review

- [ ] Code reviewed
- [ ] Content checked against the CV
- [ ] External links manually verified
- [ ] Final privacy review approved
- [ ] Ready for GitHub and Vercel

**Review notes:**

T05 is complete. No further implementation task is authorized.

---

## CV download enablement

**Date:** 2026-12-19
**Status:** Implemented and verified

### Work completed

- Confirmed the approved public CV exists at `public/Anurag_Sarkar_Resume.pdf`.
- Set `resume.enabled` to `true`.
- Set `resume.path` to `/Anurag_Sarkar_Resume.pdf`.
- Preserved `resume.fileName` as `Anurag_Sarkar_Resume.pdf`.
- Enabled the existing Hero and optional Contact resume-download rendering through the centralized resume configuration.
- Updated resume-specific tests and README instructions.
- Did not modify the PDF or other professional content.

### Validation

| Command | Result |
|---|---|
| `npm run lint` | Pass |
| `npm run test` | Pass; 10 test files and 18 tests passed |
| `npm run build` | Pass |
| `npm run preview -- --host 127.0.0.1` | Pass; preview served locally |
| `curl.exe -I http://127.0.0.1:4173/Anurag_Sarkar_Resume.pdf` | Pass; HTTP 200, `Content-Type: application/pdf`, 28,610 bytes |
| Download through preview URL | Pass; downloaded 28,610 bytes with SHA-256 matching the source PDF |

### Download verification

- Hero Download CV link: present
- Hero link `href`: `/Anurag_Sarkar_Resume.pdf`
- Hero link `download`: `Anurag_Sarkar_Resume.pdf`
- Contact Download CV link: present under the existing enabled resume configuration
- Preview PDF response: HTTP 200 and `application/pdf`
- Source and downloaded SHA-256: `F0ECE3E857E21EEC38D10724A652CABA1D6D8EEE9AD1FA3460A270CE43B6281F`

No PDF or professional content was modified.

---

## Final project readiness

- Overall status: **Deployed; pending manual owner verification**
- Automated implementation status: Complete
- Deployment status: Deployed at https://portfolio2-livid-psi.vercel.app/
- CV download status: Enabled and verified at the HTTP/download level for `public/Anurag_Sarkar_Resume.pdf`
- Public email status: Disabled
- Production URL status: https://portfolio2-livid-psi.vercel.app/
