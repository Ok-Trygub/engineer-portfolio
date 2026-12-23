# Oksana Trygub

Personal site of a Full Stack Developer. It presents selected work, the technical background, and ways to get in touch.

## Stack

The interface is a Next.js App Router application.

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Fonts | Syne for headings, Outfit for text |
| Motion | Motion, with reduced-motion support |
| Icons | react-icons |
| Code sample | Shiki, GitHub Dark |
| Architecture | dependency-cruiser |
| Quality | ESLint, Prettier, TypeScript |

Pages are server-rendered by default. Interactive pieces, such as the mobile menu and the scroll spy, are small client components. Static portfolio content does not depend on a database or environment variables.

## Sections

- **Home** introduces the profile and a typed `developer.ts` sample.
- **What I Do** lists the kind of work taken on.
- **Skills** groups the technology catalog.
- **Selected projects** links to six case studies: Bookings CMS, OneVideo MCR, IGM UI Components, Darts, IPTV CMS, and OneRetail.
- **Contact** opens an email with a prepared subject, plus GitHub and Telegram. **Download CV** serves `public/cv/CV_Oksana_Trygub.pdf`.

## Project layout

```text
src/app          routes and the root layout
src/features     home, about, skills, projects, contact
src/widgets      sidebar, page shell, and site footer
src/shared       tokens, config, hooks, and reusable UI
public           portrait, project images, and the CV
```

Features stay independent. The app composes widgets through their public `index.ts` entry.

## Why it is built this way

- **Feature folders.** Each page section owns its data in `config` and its components in `ui`, so a section can change without touching the others. dependency-cruiser fails the build when a feature imports another feature.
- **Static pages.** The content changes only with a deploy, so every page is prerendered and there is no database or CMS.
- **Data in TypeScript.** Projects, contacts, and technologies are typed objects. A misspelled technology name is a compile error, not a badge without an icon.
- **Server components first.** Only the menu, the scroll spy, the section links, the image preview, and the reveal animations are client components. Shiki highlights the code sample on the server.
- **Deferred animations.** `LazyMotion` loads the animation features after the first render.
- **CSP with `'unsafe-inline'`.** Next.js injects inline scripts, and a nonce would force every page to render per request. The site has no forms or sign-in, so static pages are the better trade.

## Scripts

```bash
npm install
npm run dev          # http://localhost:3000
npm run quality      # lint, types, format, architecture, unit tests, production build
npm run test:e2e     # Playwright, run `npm run build` first; needs `npx playwright install chromium` once
```

`npm run quality:fast` stops before the production build. A pre-commit hook runs ESLint with autofix and Prettier on staged files, so the format check does not fail after the push.

## Deploy

The production build is `next build`. On Vercel, leave the framework preset as Next.js and do not add environment variables. Pushing to `main` also runs the quality workflow in GitHub Actions.
