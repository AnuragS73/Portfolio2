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
