import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Pro Developer Skills — full-depth chapters (part 3) */
export const EXTRAS_PART3 = {
  "code-review": deep(
    40,
    "Code review is how teams maintain quality and spread knowledge. This lesson teaches what seniors look for, how to write actionable comments, and how to receive feedback without ego.",
    [
      "Review for correctness, readability, security, and a11y",
      "Write specific actionable PR comments",
      "Use a review checklist on every PR",
      "Respond to feedback professionally",
    ],
    {
      whatIs: `### What code review is (and isn't)

**Is:** Collaborative quality gate — catch bugs, share patterns, onboard juniors.
**Isn't:** Style war, ego battle, or rubber-stamp before merge.

### What reviewers check

| Area | Questions |
|------|-----------|
| **Correctness** | Edge cases? Off-by-one? Race conditions? |
| **Tests** | New behavior covered? Regression risk? |
| **Readability** | Can a new teammate follow this in 6 months? |
| **Security** | XSS, secrets, auth checks, input validation? |
| **Performance** | Unnecessary re-renders? N+1 fetches? |
| **a11y** | Keyboard, labels, focus, contrast? |
| **API contract** | Breaking changes documented? |

### Comment quality spectrum

\`\`\`
Bad:  "this is wrong"
OK:   "consider extracting this hook"
Good: "Could we memoize this filter? List has 2k items — re-filters every parent render. useMemo on line 34 would help."

Great: "Security: user input flows to innerHTML on line 89. Use textContent or DOMPurify."
\`\`\`

### Review etiquette

- **Ask questions** — "What happens if API returns empty array?"
- **Suggest, don't demand** — unless security/blocker
- **Praise good patterns** — reinforces team standards
- **Nit vs blocker** — label nits explicitly, don't block merge`,
      whyUse: "Google, Meta enforce mandatory review. Interviewers ask about your review experience. Good reviews prevent production incidents.",
      whenToUse: "Every PR. Solo devs: self-review checklist before opening.",
      steps: [
        { title: "Read PR description", body: "Understand what and why before code." },
        { title: "Pull branch locally", body: "npm run dev — click through the feature." },
        { title: "Top-down then line-by-line", body: "Architecture first, then details." },
        { title: "Leave actionable comments", body: "Specific line, suggest fix, explain why." },
        { title: "Approve or request changes", body: "Blockers vs nits — be clear which is which." },
      ],
      example: `\`\`\`
PR: feat: add infinite scroll to feed

Review comment:
"Nice use of Intersection Observer for sentinel. One concern: fetchNextPage
has no guard against duplicate in-flight requests — rapid scroll could fire
two fetches with same cursor. Consider an isFetchingNextPage check before
calling fetchNextPage (TanStack Query exposes this)."

Approval: Approve with comment (non-blocking suggestion)
\`\`\``,
      realWorld: "Open source requires maintainer approval. Staff engineers review architecture in design docs before code.",
      commonMistakes: `1. **Style-only nitpicks** — automate with ESLint/Prettier
2. **Rubber-stamp approve** — defeats purpose
3. **Taking feedback personally** — review the code, not you
4. **Giant PRs** — impossible to review well
5. **Bikeshedding** — debating variable names for 20 comments`,
      tryIt: `Write one constructive review comment for a 200-line component that fetches data in useEffect without cleanup.`,
      quiz: quiz5([
        q("Good review comment is…", ["Vague insult", "Specific and actionable", "Empty approve", "Only emoji"], 1),
        q("Reviewers should check…", ["Only colors", "Correctness and security", "Git commit age", "Font choice"], 1),
        q("PR description should explain…", ["Lunch menu", "What and why", "Nothing", "SQL schema"], 1),
      ]),
    }
  ),

  "system-design-frontend": deep(
    58,
    "Frontend system design is how you architect an entire user-facing feature — not one component. This 45–60 minute lesson walks two full mock interviews (social feed + autocomplete), teaches state layers, data flow, performance, and trade-offs so you can explain your thinking like a senior engineer.",
    [
      "Lead a system design discussion by clarifying requirements before drawing boxes",
      "Split state into URL, server cache, and UI layers with concrete examples",
      "Draw component trees and explain data flow from API to pixels",
      "Discuss performance, accessibility, and error handling as first-class requirements",
      "Compare trade-offs (SSR vs CSR, optimistic UI, pagination) with reasoning",
      "Complete a timed mock interview using the 6-step framework",
    ],
    {
      whatIs: `### Component design vs system design

| Level | Question | Example |
|-------|----------|---------|
| **Component** | How do I build one button? | Props, variants, a11y |
| **Feature** | How does checkout work end-to-end? | Cart state, API, errors, loading |
| **System design** | How does the whole product surface scale? | Feed for 10M users, real-time, offline |

You are **not writing code** in the interview. You are **thinking out loud** like an architect: clarify → structure → data → edge cases → trade-offs → summarize.

---

### What interviewers score (rubric)

| Dimension | Strong signal | Weak signal |
|-----------|---------------|-------------|
| Requirements | 5+ clarifying questions, scoped MVP | Jumps to React components |
| Structure | Page → containers → presentational | Flat list of files |
| State | URL / server / UI split with examples | "We'll use Redux for everything" |
| Data flow | Walks one user action end-to-end | Only lists GET endpoints |
| Scale | Virtualization, pagination, caching | Ignores until asked |
| Quality | Mentions a11y, perf, errors early | Happy path only |
| Trade-offs | "I'd start simple because…" | Buzzwords without why |

**Typical prompts:** Instagram feed, Twitter timeline, autocomplete search, e-commerce product page, collaborative editor, notification center.

---

### The 6-step framework (memorize this)

\`\`\`
Step 1 — Clarify requirements (5–10 min)
Step 2 — Component architecture (10 min)
Step 3 — State layers (10 min)      ← most candidates fail here
Step 4 — API & data flow (10 min)
Step 5 — Perf, a11y, edge cases (8 min)
Step 6 — Trade-offs & summary (5 min)
\`\`\`

If you only draw a component tree → fail.
If you only list technologies → fail.
**Connect every choice to a user problem.**

---

### Step 1 — Clarify requirements (never skip)

Interviewers **intentionally** give vague prompts. Your first minutes are questions.

**Prompt:** "Design a social media feed like Instagram."

| Category | Questions to ask |
|----------|------------------|
| Scope | Mobile web only? Desktop? Post creation or read-only? |
| Users | Logged-in only? Public explore? |
| Scale | Posts per user? Global feed or chronological? |
| Features | Likes, comments, stories, ads, video autoplay? |
| Constraints | SEO? Offline? Real-time? Accessibility level? |

**State MVP aloud:**

> "I'll design a **logged-in home feed**: infinite scroll of image/text posts, like button, pull-to-refresh on mobile, skeleton loading. I'll defer stories, ads, and DMs."

This shows **product sense** — you scope instead of boiling the ocean.

---

### Step 2 — Component architecture

Draw top-down. **Page** owns data fetching; **children** mostly display.

\`\`\`
FeedPage (route /feed)
├── FeedHeader (title, refresh)
├── FeedList
│   ├── VirtualList          ← perf: render visible rows only
│   │   └── PostCard (memo)  ← avoid re-render all cards
│   │       ├── PostAuthor
│   │       ├── PostImage (lazy)
│   │       ├── PostActions (like, comment)
│   │       └── PostCaption
│   ├── FeedSkeleton
│   ├── FeedEmpty
│   └── FeedError (retry)
└── ErrorBoundary
\`\`\`

**Container vs presentational:**
- **FeedPage** — \`useInfiniteQuery\`, cursor, error state
- **PostCard** — receives \`post\` prop, calls \`onLike(id)\` — no direct fetch

**Say aloud:** "I keep data hooks high so PostCard stays pure and testable."

---

### Step 3 — State layers (the heart of frontend design)

**Do not put everything in one global store.** Split by *kind* of state:

| Layer | What | Tools | Feed example |
|-------|------|-------|--------------|
| **URL** | Shareable, bookmarkable | searchParams, router | \`?tag=travel\` |
| **Server** | API data, cached, stale | TanStack Query, SWR | posts[], like counts |
| **UI** | Ephemeral, local | useState, Zustand | modal open, hover |

**Server state rules:**
- Source of truth is the **server** — cache is a copy
- Stale → **invalidation** or **optimistic updates**
- Lists → \`useInfiniteQuery\` with cursor pagination

**UI state rules:**
- OK to lose on refresh → UI state
- Another tab needs it → URL or server

**Anti-pattern:** \`posts[]\` in Zustand + manual sync after every fetch.
**Good:** TanStack Query owns posts; Zustand only \`isComposeOpen\`.

---

### Step 4 — API design and data flow

Walk **one read** and **one write** through the system.

**Read — initial load:**
\`\`\`
GET /api/feed?cursor=null&limit=20
→ 200 { posts: [...], nextCursor: "abc" }
\`\`\`

1. FeedPage mounts → \`useInfiniteQuery\` fetches page 1
2. Cache key \`['feed', listType]\`
3. VirtualList renders ~15 visible PostCards
4. Scroll near bottom → fetch with \`cursor=abc\`
5. Append to cache — no full reload

**Write — like (optimistic UI):**
1. Tap like → **immediately** filled heart
2. \`POST /api/posts/:id/like\` in background
3. Success → confirm cache; failure → rollback + toast

**Pagination trade-off:**
- **Offset** — simple; duplicates/skips when data changes
- **Cursor** — preferred for Instagram-style feeds

---

### Step 5 — Performance, a11y, edge cases

**Performance (proactive):**
- Virtualize 10k posts — DOM can't hold all nodes
- \`loading="lazy"\` on below-fold images
- \`React.memo(PostCard)\` when parent re-renders often
- Prefetch next page before user hits bottom

**Accessibility:**
- Feed as \`<ul>\` or \`role="feed"\`
- Like button \`aria-pressed\`
- Skeleton \`aria-busy\`
- Keyboard between posts

**Edge cases matrix:**

| State | UI | Behavior |
|-------|-----|----------|
| Loading | Skeleton | No flash of empty |
| Empty | Illustration + CTA | "Follow people" |
| Error | Message + Retry | Exponential backoff |
| Offline | Banner | Cached feed + queue likes |
| Stale | Background refetch | Refetch on window focus |

---

### Step 6 — Trade-offs interviewers want

| Decision | Option A | Option B | When to pick |
|----------|----------|----------|--------------|
| Rendering | SSR/SSG | CSR | SEO public pages vs personalized feed |
| State | Global Redux | TanStack Query | API data → query library |
| Real-time | WebSocket | Polling | Comments live vs feed ranking |
| Optimistic UI | Immediate update | Wait for server | Likes yes; payments no |

**Closing script (30 seconds):**
> "FeedPage owns infinite query with cursor pagination. Server state in TanStack Query, UI modals in local state. VirtualList for perf. Optimistic likes with rollback. Skeleton/error/empty components for every state."

---

### Mock interview #2 — Autocomplete / Typeahead

**Prompt:** "Design search autocomplete like Google or GitHub."

**Clarifying questions:**
- Debounce delay? Min chars before search?
- Recent searches? Trending?
- Keyboard nav (arrows, enter, escape)?
- Mobile vs desktop?

**MVP scope:**
> "Debounced search after 2 chars, 300ms delay, keyboard navigable dropdown, recent searches in localStorage, API returns top 8 suggestions."

**Component tree:**
\`\`\`
SearchPage
├── SearchInput (controlled value, debounced query)
├── SuggestionsDropdown
│   ├── RecentSearches (localStorage)
│   ├── SuggestionList (keyboard roving tabindex)
│   │   └── SuggestionItem (highlighted state)
│   ├── SuggestionsSkeleton
│   └── SuggestionsEmpty
└── SearchResults (full results page — optional)
\`\`\`

**State split:**
| Piece | Layer | Why |
|-------|-------|-----|
| \`?q=react\` | URL | Shareable search |
| API suggestions | Server (useQuery) | Cached per query key |
| highlightedIndex | UI | Lost on refresh OK |
| recentSearches | UI (localStorage) | Client-only preference |
| isOpen | UI | Dropdown visibility |

**API:**
\`\`\`
GET /api/search/suggest?q=rea&limit=8
→ { suggestions: [{ id, label, type }] }
\`\`\`

**Debounced fetch:**
\`\`\`javascript
const debouncedQ = useDeferredValue(query); // or useDebouncedValue
const { data, isFetching } = useQuery({
  queryKey: ['suggest', debouncedQ],
  queryFn: () => fetchSuggestions(debouncedQ),
  enabled: debouncedQ.length >= 2,
  staleTime: 30_000,
});
\`\`\`

**Race condition — say this aloud:**
> "If user types 're' then 'react', older 're' response might arrive after 'react'. I cancel in-flight requests with AbortController or ignore stale query keys."

**a11y:**
- \`role="combobox"\` + \`aria-expanded\` + \`aria-activedescendant\`
- Arrow keys move highlight; Enter selects; Escape closes

**Trade-off:** Client-side filter of cached list vs server suggest — server for large catalogs.`,
      whyUse: `Senior and staff frontend roles at Meta, Google, Airbnb, Stripe include **system design rounds** — separate from live coding.

**At work:**
- RFC before large feature rewrites
- Architecture review with backend on API contracts
- Code review — spotting server data wrongly in global Redux

Difference between **"I know React"** and **"I can ship a feature reliably at scale."**`,
      whenToUse: `**Use this framework when:**
- Senior/staff frontend interviews (45–60 min)
- RFC / design doc before feed rewrite, search overhaul
- Refactoring unmaintainable god components

**Skip for:** single button, typo fix, copy-paste from design system.

**Rule:** New API + multiple UI states + list performance → system design thinking.`,
      steps: [
        {
          title: "Step 1 — Clarify (5–10 min)",
          body: `Never assume. Ask scope, users, scale, features, constraints. State MVP aloud in one sentence. Interviewers reward product sense.`,
        },
        {
          title: "Step 2 — Component tree (10 min)",
          body: `Page owns fetch. Containers vs presentational. Name loading/error/empty components explicitly. Say why hooks live high in tree.`,
        },
        {
          title: "Step 3 — State layers (10 min)",
          body: `Table every state piece: URL / server / UI. Never dump API data in global store. TanStack Query for server, useState/Zustand for UI only.`,
        },
        {
          title: "Step 4 — API & one user action (10 min)",
          body: `Define endpoints. Walk like button or search keystroke end-to-end. Mention optimistic UI and cache invalidation.`,
        },
        {
          title: "Step 5 — Perf, a11y, edges (8 min)",
          body: `Virtualize, lazy images, memo. aria-* for interactive lists. Matrix: loading, empty, error, offline, stale.`,
        },
        {
          title: "Step 6 — Trade-offs + close (5 min)",
          body: `SSR vs CSR, cursor vs offset, WebSocket vs poll. 30-second summary. "I'd start simple, measure, add complexity when needed."`,
        },
      ],
      example: `### Full walkthrough — Twitter/X timeline

**Requirements (after Q&A):** Logged-in timeline, tweets with media, infinite scroll, like/retweet, compose modal.

**Component tree:**
\`\`\`
TimelinePage
├── useInfiniteQuery(['timeline', listType], fetchPage)
├── ComposeTweetButton → modal (UI: useState)
├── TimelineVirtualList
│   └── TweetCard (memo)
│       ├── TweetBody
│       ├── TweetMedia (lazy)
│       └── TweetActions
├── TimelineSkeleton
└── NewTweetsBanner ("3 new" → refetch)
\`\`\`

**State split:**
\`\`\`javascript
// SERVER — TanStack Query
const { data, fetchNextPage, isLoading, isError, refetch } =
  useInfiniteQuery({
    queryKey: ['timeline', listType],
    queryFn: ({ pageParam }) => fetchTimeline(pageParam),
    getNextPageParam: (last) => last.nextCursor,
  });

// UI — local
const [composeOpen, setComposeOpen] = useState(false);

// URL — filter
const listType = searchParams.get('list') ?? 'for-you';
\`\`\`

**Optimistic like:**
\`\`\`javascript
const likeMutation = useMutation({
  mutationFn: (id) => api.like(id),
  onMutate: async (id) => {
    await queryClient.cancelQueries({ queryKey: ['timeline'] });
    const previous = queryClient.getQueryData(['timeline']);
    queryClient.setQueryData(['timeline'], (old) => optimisticLike(old, id));
    return { previous };
  },
  onError: (err, id, context) => {
    queryClient.setQueryData(['timeline'], context.previous);
    toast.error('Like failed');
  },
});
\`\`\`

**Say while drawing:** "Query key includes listType so For You and Following don't share cache."`,
      realWorld: `| Context | Application |
|---------|-------------|
| Meta E5+ | Dedicated frontend system design loop |
| Airbnb | Search — autocomplete + filters + map sync |
| Stripe Dashboard | Heavy tables, real-time balance, error boundaries |
| Your team | RFC before checkout rewrite — problem, goals, diagram, API, risks |

Staff engineers write **1–2 page design docs**: problem, non-goals, architecture, API contracts, rollout. The interview is a compressed version spoken aloud.`,
      commonMistakes: `1. **Jumping to React code** — requirements and diagrams first
2. **One giant global store** — stale data, unnecessary re-renders
3. **Ignoring non-functional reqs** — mention perf, a11y, mobile early
4. **Buzzwords without trade-offs** — "GraphQL + micro-frontends" without why
5. **No edge cases** — always: loading, error, empty, offline
6. **No cache invalidation** — user posts → timeline must update
7. **Over-engineering** — K8s for todo app; match stated scale`,
      tryIt: `### Timed practice (40 min, no code)

**Prompt:** Design a todo app with REST API sync: add, complete, delete, filter (all/active/done).

**Deliverables:**
1. Five clarifying questions
2. Component tree (8+ components)
3. State table — URL / server / UI for each piece
4. Two API endpoints (method, path, shape)
5. Three edge cases + UI handling
6. One trade-off explained aloud (optimistic complete vs wait)

**Self-check:**
- [ ] Another dev could build from your diagram
- [ ] Server state not duplicated in global store
- [ ] Named Skeleton/Error/Empty components
- [ ] You explained *why*, not just *what*`,
      quiz: quiz5([
        q("System design interviews should start with…", ["Writing React code", "Clarifying requirements and scope", "Choosing a database brand", "CSS framework"], 1),
        q("Posts from GET /api/feed belong in…", ["URL state only", "Server cache (e.g. TanStack Query)", "CSS variables", "sessionStorage only"], 1),
        q("Virtualize a list when…", ["You have 5 items", "Thousands of items hurt DOM performance", "You use TypeScript", "You need dark mode"], 1),
        q("Optimistic UI means…", ["Never calling API", "Update UI immediately, rollback if API fails", "Server-only rendering", "Disable errors"], 1),
        q("isComposeOpen modal flag lives in…", ["Server cache", "UI/local state", "CDN", "SQL database"], 1),
      ]),
    }
  ),

  "interview-prep": deep(
    44,
    "Technical interviews test fundamentals under pressure — not just portfolio polish. This lesson structures JS/CSS/React prep, live coding practice, behavioral STAR stories, and mock interview habits.",
    [
      "Prepare JavaScript fundamentals: closures, event loop, promises",
      "Practice React patterns: hooks, keys, state design",
      "Use STAR method for behavioral questions",
      "Run mock interviews with think-aloud coding",
    ],
    {
      whatIs: `### Interview loop anatomy

| Round | Tests | Prep |
|-------|-------|------|
| Recruiter | Fit, salary, timeline | Research company |
| Technical phone | JS fundamentals, easy coding | LeetCode easy, explain aloud |
| Live coding | Build UI component | Tabs, autocomplete, timer |
| System design | Frontend architecture | This track's system design lesson |
| Behavioral | Collaboration, conflict | STAR stories |
| Hiring manager | Motivation, questions | Ask about team, on-call |

### Technical topics (mid-level)

**JavaScript:** closures, \`this\`, event loop, promises/async, prototypes, map/filter/reduce
**CSS:** Flexbox, Grid, specificity, responsive, container queries
**React:** hooks rules, keys, lifting state, useMemo when, error boundaries
**TypeScript:** interfaces vs types, generics basics, narrowing

### Live coding tips

\`\`\`
1. Repeat problem back — confirm understanding
2. Ask constraints — data size, browser support?
3. Think aloud — silence kills interviews
4. Start simple — working solution first, optimize second
5. Test edge cases — empty array, loading, error
\`\`\`

### STAR for behavioral

| Letter | Meaning | Example |
|--------|---------|---------|
| **S** | Situation | Production checkout broke |
| **T** | Task | Fix before Black Friday |
| **A** | Action | Bisected commit, added regression test |
| **R** | Result | Zero incidents launch, 40% faster checkout |

Prepare 3 stories: success, conflict, failure/learning.`,
      whyUse: "Strong portfolio isn't enough — you must communicate and solve problems under time pressure. Most candidates under-prepare behavioral.",
      whenToUse: "3 months before job search. 1 hour daily practice. Mock interviews weekly in final month.",
      steps: [
        { title: "Review DevLearn tracks", body: "JS + TS + React deep — fundamentals first." },
        { title: "LeetCode easy JS", body: "Arrays, strings, hash maps — 2 problems/week." },
        { title: "Build components live", body: "Timer, tabs, autocomplete without copy-paste." },
        { title: "STAR stories", body: "3 projects, 2 conflicts, 1 failure — written outlines." },
        { title: "Mock with peer", body: "Pramp, interviewing.io, or study buddy." },
      ],
      example: `**Question:** "Tell me about a bug you fixed in production."

**STAR answer:**
"S (**Situation**): Our SaaS dashboard showed stale revenue numbers after currency switch.
T (**Task**): I owned the frontend fix before quarterly board demo.
A (**Action**): Reproduced with staging data, found TanStack Query cache key missing currency param. Added currency to queryKey, wrote test, coordinated with backend on API contract.
R (**Result**): Numbers correct within 4 hours. Added cache key lint rule. Demo went smoothly."`,
      realWorld: "Most mid-level loops: 1 recruiter, 1 HR, 2 technical, 1 system design, 1 hiring manager. FAANG adds more rounds.",
      commonMistakes: `1. **Only CRUD portfolio** — no depth to discuss
2. **Silent coding** — interviewer can't help if stuck
3. **Skipping behavioral** — 50% of signal at many companies
4. **No questions for interviewer** — shows lack of curiosity
5. **Cramming night before** — spaced practice wins`,
      tryIt: `Write STAR outline for "hardest bug you fixed" — 4 bullets, one metric in Result.`,
      quiz: quiz5([
        q("STAR stands for…", ["Style Tag Attribute Rule", "Situation Task Action Result", "SQL Table", "CSS Grid"], 1),
        q("Event loop tests…", ["CSS specificity", "Async JavaScript understanding", "HTML semantics", "Git merge"], 1),
        q("Live coding needs…", ["Complete silence", "Think-aloud communication", "Copy-paste only", "Skip edge cases"], 1),
      ]),
    }
  ),

  "portfolio-pro": deep(
    42,
    "A hiring-grade portfolio proves you can ship — not just complete tutorials. This lesson covers project selection, case studies with metrics, deployment, and the 30-second recruiter scan.",
    [
      "Choose 3 strong projects instead of 10 weak ones",
      "Write case studies with problem, approach, and impact metrics",
      "Deploy on custom domain with polished README",
      "Optimize layout for recruiter 30-second scan",
    ],
    {
      whatIs: `### The 30-second recruiter scan

Recruiters open 50+ portfolios/day. You have **30 seconds**:

\`\`\`
✓ Name + role clear ("Frontend Developer")
✓ 3 projects with LIVE links (not broken)
✓ GitHub with README screenshots
✓ Tech stack visible
✓ Contact / LinkedIn / email
✗ 20 half-finished repos
✗ Lorem ipsum
✗ "Coming soon" deploy links
\`\`\`

### Case study structure (not just screenshots)

\`\`\`markdown
## Weather Dashboard

**Problem:** Users need fast, accessible weather without account signup.
**Approach:** Next.js App Router, TanStack Query cache, offline-first service worker.
**Stack:** Next.js 15, TypeScript, OpenWeather API, Tailwind
**Impact:** Lighthouse 96 perf, WCAG AA, sub-200ms INP on 3G
**Links:** [Live](https://...) | [GitHub](https://...)
\`\`\`

### Project selection matrix

| Project | Shows |
|---------|-------|
| Dashboard + auth | Full-stack thinking, protected routes |
| API-heavy app | fetch patterns, error states, loading |
| Design-polished marketing site | CSS, responsive, a11y, perf |

**3 projects > 10 todos.** One memorable project beats nine forgettable ones.`,
      whyUse: "Portfolio is proof at pro level. Generic todo #47 doesn't differentiate. Hiring managers remember one standout.",
      whenToUse: "Before applying. Update quarterly. Refresh metrics after optimizations.",
      steps: [
        { title: "Pick 3 projects", body: "Different skills: API, auth, design polish." },
        { title: "Live deploy", body: "Vercel + custom domain (yourname.dev)." },
        { title: "README per repo", body: "Setup, stack, screenshots, architecture diagram." },
        { title: "Case study page", body: "Problem → approach → metrics on portfolio site." },
        { title: "Polish details", body: "Real copy, mobile layout, favicon, OG image." },
      ],
      example: `\`\`\`markdown
# E-Commerce Admin Dashboard

![dashboard screenshot](./docs/screenshot.png)

## Highlights
- Role-based auth (admin vs viewer)
- Virtualized product table (10k SKUs)
- Real-time inventory via WebSocket
- 95 Lighthouse performance score

## Tech
Next.js · TypeScript · Prisma · TanStack Query · Tailwind

## Run locally
npm ci && cp .env.example .env.local && npm run dev
\`\`\``,
      realWorld: "Hired candidates often have 1 project recruiters mention in debrief. Staff portfolios include writing and talks.",
      commonMistakes: `1. **10 half-finished repos**
2. **Broken deploy links** — test monthly
3. **No mobile layout**
4. **Tutorial clone without customization**
5. **No README** — interviewer can't run your code`,
      tryIt: `Draft one project case study headline with a real metric (Lighthouse score, load time, users).`,
      quiz: quiz5([
        q("Ideal project count…", ["20 unfinished", "3 polished", "0 projects", "1 sentence"], 1),
        q("Case studies need…", ["Only emoji", "Problem, solution, impact", "Lorem ipsum", "No links"], 1),
        q("Recruiter first scan…", ["About 30 seconds", "3 hours", "Never happens", "CSS only"], 0),
      ]),
    }
  ),

  "agile-delivery": deep(
    36,
    "Pro teams ship in sprints with tickets, standups, and definition of done — not endless coding in isolation. This lesson teaches agile vocabulary, good tickets, estimation, and blocker communication.",
    [
      "Understand sprint, standup, retro, and definition of done",
      "Write user stories with acceptance criteria",
      "Estimate and break down work realistically",
      "Flag blockers early in standup",
    ],
    {
      whatIs: `### Scrum basics (what you'll hear day one)

| Ceremony | Frequency | Purpose |
|----------|-----------|---------|
| **Sprint** | 1–2 weeks | Fixed iteration, shippable increment |
| **Standup** | Daily 15 min | Yesterday, today, blockers |
| **Planning** | Sprint start | Pick tickets, estimate |
| **Retro** | Sprint end | What improved next sprint |
| **Review/Demo** | Sprint end | Show working software |

### Definition of Done (DoD)

Feature is **done** when:
- Code merged to main
- Tests pass / CI green
- Code reviewed and approved
- Deployed to staging (or prod)
- Acceptance criteria met
- Docs updated if needed

### Good ticket anatomy

\`\`\`
Title: User can reset password via email

User story:
As a user I forgot my password so I can regain access to my account.

Acceptance criteria:
- [ ] "Forgot password" link on login page
- [ ] Email sent within 60 seconds
- [ ] Reset link expires in 1 hour
- [ ] Error shown for invalid/expired link
- [ ] Password strength validation on reset form

Design: [Figma link]
Estimate: 3 points
\`\`\``,
      whyUse: "You'll join agile teams immediately. Speaking the language reduces onboarding friction. Clear tickets prevent rework.",
      whenToUse: "Every product company. Freelance clients benefit from written acceptance criteria too.",
      steps: [
        { title: "Read ticket fully", body: "Acceptance criteria before writing code." },
        { title: "Break down work", body: "Subtasks if estimate > 2 days." },
        { title: "Update status", body: "In Progress → In Review → Done." },
        { title: "Flag blockers early", body: "Don't spin 3 days silent — ask in standup." },
        { title: "Demo at sprint end", body: "Show working software, not slides." },
      ],
      example: `\`\`\`
Ticket: Dark mode toggle

AC:
- [ ] Toggle in settings persists to localStorage
- [ ] Respects system prefers-color-scheme on first visit
- [ ] No flash of wrong theme on page load
- [ ] WCAG AA contrast in both modes
\`\`\``,
      realWorld: "Linear, Jira, Asana at virtually every tech company. Kanban teams skip sprints but keep tickets and DoD.",
      commonMistakes: `1. **Coding without reading AC** — rebuild wrong thing
2. **Giant tickets** — "Build entire checkout" as one item
3. **Missing standup blockers** — manager can't help if unaware
4. **Moving ticket to Done before review**
5. **Scope creep mid-sprint** without replanning`,
      tryIt: `Write acceptance criteria for "user can toggle dark mode" — at least 4 checkboxes.`,
      quiz: quiz5([
        q("Definition of Done includes…", ["Only started code", "Tested, reviewed, merged", "CSS color pick", "Nothing"], 1),
        q("Standup is for…", ["Hour-long architecture debate", "Quick sync on blockers", "Salary negotiation", "Lunch orders"], 1),
        q("Acceptance criteria define…", ["Font family", "When feature is complete", "Git version", "npm registry"], 1),
      ]),
    }
  ),

  "monitoring-observability": deep(
    40,
    "Production apps break in ways you never see locally. This lesson covers Sentry setup, error boundaries, breadcrumbs, alerts, and the observability basics every frontend engineer should know.",
    [
      "Set up Sentry for React/Next.js",
      "Read error breadcrumbs and user context",
      "Distinguish error tracking from analytics",
      "Respond to production incident basics",
    ],
    {
      whatIs: `### Observability triad

| Pillar | Frontend examples |
|--------|-------------------|
| **Logs** | console (dev), structured server logs |
| **Metrics** | Error rate, LCP/INP RUM, API failure % |
| **Traces** | Distributed tracing (advanced) |

### Sentry — error tracking

\`\`\`javascript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
  environment: process.env.NEXT_PUBLIC_APP_ENV,
});
\`\`\`

Captures:
- Unhandled exceptions
- React error boundary crashes
- Breadcrumbs (clicks, navigation before error)
- User context (id, email — if set)
- Release version + source maps

### Error boundary

\`\`\`jsx
<ErrorBoundary
  fallback={<ErrorPage />}
  onError={(error, info) => Sentry.captureException(error, { extra: info })}
>
  <App />
</ErrorBoundary>
\`\`\`

### Error tracking vs analytics

| Tool | Purpose |
|------|---------|
| Sentry | Crashes, exceptions, stack traces |
| Vercel Analytics / GA | Page views, Web Vitals, funnels |
| LogRocket | Session replay (privacy considerations) |

Don't conflate — Sentry is not your marketing analytics.`,
      whyUse: "Users hit bugs you never reproduced. Pro teams know within minutes via alerts — not Twitter complaints days later.",
      whenToUse: "Every production app. Sentry free tier works for portfolios. Scale to Datadog at enterprise.",
      steps: [
        { title: "Install Sentry", body: "@sentry/nextjs — wizard sets config." },
        { title: "Error boundaries", body: "Wrap app sections — report component crashes." },
        { title: "Upload source maps", body: "CI step — readable stack traces in prod." },
        { title: "Alert rules", body: "Error spike → Slack/PagerDuty notification." },
        { title: "Triage events", body: "User agent, URL, breadcrumbs → reproduce." },
      ],
      example: `\`\`\`javascript
// Add context before risky operation
Sentry.setUser({ id: user.id, email: user.email });

try {
  await checkout(cart);
} catch (error) {
  Sentry.captureException(error, {
    tags: { feature: 'checkout' },
    extra: { cartId: cart.id, itemCount: cart.items.length },
  });
  throw error;
}
\`\`\``,
      realWorld: "Datadog, Sentry, LogRocket at scale. Vercel Analytics for Web Vitals. PagerDuty for on-call rotation.",
      commonMistakes: `1. **No production monitoring**
2. **console.log only** — lost after user closes tab
3. **Empty catch blocks** — swallowing errors
4. **No source maps** — unreadable minified stacks
5. **Alert fatigue** — too many noisy alerts ignored`,
      tryIt: `List 5 data points you'd want when a user reports "checkout button broken".`,
      quiz: quiz5([
        q("Sentry captures…", ["CSS files", "Runtime errors and crashes", "Git commits only", "Font licenses"], 1),
        q("Source maps in prod…", ["Useless", "Decode minified stacks to original code", "Delete the app", "Run SQL"], 1),
        q("Breadcrumbs show…", ["Only colors", "User actions before the error", "Salary data", "npm version only"], 1),
      ]),
    }
  ),

  "pro-career-path": deep(
    40,
    "Completing lessons is not the finish line — it's the foundation. This lesson maps junior → mid → senior expectations, a 6–12 month plan, and habits for continuous growth after DevLearn.",
    [
      "Map junior, mid, and senior frontend expectations",
      "Plan 6–12 month learning and job search schedule",
      "Build habits for continuous growth beyond tutorials",
      "Choose specialization path intentionally",
    ],
    {
      whatIs: `### Level expectations

| Level | Technical | Soft skills |
|-------|-------------|-------------|
| **Junior** | Ship features with guidance, Git/PR basics, debug with help | Ask questions, learn codebase |
| **Mid** | Own features end-to-end, code review, mentor juniors | System thinking, estimate work |
| **Senior** | Architecture, cross-team RFCs, reliability | Hiring, business trade-offs, lead incidents |
| **Staff** | Multi-team technical direction, standards | Influence without authority |

### After DevLearn — realistic roadmap

\`\`\`
Month 1–2: Portfolio site + one API-heavy app (weather, dashboard)
Month 3:     Auth project (NextAuth/Supabase) — deployed case study
Month 4:     Interview prep + 10 quality applications/week
Month 5–6:   First job → absorb codebase, ship small PRs
Month 6–12:  Specialize (performance, a11y, full-stack)
\`\`\`

### Specialization paths (pick one after fundamentals)

| Path | Deep skills | Roles |
|------|-------------|-------|
| **React/FE** | Performance, design systems, system design | Frontend engineer |
| **Full-stack** | Next.js, DB, auth, APIs | Full-stack, startup generalist |
| **Platform/UI** | Design systems, Storybook, a11y | UI engineer |
| **Mobile web** | PWA, responsive, touch, perf | Mobile-focused FE |

### Habits that compound

- **Build > tutorial** — one shipped project beats ten watched videos
- **Write** — blog posts, READMEs, RFCs clarify thinking
- **Network** — meetups, OSS contributions, LinkedIn presence
- **Review code** — yours and others' — fastest learning loop`,
      whyUse: "Curriculum completion ≠ job offer. This connects learning to outcomes and prevents tutorial paralysis.",
      whenToUse: "After finishing React or Angular track. Revisit every 6 months to adjust plan.",
      steps: [
        { title: "Finish core path", body: "HTML → JS → TS → React/Angular — don't skip fundamentals." },
        { title: "Complete Pro Projects", body: "3 deployed case studies with metrics." },
        { title: "Pro Skills track", body: "CI, auth, performance, system design." },
        { title: "Network consistently", body: "1 post or comment/week, 1 meetup/month." },
        { title: "Apply with quality", body: "10 tailored applications/week when ready." },
      ],
      example: `\`\`\`
Personal 6-month plan — Example

M1: Launch portfolio on yourname.dev (3 projects linked)
M2: Weather app — Lighthouse 90+, case study written
M3: Dashboard with auth — deploy, README, demo video
M4: Mock interviews ×4, apply to 40 companies
M5: (If hired) First production PR merged
M6: Revisit specialization — performance course or OSS contrib
\`\`\``,
      realWorld: "Most juniors land in 3–9 months with consistent projects + interview prep. Career is decades — specialization evolves.",
      commonMistakes: `1. **Tutorial forever** — no deployed proof
2. **Applying before ready** — burnout from rejection
3. **No GitHub activity** — empty profile
4. **Ignoring soft skills** — communication matters equally
5. **Comparing to 10-year seniors** — focus on next level up`,
      tryIt: `Write your personal 6-month plan with 3 concrete milestones and dates.`,
      quiz: quiz5([
        q("Junior dev expected to…", ["Design entire architecture solo", "Ship features with guidance", "Only watch videos", "Skip Git"], 1),
        q("After DevLearn you should…", ["Stop learning entirely", "Build projects and apply", "Only read docs", "Avoid GitHub"], 1),
        q("Senior differs from mid in…", ["Only syntax knowledge", "Architecture and leadership", "CSS only", "Less responsibility"], 1),
      ]),
    }
  ),
};
