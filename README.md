# DevLearn — Web Development Learning Platform

A professional learning application for beginners to master web development from zero to production.

## Topics Covered

- **Getting Started** — Tools, Git, npm, DevTools, Vercel deployment
- **HTML** — Structure, semantics, forms, accessibility
- **CSS** — Flexbox, Grid, responsive design, animations
- **JavaScript** — DOM, async/await, ES6+, APIs
- **TypeScript** — Types, generics, utility types
- **React** — Hooks, Context, performance, Next.js intro
- **Angular** — Components, services, RxJS, routing
- **Essential Extras** — REST APIs, CORS, auth concepts, debugging

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) components
- [Sandpack](https://sandpack.codesandbox.io/) for live React/Angular/TS playgrounds

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Framework preset: **Next.js** (auto-detected)
4. Deploy — no environment variables required

## Project Structure

```
src/
├── app/              # Pages and routes
├── components/       # UI and learning components
├── content/          # Lesson data and track registry
└── lib/              # Utilities, types, progress
```

## Features

- 118 interactive lessons across 8 tracks
- Live HTML/CSS/JS sandbox and Sandpack playgrounds
- Quizzes with instant feedback
- Progress tracking (saved in browser localStorage)
- Dark/light mode
- Command palette search (⌘K)
- Mobile-responsive sidebar navigation
