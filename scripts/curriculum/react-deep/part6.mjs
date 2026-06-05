import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const REACT_PART6 = {
  "state-management": deep(
    48,
    "Beyond useState and Context, apps use Zustand, Redux, and Jotai for global client state. This lesson compares when to reach for a store, selectors, and keeping server state out of global stores.",
    [
      "Distinguish local, lifted, context, and global store state",
      "Explain Zustand create store with selectors",
      "Describe Redux single store with actions and reducers",
      "Keep server/async data in TanStack Query not Zustand",
    ],
    {
      whatIs: `### State placement ladder

\`\`\`
1. useState (one component)
2. Lift to parent (siblings)
3. Context (many readers, moderate updates)
4. Global store (complex client state, many writers)
5. TanStack Query (server state — separate category)
\`\`\`

### Zustand — minimal global store

\`\`\`jsx
import { create } from "zustand";

const useCartStore = create((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
  remove: (id) => set((s) => ({ items: s.items.filter(i => i.id !== id) })),
}));

function CartBadge() {
  const count = useCartStore(s => s.items.length);
  return <span>{count}</span>;
}
\`\`\`

**Selector** \`s => s.items.length\` — component re-renders only when count changes.

### Redux Toolkit — predictable at scale

\`\`\`jsx
// slice with reducers + actions
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => { state.items.push(action.payload); }, // Immer inside
  },
});
\`\`\`

DevTools, middleware, large teams — Redux still common.

### What NOT in global store

| Belongs in store | Belongs in Query |
|------------------|------------------|
| UI theme, sidebar open | Users, products |
| Shopping cart (client) | API pagination cache |
| Draft form (maybe) | Auth token profile from API |`,
      whyUse: "Avoid prop drilling at scale. Predictable updates. DevTools time-travel. Selectors prevent render storms.",
      whenToUse: "**Zustand** most new apps for simple global client state. **Redux** large teams with existing investment. **Query** all server data. **useState** default until pain appears.",
      steps: [
        { title: "Map your state", body: "List every state — tag local vs server vs global." },
        { title: "Try lift + Context first", body: "Don't jump to Redux on day one." },
        { title: "Zustand sketch", body: "create store + useStore(selector) in two components." },
        { title: "Selector pattern", body: "Subscribe to slice — not whole store object." },
        { title: "Query boundary", body: "API users in useQuery — never duplicated in Zustand." },
      ],
      example: `\`\`\`jsx
const useUIStore = create((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));

function Sidebar() {
  const open = useUIStore(s => s.sidebarOpen);
  const toggle = useUIStore(s => s.toggleSidebar);
  return (
    <>
      <button onClick={toggle}>Menu</button>
      {open && <aside>Nav links</aside>}
    </>
  );
}
\`\`\`

UI chrome state — classic global store use case.`,
      realWorld: "Zustand in newer startups. Redux at Walmart, large enterprises. Jotai/Recoil for atomic state. Always Query alongside for APIs.",
      commonMistakes: `1. **Everything in Redux** — boilerplate fatigue
2. **Server cache in Zustand** — stale, no refetch story
3. **No selectors** — entire store subscription re-renders app
4. **Context for high-frequency updates** — perf pain
5. **Multiple sources of truth** — same user in Context AND Query`,
      tryIt: `On paper: design Zustand store for theme + sidebar. List 3 selectors. Which data stays in Query?`,
      quiz: quiz5([
        q("Server API data belongs in…", ["Global Zustand store", "TanStack Query", "CSS file", "JSX comments"], 1),
        q("Zustand selectors help…", ["Reduce unnecessary re-renders", "Load CSS", "Parse HTML", "Run Git"], 0),
        q("Start global store when…", ["First useState", "Lifted state and Context become painful", "Never", "Only for CSS"], 1),
      ]),
    }
  ),

  "vite-react": deep(
    42,
    "Vite is the modern default for new React SPAs — instant dev server, fast HMR, and Rollup production builds. This lesson covers project structure, scripts, env variables, and how Vite differs from Next.js.",
    [
      "Scaffold a React app with Vite and describe project layout",
      "Explain dev server HMR vs full page reload",
      "Use import.meta.env for environment variables",
      "Contrast Vite SPA with Next.js full-stack framework",
    ],
    {
      whatIs: `### Create Vite React project

\`\`\`bash
npm create vite@latest my-app -- --template react-ts
cd my-app && npm install && npm run dev
\`\`\`

### Key files

| File | Role |
|------|------|
| index.html | Entry HTML — script points to main.tsx |
| src/main.tsx | ReactDOM.createRoot mount |
| src/App.tsx | Root component |
| vite.config.ts | Plugins, aliases, proxy |

\`\`\`tsx
// main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>
);
\`\`\`

### Vite vs CRA vs Next

| Tool | Type |
|------|------|
| **Vite** | SPA bundler — client-only default |
| **CRA** | Legacy — avoid new projects |
| **Next.js** | React framework — SSR, routing, API |

### Env variables

\`\`\`bash
# .env — must prefix VITE_ for client exposure
VITE_API_URL=https://api.example.com
\`\`\`

\`\`\`tsx
fetch(import.meta.env.VITE_API_URL + "/users");
\`\`\`

Never put secrets in VITE_ vars — they ship to browser.`,
      whyUse: "Fastest local dev experience. Simple mental model for SPAs. Pairs with React Router. Industry replaced CRA with Vite.",
      whenToUse: "**Vite** dashboards, internal tools, SPAs without SEO SSR needs. **Next.js** marketing sites, SEO, full-stack. **React Native** for mobile.",
      steps: [
        { title: "Scaffold project", body: "npm create vite — pick react-ts template." },
        { title: "Trace boot flow", body: "index.html → main.tsx → App.tsx." },
        { title: "HMR experiment", body: "Edit App — instant update without full reload." },
        { title: "Add VITE_ env", body: "Read import.meta.env in component." },
        { title: "Build output", body: "npm run build → dist/ static assets." },
      ],
      example: `\`\`\`ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
\`\`\`

**proxy** avoids CORS in dev — /api calls forward to backend.`,
      realWorld: "Internal admin panels, Storybook, prototype SPAs. Many teams: Vite SPA + separate API server.",
      commonMistakes: `1. **Secret in VITE_ env** — exposed in bundle
2. **Expecting file routing** — add React Router manually
3. **Using process.env** — Vite uses import.meta.env
4. **No base path** for subdirectory deploy — set base in config
5. **Choosing Vite when you need SSR** — use Next.js`,
      tryIt: `List files in fresh Vite React project. Add VITE_APP_NAME and display in App header.`,
      quiz: quiz5([
        q("Vite client env vars must be prefixed…", ["REACT_", "VITE_", "NEXT_", "NODE_"], 1),
        q("Vite default output is…", ["Client SPA bundle", "Next.js server", "Native iOS app", "SQL database"], 0),
        q("import.meta.env is used in…", ["Vite", "Plain HTML only", "SQL", "Git"], 0),
      ]),
    }
  ),

  "css-in-react": deep(
    44,
    "React apps style UI with plain CSS, CSS Modules, Tailwind, CSS-in-JS, or component libraries. This lesson compares approaches, colocation, and what DevLearn / modern stacks typically choose.",
    [
      "Apply inline styles and className in React components",
      "Use CSS Modules for scoped class names",
      "Explain Tailwind utility-first workflow in JSX",
      "Compare CSS-in-JS tradeoffs vs static CSS",
    ],
    {
      whatIs: `### Four common approaches

| Approach | Scoping | Example |
|----------|---------|---------|
| **Global CSS** | None | import './App.css' |
| **CSS Modules** | File-local classes | styles.card |
| **Tailwind** | Utility classes | className="flex p-4" |
| **CSS-in-JS** | Generated classes | styled.div |

### className in React

\`\`\`jsx
import styles from "./Card.module.css";

function Card({ children }) {
  return <div className={styles.card}>{children}</div>;
}
\`\`\`

**CSS Modules** hash class names — no global collisions.

### Tailwind in JSX

\`\`\`jsx
<button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
  Save
</button>
\`\`\`

Utilities colocated with markup — fast prototyping, consistent spacing scale.

### Inline styles

\`\`\`jsx
<div style={{ display: "flex", gap: 8, padding: "1rem" }} />
\`\`\`

CamelCase properties, object value. Good for **dynamic** values from props.

### CSS-in-JS (styled-components, Emotion)

Runtime or compile-time CSS from JS — declining vs Tailwind + Modules in new projects.`,
      whyUse: "Consistent UI. Scoped styles prevent leaks. Tailwind + shadcn dominates new React. Pick one system per project — not all four.",
      whenToUse: "**Tailwind** rapid UI + design tokens. **Modules** component-scoped without utility noise. **Inline** dynamic computed styles. **MUI/Chakra** pre-built component styling.",
      steps: [
        { title: "className string", body: "Static classes from global CSS." },
        { title: "CSS Module import", body: "styles.title — see hashed class in DevTools." },
        { title: "Tailwind utilities", body: "flex gap-2 p-4 — responsive md: prefixes." },
        { title: "Dynamic inline", body: "style={{ width: pct + '%' }} from state." },
        { title: "Pick one stack", body: "Document team choice — avoid mixing 3 systems." },
      ],
      example: `\`\`\`jsx
import styles from "./Badge.module.css";

function Badge({ status, children }) {
  const color = status === "ok" ? "#22c55e" : "#ef4444";
  return (
    <span
      className={\`\${styles.badge} flex items-center gap-1\`}
      style={{ borderColor: color }}
    >
      <span className={styles.dot} style={{ background: color }} />
      {children}
    </span>
  );
}
\`\`\`

Modules for structure, inline for dynamic color — hybrid is normal.`,
      realWorld: "Tailwind + shadcn in Next.js apps. CSS Modules in older codebases. MUI at enterprises. DevLearn uses Tailwind-style utilities.",
      commonMistakes: `1. **class instead of className**
2. **Global CSS naming collisions** — BEM or Modules
3. **Tailwind without design tokens** — inconsistent spacing
4. **Inline everything** — hard to maintain
5. **CSS-in-JS perf on huge pages** — measure if issues arise`,
      tryIt: `Create Card.module.css with .card class. Import in component. Add one Tailwind utility alongside module class.`,
      quiz: quiz5([
        q("CSS Modules scope styles via…", ["Hashed local class names", "Global !important", "SQL", "useState"], 0),
        q("Tailwind uses…", ["Utility classes in className", "Only inline styles", "SQL queries", "Git hooks"], 0),
        q("Dynamic width from state often uses…", ["style prop object", "SQL", "useReducer only", "Portal"], 0),
      ]),
    }
  ),

  "testing-react": deep(
    46,
    "Testing React means unit tests for logic, component tests for behavior, and E2E for full flows. This lesson covers React Testing Library, Vitest, user-centric queries, and what to test in components.",
    [
      "Write a component test with React Testing Library render and screen",
      "Query by role and accessible name instead of implementation details",
      "Simulate user events with userEvent or fireEvent",
      "Distinguish unit, integration, and E2E test scope",
    ],
    {
      whatIs: `### Testing pyramid for React

\`\`\`
        E2E (Playwright)     — few, slow, high confidence
       Integration (RTL)     — component + children
      Unit (pure functions)  — reducers, utils, hooks
\`\`\`

### React Testing Library philosophy

**Test like a user** — not internal state or class names.

\`\`\`tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Counter";

test("increments count on click", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole("button", { name: /increment/i }));

  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
\`\`\`

### Query priority

| Prefer | Avoid |
|--------|-------|
| getByRole | getByTestId (last resort) |
| getByLabelText | querySelector('.btn-primary') |
| getByText | Implementation class names |

### Vitest + RTL setup (Vite)

\`\`\`bash
npm i -D vitest @testing-library/react @testing-library/jest-dom jsdom
\`\`\`

Fast, ESM-native — pairs with Vite projects.`,
      whyUse: "Catch regressions before deploy. Refactor confidence. Document expected behavior. Required in professional CI pipelines.",
      whenToUse: "**RTL** component behavior. **Vitest/Jest** unit tests. **Playwright** critical user journeys (login, checkout). **Don't** test implementation details or every line.",
      steps: [
        { title: "render + screen", body: "Render Greeting — getByText('Hello')." },
        { title: "getByRole button", body: "Find button by accessible name." },
        { title: "userEvent click", body: "Simulate click — assert DOM change." },
        { title: "Test reducer pure", body: "todoReducer test without render — fast unit." },
        { title: "One Playwright smoke", body: "Homepage loads — E2E complement." },
      ],
      example: `\`\`\`tsx
test("shows error when email empty", async () => {
  const user = userEvent.setup();
  render(<SignupForm />);

  await user.click(screen.getByRole("button", { name: /sign up/i }));

  expect(await screen.findByText(/email required/i)).toBeInTheDocument();
});
\`\`\`

**findBy** waits for async appearance — validation message after submit.`,
      realWorld: "GitHub Actions running Vitest on PRs. Playwright for e-commerce checkout. Storybook interaction tests.",
      commonMistakes: `1. **Testing state directly** — test visible outcome
2. **getByTestId everywhere** — misses a11y bugs
3. **Not awaiting userEvent** — flaky tests
4. **Snapshot-only tests** — brittle, low signal
5. **Testing third-party libs** — trust their tests`,
      tryIt: `Write pseudo-test: render LikeButton, click, expect heart emoji. List getByRole query you'd use.`,
      quiz: quiz5([
        q("RTL prefers queries like…", ["getByRole", "Private state access", "CSS file parse", "Git log"], 0),
        q("userEvent simulates…", ["Real user interactions", "SQL queries", "npm install", "CSS compile"], 0),
        q("Pure reducer functions test best as…", ["Unit tests without render", "E2E only", "Manual QA only", "CSS tests"], 0),
      ]),
    }
  ),

  "nextjs-intro": deep(
    48,
    "Next.js is the React framework for production — file routing, server components, API routes, and optimized builds. This lesson maps App Router basics and when to choose Next over Vite SPA.",
    [
      "Explain App Router file-based routing with page.tsx and layout.tsx",
      "Distinguish Server Components from Client Components",
      "Describe when to add 'use client' directive",
      "List Next.js benefits: SSR, SEO, image optimization",
    ],
    {
      whatIs: `### Next.js = React + opinions + infrastructure

\`\`\`
app/
  layout.tsx      # wraps all pages
  page.tsx        # route /
  about/
    page.tsx      # route /about
  blog/
    [slug]/
      page.tsx    # route /blog/:slug
\`\`\`

**File system = routes** — no manual React Router config.

### Server vs Client Components (App Router)

| Server Component (default) | Client Component |
|--------------------------|------------------|
| Runs on server | Runs in browser |
| Can fetch DB directly | useState, useEffect, onClick |
| No useState | 'use client' at top |

\`\`\`tsx
// app/users/page.tsx — Server Component
async function UsersPage() {
  const users = await fetch("https://api.example.com/users").then(r => r.json());
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

\`\`\`tsx
"use client";
import { useState } from "react";

export function LikeButton() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
\`\`\`

### Why teams pick Next.js

- **SEO** — HTML from server
- **Performance** — automatic code splitting, Image component
- **Full-stack** — Route Handlers, Server Actions
- **Vercel deploy** — zero config (optional)`,
      whyUse: "DevLearn itself likely uses Next.js. Industry default for new React web apps needing SEO or full-stack features.",
      whenToUse: "**Next.js** marketing, docs, e-commerce, SaaS with SEO. **Vite SPA** internal tools behind login. **React Native** mobile.",
      steps: [
        { title: "Map app/ folder", body: "page.tsx = route segment. layout wraps children." },
        { title: "Server fetch", body: "async page component — no useEffect for initial data." },
        { title: "Add use client", body: "Interactive island — button with useState." },
        { title: "loading.tsx", body: "Suspense fallback per route — file convention." },
        { title: "Compare Vite", body: "SPA client-only vs Next server+client split." },
      ],
      example: `\`\`\`tsx
// app/dashboard/layout.tsx
export default function DashboardLayout({ children }) {
  return (
    <div className="flex">
      <aside>Sidebar</aside>
      <main>{children}</main>
    </div>
  );
}

// app/dashboard/page.tsx
export default async function DashboardPage() {
  const stats = await getStats(); // server function
  return <h1>Revenue: {stats.revenue}</h1>;
}
\`\`\`

Layout persists across navigations — sidebar doesn't remount.`,
      realWorld: "Vercel, Netflix marketing, Notion web, DevLearn, most YC startups shipping React to production.",
      commonMistakes: `1. **useState in Server Component** — compile error; add use client
2. **use client on everything** — lose server benefits
3. **fetch in Client Component when Server works** — slower, worse SEO
4. **Pages Router vs App Router confusion** — learn App Router for new projects
5. **Ignoring caching/revalidate** — stale data surprises`,
      tryIt: `Sketch app/ tree for /, /courses, /courses/[id]. Mark which files are Server vs Client.`,
      quiz: quiz5([
        q("app/page.tsx maps to route…", ["/", "/page", "/app only", "/api"], 0),
        q("use client directive means…", ["Runs in browser with hooks/events", "SQL only", "CSS only", "Server-only"], 0),
        q("Server Components can…", ["Fetch data on server without useEffect", "Use onClick directly", "Access window", "Use useState"], 0),
      ]),
    }
  ),

  "react-ecosystem": deep(
    44,
    "React's power is its ecosystem — routers, state, forms, UI kits, meta-frameworks, and native mobile. This lesson maps the landscape so you know what to learn next and what each tool replaces.",
    [
      "Name core ecosystem categories: routing, data, forms, UI, meta-frameworks",
      "Match common problems to recommended libraries",
      "Explain React Native for mobile vs React DOM for web",
      "Build a learning roadmap from fundamentals to production stack",
    ],
    {
      whatIs: `### Ecosystem map

\`\`\`
                    React (UI library)
                          |
        +--------+--------+--------+--------+
        |        |        |        |        |
     Routing   Data     Forms     UI      Meta
        |        |        |        |        |
   React Router Query   RHF    shadcn    Next.js
   (SPA)      SWR      Formik   MUI      Remix
              Apollo           Chakra   Expo (RN)
\`\`\`

### Problem → tool cheat sheet

| Problem | Reach for |
|---------|-----------|
| URL routing in SPA | React Router |
| Server/API state | TanStack Query |
| Global UI state | Zustand |
| Big forms | react-hook-form + Zod |
| Accessible primitives | Radix UI |
| Styled components fast | shadcn + Tailwind |
| Full-stack React web | Next.js |
| Mobile apps | React Native + Expo |
| Animation | Framer Motion |
| Tables | TanStack Table |

### React Native

Same component mental model — **View**, **Text**, **Pressable** instead of div/span/button. Expo simplifies builds.

\`\`\`jsx
// React Native — not DOM
<View><Text>Hello</Text></View>
\`\`\`

### What stays constant

Components, props, state, hooks, composition — **learn once**, apply across web (DOM), native (iOS/Android), and SSR (Next).`,
      whyUse: "No single 'React install' solves everything — knowing the map saves weeks of wrong tool choices and tutorial hopping.",
      whenToUse: "Reference when starting projects: pick **one** routing, **one** data layer, **one** form approach, **one** UI system — integrate deliberately.",
      steps: [
        { title: "Audit DevLearn stack", body: "Next.js + React + Tailwind + ? — identify each layer." },
        { title: "Pick data layer", body: "Query for APIs — write one sentence why." },
        { title: "Pick form stack", body: "RHF + Zod for typed validation." },
        { title: "UI kit decision", body: "shadcn vs MUI — team preference table." },
        { title: "Roadmap 3 months", body: "Fundamentals → Router → Query → Next → Testing." },
      ],
      example: `\`\`\`
Production React web stack (2026 common):

- Next.js App Router (framework)
- TypeScript (language)
- Tailwind + shadcn (UI)
- TanStack Query (server state)
- Zustand (light client global)
- react-hook-form + Zod (forms)
- Vitest + RTL + Playwright (testing)
- Vercel or similar (hosting)
\`\`\`

You don't need every package day one — add when pain appears.`,
      realWorld: "Job postings list React + TypeScript + Next.js + Query. Mobile teams add React Native. Enterprise may require MUI + Redux.",
      commonMistakes: `1. **Installing everything day one** — analysis paralysis
2. **Ignoring fundamentals for frameworks** — hooks still matter
3. **Redux by default in 2026** — often Zustand + Query enough
4. **Learning React Native before React DOM** — harder without web base
5. **Chasing every new library** — depth on core beats breadth on hype`,
      tryIt: `Fill ecosystem table for a todo app: routing, data, forms, UI, deploy. One library per row with one-line justification.`,
      quiz: quiz5([
        q("TanStack Query solves…", ["Server/async data caching", "CSS scoping", "Mobile builds", "Git merges"], 0),
        q("React Native targets…", ["iOS and Android apps", "SQL databases", "CSS preprocessors", "Git hosting"], 0),
        q("Next.js is a…", ["Meta-framework on React", "CSS library only", "Database", "Testing tool only"], 0),
      ]),
    }
  ),
};
