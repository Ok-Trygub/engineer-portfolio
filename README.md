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
