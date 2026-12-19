# Anurag Sarkar Portfolio

A responsive, static single-page portfolio for Anurag Sarkar, Senior BI & Data Analyst.

## Features

- CV-derived professional profile and quantified achievements
- Sticky accessible Header and mobile navigation
- Hero, About, Experience, Skills, Projects, Education and Contact sections
- Centralized typed portfolio content
- Conditional CV download support
- Responsive Tailwind CSS layout
- Reduced-motion support and visible keyboard focus
- No backend, database, authentication or analytics

Public email display is disabled. Download CV is enabled for the approved public CV at `public/Anurag_Sarkar_Resume.pdf`.

## Technology stack

- React 18
- TypeScript 5.6
- Vite 7
- Tailwind CSS 3
- Lucide React 0.468.0
- Vitest 5
- jsdom 25
- Testing Library
- ESLint 9

## Architecture

- `src/data/portfolio.ts` contains all CV-derived portfolio content.
- `src/types/portfolio.ts` defines the typed data model.
- `src/components/layout` contains the Header, SkipLink and Footer.
- `src/components/sections` contains page sections.
- `src/components/ui` contains reusable presentation components.
- `src/App.tsx` composes the page and passes data to components.

Components do not hard-code professional facts or external destinations.

## Prerequisites

- Node.js 22
- npm

## Installation

```powershell
npm install
npm run dev
```

The development server is available at the URL printed by Vite, normally `http://localhost:5173/`.

## Editing content

Update `src/data/portfolio.ts`. Type definitions are in `src/types/portfolio.ts`.

Do not add invented achievements, employers, numbers, qualifications or links.

## CV download

1. Place only an approved, sanitized public CV at `public/Anurag_Sarkar_Resume.pdf`.
2. Confirm the PDF contains no phone number or private information.
3. Set `resume.enabled` to `true` in `src/data/portfolio.ts`.
4. Set `resume.path` to `/Anurag_Sarkar_Resume.pdf`.
5. Set `resume.fileName` to `Anurag_Sarkar_Resume.pdf`.
6. Build and verify `/Anurag_Sarkar_Resume.pdf` before deployment.

Public email remains disabled by setting `showEmailPublicly` to `false`.

## Scripts

```text
npm run dev        Start the Vite development server
npm run build      Type-check and create the production build
npm run lint       Run ESLint
npm run test       Run Vitest once
npm run test:watch Run Vitest in watch mode
npm run preview    Preview the production build locally
```

## Testing

```powershell
npm run lint
npm run test
npm run build
npm run preview
```

Tests cover portfolio data integrity, navigation, mobile menu behavior, CV state, Contact, Footer, section presence and exact project links.

## Project structure

```text
src/
  components/layout/
  components/sections/
  components/ui/
  data/
  test/
  types/
docs/
public/
```

## Vercel deployment

The project can be deployed as a standard Vite application:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Environment variables: none required

No `vercel.json` is required for the standard Vite setup. Deploy only after manually verifying CV content and all external destinations. Do not copy a production URL into this README or public profiles until it has been verified.
