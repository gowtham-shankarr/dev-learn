import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Pro Projects capstone — full guided build narratives (part 1) */
export const PROJECTS_PART1 = {
  "project-portfolio-site": deep(
    180,
    "Capstone #1 — Build and deploy a hiring-grade personal portfolio with Next.js App Router, case studies, accessibility, and Lighthouse 95+. This is a guided build narrative from architecture to resume bullet.",
    [
      "Design portfolio information architecture before writing code",
      "Scaffold Next.js with TypeScript, Tailwind, and component structure",
      "Build responsive hero, projects, about, and contact sections",
      "Write case studies with problem, stack, and measurable outcome",
      "Deploy to Vercel with custom domain and pass Lighthouse audit",
    ],
    {
      whatIs: `### What you are building

A **personal portfolio** is not a tutorial clone — it is a product recruiters open in 10 seconds to decide if you ship real work. This capstone produces a deployed Next.js site with live project links, readable case studies, and performance scores that survive a hiring manager's Lighthouse tab.

### Architecture breakdown

\`\`\`
┌─────────────────────────────────────────────────────────┐
│  app/                                                   │
│  ├── layout.tsx      Root layout, fonts, metadata       │
│  ├── page.tsx        Home — hero + featured projects    │
│  ├── projects/       Project list + [slug] case study   │
│  ├── about/page.tsx  Bio, skills, timeline              │
│  └── contact/        Form or mailto + social links      │
├─────────────────────────────────────────────────────────┤
│  components/                                            │
│  ├── layout/         Header, Footer, MobileNav        │
│  ├── sections/       Hero, ProjectGrid, Skills          │
│  └── ui/             Button, Card, Badge (shadcn/ui)    │
├─────────────────────────────────────────────────────────┤
│  content/            projects.json or MDX case studies │
│  lib/                utils, metadata helpers            │
└─────────────────────────────────────────────────────────┘
\`\`\`

**Data flow:** static content (JSON/MDX) → Server Components render HTML → client islands only where needed (theme toggle, mobile menu).

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **Next.js App Router** | SSG/SSR, SEO, file-based routing | Vite + React — more manual SEO |
| **TypeScript** | Props and content types catch bugs early | Plain JS — fine for tiny sites |
| **Tailwind CSS** | Fast responsive layout, consistent spacing | CSS Modules — more files |
| **shadcn/ui** | Accessible primitives you own in repo | Heavy UI kit — harder to customize |
| **Vercel** | Zero-config Next deploy, preview URLs | Netlify, Cloudflare Pages |

**Do not** add Redux, a CMS, or a database for v1. Content in git is enough.`,
      whyUse: "Recruiters open your portfolio before your GitHub. A cohesive Next.js product proves HTML, CSS, TypeScript, React, deployment, and taste in one URL. This is the highest-ROI capstone in the track.",
      whenToUse: "After completing React or Angular. Build this **before** job applications — then link every other capstone project from the Projects section.",
      steps: [
        { title: "Phase 1 — Information architecture", body: "List pages: Home, Projects (3+), About, Contact. Sketch mobile wireframe first. Decide hero headline (role + niche), CTA (View Work / Contact), and which 3 projects get case studies." },
        { title: "Phase 2 — Scaffold the repo", body: "Run npx create-next-app@latest portfolio --ts --tailwind --app --eslint. Add shadcn/ui init. Create folders: components/layout, components/sections, content/projects.json. Push to GitHub on day one." },
        { title: "Phase 3 — Design system tokens", body: "Pick font pair (e.g. Inter + mono for code). Define CSS variables for light/dark. Set max-width container (max-w-5xl), section spacing (py-16 md:py-24), and focus ring styles before building sections." },
        { title: "Phase 4 — Layout shell", body: "Build Header with logo, nav links, mobile drawer. Footer with GitHub, LinkedIn, email. Use semantic landmarks: header, main, footer. Test keyboard tab order through nav." },
        { title: "Phase 5 — Hero + social proof", body: "Hero: name, role, one-line value prop, primary CTA, optional avatar. Add tech stack badges or 'Previously at X' if applicable. No lorem ipsum — write copy you would say in an interview." },
        { title: "Phase 6 — Project cards + case studies", body: "ProjectCard: screenshot, title, 2-line summary, live URL, GitHub link, tech tags. Case study page: Problem → Your role → Stack → Outcome with metrics (e.g. 'LCP 1.4s', '40% fewer support tickets')." },
        { title: "Phase 7 — About + contact", body: "About: short narrative, skills grouped (Languages, Frameworks, Tools), optional timeline. Contact: form with validation or mailto: plus copy-to-clipboard email. Honeypot or Turnstile if you add a server action." },
        { title: "Phase 8 — Dark mode + motion", body: "Theme toggle with next-themes, respect prefers-color-scheme. Subtle transitions only — no distracting parallax. Verify contrast ratios in both themes (WCAG AA)." },
        { title: "Phase 9 — SEO + metadata", body: "generateMetadata on layout and project pages. Open Graph image (static or @vercel/og). sitemap.ts, robots.ts. alt text on every project screenshot." },
        { title: "Phase 10 — Performance pass", body: "Use next/image for photos. Lazy-load below-fold images. Run Lighthouse — fix LCP (hero image size), CLS (reserve image dimensions), accessibility (heading order, labels)." },
        { title: "Phase 11 — Deploy + domain", body: "Connect repo to Vercel. Set production branch main. Add custom domain, verify HTTPS. Test preview deploy on a PR before merging." },
        { title: "Phase 12 — README + resume", body: "README: screenshot, live URL, stack, local setup. Add portfolio URL to resume header, LinkedIn featured, and email signature. Write one LinkedIn post announcing the ship." },
      ],
      example: `\`\`\`tsx
// app/page.tsx — Server Component hero
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <main>
      <section className="py-24">
        <h1 className="text-4xl font-bold tracking-tight">
          Jane Developer — Frontend Engineer
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          I build accessible, fast web apps with React, TypeScript, and Next.js.
        </p>
        <a href="/projects" className="mt-8 inline-flex btn-primary">
          View my work
        </a>
      </section>
      <ProjectGrid items={projects.slice(0, 3)} />
    </main>
  );
}
\`\`\``,
      realWorld: `### What to put on your resume

- **Portfolio:** janedeveloper.dev (live link in header)
- **Bullet:** "Designed and deployed personal portfolio (Next.js, TypeScript, Tailwind) achieving Lighthouse 96 performance and WCAG AA accessibility"
- **Bullet:** "Authored 3 technical case studies documenting architecture decisions and measurable outcomes"

### Interview talking points

Explain why Server Components for static sections, how you structured content without a CMS, and one Lighthouse fix you made (e.g. font subsetting, image sizes).

This DevLearn app itself follows portfolio-grade Next.js structure.`,
      commonMistakes: `### Common mistakes shipping portfolios

1. **Broken mobile nav** — hamburger that does not trap focus or close on Escape
2. **No live project links** — GitHub-only repos recruiters will not clone
3. **Generic copy** — "passionate developer" without role, stack, or outcome
4. **Tutorial clone layout** — identical purple-gradient template as 10,000 others
5. **No custom domain** — yourname.vercel.app signals you stopped at deploy
6. **Huge unoptimized hero video** — destroys LCP; use static image or poster
7. **Missing alt text and skip link** — fails a11y audit hiring teams run
8. **Case studies without metrics** — "built a todo app" vs "shipped CRUD with auth, 12 E2E tests"`,
      tryIt: "Create repo portfolio-v1 today. Ship Phase 1–4 this week: scaffold, layout shell, hero with real copy, one ProjectCard with live + GitHub links. Run Lighthouse on localhost and fix the top accessibility issue.",
      quiz: quiz5([
        q("Portfolio v1 content should live in…", ["Production database", "Git (JSON/MDX) without CMS", "Browser localStorage only", "Email attachments"], 1),
        q("Recruiters need project cards with…", ["Only GitHub links", "Live deploy URL and GitHub", "PDF screenshots only", "Lorem ipsum descriptions"], 1),
        q("Next.js App Router helps portfolio SEO via…", ["Flash plugins", "Server Components and generateMetadata", "Table layouts", "Inline styles only"], 1),
        q("Lighthouse performance fix for LCP often involves…", ["Adding more fonts", "Optimizing hero image size and priority", "Removing semantic HTML", "Disabling HTTPS"], 1),
      ]),
    }
  ),

  "project-weather-dashboard": deep(
    150,
    "Capstone #2 — Build a production-quality weather dashboard: typed API integration, loading/error/empty states, geolocation UX, TanStack Query caching, and secure env handling. Guided from architecture to resume line.",
    [
      "Integrate OpenWeather or similar API with TypeScript types",
      "Build search, current conditions, and forecast UI",
      "Handle loading, error, empty, and retry states explicitly",
      "Cache requests with TanStack Query and staleTime",
      "Keep API keys out of the client bundle",
    ],
    {
      whatIs: `### What you are building

A **weather dashboard** is the classic API-integration portfolio piece — but most versions are ugly, leak API keys, and show a spinner forever on error. This capstone teaches the **full client-server data flow** interviewers ask about: fetch, types, cache, env vars, and UI states.

### Architecture breakdown

\`\`\`
┌──────────────────┐     ┌─────────────────────┐     ┌─────────────────┐
│  WeatherDashboard │────▶│  TanStack Query      │────▶│  API layer       │
│  (search, cards)  │     │  queryKey, staleTime │     │  fetchWeather()  │
└──────────────────┘     └─────────────────────┘     └────────┬────────┘
                                                                │
                    ┌───────────────────────────────────────────┘
                    ▼
         ┌──────────────────────┐
         │  Route Handler (opt) │  GET /api/weather?city=London
         │  reads OPENWEATHER_KEY │  — key stays server-side
         └──────────────────────┘
\`\`\`

**UI regions:** SearchBar → CurrentWeatherCard → HourlyStrip → WeeklyForecast → ErrorBanner / Skeleton.

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **Next.js Route Handler** | Hides API key from browser | Direct client fetch — key exposed |
| **TanStack Query** | Cache, dedupe, refetch, staleTime | useEffect + useState — manual cache |
| **Zod** | Runtime validation of API JSON | Trust API shape — breaks in prod |
| **Tailwind + Grid** | Responsive forecast layout | CSS Grid raw — slower iteration |

\`\`\`typescript
interface WeatherCurrent {
  city: string;
  tempC: number;
  description: string;
  icon: string;
  humidity: number;
  windKph: number;
}
\`\`\``,
      whyUse: "Every frontend interview includes 'how do you fetch data?' and 'what happens when the API fails?' A polished weather app answers both with code you can screen-share.",
      whenToUse: "After TypeScript + React. Build as capstone #2 — link it from your portfolio Projects section with a screenshot of error + loading states.",
      steps: [
        { title: "Phase 1 — API account + env", body: "Register OpenWeather (or Open-Meteo for no-key MVP). Create .env.local with OPENWEATHER_API_KEY=. Add .env* to .gitignore. Never paste key in client components." },
        { title: "Phase 2 — Typed API module", body: "Create lib/weather.ts with fetchWeather(city): Promise<WeatherCurrent>. Define TypeScript interfaces. Add Zod schema parse — throw typed error on bad shape." },
        { title: "Phase 3 — Server proxy route", body: "app/api/weather/route.ts reads query param city, calls OpenWeather with server env key, returns JSON. Client fetches /api/weather?city=London — same origin, no CORS, no leaked key." },
        { title: "Phase 4 — TanStack Query setup", body: "Wrap app in QueryClientProvider. useQuery({ queryKey: ['weather', city], queryFn, enabled: !!city, staleTime: 5 * 60 * 1000 }). Explain staleTime in comments." },
        { title: "Phase 5 — Search UX", body: "Controlled input, debounce 300ms, submit on Enter. Clear button. Show 'Search a city' empty state before first query. Disable search while loading." },
        { title: "Phase 6 — Loading + skeleton UI", body: "isLoading → skeleton cards matching final layout (no layout shift). isFetching with cached data → subtle refresh indicator. Never blank the screen on refetch." },
        { title: "Phase 7 — Error + retry", body: "isError → friendly message ('City not found' vs 'Network error'). Retry button calls refetch(). Log errors to console in dev only." },
        { title: "Phase 8 — Current + forecast views", body: "Current: temp, feels-like, icon, description, humidity, wind. Forecast: 5–7 day row or grid. Use consistent units (°C/°F toggle optional pro touch)." },
        { title: "Phase 9 — Geolocation (optional)", body: "navigator.geolocation.getCurrentPosition with permission prompt. Handle denied, timeout, unsupported. Reverse geocode to city name for query." },
        { title: "Phase 10 — Responsive polish", body: "Mobile: stack cards, large tap targets. Tablet: 2-column. Desktop: sidebar search + main forecast. Dark mode matching portfolio." },
        { title: "Phase 11 — Deploy env vars", body: "Vercel → Settings → Environment Variables → OPENWEATHER_API_KEY for Production. Redeploy. Smoke test production URL with 3 cities." },
        { title: "Phase 12 — Document + resume", body: "README section 'Architecture: server proxy for API key'. Screenshot of error state. Resume bullet below." },
      ],
      example: `\`\`\`typescript
const { data, isLoading, isError, error, refetch } = useQuery({
  queryKey: ["weather", city],
  queryFn: () => fetch("/api/weather?city=" + encodeURIComponent(city))
    .then((r) => { if (!r.ok) throw new Error("Not found"); return r.json(); }),
  enabled: city.length > 0,
  staleTime: 5 * 60 * 1000,
});
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Built weather dashboard (React, TypeScript, TanStack Query) with server-side API proxy, Zod validation, and explicit loading/error UX"
- **Demo:** Include GIF showing search → skeleton → data → error retry

Interviewers will ask: "Why not call the API from the browser?" — answer: key exposure and CORS.`,
      commonMistakes: `### Common mistakes shipping API projects

1. **API key in client bundle** — visible in Network tab and GitHub
2. **No error UI** — infinite spinner or white screen on 404
3. **fetch without res.ok check** — treats 500 as success
4. **No empty state** — confusing first load
5. **Refetch on every keystroke** — debounce search input
6. **Ugly default icon layout** — invest 30 min in card typography
7. **Ignoring rate limits** — cache with staleTime, do not hammer API
8. **CORS hack extensions** — fix server/proxy, not browser plugins`,
      tryIt: "Get API key, build /api/weather route, display London temp in a card. Add skeleton and one error message before adding forecast UI.",
      quiz: quiz5([
        q("API key should be read in…", ["Client useEffect", "Server Route Handler env", "HTML comment", "CSS file"], 1),
        q("TanStack Query staleTime controls…", ["CSS color", "How long cached data stays fresh", "Git branches", "SQL schema"], 1),
        q("fetch returns 404 — you must…", ["Assume success", "Check res.ok before json()", "Delete the app", "Use innerHTML"], 1),
        q("Loading skeleton prevents…", ["Caching", "Cumulative layout shift (CLS)", "TypeScript", "HTTPS"], 1),
      ]),
    }
  ),

  "project-todo-fullstack": deep(
    200,
    "Capstone #3 — Production todo app with auth, Postgres persistence, optimistic updates, filters, and tests. The guided narrative for the CRUD + auth pattern that appears in 80% of SaaS interviews.",
    [
      "Model User and Todo in database with proper relations",
      "Implement signup, login, and protected dashboard route",
      "Build CRUD API with authorization checks per user",
      "Add optimistic UI updates with rollback on failure",
      "Write component tests and one Playwright E2E happy path",
    ],
    {
      whatIs: `### What you are building

Not another localStorage tutorial — a **full-stack todo app** with accounts, persisted todos, filters, and test coverage. This is the project you point to when asked "have you built CRUD with auth?"

### Architecture breakdown

\`\`\`
┌─────────────┐    ┌──────────────────┐    ┌─────────────────┐
│  /dashboard │───▶│  Auth middleware  │───▶│  TodoList UI    │
│  (client)   │    │  session check    │    │  filters, forms │
└──────┬──────┘    └──────────────────┘    └────────┬────────┘
       │                                            │
       │         TanStack Query mutations            │
       ▼                                            ▼
┌──────────────────────────────────────────────────────────────┐
│  API Routes: GET/POST /api/todos  PATCH/DELETE /api/todos/id │
│  — verifies session, scopes queries to session.user.id       │
└──────────────────────────────┬───────────────────────────────┘
                               ▼
                    ┌─────────────────────┐
                    │  Supabase / Prisma  │
                    │  User 1───* Todo    │
                    └─────────────────────┘
\`\`\`

**Data model:** User (id, email) → Todo (id, userId, title, done, dueDate?, createdAt).

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **Supabase** | Auth + Postgres + RLS in one | Custom JWT + Express — more setup |
| **Next.js Route Handlers** | Same repo for UI + API | Separate Express server |
| **TanStack Query** | Optimistic mutations + cache | Redux — heavier for todo scope |
| **Playwright** | E2E login → add → toggle | Cypress — also fine |
| **RTL** | Component tests for TodoList | None — red flag in interviews |`,
      whyUse: "CRUD + auth is the DNA of Linear, Notion, Jira. Shipping this proves you understand data ownership, API design, optimistic UI, and testing — not just useState.",
      whenToUse: "Capstone #3 — most technically impressive piece. Combine with project-auth-flow patterns or reference auth lesson concepts.",
      steps: [
        { title: "Phase 1 — Schema design", body: "Define User and Todo tables. Todo.userId FK with onDelete cascade. Indexes on userId + done. Write SQL or Prisma schema before UI." },
        { title: "Phase 2 — Auth provider setup", body: "Supabase Auth or NextAuth with email provider. Enable email confirmation in prod. Create /login and /signup pages with Zod form validation." },
        { title: "Phase 3 — Protected routes", body: "middleware.ts redirects unauthenticated users from /dashboard to /login. Server layout calls getSession — pass user to children or redirect." },
        { title: "Phase 4 — List API (GET)", body: "GET /api/todos returns only todos for session.user.id. Support query ?filter=active|done|all. Return 401 if no session." },
        { title: "Phase 5 — Create + delete API", body: "POST validates title non-empty. DELETE verifies todo belongs to user before remove. Never trust client-sent userId." },
        { title: "Phase 6 — Patch toggle API", body: "PATCH /api/todos/:id toggles done or updates title. Return updated row. 404 if not found or wrong user." },
        { title: "Phase 7 — TodoList UI", body: "Input + Add button. List with checkbox, title, delete. Filter tabs: All / Active / Done. Empty state per filter. Keyboard: Enter to add." },
        { title: "Phase 8 — Optimistic mutations", body: "useMutation onMutate: cancel queries, snapshot cache, set done=true instantly. onError: rollback snapshot. onSettled: invalidate todos query." },
        { title: "Phase 9 — Error + edge cases", body: "Toast or inline error on failed mutation. Undo delete within 5s (optional). Handle session expiry — redirect to login with message." },
        { title: "Phase 10 — Component tests", body: "RTL: render TodoList with mock todos, click checkbox, assert callback. Test filter hides completed items." },
        { title: "Phase 11 — E2E happy path", body: "Playwright: signup or seed user → login → add 'Buy milk' → toggle done → filter Active → expect hidden. Run in CI on PR." },
        { title: "Phase 12 — Deploy + resume", body: "Supabase prod project + Vercel env vars. Seed demo account for recruiters. README with architecture diagram. Resume bullets below." },
      ],
      example: `\`\`\`typescript
const toggleMutation = useMutation({
  mutationFn: (id: string) => patchTodo(id, { done: true }),
  onMutate: async (id) => {
    await queryClient.cancelQueries({ queryKey: ["todos"] });
    const prev = queryClient.getQueryData<Todo[]>(["todos"]);
    queryClient.setQueryData(["todos"], (old: Todo[]) =>
      old.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
    return { prev };
  },
  onError: (_e, _id, ctx) => queryClient.setQueryData(["todos"], ctx?.prev),
  onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
});
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Shipped full-stack todo app (Next.js, Supabase, TypeScript) with JWT auth, Row Level Security, optimistic updates, and Playwright E2E tests"
- **Talking point:** Explain why todos are scoped server-side, not client-side

Linear and Todoist are this pattern at scale with real-time sync and teams.`,
      commonMistakes: `### Common mistakes shipping full-stack todos

1. **localStorage only** — fine for learning, not for pro capstone
2. **No auth** — anyone can guess /api/todos and see all data
3. **Trusting client userId** — always derive user from session server-side
4. **Zero tests** — at minimum one E2E happy path
5. **No optimistic UI** — feels sluggish vs Notion/Linear
6. **Missing empty states** — 'No active todos' per filter
7. **No loading on initial fetch** — flash of empty list
8. **Deleting without confirm** — accidental data loss; add undo instead`,
      tryIt: "Define Supabase schema for profiles + todos with RLS policy: user_id = auth.uid(). Create one todo via SQL before building UI.",
      quiz: quiz5([
        q("Todos must be filtered server-side by…", ["Client localStorage key", "Session user id from auth", "Random UUID from URL", "CSS class name"], 1),
        q("Optimistic UI updates UI…", ["After server only", "Before server confirms, with rollback", "Never", "Only in CSS"], 1),
        q("CRUD stands for…", ["Create Read Update Delete", "CSS Rules Utility Design", "Cache Read Upload Download", "Git only"], 0),
        q("E2E test should cover…", ["Only CSS", "Login through toggle todo flow", "Database migration only", "README spelling"], 1),
      ]),
    }
  ),

  "project-ecommerce-product": deep(
    160,
    "Capstone #4 — E-commerce product page with image gallery, variant selection, cart state, accessible forms, and mobile sticky CTA. Commerce UI patterns agencies and retail interviews expect.",
    [
      "Build keyboard-accessible image gallery with thumbnails",
      "Wire variant selection to price, SKU, and stock display",
      "Manage cart state with Zustand or Context + persistence",
      "Implement mobile sticky add-to-cart bar",
      "Validate variant selection before add-to-cart",
    ],
    {
      whatIs: `### What you are building

A **product detail page (PDP)** — the highest-traffic page type in e-commerce. You are not building checkout or payments (v1); you are proving **complex component state**, accessibility, and mobile commerce UX.

### Architecture breakdown

\`\`\`
┌────────────────────────────────────────────────────────────┐
│  ProductPage                                               │
│  ┌─────────────┐  ┌──────────────────────────────────────┐ │
│  │ Gallery     │  │ Title, price, variant pickers        │ │
│  │ main + thumbs│  │ AddToCart → cart store              │ │
│  └─────────────┘  │ Reviews + specs table                │ │
│                   └──────────────────────────────────────┘ │
│  Mobile: StickyBottomBar (price + Add to Cart)             │
└────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────┐     ┌──────────────────┐
│  useProduct()   │     │  useCartStore    │
│  selectedVariant│     │  items[], add()  │
└─────────────────┘     └──────────────────┘
\`\`\`

**State graph:** selectedColor + selectedSize → resolved SKU → price, stock, gallery images.

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **Zustand** | Simple cart store, persist middleware | Context — more boilerplate |
| **JSON mock products** | No backend needed for v1 | Shopify Storefront API — phase 2 |
| **Headless UI / Radix** | Accessible radio groups for sizes | Div onClick — fails a11y |
| **next/image** | Gallery performance | Raw img — slower LCP |`,
      whyUse: "Retail, fintech, and agency clients all need PDP patterns. Interviews ask how you handle dependent state (variant → price) and cart persistence.",
      whenToUse: "Capstone #4 when targeting e-commerce, marketplace, or design-heavy frontend roles.",
      steps: [
        { title: "Phase 1 — Product data model", body: "JSON: id, name, basePrice, images[], variants[{ sku, color, size, price, stock, imageIndex }]. Include 2 colors × 3 sizes minimum for realistic UI." },
        { title: "Phase 2 — Page layout desktop", body: "Two-column: gallery left (50%), details right. Breadcrumb, title, price, variant pickers, description, specs accordion." },
        { title: "Phase 3 — Image gallery", body: "Main image syncs with selected thumbnail. Arrow keys cycle images. aria-label on thumbs. Zoom on click optional." },
        { title: "Phase 4 — Variant pickers", body: "Color swatches as radio group. Size buttons disable when out of stock. On change: update price, SKU label, main image, stock message." },
        { title: "Phase 5 — Add to cart logic", body: "Validate both color and size selected — show inline error if not. Quantity stepper min 1 max stock. add({ sku, name, price, qty, image })." },
        { title: "Phase 6 — Cart store", body: "Zustand with persist to localStorage. items[], add, remove, updateQty, totalItems, subtotal. Cart icon in header with badge count." },
        { title: "Phase 7 — Cart drawer or page", body: "Slide-over cart: line items, qty stepper, remove, subtotal. Empty cart state. 'Checkout' button disabled with 'UI demo only' label." },
        { title: "Phase 8 — Reviews + specs", body: "Static reviews list with stars. Specs as definition list or table. Semantic HTML for SEO." },
        { title: "Phase 9 — Mobile layout", body: "Single column. Sticky bottom bar: price + Add to Cart always visible. Gallery swipe-friendly. Touch targets ≥ 44px." },
        { title: "Phase 10 — Accessibility audit", body: "Focus visible on variant buttons. Live region announces price change. Form errors linked with aria-describedby." },
        { title: "Phase 11 — Performance", body: "next/image sizes for gallery. Preload hero product image. Lighthouse on mobile." },
        { title: "Phase 12 — Ship + resume", body: "Deploy. Screenshot desktop + mobile sticky bar. Document state flow in README." },
      ],
      example: `\`\`\`typescript
const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) => set((s) => ({ items: [...s.items, item] })),
      subtotal: () => get().items.reduce((n, i) => n + i.price * i.qty, 0),
    }),
    { name: "cart-storage" }
  )
);
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Built e-commerce product page (React, TypeScript, Zustand) with variant-driven pricing, accessible gallery, and persisted cart state"
- **Portfolio:** Side-by-side desktop/mobile screenshot

Shopify themes, Amazon PDP, Nike product pages — same UX problems at billion-dollar scale.`,
      commonMistakes: `### Common mistakes shipping product pages

1. **No variant validation** — add to cart without size selected
2. **Cart lost on refresh** — use persist middleware
3. **Tiny touch targets** — 32px buttons on mobile
4. **Price does not update** — variant state not wired to display
5. **Gallery without keyboard nav** — fails accessibility audit
6. **Out-of-stock sizes still clickable** — disable with aria-disabled
7. **Layout shift on image load** — set width/height aspect ratio
8. **Fake checkout** — label clearly as UI-only demo`,
      tryIt: "Build static product page with 3 images and size selector that updates price. Add one item to Zustand cart and persist — verify after refresh.",
      quiz: quiz5([
        q("Variant selection should update…", ["Git remote", "Price, SKU, and stock display", "DNS records", "SQL only"], 1),
        q("Cart persistence on refresh uses…", ["Session-only RAM", "localStorage via persist middleware", "CSS variables", "Email"], 1),
        q("Size picker should use…", ["div onClick only", "Accessible radio group pattern", "iframe", "Flash"], 1),
        q("Mobile commerce often needs…", ["Sticky add-to-cart bar", "Table-only layout", "No buttons", "Pop-up ads"], 0),
      ]),
    }
  ),

  "project-admin-dashboard": deep(
    200,
    "Capstone #5 — Enterprise admin dashboard: collapsible sidebar shell, KPI cards, sortable/filterable data table, revenue chart, role-based nav, and loading skeletons. The B2B UI pattern every SaaS job uses.",
    [
      "Build responsive dashboard shell with sidebar and topbar",
      "Render KPI metrics from mock or real API",
      "Implement TanStack Table with sort, filter, pagination",
      "Add line chart for time-series data",
      "Show/hide nav items based on user role",
    ],
    {
      whatIs: `### What you are building

An **admin dashboard** is not a pretty landing page — it is a **data-dense workspace** where operators spend 8 hours a day. This capstone teaches layout shells, tables, charts, and RBAC UI — the interview stack for fintech, analytics, and B2B startups.

### Architecture breakdown

\`\`\`
┌────────┬──────────────────────────────────────────────────┐
│Sidebar │ Topbar (search, user menu, notifications)      │
│        ├──────────────────────────────────────────────────┤
│ Nav    │ KPI Grid (4 cards: revenue, users, churn, MRR)   │
│ items  ├──────────────────────────────────────────────────┤
│        │ ChartPanel (Recharts line — revenue 12mo)        │
│        ├──────────────────────────────────────────────────┤
│        │ DataTable (users: sort, filter, paginate)        │
└────────┴──────────────────────────────────────────────────┘

Mobile: Sidebar → drawer overlay, hamburger toggle
\`\`\`

**Route structure:** /dashboard (overview), /dashboard/users, /dashboard/settings (admin only).

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **TanStack Table** | Headless sort/filter/pagination | Hand-rolled table — bugs at scale |
| **Recharts** | React-native charts, good defaults | Chart.js — canvas, less React-ish |
| **shadcn/ui Table** | Styled primitives + a11y | Raw HTML table — more work |
| **Mock API or MSW** | Realistic loading delays | Hardcoded arrays only — skip loading UX |
| **Zustand/Context for role** | Demo RBAC without full auth | Real auth — combine with auth capstone |`,
      whyUse: "Stripe Dashboard, Vercel Analytics, internal tools at every Series B company — same sidebar + table + chart DNA. Proving you can build this unlocks enterprise frontend roles.",
      whenToUse: "Capstone #5 when targeting B2B SaaS, fintech, healthtech admin panels, or 'internal tools' job descriptions.",
      steps: [
        { title: "Phase 1 — Shell layout", body: "Flex min-h-screen: fixed sidebar w-64, main flex-1. Sidebar: logo, nav links with icons, collapse to icons-only on desktop toggle." },
        { title: "Phase 2 — Responsive drawer", body: "Below md breakpoint: hide sidebar, hamburger opens sheet/drawer. Trap focus in drawer. Close on route change and Escape." },
        { title: "Phase 3 — Topbar", body: "Breadcrumb or page title, search input (UI only OK), avatar dropdown with role label (Admin / Viewer)." },
        { title: "Phase 4 — KPI cards", body: "Four cards: metric value, delta %, sparkline optional. Fetch from /api/stats or mock with 800ms delay. Skeleton while loading." },
        { title: "Phase 5 — Chart panel", body: "Recharts LineChart: 12 months revenue. Responsive container. Tooltip, legend, axis labels. Empty state if no data." },
        { title: "Phase 6 — Users table data", body: "Mock 50–100 users: name, email, role, status, lastActive. Type with TypeScript interface." },
        { title: "Phase 7 — TanStack Table", body: "Column defs, getCoreRowModel, getSortedRowModel, getFilteredRowModel, getPaginationRowModel. Header click sorts. Global filter on search." },
        { title: "Phase 8 — Pagination UI", body: "Previous/Next, page size select (10/25/50), 'Showing 1–10 of 87'. Disable buttons at boundaries." },
        { title: "Phase 9 — RBAC nav", body: "role === 'admin' shows Settings link; viewer sees read-only badge on table actions. Document in README — UI-only RBAC for demo." },
        { title: "Phase 10 — Row actions", body: "Dropdown: View, Edit (admin), Disable. Confirm modal on destructive action. Toast on success." },
        { title: "Phase 11 — Loading + empty states", body: "Skeleton rows during fetch. 'No users match filter' empty state. Error banner with retry." },
        { title: "Phase 12 — Polish + resume", body: "Dark mode. Deploy. Screenshot wide + mobile drawer. Resume bullet on data density and a11y." },
      ],
      example: `\`\`\`tsx
<div className="flex min-h-screen bg-background">
  <Sidebar role={user.role} collapsed={collapsed} />
  <div className="flex flex-1 flex-col">
    <Topbar onMenuClick={() => setDrawerOpen(true)} />
    <main className="flex-1 p-6 space-y-6">
      <KpiGrid stats={stats} loading={isLoading} />
      <RevenueChart data={chartData} />
      <UsersTable columns={columns} data={users} />
    </main>
  </div>
</div>
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Developed admin dashboard (React, TanStack Table, Recharts) with sortable paginated data grid, KPI analytics, and role-based navigation"
- **Interview:** Explain headless table vs rendering 1000 DOM rows

Every internal ops tool at Shopify, Stripe, and mid-market SaaS shares this layout.`,
      commonMistakes: `### Common mistakes shipping dashboards

1. **Cramped mobile** — tables need horizontal scroll or card fallback
2. **No loading states** — flash empty then data feels broken
3. **1000 rows without pagination** — browser hangs
4. **Chart without responsive container** — overflows on mobile
5. **Sort indicators missing** — users cannot see active column
6. **RBAC only on client** — document that real app needs server checks too
7. **Low contrast charts** — illegible in dark mode
8. **No empty filter state** — confusing when search returns zero`,
      tryIt: "Scaffold sidebar + one KPI card + static HTML table with 5 rows. Replace table with TanStack Table sort on Name column.",
      quiz: quiz5([
        q("Dashboard layout typically uses…", ["Sidebar + main content area", "Email HTML tables only", "Single full-width image", "Flash embed"], 0),
        q("TanStack Table provides…", ["Database hosting", "Headless table logic for React", "CSS preprocessor", "Git hosting"], 1),
        q("RBAC in UI demo means…", ["Random CSS", "Role-based menu visibility", "No users", "SQL injection"], 1),
        q("Pagination prevents…", ["Sorting", "Rendering thousands of rows at once", "TypeScript", "Charts"], 1),
      ]),
    }
  ),

  "project-blog-cms": deep(
    140,
    "Capstone #6 — Developer blog with MDX articles, syntax highlighting, per-post SEO, sitemap, and RSS. Content engineering for personal brand and technical writing samples.",
    [
      "Set up MDX or contentlayer for file-based posts",
      "Build blog index and dynamic [slug] routes with SSG",
      "Add syntax highlighting to code blocks",
      "Generate metadata, OG tags, sitemap, and RSS feed",
      "Publish 3 real technical articles",
    ],
    {
      whatIs: `### What you are building

A **technical blog** powered by MDX — not WordPress. File-based content in git, rendered by Next.js with syntax highlighting and SEO. Hiring managers read your posts to judge communication skill.

### Architecture breakdown

\`\`\`
content/
  posts/
    hello-world.mdx
    how-i-built-dashboard.mdx
app/
  blog/
    page.tsx           # list all posts (sorted by date)
    [slug]/page.tsx    # single post — generateStaticParams
  sitemap.ts
  feed.xml/route.ts    # RSS
lib/
  posts.ts             # getAllPosts(), getPostBySlug()
\`\`\`

**Render pipeline:** read MDX file → parse frontmatter → compile MDX → inject CodeBlock component for fences → static HTML at build time.

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **MDX** | Markdown + React components in posts | Plain Markdown — no interactive demos |
| **next-mdx-remote / Contentlayer** | Next.js integration | Custom remark pipeline — more config |
| **rehype-pretty-code / Shiki** | Accurate syntax colors | Plain pre tags — looks amateur |
| **generateStaticParams** | SSG all slugs at build | SSR only — slower, worse SEO |
| **@vercel/og** | Dynamic OG images per post | Single generic OG image |`,
      whyUse: "Shows SSG, SEO, content modeling, and that you can explain technical topics — differentiator vs candidates with only tutorial repos.",
      whenToUse: "Capstone #6 for personal brand. Write about how you built capstones #1–5 — meta and authentic.",
      steps: [
        { title: "Phase 1 — Content structure", body: "Frontmatter schema: title, date, description, tags[], draft?: boolean. Create lib/posts.ts to read directory and sort by date descending." },
        { title: "Phase 2 — MDX pipeline", body: "Install MDX deps. Configure mdx-components.tsx mapping h2, Code, Callout. Test render one .mdx file in isolation." },
        { title: "Phase 3 — Blog index page", body: "/blog lists PostCard: title, date, description excerpt, tags. Paginate if > 10 posts. RSS link in footer." },
        { title: "Phase 4 — Dynamic post route", body: "app/blog/[slug]/page.tsx — generateStaticParams from all slugs. notFound() for invalid slug. Prose typography plugin for readable body." },
        { title: "Phase 5 — Syntax highlighting", body: "Configure Shiki or rehype-pretty-code with theme matching site dark mode. Line numbers optional. Copy button on code blocks pro touch." },
        { title: "Phase 6 — MDX components", body: "Shortcodes: Callout type=warning, Tweet embed, internal Link. Keep bundle small — lazy load heavy embeds." },
        { title: "Phase 7 — SEO per post", body: "generateMetadata: title, description, openGraph.article.publishedTime, twitter.card. Canonical URL." },
        { title: "Phase 8 — OG images", body: "Static OG per post or dynamic @vercel/og with title on gradient. Verify with opengraph.xyz." },
        { title: "Phase 9 — Sitemap + RSS", body: "app/sitemap.ts includes all post URLs. app/feed.xml/route.ts RSS 2.0 with title, link, pubDate, description." },
        { title: "Phase 10 — Typography + a11y", body: "Max-width prose (~65ch). Heading hierarchy. Code contrast. Skip to content link." },
        { title: "Phase 11 — Write 3 real posts", body: "Topics: how you built todo app, weather API lessons, dashboard table choices. 800+ words each, real code snippets." },
        { title: "Phase 12 — Deploy + cross-link", body: "Link blog from portfolio nav. Share one post on LinkedIn. Resume: 'Technical blog with N articles on React/Next.js'." },
      ],
      example: `\`\`\`mdx
---
title: "How I Built My Admin Dashboard"
date: "2025-06-01"
description: "TanStack Table, Recharts, and sidebar layout decisions"
tags: ["react", "nextjs"]
---

## Architecture

I started with the shell layout because...

\`\`\`tsx
export function Sidebar() { ... }
\`\`\`
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Maintained technical blog (MDX, Next.js SSG) with syntax highlighting, RSS, and SEO — 3 articles on full-stack React patterns"
- **Interview:** Walk through generateStaticParams and build-time vs request-time rendering

Vercel blog and Next.js docs are MDX-powered at scale.`,
      commonMistakes: `### Common mistakes shipping blogs

1. **One demo post** — looks abandoned; write three real articles
2. **No OG images** — ugly link previews on Twitter/LinkedIn
3. **Poor mobile typography** — text too wide, small line-height
4. **draft posts in production** — filter draft: true in getAllPosts
5. **Broken code theme in dark mode** — test both themes
6. **No RSS** — power users and aggregators expect feed.xml
7. **Client-side only rendering** — hurts SEO for content site
8. **Copy-paste tutorial posts** — write from your capstone experience`,
      tryIt: "Create one MDX post locally with frontmatter and a code block. Render title on /blog/[slug]. Add generateMetadata with description.",
      quiz: quiz5([
        q("MDX combines…", ["SQL + CSS", "Markdown with JSX components", "Git + npm only", "Email templates"], 1),
        q("generateStaticParams enables…", ["Random routes", "SSG for all blog slugs at build", "CSS modules only", "Database migrations"], 1),
        q("RSS feed helps readers…", ["Style CSS", "Subscribe to new posts", "Run SQL", "Deploy to Vercel"], 1),
        q("Syntax highlighting needs…", ["Flash plugin", "Shiki or rehype-pretty-code", "table layout", "API key in HTML"], 1),
      ]),
    }
  ),

  "project-auth-flow": deep(
    180,
    "Capstone #7 — End-to-end authentication: signup, login, logout, protected routes, server session, and graceful expiry UX. Production auth patterns you can whiteboard in interviews.",
    [
      "Choose and integrate auth provider (Clerk, NextAuth, or Supabase)",
      "Build validated signup and login forms",
      "Protect routes with middleware and server session checks",
      "Display user profile from session in server components",
      "Handle expired session and error messages clearly",
    ],
    {
      whatIs: `### What you are building

**Auth flow** as a standalone capstone — or combined with todo/dashboard. Covers signup → session → protected page → logout → expired session. You use a **library**, not hand-rolled crypto.

### Architecture breakdown

\`\`\`
Browser                    Next.js                         Provider
   │                          │                                │
   ├── POST /signup ─────────▶│── create user ────────────────▶│ Supabase/Clerk
   ├── POST /login ──────────▶│── verify credentials ─────────▶│
   │◀── Set-Cookie (httpOnly)─│◀── session token ──────────────│
   ├── GET /dashboard ───────▶│ middleware: valid session?     │
   │                          │ layout: getServerSession()     │
   │                          │ render Dashboard + user.email  │
   └── POST /logout ─────────▶│ clear cookie ─────────────────▶│
\`\`\`

**Session storage:** httpOnly cookie (preferred) — not localStorage JWT.

### Tech stack decisions

| Choice | Why | Alternative |
|--------|-----|-------------|
| **Clerk** | Fastest DX, prebuilt UI | NextAuth — more control, more config |
| **NextAuth (Auth.js)** | OAuth + credentials, widely known | Custom JWT — security risk |
| **Supabase Auth** | Pairs with todo capstone DB | Auth0 — enterprise, overkill for portfolio |
| **Zod + react-hook-form** | Login form validation | Uncontrolled forms — worse errors |
| **middleware.ts** | Central route protection | Per-page checks only — easy to miss |`,
      whyUse: "Auth appears in every mid-level frontend interview. A shipped project beats explaining OAuth theory without code.",
      whenToUse: "Capstone #7 — integrate with todo or dashboard, or ship standalone demo with protected /profile page.",
      steps: [
        { title: "Phase 1 — Pick provider", body: "Clerk: fastest. NextAuth: interview familiarity. Supabase: if todo uses same project. Create free tier, note callback URLs for localhost and production." },
        { title: "Phase 2 — Environment config", body: "AUTH_SECRET, provider keys in .env.local. Document required vars in README.env.example. Never commit secrets." },
        { title: "Phase 3 — Signup page", body: "Email + password with Zod: min length, email format. Show field-level errors. Link to login. OAuth button optional (Google)." },
        { title: "Phase 4 — Login page", body: "Same validation. 'Wrong credentials' generic message — do not reveal if email exists. Forgot password link if provider supports." },
        { title: "Phase 5 — Session in server components", body: "getServerSession() or Clerk auth() in layout.tsx. Pass user to header avatar. Server Component — no flash of 'Sign in' on protected pages." },
        { title: "Phase 6 — Middleware protection", body: "middleware.ts matcher: /dashboard/:path*, /profile/:path*. Redirect to /login?callbackUrl= if unauthenticated. Allow /, /login, /signup public." },
        { title: "Phase 7 — Protected dashboard", body: "Page shows user email, member since, logout button. Data fetched scoped to user id from session — never from query param." },
        { title: "Phase 8 — Logout flow", body: "Server action or route clears session cookie. Redirect to home with toast 'Signed out'. Verify cookie gone in DevTools Application tab." },
        { title: "Phase 9 — Session refresh + expiry", body: "Handle 401 from API — redirect to login with 'Session expired'. Test by shortening session in dev or deleting cookie manually." },
        { title: "Phase 10 — OAuth callback (optional)", body: "Configure Google GitHub OAuth redirect URIs in provider console and Vercel prod URL." },
        { title: "Phase 11 — Tests", body: "Playwright: login with test user → dashboard visible → logout → dashboard redirects. Mock auth for unit tests if needed." },
        { title: "Phase 12 — Security review + resume", body: "Checklist: httpOnly cookies, HTTPS prod, no passwords logged, CSRF handled by provider. Resume bullet below." },
      ],
      example: `\`\`\`typescript
// middleware.ts — NextAuth example
export { default } from "next-auth/middleware";
export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*"],
};

// app/dashboard/page.tsx
const session = await getServerSession(authOptions);
if (!session) redirect("/login");
return <Dashboard user={session.user} />;
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Implemented auth flow (NextAuth/Clerk, Next.js middleware) with protected routes, httpOnly sessions, and E2E login tests"
- **Whiteboard:** Draw cookie vs localStorage JWT — why XSS matters

Every SaaS uses Auth0, Okta, Clerk, or custom OAuth at scale — same flows.`,
      commonMistakes: `### Common mistakes shipping auth

1. **JWT in localStorage** — XSS can steal token; use httpOnly cookie
2. **No protected route tests** — regression breaks dashboard overnight
3. **Rolling your own password hash** — use provider or bcrypt library
4. **Leaking 'user not found'** — enumeration attack on login
5. **Middleware matcher too broad** — blocks static assets or API webhooks
6. **Client-only auth gate** — flash unauthenticated content; check server-side
7. **Missing callbackUrl after login** — bad UX returning to home only
8. **OAuth redirect URI mismatch** — #1 production OAuth failure`,
      tryIt: "Sign up Supabase or Clerk free tier. Protect one /dashboard route. Display session user email in a Server Component. Log out and confirm redirect.",
      quiz: quiz5([
        q("Production auth should use…", ["Custom MD5 passwords", "Established library or provider", "Hidden input fields only", "CSS classes"], 1),
        q("httpOnly session cookies help prevent…", ["XSS token theft from document.cookie", "All attacks", "HTTPS", "TypeScript errors"], 0),
        q("Middleware runs…", ["Only in browser after paint", "Before request reaches the page", "After deploy only", "Inside CSS"], 1),
        q("Login error messages should…", ["Reveal if email exists", "Stay generic for wrong credentials", "Show password hash", "Disable HTTPS"], 1),
      ]),
    }
  ),

  "project-launch-checklist": deep(
    120,
    "Capstone #8 — Production launch gate: Lighthouse, accessibility, security, monitoring, CI/CD, and a 40-point go-live checklist. What separates hireable engineers from hobby deploys.",
    [
      "Run and fix Lighthouse performance, accessibility, and SEO issues",
      "Complete security pass: secrets, dependencies, headers",
      "Configure error tracking and analytics",
      "Set up CI pipeline on main branch",
      "Document production runbook for future you",
    ],
    {
      whatIs: `### What you are building

Not a new app — a **launch process** you apply to every capstone before it goes on your resume. Capstone #8 is the pro gate: audits, monitoring, CI, and a runbook.

### Architecture breakdown (production ops)

\`\`\`
Developer ──git push──▶ GitHub ──CI──▶ tests + lint + build
                              │
                              ▼
                         Vercel deploy
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   Lighthouse            Sentry errors        Vercel Analytics
   (perf/a11y/SEO)       (runtime traces)     (Web Vitals)
        │
        ▼
   Custom domain + HTTPS + env vars (prod)
\`\`\`

**40-point checklist categories:** Performance (10), Accessibility (8), Security (8), Observability (6), Process (8).

### Tech stack decisions

| Tool | Purpose | Skip if |
|------|---------|---------|
| **Lighthouse CI** | Block regressions on PR | Never — run manually minimum |
| **Sentry** | Production stack traces | Only for static brochure |
| **Vercel Analytics** | Real Web Vitals | OK to use Plausible/Umami |
| **GitHub Actions** | test + build on push | Solo — still add lint workflow |
| **npm audit / Dependabot** | Dependency CVEs | Never in prod apps |`,
      whyUse: "Juniors ship; seniors ship **safely**. Recruiters cannot run your app — but broken mobile Safari, missing HTTPS, or zero error tracking signals maturity gap.",
      whenToUse: "Final step on **every** capstone before resume/LinkedIn. Run this checklist on portfolio, todo, and dashboard.",
      steps: [
        { title: "Phase 1 — Lighthouse audit", body: "Run Chrome Lighthouse on production URL mobile + desktop. Record scores. Fix top 3 issues per Performance, Accessibility, SEO. Target ≥ 90 each." },
        { title: "Phase 2 — Core Web Vitals", body: "LCP < 2.5s, INP < 200ms, CLS < 0.1. Use Vercel Speed Insights or web-vitals lib. Fix image dimensions and font loading first." },
        { title: "Phase 3 — Accessibility pass", body: "axe DevTools scan. Keyboard-only navigation entire site. Screen reader spot-check. Color contrast 4.5:1 body text. Form labels and focus order." },
        { title: "Phase 4 — Security: secrets", body: "grep codebase for API keys. Rotate any exposed key. .env in gitignore. Vercel env vars only for prod secrets." },
        { title: "Phase 5 — Security: dependencies", body: "npm audit fix. Enable Dependabot. Review high severity — document accepted risk if deferred." },
        { title: "Phase 6 — Security: headers", body: "next.config headers: X-Frame-Options, Referrer-Policy. CSP starter. HTTPS enforced on custom domain." },
        { title: "Phase 7 — Error pages", body: "Custom not-found.tsx and error.tsx — branded, link home. Test /nonexistent route." },
        { title: "Phase 8 — SEO final", body: "robots.txt, sitemap.xml, OG images on key pages. Google Search Console submit sitemap optional." },
        { title: "Phase 9 — Monitoring", body: "Sentry DSN in prod env. Trigger test error — verify alert. Vercel Analytics or privacy-friendly alternative live." },
        { title: "Phase 10 — CI/CD", body: "GitHub Action: on push main — npm ci, lint, test, build. Badge in README. Block merge if red." },
        { title: "Phase 11 — Cross-browser smoke", body: "Chrome, Safari, Firefox, mobile Safari iOS. Test auth flow, main happy path, one form. Document browsers tested in runbook." },
        { title: "Phase 12 — Runbook + ship post", body: "RUNBOOK.md: deploy steps, rollback, env vars, on-call you. LinkedIn/Twitter post with demo GIF and lessons learned. Update resume." },
      ],
      example: `\`\`\`markdown
## Production Readiness — Portfolio v1.0
| Check | Status |
|-------|--------|
| Lighthouse Perf (mobile) | 94 |
| Lighthouse a11y | 96 |
| Sentry | live, test error seen |
| CI | green on main |
| Domain | HTTPS custom domain |
Last rollback drill: 2025-06-05 — revert deploy in Vercel < 2 min
\`\`\``,
      realWorld: `### What to put on your resume

- **Bullet:** "Established production launch checklist (Lighthouse 90+, Sentry monitoring, GitHub CI) across 3 portfolio applications"
- **Interview:** Describe one production bug you caught via monitoring vs user report

Release checklists exist at Google, Shopify, and every mature eng org — you are practicing that discipline.`,
      commonMistakes: `### Common mistakes shipping to production

1. **Ship Friday 5pm** — no one to fix outages; ship Tuesday morning
2. **No rollback plan** — know how to revert Vercel deployment
3. **Skip mobile Safari** — iOS quirks break 20% of visitors
4. **Lighthouse only on localhost** — prod bundle differs; test deployed URL
5. **No error tracking** — users hit bugs you never hear about
6. **Exposed API keys in client** — rotate immediately before launch
7. **Missing 404 page** — broken links look unprofessional
8. **No CI** — broken main branch blocks your own demo for recruiters`,
      tryIt: "Copy the 40-point checklist to Notion. Score your portfolio 0–40 honestly. Fix the lowest-scoring category this week. Trigger one Sentry test error in prod.",
      quiz: quiz5([
        q("Before launch you should run…", ["Nothing", "Lighthouse and security audit on production URL", "Only CSS lint", "Delete all tests"], 1),
        q("Sentry is used for…", ["CSS preprocessing", "Production error tracking", "HTML validation only", "Git hosting"], 1),
        q("Custom domain production needs…", ["HTTP only", "HTTPS with valid certificate", "No DNS", "Flash"], 1),
        q("CI pipeline on main should…", ["Never run", "Run tests and build on every push", "Only deploy Fridays", "Skip lint"], 1),
      ]),
    }
  ),
};
