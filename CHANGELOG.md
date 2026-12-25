# Changelog

All notable changes to this project are documented in this file.

---

## [4.0.0] — 2026-12-25

### Modern Technical Minimalism Redesign & CV v5 (2026) Alignment

Complete visual and interactive redesign inspired by Linear / Vercel / Raycast aesthetics, built with `framer-motion` (`15.0.3`), `lucide-react` (`1.96.0`), Tailwind CSS v4 semantic tokens, and content aligned strictly with `CV - YADI APRIYADI v5 - 2026.pdf`.

### Added
- **Design System & Theming**: Dark mode default (`#09090B` background, `#111114` surface, `#27272A` borders, `#10B981` emerald accent) with smooth View-Transition Light/Dark toggle and no-FOUC pre-paint theme script.
- **Typography & Micro-details**: `Inter` + `JetBrains Mono` via `next/font/google`, subtle dot-grid background, film grain overlay, scroll progress bar, and floating glassmorphic pill navbar with `layoutId` active-section indicator.
- **Accessibility**: Wrapped application in `<MotionConfig reducedMotion="user">`, added skip-to-content link, focus-trapped project case-study modal, proper ARIA labels, and safe-area mobile spacing.
- **Typed Content Layer**: Centralized all portfolio data in `data/profile.ts`, `data/experience.ts`, `data/projects.ts`, `data/skills.ts`, and `data/certifications.ts` with shared types in `types/content.ts`.
- **Interactive Sections**:
  - **Hero**: Masked staggered headline reveal, animated role switcher, desktop cursor spotlight, magnetic CTAs (`View Projects` + `Download CV` linked to `/cv.pdf`), and pulsing availability pill.
  - **About (Bento Grid)**: 2026 summary, animated stats counters, tech focus pill cloud, one-click Copy Email button with toast feedback, and education card — all with pointer-tracking spotlight border glows.
  - **Experience Timeline**: Scroll-linked filling vertical line (`useScroll` + `useSpring`) with expandable impact details (`AnimatePresence`) for PT Dokumen Paket Ekspres (TLX), PT GITS Indonesia, and PT Millenia Solusi Informatika.
  - **Projects Showcase**: Animated `layoutId` filter tabs (`All`, `Commercial`, `Open Source`, `Archive`), 3D tilt cards, and accessible Case Study Modal (problem, role, stack, outcomes, links).
  - **Skills & Certifications**: Dual-row infinite marquee (pause on hover), 6-category grid (`Frontend`, `Mobile`, `Backend`, `AI/ML & Cloud`, `Databases`, `Tools`), featured **AWS AI Academy 2026** cards with clickable **Copy Credential ID** badges (`MRZMVWKQ3ZYQ`, `JMZVLO21QXN9`, `6RPNO7844X2M`, `72ZDMJE8JZYW`), and **Desa Inggris Bandung** training.
  - **Contact & Footer**: Validated `mailto:` contact form with loading state and animated success view, plus safe-area Scroll-to-Top button.
- **SEO & Open Graph**: Updated metadata, Schema.org `Person` JSON-LD (aligned with CV v5), and added dynamic `app/opengraph-image.tsx`.
- **CV Asset**: Copied `CV - YADI APRIYADI v5 - 2026.pdf` to `public/cv.pdf` for clean download URLs.

### Changed
- Migrated `next/image` `priority` prop to Next.js 16 `preload` prop.
- Prioritized commercial projects (`TLX`, `JRku Partner`, `JIEP & PPID JIEP`, `JIEP Record Center`, `PintarEdu LMS & Mobile`, `PNM CMS`), open-source (`exposql-queries`), and moved bootcamp/static tasks into `Archive`.
- Fixed legacy typos (`"I'am"` → `"I'm"`, `"Maintanance"` → `"Maintenance"`, `"debungging"` → `"debugging"`, `"TansactackQuery"` → `"TanStack Query"`, `"expostsql-queries"` → `"exposql-queries"` in display labels).

### Removed
- Removed all game development / Roblox / Lua / Heroku / Creativity Jannah Studio references, components, and unused assets (`roblox-competitions.png`, `beaconcream-escape-2.webp`, `CJS-Team.png`, `yb_fanart.png`, `components/component-icon/`).
- Removed obsolete legacy components (`components/component-home/`, `components/BlobBackground.tsx`, `components/PortfolioItem.tsx`, `lib/portfolio-data.tsx`, `types/portfolio.ts`).

---

## [3.0.0] — 2026-11-07

### Full Technical Modernization (Next.js 16, React 19, App Router, Tailwind CSS v4)

This release modernizes the entire engineering foundation of the portfolio while preserving 100% of its original visual identity, content, sections, and user experience.

### Upgraded Dependencies

| Dependency | Previous | Updated |
|---|---|---|
| `next` | `12.3.1` | `16.4.5` |
| `react` | `18.2.0` | `19.3.1` |
| `react-dom` | `18.2.0` | `19.3.1` |
| `tailwindcss` | `^3.1.8` | `4.3.5` |
| `@tailwindcss/postcss` | — | `4.3.5` |
| `typescript` | `4.8.3` | `5.9.3` |
| `eslint` | `8.23.1` | `9.39.5` |
| `eslint-config-next` | `12.3.1` | `16.4.5` |
| `@types/react` | `18.0.20` | `19.3.0` |
| `@types/react-dom` | `18.0.6` | `19.3.0` |
| `@types/node` | `18.7.18` | `22.20.5` |

### Removed Obsolete Dependencies & Files
- Removed `autoprefixer` (vendor prefixing is built into Tailwind CSS v4 via Lightning CSS).
- Removed direct `postcss` dependency (provided by `@tailwindcss/postcss` and Next.js).
- Removed legacy Pages Router directory (`pages/_app.tsx`, `pages/index.tsx`, `pages/api/hello.ts`), `components/PageTitle.tsx` (`next/head`), unused `styles/Home.module.css`, `styles/globals.css`, `tailwind.config.js`, `postcss.config.js`, `next.config.js`, and `.eslintrc.json`.

### Pages Router to App Router Migration
- Created `app/layout.tsx` as a React Server Component loading Google Font `Inter` via `next/font/google`, configuring SEO, Open Graph, Twitter Card, canonical URL, favicon, viewport metadata via the Next.js Metadata API, and embedding Schema.org `Person` JSON-LD structured data.
- Created `app/page.tsx` as a pure React Server Component rendering all seven portfolio sections in their original order.
- Isolated client-side interactivity (`"use client"`) strictly to `HeaderSection.tsx` (sticky scroll navbar + mobile hamburger menu) and `ContactSection.tsx` (controlled form validation + `mailto:` handler).
- Migrated `pages/api/hello.ts` to App Router Route Handler `app/api/hello/route.ts`.
- Added `app/not-found.tsx`, `app/error.tsx`, `app/robots.ts`, and `app/sitemap.ts`.
- Extracted typed portfolio entries into `lib/portfolio-data.tsx` and interfaces into `types/portfolio.ts`.

### Tailwind CSS v3 to v4 Migration
- Replaced `@tailwind base; @tailwind components; @tailwind utilities;` and `tailwind.config.js` with `@import "tailwindcss";` and `@theme` tokens (`--color-primary: #84cc16`, `--color-secondary: #64748b`, `--color-dark: #0f172a`, `--breakpoint-2xl: 82.5rem` / `1320px`, plus preserved Tailwind v3 RGB/hex palette values) in `app/globals.css`.
- Migrated custom `.container` configuration (`center: true`, `padding: '5px'`) using `@utility container { margin-inline: auto; padding-inline: 5px; }`.
- Replaced removed `bg-opacity-70` utility in `.navbar-fixed` with Tailwind v4 opacity syntax (`bg-white/70`).
- Updated leading important modifier `!bg-dark` to Tailwind v4 trailing syntax `bg-dark!`.
- Restored Tailwind v3 Preflight `cursor: pointer`, default `#e5e7eb` border color, and `#9ca3af` input placeholder color in `@layer base`.
- Configured `postcss.config.mjs` with `@tailwindcss/postcss`.

### Breaking Changes & Compatibility Fixes
- Replaced deprecated `swcMinify` option and `next.config.js` with typed `next.config.ts`.
- Replaced removed `next lint` command and legacy `.eslintrc.json` with ESLint v9 CLI (`"lint": "eslint"`) and Flat Config (`eslint.config.mjs`).
- Added `"typecheck": "next typegen && tsc --noEmit"` script and updated `tsconfig.json` to `moduleResolution: "bundler"` and `jsx: "react-jsx"`.
- Replaced raw `<img>` elements on local raster photos/screenshots (`HeroSection`, `HeaderSection`, `PortfolioItem`, `AchievementSection`) with `next/image` (`<Image>`), optimizing multi-megabyte hero images into modern formats and preventing layout shifts.
- Fixed an accidental empty `<a href="https://heroku.com">` anchor inside `GolangIcon`, corrected copy-paste `alt` attributes on `LaravelIcon` and `ReduxIcon`, added `aria-label` attributes to icon-only social links and mobile navigation controls, and added `rel="noopener noreferrer"` across external links.
- URL-encoded `subject` and `body` parameters in `ContactSection.tsx` `mailto:` submissions so special characters and line breaks are preserved safely.
