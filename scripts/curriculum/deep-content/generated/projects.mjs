/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const PROJECTS_GENERATED = {
  "project-portfolio-site": {
    "estimatedMinutes": 55,
    "summary": "Capstone #1 — Build and deploy a hiring-grade portfolio with Next.js, case studies, and Lighthouse 95+.",
    "objectives": [
      "Structure portfolio information architecture",
      "Build responsive hero, projects, contact sections",
      "Deploy to Vercel with custom domain",
      "Write README and case study copy"
    ],
    "whatIs": "Aligned with [roadmap.sh portfolio project](https://roadmap.sh/projects/portfolio-website).\n\n**Deliverables:**\n- Home (hero + CTA)\n- Projects (3 cards with live + GitHub links)\n- About + skills\n- Contact form or mailto\n- Dark mode, mobile-first\n- Deployed URL on resume\n\n### Mental model\n\nTreat Project: Personal Portfolio as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// app/page.tsx — Server Component hero\nexport default function Home() {\n  return (\n    <main>\n      <h1>Jane Developer — Frontend Engineer</h1>\n      <p>I build accessible, fast web apps with React and TypeScript.</p>\n    </main>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Personal Portfolio in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Personal Portfolio** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Personal Portfolio when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nexport default function Home() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<main>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<h1>Jane Developer — Frontend Engineer</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<p>I build accessible, fast web apps with React and TypeScript.</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```tsx\n// app/page.tsx — Server Component hero\nexport default function Home() {\n  return (\n    <main>\n      <h1>Jane Developer — Frontend Engineer</h1>\n      <p>I build accessible, fast web apps with React and TypeScript.</p>\n    </main>\n  );\n}\n```",
    "realWorld": "This DevLearn itself is a Next.js portfolio-quality app structure.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Personal Portfolio without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Personal Portfolio connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Personal Portfolio**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Portfolio needs live…",
        "options": [
          "Broken links",
          "Deploy URL recruiters can open",
          "Only PDF",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Build with…",
        "options": [
          "Table layout",
          "Next.js + responsive CSS",
          "Flash",
          "Email only"
        ],
        "answer": 1
      },
      {
        "question": "Case studies should include…",
        "options": [
          "Lorem ipsum only",
          "Problem, stack, outcome",
          "No screenshots",
          "Hidden code"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: Personal Portfolio?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Personal Portfolio?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-weather-dashboard": {
    "estimatedMinutes": 55,
    "summary": "Capstone #2 — Fetch live weather data, handle loading/errors, cache with TanStack Query, TypeScript types.",
    "objectives": [
      "Integrate OpenWeather or similar API",
      "Build search + current + forecast UI",
      "Handle loading, error, empty states",
      "Store API key in env var"
    ],
    "whatIs": "**Skills demonstrated:** fetch/async, TypeScript interfaces, React hooks or Angular services, responsive Grid, env vars.\n\n```typescript\ninterface Weather {\n  city: string;\n  temp: number;\n  description: string;\n  icon: string;\n}\n```\n\n### Mental model\n\nTreat Project: Weather API Dashboard as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst { data, isLoading, error, refetch } = useQuery({\n  queryKey: [\"weather\", city],\n  queryFn: () => fetchWeather(city),\n  enabled: !!city,\n});\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Weather API Dashboard in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Weather API Dashboard** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Weather API Dashboard when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst { data, isLoading, error, refetch } = useQuery({\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nqueryKey: [\"weather\", city],\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nqueryFn: () => fetchWeather(city),\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nenabled: !!city,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n});\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\nconst { data, isLoading, error, refetch } = useQuery({\n  queryKey: [\"weather\", city],\n  queryFn: () => fetchWeather(city),\n  enabled: !!city,\n});\n```",
    "realWorld": "Every frontend hire has built a weather or movie API app — yours must be polished.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Weather API Dashboard without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Weather API Dashboard connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Weather API Dashboard**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "API key goes in…",
        "options": [
          "GitHub public repo",
          ".env + server proxy if needed",
          "HTML comment",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Loading state shows…",
        "options": [
          "Nothing",
          "Skeleton or spinner",
          "Random data",
          "SQL error"
        ],
        "answer": 1
      },
      {
        "question": "TanStack Query helps…",
        "options": [
          "CSS",
          "Cache and refetch server data",
          "HTML structure",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: Weather API Dashboard?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Weather API Dashboard?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-todo-fullstack": {
    "estimatedMinutes": 55,
    "summary": "Capstone #3 — Full CRUD todo app with auth, persistence, filters, and drag-and-drop polish.",
    "objectives": [
      "CRUD todos with API or Supabase",
      "Add auth gate",
      "Implement filters and persistence",
      "Write component + E2E tests"
    ],
    "whatIs": "**Not** tutorial todo — production patterns:\n- User accounts (Supabase Auth / NextAuth)\n- Postgres or localStorage MVP → API\n- Optimistic updates\n- Keyboard shortcuts (optional pro touch)\n- Unit tests for reducer/hooks\n\n### Mental model\n\nTreat Project: Production Todo App as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Optimistic toggle\nconst mutation = useMutation({\n  mutationFn: patchTodo,\n  onMutate: async (todo) => { /* cancel queries, snapshot, update cache */ },\n  onError: (_e, _v, ctx) => { /* rollback */ },\n});\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Production Todo App in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Production Todo App** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Production Todo App when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst mutation = useMutation({\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nmutationFn: patchTodo,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nonMutate: async (todo) => { /* cancel queries, snapshot, update cache */ },\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nonError: (_e, _v, ctx) => { /* rollback */ },\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n});\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Optimistic toggle\nconst mutation = useMutation({\n  mutationFn: patchTodo,\n  onMutate: async (todo) => { /* cancel queries, snapshot, update cache */ },\n  onError: (_e, _v, ctx) => { /* rollback */ },\n});\n```",
    "realWorld": "Linear, Todoist, Notion — same CRUD DNA at scale.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Production Todo App without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Production Todo App connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Production Todo App**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CRUD stands for…",
        "options": [
          "CSS rules",
          "Create Read Update Delete",
          "Git",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Optimistic UI means…",
        "options": [
          "Slow server wait",
          "Update UI before server confirms",
          "No updates",
          "Delete app"
        ],
        "answer": 1
      },
      {
        "question": "Auth protects…",
        "options": [
          "CSS file",
          "User-specific data routes",
          "Fonts",
          "Images only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: Production Todo App?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Production Todo App?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-ecommerce-product": {
    "estimatedMinutes": 55,
    "summary": "Capstone #4 — Product gallery, variant selector, cart state, accessible forms — commerce UI patterns.",
    "objectives": [
      "Build image gallery with thumbnails",
      "Variant selection updates price/stock",
      "Cart state with Zustand or Context",
      "Mobile-first checkout UI (UI only)"
    ],
    "whatIs": "**Project: E-commerce Product Page** is a core topic in portfolio-grade project building. Capstone #4 — Product gallery, variant selector, cart state, accessible forms — commerce UI patterns.\n\n### Mental model\n\nTreat Project: E-commerce Product Page as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst useCart = create((set) => ({\n  items: [],\n  add: (product) => set((s) => ({ items: [...s.items, product] })),\n}));\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: E-commerce Product Page in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: E-commerce Product Page** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: E-commerce Product Page when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst useCart = create((set) => ({\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nitems: [],\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nadd: (product) => set((s) => ({ items: [...s.items, product] })),\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}));\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Project: E-commerce Product Page example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      }
    ],
    "example": "```typescript\nconst useCart = create((set) => ({\n  items: [],\n  add: (product) => set((s) => ({ items: [...s.items, product] })),\n}));\n```",
    "realWorld": "Shopify storefronts, Amazon product pages — same UX problems.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: E-commerce Product Page without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: E-commerce Product Page connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: E-commerce Product Page**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Variant selector updates…",
        "options": [
          "Git",
          "Price and SKU state",
          "DNS",
          "SQL only"
        ],
        "answer": 1
      },
      {
        "question": "Cart on mobile often uses…",
        "options": [
          "Tables",
          "Sticky CTA bar",
          "iframes only",
          "No buttons"
        ],
        "answer": 1
      },
      {
        "question": "Gallery needs…",
        "options": [
          "Only one image",
          "Keyboard-accessible thumbnails",
          "SQL",
          "Flash"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: E-commerce Product Page?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: E-commerce Product Page?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-admin-dashboard": {
    "estimatedMinutes": 55,
    "summary": "Capstone #5 — Sidebar layout, data tables, charts, role-based views — enterprise UI pattern.",
    "objectives": [
      "Build dashboard shell with sidebar nav",
      "Render sortable data table",
      "Add chart from Recharts/Chart.js",
      "Implement role-based menu items"
    ],
    "whatIs": "**Dashboard anatomy:**\n```\n┌────────┬──────────────────────┐\n│ Sidebar│ Topbar + KPI cards   │\n│ Nav    │ Data table / chart   │\n│        │ Pagination           │\n└────────┴──────────────────────┘\n```\n\nUse TanStack Table for headless table logic.\n\n### Mental model\n\nTreat Project: Admin Dashboard as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<div className=\"flex min-h-screen\">\n  <Sidebar />\n  <main className=\"flex-1 p-6\">\n    <KpiGrid stats={stats} />\n    <DataTable columns={columns} data={users} />\n  </main>\n</div>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Admin Dashboard in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Admin Dashboard** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Admin Dashboard when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<div className=\"flex min-h-screen\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<Sidebar />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<main className=\"flex-1 p-6\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<KpiGrid stats={stats} />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<DataTable columns={columns} data={users} />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```tsx\n<div className=\"flex min-h-screen\">\n  <Sidebar />\n  <main className=\"flex-1 p-6\">\n    <KpiGrid stats={stats} />\n    <DataTable columns={columns} data={users} />\n  </main>\n</div>\n```",
    "realWorld": "Stripe Dashboard, Vercel Analytics, every internal admin tool.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Admin Dashboard without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Admin Dashboard connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Admin Dashboard**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Dashboard layout uses…",
        "options": [
          "Tables for whole page",
          "Sidebar + main content",
          "Email HTML",
          "Flash"
        ],
        "answer": 1
      },
      {
        "question": "TanStack Table provides…",
        "options": [
          "Database",
          "Headless table logic",
          "CSS colors",
          "Auth"
        ],
        "answer": 1
      },
      {
        "question": "RBAC means…",
        "options": [
          "Random CSS",
          "Role-based access control",
          "Git only",
          "No users"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: Admin Dashboard?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Admin Dashboard?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-blog-cms": {
    "estimatedMinutes": 55,
    "summary": "Capstone #6 — Content site with MDX articles, syntax highlighting, SEO, and RSS.",
    "objectives": [
      "Render MDX blog posts in Next.js",
      "Build article list and dynamic routes",
      "Add syntax highlighting and SEO metadata",
      "Generate sitemap and RSS"
    ],
    "whatIs": "**Project: Blog with MDX** is a core topic in portfolio-grade project building. Capstone #6 — Content site with MDX articles, syntax highlighting, SEO, and RSS.\n\n### Mental model\n\nTreat Project: Blog with MDX as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n---\ntitle: \"How I Built My Dashboard\"\ndate: \"2025-06-01\"\n---\n## Architecture\nContent here...\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Blog with MDX in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Blog with MDX** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Blog with MDX when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n---\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ntitle: \"How I Built My Dashboard\"\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ndate: \"2025-06-01\"\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n---\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n## Architecture\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```mdx\n---\ntitle: \"How I Built My Dashboard\"\ndate: \"2025-06-01\"\n---\n## Architecture\nContent here...\n```",
    "realWorld": "Vercel blog, Next.js docs — MDX-powered.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Blog with MDX without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Blog with MDX connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Blog with MDX**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "MDX combines…",
        "options": [
          "SQL + CSS",
          "Markdown + JSX components",
          "Git + npm",
          "Email"
        ],
        "answer": 1
      },
      {
        "question": "generateStaticParams enables…",
        "options": [
          "Random routes",
          "SSG for all blog slugs",
          "CSS only",
          "Database"
        ],
        "answer": 1
      },
      {
        "question": "RSS helps…",
        "options": [
          "Styling",
          "Readers subscribe to updates",
          "SQL",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: Blog with MDX?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Blog with MDX?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-auth-flow": {
    "estimatedMinutes": 55,
    "summary": "Capstone #7 — Signup, login, protected routes, session refresh — production auth you can explain in interviews.",
    "objectives": [
      "Implement signup/login/logout",
      "Protect routes with middleware",
      "Show user profile from session",
      "Handle expired session gracefully"
    ],
    "whatIs": "Use **NextAuth.js**, **Clerk**, or **Supabase Auth** — don't build crypto from scratch.\n\n**Flows to implement:**\n- Email + password (or OAuth Google)\n- Protected /dashboard\n- Middleware redirect if unauthenticated\n- Session in server components\n\n### Mental model\n\nTreat Project: Auth Flow End-to-End as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// middleware.ts\nexport { default } from \"next-auth/middleware\";\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Auth Flow End-to-End in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Auth Flow End-to-End** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Auth Flow End-to-End when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nexport { default } from \"next-auth/middleware\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Project: Auth Flow End-to-End example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```typescript\n// middleware.ts\nexport { default } from \"next-auth/middleware\";\nexport const config = { matcher: [\"/dashboard/:path*\"] };\n```",
    "realWorld": "Every SaaS has auth — same patterns at scale with Auth0/Okta.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Auth Flow End-to-End without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Auth Flow End-to-End connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Auth Flow End-to-End**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Production auth should use…",
        "options": [
          "Custom MD5",
          "Established library/provider",
          "CSS only",
          "Hidden input"
        ],
        "answer": 1
      },
      {
        "question": "Middleware runs…",
        "options": [
          "Only in browser",
          "Before request reaches page",
          "After deploy only",
          "In CSS"
        ],
        "answer": 1
      },
      {
        "question": "httpOnly cookies…",
        "options": [
          "Are XSS-safe for session",
          "Are public",
          "Replace HTML",
          "Are SQL"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Project: Auth Flow End-to-End?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Auth Flow End-to-End?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "project-launch-checklist": {
    "estimatedMinutes": 55,
    "summary": "Capstone #8 — Final pro gate: performance, a11y, security, monitoring, CI, and go-live checklist.",
    "objectives": [
      "Run full pre-launch audit",
      "Complete 40-point production checklist",
      "Set up monitoring and analytics",
      "Document runbook for future you"
    ],
    "whatIs": "**Launch checklist (excerpt):**\n- [ ] Lighthouse perf/a11y/SEO ≥ 90\n- [ ] All env vars set in Vercel prod\n- [ ] Error tracking (Sentry) live\n- [ ] 404/500 pages branded\n- [ ] robots.txt + sitemap.xml\n- [ ] OG images on key pages\n- [ ] CI green on main\n- [ ] Custom domain + HTTPS\n- [ ] Cross-browser smoke test\n- [ ] README with setup + screenshots\n\n### Mental model\n\nTreat Project: Production Launch Checklist as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n## Production Readiness — v1.0\nPerf: LCP 1.8s | a11y: 96 | SEO: 100\nMonitoring: Sentry project xyz\nLast drill: 2025-06-05 — rollback tested\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Project: Production Launch Checklist in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Project: Production Launch Checklist** matters because real portfolio-grade project building work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in a deployed application users can open.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Project: Production Launch Checklist when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the projects track.\n\nFollow the build steps and ship a working URL you can put on your resume.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n## Production Readiness — v1.0\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nPerf: LCP 1.8s | a11y: 96 | SEO: 100\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nMonitoring: Sentry project xyz\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nLast drill: 2025-06-05 — rollback tested\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Project: Production Launch Checklist example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      }
    ],
    "example": "```markdown\n## Production Readiness — v1.0\nPerf: LCP 1.8s | a11y: 96 | SEO: 100\nMonitoring: Sentry project xyz\nLast drill: 2025-06-05 — rollback tested\n```",
    "realWorld": "Release checklists at Google, Shopify, any mature eng org.",
    "commonMistakes": "1. **Skipping the example** — reading about Project: Production Launch Checklist without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Project: Production Launch Checklist connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Project: Production Launch Checklist**. Follow the build steps and ship a working URL you can put on your resume. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Before launch run…",
        "options": [
          "Nothing",
          "Lighthouse + security audit",
          "Only CSS",
          "Delete tests"
        ],
        "answer": 1
      },
      {
        "question": "Sentry is for…",
        "options": [
          "CSS",
          "Production error tracking",
          "HTML validation",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Custom domain needs…",
        "options": [
          "HTTP only",
          "HTTPS",
          "No DNS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Project: Production Launch Checklist?",
        "options": [
          "CSS decoration only",
          "Core projects knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Project: Production Launch Checklist?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  }
};
