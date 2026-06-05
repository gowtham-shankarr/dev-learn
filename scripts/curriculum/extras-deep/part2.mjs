import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Pro Developer Skills — full-depth chapters (part 2) */
export const EXTRAS_PART2 = {
  "http-methods": deep(
    38,
    "HTTP methods and status codes are the vocabulary of every API call. This lesson maps verbs to CRUD, decodes status codes in the Network tab, and teaches idempotency so you diagnose failures in seconds.",
    [
      "Map GET/POST/PUT/PATCH/DELETE to CRUD operations",
      "Interpret 2xx, 4xx, and 5xx status codes in DevTools",
      "Distinguish safe vs idempotent requests",
      "Handle status codes in frontend error UX",
    ],
    {
      whatIs: `### HTTP methods = verbs on resources

| Method | CRUD | Safe? | Idempotent? | Body? |
|--------|------|-------|-------------|-------|
| **GET** | Read | Yes | Yes | No |
| **POST** | Create | No | No | Yes |
| **PUT** | Replace | No | Yes | Yes |
| **PATCH** | Partial update | No | No* | Yes |
| **DELETE** | Remove | No | Yes | Rare |

**Safe** = should not change server state (GET only).
**Idempotent** = repeating the request has the same effect (GET, PUT, DELETE).

### Status codes — what the server tells you

| Code | Meaning | Frontend action |
|------|---------|-----------------|
| **200** | OK | Render data |
| **201** | Created | Redirect or show success |
| **204** | No Content | DELETE succeeded, no body |
| **400** | Bad Request | Show validation errors from body |
| **401** | Unauthorized | Redirect to login |
| **403** | Forbidden | Show "no permission" |
| **404** | Not Found | Show not-found page |
| **409** | Conflict | Email already exists, etc. |
| **422** | Unprocessable | Form validation (API style) |
| **429** | Rate limited | Retry with backoff |
| **500** | Server Error | Generic error + retry |
| **502/503** | Gateway/down | Maintenance message |

### Reading the Network tab

\`\`\`
DevTools → Network → click request
  Headers: method, URL, Authorization, Content-Type
  Status: 401 in red
  Response: { "error": "Invalid token" }
  Timing: TTFB vs download
\`\`\`

**fetch does not throw on 4xx/5xx** — you must check \`res.ok\` or \`res.status\`.`,
      whyUse: "Every failed login, 404 page, and 'something went wrong' toast maps to a status code. Pros read Network before guessing.",
      whenToUse: "Every API integration, auth flows, form submit, file upload, pagination.",
      steps: [
        { title: "Open Network tab", body: "Reproduce the bug with DevTools open. Preserve log across redirects." },
        { title: "Check method + URL", body: "POST when you meant PATCH? Wrong ID in path?" },
        { title: "Read status first", body: "401 → auth. 400 → your payload. 500 → server team." },
        { title: "Read response body", body: "APIs return { message, errors[] } — show to user." },
        { title: "Map to UX", body: "401 redirect, 404 empty state, 500 retry button." },
      ],
      example: `\`\`\`javascript
async function apiFetch(url, options) {
  const res = await fetch(url, options);
  if (res.status === 401) {
    window.location.href = "/login";
    return;
  }
  if (res.status === 404) {
    throw new NotFoundError("Resource missing");
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new ApiError(res.status, err.message ?? "Request failed");
  }
  return res.status === 204 ? null : res.json();
}
\`\`\``,
      realWorld: "Stripe returns 402 for card declined. GitHub 403 for private repo. Slack maps 500 to friendly error.",
      commonMistakes: `1. **Ignoring status** — only checking res.json() throws
2. **404 = offline** — network tab shows 404, not failed fetch
3. **POST for idempotent updates** — use PUT/PATCH
4. **Missing Content-Type: application/json** on POST body
5. **Retrying 400** — client error won't fix itself`,
      tryIt: `In notes, map each status to user message: 401, 403, 404, 422, 500. Open any site's Network tab and find one 304 or 200.`,
      quiz: quiz5([
        q("404 means…", ["Server crash", "Resource not found", "Success", "Logged in"], 1),
        q("POST is usually for…", ["Reading cache", "Creating new resource", "CSS only", "Deleting"], 1),
        q("401 means…", ["Authentication required", "Forbidden forever", "OK", "Created"], 0),
      ]),
    }
  ),

  "environment-variables": deep(
    36,
    "Environment variables keep secrets out of git and let one codebase run in dev, staging, and production. This lesson covers .env files, NEXT_PUBLIC_ rules, and Vercel config.",
    [
      "Store secrets in .env.local with .gitignore",
      "Explain NEXT_PUBLIC_ browser exposure rule",
      "Use process.env in Next.js server vs client",
      "Configure per-environment values on Vercel",
    ],
    {
      whatIs: `### What env vars solve

Same code, different config per environment:

\`\`\`bash
# .env.local — NEVER commit (add to .gitignore)
DATABASE_URL=postgres://localhost:5432/dev
API_SECRET=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Client-safe (Next.js requires prefix)
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_APP_ENV=development
\`\`\`

### The golden rule

| Variable | Where it runs | In browser? |
|----------|---------------|-------------|
| \`API_SECRET\` | Server only | **Never** |
| \`NEXT_PUBLIC_API_URL\` | Bundled into JS | **Yes — public** |

\`\`\`typescript
// app/api/route.ts — SERVER (safe for secrets)
const secret = process.env.API_SECRET;

// components/Client.tsx — CLIENT (only NEXT_PUBLIC_*)
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
\`\`\`

### Vite equivalent

\`\`\`bash
VITE_API_URL=https://api.example.com  # exposed to client
\`\`\`

Only \`VITE_\` prefixed vars are injected into client bundle.

### .env file priority (Next.js)

\`.env.local\` > \`.env.development\` > \`.env\` — local overrides win.`,
      whyUse: "Leaked API keys on GitHub get scraped in minutes. Env vars are how every production app configures databases, OAuth, and feature flags.",
      whenToUse: "API keys, DB URLs, OAuth client secrets, webhook secrets, feature flags, analytics IDs.",
      steps: [
        { title: "Create .env.local", body: "Copy from .env.example. Add .env.local to .gitignore." },
        { title: "Prefix rule", body: "NEXT_PUBLIC_ or VITE_ only for values safe in browser." },
        { title: "Never hardcode", body: "No sk_live_ in source. Use env or server route." },
        { title: "Vercel dashboard", body: "Project → Settings → Environment Variables per env." },
        { title: "Rotate on leak", body: "If committed, revoke key immediately and rotate." },
      ],
      example: `\`\`\`typescript
// lib/config.ts — validate at startup
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
if (!apiUrl) throw new Error("Missing NEXT_PUBLIC_API_URL");

// Server action — secret stays server-side
export async function chargeCard(amount: number) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  // ...
}
\`\`\``,
      realWorld: "GitHub secret scanning alerts on leaked keys. Vercel injects env at build and runtime. Docker uses -e flags.",
      commonMistakes: `1. **Committing .env** — use .env.example with placeholders
2. **Secret in NEXT_PUBLIC_** — bundled into client JS
3. **Same prod keys in dev** — use test/sandbox keys locally
4. **Assuming env in client without prefix** — undefined at runtime
5. **Logging process.env in browser** — exposes config`,
      tryIt: `List 3 values for .env (secrets) vs 3 safe in code (constants). Create .env.example with fake placeholders.`,
      quiz: quiz5([
        q("NEXT_PUBLIC_ vars are…", ["Server only", "Exposed to browser bundle", "Auto gitignored", "SQL tables"], 1),
        q(".env.local should be…", ["Committed to main", "In .gitignore", "Public on npm", "In CSS"], 1),
        q("Stripe secret key belongs…", ["In GitHub repo", "Server env variable only", "HTML comment", "localStorage"], 1),
      ]),
    }
  ),

  "web-accessibility": deep(
    42,
    "Accessibility is not optional polish — it is legal requirement, better UX for everyone, and interview signal. This lesson teaches WCAG POUR, keyboard testing, and practical patterns for forms and modals.",
    [
      "Apply WCAG 2.2 POUR principles to real UI",
      "Test keyboard-only navigation with visible focus",
      "Use semantic HTML before reaching for ARIA",
      "Audit with Lighthouse and axe DevTools",
    ],
    {
      whatIs: `### POUR — the four principles

| Principle | Means | Example |
|-----------|-------|---------|
| **Perceivable** | Users can sense content | Alt text, 4.5:1 contrast, captions |
| **Operable** | Users can interact | Keyboard nav, no seizure triggers |
| **Understandable** | Content is clear | Labels, error messages, consistent nav |
| **Robust** | Works with assistive tech | Semantic HTML, valid ARIA |

**WCAG levels:** A (minimum), **AA** (legal standard), AAA (enhanced).

### Semantic HTML first

\`\`\`html
<!-- Bad -->
<div onclick="submit()">Click me</div>

<!-- Good -->
<button type="submit">Save changes</button>
\`\`\`

### Keyboard essentials

- Every interactive element reachable with Tab
- **Focus visible** — never \`outline: none\` without replacement
- Modals trap focus and restore on close
- Skip link: "Skip to main content"

### ARIA when HTML isn't enough

\`\`\`html
<button aria-expanded="false" aria-controls="menu">Menu</button>
<div id="menu" role="menu" hidden>...</div>

<input aria-invalid="true" aria-describedby="email-error" />
<p id="email-error" role="alert">Invalid email format</p>
\`\`\`

**Rule:** No ARIA is better than wrong ARIA. Use native elements first.`,
      whyUse: "15%+ of users have disabilities. EU accessibility laws and US ADA lawsuits target companies. Keyboard nav helps power users too.",
      whenToUse: "Every production app. Audit before launch. PR checklist for new features.",
      steps: [
        { title: "Semantic HTML", body: "button, nav, main, h1-h6 hierarchy — not div soup." },
        { title: "Tab through app", body: "Unplug mouse. Logical focus order?" },
        { title: "Lighthouse a11y", body: "Target 90+. Fix critical issues first." },
        { title: "axe DevTools", body: "Chrome extension — catches contrast, labels." },
        { title: "Screen reader spot check", body: "VoiceOver (Mac) or NVDA (Windows) on one flow." },
      ],
      example: `\`\`\`html
<dialog id="modal" aria-labelledby="modal-title">
  <h2 id="modal-title">Delete account?</h2>
  <p>This cannot be undone.</p>
  <button type="button" data-action="cancel">Cancel</button>
  <button type="button" data-action="confirm">Delete</button>
</dialog>

<style>
  :focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }
</style>
\`\`\``,
      realWorld: "Government RFPs require WCAG AA. Shopify, Stripe invest heavily in a11y. FAANG interviews ask about inclusive design.",
      commonMistakes: `1. **div onClick buttons** — no keyboard, no role
2. **outline: none** without focus replacement
3. **Color-only errors** — red border without text
4. **aria-label on everything** — redundant on visible text
5. **Icon buttons without labels** — aria-label="Close" required`,
      tryIt: `Tab through any page you built. Fix one focus issue. Run Lighthouse accessibility audit and fix top issue.`,
      quiz: quiz5([
        q("WCAG AA is…", ["Optional hobby", "Common legal/compliance target", "CSS only", "Deprecated"], 1),
        q("First a11y step…", ["ARIA on every div", "Semantic HTML", "Remove all CSS", "Images only"], 1),
        q("Focus visible helps…", ["SEO crawlers only", "Keyboard users", "Database queries", "npm install"], 1),
      ]),
    }
  ),

  "performance-cwv": deep(
    45,
    "Core Web Vitals measure what users feel as fast. This lesson explains LCP, INP, and CLS, how to measure them, and the optimizations that move real metrics — not vanity scores.",
    [
      "Define LCP, INP, and CLS with target thresholds",
      "Run Lighthouse and interpret diagnostics",
      "Apply image, font, and bundle optimizations",
      "Set performance budgets in CI",
    ],
    {
      whatIs: `### Core Web Vitals — Google's user-centric metrics

| Metric | Measures | Good | Needs work |
|--------|----------|------|------------|
| **LCP** | Largest Contentful Paint | < 2.5s | > 4s |
| **INP** | Interaction to Next Paint | < 200ms | > 500ms |
| **CLS** | Cumulative Layout Shift | < 0.1 | > 0.25 |

**LCP** — when main content appears (hero image, h1 block).
**INP** — responsiveness to taps/clicks (replaced FID in 2024).
**CLS** — visual stability (no jumping buttons).

### Measurement tools

- **Lighthouse** — lab test, one load
- **PageSpeed Insights** — lab + field (CrUX) data
- **web-vitals npm** — send RUM to analytics
- **Chrome DevTools Performance** — flame charts

### High-impact fixes

\`\`\`html
<!-- LCP: prioritize hero, explicit dimensions -->
<img src="hero.webp" fetchpriority="high" width="1200" height="600"
     alt="Product" loading="eager">

<!-- Below fold: lazy -->
<img src="thumb.jpg" loading="lazy" width="400" height="300" alt="">
\`\`\`

\`\`\`css
/* Fonts — avoid invisible text */
@font-face {
  font-family: 'Inter';
  font-display: swap;
}
\`\`\`

\`\`\`javascript
// Code splitting — load route on demand
const Dashboard = lazy(() => import('./Dashboard'));
\`\`\``,
      whyUse: "Amazon: 100ms delay = 1% revenue loss. Google uses CWV in ranking. Slow INP = users think app is broken.",
      whenToUse: "Before every production launch. Monitor RUM after deploy. Profile when users complain.",
      steps: [
        { title: "Baseline Lighthouse", body: "Record LCP, INP, CLS. Save report." },
        { title: "Fix LCP", body: "Hero priority, CDN, reduce TTFB, optimize image format (WebP/AVIF)." },
        { title: "Fix CLS", body: "width/height on images, reserve ad space, avoid injecting above content." },
        { title: "Fix INP", body: "Split long tasks, debounce handlers, virtualize long lists." },
        { title: "Bundle analyze", body: "next build / @next/bundle-analyzer — find heavy imports." },
      ],
      example: `\`\`\`javascript
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics(metric) {
  fetch('/api/vitals', {
    method: 'POST',
    body: JSON.stringify(metric),
    keepalive: true,
  });
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
\`\`\``,
      realWorld: "Vercel Analytics shows Web Vitals. Shopify themes optimize LCP for merchant SEO. INP matters for SPAs with heavy JS.",
      commonMistakes: `1. **Lazy-loading LCP image** — kills LCP score
2. **Huge JS bundles** — 500KB+ main chunk
3. **No font-display** — FOIT blocks text
4. **Optimizing Lighthouse only** — field data (CrUX) matters more
5. **Premature virtualization** — 50 items don't need it`,
      tryIt: `Run Lighthouse on a page. List top 3 diagnostics. Write one fix each for LCP, CLS, INP.`,
      quiz: quiz5([
        q("LCP measures…", ["Largest contentful paint time", "CSS file size", "Git speed", "SQL latency"], 0),
        q("CLS is caused by…", ["Unexpected layout shift", "Good fonts", "Semantic HTML", "JWT size"], 0),
        q("Lazy load best for…", ["Hero LCP image", "Below-fold images", "Critical CSS", "h1 text"], 1),
      ]),
    }
  ),

  "security-frontend": deep(
    44,
    "Frontend security is the first line against XSS, CSRF, and supply-chain attacks. This lesson covers attack vectors, safe DOM APIs, CSP headers, and what React does vs does not protect.",
    [
      "Explain XSS stored, reflected, and DOM-based variants",
      "Use textContent and sanitization instead of raw innerHTML",
      "Describe CSRF and SameSite cookie defenses",
      "Configure Content-Security-Policy basics",
    ],
    {
      whatIs: `### XSS — Cross-Site Scripting

Attacker injects script that runs in victim's browser.

| Type | How | Example |
|------|-----|---------|
| **Stored** | Saved in DB, shown to others | Comment with <script> |
| **Reflected** | In URL, echoed on page | ?q=<script>alert(1)</script> |
| **DOM-based** | Client JS writes unsanitized input | innerHTML = location.hash |

**Fixes:**
- \`textContent\` for user text (not innerHTML)
- React escapes JSX values by default
- \`dangerouslySetInnerHTML\` only with DOMPurify
- CSP blocks inline scripts

\`\`\`javascript
// BAD
el.innerHTML = userComment;

// GOOD
el.textContent = userComment;
\`\`\`

### CSRF — Cross-Site Request Forgery

Logged-in user's browser sends forged request to your API.

**Fixes:**
- \`SameSite=Strict/Lax\` cookies
- CSRF tokens on state-changing requests
- Require custom headers (not simple CORS request)

### CSP — Content Security Policy

\`\`\`
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'
\`\`\`

Whitelists where scripts/styles can load from. Blocks injected inline script.`,
      whyUse: "OWASP Top 10 lists injection every year. One XSS bug can steal all user sessions. Security mistakes end companies.",
      whenToUse: "User-generated content, auth cookies, admin panels, third-party script embeds.",
      steps: [
        { title: "Never trust input", body: "Validate on server. Escape on output." },
        { title: "Safe DOM APIs", body: "textContent, setAttribute — not innerHTML for user data." },
        { title: "httpOnly cookies", body: "JS cannot read — limits XSS token theft." },
        { title: "CSP header", body: "Start report-only, tighten script-src." },
        { title: "Dependency audit", body: "npm audit, Dependabot, lockfile integrity." },
      ],
      example: `\`\`\`jsx
import DOMPurify from 'dompurify';

// Only when HTML rendering is required
function SafeHtml({ html }) {
  const clean = DOMPurify.sanitize(html, { ALLOWED_TAGS: ['b', 'i', 'p', 'a'] });
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}

// Auth: prefer httpOnly cookie set by server
fetch('/api/me', { credentials: 'include' });
\`\`\``,
      realWorld: "React escapes JSX. WordPress plugins are XSS targets. npm supply-chain attacks (event-stream) hit frontend.",
      commonMistakes: `1. **innerHTML with user data**
2. **JWT in localStorage** — XSS steals it
3. **eval() or new Function()** with user input
4. **Ignoring npm audit** in CI
5. **CSP 'unsafe-inline'** — defeats purpose`,
      tryIt: `In demo: type <script>alert(1)</script> into input. Compare textContent vs innerHTML result.`,
      quiz: quiz5([
        q("XSS injects…", ["CSS files", "Malicious scripts", "Fonts", "Git commits"], 1),
        q("React JSX escapes…", ["Nothing by default", "Interpolated values by default", "Only CSS", "SQL queries"], 1),
        q("httpOnly cookies help against…", ["Slow LCP", "Token theft via XSS", "CORS errors", "Grid layout"], 1),
      ]),
    }
  ),

  "debugging-production": deep(
    40,
    "Pro debugging is systematic — reproduce, isolate, verify, fix. This lesson covers breakpoints, stack traces, source maps, React DevTools, and git bisect for production bugs.",
    [
      "Follow reproduce-isolate-fix workflow",
      "Use breakpoints instead of console.log spam",
      "Read minified stacks with source maps",
      "Debug React state with Components tab",
    ],
    {
      whatIs: `### The pro debugging loop

\`\`\`
1. REPRODUCE — exact steps, every time
2. ISOLATE   — narrow to one file/function/request
3. HYPOTHESIZE — what could cause this?
4. VERIFY    — breakpoint, test, Network tab
5. FIX + regression test
\`\`\`

### Tools by layer

| Layer | Tool |
|-------|------|
| JS runtime | Chrome DevTools breakpoints, Watch, Call Stack |
| React | React DevTools — Components, Profiler |
| Network | DevTools Network — status, payload, timing |
| Production | Sentry — stack, breadcrumbs, user context |
| History | git bisect — find breaking commit |

### Breakpoints beat console.log

\`\`\`javascript
// Conditional breakpoint: only when i === 42
for (let i = 0; i < 100; i++) { /* pause here when i===42 */ }

debugger; // pauses if DevTools open
console.trace(); // print call stack
\`\`\`

### Source maps

Production JS is minified. Source maps map \`a.min.js:1:4829\` back to \`UserForm.tsx:47\`.

Upload source maps to Sentry — readable production errors.`,
      whyUse: "Seniors aren't smarter — they're systematic. Random changes waste hours. Production bugs need structured response.",
      whenToUse: "Every bug. Especially 'works on my machine' and intermittent production issues.",
      steps: [
        { title: "Read full error", body: "Message + stack + Sentry event URL." },
        { title: "Reproduce locally", body: "Same browser, same data, incognito if needed." },
        { title: "Breakpoint at suspect", body: "Pause where state diverges from expected." },
        { title: "Check Network", body: "API returned unexpected shape?" },
        { title: "git bisect", body: "Binary search commits: git bisect start/bad/good." },
      ],
      example: `\`\`\`javascript
// React bug: stale closure in useEffect
useEffect(() => {
  const id = setInterval(() => {
    console.log(count); // always logs initial count?
  }, 1000);
  return () => clearInterval(id);
}, []); // missing count dependency — classic bug

// Fix: add count to deps or use functional update
\`\`\``,
      realWorld: "Sentry breadcrumbs show clicks before crash. PagerDuty pages on error spikes. VS Code debugger attaches to Node.",
      commonMistakes: `1. **Random changes until it works**
2. **console.log in tight loops** — obscures signal
3. **Not reading the error message**
4. **Debugging without repro steps**
5. **No regression test after fix**`,
      tryIt: `Pick a bug (or imagine one). Write repro steps, hypothesize root cause, name which DevTools tab you'd open first.`,
      quiz: quiz5([
        q("First debugging step…", ["Rewrite entire app", "Reproduce reliably", "Deploy again", "Delete code"], 1),
        q("Source maps help…", ["Color pickers", "Map minified JS to original", "SQL queries", "Image compression"], 1),
        q("git bisect finds…", ["Font files", "Commit that introduced bug", "User emails", "CSS variables"], 1),
      ]),
    }
  ),

  "git-workflow-pro": deep(
    42,
    "Professional teams ship through feature branches, pull requests, and code review — not direct commits to main. This lesson covers branching models, conventional commits, and conflict resolution.",
    [
      "Create feature branches and small focused PRs",
      "Write conventional commit messages",
      "Open PRs with description and test plan",
      "Resolve merge conflicts with rebase workflow",
    ],
    {
      whatIs: `### Feature branch workflow

\`\`\`bash
git checkout main
git pull origin main
git checkout -b feat/user-dashboard

# work, commit in small logical chunks
git add -p                    # stage hunks thoughtfully
git commit -m "feat: add stats card to dashboard"
git push -u origin feat/user-dashboard

# Open PR on GitHub → review → CI green → squash merge
\`\`\`

### Conventional commits

| Prefix | Meaning |
|--------|---------|
| feat: | New feature |
| fix: | Bug fix |
| chore: | Tooling, deps |
| docs: | Documentation |
| refactor: | No behavior change |
| test: | Tests only |

### Branching models

| Model | When |
|-------|------|
| **Trunk-based** | Small PRs daily, feature flags |
| **GitHub Flow** | main + feature branches (most startups) |
| **GitFlow** | Release branches (enterprise, mobile) |

### Resolving conflicts

\`\`\`bash
git fetch origin
git rebase origin/main
# fix conflicts in files, then:
git add .
git rebase --continue
git push --force-with-lease
\`\`\`

**Never force push shared branches** without team agreement.`,
      whyUse: "Jobs expect PR fluency day one. Code review catches bugs and spreads knowledge. Clean history helps bisect.",
      whenToUse: "Every team project. Open source contributions. Pair with CI on every PR.",
      steps: [
        { title: "Branch per feature", body: "Never commit directly to main." },
        { title: "Small PRs", body: "< 400 lines — reviewable in 30 min." },
        { title: "Meaningful commits", body: "Each commit compiles and makes sense alone." },
        { title: "PR description", body: "What, why, screenshots, test plan." },
        { title: "Review others", body: "Learn codebase, catch bugs, build reputation." },
      ],
      example: `\`\`\`bash
# See what your branch adds vs main
git log --oneline main..HEAD
git diff main...HEAD --stat

# Good PR title: feat: add dark mode toggle to settings
# Bad: fix stuff
\`\`\``,
      realWorld: "GitHub Flow at most startups. Google uses internal version of trunk-based. OSS requires maintainer approval.",
      commonMistakes: `1. **Giant PRs** — 2000 lines, nobody reviews properly
2. **Vague commits** — "fix stuff", "wip", "asdf"
3. **Force push main**
4. **PR without description**
5. **Merging with red CI**`,
      tryIt: `Write a conventional commit message for: "added password reset email flow with 1hr expiry link".`,
      quiz: quiz5([
        q("Feature branches protect…", ["CSS files", "main from unfinished work", "npm cache", "Images"], 1),
        q("PR purpose…", ["Delete repository", "Code review before merge", "Skip all tests", "Change fonts only"], 1),
        q("feat: prefix means…", ["Bug fix", "New feature", "Documentation only", "Revert commit"], 1),
      ]),
    }
  ),

  "ci-cd-github-actions": deep(
    44,
    "CI runs automated checks on every push; CD deploys when checks pass. This lesson reads GitHub Actions workflows, adds lint/test/build gates, and connects Vercel preview deploys.",
    [
      "Distinguish CI (verify) from CD (deploy)",
      "Read and write a GitHub Actions workflow YAML",
      "Add lint, test, and build steps to pipeline",
      "Configure branch protection and preview deploys",
    ],
    {
      whatIs: `### CI vs CD

| Term | Does | When |
|------|------|------|
| **CI** | Lint, test, build — verify quality | Every push / PR |
| **CD** | Deploy to staging/production | Merge to main |

### Minimal GitHub Actions workflow

\`\`\`yaml
# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run test --if-present
      - run: npm run build
\`\`\`

### Branch protection

GitHub → Settings → Branches → Require status checks before merge.
**Red CI = no merge.** This is how pro teams prevent broken main.

### Vercel integration

- Connect repo → auto preview URL on every PR
- Production deploy on merge to main
- Env vars in Vercel dashboard per environment

### Secrets in GitHub

\`\`\`yaml
env:
  SENTRY_AUTH_TOKEN: \${{ secrets.SENTRY_AUTH_TOKEN }}
\`\`\`

Never commit secrets in YAML. Use Settings → Secrets and variables.`,
      whyUse: "Pro teams never merge broken builds. CI catches lint errors, type errors, and test failures before review waste.",
      whenToUse: "Every repo with 2+ contributors. Required at virtually every tech company.",
      steps: [
        { title: "Add ci.yml", body: "npm ci, lint, build minimum." },
        { title: "Fail PR on red", body: "Branch protection rules." },
        { title: "Preview deploys", body: "Vercel comments PR URL — QA before merge." },
        { title: "Cache dependencies", body: "actions/setup-node cache: npm — faster runs." },
        { title: "Secrets properly", body: "GitHub Secrets, not hardcoded in workflow." },
      ],
      example: `\`\`\`yaml
# Optional: Lighthouse CI budget
- name: Lighthouse
  uses: treosh/lighthouse-ci-action@v11
  with:
    urls: |
      https://\${{ steps.deploy.outputs.url }}
    budgetPath: ./lighthouse-budget.json
\`\`\``,
      realWorld: "Most OSS uses GitHub Actions. GitLab CI, CircleCI same concepts. DevLearn could run next build on every PR.",
      commonMistakes: `1. **No CI at all**
2. **Flaky tests ignored** — team stops trusting CI
3. **Secrets in committed YAML**
4. **npm install instead of npm ci** — non-reproducible
5. **Skipping build step** — type errors ship to prod`,
      tryIt: `List 4 commands for a Next.js app CI: install, lint, test, build. Sketch ci.yml structure in notes.`,
      quiz: quiz5([
        q("CI runs…", ["Only on your laptop", "Automated checks on push/PR", "CSS compilation only", "Once per year"], 1),
        q("Branch protection…", ["Deletes git history", "Blocks merge if CI fails", "Adds CSS automatically", "Removes all tests"], 1),
        q("Vercel preview deploys…", ["On every PR typically", "Never automatically", "Only manual FTP", "SQL migrations only"], 0),
      ]),
    }
  ),
};
