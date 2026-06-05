import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { PROJECTS_GENERATED } from "./deep-content/generated/projects.mjs";
import { PROJECTS_DEEP } from "./projects-deep/index.mjs";

/** Capstone projects — apply everything to pro-level portfolio pieces */
export const _projectsLessons = [
  L("project-portfolio-site", "Project: Personal Portfolio", "projects", "advanced", 1, 180, {
    summary: "Capstone #1 — Build and deploy a hiring-grade portfolio with Next.js, case studies, and Lighthouse 95+.",
    objectives: ["Structure portfolio information architecture", "Build responsive hero, projects, contact sections", "Deploy to Vercel with custom domain", "Write README and case study copy"],
    whatIs: `Aligned with [roadmap.sh portfolio project](https://roadmap.sh/projects/portfolio-website).

**Deliverables:**
- Home (hero + CTA)
- Projects (3 cards with live + GitHub links)
- About + skills
- Contact form or mailto
- Dark mode, mobile-first
- Deployed URL on resume`,
    whyUse: "First thing recruiters open. Proves HTML/CSS/JS/TS/React in one cohesive product.",
    whenToUse: "After completing React or Angular track. Before job applications.",
    steps: [
      { title: "Scaffold", body: "npx create-next-app@latest portfolio --ts --tailwind --app" },
      { title: "Design sections", body: "Sketch mobile layout first — hero, projects grid, footer" },
      { title: "Build components", body: "Header, ProjectCard, SkillBadge — reuse shadcn/ui" },
      { title: "Content", body: "Real project descriptions with metrics, no lorem ipsum" },
      { title: "SEO + a11y", body: "meta tags, alt text, focus states, Lighthouse audit" },
      { title: "Deploy", body: "git push → Vercel → connect domain → add to LinkedIn" },
    ],
    example: `\`\`\`tsx
// app/page.tsx — Server Component hero
export default function Home() {
  return (
    <main>
      <h1>Jane Developer — Frontend Engineer</h1>
      <p>I build accessible, fast web apps with React and TypeScript.</p>
    </main>
  );
}
\`\`\``,
    realWorld: "This DevLearn itself is a Next.js portfolio-quality app structure.",
    commonMistakes: "1. **Broken mobile nav** 2. **No live project links** 3. **Generic 'passionate developer' copy**",
    tryIt: "Create repo portfolio-v1. Ship hero + one project card this week.",
    quiz: [q("Portfolio needs live…", ["Broken links", "Deploy URL recruiters can open", "Only PDF", "SQL"], 1), q("Build with…", ["Table layout", "Next.js + responsive CSS", "Flash", "Email only"], 1), q("Case studies should include…", ["Lorem ipsum only", "Problem, stack, outcome", "No screenshots", "Hidden code"], 1)],
    playground: "none",
  }),

  L("project-weather-dashboard", "Project: Weather API Dashboard", "projects", "advanced", 2, 150, {
    summary: "Capstone #2 — Fetch live weather data, handle loading/errors, cache with TanStack Query, TypeScript types.",
    objectives: ["Integrate OpenWeather or similar API", "Build search + current + forecast UI", "Handle loading, error, empty states", "Store API key in env var"],
    whatIs: `**Skills demonstrated:** fetch/async, TypeScript interfaces, React hooks or Angular services, responsive Grid, env vars.

\`\`\`typescript
interface Weather {
  city: string;
  temp: number;
  description: string;
  icon: string;
}
\`\`\``,
    whyUse: "Classic portfolio project showing API integration — interviewers ask about your fetch error handling.",
    whenToUse: "After TypeScript + React/Angular. Second portfolio piece.",
    steps: [
      { title: "API key", body: ".env.local — never commit" },
      { title: "Typed fetch", body: "Zod or manual interface validation" },
      { title: "UI states", body: "Skeleton → data | error retry" },
      { title: "Geolocation optional", body: "navigator.geolocation with permission UX" },
      { title: "Cache", body: "TanStack Query staleTime 5min" },
      { title: "Deploy", body: "Vercel env vars for API key" },
    ],
    example: `\`\`\`typescript
const { data, isLoading, error, refetch } = useQuery({
  queryKey: ["weather", city],
  queryFn: () => fetchWeather(city),
  enabled: !!city,
});
\`\`\``,
    realWorld: "Every frontend hire has built a weather or movie API app — yours must be polished.",
    commonMistakes: "1. **API key in client bundle** 2. **No error UI** 3. **Ugly default OpenWeather icons layout**",
    tryIt: "Get API key, display one city temperature in console, then build UI.",
    quiz: [q("API key goes in…", ["GitHub public repo", ".env + server proxy if needed", "HTML comment", "CSS"], 1), q("Loading state shows…", ["Nothing", "Skeleton or spinner", "Random data", "SQL error"], 1), q("TanStack Query helps…", ["CSS", "Cache and refetch server data", "HTML structure", "Git"], 1)],
    playground: "none",
  }),

  L("project-todo-fullstack", "Project: Production Todo App", "projects", "advanced", 3, 200, {
    summary: "Capstone #3 — Full CRUD todo app with auth, persistence, filters, and drag-and-drop polish.",
    objectives: ["CRUD todos with API or Supabase", "Add auth gate", "Implement filters and persistence", "Write component + E2E tests"],
    whatIs: `**Not** tutorial todo — production patterns:
- User accounts (Supabase Auth / NextAuth)
- Postgres or localStorage MVP → API
- Optimistic updates
- Keyboard shortcuts (optional pro touch)
- Unit tests for reducer/hooks`,
    whyUse: "CRUD + auth is 80% of SaaS jobs. Shows state management and API design.",
    whenToUse: "Third portfolio project — most technically impressive.",
    steps: [
      { title: "Data model", body: "User → many Todos (id, title, done, dueDate)" },
      { title: "Auth", body: "Email login — protect /dashboard route" },
      { title: "API routes", body: "Next.js Route Handlers or Supabase client" },
      { title: "Optimistic UI", body: "Toggle instant, rollback on error" },
      { title: "Tests", body: "RTL for TodoList + Playwright happy path" },
      { title: "Polish", body: "Empty state, undo delete, dark mode" },
    ],
    example: `\`\`\`typescript
// Optimistic toggle
const mutation = useMutation({
  mutationFn: patchTodo,
  onMutate: async (todo) => { /* cancel queries, snapshot, update cache */ },
  onError: (_e, _v, ctx) => { /* rollback */ },
});
\`\`\``,
    realWorld: "Linear, Todoist, Notion — same CRUD DNA at scale.",
    commonMistakes: "1. **localStorage only** — add API for pro version 2. **No auth** 3. **Zero tests**",
    tryIt: "Define Prisma/Supabase schema for User + Todo.",
    quiz: [q("CRUD stands for…", ["CSS rules", "Create Read Update Delete", "Git", "HTML"], 1), q("Optimistic UI means…", ["Slow server wait", "Update UI before server confirms", "No updates", "Delete app"], 1), q("Auth protects…", ["CSS file", "User-specific data routes", "Fonts", "Images only"], 1)],
    playground: "none",
  }),

  L("project-ecommerce-product", "Project: E-commerce Product Page", "projects", "advanced", 4, 160, {
    summary: "Capstone #4 — Product gallery, variant selector, cart state, accessible forms — commerce UI patterns.",
    objectives: ["Build image gallery with thumbnails", "Variant selection updates price/stock", "Cart state with Zustand or Context", "Mobile-first checkout UI (UI only)"],
    whatIs: `**Commerce UI patterns:**
- Image carousel / zoom
- Size/color variant buttons
- Add to cart + quantity stepper
- Sticky add-to-cart on mobile
- Reviews section + specs table`,
    whyUse: "E-commerce UI appears in interviews and agency work. Shows complex component state.",
    whenToUse: "When targeting retail/fintech frontend roles.",
    steps: [
      { title: "Mock data", body: "JSON products with variants array" },
      { title: "Gallery", body: "Main image + thumbnail row, keyboard nav" },
      { title: "Variant state", body: "Selected SKU updates price" },
      { title: "Cart store", body: "Zustand: items[], add, remove, total" },
      { title: "a11y", body: "Radio group for sizes, focus management" },
      { title: "Responsive", body: "Sticky bottom bar on mobile" },
    ],
    example: `\`\`\`typescript
const useCart = create((set) => ({
  items: [],
  add: (product) => set((s) => ({ items: [...s.items, product] })),
}));
\`\`\``,
    realWorld: "Shopify storefronts, Amazon product pages — same UX problems.",
    commonMistakes: "1. **No selected variant validation** 2. **Cart lost on refresh** — persist localStorage 3. **Tiny touch targets**",
    tryIt: "Build static product page with 3 images and size selector.",
    quiz: [q("Variant selector updates…", ["Git", "Price and SKU state", "DNS", "SQL only"], 1), q("Cart on mobile often uses…", ["Tables", "Sticky CTA bar", "iframes only", "No buttons"], 1), q("Gallery needs…", ["Only one image", "Keyboard-accessible thumbnails", "SQL", "Flash"], 1)],
    playground: "none",
  }),

  L("project-admin-dashboard", "Project: Admin Dashboard", "projects", "advanced", 5, 200, {
    summary: "Capstone #5 — Sidebar layout, data tables, charts, role-based views — enterprise UI pattern.",
    objectives: ["Build dashboard shell with sidebar nav", "Render sortable data table", "Add chart from Recharts/Chart.js", "Implement role-based menu items"],
    whatIs: `**Dashboard anatomy:**
\`\`\`
┌────────┬──────────────────────┐
│ Sidebar│ Topbar + KPI cards   │
│ Nav    │ Data table / chart   │
│        │ Pagination           │
└────────┴──────────────────────┘
\`\`\`

Use TanStack Table for headless table logic.`,
    whyUse: "B2B SaaS jobs are dashboard-heavy. Proves layout + data density skills.",
    whenToUse: "Targeting enterprise, fintech, analytics startups.",
    steps: [
      { title: "Layout shell", body: "Collapsible sidebar, responsive drawer mobile" },
      { title: "KPI cards", body: "4 metrics from mock API" },
      { title: "Data table", body: "Sort, filter, pagination" },
      { title: "Chart", body: "Line chart revenue over time" },
      { title: "RBAC UI", body: "Admin sees Settings, viewer hidden" },
      { title: "Loading skeletons", body: "Professional perceived performance" },
    ],
    example: `\`\`\`tsx
<div className="flex min-h-screen">
  <Sidebar />
  <main className="flex-1 p-6">
    <KpiGrid stats={stats} />
    <DataTable columns={columns} data={users} />
  </main>
</div>
\`\`\``,
    realWorld: "Stripe Dashboard, Vercel Analytics, every internal admin tool.",
    commonMistakes: "1. **Cramped mobile** 2. **No empty/loading states** 3. **1000 rows without pagination**",
    tryIt: "Scaffold sidebar + one KPI card + static HTML table.",
    quiz: [q("Dashboard layout uses…", ["Tables for whole page", "Sidebar + main content", "Email HTML", "Flash"], 1), q("TanStack Table provides…", ["Database", "Headless table logic", "CSS colors", "Auth"], 1), q("RBAC means…", ["Random CSS", "Role-based access control", "Git only", "No users"], 1)],
    playground: "none",
  }),

  L("project-blog-cms", "Project: Blog with MDX", "projects", "advanced", 6, 140, {
    summary: "Capstone #6 — Content site with MDX articles, syntax highlighting, SEO, and RSS.",
    objectives: ["Render MDX blog posts in Next.js", "Build article list and dynamic routes", "Add syntax highlighting and SEO metadata", "Generate sitemap and RSS"],
    whatIs: `**File-based content:**
\`\`\`
content/posts/hello-world.mdx
app/blog/[slug]/page.tsx
\`\`\`

Frontmatter: title, date, description, tags`,
    whyUse: "Shows SSG/SSR, SEO, content modeling — great for developer brand.",
    whenToUse: "Personal brand + technical writing sample for hiring managers.",
    steps: [
      { title: "MDX setup", body: "next-mdx-remote or Contentlayer" },
      { title: "Dynamic routes", body: "generateStaticParams from slugs" },
      { title: "Code blocks", body: "rehype-pretty-code or Shiki" },
      { title: "SEO", body: "generateMetadata per post" },
      { title: "RSS + sitemap", body: "app/sitemap.ts, feed.xml" },
      { title: "Deploy", body: "Write 3 real technical articles" },
    ],
    example: `\`\`\`mdx
---
title: "How I Built My Dashboard"
date: "2025-06-01"
---
## Architecture
Content here...
\`\`\``,
    realWorld: "Vercel blog, Next.js docs — MDX-powered.",
    commonMistakes: "1. **One demo post** 2. **No OG images** 3. **Poor mobile typography**",
    tryIt: "Create one MDX post locally and render title on /blog/[slug].",
    quiz: [q("MDX combines…", ["SQL + CSS", "Markdown + JSX components", "Git + npm", "Email"], 1), q("generateStaticParams enables…", ["Random routes", "SSG for all blog slugs", "CSS only", "Database"], 1), q("RSS helps…", ["Styling", "Readers subscribe to updates", "SQL", "Git"], 1)],
    playground: "none",
  }),

  L("project-auth-flow", "Project: Auth Flow End-to-End", "projects", "advanced", 7, 180, {
    summary: "Capstone #7 — Signup, login, protected routes, session refresh — production auth you can explain in interviews.",
    objectives: ["Implement signup/login/logout", "Protect routes with middleware", "Show user profile from session", "Handle expired session gracefully"],
    whatIs: `Use **NextAuth.js**, **Clerk**, or **Supabase Auth** — don't build crypto from scratch.

**Flows to implement:**
- Email + password (or OAuth Google)
- Protected /dashboard
- Middleware redirect if unauthenticated
- Session in server components`,
    whyUse: "Auth questions appear in every mid-level interview. Built project beats theory.",
    whenToUse: "Combine with Todo or Dashboard capstone.",
    steps: [
      { title: "Pick provider", body: "Clerk fastest; NextAuth most control" },
      { title: "Login page", body: "Form validation with Zod" },
      { title: "Middleware", body: "middleware.ts protect routes" },
      { title: "Server session", body: "getServerSession in layout" },
      { title: "Logout + refresh", body: "Clear cookies, redirect home" },
      { title: "Error UX", body: "Wrong password, expired link messages" },
    ],
    example: `\`\`\`typescript
// middleware.ts
export { default } from "next-auth/middleware";
export const config = { matcher: ["/dashboard/:path*"] };
\`\`\``,
    realWorld: "Every SaaS has auth — same patterns at scale with Auth0/Okta.",
    commonMistakes: "1. **JWT in localStorage** 2. **No protected route tests** 3. **Plaintext passwords**",
    tryIt: "Sign up Clerk/Supabase free tier, protect one route.",
    quiz: [q("Production auth should use…", ["Custom MD5", "Established library/provider", "CSS only", "Hidden input"], 1), q("Middleware runs…", ["Only in browser", "Before request reaches page", "After deploy only", "In CSS"], 1), q("httpOnly cookies…", ["Are XSS-safe for session", "Are public", "Replace HTML", "Are SQL"], 0)],
    playground: "none",
  }),

  L("project-launch-checklist", "Project: Production Launch Checklist", "projects", "advanced", 8, 120, {
    summary: "Capstone #8 — Final pro gate: performance, a11y, security, monitoring, CI, and go-live checklist.",
    objectives: ["Run full pre-launch audit", "Complete 40-point production checklist", "Set up monitoring and analytics", "Document runbook for future you"],
    whatIs: `**Launch checklist (excerpt):**
- [ ] Lighthouse perf/a11y/SEO ≥ 90
- [ ] All env vars set in Vercel prod
- [ ] Error tracking (Sentry) live
- [ ] 404/500 pages branded
- [ ] robots.txt + sitemap.xml
- [ ] OG images on key pages
- [ ] CI green on main
- [ ] Custom domain + HTTPS
- [ ] Cross-browser smoke test
- [ ] README with setup + screenshots`,
    whyUse: "Juniors ship; pros ship **safely**. This is what separates hireable from hobby.",
    whenToUse: "Final step before putting any capstone on resume.",
    steps: [
      { title: "Lighthouse audit", body: "Fix top 3 issues per category" },
      { title: "Security pass", body: "No secrets, CSP, deps audit" },
      { title: "Monitoring", body: "Sentry + Vercel Analytics" },
      { title: "CI/CD", body: "GitHub Action on main" },
      { title: "Smoke test", body: "Chrome + Safari + mobile" },
      { title: "Ship post", body: "Write launch tweet/LinkedIn with demo GIF" },
    ],
    example: `\`\`\`markdown
## Production Readiness — v1.0
Perf: LCP 1.8s | a11y: 96 | SEO: 100
Monitoring: Sentry project xyz
Last drill: 2025-06-05 — rollback tested
\`\`\``,
    realWorld: "Release checklists at Google, Shopify, any mature eng org.",
    commonMistakes: "1. **Ship Friday 5pm** 2. **No rollback plan** 3. **Skip mobile Safari test**",
    tryIt: "Copy checklist to Notion; score your portfolio 0-40.",
    quiz: [q("Before launch run…", ["Nothing", "Lighthouse + security audit", "Only CSS", "Delete tests"], 1), q("Sentry is for…", ["CSS", "Production error tracking", "HTML validation", "Git"], 1), q("Custom domain needs…", ["HTTP only", "HTTPS", "No DNS", "SQL"], 1)],
    playground: "none",
  }),
];

export const projectsLessons = applyAllDeepOverrides(_projectsLessons, PROJECTS_GENERATED, PROJECTS_DEEP);
