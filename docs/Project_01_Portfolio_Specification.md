# Project 01 — Personal Portfolio Website: Specification

**Owner:** Anurag Sarkar
**Methodology:** Vibe coding (VS Code + GitHub Copilot Agent Mode)
**Document type:** Planning, requirements, architecture and task breakdown only. No application code is included here.
**Status:** Specification approved for implementation. T01 implementation is authorized; nothing in this document has been deployed. Independent CV, external-link and content verification remains pending before production deployment.

---

## Table of Contents

1. Executive summary
2. CV analysis and extracted professional information
3. Project objectives
4. Functional requirements
5. Non-functional requirements
6. Technology stack with compatible versions
7. UI and design specification
8. Application architecture
9. Component responsibilities
10. Folder structure
11. TypeScript data model
12. Complete CV-derived portfolio content
13. Five implementation tasks
14. GitHub Copilot Agent-ready prompts
15. GitHub Copilot project instructions
16. Testing strategy
17. Debugging strategy
18. GitHub repository setup
19. Vercel deployment instructions
20. Implementation log template

---

## 1. Executive summary

This project delivers a single-page, responsive personal portfolio website for **Anurag Sarkar**, a Senior BI & Data Analyst with 7+ years of experience in Power BI, SQL, data modelling and analytics automation across asset management and gaming. The audience is recruiters, hiring managers, collaborators and potential employers.

The site is a static front end (React + TypeScript + Tailwind CSS, built with Vite, deployed on Vercel). There is no backend, database, authentication, external API or paid service. All content lives in one typed file, `src/data/portfolio.ts`, so the content can be updated without touching components.

The work is split into exactly **five reviewable tasks (T01–T05)**. GitHub Copilot Agent Mode must stop after each task and wait for manual approval.

Key decisions made in this specification:

- The CV is the only source of truth. No metrics, links, qualifications or employers have been added beyond what the CV states.
- The phone number is excluded from the website. Public email display is disabled for now (`showEmailPublicly: false`). It may be enabled only after a separate owner approval.
- The two client engagements are anonymised in the CV ("gaming", "US investment clients") and must stay anonymous on the site.
- The Download CV button is disabled for now (`resume.enabled: false`) and will remain disabled until an approved, sanitized `public/resume.pdf` is supplied. The flag controls rendering, not a runtime file check.

---

## 2. CV analysis and extracted professional information

### 2.1 Extracted fields

| Field | Extracted value |
|---|---|
| Full name | Anurag Sarkar |
| Professional designation | Senior BI & Data Analyst |
| CV headline | Senior BI & Data Analyst \| SQL, Power BI, Data Modelling & Automation |
| Total professional experience | 7+ years (as stated in the CV summary) |
| Location | Bengaluru, India (city only) |
| Professional email | sarkaranurag73@outlook.com |
| LinkedIn | https://www.linkedin.com/in/anusarsarkar73/ |
| GitHub | https://github.com/AnuragS73 |
| Existing online portfolio | https://anurag-sarkar-bidata-z05r1gx.gamma.site/ |
| Availability stated | Available for immediate joining; seeking Business Analyst, Data Analyst and BI roles |
| Current focus | Learning Deep Learning and Generative AI (LangChain, LangGraph, RAG) |

The LinkedIn, GitHub, portfolio and project links were read from the hyperlinks embedded in the CV PDF. They were not typed in the CV text itself, so please open each one once to confirm it is still correct before publishing.

### 2.2 Employment history

| Company | Location | Role | Period |
|---|---|---|---|
| Affine Analytics | Bengaluru, India | Senior Associate – Business Analyst | June 2025 – Present |
| Financial Fabric LLC | Kolkata, India | Senior Data Analyst (promoted from Associate Data Analyst, joined October 2019) | October 2019 – June 2025 |

The CV does not give the date of the promotion, so the site must not state one.

### 2.3 Quantified outcomes present in the CV

Only these figures may be displayed. Each appears in the CV.

| Area | Figure |
|---|---|
| Power BI reporting at Affine | 50+ enterprise reports; reporting efficiency improved by 90% |
| Deployment automation | Parameters across 4 environments (Dev/Test/UAT/Prod); manual deployment effort reduced by 70% |
| Access management | Report distribution and access management effort reduced by 60% |
| Upgrade propensity | 39M+ gaming accounts; 90-threshold sensitivity precision framework; 57% of true upgraders identified and prioritised |
| Segmentation | 5M+ customer accounts; two high-value clusters = 25% of accounts and 65% of platform revenue |
| Marketing optimisation | 62.5% of low-propensity customers excluded; customer acquisition cost reduced by 47% ($18.52 to $9.90) while maintaining overall revenue performance |
| Portfolio intelligence platform | Supports a management team overseeing $450M+ AUM; 10+ data sources integrated |
| Dashboards | 20+ Power BI dashboards for 10+ Portfolio Managers; data retrieval latency down 70%; preparation effort down 80% |
| Intraday P&L monitoring | Monitoring effort down 70%; intraday risk-response time improved by 40% |
| SQL and workflow automation | 50+ SQL assets and Power Automate workflows; 90% of manual reporting effort eliminated; 100% production data accuracy maintained |
| Client collaboration and mentoring | Model accuracy improved by 25%; 6 analysts mentored; proficiency up 40%; errors down 50% |
| Loan project | 0.996 ROC-AUC (classification); 0.9984 R² (loan amount prediction) |

### 2.4 Items to confirm before publishing

1. **Email display.** Public email display is disabled (`showEmailPublicly: false`). The email remains in the specification only and must not be rendered by the public site unless the owner approves a later change.
2. **Phone number.** Present in the CV. It is **excluded** from the website and must not appear in any file in the repository.
3. **Client confidentiality.** Affine's gaming client and Financial Fabric's US investment clients are not named in the CV. Do not add client names.
4. **Years of experience.** Display as "7+" exactly as the CV states, not as a calculated number.
5. **Typographical fixes.** The CV contains minor typos ("90%.ss", "stakeholderdriven", "realtime", "Engineered enterprise 50+ Power BI reports"). These are corrected in the portfolio content without changing meaning.

### 2.5 Information not in the CV (omit, do not invent)

Profile photo, grades or CGPA, testimonials, blog posts, awards, individual certification credential URLs, company websites, and any live link for the professional case studies. The site must not show placeholders for any of these.

---

## 3. Project objectives

1. Present Anurag Sarkar as an experienced BI and analytics professional to hiring audiences within the first screen.
2. Make the most credible evidence easy to find: quantified outcomes, tooling depth, and two live, working ML applications.
3. Provide direct routes to contact: email, LinkedIn, GitHub.
4. Keep content accurate and maintainable by storing all of it in one typed data file.
5. Serve as a beginner-level mini project that demonstrates a clean React + TypeScript + Tailwind workflow, basic tests and a Vercel deployment.

Success criteria: the site builds without errors, passes lint and tests, renders correctly at mobile, tablet and desktop widths, every link goes to a real destination from the CV, and it is live on a Vercel URL that the owner verifies manually.

---

## 4. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Single-page layout with sections: Hero, About, Experience, Skills, Projects, Education & Certifications, Contact, Footer. |
| FR-02 | Sticky header with initials logo ("AS"), navigation links, and an accessible mobile menu. |
| FR-03 | Smooth scrolling to sections from nav and hero buttons, respecting `prefers-reduced-motion`. |
| FR-04 | Hero shows full name, designation, tagline, short introduction, "7+ years" experience figure, and buttons: View Projects, Contact Me, Download CV (conditional). |
| FR-05 | About shows the professional summary, business domain expertise (asset management, gaming) and career highlights. |
| FR-06 | Experience is a reverse-chronological timeline with company, location, role, dates, responsibilities and achievements. |
| FR-07 | Skills are grouped into five categories as badges. No percentages, bars or ratings. |
| FR-08 | Projects are cards with title, business problem, solution, tech stack, impact, metrics and optional GitHub/live links. |
| FR-09 | Education and Certifications list two degrees and one certification. |
| FR-10 | Contact lists email (if enabled), LinkedIn, GitHub and the existing online portfolio. No form. |
| FR-11 | Footer shows full name, copyright with the current year, professional links and section navigation. |
| FR-12 | Download CV button is rendered only when `resume.enabled` is `true`, and links to `/resume.pdf`. |
| FR-13 | Project link buttons render only when the corresponding URL exists. |
| FR-14 | External links open in a new tab with `rel="noopener noreferrer"`. |
| FR-15 | All content is read from `src/data/portfolio.ts`; components contain no hard-coded professional facts. |

---

## 5. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | **Accessibility:** semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, ordered headings, visible focus rings, a skip-to-content link, `aria-label`s on icon-only buttons, `aria-expanded` and `aria-controls` on the mobile menu toggle, colour contrast of at least WCAG AA for body text. |
| NFR-02 | **Responsive:** works from 320px to 1920px wide. Tested at 375px, 768px and 1280px. |
| NFR-03 | **Performance:** no external images, no web fonts, no runtime third-party requests. Icons are inline SVG via Lucide React. |
| NFR-04 | **Motion:** only subtle hover and focus transitions. Smooth scrolling disabled under `prefers-reduced-motion: reduce`. |
| NFR-05 | **Maintainability:** strict TypeScript, no `any`, small reusable components, content separated from presentation. |
| NFR-06 | **Security and privacy:** no secrets, no `.env` files needed, no phone number, no home address, no private CV in the repository. |
| NFR-07 | **Dependencies:** minimal. Only those listed in Section 6. |
| NFR-08 | **Browser support:** latest versions of Chrome, Edge, Firefox and Safari. |
| NFR-09 | **SEO basics:** meaningful `<title>`, meta description, `lang="en"`, theme colour. No analytics. |

---

## 6. Technology stack with compatible versions

### 6.1 Runtime and tools

| Tool | Version | Note |
|---|---|---|
| Node.js | 22 LTS (currently 22.24.0) | Approved implementation environment; satisfies Vite 5 requirements. |
| npm | Bundled with Node | Use npm only; do not mix with yarn or pnpm. |
| Git | Current stable | |
| VS Code + GitHub Copilot (Agent Mode) | Current | |

### 6.2 Dependency baseline

The approved baseline uses React 18, Vite 7, Vitest 5, Tailwind 3 and ESLint 9 after T01 dependency compatibility and security validation. Vite/Vitest are at the patched 7/5 generations because the original Vite 5/Vitest 2 baseline had published critical/moderate advisories affecting its dev-tool dependency chain. The remaining baseline stays on its original major generations.

| Package | Pinned range | Purpose |
|---|---|---|
| react, react-dom | ~18.3.1 | UI library |
| typescript | ~5.6.x | Type checking |
| vite | ^7.3.x | Build tool and dev server; approved security-driven correction |
| @vitejs/plugin-react | ^5.1.x | React support for Vite |
| tailwindcss | ^3.4.x | Styling |
| postcss, autoprefixer | ^8.4.x, ^10.4.x | Required by Tailwind 3 |
| lucide-react | 0.468.0 | Icons; exact approved version subject to compatibility and security validation |
| vitest | ^5.1.x | Test runner; approved security-driven correction |
| jsdom | ^25.x | Test DOM environment |
| @testing-library/react | ^16.x | Component testing |
| @testing-library/dom | Compatible peer for @testing-library/react | Explicit DOM testing dependency |
| @testing-library/jest-dom | ^6.x | DOM assertions |
| @testing-library/user-event | ^14.x | Interaction testing |
| eslint | ^9.x | Linting |
| typescript-eslint | ^8.x | TypeScript lint rules |
| eslint-plugin-react-hooks, eslint-plugin-react-refresh | Versions shipped with the Vite `react-ts` template | Lint rules |
| @types/react, @types/react-dom | ^18.3.x | Types |

### 6.3 Version-safety rules for Copilot

1. Scaffold with the official Vite `react-ts` template, then pin the versions above.
2. After `npm install`, run `npm ls` and `npm outdated`. Report any peer-dependency warnings.
3. Do **not** upgrade any major version (React 19, Vite 6+, Tailwind 4, Vitest 3+) unless the owner approves in writing.
4. Do not add any package that is not listed in Section 6.2 without asking.
5. Commit `package-lock.json`.

### 6.4 Required npm scripts

| Script | Command intent |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check with `tsc -b`, then `vite build` |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Run Vitest once (`vitest run`) |
| `npm run preview` | Serve the production build locally (supporting script) |
| `npm run test:watch` | Vitest in watch mode (supporting script) |

---

## 7. UI and design specification

### 7.1 Visual direction

Dark navy background, blue accents, minimal and modern, generous spacing, restrained motion.

### 7.2 Design tokens (define in `tailwind.config.js` under `theme.extend.colors`)

| Token | Hex | Use |
|---|---|---|
| `navy-950` | #070D1A | Footer, deepest background |
| `navy-900` | #0B1220 | Page background |
| `navy-800` | #111B2E | Cards, header background |
| `navy-700` | #1B2A45 | Borders, dividers |
| `accent-500` | #3B82F6 | Primary buttons, active links |
| `accent-400` | #60A5FA | Link hover, highlights, icons |
| `ink-100` | #E2E8F0 | Primary text |
| `ink-300` | #94A3B8 | Secondary text |
| `ink-500` | #64748B | Tertiary text (large text only) |

Contrast guidance: `ink-100` and `ink-300` on `navy-900` and `navy-800` meet AA. Use `ink-500` only for non-essential or large text. Text on `accent-500` buttons should be white or `navy-950`; Copilot must check contrast and adjust if needed.

### 7.3 Typography

System font stack only (no external fonts): `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Monospace stack for small technical labels where useful.

| Element | Mobile | Desktop |
|---|---|---|
| Hero name (`h1`) | 36px, bold | 60px, bold |
| Section heading (`h2`) | 28px, semibold | 36px, semibold |
| Card title (`h3`) | 18–20px, semibold | 20px, semibold |
| Body | 16px, line-height 1.6–1.7 | 16–18px |
| Badge / caption | 12–14px | 14px |

### 7.4 Layout

- Content container: `max-w-6xl`, horizontal padding 16px (mobile), 24px (tablet), 32px (desktop).
- Section vertical padding: 64px mobile, 96px desktop.
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280).
- Section header pattern: small blue eyebrow label, `h2`, optional one-line intro.
- Sticky header height about 64px; sections use `scroll-margin-top` so headings are not hidden under it.

### 7.5 Components and states

| Component | Specification |
|---|---|
| Header | Fixed to top, translucent navy with a bottom border, initials logo left, links right on `md+`, hamburger button below `md`. |
| Buttons | Primary (filled blue), Secondary (outlined blue). Rounded-lg, 44px minimum touch height, visible focus ring. |
| Cards | `navy-800` background, 1px `navy-700` border, rounded-xl, hover: border moves to blue and the card lifts by 2px at most. |
| Badges | Pill shape, `navy-700` background, `ink-100` text, no percentages. |
| Timeline | Vertical line on the left with dot markers on mobile, same pattern on desktop with wider content. |
| Links | Blue-400, underline on hover and focus. |

### 7.6 Motion

Allowed: colour, border and shadow transitions of 150–200ms; a 2px card lift on hover; smooth in-page scroll. Not allowed: parallax, scroll-triggered reveals, typing effects, carousels, particle backgrounds, auto-playing anything.

### 7.7 Hero composition (content order)

1. Eyebrow: "Senior BI & Data Analyst" (optional small availability badge from `personal.availability`)
2. `h1`: Anurag Sarkar
3. Tagline
4. Short introduction (2–3 sentences)
5. Stat strip: "7+ Years of experience" and up to three CV-backed stats (see Section 12.2)
6. Buttons: View Projects, Contact Me, Download CV (conditional)

---

## 8. Application architecture

### 8.1 Pattern

A static, client-rendered single-page application. One `App` component composes section components. Every section component receives its content through props taken from `portfolio.ts`, or imports it directly at the section level (choose one convention in T02 and apply it everywhere; prefer props from `App` for easier testing).

```
portfolio.ts (typed content)
        |
      App.tsx
        |
 +------+---------------------------------------------+
 | Header | Hero | About | Experience | Skills | ...  | Footer
 +--------+------+-------+------------+--------+------+--------
        shared UI: Section, Container, Button, Badge, Card, ExternalLink
```

### 8.2 Key decisions

| Decision | Choice | Reason |
|---|---|---|
| Routing | None; anchor links | Single page, no router dependency. |
| State | Local React state only (mobile menu open/closed, active section) | No global state library needed. |
| Active nav highlighting | Optional; `IntersectionObserver` inside one custom hook | Native API, no dependency. Skip if it complicates T02. |
| Styling | Tailwind utility classes plus a few CSS rules in `index.css` | No CSS-in-JS. |
| Content | Typed constants in `src/data/portfolio.ts` | Single source, type-checked. |
| Icons | Lucide React | Inline SVG, tree-shakeable. |
| Resume | `public/resume.pdf` plus `resume.enabled` flag | Reliable on any static host. |
| Section IDs | `about`, `experience`, `skills`, `projects`, `education`, `contact` | Used by nav and footer. |

### 8.3 Data flow

Content (typed constants) goes to `App`, which passes slices to each section. Sections never fetch data. Nothing is sent anywhere.

---

## 9. Component responsibilities

| Component | File | Responsibility |
|---|---|---|
| `App` | `src/App.tsx` | Compose layout; pass data to sections. |
| `Header` | `src/components/layout/Header.tsx` | Logo, desktop nav, mobile menu toggle and panel, close-on-link-click, close-on-Escape. |
| `Footer` | `src/components/layout/Footer.tsx` | Name, dynamic year copyright, professional links, section nav. |
| `SkipLink` | `src/components/layout/SkipLink.tsx` | "Skip to main content" link. |
| `Hero` | `src/components/sections/Hero.tsx` | Identity, tagline, intro, stats, call-to-action buttons. |
| `About` | `src/components/sections/About.tsx` | Summary, domain expertise, highlights. |
| `Experience` | `src/components/sections/Experience.tsx` | Timeline; maps `experience[]` to `ExperienceItem`. |
| `Skills` | `src/components/sections/Skills.tsx` | Category groups of badges. |
| `Projects` | `src/components/sections/Projects.tsx` | Maps `projects[]` to `ProjectCard`. |
| `EducationCertifications` | `src/components/sections/EducationCertifications.tsx` | Degrees and certification. |
| `Contact` | `src/components/sections/Contact.tsx` | Contact link cards. |
| `Section` | `src/components/ui/Section.tsx` | Wrapper with `id`, heading, eyebrow, spacing, `scroll-margin-top`. |
| `Container` | `src/components/ui/Container.tsx` | Max-width and padding. |
| `Button` | `src/components/ui/Button.tsx` | Primary/secondary; renders `a` or `button`. |
| `Badge` | `src/components/ui/Badge.tsx` | Pill label. |
| `Card` | `src/components/ui/Card.tsx` | Surface with hover state. |
| `ExternalLink` | `src/components/ui/ExternalLink.tsx` | Adds `target`, `rel` and an accessible "opens in new tab" hint. |
| `ExperienceItem`, `ProjectCard`, `SkillGroup`, `StatItem` | `src/components/...` | Small presentational pieces used by sections. |
| `useActiveSection` (optional) | `src/hooks/useActiveSection.ts` | Track visible section for nav highlighting. |

---

## 10. Folder structure

```
portfolio/
├─ .github/
│  └─ copilot-instructions.md
├─ public/
│  ├─ favicon.svg
│  └─ resume.pdf                 (added by owner later; sanitized public CV only)
├─ src/
│  ├─ components/
│  │  ├─ layout/    Header, Footer, SkipLink
│  │  ├─ sections/  Hero, About, Experience, Skills, Projects, EducationCertifications, Contact
│  │  └─ ui/        Section, Container, Button, Badge, Card, ExternalLink
│  ├─ data/
│  │  └─ portfolio.ts
│  ├─ hooks/        (optional) useActiveSection.ts
│  ├─ test/
│  │  └─ setup.ts
│  ├─ types/
│  │  └─ portfolio.ts            (interfaces; data file imports from here)
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css
├─ docs/
│  └─ implementation-log.md
├─ index.html
├─ eslint.config.js
├─ postcss.config.js
├─ tailwind.config.js
├─ tsconfig.json / tsconfig.app.json / tsconfig.node.json
├─ vite.config.ts
├─ .gitignore
├─ package.json
└─ README.md
```

Tests live beside the files they test as `*.test.tsx`.

The original CV is stored **outside** this folder, for example `C:\Users\<you>\Documents\Private\resume_Anurag_Sarkar.pdf`.

---

## 11. TypeScript data model

Place these interfaces in `src/types/portfolio.ts`. The names are fixed so the tasks and tests can refer to them. Copilot may add `readonly` modifiers and small helper types but must not rename or remove fields.

```ts
export interface PersonalInfo {
  fullName: string;
  initials: string;
  designation: string;
  tagline: string;
  shortIntro: string;
  summary: string;
  location: string;                 // city level only
  yearsOfExperience: string;        // "7+" exactly as in the CV
  availability?: string;
  currentFocus?: string;
  domainExpertise: DomainExpertise[];
  highlights: Highlight[];
  heroStats: Stat[];
}

export interface DomainExpertise {
  title: string;
  description: string;
}

export interface Highlight {
  label: string;                    // e.g. "$450M+"
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  roleNote?: string;                // e.g. promotion note
  startDate: string;                // display text, e.g. "June 2025"
  endDate: string;                  // "Present" or display text
  summary?: string;
  responsibilities: string[];
  achievements: Achievement[];
}

export interface Achievement {
  text: string;
  metric?: string;                  // only if present in the CV
}

export type SkillCategoryId =
  | 'bi-visualization'
  | 'data-engineering-automation'
  | 'cloud-databases'
  | 'programming-analytics'
  | 'emerging-technologies';

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description?: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;                 // e.g. "Machine Learning"
  type: 'personal' | 'professional';
  businessProblem: string;
  solution: string;
  techStack: string[];
  businessImpact: string;
  achievements: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startYear: string;
  endYear: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export type ContactLinkType = 'email' | 'linkedin' | 'github' | 'portfolio';

export interface ContactLink {
  type: ContactLinkType;
  label: string;
  url: string;                      // mailto: for email
  displayValue: string;
}

export interface ResumeConfig {
  enabled: boolean;                 // false until public/resume.pdf exists
  path: string;                     // "/resume.pdf"
  fileName: string;                 // download name
}

export interface NavItem {
  label: string;
  href: string;                     // "#about"
}

export interface PortfolioData {
  personal: PersonalInfo;
  navigation: NavItem[];
  experience: Experience[];         // reverse chronological
  skills: SkillCategory[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  contacts: ContactLink[];
  resume: ResumeConfig;
  showEmailPublicly: boolean;
}
```

---

## 12. Complete CV-derived portfolio content

This section is the content that goes into `src/data/portfolio.ts`. Copilot must use it as written. Wording is edited for web presentation; facts and numbers are unchanged from the CV.

### 12.1 Personal information

| Field | Value |
|---|---|
| fullName | Anurag Sarkar |
| initials | AS |
| designation | Senior BI & Data Analyst |
| tagline | Turning complex data into trusted, decision-ready analytics. |
| location | Bengaluru, India |
| yearsOfExperience | 7+ |
| availability | Available for immediate joining · Open to Business Analyst, Data Analyst and BI roles |
| currentFocus | Currently expanding knowledge in Deep Learning and Generative AI (LangChain, LangGraph, RAG). |
| shortIntro | I design enterprise Power BI dashboards, data models and automated reporting for asset management and gaming teams. My work spans SQL-driven data modelling, analytics automation and KPI development that supports stakeholder decisions. |

**summary (About section)**

> Senior BI and Data Analytics professional with 7+ years of experience designing enterprise Power BI dashboards, data models, automated reporting and business intelligence solutions across asset management and gaming. Advanced expertise in SQL, Power BI, DAX, Power Query, Python, ETL/ELT and data modelling, with strong capabilities in data visualisation, analytics automation, KPI development and stakeholder-driven decision support. Delivered analytics solutions supporting $450M+ in investment operations and tens of millions of customer accounts.

**heroStats** (use these four)

| value | label |
|---|---|
| 7+ | Years of experience |
| $450M+ | AUM supported by portfolio analytics |
| 50+ | Enterprise Power BI reports delivered |
| 39M+ | Gaming accounts modelled |

**domainExpertise**

| title | description |
|---|---|
| Asset Management | Portfolio intelligence, intraday P&L monitoring and risk-response analytics for Portfolio Managers and investment teams, built at Financial Fabric LLC. |
| Gaming | Customer analytics for gaming platforms, including upgrade propensity modelling, behavioural segmentation and marketing optimisation, built at Affine Analytics. |

**highlights** (About section "Career highlights")

| label | description |
|---|---|
| $450M+ | Built a portfolio intelligence platform for a management team overseeing more than $450M in AUM. |
| 47% | Reduced customer acquisition cost from $18.52 to $9.90 while maintaining overall revenue performance. |
| 50+ | Engineered more than 50 enterprise Power BI reports, improving reporting efficiency by 90%. |
| 90% | Eliminated 90% of manual reporting effort with SQL assets and Power Automate workflows, while maintaining 100% production data accuracy. |
| 6 | Mentored six analysts, increasing their proficiency by 40% and reducing errors by 50%. |
| 2019 | Promoted from Associate Data Analyst to Senior Data Analyst at Financial Fabric LLC. |

### 12.2 Navigation

About (#about), Experience (#experience), Skills (#skills), Projects (#projects), Education (#education), Contact (#contact).

### 12.3 Professional experience (reverse chronological)

#### Experience 1 — id `affine-analytics`

| Field | Value |
|---|---|
| company | Affine Analytics |
| location | Bengaluru, India |
| role | Senior Associate – Business Analyst |
| startDate / endDate | June 2025 / Present |

**Responsibilities**

- Build and maintain enterprise Power BI reports using Power BI Desktop, Power Query, Query Folding, Incremental Refresh and Deployment Pipelines.
- Collaborate with clients and the Data Engineering team on fact-dimension modelling, table relationships and SQL-based data validation.
- Configure Power BI parameters to automate database connections across Dev, Test, UAT and Prod environments, and use DAX-driven what-if parameters for dynamic KPI simulations.
- Publish enterprise Power BI Apps with audience-based access, Row Level Security (RLS) and centralised navigation.
- Apply machine learning and behavioural analytics to gaming customer data to support marketing and retention decisions.

**Achievements**

| text | metric |
|---|---|
| Engineered 50+ enterprise Power BI reports, collaborating on fact-dimension modelling and SQL-based validation to improve reporting efficiency. | 90% efficiency improvement |
| Automated database connections across 4 environments (Dev/Test/UAT/Prod) with Power BI parameters and added DAX-driven what-if parameters, reducing manual deployment effort. | 70% less deployment effort |
| Published Power BI Apps with audience-based access controls, RLS and centralised navigation, reducing report distribution and access management effort while enabling secure analytics consumption. | 60% less access-management effort |
| Modelled upgrade propensity across 39M+ gaming accounts using a 90-threshold sensitivity precision framework, identifying and prioritising true upgraders for targeted marketing. | 57% of true upgraders identified |
| Segmented 5M+ customer accounts using behavioural analytics and found two high-value clusters that supported retention and content prioritisation. | 25% of accounts = 65% of platform revenue |
| Optimised targeted marketing by excluding low-propensity customers, reducing customer acquisition cost while maintaining overall revenue performance. | 62.5% excluded; CAC down 47% ($18.52 to $9.90) |

#### Experience 2 — id `financial-fabric`

| Field | Value |
|---|---|
| company | Financial Fabric LLC |
| location | Kolkata, India |
| role | Senior Data Analyst |
| roleNote | Promoted from Associate Data Analyst (joined October 2019) |
| startDate / endDate | October 2019 / June 2025 |

**Responsibilities**

- Led development of a portfolio intelligence platform for a management team overseeing $450M+ in AUM and multiple Portfolio Managers.
- Integrated 10+ data sources with Python and SQL using fact and dimension layers, referential integrity and data lineage.
- Built Power BI dashboards with DAX, Power Query, KQL, RLS and Incremental Refresh for Portfolio Managers.
- Collaborated with US investment clients on KPI definitions and data model design.
- Mentored analysts on data modelling and reporting practices.

**Achievements**

| text | metric |
|---|---|
| Delivered 20+ Power BI dashboards for 10+ Portfolio Managers and optimised ETL pipelines. | 70% lower data retrieval latency; 80% less preparation effort |
| Automated near-real-time intraday P&L monitoring using Azure Data Explorer, Azure Blob Storage, Power Automate and Power BI. | 70% less monitoring effort; 40% faster intraday risk response |
| Developed 50+ SQL assets and Power Automate workflows while maintaining production data accuracy. | 90% of manual reporting eliminated; 100% production data accuracy |
| Worked with US investment clients on KPI definitions and data model design. | 25% improvement in model accuracy |
| Mentored 6 analysts. | 40% higher proficiency; 50% fewer errors |

### 12.4 Technical skills

Skill names must be shown as in the CV.

| Category (id) | Title | Skills |
|---|---|---|
| `bi-visualization` | BI & Visualization | Power BI Desktop & Service, Power BI Apps, DAX, Power Query, Query Folding, Deployment Pipelines, Row Level Security (RLS), What-If & Field Parameters, Incremental Refresh, KQL |
| `data-engineering-automation` | Data Engineering & Automation | Advanced SQL, Data Modelling, Star Schema, ETL/ELT, Data Warehousing, Data Validation, Power Automate, Azure Blob Storage |
| `cloud-databases` | Cloud & Databases | Snowflake, Amazon Redshift, SQL Server, Azure Data Explorer, MySQL |
| `programming-analytics` | Programming & Analytics | Python (pandas, NumPy, scikit-learn), Logistic Regression, K-Means Clustering, Demand Forecasting, Predictive Analytics |
| `emerging-technologies` | Currently Learning | Deep Learning, Generative AI, Large Language Models (LLMs), LangChain, LangGraph, Retrieval-Augmented Generation (RAG) |

The "Currently Learning" category should carry a short visual note so visitors do not read it as established production experience.

### 12.5 Featured projects

Five cards, in this order. Cards 1 and 2 are the owner's personal ML projects with links taken from the CV. Cards 3–5 are anonymised professional case studies derived from the Experience section; they have **no links** and must not show link buttons.

#### Project 1 — Loan Approval & Credit Risk Prediction (`loan-approval`)

| Field | Value |
|---|---|
| category | Machine Learning |
| type | personal |
| businessProblem | Lenders need a consistent way to assess credit risk, decide on loan approval, and estimate the loan amount and EMI an applicant is eligible for. |
| solution | A two-stage machine learning solution that combines classification and regression to predict loan approval, eligible loan amount and EMI, delivered through an interactive Streamlit application with credit risk assessment, approval probability, eligibility estimation and EMI calculation. |
| techStack | Python, Pandas, Scikit-learn, XGBoost, Streamlit |
| businessImpact | Gives a single, interactive view of approval likelihood, eligible amount and EMI for a loan applicant, supporting faster and more consistent credit assessment. |
| achievements | 0.996 ROC-AUC for loan classification; 0.9984 R² for loan amount prediction; models tuned through feature engineering and hyperparameter optimisation |
| githubUrl | https://github.com/AnuragS73/2-Stage-Loan-Approval-System |
| liveUrl | https://2-stage-loan-approval-system-anurags73.streamlit.app/ |

#### Project 2 — Telecom Customer Churn Prediction (`telecom-churn`)

| Field | Value |
|---|---|
| category | Predictive Analytics & Machine Learning |
| type | personal |
| businessProblem | Telecom providers need to identify customers likely to leave so that retention efforts can be targeted. |
| solution | An end-to-end classification pipeline covering exploratory data analysis, preprocessing and feature engineering, with probability-based churn scoring and custom threshold optimisation to segment customers into high-risk and low-risk groups. Published as an interactive Streamlit app for real-time predictions. |
| techStack | Python, Pandas, NumPy, Scikit-learn, Streamlit |
| businessImpact | Supports targeted retention strategies through customer risk classification and probability-based decision support. |
| achievements | End-to-end pipeline; custom threshold optimisation; real-time predictions in a published app |
| githubUrl | https://github.com/AnuragS73/customer_churn |
| liveUrl | https://customerchurn-anurags73.streamlit.app/ |

Note: the CV states no numerical performance metrics for this project. None may be added.

#### Project 3 — Gaming Customer Upgrade Propensity & Marketing Optimisation (`gaming-propensity`)

| Field | Value |
|---|---|
| category | Customer Analytics |
| type | professional (Affine Analytics, client confidential) |
| businessProblem | Marketing efforts needed to target gaming customers most likely to upgrade without hurting revenue. |
| solution | Modelled upgrade propensity across 39M+ accounts using a 90-threshold sensitivity precision framework, segmented 5M+ accounts with behavioural analytics, and excluded low-propensity customers from targeted campaigns. |
| techStack | Python, SQL, Power BI |
| businessImpact | Targeted marketing became more cost-efficient and retention and content prioritisation were supported. |
| achievements | 57% of true upgraders identified; two clusters = 25% of accounts and 65% of platform revenue; 62.5% of low-propensity customers excluded; CAC down 47% ($18.52 to $9.90) with overall revenue maintained |

The CV does not list tools for this specific engagement. Use only the tools the Affine experience names (Python, SQL, Power BI); do not add others.

#### Project 4 — Portfolio Intelligence Platform (`portfolio-intelligence`)

| Field | Value |
|---|---|
| category | Business Intelligence |
| type | professional (Financial Fabric LLC, client confidential) |
| businessProblem | A management team overseeing $450M+ in AUM and several Portfolio Managers needed a reliable, unified view across many data sources. |
| solution | Integrated 10+ data sources through Python and SQL into fact and dimension layers with referential integrity and data lineage, and delivered 20+ Power BI dashboards using DAX, Power Query, KQL, RLS and Incremental Refresh. |
| techStack | Python, SQL, Power BI, DAX, Power Query, KQL |
| businessImpact | Faster data access and lower preparation effort for Portfolio Managers. |
| achievements | 20+ dashboards for 10+ Portfolio Managers; data retrieval latency down 70%; preparation effort down 80% |

#### Project 5 — Near-Real-Time Intraday P&L Monitoring (`intraday-pnl`)

| Field | Value |
|---|---|
| category | Analytics Automation |
| type | professional (Financial Fabric LLC, client confidential) |
| businessProblem | Intraday profit and loss monitoring required substantial manual effort, which slowed the response to risk. |
| solution | Automated near-real-time monitoring using Azure Data Explorer, Azure Blob Storage, Power Automate and Power BI. |
| techStack | Azure Data Explorer, Azure Blob Storage, Power Automate, Power BI |
| businessImpact | Less monitoring effort and faster intraday risk response. |
| achievements | Monitoring effort down 70%; intraday risk-response time improved by 40% |

Project 3 uses the approved grammatical wording "needed to target" and Project 5 uses "required substantial manual effort". The factual meaning is unchanged.

### 12.6 Education

| id | degree | field | institution | years |
|---|---|---|---|---|
| `msc-economics` | MSc | Economics | University of Calcutta | 2017 – 2019 |
| `bsc-economics` | BSc (Hons) | Economics | Seth Anandram Jaipuria College | 2014 – 2017 |

Display in reverse chronological order. No grades are shown because the CV does not include them.

### 12.7 Certifications

| id | title | issuer | date |
|---|---|---|---|
| `ds-ml-cert` | Advanced Certification in Data Science & Machine Learning | E&ICT Academy, IIT Guwahati · Accredian | September 2024 |

### 12.8 Contact links

| type | label | url | displayValue |
|---|---|---|---|
| email | Email | mailto:sarkaranurag73@outlook.com | sarkaranurag73@outlook.com |
| linkedin | LinkedIn | https://www.linkedin.com/in/anusarsarkar73/ | linkedin.com/in/anusarsarkar73 |
| github | GitHub | https://github.com/AnuragS73 | github.com/AnuragS73 |
| portfolio | Online Portfolio | https://anurag-sarkar-bidata-z05r1gx.gamma.site/ | Existing portfolio site |

Show the email entry only when `showEmailPublicly` is `true`. Public email display is currently disabled by setting `showEmailPublicly` to `false` and will remain disabled until separately approved. The phone number is never shown.

### 12.9 Resume configuration

| Field | Value |
|---|---|
| enabled | `false` initially. Set to `true` only after the sanitized `public/resume.pdf` is added in T04 or later. |
| path | /resume.pdf |
| fileName | Anurag_Sarkar_Resume.pdf |

### 12.10 SEO and metadata

| Field | Value |
|---|---|
| Page title | Anurag Sarkar — Senior BI & Data Analyst |
| Meta description | Portfolio of Anurag Sarkar, a Senior BI & Data Analyst with 7+ years of experience in Power BI, SQL, data modelling and analytics automation across asset management and gaming. |

### 12.11 How to prepare the sanitized public CV (owner action, manual)

1. Make a copy of the original CV.
2. Remove the phone number from the header.
3. Re-check that no residential address or confidential client name is present (the current CV has none visible, but confirm).
4. Export as PDF and name it `resume.pdf`.
5. Keep the original outside the repository. Place only the sanitized file in `public/resume.pdf`.

---

## 13. Five implementation tasks

Global rules for all tasks:

- Complete only the current task. Do not start the next one.
- Run all validation commands listed for the task and report the output honestly, including failures.
- Stop and wait for the owner's written approval ("Approved, proceed to T0X") before continuing.
- Do not invent content. Use Section 12 verbatim.
- Do not add dependencies beyond Section 6.2.

Task dependencies: T01 → T02 → T03 → T04 → T05.

---

### T01 — Project scaffolding, dependency installation, development configuration and GitHub Copilot instructions

**Task ID:** T01

**Objective:** Create a working, empty, strictly-typed Vite + React + TypeScript + Tailwind project with linting, testing and scripts configured, plus the Copilot instructions file.

**Dependencies:** None. Prerequisites on the owner's machine: Node.js 22, Git, VS Code with GitHub Copilot (Section 18.1).

**Files to create or modify**

- `package.json`, `package-lock.json`
- `vite.config.ts` (including Vitest config: jsdom, globals, setup file)
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` (strict mode)
- `eslint.config.js`
- `tailwind.config.js`, `postcss.config.js`
- `index.html` (title, meta description, `lang`, favicon link, theme colour)
- `src/main.tsx`, `src/App.tsx` (placeholder heading only), `src/index.css` (Tailwind directives, base styles)
- `src/test/setup.ts`, `src/App.test.tsx` (one smoke test)
- `public/favicon.svg`
- `.gitignore`
- `.github/copilot-instructions.md` (content from Section 15)
- `docs/implementation-log.md` (from Section 20)
- `README.md` (short placeholder)

**Detailed implementation instructions**

1. Scaffold in the current empty folder using the Vite `react-ts` template.
2. Pin dependencies to the Section 6.2 baseline. Run `npm install`.
3. Remove template demo files (logos, `App.css`, sample counter).
4. Install and configure Tailwind CSS 3 with PostCSS; set `content` to `./index.html` and `./src/**/*.{ts,tsx}`.
5. Add design tokens from Section 7.2 to `theme.extend.colors`, and the system font stack to `fontFamily.sans`.
6. In `index.css`: Tailwind directives; `html { scroll-behavior: smooth }` wrapped so it is disabled under `prefers-reduced-motion: reduce`; body background `navy-900`, text `ink-100`; visible focus ring style.
7. Enable TypeScript `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`.
8. Configure ESLint 9 flat config with typescript-eslint, react-hooks and react-refresh.
9. Install Vitest, jsdom and Testing Library; add `src/test/setup.ts` importing jest-dom matchers.
10. Set npm scripts exactly as in Section 6.4.
11. Add `.gitignore` entries: `node_modules`, `dist`, `.env*`, `*.log`, `.vercel`, `private/`, `*.private.pdf`, `coverage`. Note: `public/resume.pdf` must **not** be ignored.
12. Create `.github/copilot-instructions.md` using Section 15 exactly.
13. Create `docs/implementation-log.md` from Section 20 and add the T01 entry.
14. Run `npm ls` and `npm outdated`; record any peer warnings in the log.

**Acceptance criteria**

- [ ] `npm run dev` starts and shows a placeholder page with the dark navy background.
- [ ] `npm run build`, `npm run lint` and `npm run test` all exit with code 0.
- [ ] TypeScript strict mode is on.
- [ ] Tailwind classes visibly work (background and text colours).
- [ ] Only packages from Section 6.2 are installed.
- [ ] `.github/copilot-instructions.md` matches Section 15.
- [ ] No `.env` files, secrets, phone number or CV file exist in the repo.
- [ ] Implementation log contains an honest T01 entry.

**Validation commands (PowerShell)**

```powershell
npm install
npm ls --depth=0
npm run lint
npm run test
npm run build
npm run dev
```

**Suggested commit message:** `chore: scaffold Vite React TypeScript project with Tailwind, ESLint, Vitest and Copilot instructions`

---

### T02 — Centralized portfolio data, application layout, Header and Hero components

**Task ID:** T02

**Objective:** Create the typed data layer, shared UI building blocks, page layout, Header and Hero.

**Dependencies:** T01 approved.

**Files to create or modify**

- `src/types/portfolio.ts` (Section 11)
- `src/data/portfolio.ts` (**full** content from Section 12, including all later sections so T03 and T04 need not touch data)
- `src/components/ui/Container.tsx`, `Section.tsx`, `Button.tsx`, `Badge.tsx`, `Card.tsx`, `ExternalLink.tsx`
- `src/components/layout/Header.tsx`, `SkipLink.tsx`
- `src/components/sections/Hero.tsx`
- `src/App.tsx`
- `src/index.css` (only if needed)
- Tests: `src/data/portfolio.test.ts`, `src/components/layout/Header.test.tsx`, `src/components/sections/Hero.test.tsx`
- `docs/implementation-log.md`

**Detailed implementation instructions**

1. Create interfaces exactly as in Section 11.
2. Create `portfolio.ts` exporting one typed `portfolio` constant of type `PortfolioData`, populated from Section 12. Set `resume.enabled` to `false` and `showEmailPublicly` to `false`.
3. Build the reusable UI components in Section 9 with typed props, accessible markup and Tailwind classes using the design tokens.
4. `Header`: sticky, translucent, initials logo linking to `#top`, desktop nav from `portfolio.navigation`, mobile hamburger (Lucide `Menu`/`X`) with `aria-expanded`, `aria-controls`, `aria-label`; closes on link click and on Escape; focus remains manageable by keyboard.
5. `SkipLink` as the first focusable element, targeting `#main`.
6. `Hero`: content order from Section 7.7; stats from `heroStats`; View Projects → `#projects`; Contact Me → `#contact`; Download CV button rendered only when `resume.enabled` is `true`, using a Lucide `Download` icon, `href` = `resume.path`, `download` attribute = `resume.fileName`.
7. `App`: SkipLink, Header, `<main id="main">` containing Hero and temporary empty anchors/placeholders for later sections so nav links do not break (placeholders must be clearly labelled "Coming in T03/T04" and are removed later).
8. Use a single data convention: `App` imports `portfolio` and passes slices as props.
9. Write tests: data integrity (no empty required strings; experience in reverse chronological order; every project URL begins with `https://`; resume disabled by default; no `phone`-like field exists); Header renders all nav items and toggles the mobile menu; Hero shows name, designation and both buttons, and hides Download CV when disabled.
10. Update the implementation log.

**Acceptance criteria**

- [ ] Types match Section 11 and the data file type-checks against `PortfolioData`.
- [ ] Every figure and link in `portfolio.ts` matches Section 12 (reviewer spot-check).
- [ ] No professional facts are hard-coded in components.
- [ ] Header is sticky and the mobile menu works by mouse and keyboard.
- [ ] Hero renders correctly at 375px, 768px and 1280px.
- [ ] Download CV button is not shown.
- [ ] Lint, tests and build pass.

**Validation commands**

```powershell
npm run lint
npm run test
npm run build
npm run dev
```

Manual: open DevTools device toolbar at 375, 768 and 1280 widths and check Header and Hero.

**Suggested commit message:** `feat: add typed portfolio data, shared UI components, Header and Hero`

---

### T03 — About Me, Professional Experience, Technical Skills, Featured Projects, Education and Certifications

**Task ID:** T03

**Objective:** Implement the five content sections using data from `portfolio.ts`.

**Dependencies:** T02 approved.

**Files to create or modify**

- `src/components/sections/About.tsx`, `Experience.tsx`, `Skills.tsx`, `Projects.tsx`, `EducationCertifications.tsx`
- Small helper components as needed: `ExperienceItem.tsx`, `ProjectCard.tsx`, `SkillGroup.tsx`
- `src/App.tsx` (add the sections; remove the T03 placeholders)
- Tests: `Experience.test.tsx`, `Skills.test.tsx`, `Projects.test.tsx`, `EducationCertifications.test.tsx`
- `docs/implementation-log.md`

**Detailed implementation instructions**

1. **About** (`id="about"`): summary paragraph, domain expertise cards (two), career highlights grid (label as large blue figure, description below). If `currentFocus` exists, show it as a quiet note.
2. **Experience** (`id="experience"`): vertical timeline in the order stored in the data. Each item shows role, `roleNote` if present, company, location, date range, responsibilities (bulleted), and achievements with the metric shown as a highlighted badge beside or beneath the text.
3. **Skills** (`id="skills"`): one group per category with a heading and Badge list. No bars, percentages or star ratings. Visually distinguish "Currently Learning".
4. **Projects** (`id="projects"`): responsive grid (1 column mobile, 2 columns `lg`). Each card shows title, category, a "Personal project" or "Professional case study" label, Business problem, Solution, Impact, achievements list, tech stack badges, and buttons **GitHub** and **Live App** that render only when URLs exist. Use `ExternalLink`. Professional case studies show a note "Client details confidential."
5. **Education & Certifications** (`id="education"`): two columns on `md+`; degrees with institution and years; certification with issuer and date.
6. Use `Section` for every section; one `h2` each; cards for list items.
7. Tests: Experience renders both employers in the correct order; Skills renders each category title and at least one known skill, and contains no `%` text; Projects renders five cards, exactly two GitHub links and two live links, external links have `rel="noopener noreferrer"`, and professional cards have no links; Education renders both degrees and the certification.
8. Update the implementation log.

**Acceptance criteria**

- [ ] All five sections render from data, with no hard-coded facts.
- [ ] Experience is reverse chronological (Affine first).
- [ ] Skill badges only; no proficiency indicators.
- [ ] Project links appear only for Projects 1 and 2 and point to the exact URLs in Section 12.5.
- [ ] Nav links scroll to the correct sections without being hidden by the sticky header.
- [ ] Layout is usable at 375px with no horizontal scrolling.
- [ ] Lint, tests and build pass.

**Validation commands**

```powershell
npm run lint
npm run test
npm run build
npm run dev
```

Manual: click every nav link; open each project link in a new tab.

**Suggested commit message:** `feat: add About, Experience, Skills, Projects and Education sections`

---

### T04 — Contact, Footer, Download CV functionality, responsive layouts and accessibility

**Task ID:** T04

**Objective:** Complete the page, wire the CV download, and polish responsiveness and accessibility.

**Dependencies:** T03 approved. Optional owner action before this task: place the sanitized `resume.pdf` in `public/` (Section 12.11).

**Files to create or modify**

- `src/components/sections/Contact.tsx`
- `src/components/layout/Footer.tsx`
- `src/App.tsx` (add Contact and Footer; remove the remaining placeholders)
- `src/data/portfolio.ts` (only `resume.enabled`, and only if `public/resume.pdf` exists)
- `src/index.css` (focus, reduced motion, `scroll-margin-top` if not already done)
- Any component needing responsive or accessibility fixes
- Tests: `Contact.test.tsx`, `Footer.test.tsx`, `Hero.test.tsx` (extend), `App.test.tsx` (extend)
- `docs/implementation-log.md`

**Detailed implementation instructions**

1. **Contact** (`id="contact"`): short invitation line, then link cards for each entry in `contacts` with a Lucide icon (`Mail`, `Linkedin`, `Github`, `Globe`), label and display value. Hide the email entry when `showEmailPublicly` is `false`. No form, no input fields.
2. **Footer**: full name, "© {current year} Anurag Sarkar. All rights reserved." using `new Date().getFullYear()`, social links, section navigation links.
3. **Download CV**: confirm the Hero button uses `resume.enabled`. If `public/resume.pdf` exists, set `enabled: true` and verify the link; if it does not, leave it `false` and record "CV pending" in the log. Optionally mirror the button in Contact under the same condition.
4. **Responsive review:** go through every section at 320, 375, 768, 1024 and 1280 widths; fix overflow, cramped spacing and wrapping.
5. **Accessibility review:** verify landmarks, heading order, alt/aria text on icon-only elements, keyboard operation of the menu, focus visibility, `aria-label` on footer and header `nav` elements (distinct labels), external-link hints for screen readers, and `prefers-reduced-motion` handling.
6. Ensure the page has exactly one `h1`.
7. Tests: Contact shows LinkedIn and GitHub always, and email only when enabled; no `form` element or text input exists; Footer shows the name, the current year and nav links; Hero shows Download CV only when enabled (test both states by passing props or mocking data); `App` renders `main` and all section IDs.
8. Update the implementation log.

**Acceptance criteria**

- [ ] Contact and Footer render from data; there is no contact form.
- [ ] Download CV hidden when `resume.enabled` is `false`; when `true` and the file exists, the PDF downloads/opens correctly.
- [ ] No horizontal scroll at 320px.
- [ ] Keyboard-only navigation works end to end with visible focus.
- [ ] Single `h1`, logical heading order, landmarks present.
- [ ] No placeholders remain in the UI.
- [ ] Lint, tests and build pass.

**Validation commands**

```powershell
npm run lint
npm run test
npm run build
npm run dev
```

Manual: Tab through the whole page; resize from 320 to 1280; click Download CV (if enabled).

**Suggested commit message:** `feat: add Contact, Footer, CV download, responsive polish and accessibility fixes`

---

### T05 — Automated testing, debugging, documentation and deployment preparation

**Task ID:** T05

**Objective:** Finish test coverage, fix defects, write the README, and prepare the project for GitHub and Vercel.

**Dependencies:** T04 approved.

**Files to create or modify**

- Test files (add missing cases)
- Any source file with a confirmed defect
- `README.md` (full)
- `docs/implementation-log.md`
- `vercel.json` (only if needed; a standard Vite project normally needs none)
- `index.html` (final metadata check)

**Detailed implementation instructions**

1. Run lint, tests and build. Fix failures at their root cause.
2. Add missing tests so that these are covered: data integrity, navigation (items and anchors), mobile menu, project links, conditional Download CV (both states), Contact, Footer, section presence.
3. Add a link-audit test: every external URL in `portfolio.ts` starts with `https://` (or `mailto:` for email) and contains no spaces.
4. Add a privacy test: scan the serialised portfolio data for phone-number patterns (`+91`, digit groups) and fail if found.
5. Run a production smoke test: `npm run build`, `npm run preview`, then check each item in Section 16.5 and record results honestly.
6. Search the repo for secrets or private data (`.env`, tokens, phone number, original CV file name) and report findings.
7. Write `README.md`: purpose, tech stack, prerequisites, setup, scripts, how to edit content in `portfolio.ts`, how to add `public/resume.pdf` and set `resume.enabled`, project structure, deployment summary. Do not include a live URL until the owner supplies one.
8. Confirm `.gitignore` is correct and `public/resume.pdf` is not ignored.
9. Complete the implementation log. Report any known limitations (for example, items that could not be verified).

**Acceptance criteria**

- [ ] `npm run lint`, `npm run test` and `npm run build` pass with no errors.
- [ ] Section 16 test list is covered by automated tests or recorded manual checks.
- [ ] Privacy scan finds no phone number, address, secret or private CV.
- [ ] README is complete and accurate; no invented URLs.
- [ ] Production preview loads and every manual smoke item is recorded as pass, fail or not tested.
- [ ] Implementation log is complete.
- [ ] Project is ready to push to GitHub and import into Vercel.

**Validation commands**

```powershell
npm run lint
npm run test
npm run build
npm run preview
git status
git ls-files | Select-String -Pattern "resume|\.env|private"
```

**Suggested commit message:** `test: complete test coverage, fix defects and add README and deployment preparation`

---

## 14. GitHub Copilot Agent-ready prompts

Paste one prompt at a time into Copilot Agent Mode. Each prompt is self-contained and assumes `.github/copilot-instructions.md` will exist after T01. Section 12 content must be available to Copilot: before T02, place this specification file in the workspace (for example `docs/Project_01_Portfolio_Specification.md`) **only if the repository is private**, or paste Section 12 into the chat alongside the T02 prompt. Remove `docs/Project_01_Portfolio_Specification.md` from the public repository before it is made public if it contains anything you do not want public (it contains no phone number).

### Prompt T01

```text
You are implementing Task T01 of a personal portfolio website for Anurag Sarkar. Work in the current empty workspace folder. Complete ONLY T01. Do not start T02. When done, stop and wait for my written approval.

OBJECTIVE
Create a working, strictly typed Vite + React + TypeScript + Tailwind CSS project with ESLint, Vitest, npm scripts, a favicon, a .gitignore, an implementation log and the GitHub Copilot instructions file.

STACK (use these baselines; retain major generations unless the documented security correction requires a change)
- Node.js 22 ; npm only
- react and react-dom ~18.3.1, typescript ~5.6, vite ^7.3, @vitejs/plugin-react ^5.1
- tailwindcss ^3.4 with postcss ^8.4 and autoprefixer ^10.4
- lucide-react 0.468.0
- vitest ^5.1, jsdom ^25, @testing-library/react ^16, @testing-library/dom (compatible peer), @testing-library/jest-dom ^6, @testing-library/user-event ^14
- eslint ^9 with typescript-eslint ^8, eslint-plugin-react-hooks, eslint-plugin-react-refresh
Do not install any other package. Keep React 18, Tailwind 3 and jsdom 25 unless a compatibility or security issue requires a separate owner-approved change.

STEPS
1. Scaffold with the Vite react-ts template into the current folder, then pin dependencies as above and run npm install.
2. Delete template demo files (logos, App.css, counter example).
3. Configure Tailwind 3 (tailwind.config.js, postcss.config.js). content: ./index.html and ./src/**/*.{ts,tsx}.
4. In tailwind.config.js theme.extend add colors: navy-950 #070D1A, navy-900 #0B1220, navy-800 #111B2E, navy-700 #1B2A45, accent-500 #3B82F6, accent-400 #60A5FA, ink-100 #E2E8F0, ink-300 #94A3B8, ink-500 #64748B. Add fontFamily.sans = ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif. Do not load any external font.
5. src/index.css: Tailwind directives; html smooth scrolling that is disabled under prefers-reduced-motion: reduce; body background navy-900 and text ink-100; a consistent visible focus-ring style.
6. TypeScript strict mode on, plus noUnusedLocals, noUnusedParameters, noFallthroughCasesInSwitch.
7. ESLint 9 flat config (eslint.config.js) with typescript-eslint, react-hooks and react-refresh rules. Forbid explicit any.
8. Vitest: configure in vite.config.ts (environment jsdom, globals true, setupFiles src/test/setup.ts). Create src/test/setup.ts importing @testing-library/jest-dom. Add src/App.test.tsx with one smoke test that renders App and checks for a heading.
9. package.json scripts exactly: dev = vite ; build = tsc -b && vite build ; lint = eslint . ; test = vitest run ; preview = vite preview ; test:watch = vitest.
10. index.html: lang="en", title "Anurag Sarkar — Senior BI & Data Analyst", meta description "Portfolio of Anurag Sarkar, a Senior BI & Data Analyst with 7+ years of experience in Power BI, SQL, data modelling and analytics automation across asset management and gaming.", meta theme-color #0B1220, favicon link to /favicon.svg.
11. Create public/favicon.svg: a simple navy square with the letters AS in blue, inline SVG only.
12. src/App.tsx: a placeholder page with one h1 reading "Portfolio setup complete" using the Tailwind tokens.
13. .gitignore must include: node_modules, dist, .env*, *.log, .vercel, coverage, private/, *.private.pdf. It must NOT ignore public/resume.pdf.
14. Create .github/copilot-instructions.md with EXACTLY the content I provide below under "COPILOT INSTRUCTIONS CONTENT".
15. Create docs/implementation-log.md using the template I provide under "LOG TEMPLATE" and fill in the T01 entry honestly (commands run, real results, issues, deviations).
16. Create a short README.md placeholder (title and one-sentence description only).
17. Run npm ls --depth=0 and npm outdated and record any peer-dependency warnings in the log.

RULES
- No secrets, .env files, phone numbers, addresses or CV files anywhere.
- Report validation output honestly. If something fails, fix the root cause or report it; never claim success without running the command.

VALIDATION (run and report results)
npm install ; npm run lint ; npm run test ; npm run build ; start npm run dev and confirm the placeholder page loads with a dark navy background.

STOP after T01. Summarise: files created, commands run with pass/fail, issues, and deviations. Wait for "Approved, proceed to T02".

COPILOT INSTRUCTIONS CONTENT
[Paste the full contents of Section 15 of the specification here]

LOG TEMPLATE
[Paste the full contents of Section 20 of the specification here]
```

### Prompt T02

```text
You are implementing Task T02 of the portfolio project. T01 is approved and complete. Follow .github/copilot-instructions.md. Complete ONLY T02, then stop and wait for my written approval.

OBJECTIVE
Create the typed data layer, shared UI components, page layout, Header and Hero.

STEPS
1. Create src/types/portfolio.ts with the interfaces from the specification Section 11 (names and fields unchanged).
2. Create src/data/portfolio.ts exporting a single constant `portfolio` typed as PortfolioData, populated with the COMPLETE content from specification Section 12 (personal info, hero stats, domain expertise, highlights, navigation, both experiences, all five skill categories, all five projects, both education entries, the certification, contact links, resume config). Use the wording in Section 12 verbatim. Do not add, remove or alter any figure, link, employer, date or claim. Set resume.enabled to false and showEmailPublicly to false.
3. Create reusable components in src/components/ui: Container, Section (id, eyebrow, title, children; applies scroll-margin-top so the sticky header does not cover headings), Button (variant primary|secondary; renders <a> or <button>; min 44px touch height; visible focus ring), Badge, Card (hover: border becomes accent, lift at most 2px), ExternalLink (target _blank, rel "noopener noreferrer", screen-reader text "(opens in a new tab)").
4. Create src/components/layout/SkipLink.tsx (first focusable element, targets #main) and Header.tsx:
   - sticky top, translucent navy-900 with a bottom border navy-700, backdrop blur
   - left: initials logo "AS" linking to #top
   - md and up: horizontal nav built from portfolio.navigation
   - below md: hamburger button (lucide Menu / X) with aria-label, aria-expanded and aria-controls; the panel closes when a link is clicked and when Escape is pressed
   - nav element has aria-label "Primary"
5. Create src/components/sections/Hero.tsx using the order: eyebrow (designation + optional availability), h1 full name, tagline, short intro, stat strip from heroStats, buttons View Projects (#projects), Contact Me (#contact), Download CV. Render Download CV (lucide Download icon, href = resume.path, download = resume.fileName) ONLY when resume.enabled is true.
6. Update src/App.tsx: SkipLink, Header, <main id="main"> with Hero, then temporary placeholder anchors for #about, #experience, #skills, #projects, #education, #contact, each visibly labelled "Coming in T03" or "Coming in T04" so nav links do not break. App imports `portfolio` and passes data to components as props; components do not import the data file directly.
7. Style: dark navy background, blue accents, system fonts, container max-w-6xl, padding 16/24/32px, subtle hover transitions only (150-200ms). No external images, no animations beyond hover/focus.
8. Tests (Vitest + Testing Library):
   - portfolio.test.ts: required strings non-empty; experience ordered newest first; every project URL starts with https://; resume.enabled is false; no property whose name contains "phone".
   - Header.test.tsx: renders every navigation label; mobile menu toggle updates aria-expanded; Escape closes the menu.
   - Hero.test.tsx: shows the full name, designation, View Projects and Contact Me; Download CV is absent when disabled and present when enabled.
9. Append the T02 entry to docs/implementation-log.md with honest results.

RULES
- TypeScript strict, no any. Reusable components. No hard-coded professional facts in components. No new dependencies. No fabricated content.

VALIDATION (run and report honestly)
npm run lint ; npm run test ; npm run build ; npm run dev (check Header and Hero at 375px, 768px and 1280px widths and describe what you actually verified).

STOP after T02 with a summary of files, command results, issues and deviations. Wait for "Approved, proceed to T03".
```

### Prompt T03

```text
You are implementing Task T03 of the portfolio project. T02 is approved. Follow .github/copilot-instructions.md. Complete ONLY T03, then stop and wait for my written approval.

OBJECTIVE
Implement the About, Experience, Skills, Projects, and Education & Certifications sections, driven entirely by src/data/portfolio.ts.

STEPS
1. About (id="about"): summary paragraph; two domain-expertise cards; a career-highlights grid showing each highlight label as a large blue figure with its description; the currentFocus line as a quiet note if present.
2. Experience (id="experience"): vertical timeline in the data order (newest first). Each item shows role, roleNote if present, company, location, date range, responsibilities as a bullet list, and achievements. Show each achievement's metric as a highlighted badge next to its text.
3. Skills (id="skills"): one group per category with a heading and Badge list. Do NOT add percentages, bars, stars or levels. Give the "Currently Learning" group a short visual note so it is distinct from established skills.
4. Projects (id="projects"): responsive grid, one column on mobile and two on lg. Each ProjectCard shows title, category, a "Personal project" or "Professional case study" label, Business Problem, Solution, Business Impact, achievements list, and tech stack badges. Render GitHub and Live App buttons (lucide Github and ExternalLink icons, using the ExternalLink component) ONLY when the URL exists. For professional case studies show the note "Client details confidential." and no link buttons.
5. Education & Certifications (id="education"): two columns on md and up. Degrees with field, institution and years; certification with issuer and date.
6. Use the Section, Card, Badge components. One h2 per section, h3 for card titles. Create helper components ExperienceItem, ProjectCard and SkillGroup where it keeps files small.
7. Update src/App.tsx: add these sections after Hero and remove the T03 placeholders. Leave the Contact placeholder for T04.
8. Tests:
   - Experience: both employers render and Affine Analytics appears before Financial Fabric LLC.
   - Skills: every category title renders; known skills such as "DAX" and "Snowflake" render; the rendered text contains no "%" character from the skills section.
   - Projects: five project cards; exactly two GitHub links and two live-app links, with the exact URLs from the data; every external link has rel containing noopener and noreferrer; professional cards contain no links.
   - Education: both degrees and the certification render.
9. Append the T03 entry to docs/implementation-log.md.

RULES
- Content must come from portfolio.ts only. Do not invent text, metrics or links. No new dependencies. TypeScript strict. No horizontal scrolling at 375px.

VALIDATION (run and report honestly)
npm run lint ; npm run test ; npm run build ; npm run dev (click every nav link, open each project link, check 375px width, and state what you actually checked).

STOP after T03 with a summary and wait for "Approved, proceed to T04".
```

### Prompt T04

```text
You are implementing Task T04 of the portfolio project. T03 is approved. Follow .github/copilot-instructions.md. Complete ONLY T04, then stop and wait for my written approval.

OBJECTIVE
Add Contact and Footer, finalise Download CV behaviour, and polish responsiveness and accessibility.

STEPS
1. Contact (id="contact"): a short invitation line and link cards for each entry in portfolio.contacts, with lucide icons Mail, Linkedin, Github, Globe. Hide the email entry when showEmailPublicly is false. Email uses a mailto: link; other links use ExternalLink. DO NOT create a contact form or any input element.
2. Footer: full name; "© {current year} Anurag Sarkar. All rights reserved." using new Date().getFullYear(); LinkedIn and GitHub links; navigation links to all sections. The footer nav has aria-label "Footer", distinct from the header nav label "Primary".
3. Download CV: check whether public/resume.pdf exists. If it exists, set resume.enabled to true in portfolio.ts and confirm the Hero button links to /resume.pdf. If it does not exist, leave resume.enabled false and say "CV pending" in the log. Never create or invent a resume file. Do not add any CV file yourself.
4. Update src/App.tsx: add Contact and Footer; remove every remaining placeholder.
5. Responsive review: inspect every section at 320, 375, 768, 1024 and 1280px widths; fix overflow, awkward wrapping and cramped spacing.
6. Accessibility review and fixes: exactly one h1; logical heading order; landmarks (header, nav, main, section, footer); skip link works; visible focus on all interactive elements; aria-label on icon-only controls; external links announce "opens in a new tab"; prefers-reduced-motion disables smooth scrolling and transitions; colour contrast at least WCAG AA for body text (adjust token usage if any text fails).
7. Tests: Contact shows LinkedIn and GitHub, shows email only when enabled, and contains no form or text input; Footer shows the name, the current year and navigation links; Hero Download CV present when enabled and absent when disabled (test both states); App renders a main element and all six section ids.
8. Append the T04 entry to docs/implementation-log.md.

RULES
- No backend or form. No new dependencies. Content from portfolio.ts only. No phone number anywhere. TypeScript strict.

VALIDATION (run and report honestly)
npm run lint ; npm run test ; npm run build ; npm run dev (Tab through the whole page, resize from 320 to 1280px, click Download CV if enabled, and state exactly what you verified).

STOP after T04 with a summary and wait for "Approved, proceed to T05".
```

### Prompt T05

```text
You are implementing Task T05 of the portfolio project. T04 is approved. Follow .github/copilot-instructions.md. Complete ONLY T05, then stop and wait for my written approval.

OBJECTIVE
Complete automated tests, fix defects, write documentation and prepare for GitHub and Vercel deployment.

STEPS
1. Run npm run lint, npm run test and npm run build. Fix any failure at its root cause. Do not disable rules or skip tests to get a pass.
2. Add missing tests so that these are covered: data integrity; navigation items and anchor targets; mobile menu open/close; project links; Download CV in both enabled and disabled states; Contact; Footer; presence of all section ids.
3. Add a link-audit test: every external URL in portfolio.ts starts with https:// (or mailto: for email) and has no spaces.
4. Add a privacy test: serialise the portfolio data and fail if it matches a phone-number pattern (for example "+91" or sequences of 10 or more digits).
5. Production smoke test: run npm run build then npm run preview. Check and record pass, fail or not tested for each: home page loads; no console errors; every nav link scrolls to its section; mobile menu works at 375px; project links open the correct destinations; Download CV behaves correctly for the current resume.enabled value; favicon loads; page title and meta description are correct. Do not claim a check passed if you did not perform it.
6. Search the repository for secrets or private data: .env files, tokens or keys, the phone number, and any file named like the original CV. Report findings.
7. Write a complete README.md: purpose, tech stack, prerequisites, setup and scripts, how to edit content in src/data/portfolio.ts, how to add public/resume.pdf and set resume.enabled, folder structure, testing, and a deployment summary for Vercel. Do NOT include any live URL.
8. Confirm .gitignore is correct and that public/resume.pdf is not ignored.
9. Complete docs/implementation-log.md including a final summary and known limitations.

RULES
- No new dependencies. No invented results or URLs. Do not push to GitHub or deploy; I will do that myself.

VALIDATION (run and report honestly)
npm run lint ; npm run test ; npm run build ; npm run preview ; git status

STOP after T05 with a final summary and the exact list of anything that could not be verified.
```

---

## 15. GitHub Copilot project instructions

Create `.github/copilot-instructions.md` with exactly this content:

````markdown
# Copilot Instructions — Anurag Sarkar Portfolio Website

## Project overview
A static, single-page personal portfolio website for Anurag Sarkar (Senior BI & Data Analyst).
Stack: React 18, TypeScript (strict), Tailwind CSS 3, Vite 5, Lucide React, Vitest, ESLint 9.
No backend, database, authentication, external API or paid service.

## Working method (mandatory)
1. Implement ONE task at a time (T01 to T05). Never start the next task on your own.
2. After finishing a task, run: `npm run lint`, `npm run test`, `npm run build` (plus any task-specific checks).
3. Report the real output of every command. Never claim a command passed if you did not run it.
4. Update `docs/implementation-log.md` at the end of every task.
5. STOP and wait for the owner's written approval ("Approved, proceed to T0X") before continuing.
6. Do not refactor or change files outside the current task unless it is needed to fix a failure, and explain why.

## Content rules (mandatory)
- All portfolio content lives in `src/data/portfolio.ts` and is typed by `src/types/portfolio.ts`.
- Components must not hard-code names, employers, dates, metrics, skills, project details or links.
- Never fabricate or embellish professional information: no invented achievements, numbers, qualifications, employers, certifications, testimonials, project links or deployment URLs.
- If information is missing, omit it. Do not add placeholders such as "Lorem ipsum", "TBD" or fake links.
- Do not include phone numbers, residential addresses or confidential client names. Client engagements stay anonymous.
- Never commit the original private CV. Only a sanitized `public/resume.pdf` supplied by the owner may exist in the repo.
- Show the Download CV button only when `resume.enabled` is true.
- Never create or edit `resume.pdf` yourself.

## Security
- Do not add secrets, tokens, API keys or `.env` files. No analytics or tracking scripts.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.
- Do not add network requests to third-party services.

## TypeScript
- `strict` mode on. Do not use `any`; avoid type assertions unless unavoidable and commented.
- Use explicit types for props, `interface` for object shapes, union types for fixed value sets.
- Prefer `const`, pure functions and small modules. No unused variables or imports.
- Named exports for components and data; default export only for `App` if the template requires it.

## React
- Function components and hooks only.
- Small, reusable, single-purpose components. Shared UI lives in `src/components/ui`, layout in `src/components/layout`, sections in `src/components/sections`.
- Keep state local and minimal. No global state library, no router, no CSS-in-JS.
- Use stable keys from data `id` fields, not array indexes.

## Styling and UI
- Tailwind utility classes with the design tokens from `tailwind.config.js` (navy-*, accent-*, ink-*). No arbitrary one-off hex colours.
- Dark navy background, blue accents, minimal and professional.
- System font stack only. No external fonts, images or CDNs.
- Only subtle hover/focus transitions (150–200ms). No parallax, scroll reveals or decorative animation.
- Respect `prefers-reduced-motion`.
- Mobile-first responsive design; verify at 375px, 768px and 1280px.

## Accessibility
- Semantic landmarks, one `h1`, ordered headings, skip link.
- Visible focus indicators, keyboard-operable controls, `aria-label` on icon-only buttons.
- Mobile menu uses `aria-expanded` and `aria-controls` and closes on Escape.
- Maintain WCAG AA contrast for text.

## Dependencies
- Keep dependencies minimal. Allowed: react, react-dom, lucide-react, tailwindcss (with postcss, autoprefixer), vite, @vitejs/plugin-react, typescript, eslint toolchain, vitest, jsdom, Testing Library packages.
- Do not add any other package without asking the owner.
- Do not upgrade major versions (React 19, Vite 6+, Tailwind 4, Vitest 3+) without written approval.

## Testing
- Vitest with Testing Library; place tests beside the code as `*.test.ts(x)`.
- Test behaviour (what the user sees and does), not implementation details.
- Never delete or weaken a test or ESLint rule to make a check pass; fix the cause.

## npm scripts
`npm run dev`, `npm run build`, `npm run lint`, `npm run test` (plus `preview` and `test:watch`).

## Git
- Do not run `git push`, create remotes, or deploy. The owner handles Git remotes and Vercel.
- Suggest a commit message at the end of each task; do not commit unless asked.
````

---

## 16. Testing strategy

### 16.1 Automated tests (Vitest + Testing Library)

| Area | What is checked | Task |
|---|---|---|
| TypeScript compilation | `tsc -b` inside `npm run build` | All |
| ESLint | `npm run lint` clean | All |
| Data integrity | Required fields non-empty; experience newest first; URLs valid; no phone fields | T02, T05 |
| Navigation | Every nav item renders with the correct `#id`; targets exist | T02, T05 |
| Mobile menu | Toggle changes `aria-expanded`; Escape closes; link click closes | T02, T05 |
| Hero | Name, designation, View Projects, Contact Me; Download CV conditional | T02, T04 |
| Experience | Both employers, correct order, metrics rendered | T03 |
| Skills | Categories and sample skills present; no percentages | T03 |
| Project links | Exactly two GitHub and two live links; correct URLs; `rel` attributes; no links on case studies | T03, T05 |
| Education | Two degrees and one certification | T03 |
| Contact | LinkedIn, GitHub always; email conditional; no form | T04 |
| Footer | Name, current year, links | T04 |
| CV download | Button shown only when enabled, `href` = `/resume.pdf` | T04, T05 |
| Link audit and privacy | All URLs `https://` or `mailto:`; no phone-like patterns | T05 |

### 16.2 Desktop layout testing (manual)

At 1280px and 1920px: header links in one row; hero readable; experience timeline aligned; project grid has two columns; no content stretched past the container; hover states visible.

### 16.3 Mobile layout testing (manual)

At 320px, 375px and 768px using Chrome or Edge DevTools device mode, plus one check on a real phone after deployment: no horizontal scroll; hamburger menu opens and closes; tap targets at least 44px; project cards stack in one column; badges wrap; text remains legible.

### 16.4 Navigation testing (manual)

Click each header link and each footer link; confirm the section heading is not hidden beneath the sticky header; confirm the hero buttons scroll correctly; confirm keyboard Tab order is logical and the skip link works.

### 16.5 Production build and smoke test

```powershell
npm run build
npm run preview
```

Open the preview URL and record pass/fail for: page loads without console errors; all six nav links work; mobile menu works; four project buttons open the correct sites in new tabs; LinkedIn, GitHub and email links work; Download CV is hidden or working according to `resume.enabled`; favicon, title and description correct. After Vercel deployment, repeat the same checklist on the production URL.

### 16.6 CV download testing (only when `public/resume.pdf` exists)

Confirm: the file opens in the browser or downloads as `Anurag_Sarkar_Resume.pdf`; it contains no phone number; the production URL `/resume.pdf` returns the PDF, not the home page.

---

## 17. Debugging strategy

| Symptom | Likely cause | Action |
|---|---|---|
| `npm install` peer-dependency errors | Mismatched majors | Run `npm ls`; return to the Section 6.2 baseline; do not use `--force` or `--legacy-peer-deps` without owner approval. |
| Tailwind classes have no effect | `content` paths wrong or `index.css` not imported | Check `tailwind.config.js` content globs, the three Tailwind directives, and the import in `main.tsx`. |
| Custom colour class missing | Token not in `theme.extend.colors` | Add the token; restart the dev server. |
| `tsc` errors on tests or config | Wrong `include` or missing types | Check `tsconfig.app.json` includes `src`; add Vitest globals types. |
| `toBeInTheDocument` is not a function | Setup file not loaded | Confirm `setupFiles` in the Vitest config and the jest-dom import. |
| ESLint cannot find config or plugin | Flat config mistake | Verify `eslint.config.js` imports; check plugin versions match ESLint 9. |
| Nav link scrolls but heading is hidden | Missing offset | Add `scroll-margin-top` (about 80px) to sections. |
| Mobile menu does not close | State not reset on link click or Escape | Add handlers; add a test. |
| Horizontal scroll on mobile | Unwrapped long text or fixed widths | Use `min-w-0`, `break-words`, `flex-wrap`; inspect with DevTools. |
| Production page blank | Wrong base path or runtime error | Open the console; run `npm run preview` locally; check asset paths. |
| Download CV shows the home page | File missing in `public/` | Add the file; confirm `/resume.pdf` opens directly. |
| Vercel build fails but local works | Case-sensitive file names, Node version mismatch | Match import casing to file names; set Node 20.x in Vercel settings. |

General method: reproduce → read the first error → isolate the smallest cause → fix → re-run `lint`, `test`, `build` → record in the implementation log.

---

## 18. GitHub repository setup

### 18.1 Local environment setup (Windows PowerShell)

Check installed tools:

```powershell
node --version
npm --version
git --version
code --version
```

If Node.js or Git is missing, install Node.js LTS (20.19 or later, or 22 LTS) from nodejs.org and Git for Windows from git-scm.com, then reopen PowerShell. In VS Code, install the **GitHub Copilot** and **GitHub Copilot Chat** extensions, sign in to GitHub, and select **Agent** mode in the Chat panel.

Create the project folder and keep the private CV separate:

```powershell
mkdir C:\Dev\portfolio
mkdir C:\Users\$env:USERNAME\Documents\Private
# Move your original CV into the Private folder (outside the repo)
cd C:\Dev\portfolio
code .
```

If PowerShell blocks `npm` scripts with an execution-policy error, run once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### 18.2 Git initialisation

```powershell
git init -b main
git config user.name "Your Name"
git config user.email "your-github-email@example.com"
```

Use your GitHub-registered or GitHub noreply email so personal addresses are not exposed in commit history.

### 18.3 Commit strategy

Commit once per approved task, after reviewing the diff:

```powershell
git status
git add .
git commit -m "<message from the task>"
```

| After | Commit message |
|---|---|
| T01 | `chore: scaffold Vite React TypeScript project with Tailwind, ESLint, Vitest and Copilot instructions` |
| T02 | `feat: add typed portfolio data, shared UI components, Header and Hero` |
| T03 | `feat: add About, Experience, Skills, Projects and Education sections` |
| T04 | `feat: add Contact, Footer, CV download, responsive polish and accessibility fixes` |
| T05 | `test: complete test coverage, fix defects and add README and deployment preparation` |

Before every commit, check that no phone number or private CV is staged:

```powershell
git diff --cached --name-only
```

### 18.4 Create the GitHub repository

**Option A — GitHub website:** sign in, choose New repository, name it (for example `portfolio-website`), leave it empty (no README, `.gitignore` or licence), and create it as **Private** at first. Then:

```powershell
git remote add origin https://github.com/<your-username>/portfolio-website.git
git push -u origin main
```

**Option B — GitHub CLI** (if installed and authenticated with `gh auth login`):

```powershell
gh repo create portfolio-website --private --source=. --remote=origin --push
```

Change the repository to **Public** later only after the privacy checks in T05 pass (Settings → General → Danger Zone → Change visibility). Vercel can deploy private repositories on its Hobby plan, so the repository does not need to be public to deploy.

---

## 19. Vercel deployment instructions

1. Sign in at vercel.com using your GitHub account.
2. Choose **Add New… → Project** and grant Vercel access to the `portfolio-website` repository.
3. Select the repository and choose **Import**.
4. Confirm the settings: Framework Preset **Vite**; Build Command `npm run build`; Output Directory `dist`; Install Command `npm install`. No environment variables are needed.
5. If the build fails because of the Node version, open Project Settings → General → Node.js Version and select 20.x.
6. Choose **Deploy** and wait for the build to finish.
7. Open the production URL shown by Vercel.
8. Every push to `main` redeploys automatically.

### Production URL verification checklist

Record the real result of each item (do not pre-fill):

- [ ] Home page loads over HTTPS without console errors
- [ ] All six nav links scroll correctly
- [ ] Mobile menu works on a real phone
- [ ] Loan Approval GitHub and Live App links open the correct pages
- [ ] Telecom Churn GitHub and Live App links open the correct pages
- [ ] LinkedIn, GitHub, portfolio and email links work
- [ ] Download CV is hidden (if no CV yet) or opens the sanitized PDF
- [ ] `<production-url>/resume.pdf` returns the PDF, not the home page (if enabled)
- [ ] Tab title and description are correct
- [ ] Copy the URL into `README.md` and your LinkedIn profile only after it is verified

The two Streamlit apps are hosted separately on Streamlit Community Cloud and may show a "wake up" screen if they have been idle. That is expected and not a defect of this website.

---

## 20. Implementation log template

Save as `docs/implementation-log.md`. Fill in only what actually happened.

```markdown
# Implementation Log — Portfolio Website

| Field | Value |
|---|---|
| Project | Project 01 — Personal Portfolio Website |
| Owner | Anurag Sarkar |
| Repository | (add URL after creation) |
| Production URL | (add only after it is verified) |

## Task status

| Task | Status | Started | Completed | Approved by owner |
|---|---|---|---|---|
| T01 | Not started | | | |
| T02 | Not started | | | |
| T03 | Not started | | | |
| T04 | Not started | | | |
| T05 | Not started | | | |

Status values: Not started / In progress / Awaiting review / Approved / Blocked

---

## T0X — Task title

**Date:**
**Status:**

### Work completed
-

### Files created or modified
-

### Commands run and results
| Command | Result (pass/fail) | Notes (actual output summary) |
|---|---|---|
| npm run lint | | |
| npm run test | | |
| npm run build | | |

### Manual checks performed
| Check | Result | Notes |
|---|---|---|
| 375px layout | | |
| 768px layout | | |
| 1280px layout | | |
| Keyboard navigation | | |

### Issues encountered and resolutions
-

### Deviations from the specification
-

### Open items / not verified
-

### Suggested commit message
`...`

### Owner review
- [ ] Code reviewed
- [ ] Content checked against the CV
- [ ] Approved to proceed
**Review notes:**

---

## Final summary (complete after T05)

- Overall status:
- Known limitations:
- Content to update in future (for example CV, new projects, new roles):
- Lessons learned (written from actual experience):
```

---

*End of specification.*
