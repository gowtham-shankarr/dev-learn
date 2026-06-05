import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { EXTRAS_DEEP } from "./extras-deep/index.mjs";
import { EXTRAS_GENERATED } from "./deep-content/generated/extras.mjs";

const pg = (html, css = "", js = "") => ({
  playground: "html",
  starterCode: { html, css, js },
});

/** Pro-level skills beyond syntax — production, career, interviews */
export const _extrasLessons = [
  L("rest-apis-json", "REST APIs & JSON", "extras", "base", 1, 28, {
    summary: "How professional apps talk to servers — REST conventions, JSON payloads, and fetch patterns you'll use daily.",
    objectives: ["Explain REST resource URLs", "Read and write JSON", "Fetch data with modern async/await", "Handle loading and error states"],
    whatIs: `**REST** (Representational State Transfer) is the standard style for web APIs.

\`\`\`
GET    /api/users      → list users
GET    /api/users/42   → one user
POST   /api/users      → create
PUT    /api/users/42   → replace
PATCH  /api/users/42   → partial update
DELETE /api/users/42   → remove
\`\`\`

**JSON** is the data format:
\`\`\`json
{ "id": 1, "name": "Alice", "role": "admin" }
\`\`\``,
    whyUse: "Every React/Angular app loads data from APIs. JSON is the lingua franca between frontend and backend.",
    whenToUse: "User lists, product catalogs, dashboards, form submissions to server.",
    steps: [
      { title: "Identify resource", body: "Nouns in URL: /users not /getUsers" },
      { title: "Choose HTTP method", body: "GET read, POST create, etc." },
      { title: "fetch + json()", body: "const data = await res.json()" },
      { title: "Check res.ok", body: "Throw if status 4xx/5xx" },
      { title: "Type with TS", body: "interface User { id: number; name: string }" },
    ],
    example: `\`\`\`javascript
const res = await fetch("/api/users");
if (!res.ok) throw new Error("Failed");
const users = await res.json();
\`\`\``,
    realWorld: "Stripe API, GitHub API, every SaaS dashboard — REST + JSON.",
    commonMistakes: "1. **No error handling** 2. **Assuming fetch always succeeds** 3. **PUT for partial updates** — use PATCH",
    tryIt: "Run the demo — fetch mock users and render a list.",
    quiz: [q("GET is for…", ["Creating", "Reading data", "Deleting only", "CSS"], 1), q("JSON keys use…", ["Single quotes", "Double quotes", "No quotes", "SQL"], 1), q("await res.json() parses…", ["HTML", "JSON body", "CSS", "Images"], 1)],
    ...pg("<h1>Users</h1><ul id='list'></ul>", "", "const users = [{id:1,name:'Alice'},{id:2,name:'Bob'}];\ndocument.getElementById('list').innerHTML = users.map(u => `<li>${u.name}</li>`).join('');"),
  }),

  L("http-methods", "HTTP Methods & Status Codes", "extras", "base", 2, 26, {
    summary: "Speak HTTP fluently — methods, status codes, headers — so API bugs stop feeling mysterious.",
    objectives: ["Map methods to CRUD operations", "Interpret common status codes", "Read Network tab in DevTools", "Know idempotent vs safe requests"],
    whatIs: `| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Success |
| 201 | Created | POST succeeded |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Not logged in |
| 403 | Forbidden | No permission |
| 404 | Not Found | Wrong URL |
| 500 | Server Error | Backend bug |`,
    whyUse: "Pro developers diagnose failed requests in seconds by reading status + response body.",
    whenToUse: "Every API integration, debugging CORS, auth flows, form submissions.",
    steps: [
      { title: "Open Network tab", body: "DevTools → Network → click request" },
      { title: "Check status", body: "Red = 4xx/5xx" },
      { title: "Read response", body: "Preview tab shows JSON error message" },
      { title: "Check request headers", body: "Authorization, Content-Type" },
      { title: "Retry vs fix", body: "500 = server; 400 = your payload" },
    ],
    example: `\`\`\`javascript
if (res.status === 401) redirectToLogin();
if (res.status === 404) showNotFound();
\`\`\``,
    realWorld: "Slack shows 'something went wrong' mapping to 500. Login forms handle 401.",
    commonMistakes: "1. **Ignoring status codes** 2. **Treating 404 as network offline** 3. **Missing Content-Type: application/json**",
    tryIt: "Simulate different status responses in comments — map each to user message.",
    quiz: [q("404 means…", ["Server crash", "Resource not found", "Success", "Logged in"], 1), q("POST is usually…", ["Idempotent", "Create new resource", "Cache only", "CSS"], 1), q("401 means…", ["Forbidden forever", "Authentication required", "OK", "Created"], 1)],
  }),

  L("environment-variables", "Environment Variables", "extras", "intermediate", 3, 24, {
    summary: "Keep secrets out of git — .env files, NEXT_PUBLIC_ prefix, and Vercel env config.",
    objectives: ["Store API keys in .env", "Never commit secrets", "Use env vars in Next.js/Vite", "Separate dev/staging/prod"],
    whatIs: `\`\`\`bash
# .env.local (never commit)
DATABASE_URL=postgres://...
API_SECRET=sk_live_xxx

# Next.js client-exposed (prefix required)
NEXT_PUBLIC_API_URL=https://api.example.com
\`\`\`

\`\`\`javascript
const url = process.env.NEXT_PUBLIC_API_URL;
\`\`\``,
    whyUse: "Leaked API keys on GitHub get scraped in minutes. Env vars are industry standard.",
    whenToUse: "API keys, database URLs, OAuth secrets, feature flags per environment.",
    steps: [
      { title: "Create .env.local", body: "Add to .gitignore" },
      { title: "NEXT_PUBLIC_", body: "Only prefix exposes to browser" },
      { title: "Never hardcode secrets", body: "No sk_live in source" },
      { title: "Vercel dashboard", body: "Set env per project/environment" },
      { title: "Rotate leaked keys", body: "Immediately if committed" },
    ],
    example: `\`\`\`typescript
// Server only — safe
const secret = process.env.API_SECRET;

// Client — must be NEXT_PUBLIC_
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
\`\`\``,
    realWorld: "Every Next.js/Vite production deploy uses env vars. GitHub secret scanning alerts on leaks.",
    commonMistakes: "1. **Committing .env** 2. **Secret in NEXT_PUBLIC_** 3. **Same prod keys in dev**",
    tryIt: "List 3 values that belong in env vs 3 that can be in code.",
    quiz: [q("NEXT_PUBLIC_ vars are…", ["Server only", "Exposed to browser", "Git ignored automatically", "SQL"], 1), q(".env.local should be…", ["Committed", "In .gitignore", "Public", "In CSS"], 1), q("API secret belongs…", ["In GitHub repo", "Environment variable", "HTML comment", "console.log"], 1)],
  }),

  L("cors", "CORS Explained", "extras", "intermediate", 4, 26, {
    summary: "Why fetch from localhost:3000 to api.example.com fails — and how pros fix it correctly.",
    objectives: ["Explain same-origin policy", "Read CORS error messages", "Know frontend vs backend fixes", "Avoid hacky proxy mistakes"],
    whatIs: `**CORS** = Cross-Origin Resource Sharing.

Browser blocks JS from reading responses from **different origin** (protocol + domain + port) unless server sends:

\`\`\`
Access-Control-Allow-Origin: https://yourapp.com
\`\`\`

**Fix on server** (correct): enable CORS for your frontend origin.
**Fix in dev**: Next.js API routes or Vite proxy as same-origin.`,
    whyUse: "CORS errors block every junior's first API project. Pros know it's server config, not fetch bug.",
    whenToUse: "SPA calling third-party API, local dev hitting staging API.",
    steps: [
      { title: "Read console error", body: "No Access-Control-Allow-Origin" },
      { title: "Identify origins", body: "localhost:5173 vs api.com" },
      { title: "Server adds headers", body: "Backend team or API gateway" },
      { title: "Dev proxy", body: "vite.config proxy /api → backend" },
      { title: "Never disable browser security", body: "CORS extension is dev-only hack" },
    ],
    example: `\`\`\`javascript
// This fails if api.other.com doesn't allow your origin
fetch("https://api.other.com/data");
\`\`\``,
    realWorld: "Every public API documents CORS policy. Next.js Route Handlers avoid CORS for your own API.",
    commonMistakes: "1. **Trying to fix CORS in fetch options** — can't 2. **Exposing API keys to bypass** 3. **Access-Control-Allow-Origin: * with credentials**",
    tryIt: "Write down what 'origin' means for http://localhost:3000.",
    quiz: [q("CORS is enforced by…", ["Database", "Browser", "CSS", "Git"], 1), q("Correct fix is usually…", ["Change fetch URL to file://", "Server CORS headers", "Delete JSON", "More CSS"], 1), q("Same origin means same…", ["Git branch", "Protocol+domain+port", "Font", "User"], 1)],
  }),

  L("authentication", "Authentication (JWT, Sessions, OAuth)", "extras", "advanced", 5, 32, {
    summary: "How pro apps handle login — sessions, JWTs, OAuth with Google/GitHub, and secure cookie patterns.",
    objectives: ["Compare session vs JWT auth", "Understand access vs refresh tokens", "Know OAuth social login flow", "Store tokens securely"],
    whatIs: `| Pattern | How | Pro use |
|---------|-----|---------|
| **Session cookie** | Server stores session, httpOnly cookie | Traditional web apps |
| **JWT** | Signed token in header/cookie | SPAs, microservices |
| **OAuth** | Google/GitHub login | User doesn't create password |

\`\`\`
Login → server validates → returns token/session →
client sends Authorization: Bearer <token> on each request
\`\`\``,
    whyUse: "Auth is required for dashboards, SaaS, e-commerce accounts. Security mistakes are catastrophic.",
    whenToUse: "Any app with user accounts. Use established libraries: NextAuth, Auth0, Clerk, Supabase Auth.",
    steps: [
      { title: "Never roll your own crypto", body: "Use battle-tested libraries" },
      { title: "httpOnly cookies", body: "JS can't read — XSS protection" },
      { title: "HTTPS only", body: "Tokens in production" },
      { title: "Refresh token rotation", body: "Short-lived access tokens" },
      { title: "OAuth flow", body: "Redirect → provider → callback with code" },
    ],
    example: `\`\`\`javascript
fetch("/api/me", {
  headers: { Authorization: \`Bearer \${token}\` },
  credentials: "include", // for cookies
});
\`\`\``,
    realWorld: "GitHub login on Vercel, JWT in mobile APIs, session cookies in banks.",
    commonMistakes: "1. **localStorage for JWT** — XSS vulnerable 2. **Passwords in plain text** 3. **No HTTPS**",
    tryIt: "Diagram login flow: user → form → server → cookie → protected route.",
    quiz: [q("httpOnly cookie means…", ["JS can read it", "JS cannot read it", "No HTTP", "Public"], 1), q("OAuth lets users…", ["Skip HTML", "Login via Google/GitHub", "Avoid CSS", "Delete database"], 1), q("JWT is…", ["Database", "Signed token with claims", "CSS file", "Image"], 1)],
  }),

  L("web-accessibility", "Web Accessibility (WCAG)", "extras", "intermediate", 6, 28, {
    summary: "Ship accessible products — WCAG levels, keyboard nav, screen readers, and legal compliance.",
    objectives: ["Apply WCAG 2.2 principles", "Test with keyboard only", "Use axe/Lighthouse a11y audits", "Build inclusive forms and modals"],
    whatIs: `**POUR principles:**
- **Perceivable** — alt text, contrast
- **Operable** — keyboard, focus visible
- **Understandable** — clear labels, errors
- **Robust** — semantic HTML, ARIA when needed

**WCAG levels:** A (minimum), AA (legal standard), AAA (enhanced)`,
    whyUse: "15%+ users have disabilities. EU ADA lawsuits hit companies with inaccessible sites. Better UX for everyone.",
    whenToUse: "Every production app. Audit before launch.",
    steps: [
      { title: "Semantic HTML first", body: "button not div" },
      { title: "Tab through app", body: "Logical focus order" },
      { title: "Lighthouse a11y", body: "Score 90+ target" },
      { title: "Screen reader test", body: "VoiceOver/NVDA spot check" },
      { title: "Document in PR", body: "a11y checklist on features" },
    ],
    example: `\`\`\`html
<button aria-label="Close dialog">×</button>
<input aria-describedby="email-hint" />
\`\`\``,
    realWorld: "Government, healthcare, enterprise RFPs require WCAG AA compliance.",
    commonMistakes: "1. **div onClick buttons** 2. **outline: none** 3. **Color-only errors**",
    tryIt: "Tab through the demo — ensure every interactive element is reachable.",
    quiz: [q("WCAG AA is…", ["Optional hobby", "Common legal/compliance target", "CSS only", "Deprecated"], 1), q("First a11y step…", ["ARIA everywhere", "Semantic HTML", "Remove CSS", "Images only"], 1), q("Focus visible helps…", ["SEO only", "Keyboard users", "Database", "npm"], 1)],
    ...pg('<button>First</button><button>Second</button><a href="#">Link</a>', ":focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\nbutton, a { margin: 0.5rem; padding: 0.5rem 1rem; }"),
  }),

  L("performance-cwv", "Performance & Core Web Vitals", "extras", "advanced", 7, 30, {
    summary: "Measure and optimize LCP, INP, CLS — what Google ranks and users feel as 'fast'.",
    objectives: ["Explain LCP, INP, CLS", "Use Lighthouse and Web Vitals", "Apply code-splitting and lazy load", "Optimize fonts and images"],
    whatIs: `| Metric | Measures | Target |
|--------|----------|--------|
| **LCP** | Largest paint | < 2.5s |
| **INP** | Interaction delay | < 200ms |
| **CLS** | Layout shift | < 0.1 |

Tools: Lighthouse, PageSpeed Insights, Chrome UX Report`,
    whyUse: "Slow sites lose users and SEO rank. Performance is a pro deliverable, not optional polish.",
    whenToUse: "Before every production launch. Monitor in CI with budgets.",
    steps: [
      { title: "Run Lighthouse", body: "Performance + diagnose" },
      { title: "Fix LCP", body: "Hero image priority, font-display swap" },
      { title: "Fix CLS", body: "width/height on images" },
      { title: "Fix INP", body: "Less main-thread work, debounce" },
      { title: "Bundle analyze", body: "next build --analyze or vite visualizer" },
    ],
    example: `\`\`\`html
<img src="hero.webp" fetchpriority="high" width="1200" height="600" loading="eager">
<img src="thumb.jpg" loading="lazy" width="400" height="300">
\`\`\``,
    realWorld: "Amazon measures milliseconds of revenue loss per 100ms delay.",
    commonMistakes: "1. **Huge JS bundles** 2. **Lazy-loading LCP image** 3. **No font-display**",
    tryIt: "List 3 optimizations you'd apply before shipping a marketing page.",
    quiz: [q("LCP measures…", ["Largest contentful paint", "CSS size", "Git speed", "SQL"], 0), q("CLS is caused by…", ["Layout shift", "Good fonts", "Semantic HTML", "JWT"], 0), q("Lazy load best for…", ["Hero image", "Below-fold images", "Critical CSS", "h1"], 1)],
  }),

  L("security-frontend", "Frontend Security (XSS, CSRF, CSP)", "extras", "advanced", 8, 28, {
    summary: "Defend users — XSS prevention, CSRF tokens, Content Security Policy, and safe DOM APIs.",
    objectives: ["Explain XSS attack vectors", "Use textContent over innerHTML for user data", "Understand CSRF basics", "Configure CSP headers"],
    whatIs: `**XSS** — attacker injects script via user input displayed on page.
**Fix:** escape output, sanitize HTML, avoid dangerouslySetInnerHTML

**CSRF** — forged request from logged-in user's browser.
**Fix:** SameSite cookies, CSRF tokens

**CSP** — header whitelisting script sources`,
    whyUse: "Security bugs end careers and companies. Frontend is the first line against XSS.",
    whenToUse: "Any user-generated content, auth cookies, third-party scripts.",
    steps: [
      { title: "Never trust user input", body: "Validate + escape" },
      { title: "dangerouslySetInnerHTML", body: "Only with DOMPurify" },
      { title: "httpOnly cookies", body: "Reduce XSS token theft" },
      { title: "CSP header", body: "script-src 'self'" },
      { title: "Dependency audit", body: "npm audit, Dependabot" },
    ],
    example: `\`\`\`javascript
// BAD: element.innerHTML = userComment;
element.textContent = userComment; // safe for text
\`\`\``,
    realWorld: "OWASP Top 10 lists injection/XSS every year. React escapes JSX by default.",
    commonMistakes: "1. **innerHTML with user data** 2. **Tokens in localStorage** 3. **Ignoring npm audit**",
    tryIt: "Compare textContent vs innerHTML with a script string in demo.",
    quiz: [q("XSS injects…", ["CSS", "Malicious scripts", "Fonts", "Git"], 1), q("React JSX escapes…", ["Nothing", "Values by default", "Only CSS", "SQL"], 1), q("httpOnly cookies help against…", ["Slow LCP", "Token theft via XSS", "CORS", "Grid"], 1)],
    ...pg("<p id='out'></p><input id='in' placeholder='Try: <script>alert(1)</script>'><button id='btn'>Safe render</button>", "", "document.getElementById('btn').onclick = () => {\n  const v = document.getElementById('in').value;\n  document.getElementById('out').textContent = v; // safe\n};"),
  }),

  L("debugging-production", "Debugging Like a Pro", "extras", "intermediate", 9, 26, {
    summary: "Systematic debugging — reproduce, isolate, bisect, read stack traces, use breakpoints, ship fixes.",
    objectives: ["Follow reproduce-isolate-fix workflow", "Use breakpoints not console.log only", "Read minified stack traces with source maps", "Debug React with DevTools Components tab"],
    whatIs: `**Pro debugging loop:**
1. **Reproduce** — exact steps, every time
2. **Isolate** — narrow to one file/function
3. **Hypothesize** — what could cause this?
4. **Verify** — breakpoint, log, test
5. **Fix + regression test**

Tools: Chrome DevTools, React DevTools, VS Code debugger, Sentry`,
    whyUse: "Senior devs aren't smarter — they're systematic. Debugging is the core job skill.",
    whenToUse: "Every bug. Especially 'works on my machine' production issues.",
    steps: [
      { title: "Read the error", body: "Full message + stack trace" },
      { title: "Breakpoint", body: "Pause where state goes wrong" },
      { title: "Watch panel", body: "Track variable changes" },
      { title: "Network tab", body: "API returned unexpected?" },
      { title: "Git bisect", body: "Find commit that introduced bug" },
    ],
    example: `\`\`\`javascript
debugger; // pauses if DevTools open
console.trace(); // print call stack
\`\`\``,
    realWorld: "Sentry captures production errors with stack + breadcrumbs. PagerDuty alerts on spikes.",
    commonMistakes: "1. **Random changes until fixed** 2. **console.log only in loops** 3. **Not reading error message**",
    tryIt: "Set a breakpoint mentally: where would you pause in a counter that skips numbers?",
    quiz: [q("First debugging step…", ["Rewrite app", "Reproduce reliably", "Deploy", "Delete code"], 1), q("Source maps help…", ["CSS colors", "Map minified JS to original", "SQL", "Images"], 1), q("git bisect finds…", ["Fonts", "Commit that introduced bug", "Users", "Colors"], 1)],
  }),

  L("git-workflow-pro", "Git Workflow for Teams", "extras", "advanced", 10, 28, {
    summary: "Branching, PRs, conventional commits, rebasing vs merging — how professional teams ship code.",
    objectives: ["Use feature branches", "Write meaningful commits", "Create and review pull requests", "Resolve merge conflicts"],
    whatIs: `\`\`\`bash
git checkout -b feat/user-dashboard
git add -p                    # stage hunks thoughtfully
git commit -m "feat: add user stats card"
git push -u origin feat/user-dashboard
# Open PR on GitHub → review → squash merge
\`\`\`

**Trunk-based** (small PRs often) vs **GitFlow** (release branches) — startups favor trunk.`,
    whyUse: "Solo tutorials skip Git teamwork. Jobs expect PR fluency day one.",
    whenToUse: "Every team project. Open source contributions.",
    steps: [
      { title: "Branch per feature", body: "Never commit directly to main" },
      { title: "Small PRs", body: "< 400 lines reviewable" },
      { title: "Conventional commits", body: "feat:, fix:, chore:" },
      { title: "Review others' PRs", body: "Learn + catch bugs" },
      { title: "Resolve conflicts", body: "git pull --rebase origin main" },
    ],
    example: `\`\`\`bash
git log --oneline -5
git diff main...HEAD
\`\`\``,
    realWorld: "GitHub Flow at most startups. GitLab, Bitbucket same PR model.",
    commonMistakes: "1. **Giant PRs** 2. **vague commits ('fix stuff')** 3. **Force push shared branches**",
    tryIt: "Write a conventional commit message for adding dark mode toggle.",
    quiz: [q("Feature branches protect…", ["CSS", "main from unfinished work", "npm", "Images"], 1), q("PR purpose…", ["Delete repo", "Code review before merge", "CSS only", "Skip tests"], 1), q("feat: prefix means…", ["Bug fix", "New feature", "Documentation", "Revert"], 1)],
  }),

  L("ci-cd-github-actions", "CI/CD & GitHub Actions", "extras", "advanced", 11, 30, {
    summary: "Automate quality gates — lint, test, build on every PR; deploy to Vercel on merge.",
    objectives: ["Understand CI vs CD", "Read a GitHub Actions workflow", "Add lint and test to pipeline", "Connect Vercel preview deploys"],
    whatIs: `\`\`\`yaml
# .github/workflows/ci.yml
name: CI
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run build
\`\`\`

**CI** = verify on each push. **CD** = deploy automatically.`,
    whyUse: "Pro teams never merge broken builds. CI catches issues before production.",
    whenToUse: "Every repo with more than one contributor. Required at most companies.",
    steps: [
      { title: "Add ci.yml", body: "lint + build minimum" },
      { title: "Fail PR on red CI", body: "Branch protection rules" },
      { title: "Preview deploys", body: "Vercel PR comments with URL" },
      { title: "Secrets in GH", body: "Settings → Secrets" },
      { title: "Cache node_modules", body: "actions/cache for speed" },
    ],
    example: `\`\`\`yaml
- run: npm test
- run: npm run build
\`\`\``,
    realWorld: "This DevLearn could run next build on every PR. Most OSS uses GitHub Actions.",
    commonMistakes: "1. **No CI** 2. **Flaky tests ignored** 3. **Secrets in workflow YAML**",
    tryIt: "List 4 commands you'd run in CI for a Next.js app.",
    quiz: [q("CI runs…", ["Only on laptop", "Automated checks on push/PR", "CSS only", "Once a year"], 1), q("Branch protection…", ["Deletes git", "Blocks merge if CI fails", "Adds CSS", "Removes tests"], 1), q("Vercel preview deploys…", ["On every PR", "Never", "Only manually", "SQL only"], 0)],
  }),

  L("code-review", "Code Review Best Practices", "extras", "advanced", 12, 26, {
    summary: "Give and receive PR feedback — what seniors look for, review comments that help, ego-free iteration.",
    objectives: ["Review for correctness, readability, security", "Write actionable comments", "Respond to feedback professionally", "Use review checklists"],
    whatIs: `**Reviewers check:**
- Does it work? Edge cases?
- Tests added?
- Naming clear?
- Security (XSS, secrets)?
- Performance (unnecessary re-renders)?
- a11y?

**Comment style:** "Consider extracting this hook" not "this is wrong"`,
    whyUse: "Code review is how teams maintain quality and spread knowledge. Interviewers ask about your review experience.",
    whenToUse: "Every PR. Even solo — self-review checklist before opening.",
    steps: [
      { title: "Read PR description", body: "What and why" },
      { title: "Pull branch locally", body: "npm run dev, click through" },
      { title: "Line comments", body: "Specific, suggest fix" },
      { title: "Approve or request changes", body: "Don't nitpick bikeshedding" },
      { title: "Learn from reviews", body: "Received feedback = growth" },
    ],
    example: `Good: "Could we memoize this filter? List has 2k items — re-filters every parent render."

Bad: "bad code"`,
    realWorld: "Google, Meta enforce mandatory review. Open source requires maintainer approval.",
    commonMistakes: "1. **Style-only nitpicks** 2. **Rubber-stamp approve** 3. **Taking feedback personally**",
    tryIt: "Write one constructive review comment for a 200-line component file.",
    quiz: [q("Good review comment is…", ["Vague insult", "Specific and actionable", "Empty", "Only emoji"], 1), q("Reviewers should check…", ["Only colors", "Correctness and security", "Git age", "Font"], 1), q("PR description should explain…", ["Lunch menu", "What and why", "Nothing", "SQL"], 1)],
  }),

  L("system-design-frontend", "Frontend System Design", "extras", "advanced", 13, 60, {
    summary:
      "Frontend system design is how you architect an entire user-facing feature — not one component. This lesson walks through a full mock interview (design a social feed), explains state layers, data flow, performance, and trade-offs so you can explain your thinking like a senior engineer.",
    objectives: [
      "Lead a system design discussion by clarifying requirements before drawing boxes",
      "Split state into URL, server cache, and UI layers with concrete examples",
      "Draw a component tree and explain data flow from API to pixels",
      "Discuss performance, accessibility, and error handling as first-class requirements",
      "Compare trade-offs (SSR vs CSR, optimistic UI, pagination) with reasoning",
    ],
    whatIs: `### What frontend system design actually means

**Component design** = "How do I build one button?"

**Frontend system design** = "How does the whole feature work — UI structure, data sources, caching, loading states, errors, performance, and accessibility — when millions of users might use it?"

You are not writing code in the interview. You are **thinking out loud** like an architect: clarify → structure → data → edge cases → trade-offs.

---

### What interviewers are testing

| Skill | What they listen for |
|-------|---------------------|
| Requirements | Do you ask questions before assuming? |
| Structure | Can you decompose UI into components? |
| Data | Where does state live? How does it sync? |
| Scale | What breaks with 10k items? Slow network? |
| Quality | a11y, SEO, security mentioned without prompting? |
| Communication | Clear diagrams, trade-offs, not buzzwords |

Typical prompts: **"Design Instagram feed"**, **"Design autocomplete"**, **"Design collaborative document editor"**, **"Design e-commerce product page"**.

---

### The 5 layers you always cover

1. **Requirements** — functional (what user can do) + non-functional (speed, a11y, offline)
2. **Component architecture** — page → containers → presentational pieces
3. **State strategy** — URL vs server cache vs local UI state
4. **API & data flow** — endpoints, pagination, mutations, cache invalidation
5. **Edge cases** — loading, empty, error, offline, race conditions

If you only draw a component tree, you fail. If you only list technologies, you fail. **Connect choices to user problems.**`,
    whyUse: `Senior and staff frontend roles at large companies include **system design rounds** — separate from "build a todo in React" live coding.

**Why companies care:**
- Features touch dozens of components and APIs
- Wrong state architecture = bugs, stale UI, performance cliffs
- Seniors mentor juniors and write RFCs — they must think at system level

**Why this matters outside interviews:**
- Starting a new feature at work — you sketch architecture before Jira tickets
- Tech lead discussions — "Should we use optimistic updates here?"
- Code review — you spot when someone put server data in global Redux unnecessarily

This is the difference between **"I know React"** and **"I can ship a feature reliably at scale."**`,
    whenToUse: `**Use this framework when:**

- Senior/staff **frontend interviews** (45–60 min whiteboard or Excalidraw)
- **RFC / design doc** before a large feature (feed rewrite, search overhaul)
- **Architecture review** with backend — agreeing API shape and caching
- **Refactoring** a page that became unmaintainable (god component, duplicate fetches)

**You don't need a formal system design doc for:**
- Single new button with no new data
- Copy-paste component from design system
- Typo fix or color tweak

**Rule of thumb:** If the feature needs **new API endpoints + multiple UI states + list performance**, use system design thinking.`,
    steps: [
      {
        title: "Step 1 — Clarify requirements (never skip this)",
        body: `Interviewers **intentionally** give vague prompts. Your first 5–10 minutes are questions.

**Example prompt:** "Design a social media feed like Instagram."

**Questions you should ask:**

| Category | Example questions |
|----------|-------------------|
| Scope | Mobile web only or desktop too? Read-only feed or post creation? |
| Users | Logged-in only? Public explore page? |
| Scale | How many posts per user? Global or chronological only? |
| Features | Likes, comments, stories, ads, video autoplay? |
| Constraints | SEO needed? Offline support? Real-time updates? |

**After answers, state your MVP aloud:**

> "I'll design a **logged-in home feed**: infinite scroll of image/text posts, like button, pull-to-refresh on mobile, skeleton loading. I'll defer stories, ads, and DMs."

This shows **product sense** — you scope instead of boiling the ocean.`,
      },
      {
        title: "Step 2 — High-level UI and component tree",
        body: `Draw top-down. **Page** owns data fetching; **children** mostly display.

\`\`\`
FeedPage (route /feed)
├── FeedHeader (title, refresh button)
├── FeedList (layout only)
│   ├── VirtualList (performance — renders visible rows only)
│   │   └── PostCard (memo — avoid re-render all cards)
│   │       ├── PostAuthor
│   │       ├── PostImage (lazy load)
│   │       ├── PostActions (like, comment)
│   │       └── PostCaption
│   ├── FeedSkeleton (loading)
│   ├── FeedEmpty (no posts yet)
│   └── FeedError (retry button)
└── ErrorBoundary (catches render crashes)
\`\`\`

**Container vs presentational:**
- **FeedPage** — knows about \`useInfiniteQuery\`, pagination cursor, error state
- **PostCard** — receives \`post\` prop, calls \`onLike(post.id)\` — no direct fetch

**Say aloud:** "I keep data hooks high in the tree so PostCard stays pure and testable."`,
      },
      {
        title: "Step 3 — State layers (the heart of frontend design)",
        body: `**Do not put everything in one Redux store.** Split by *kind* of state:

| Layer | What lives here | Tool examples | Feed example |
|-------|-----------------|---------------|--------------|
| **URL state** | Shareable, bookmarkable | React Router search params | \`?tag=travel\` filter |
| **Server state** | Data from API, cached | TanStack Query, SWR | posts list, like counts |
| **UI state** | Ephemeral, local | useState, Zustand | modal open, hover, draft comment |

**Server state rules:**
- Source of truth is the **server** — cache is a copy
- Stale data needs **invalidation** or **optimistic updates**
- Use \`useInfiniteQuery\` for cursor-based pagination

**UI state rules:**
- If losing it on refresh is OK → UI state
- If another tab needs it → maybe URL or server

**Bad design:** Storing \`posts[]\` in Zustand and manually syncing after every fetch.

**Good design:** TanStack Query owns \`posts\`; Zustand only holds \`isComposeOpen\`.`,
      },
      {
        title: "Step 4 — API design and data flow",
        body: `Describe endpoints and **walk one user action through the system**.

**Read — initial load:**
\`\`\`
GET /api/feed?cursor=null&limit=20
→ 200 { posts: [...], nextCursor: "abc" }
\`\`\`

**Flow:**
1. FeedPage mounts → \`useInfiniteQuery\` fetches page 1
2. Cache stores posts under key \`['feed']\`
3. VirtualList renders ~15 visible PostCards
4. User scrolls near bottom → fetch next page with \`cursor=abc\`
5. Append to cache — no full page reload

**Write — like button (optimistic UI):**
1. User taps like → **immediately** show filled heart (optimistic)
2. \`POST /api/posts/:id/like\` in background
3. Success → cache confirms; failure → rollback heart + toast error

**Say trade-off:** "Optimistic UI feels instant but needs rollback logic on failure."

**Pagination choice:**
- **Offset** — simple, bad for huge feeds (duplicates/skips when data changes)
- **Cursor** — preferred for Instagram-style feeds`,
      },
      {
        title: "Step 5 — Performance, a11y, and edge cases",
        body: `**Performance (mention proactively):**
- **Virtualize** list — 10,000 posts in memory DOM = crash; render ~20 visible
- **Image lazy loading** — \`loading="lazy"\` or Intersection Observer
- **Memo PostCard** — \`React.memo\` when parent re-renders often
- **Prefetch** next page before user hits bottom

**Accessibility:**
- Feed is a **list** — \`<ul>\` / \`role="feed"\` semantics
- Like button has \`aria-pressed\`
- Keyboard navigation between posts
- Skeleton has \`aria-busy\`

**Edge cases checklist:**

| State | UI | Data behavior |
|-------|-----|---------------|
| Loading | Skeleton | No flash of empty |
| Empty | Illustration + CTA | "Follow people" |
| Error | Message + Retry | Exponential backoff |
| Offline | Banner | Show cached feed + queue likes |
| Stale | Background refetch | SWR pattern on focus |

**Non-functional:** Target LCP < 2.5s — prioritize first screen posts, defer below-fold images.`,
      },
      {
        title: "Step 6 — Trade-offs interviewers want to hear",
        body: `**SSR vs CSR for feed:**
- **SSR/SSG** — better SEO for public explore; faster first paint
- **CSR** — simpler for personalized logged-in feed (cookies)
- **Hybrid** — shell SSR + client fetch feed (common in Next.js)

**Global store vs colocated query:**
- Global store for **client** state shared widely
- Server cache library for **API** data — avoids manual sync bugs

**WebSocket vs polling:**
- Real-time comments → WebSocket or SSE
- Feed ranking updates → polling every N min or pull-to-refresh (cheaper)

**When NOT to optimize:**
- 50 items → virtualize is overkill
- Say: "I'd start simple, measure, add VirtualList when profiling shows jank."

Closing the interview: summarize architecture in 30 seconds — components, state split, API, perf, edge cases.`,
      },
    ],
    example: `### Mock walkthrough — "Design Twitter/X home timeline"

**Requirements (after Q&A):** Logged-in timeline, tweets with text/images, infinite scroll, like/retweet, compose tweet modal.

**Component tree:**
\`\`\`
TimelinePage
├── useInfiniteQuery(['timeline'], fetchPage)
├── ComposeTweetButton → opens modal (UI state: Zustand or useState)
├── TimelineVirtualList
│   └── TweetCard (memo)
│       ├── TweetBody
│       ├── TweetMedia (lazy)
│       └── TweetActions (like, retweet)
├── TimelineSkeleton
└── NewTweetsBanner ("3 new tweets" → refetch)
\`\`\`

**State split:**
\`\`\`javascript
// SERVER STATE — TanStack Query
const { data, fetchNextPage, isLoading, isError, refetch } =
  useInfiniteQuery({
    queryKey: ['timeline'],
    queryFn: ({ pageParam }) => fetchTimeline(pageParam),
    getNextPageParam: (last) => last.nextCursor,
  });

// UI STATE — local
const [composeOpen, setComposeOpen] = useState(false);

// URL STATE — optional filter
// /timeline?list=following | list=for-you
const [searchParams] = useSearchParams();
const listType = searchParams.get('list') ?? 'for-you';
\`\`\`

**Like action — optimistic:**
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

**What to say while drawing:** "Query key includes list type so For You and Following don't share cache."`,
    realWorld: `| Company / context | How this shows up |
|-------------------|-------------------|
| **Meta** | Dedicated frontend system design loop for E5+ |
| **Airbnb** | Search results — autocomplete + filters + map sync |
| **Stripe Dashboard** | Heavy tables, real-time balance updates, error boundaries |
| **Your team** | RFC doc before rebuilding checkout flow |

Staff engineers write **1–2 page design docs** with: problem, goals, non-goals, architecture diagram, API contracts, risks, rollout plan. The interview format is a compressed version of that doc spoken aloud.`,
    commonMistakes: `1. **Jumping straight to code or React** — Interviewers want requirements and diagrams first. Say "Before I structure components, let me clarify scope."

2. **One giant global store** — Putting API responses, modal state, and form drafts all in Redux. Causes stale data and unnecessary re-renders.

3. **Ignoring non-functional requirements** — Never mentioning performance, a11y, or mobile until asked. Seniors bring these up early.

4. **Buzzwords without trade-offs** — "We'll use GraphQL and micro-frontends" without explaining why for *this* problem.

5. **No edge cases** — Happy path only. Always cover loading, error, empty, offline.

6. **Forgetting cache invalidation** — User posts tweet; timeline must update. Say how: invalidate query, optimistic insert, or WebSocket event.

7. **Over-engineering** — Kubernetes for a todo app. Match complexity to stated scale.`,
    tryIt: `### Practice — Design a Todo App (with API sync)

Spend **30–40 minutes** on paper or Excalidraw. Do not code.

**Prompt:** Design a todo app: add, complete, delete, filter (all/active/done), syncs to REST API.

**Deliverables:**
1. **5 clarifying questions** you would ask an interviewer
2. **Component tree** (at least 8 components)
3. **State table** — label each piece as URL / server / UI state
4. **Two API endpoints** (method, path, request/response shape)
5. **Three edge cases** and how UI handles them
6. **One trade-off** you explain aloud (e.g. optimistic complete vs wait for server)

**Self-check rubric:**
- [ ] Someone else could build from your diagram without guessing
- [ ] Server state is not duplicated in a global store
- [ ] Loading and error states have named components
- [ ] You explained *why*, not just *what*`,
    quiz: [
      q("System design interviews should start with…", ["Writing React code", "Clarifying requirements and scope", "Choosing a database brand", "CSS framework selection"], 1),
      q("Posts from GET /api/feed belong in which state layer?", ["URL state", "Server cache (e.g. TanStack Query)", "CSS variables", "sessionStorage only"], 1),
      q("Virtualize a list primarily when…", ["You have 5 items", "Thousands of items would hurt DOM performance", "You use TypeScript", "You need dark mode"], 1),
      q("Optimistic UI means…", ["Never calling the API", "Update UI immediately, rollback if API fails", "Only server renders UI", "Disable error handling"], 1),
      q("isComposeOpen modal flag should live in…", ["Server cache", "UI/local state", "CDN", "SQL database"], 1),
    ],
  }),

  L("interview-prep", "Frontend Interview Prep", "extras", "advanced", 14, 30, {
    summary: "Crack technical interviews — JS/CSS/React questions, live coding, behavioral STAR method.",
    objectives: ["Prepare JS/CSS fundamentals", "Practice React patterns live", "Use STAR for behavioral", "Do mock interviews"],
    whatIs: `**Technical rounds:**
- JavaScript: closures, event loop, promises, \`this\`
- CSS: Flexbox, specificity, responsive
- React: hooks, keys, performance, state design
- Live coding: map/filter, build UI component
- Take-home: 4-8hr project — ship clean README

**Behavioral (STAR):** Situation, Task, Action, Result`,
    whyUse: "Strong portfolio isn't enough — interviews test communication and fundamentals under pressure.",
    whenToUse: "3 months before job search. 1hr daily practice.",
    steps: [
      { title: "Review DevLearn tracks", body: "JS + TS + React deep" },
      { title: "LeetCode easy JS", body: "Arrays, strings, hash map" },
      { title: "Build component live", body: "Timer, tabs, autocomplete" },
      { title: "STAR stories", body: "3 projects, 2 conflicts, 1 failure" },
      { title: "Mock with peer", body: "Pramp, interviewing.io" },
    ],
    example: `"Tell me about a bug you fixed" → STAR story with production impact metrics`,
    realWorld: "Most mid-level loops: 1 recruiter, 1 HR, 2 technical, 1 system design, 1 hiring manager.",
    commonMistakes: "1. **Only CRUD portfolio** 2. **No verbal explanation while coding** 3. **Skipping behavioral prep**",
    tryIt: "Write STAR outline for 'hardest bug you fixed'.",
    quiz: [q("STAR stands for…", ["Style Tag Attribute Rule", "Situation Task Action Result", "SQL", "CSS"], 1), q("Event loop tests…", ["CSS", "Async JS understanding", "HTML", "Git"], 1), q("Live coding needs…", ["Silence", "Think-aloud communication", "Copy paste only", "Skip tests"], 1)],
  }),

  L("portfolio-pro", "Portfolio That Gets Hired", "extras", "advanced", 15, 32, {
    summary: "Build a hiring-grade portfolio — project selection, case studies, metrics, deploy, and README quality.",
    objectives: ["Choose 3 strong projects not 10 weak ones", "Write case studies with problem/solution/impact", "Deploy on custom domain", "Optimize for recruiter scan (30 seconds)"],
    whatIs: `**Recruiter scans in 30 seconds:**
- Name + role (Frontend Developer)
- 3 projects with live links
- GitHub with clean README
- Tech stack visible
- Contact / Calendly

**Case study structure:**
Problem → Your approach → Tech → Screenshots → Metrics (Lighthouse 95, 40% faster)`,
    whyUse: "Portfolio is your proof at pro level. Generic todo #47 doesn't differentiate.",
    whenToUse: "Before applying to jobs. Update quarterly.",
    steps: [
      { title: "Pick 3 projects", body: "Different skills: API, auth, design" },
      { title: "Live deploy", body: "Vercel + custom domain" },
      { title: "README per repo", body: "Setup, stack, screenshots" },
      { title: "Case study page", body: "Not just screenshots" },
      { title: "Remove lorem ipsum", body: "Real copy, polished UI" },
    ],
    example: `\`\`\`markdown
## Weather Dashboard
- **Stack:** Next.js, TypeScript, OpenWeather API, TanStack Query
- **Highlight:** Sub-200ms INP, offline cache, WCAG AA
- [Live](https://...) | [GitHub](https://...)
\`\`\``,
    realWorld: "Hired candidates often have 1 standout project recruiters remember.",
    commonMistakes: "1. **10 half-finished repos** 2. **Broken deploy links** 3. **No mobile layout**",
    tryIt: "Draft one project case study headline with metric.",
    quiz: [q("Ideal project count on portfolio…", ["20 unfinished", "3 polished", "0", "1 line of text"], 1), q("Case studies need…", ["Only emoji", "Problem, solution, impact", "Lorem ipsum", "No links"], 1), q("Recruiter first scan…", ["30 seconds", "3 hours", "Never", "Only CSS"], 0)],
  }),

  L("agile-delivery", "Agile & Shipping Software", "extras", "intermediate", 16, 24, {
    summary: "How pro teams deliver — sprints, standups, tickets, estimations, and definition of done.",
    objectives: ["Understand sprint workflow", "Write good Jira/Linear tickets", "Estimate realistically", "Know definition of done"],
    whatIs: `**Scrum basics:**
- **Sprint** — 1-2 week iteration
- **Standup** — 15min: yesterday, today, blockers
- **Retro** — what improved next sprint
- **DoD** — tests pass, reviewed, deployed to staging

**Ticket:** User story + acceptance criteria + design link`,
    whyUse: "You'll join agile teams day one. Speaking the language reduces onboarding friction.",
    whenToUse: "Every product company. Freelance clients also benefit from clear tickets.",
    steps: [
      { title: "Read ticket fully", body: "AC before coding" },
      { title: "Break down work", body: "Subtasks if > 2 days" },
      { title: "Update ticket status", body: "In Progress → Review → Done" },
      { title: "Flag blockers early", body: "Don't spin 3 days silent" },
      { title: "Demo at sprint end", body: "Show working software" },
    ],
    example: `\`\`\`
As a user I can reset password so I regain access.
AC: email sent, link expires 1hr, error states shown
\`\`\``,
    realWorld: "Linear, Jira, Asana at virtually every tech company.",
    commonMistakes: "1. **Coding without reading AC** 2. **Giant tickets** 3. **Missing standup blockers**",
    tryIt: "Write acceptance criteria for 'user can toggle dark mode'.",
    quiz: [q("Definition of Done includes…", ["Only started code", "Tested, reviewed, merged", "CSS color only", "Nothing"], 1), q("Standup is for…", ["Hour-long debate", "Quick sync blockers", "Salary talk", "Lunch"], 1), q("Acceptance criteria define…", ["Font", "When feature is complete", "Git version", "npm"], 1)],
  }),

  L("monitoring-observability", "Monitoring & Error Tracking", "extras", "advanced", 17, 26, {
    summary: "Know when production breaks — Sentry, logging, alerts, and on-call basics for frontend.",
    objectives: ["Set up Sentry for React", "Read error breadcrumbs", "Distinguish error vs analytics", "Respond to production incidents"],
    whatIs: `\`\`\`javascript
Sentry.init({ dsn: process.env.NEXT_PUBLIC_SENTRY_DSN });
// Captures unhandled errors + React error boundaries
\`\`\`

**Observability triad:** logs, metrics, traces
Frontend: error rate, Core Web Vitals RUM, API failure %`,
    whyUse: "Users hit bugs you never saw locally. Pro teams know within minutes, not from Twitter complaints.",
    whenToUse: "Every production app. Sentry free tier sufficient for portfolios.",
    steps: [
      { title: "Install Sentry", body: "@sentry/nextjs" },
      { title: "Error boundaries", body: "Report component crashes" },
      { title: "Source maps upload", body: "Readable stack traces" },
      { title: "Alert rules", body: "Spike in errors → Slack" },
      { title: "Reproduce from event", body: "User agent, URL, breadcrumbs" },
    ],
    example: `\`\`\`jsx
<ErrorBoundary fallback={<ErrorPage />} onError={Sentry.captureException}>
  <App />
</ErrorBoundary>
\`\`\``,
    realWorld: "Datadog, Sentry, LogRocket at scale. Vercel Analytics for Web Vitals.",
    commonMistakes: "1. **No production monitoring** 2. **console.log only** 3. **Swallowing errors in catch {}**",
    tryIt: "List what info you'd want when a user reports 'checkout button broken'.",
    quiz: [q("Sentry captures…", ["CSS", "Runtime errors", "Git commits", "Fonts"], 1), q("Source maps in prod…", ["Useless", "Decode minified stacks", "Delete app", "SQL"], 1), q("Breadcrumbs show…", ["Only colors", "Events before error", "Salary", "npm version"], 1)],
  }),

  L("pro-career-path", "Pro Career Roadmap", "extras", "advanced", 18, 28, {
    summary: "Your path from completing DevLearn to junior → mid → senior — skills, timeline, and habits.",
    objectives: ["Map junior/mid/senior expectations", "Plan 6-12 month learning schedule", "Build habits for continuous growth", "Choose specialization (React, full-stack, etc.)"],
    whatIs: `| Level | Expectations |
|-------|--------------|
| **Junior** | Ship features with guidance, know Git/PR basics, debug with help |
| **Mid** | Own features end-to-end, review code, mentor juniors, system think |
| **Senior** | Architecture, cross-team, reliability, hiring, business trade-offs |

**After DevLearn:**
1. Build 3 portfolio projects (Pro Projects track)
2. Contribute OSS or freelance small site
3. Apply + interview loop
4. First job → learn codebase 6 months
5. Specialize (performance, a11y, full-stack)`,
    whyUse: "Completing lessons ≠ job. This lesson connects curriculum to career outcomes.",
    whenToUse: "After finishing React or Angular track. Revisit every 6 months.",
    steps: [
      { title: "Finish core path", body: "HTML → JS → TS → React/Angular" },
      { title: "Complete Pro Projects", body: "3 deployed case studies" },
      { title: "Pro Skills track", body: "CI, auth, performance" },
      { title: "Network", body: "Meetups, Twitter/X, LinkedIn" },
      { title: "Apply consistently", body: "10 quality apps/week" },
    ],
    example: `\`\`\`
Month 1-2: Portfolio site + weather app
Month 3: Dashboard with auth
Month 4: Interview prep + applications
\`\`\``,
    realWorld: "Most juniors land in 3-9 months after consistent project + interview work.",
    commonMistakes: "1. **Tutorial forever** 2. **No deployed projects** 3. **Applying before ready**",
    tryIt: "Write your personal 6-month plan with 3 concrete milestones.",
    quiz: [q("Junior dev expected to…", ["Design entire architecture solo", "Ship features with guidance", "Only watch videos", "Skip Git"], 1), q("After DevLearn you should…", ["Stop learning", "Build projects and apply", "Only read docs", "Avoid GitHub"], 1), q("Senior differs in…", ["Only syntax", "Architecture and leadership", "CSS only", "Less responsibility"], 1)],
  }),
];

export const extrasLessons = applyAllDeepOverrides(_extrasLessons, EXTRAS_GENERATED, EXTRAS_DEEP);
