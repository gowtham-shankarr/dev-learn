import type { Lesson } from "@/lib/types";

export const projectsLessons: Lesson[] = [
  {
    "slug": "project-portfolio-site",
    "title": "Project: Personal Portfolio",
    "track": "projects",
    "level": "advanced",
    "order": 1,
    "estimatedMinutes": 180,
    "summary": "Capstone #1 — Build and deploy a hiring-grade personal portfolio with Next.js App Router, case studies, accessibility, and Lighthouse 95+. This is a guided build narrative from architecture to resume bullet.",
    "objectives": [
      "Design portfolio information architecture before writing code",
      "Scaffold Next.js with TypeScript, Tailwind, and component structure",
      "Build responsive hero, projects, about, and contact sections",
      "Write case studies with problem, stack, and measurable outcome",
      "Deploy to Vercel with custom domain and pass Lighthouse audit"
    ],
    "whatIs": "### What you are building\n\nA **personal portfolio** is not a tutorial clone — it is a product recruiters open in 10 seconds to decide if you ship real work. This capstone produces a deployed Next.js site with live project links, readable case studies, and performance scores that survive a hiring manager's Lighthouse tab.\n\n### Architecture breakdown\n\n```\n┌─────────────────────────────────────────────────────────┐\n│  app/                                                   │\n│  ├── layout.tsx      Root layout, fonts, metadata       │\n│  ├── page.tsx        Home — hero + featured projects    │\n│  ├── projects/       Project list + [slug] case study   │\n│  ├── about/page.tsx  Bio, skills, timeline              │\n│  └── contact/        Form or mailto + social links      │\n├─────────────────────────────────────────────────────────┤\n│  components/                                            │\n│  ├── layout/         Header, Footer, MobileNav        │\n│  ├── sections/       Hero, ProjectGrid, Skills          │\n│  └── ui/             Button, Card, Badge (shadcn/ui)    │\n├─────────────────────────────────────────────────────────┤\n│  content/            projects.json or MDX case studies │\n│  lib/                utils, metadata helpers            │\n└─────────────────────────────────────────────────────────┘\n```\n\n**Data flow:** static content (JSON/MDX) → Server Components render HTML → client islands only where needed (theme toggle, mobile menu).\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **Next.js App Router** | SSG/SSR, SEO, file-based routing | Vite + React — more manual SEO |\n| **TypeScript** | Props and content types catch bugs early | Plain JS — fine for tiny sites |\n| **Tailwind CSS** | Fast responsive layout, consistent spacing | CSS Modules — more files |\n| **shadcn/ui** | Accessible primitives you own in repo | Heavy UI kit — harder to customize |\n| **Vercel** | Zero-config Next deploy, preview URLs | Netlify, Cloudflare Pages |\n\n**Do not** add Redux, a CMS, or a database for v1. Content in git is enough.",
    "whyUse": "Recruiters open your portfolio before your GitHub. A cohesive Next.js product proves HTML, CSS, TypeScript, React, deployment, and taste in one URL. This is the highest-ROI capstone in the track.",
    "whenToUse": "**Reach for Project: Personal Portfolio when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Information architecture",
        "body": "List pages: Home, Projects (3+), About, Contact. Sketch mobile wireframe first. Decide hero headline (role + niche), CTA (View Work / Contact), and which 3 projects get case studies."
      },
      {
        "title": "Phase 2 — Scaffold the repo",
        "body": "Run npx create-next-app@latest portfolio --ts --tailwind --app --eslint. Add shadcn/ui init. Create folders: components/layout, components/sections, content/projects.json. Push to GitHub on day one."
      },
      {
        "title": "Phase 3 — Design system tokens",
        "body": "Pick font pair (e.g. Inter + mono for code). Define CSS variables for light/dark. Set max-width container (max-w-5xl), section spacing (py-16 md:py-24), and focus ring styles before building sections."
      },
      {
        "title": "Phase 4 — Layout shell",
        "body": "Build Header with logo, nav links, mobile drawer. Footer with GitHub, LinkedIn, email. Use semantic landmarks: header, main, footer. Test keyboard tab order through nav."
      },
      {
        "title": "Phase 5 — Hero + social proof",
        "body": "Hero: name, role, one-line value prop, primary CTA, optional avatar. Add tech stack badges or 'Previously at X' if applicable. No lorem ipsum — write copy you would say in an interview."
      },
      {
        "title": "Phase 6 — Project cards + case studies",
        "body": "ProjectCard: screenshot, title, 2-line summary, live URL, GitHub link, tech tags. Case study page: Problem → Your role → Stack → Outcome with metrics (e.g. 'LCP 1.4s', '40% fewer support tickets')."
      },
      {
        "title": "Phase 7 — About + contact",
        "body": "About: short narrative, skills grouped (Languages, Frameworks, Tools), optional timeline. Contact: form with validation or mailto: plus copy-to-clipboard email. Honeypot or Turnstile if you add a server action."
      },
      {
        "title": "Phase 8 — Dark mode + motion",
        "body": "Theme toggle with next-themes, respect prefers-color-scheme. Subtle transitions only — no distracting parallax. Verify contrast ratios in both themes (WCAG AA)."
      },
      {
        "title": "Phase 9 — SEO + metadata",
        "body": "generateMetadata on layout and project pages. Open Graph image (static or @vercel/og). sitemap.ts, robots.ts. alt text on every project screenshot."
      },
      {
        "title": "Phase 10 — Performance pass",
        "body": "Use next/image for photos. Lazy-load below-fold images. Run Lighthouse — fix LCP (hero image size), CLS (reserve image dimensions), accessibility (heading order, labels)."
      },
      {
        "title": "Phase 11 — Deploy + domain",
        "body": "Connect repo to Vercel. Set production branch main. Add custom domain, verify HTTPS. Test preview deploy on a PR before merging."
      },
      {
        "title": "Phase 12 — README + resume",
        "body": "README: screenshot, live URL, stack, local setup. Add portfolio URL to resume header, LinkedIn featured, and email signature. Write one LinkedIn post announcing the ship."
      }
    ],
    "example": "```tsx\n// app/page.tsx — Server Component hero\nimport { ProjectGrid } from \"@/components/sections/ProjectGrid\";\nimport { projects } from \"@/content/projects\";\n\nexport default function Home() {\n  return (\n    <main>\n      <section className=\"py-24\">\n        <h1 className=\"text-4xl font-bold tracking-tight\">\n          Jane Developer — Frontend Engineer\n        </h1>\n        <p className=\"mt-4 text-lg text-muted-foreground max-w-2xl\">\n          I build accessible, fast web apps with React, TypeScript, and Next.js.\n        </p>\n        <a href=\"/projects\" className=\"mt-8 inline-flex btn-primary\">\n          View my work\n        </a>\n      </section>\n      <ProjectGrid items={projects.slice(0, 3)} />\n    </main>\n  );\n}\n```",
    "realWorld": "### What to put on your resume\n\n- **Portfolio:** janedeveloper.dev (live link in header)\n- **Bullet:** \"Designed and deployed personal portfolio (Next.js, TypeScript, Tailwind) achieving Lighthouse 96 performance and WCAG AA accessibility\"\n- **Bullet:** \"Authored 3 technical case studies documenting architecture decisions and measurable outcomes\"\n\n### Interview talking points\n\nExplain why Server Components for static sections, how you structured content without a CMS, and one Lighthouse fix you made (e.g. font subsetting, image sizes).\n\nThis DevLearn app itself follows portfolio-grade Next.js structure.",
    "commonMistakes": "### Common mistakes shipping portfolios\n\n1. **Broken mobile nav** — hamburger that does not trap focus or close on Escape\n2. **No live project links** — GitHub-only repos recruiters will not clone\n3. **Generic copy** — \"passionate developer\" without role, stack, or outcome\n4. **Tutorial clone layout** — identical purple-gradient template as 10,000 others\n5. **No custom domain** — yourname.vercel.app signals you stopped at deploy\n6. **Huge unoptimized hero video** — destroys LCP; use static image or poster\n7. **Missing alt text and skip link** — fails a11y audit hiring teams run\n8. **Case studies without metrics** — \"built a todo app\" vs \"shipped CRUD with auth, 12 E2E tests\"",
    "tryIt": "Create repo portfolio-v1 today. Ship Phase 1–4 this week: scaffold, layout shell, hero with real copy, one ProjectCard with live + GitHub links. Run Lighthouse on localhost and fix the top accessibility issue.",
    "quiz": [
      {
        "question": "Portfolio v1 content should live in…",
        "options": [
          "Production database",
          "Git (JSON/MDX) without CMS",
          "Browser localStorage only",
          "Email attachments"
        ],
        "answer": 1
      },
      {
        "question": "Recruiters need project cards with…",
        "options": [
          "Only GitHub links",
          "Live deploy URL and GitHub",
          "PDF screenshots only",
          "Lorem ipsum descriptions"
        ],
        "answer": 1
      },
      {
        "question": "Next.js App Router helps portfolio SEO via…",
        "options": [
          "Flash plugins",
          "Server Components and generateMetadata",
          "Table layouts",
          "Inline styles only"
        ],
        "answer": 1
      },
      {
        "question": "Lighthouse performance fix for LCP often involves…",
        "options": [
          "Adding more fonts",
          "Optimizing hero image size and priority",
          "Removing semantic HTML",
          "Disabling HTTPS"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-weather-dashboard",
    "title": "Project: Weather API Dashboard",
    "track": "projects",
    "level": "advanced",
    "order": 2,
    "estimatedMinutes": 150,
    "summary": "Capstone #2 — Build a production-quality weather dashboard: typed API integration, loading/error/empty states, geolocation UX, TanStack Query caching, and secure env handling. Guided from architecture to resume line.",
    "objectives": [
      "Integrate OpenWeather or similar API with TypeScript types",
      "Build search, current conditions, and forecast UI",
      "Handle loading, error, empty, and retry states explicitly",
      "Cache requests with TanStack Query and staleTime",
      "Keep API keys out of the client bundle"
    ],
    "whatIs": "### What you are building\n\nA **weather dashboard** is the classic API-integration portfolio piece — but most versions are ugly, leak API keys, and show a spinner forever on error. This capstone teaches the **full client-server data flow** interviewers ask about: fetch, types, cache, env vars, and UI states.\n\n### Architecture breakdown\n\n```\n┌──────────────────┐     ┌─────────────────────┐     ┌─────────────────┐\n│  WeatherDashboard │────▶│  TanStack Query      │────▶│  API layer       │\n│  (search, cards)  │     │  queryKey, staleTime │     │  fetchWeather()  │\n└──────────────────┘     └─────────────────────┘     └────────┬────────┘\n                                                                │\n                    ┌───────────────────────────────────────────┘\n                    ▼\n         ┌──────────────────────┐\n         │  Route Handler (opt) │  GET /api/weather?city=London\n         │  reads OPENWEATHER_KEY │  — key stays server-side\n         └──────────────────────┘\n```\n\n**UI regions:** SearchBar → CurrentWeatherCard → HourlyStrip → WeeklyForecast → ErrorBanner / Skeleton.\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **Next.js Route Handler** | Hides API key from browser | Direct client fetch — key exposed |\n| **TanStack Query** | Cache, dedupe, refetch, staleTime | useEffect + useState — manual cache |\n| **Zod** | Runtime validation of API JSON | Trust API shape — breaks in prod |\n| **Tailwind + Grid** | Responsive forecast layout | CSS Grid raw — slower iteration |\n\n```typescript\ninterface WeatherCurrent {\n  city: string;\n  tempC: number;\n  description: string;\n  icon: string;\n  humidity: number;\n  windKph: number;\n}\n```",
    "whyUse": "Every frontend interview includes 'how do you fetch data?' and 'what happens when the API fails?' A polished weather app answers both with code you can screen-share.",
    "whenToUse": "**Reach for Project: Weather API Dashboard when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — API account + env",
        "body": "Register OpenWeather (or Open-Meteo for no-key MVP). Create .env.local with OPENWEATHER_API_KEY=. Add .env* to .gitignore. Never paste key in client components."
      },
      {
        "title": "Phase 2 — Typed API module",
        "body": "Create lib/weather.ts with fetchWeather(city): Promise<WeatherCurrent>. Define TypeScript interfaces. Add Zod schema parse — throw typed error on bad shape."
      },
      {
        "title": "Phase 3 — Server proxy route",
        "body": "app/api/weather/route.ts reads query param city, calls OpenWeather with server env key, returns JSON. Client fetches /api/weather?city=London — same origin, no CORS, no leaked key."
      },
      {
        "title": "Phase 4 — TanStack Query setup",
        "body": "Wrap app in QueryClientProvider. useQuery({ queryKey: ['weather', city], queryFn, enabled: !!city, staleTime: 5 * 60 * 1000 }). Explain staleTime in comments."
      },
      {
        "title": "Phase 5 — Search UX",
        "body": "Controlled input, debounce 300ms, submit on Enter. Clear button. Show 'Search a city' empty state before first query. Disable search while loading."
      },
      {
        "title": "Phase 6 — Loading + skeleton UI",
        "body": "isLoading → skeleton cards matching final layout (no layout shift). isFetching with cached data → subtle refresh indicator. Never blank the screen on refetch."
      },
      {
        "title": "Phase 7 — Error + retry",
        "body": "isError → friendly message ('City not found' vs 'Network error'). Retry button calls refetch(). Log errors to console in dev only."
      },
      {
        "title": "Phase 8 — Current + forecast views",
        "body": "Current: temp, feels-like, icon, description, humidity, wind. Forecast: 5–7 day row or grid. Use consistent units (°C/°F toggle optional pro touch)."
      },
      {
        "title": "Phase 9 — Geolocation (optional)",
        "body": "navigator.geolocation.getCurrentPosition with permission prompt. Handle denied, timeout, unsupported. Reverse geocode to city name for query."
      },
      {
        "title": "Phase 10 — Responsive polish",
        "body": "Mobile: stack cards, large tap targets. Tablet: 2-column. Desktop: sidebar search + main forecast. Dark mode matching portfolio."
      },
      {
        "title": "Phase 11 — Deploy env vars",
        "body": "Vercel → Settings → Environment Variables → OPENWEATHER_API_KEY for Production. Redeploy. Smoke test production URL with 3 cities."
      },
      {
        "title": "Phase 12 — Document + resume",
        "body": "README section 'Architecture: server proxy for API key'. Screenshot of error state. Resume bullet below."
      }
    ],
    "example": "```typescript\nconst { data, isLoading, isError, error, refetch } = useQuery({\n  queryKey: [\"weather\", city],\n  queryFn: () => fetch(\"/api/weather?city=\" + encodeURIComponent(city))\n    .then((r) => { if (!r.ok) throw new Error(\"Not found\"); return r.json(); }),\n  enabled: city.length > 0,\n  staleTime: 5 * 60 * 1000,\n});\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Built weather dashboard (React, TypeScript, TanStack Query) with server-side API proxy, Zod validation, and explicit loading/error UX\"\n- **Demo:** Include GIF showing search → skeleton → data → error retry\n\nInterviewers will ask: \"Why not call the API from the browser?\" — answer: key exposure and CORS.",
    "commonMistakes": "### Common mistakes shipping API projects\n\n1. **API key in client bundle** — visible in Network tab and GitHub\n2. **No error UI** — infinite spinner or white screen on 404\n3. **fetch without res.ok check** — treats 500 as success\n4. **No empty state** — confusing first load\n5. **Refetch on every keystroke** — debounce search input\n6. **Ugly default icon layout** — invest 30 min in card typography\n7. **Ignoring rate limits** — cache with staleTime, do not hammer API\n8. **CORS hack extensions** — fix server/proxy, not browser plugins",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: Weather API Dashboard by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: Weather API Dashboard example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: Weather API Dashboard: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: Weather API Dashboard to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "API key should be read in…",
        "options": [
          "Client useEffect",
          "Server Route Handler env",
          "HTML comment",
          "CSS file"
        ],
        "answer": 1
      },
      {
        "question": "TanStack Query staleTime controls…",
        "options": [
          "CSS color",
          "How long cached data stays fresh",
          "Git branches",
          "SQL schema"
        ],
        "answer": 1
      },
      {
        "question": "fetch returns 404 — you must…",
        "options": [
          "Assume success",
          "Check res.ok before json()",
          "Delete the app",
          "Use innerHTML"
        ],
        "answer": 1
      },
      {
        "question": "Loading skeleton prevents…",
        "options": [
          "Caching",
          "Cumulative layout shift (CLS)",
          "TypeScript",
          "HTTPS"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-todo-fullstack",
    "title": "Project: Production Todo App",
    "track": "projects",
    "level": "advanced",
    "order": 3,
    "estimatedMinutes": 200,
    "summary": "Capstone #3 — Production todo app with auth, Postgres persistence, optimistic updates, filters, and tests. The guided narrative for the CRUD + auth pattern that appears in 80% of SaaS interviews.",
    "objectives": [
      "Model User and Todo in database with proper relations",
      "Implement signup, login, and protected dashboard route",
      "Build CRUD API with authorization checks per user",
      "Add optimistic UI updates with rollback on failure",
      "Write component tests and one Playwright E2E happy path"
    ],
    "whatIs": "### What you are building\n\nNot another localStorage tutorial — a **full-stack todo app** with accounts, persisted todos, filters, and test coverage. This is the project you point to when asked \"have you built CRUD with auth?\"\n\n### Architecture breakdown\n\n```\n┌─────────────┐    ┌──────────────────┐    ┌─────────────────┐\n│  /dashboard │───▶│  Auth middleware  │───▶│  TodoList UI    │\n│  (client)   │    │  session check    │    │  filters, forms │\n└──────┬──────┘    └──────────────────┘    └────────┬────────┘\n       │                                            │\n       │         TanStack Query mutations            │\n       ▼                                            ▼\n┌──────────────────────────────────────────────────────────────┐\n│  API Routes: GET/POST /api/todos  PATCH/DELETE /api/todos/id │\n│  — verifies session, scopes queries to session.user.id       │\n└──────────────────────────────┬───────────────────────────────┘\n                               ▼\n                    ┌─────────────────────┐\n                    │  Supabase / Prisma  │\n                    │  User 1───* Todo    │\n                    └─────────────────────┘\n```\n\n**Data model:** User (id, email) → Todo (id, userId, title, done, dueDate?, createdAt).\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **Supabase** | Auth + Postgres + RLS in one | Custom JWT + Express — more setup |\n| **Next.js Route Handlers** | Same repo for UI + API | Separate Express server |\n| **TanStack Query** | Optimistic mutations + cache | Redux — heavier for todo scope |\n| **Playwright** | E2E login → add → toggle | Cypress — also fine |\n| **RTL** | Component tests for TodoList | None — red flag in interviews |",
    "whyUse": "CRUD + auth is the DNA of Linear, Notion, Jira. Shipping this proves you understand data ownership, API design, optimistic UI, and testing — not just useState.",
    "whenToUse": "**Reach for Project: Production Todo App when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Schema design",
        "body": "Define User and Todo tables. Todo.userId FK with onDelete cascade. Indexes on userId + done. Write SQL or Prisma schema before UI."
      },
      {
        "title": "Phase 2 — Auth provider setup",
        "body": "Supabase Auth or NextAuth with email provider. Enable email confirmation in prod. Create /login and /signup pages with Zod form validation."
      },
      {
        "title": "Phase 3 — Protected routes",
        "body": "middleware.ts redirects unauthenticated users from /dashboard to /login. Server layout calls getSession — pass user to children or redirect."
      },
      {
        "title": "Phase 4 — List API (GET)",
        "body": "GET /api/todos returns only todos for session.user.id. Support query ?filter=active|done|all. Return 401 if no session."
      },
      {
        "title": "Phase 5 — Create + delete API",
        "body": "POST validates title non-empty. DELETE verifies todo belongs to user before remove. Never trust client-sent userId."
      },
      {
        "title": "Phase 6 — Patch toggle API",
        "body": "PATCH /api/todos/:id toggles done or updates title. Return updated row. 404 if not found or wrong user."
      },
      {
        "title": "Phase 7 — TodoList UI",
        "body": "Input + Add button. List with checkbox, title, delete. Filter tabs: All / Active / Done. Empty state per filter. Keyboard: Enter to add."
      },
      {
        "title": "Phase 8 — Optimistic mutations",
        "body": "useMutation onMutate: cancel queries, snapshot cache, set done=true instantly. onError: rollback snapshot. onSettled: invalidate todos query."
      },
      {
        "title": "Phase 9 — Error + edge cases",
        "body": "Toast or inline error on failed mutation. Undo delete within 5s (optional). Handle session expiry — redirect to login with message."
      },
      {
        "title": "Phase 10 — Component tests",
        "body": "RTL: render TodoList with mock todos, click checkbox, assert callback. Test filter hides completed items."
      },
      {
        "title": "Phase 11 — E2E happy path",
        "body": "Playwright: signup or seed user → login → add 'Buy milk' → toggle done → filter Active → expect hidden. Run in CI on PR."
      },
      {
        "title": "Phase 12 — Deploy + resume",
        "body": "Supabase prod project + Vercel env vars. Seed demo account for recruiters. README with architecture diagram. Resume bullets below."
      }
    ],
    "example": "```typescript\nconst toggleMutation = useMutation({\n  mutationFn: (id: string) => patchTodo(id, { done: true }),\n  onMutate: async (id) => {\n    await queryClient.cancelQueries({ queryKey: [\"todos\"] });\n    const prev = queryClient.getQueryData<Todo[]>([\"todos\"]);\n    queryClient.setQueryData([\"todos\"], (old: Todo[]) =>\n      old.map((t) => (t.id === id ? { ...t, done: !t.done } : t))\n    );\n    return { prev };\n  },\n  onError: (_e, _id, ctx) => queryClient.setQueryData([\"todos\"], ctx?.prev),\n  onSettled: () => queryClient.invalidateQueries({ queryKey: [\"todos\"] }),\n});\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Shipped full-stack todo app (Next.js, Supabase, TypeScript) with JWT auth, Row Level Security, optimistic updates, and Playwright E2E tests\"\n- **Talking point:** Explain why todos are scoped server-side, not client-side\n\nLinear and Todoist are this pattern at scale with real-time sync and teams.",
    "commonMistakes": "### Common mistakes shipping full-stack todos\n\n1. **localStorage only** — fine for learning, not for pro capstone\n2. **No auth** — anyone can guess /api/todos and see all data\n3. **Trusting client userId** — always derive user from session server-side\n4. **Zero tests** — at minimum one E2E happy path\n5. **No optimistic UI** — feels sluggish vs Notion/Linear\n6. **Missing empty states** — 'No active todos' per filter\n7. **No loading on initial fetch** — flash of empty list\n8. **Deleting without confirm** — accidental data loss; add undo instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: Production Todo App by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: Production Todo App example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: Production Todo App: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: Production Todo App to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Todos must be filtered server-side by…",
        "options": [
          "Client localStorage key",
          "Session user id from auth",
          "Random UUID from URL",
          "CSS class name"
        ],
        "answer": 1
      },
      {
        "question": "Optimistic UI updates UI…",
        "options": [
          "After server only",
          "Before server confirms, with rollback",
          "Never",
          "Only in CSS"
        ],
        "answer": 1
      },
      {
        "question": "CRUD stands for…",
        "options": [
          "Create Read Update Delete",
          "CSS Rules Utility Design",
          "Cache Read Upload Download",
          "Git only"
        ],
        "answer": 0
      },
      {
        "question": "E2E test should cover…",
        "options": [
          "Only CSS",
          "Login through toggle todo flow",
          "Database migration only",
          "README spelling"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-ecommerce-product",
    "title": "Project: E-commerce Product Page",
    "track": "projects",
    "level": "advanced",
    "order": 4,
    "estimatedMinutes": 160,
    "summary": "Capstone #4 — E-commerce product page with image gallery, variant selection, cart state, accessible forms, and mobile sticky CTA. Commerce UI patterns agencies and retail interviews expect.",
    "objectives": [
      "Build keyboard-accessible image gallery with thumbnails",
      "Wire variant selection to price, SKU, and stock display",
      "Manage cart state with Zustand or Context + persistence",
      "Implement mobile sticky add-to-cart bar",
      "Validate variant selection before add-to-cart"
    ],
    "whatIs": "### What you are building\n\nA **product detail page (PDP)** — the highest-traffic page type in e-commerce. You are not building checkout or payments (v1); you are proving **complex component state**, accessibility, and mobile commerce UX.\n\n### Architecture breakdown\n\n```\n┌────────────────────────────────────────────────────────────┐\n│  ProductPage                                               │\n│  ┌─────────────┐  ┌──────────────────────────────────────┐ │\n│  │ Gallery     │  │ Title, price, variant pickers        │ │\n│  │ main + thumbs│  │ AddToCart → cart store              │ │\n│  └─────────────┘  │ Reviews + specs table                │ │\n│                   └──────────────────────────────────────┘ │\n│  Mobile: StickyBottomBar (price + Add to Cart)             │\n└────────────────────────────────────────────────────────────┘\n         │\n         ▼\n┌─────────────────┐     ┌──────────────────┐\n│  useProduct()   │     │  useCartStore    │\n│  selectedVariant│     │  items[], add()  │\n└─────────────────┘     └──────────────────┘\n```\n\n**State graph:** selectedColor + selectedSize → resolved SKU → price, stock, gallery images.\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **Zustand** | Simple cart store, persist middleware | Context — more boilerplate |\n| **JSON mock products** | No backend needed for v1 | Shopify Storefront API — phase 2 |\n| **Headless UI / Radix** | Accessible radio groups for sizes | Div onClick — fails a11y |\n| **next/image** | Gallery performance | Raw img — slower LCP |",
    "whyUse": "**Project: E-commerce Product Page** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: E-commerce Product Page when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Product data model",
        "body": "JSON: id, name, basePrice, images[], variants[{ sku, color, size, price, stock, imageIndex }]. Include 2 colors × 3 sizes minimum for realistic UI."
      },
      {
        "title": "Phase 2 — Page layout desktop",
        "body": "Two-column: gallery left (50%), details right. Breadcrumb, title, price, variant pickers, description, specs accordion."
      },
      {
        "title": "Phase 3 — Image gallery",
        "body": "Main image syncs with selected thumbnail. Arrow keys cycle images. aria-label on thumbs. Zoom on click optional."
      },
      {
        "title": "Phase 4 — Variant pickers",
        "body": "Color swatches as radio group. Size buttons disable when out of stock. On change: update price, SKU label, main image, stock message."
      },
      {
        "title": "Phase 5 — Add to cart logic",
        "body": "Validate both color and size selected — show inline error if not. Quantity stepper min 1 max stock. add({ sku, name, price, qty, image })."
      },
      {
        "title": "Phase 6 — Cart store",
        "body": "Zustand with persist to localStorage. items[], add, remove, updateQty, totalItems, subtotal. Cart icon in header with badge count."
      },
      {
        "title": "Phase 7 — Cart drawer or page",
        "body": "Slide-over cart: line items, qty stepper, remove, subtotal. Empty cart state. 'Checkout' button disabled with 'UI demo only' label."
      },
      {
        "title": "Phase 8 — Reviews + specs",
        "body": "Static reviews list with stars. Specs as definition list or table. Semantic HTML for SEO."
      },
      {
        "title": "Phase 9 — Mobile layout",
        "body": "Single column. Sticky bottom bar: price + Add to Cart always visible. Gallery swipe-friendly. Touch targets ≥ 44px."
      },
      {
        "title": "Phase 10 — Accessibility audit",
        "body": "Focus visible on variant buttons. Live region announces price change. Form errors linked with aria-describedby."
      },
      {
        "title": "Phase 11 — Performance",
        "body": "next/image sizes for gallery. Preload hero product image. Lighthouse on mobile."
      },
      {
        "title": "Phase 12 — Ship + resume",
        "body": "Deploy. Screenshot desktop + mobile sticky bar. Document state flow in README."
      }
    ],
    "example": "```typescript\nconst useCart = create<CartState>()(\n  persist(\n    (set, get) => ({\n      items: [],\n      add: (item) => set((s) => ({ items: [...s.items, item] })),\n      subtotal: () => get().items.reduce((n, i) => n + i.price * i.qty, 0),\n    }),\n    { name: \"cart-storage\" }\n  )\n);\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Built e-commerce product page (React, TypeScript, Zustand) with variant-driven pricing, accessible gallery, and persisted cart state\"\n- **Portfolio:** Side-by-side desktop/mobile screenshot\n\nShopify themes, Amazon PDP, Nike product pages — same UX problems at billion-dollar scale.",
    "commonMistakes": "### Common mistakes shipping product pages\n\n1. **No variant validation** — add to cart without size selected\n2. **Cart lost on refresh** — use persist middleware\n3. **Tiny touch targets** — 32px buttons on mobile\n4. **Price does not update** — variant state not wired to display\n5. **Gallery without keyboard nav** — fails accessibility audit\n6. **Out-of-stock sizes still clickable** — disable with aria-disabled\n7. **Layout shift on image load** — set width/height aspect ratio\n8. **Fake checkout** — label clearly as UI-only demo",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: E-commerce Product Page by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: E-commerce Product Page example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: E-commerce Product Page: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: E-commerce Product Page to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Variant selection should update…",
        "options": [
          "Git remote",
          "Price, SKU, and stock display",
          "DNS records",
          "SQL only"
        ],
        "answer": 1
      },
      {
        "question": "Cart persistence on refresh uses…",
        "options": [
          "Session-only RAM",
          "localStorage via persist middleware",
          "CSS variables",
          "Email"
        ],
        "answer": 1
      },
      {
        "question": "Size picker should use…",
        "options": [
          "div onClick only",
          "Accessible radio group pattern",
          "iframe",
          "Flash"
        ],
        "answer": 1
      },
      {
        "question": "Mobile commerce often needs…",
        "options": [
          "Sticky add-to-cart bar",
          "Table-only layout",
          "No buttons",
          "Pop-up ads"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-admin-dashboard",
    "title": "Project: Admin Dashboard",
    "track": "projects",
    "level": "advanced",
    "order": 5,
    "estimatedMinutes": 200,
    "summary": "Capstone #5 — Enterprise admin dashboard: collapsible sidebar shell, KPI cards, sortable/filterable data table, revenue chart, role-based nav, and loading skeletons. The B2B UI pattern every SaaS job uses.",
    "objectives": [
      "Build responsive dashboard shell with sidebar and topbar",
      "Render KPI metrics from mock or real API",
      "Implement TanStack Table with sort, filter, pagination",
      "Add line chart for time-series data",
      "Show/hide nav items based on user role"
    ],
    "whatIs": "### What you are building\n\nAn **admin dashboard** is not a pretty landing page — it is a **data-dense workspace** where operators spend 8 hours a day. This capstone teaches layout shells, tables, charts, and RBAC UI — the interview stack for fintech, analytics, and B2B startups.\n\n### Architecture breakdown\n\n```\n┌────────┬──────────────────────────────────────────────────┐\n│Sidebar │ Topbar (search, user menu, notifications)      │\n│        ├──────────────────────────────────────────────────┤\n│ Nav    │ KPI Grid (4 cards: revenue, users, churn, MRR)   │\n│ items  ├──────────────────────────────────────────────────┤\n│        │ ChartPanel (Recharts line — revenue 12mo)        │\n│        ├──────────────────────────────────────────────────┤\n│        │ DataTable (users: sort, filter, paginate)        │\n└────────┴──────────────────────────────────────────────────┘\n\nMobile: Sidebar → drawer overlay, hamburger toggle\n```\n\n**Route structure:** /dashboard (overview), /dashboard/users, /dashboard/settings (admin only).\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **TanStack Table** | Headless sort/filter/pagination | Hand-rolled table — bugs at scale |\n| **Recharts** | React-native charts, good defaults | Chart.js — canvas, less React-ish |\n| **shadcn/ui Table** | Styled primitives + a11y | Raw HTML table — more work |\n| **Mock API or MSW** | Realistic loading delays | Hardcoded arrays only — skip loading UX |\n| **Zustand/Context for role** | Demo RBAC without full auth | Real auth — combine with auth capstone |",
    "whyUse": "Stripe Dashboard, Vercel Analytics, internal tools at every Series B company — same sidebar + table + chart DNA. Proving you can build this unlocks enterprise frontend roles.",
    "whenToUse": "**Reach for Project: Admin Dashboard when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Shell layout",
        "body": "Flex min-h-screen: fixed sidebar w-64, main flex-1. Sidebar: logo, nav links with icons, collapse to icons-only on desktop toggle."
      },
      {
        "title": "Phase 2 — Responsive drawer",
        "body": "Below md breakpoint: hide sidebar, hamburger opens sheet/drawer. Trap focus in drawer. Close on route change and Escape."
      },
      {
        "title": "Phase 3 — Topbar",
        "body": "Breadcrumb or page title, search input (UI only OK), avatar dropdown with role label (Admin / Viewer)."
      },
      {
        "title": "Phase 4 — KPI cards",
        "body": "Four cards: metric value, delta %, sparkline optional. Fetch from /api/stats or mock with 800ms delay. Skeleton while loading."
      },
      {
        "title": "Phase 5 — Chart panel",
        "body": "Recharts LineChart: 12 months revenue. Responsive container. Tooltip, legend, axis labels. Empty state if no data."
      },
      {
        "title": "Phase 6 — Users table data",
        "body": "Mock 50–100 users: name, email, role, status, lastActive. Type with TypeScript interface."
      },
      {
        "title": "Phase 7 — TanStack Table",
        "body": "Column defs, getCoreRowModel, getSortedRowModel, getFilteredRowModel, getPaginationRowModel. Header click sorts. Global filter on search."
      },
      {
        "title": "Phase 8 — Pagination UI",
        "body": "Previous/Next, page size select (10/25/50), 'Showing 1–10 of 87'. Disable buttons at boundaries."
      },
      {
        "title": "Phase 9 — RBAC nav",
        "body": "role === 'admin' shows Settings link; viewer sees read-only badge on table actions. Document in README — UI-only RBAC for demo."
      },
      {
        "title": "Phase 10 — Row actions",
        "body": "Dropdown: View, Edit (admin), Disable. Confirm modal on destructive action. Toast on success."
      },
      {
        "title": "Phase 11 — Loading + empty states",
        "body": "Skeleton rows during fetch. 'No users match filter' empty state. Error banner with retry."
      },
      {
        "title": "Phase 12 — Polish + resume",
        "body": "Dark mode. Deploy. Screenshot wide + mobile drawer. Resume bullet on data density and a11y."
      }
    ],
    "example": "```tsx\n<div className=\"flex min-h-screen bg-background\">\n  <Sidebar role={user.role} collapsed={collapsed} />\n  <div className=\"flex flex-1 flex-col\">\n    <Topbar onMenuClick={() => setDrawerOpen(true)} />\n    <main className=\"flex-1 p-6 space-y-6\">\n      <KpiGrid stats={stats} loading={isLoading} />\n      <RevenueChart data={chartData} />\n      <UsersTable columns={columns} data={users} />\n    </main>\n  </div>\n</div>\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Developed admin dashboard (React, TanStack Table, Recharts) with sortable paginated data grid, KPI analytics, and role-based navigation\"\n- **Interview:** Explain headless table vs rendering 1000 DOM rows\n\nEvery internal ops tool at Shopify, Stripe, and mid-market SaaS shares this layout.",
    "commonMistakes": "### Common mistakes shipping dashboards\n\n1. **Cramped mobile** — tables need horizontal scroll or card fallback\n2. **No loading states** — flash empty then data feels broken\n3. **1000 rows without pagination** — browser hangs\n4. **Chart without responsive container** — overflows on mobile\n5. **Sort indicators missing** — users cannot see active column\n6. **RBAC only on client** — document that real app needs server checks too\n7. **Low contrast charts** — illegible in dark mode\n8. **No empty filter state** — confusing when search returns zero",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: Admin Dashboard by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: Admin Dashboard example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: Admin Dashboard: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: Admin Dashboard to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Dashboard layout typically uses…",
        "options": [
          "Sidebar + main content area",
          "Email HTML tables only",
          "Single full-width image",
          "Flash embed"
        ],
        "answer": 0
      },
      {
        "question": "TanStack Table provides…",
        "options": [
          "Database hosting",
          "Headless table logic for React",
          "CSS preprocessor",
          "Git hosting"
        ],
        "answer": 1
      },
      {
        "question": "RBAC in UI demo means…",
        "options": [
          "Random CSS",
          "Role-based menu visibility",
          "No users",
          "SQL injection"
        ],
        "answer": 1
      },
      {
        "question": "Pagination prevents…",
        "options": [
          "Sorting",
          "Rendering thousands of rows at once",
          "TypeScript",
          "Charts"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-blog-cms",
    "title": "Project: Blog with MDX",
    "track": "projects",
    "level": "advanced",
    "order": 6,
    "estimatedMinutes": 140,
    "summary": "Capstone #6 — Developer blog with MDX articles, syntax highlighting, per-post SEO, sitemap, and RSS. Content engineering for personal brand and technical writing samples.",
    "objectives": [
      "Set up MDX or contentlayer for file-based posts",
      "Build blog index and dynamic [slug] routes with SSG",
      "Add syntax highlighting to code blocks",
      "Generate metadata, OG tags, sitemap, and RSS feed",
      "Publish 3 real technical articles"
    ],
    "whatIs": "### What you are building\n\nA **technical blog** powered by MDX — not WordPress. File-based content in git, rendered by Next.js with syntax highlighting and SEO. Hiring managers read your posts to judge communication skill.\n\n### Architecture breakdown\n\n```\ncontent/\n  posts/\n    hello-world.mdx\n    how-i-built-dashboard.mdx\napp/\n  blog/\n    page.tsx           # list all posts (sorted by date)\n    [slug]/page.tsx    # single post — generateStaticParams\n  sitemap.ts\n  feed.xml/route.ts    # RSS\nlib/\n  posts.ts             # getAllPosts(), getPostBySlug()\n```\n\n**Render pipeline:** read MDX file → parse frontmatter → compile MDX → inject CodeBlock component for fences → static HTML at build time.\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **MDX** | Markdown + React components in posts | Plain Markdown — no interactive demos |\n| **next-mdx-remote / Contentlayer** | Next.js integration | Custom remark pipeline — more config |\n| **rehype-pretty-code / Shiki** | Accurate syntax colors | Plain pre tags — looks amateur |\n| **generateStaticParams** | SSG all slugs at build | SSR only — slower, worse SEO |\n| **@vercel/og** | Dynamic OG images per post | Single generic OG image |",
    "whyUse": "**Project: Blog with MDX** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Blog with MDX when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Content structure",
        "body": "Frontmatter schema: title, date, description, tags[], draft?: boolean. Create lib/posts.ts to read directory and sort by date descending."
      },
      {
        "title": "Phase 2 — MDX pipeline",
        "body": "Install MDX deps. Configure mdx-components.tsx mapping h2, Code, Callout. Test render one .mdx file in isolation."
      },
      {
        "title": "Phase 3 — Blog index page",
        "body": "/blog lists PostCard: title, date, description excerpt, tags. Paginate if > 10 posts. RSS link in footer."
      },
      {
        "title": "Phase 4 — Dynamic post route",
        "body": "app/blog/[slug]/page.tsx — generateStaticParams from all slugs. notFound() for invalid slug. Prose typography plugin for readable body."
      },
      {
        "title": "Phase 5 — Syntax highlighting",
        "body": "Configure Shiki or rehype-pretty-code with theme matching site dark mode. Line numbers optional. Copy button on code blocks pro touch."
      },
      {
        "title": "Phase 6 — MDX components",
        "body": "Shortcodes: Callout type=warning, Tweet embed, internal Link. Keep bundle small — lazy load heavy embeds."
      },
      {
        "title": "Phase 7 — SEO per post",
        "body": "generateMetadata: title, description, openGraph.article.publishedTime, twitter.card. Canonical URL."
      },
      {
        "title": "Phase 8 — OG images",
        "body": "Static OG per post or dynamic @vercel/og with title on gradient. Verify with opengraph.xyz."
      },
      {
        "title": "Phase 9 — Sitemap + RSS",
        "body": "app/sitemap.ts includes all post URLs. app/feed.xml/route.ts RSS 2.0 with title, link, pubDate, description."
      },
      {
        "title": "Phase 10 — Typography + a11y",
        "body": "Max-width prose (~65ch). Heading hierarchy. Code contrast. Skip to content link."
      },
      {
        "title": "Phase 11 — Write 3 real posts",
        "body": "Topics: how you built todo app, weather API lessons, dashboard table choices. 800+ words each, real code snippets."
      },
      {
        "title": "Phase 12 — Deploy + cross-link",
        "body": "Link blog from portfolio nav. Share one post on LinkedIn. Resume: 'Technical blog with N articles on React/Next.js'."
      }
    ],
    "example": "```mdx\n---\ntitle: \"How I Built My Admin Dashboard\"\ndate: \"2025-06-01\"\ndescription: \"TanStack Table, Recharts, and sidebar layout decisions\"\ntags: [\"react\", \"nextjs\"]\n---\n\n## Architecture\n\nI started with the shell layout because...\n\n```tsx\nexport function Sidebar() { ... }\n```\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Maintained technical blog (MDX, Next.js SSG) with syntax highlighting, RSS, and SEO — 3 articles on full-stack React patterns\"\n- **Interview:** Walk through generateStaticParams and build-time vs request-time rendering\n\nVercel blog and Next.js docs are MDX-powered at scale.",
    "commonMistakes": "### Common mistakes shipping blogs\n\n1. **One demo post** — looks abandoned; write three real articles\n2. **No OG images** — ugly link previews on Twitter/LinkedIn\n3. **Poor mobile typography** — text too wide, small line-height\n4. **draft posts in production** — filter draft: true in getAllPosts\n5. **Broken code theme in dark mode** — test both themes\n6. **No RSS** — power users and aggregators expect feed.xml\n7. **Client-side only rendering** — hurts SEO for content site\n8. **Copy-paste tutorial posts** — write from your capstone experience",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: Blog with MDX by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: Blog with MDX example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: Blog with MDX: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: Blog with MDX to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "MDX combines…",
        "options": [
          "SQL + CSS",
          "Markdown with JSX components",
          "Git + npm only",
          "Email templates"
        ],
        "answer": 1
      },
      {
        "question": "generateStaticParams enables…",
        "options": [
          "Random routes",
          "SSG for all blog slugs at build",
          "CSS modules only",
          "Database migrations"
        ],
        "answer": 1
      },
      {
        "question": "RSS feed helps readers…",
        "options": [
          "Style CSS",
          "Subscribe to new posts",
          "Run SQL",
          "Deploy to Vercel"
        ],
        "answer": 1
      },
      {
        "question": "Syntax highlighting needs…",
        "options": [
          "Flash plugin",
          "Shiki or rehype-pretty-code",
          "table layout",
          "API key in HTML"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-auth-flow",
    "title": "Project: Auth Flow End-to-End",
    "track": "projects",
    "level": "advanced",
    "order": 7,
    "estimatedMinutes": 180,
    "summary": "Capstone #7 — End-to-end authentication: signup, login, logout, protected routes, server session, and graceful expiry UX. Production auth patterns you can whiteboard in interviews.",
    "objectives": [
      "Choose and integrate auth provider (Clerk, NextAuth, or Supabase)",
      "Build validated signup and login forms",
      "Protect routes with middleware and server session checks",
      "Display user profile from session in server components",
      "Handle expired session and error messages clearly"
    ],
    "whatIs": "### What you are building\n\n**Auth flow** as a standalone capstone — or combined with todo/dashboard. Covers signup → session → protected page → logout → expired session. You use a **library**, not hand-rolled crypto.\n\n### Architecture breakdown\n\n```\nBrowser                    Next.js                         Provider\n   │                          │                                │\n   ├── POST /signup ─────────▶│── create user ────────────────▶│ Supabase/Clerk\n   ├── POST /login ──────────▶│── verify credentials ─────────▶│\n   │◀── Set-Cookie (httpOnly)─│◀── session token ──────────────│\n   ├── GET /dashboard ───────▶│ middleware: valid session?     │\n   │                          │ layout: getServerSession()     │\n   │                          │ render Dashboard + user.email  │\n   └── POST /logout ─────────▶│ clear cookie ─────────────────▶│\n```\n\n**Session storage:** httpOnly cookie (preferred) — not localStorage JWT.\n\n### Tech stack decisions\n\n| Choice | Why | Alternative |\n|--------|-----|-------------|\n| **Clerk** | Fastest DX, prebuilt UI | NextAuth — more control, more config |\n| **NextAuth (Auth.js)** | OAuth + credentials, widely known | Custom JWT — security risk |\n| **Supabase Auth** | Pairs with todo capstone DB | Auth0 — enterprise, overkill for portfolio |\n| **Zod + react-hook-form** | Login form validation | Uncontrolled forms — worse errors |\n| **middleware.ts** | Central route protection | Per-page checks only — easy to miss |",
    "whyUse": "**Project: Auth Flow End-to-End** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Auth Flow End-to-End when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Pick provider",
        "body": "Clerk: fastest. NextAuth: interview familiarity. Supabase: if todo uses same project. Create free tier, note callback URLs for localhost and production."
      },
      {
        "title": "Phase 2 — Environment config",
        "body": "AUTH_SECRET, provider keys in .env.local. Document required vars in README.env.example. Never commit secrets."
      },
      {
        "title": "Phase 3 — Signup page",
        "body": "Email + password with Zod: min length, email format. Show field-level errors. Link to login. OAuth button optional (Google)."
      },
      {
        "title": "Phase 4 — Login page",
        "body": "Same validation. 'Wrong credentials' generic message — do not reveal if email exists. Forgot password link if provider supports."
      },
      {
        "title": "Phase 5 — Session in server components",
        "body": "getServerSession() or Clerk auth() in layout.tsx. Pass user to header avatar. Server Component — no flash of 'Sign in' on protected pages."
      },
      {
        "title": "Phase 6 — Middleware protection",
        "body": "middleware.ts matcher: /dashboard/:path*, /profile/:path*. Redirect to /login?callbackUrl= if unauthenticated. Allow /, /login, /signup public."
      },
      {
        "title": "Phase 7 — Protected dashboard",
        "body": "Page shows user email, member since, logout button. Data fetched scoped to user id from session — never from query param."
      },
      {
        "title": "Phase 8 — Logout flow",
        "body": "Server action or route clears session cookie. Redirect to home with toast 'Signed out'. Verify cookie gone in DevTools Application tab."
      },
      {
        "title": "Phase 9 — Session refresh + expiry",
        "body": "Handle 401 from API — redirect to login with 'Session expired'. Test by shortening session in dev or deleting cookie manually."
      },
      {
        "title": "Phase 10 — OAuth callback (optional)",
        "body": "Configure Google GitHub OAuth redirect URIs in provider console and Vercel prod URL."
      },
      {
        "title": "Phase 11 — Tests",
        "body": "Playwright: login with test user → dashboard visible → logout → dashboard redirects. Mock auth for unit tests if needed."
      },
      {
        "title": "Phase 12 — Security review + resume",
        "body": "Checklist: httpOnly cookies, HTTPS prod, no passwords logged, CSRF handled by provider. Resume bullet below."
      }
    ],
    "example": "```typescript\n// middleware.ts — NextAuth example\nexport { default } from \"next-auth/middleware\";\nexport const config = {\n  matcher: [\"/dashboard/:path*\", \"/profile/:path*\"],\n};\n\n// app/dashboard/page.tsx\nconst session = await getServerSession(authOptions);\nif (!session) redirect(\"/login\");\nreturn <Dashboard user={session.user} />;\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Implemented auth flow (NextAuth/Clerk, Next.js middleware) with protected routes, httpOnly sessions, and E2E login tests\"\n- **Whiteboard:** Draw cookie vs localStorage JWT — why XSS matters\n\nEvery SaaS uses Auth0, Okta, Clerk, or custom OAuth at scale — same flows.",
    "commonMistakes": "### Common mistakes shipping auth\n\n1. **JWT in localStorage** — XSS can steal token; use httpOnly cookie\n2. **No protected route tests** — regression breaks dashboard overnight\n3. **Rolling your own password hash** — use provider or bcrypt library\n4. **Leaking 'user not found'** — enumeration attack on login\n5. **Middleware matcher too broad** — blocks static assets or API webhooks\n6. **Client-only auth gate** — flash unauthenticated content; check server-side\n7. **Missing callbackUrl after login** — bad UX returning to home only\n8. **OAuth redirect URI mismatch** — #1 production OAuth failure",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: Auth Flow End-to-End by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: Auth Flow End-to-End example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: Auth Flow End-to-End: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: Auth Flow End-to-End to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Production auth should use…",
        "options": [
          "Custom MD5 passwords",
          "Established library or provider",
          "Hidden input fields only",
          "CSS classes"
        ],
        "answer": 1
      },
      {
        "question": "httpOnly session cookies help prevent…",
        "options": [
          "XSS token theft from document.cookie",
          "All attacks",
          "HTTPS",
          "TypeScript errors"
        ],
        "answer": 0
      },
      {
        "question": "Middleware runs…",
        "options": [
          "Only in browser after paint",
          "Before request reaches the page",
          "After deploy only",
          "Inside CSS"
        ],
        "answer": 1
      },
      {
        "question": "Login error messages should…",
        "options": [
          "Reveal if email exists",
          "Stay generic for wrong credentials",
          "Show password hash",
          "Disable HTTPS"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "project-launch-checklist",
    "title": "Project: Production Launch Checklist",
    "track": "projects",
    "level": "advanced",
    "order": 8,
    "estimatedMinutes": 120,
    "summary": "Capstone #8 — Production launch gate: Lighthouse, accessibility, security, monitoring, CI/CD, and a 40-point go-live checklist. What separates hireable engineers from hobby deploys.",
    "objectives": [
      "Run and fix Lighthouse performance, accessibility, and SEO issues",
      "Complete security pass: secrets, dependencies, headers",
      "Configure error tracking and analytics",
      "Set up CI pipeline on main branch",
      "Document production runbook for future you"
    ],
    "whatIs": "### What you are building\n\nNot a new app — a **launch process** you apply to every capstone before it goes on your resume. Capstone #8 is the pro gate: audits, monitoring, CI, and a runbook.\n\n### Architecture breakdown (production ops)\n\n```\nDeveloper ──git push──▶ GitHub ──CI──▶ tests + lint + build\n                              │\n                              ▼\n                         Vercel deploy\n                              │\n        ┌─────────────────────┼─────────────────────┐\n        ▼                     ▼                     ▼\n   Lighthouse            Sentry errors        Vercel Analytics\n   (perf/a11y/SEO)       (runtime traces)     (Web Vitals)\n        │\n        ▼\n   Custom domain + HTTPS + env vars (prod)\n```\n\n**40-point checklist categories:** Performance (10), Accessibility (8), Security (8), Observability (6), Process (8).\n\n### Tech stack decisions\n\n| Tool | Purpose | Skip if |\n|------|---------|---------|\n| **Lighthouse CI** | Block regressions on PR | Never — run manually minimum |\n| **Sentry** | Production stack traces | Only for static brochure |\n| **Vercel Analytics** | Real Web Vitals | OK to use Plausible/Umami |\n| **GitHub Actions** | test + build on push | Solo — still add lint workflow |\n| **npm audit / Dependabot** | Dependency CVEs | Never in prod apps |",
    "whyUse": "Juniors ship; seniors ship **safely**. Recruiters cannot run your app — but broken mobile Safari, missing HTTPS, or zero error tracking signals maturity gap.",
    "whenToUse": "**Reach for Project: Production Launch Checklist when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Phase 1 — Lighthouse audit",
        "body": "Run Chrome Lighthouse on production URL mobile + desktop. Record scores. Fix top 3 issues per Performance, Accessibility, SEO. Target ≥ 90 each."
      },
      {
        "title": "Phase 2 — Core Web Vitals",
        "body": "LCP < 2.5s, INP < 200ms, CLS < 0.1. Use Vercel Speed Insights or web-vitals lib. Fix image dimensions and font loading first."
      },
      {
        "title": "Phase 3 — Accessibility pass",
        "body": "axe DevTools scan. Keyboard-only navigation entire site. Screen reader spot-check. Color contrast 4.5:1 body text. Form labels and focus order."
      },
      {
        "title": "Phase 4 — Security: secrets",
        "body": "grep codebase for API keys. Rotate any exposed key. .env in gitignore. Vercel env vars only for prod secrets."
      },
      {
        "title": "Phase 5 — Security: dependencies",
        "body": "npm audit fix. Enable Dependabot. Review high severity — document accepted risk if deferred."
      },
      {
        "title": "Phase 6 — Security: headers",
        "body": "next.config headers: X-Frame-Options, Referrer-Policy. CSP starter. HTTPS enforced on custom domain."
      },
      {
        "title": "Phase 7 — Error pages",
        "body": "Custom not-found.tsx and error.tsx — branded, link home. Test /nonexistent route."
      },
      {
        "title": "Phase 8 — SEO final",
        "body": "robots.txt, sitemap.xml, OG images on key pages. Google Search Console submit sitemap optional."
      },
      {
        "title": "Phase 9 — Monitoring",
        "body": "Sentry DSN in prod env. Trigger test error — verify alert. Vercel Analytics or privacy-friendly alternative live."
      },
      {
        "title": "Phase 10 — CI/CD",
        "body": "GitHub Action: on push main — npm ci, lint, test, build. Badge in README. Block merge if red."
      },
      {
        "title": "Phase 11 — Cross-browser smoke",
        "body": "Chrome, Safari, Firefox, mobile Safari iOS. Test auth flow, main happy path, one form. Document browsers tested in runbook."
      },
      {
        "title": "Phase 12 — Runbook + ship post",
        "body": "RUNBOOK.md: deploy steps, rollback, env vars, on-call you. LinkedIn/Twitter post with demo GIF and lessons learned. Update resume."
      }
    ],
    "example": "```markdown\n## Production Readiness — Portfolio v1.0\n| Check | Status |\n|-------|--------|\n| Lighthouse Perf (mobile) | 94 |\n| Lighthouse a11y | 96 |\n| Sentry | live, test error seen |\n| CI | green on main |\n| Domain | HTTPS custom domain |\nLast rollback drill: 2025-06-05 — revert deploy in Vercel < 2 min\n```",
    "realWorld": "### What to put on your resume\n\n- **Bullet:** \"Established production launch checklist (Lighthouse 90+, Sentry monitoring, GitHub CI) across 3 portfolio applications\"\n- **Interview:** Describe one production bug you caught via monitoring vs user report\n\nRelease checklists exist at Google, Shopify, and every mature eng org — you are practicing that discipline.",
    "commonMistakes": "### Common mistakes shipping to production\n\n1. **Ship Friday 5pm** — no one to fix outages; ship Tuesday morning\n2. **No rollback plan** — know how to revert Vercel deployment\n3. **Skip mobile Safari** — iOS quirks break 20% of visitors\n4. **Lighthouse only on localhost** — prod bundle differs; test deployed URL\n5. **No error tracking** — users hit bugs you never hear about\n6. **Exposed API keys in client** — rotate immediately before launch\n7. **Missing 404 page** — broken links look unprofessional\n8. **No CI** — broken main branch blocks your own demo for recruiters",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Project: Production Launch Checklist by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Project: Production Launch Checklist example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Project: Production Launch Checklist: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Project: Production Launch Checklist to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Before launch you should run…",
        "options": [
          "Nothing",
          "Lighthouse and security audit on production URL",
          "Only CSS lint",
          "Delete all tests"
        ],
        "answer": 1
      },
      {
        "question": "Sentry is used for…",
        "options": [
          "CSS preprocessing",
          "Production error tracking",
          "HTML validation only",
          "Git hosting"
        ],
        "answer": 1
      },
      {
        "question": "Custom domain production needs…",
        "options": [
          "HTTP only",
          "HTTPS with valid certificate",
          "No DNS",
          "Flash"
        ],
        "answer": 1
      },
      {
        "question": "CI pipeline on main should…",
        "options": [
          "Never run",
          "Run tests and build on every push",
          "Only deploy Fridays",
          "Skip lint"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  }
];
