import type { Lesson } from "@/lib/types";

export const extrasLessons: Lesson[] = [
  {
    "slug": "rest-apis-json",
    "title": "REST APIs & JSON",
    "track": "extras",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 45,
    "summary": "REST APIs are how frontends load and save data. This lesson teaches HTTP resources, JSON format, fetch with async/await, and the loading/error pattern every dashboard uses.",
    "objectives": [
      "Map CRUD operations to HTTP methods and URLs",
      "Read and write JSON payloads",
      "Fetch data with async/await and check res.ok",
      "Render API results into the DOM with error handling"
    ],
    "whatIs": "### REST = resources as URLs + HTTP verbs\n\n| Method | Action | Example |\n|--------|--------|---------|\n| GET | Read | GET /api/users |\n| GET | Read one | GET /api/users/42 |\n| POST | Create | POST /api/users |\n| PUT | Replace | PUT /api/users/42 |\n| PATCH | Partial update | PATCH /api/users/42 |\n| DELETE | Remove | DELETE /api/users/42 |\n\n**JSON** — data format both sides understand:\n\n```json\n{\n  \"id\": 1,\n  \"name\": \"Alice\",\n  \"role\": \"admin\"\n}\n```\n\n### Frontend fetch pattern\n\n```javascript\nasync function loadUsers() {\n  const res = await fetch(\"/api/users\");\n  if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  const users = await res.json();\n  return users;\n}\n```",
    "whyUse": "**REST APIs & JSON** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for REST APIs & JSON when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Name resources as nouns",
        "body": "/users not /getUsers — URLs are nouns, methods are verbs."
      },
      {
        "title": "Parse JSON",
        "body": "await res.json() — body is always a separate async step."
      },
      {
        "title": "Check res.ok",
        "body": "404/500 do not throw in fetch — you must check."
      },
      {
        "title": "Render list",
        "body": "map users to li elements in DOM."
      },
      {
        "title": "TypeScript layer",
        "body": "interface User { id: number; name: string } — next track."
      }
    ],
    "example": "```javascript\nasync function showUsers() {\n  const list = document.getElementById(\"list\");\n  list.textContent = \"Loading...\";\n  try {\n    const res = await fetch(\"https://jsonplaceholder.typicode.com/users\");\n    if (!res.ok) throw new Error(\"Failed\");\n    const users = await res.json();\n    list.innerHTML = users.slice(0, 5)\n      .map(u => \"<li>\" + u.name + \"</li>\").join(\"\");\n  } catch (e) {\n    list.textContent = \"Error: \" + e.message;\n  }\n}\nshowUsers();\n```",
    "realWorld": "Stripe API, GitHub API, Supabase REST, every SaaS admin panel.",
    "commonMistakes": "1. **No error handling** — blank UI on failure\n2. **Assuming fetch throws on 404**\n3. **PUT for partial update** — use PATCH\n4. **Sending JS object without JSON.stringify on POST**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand REST APIs & JSON by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the REST APIs & JSON example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to REST APIs & JSON: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain REST APIs & JSON to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "GET is for…",
        "options": [
          "Creating data",
          "Reading data",
          "Deleting only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "JSON keys must use…",
        "options": [
          "Single quotes",
          "Double quotes",
          "No quotes",
          "Semicolons"
        ],
        "answer": 1
      },
      {
        "question": "await res.json() parses…",
        "options": [
          "HTML",
          "Response body as JavaScript object",
          "CSS file",
          "Headers only"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<h1>Users</h1><ul id='list'></ul>",
      "css": "",
      "js": "const users = [{id:1,name:'Alice'},{id:2,name:'Bob'}];\ndocument.getElementById('list').innerHTML = users.map(u => `<li>${u.name}</li>`).join('');"
    }
  },
  {
    "slug": "http-methods",
    "title": "HTTP Methods & Status Codes",
    "track": "extras",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 38,
    "summary": "HTTP methods and status codes are the vocabulary of every API call. This lesson maps verbs to CRUD, decodes status codes in the Network tab, and teaches idempotency so you diagnose failures in seconds.",
    "objectives": [
      "Map GET/POST/PUT/PATCH/DELETE to CRUD operations",
      "Interpret 2xx, 4xx, and 5xx status codes in DevTools",
      "Distinguish safe vs idempotent requests",
      "Handle status codes in frontend error UX"
    ],
    "whatIs": "### HTTP methods = verbs on resources\n\n| Method | CRUD | Safe? | Idempotent? | Body? |\n|--------|------|-------|-------------|-------|\n| **GET** | Read | Yes | Yes | No |\n| **POST** | Create | No | No | Yes |\n| **PUT** | Replace | No | Yes | Yes |\n| **PATCH** | Partial update | No | No* | Yes |\n| **DELETE** | Remove | No | Yes | Rare |\n\n**Safe** = should not change server state (GET only).\n**Idempotent** = repeating the request has the same effect (GET, PUT, DELETE).\n\n### Status codes — what the server tells you\n\n| Code | Meaning | Frontend action |\n|------|---------|-----------------|\n| **200** | OK | Render data |\n| **201** | Created | Redirect or show success |\n| **204** | No Content | DELETE succeeded, no body |\n| **400** | Bad Request | Show validation errors from body |\n| **401** | Unauthorized | Redirect to login |\n| **403** | Forbidden | Show \"no permission\" |\n| **404** | Not Found | Show not-found page |\n| **409** | Conflict | Email already exists, etc. |\n| **422** | Unprocessable | Form validation (API style) |\n| **429** | Rate limited | Retry with backoff |\n| **500** | Server Error | Generic error + retry |\n| **502/503** | Gateway/down | Maintenance message |\n\n### Reading the Network tab\n\n```\nDevTools → Network → click request\n  Headers: method, URL, Authorization, Content-Type\n  Status: 401 in red\n  Response: { \"error\": \"Invalid token\" }\n  Timing: TTFB vs download\n```\n\n**fetch does not throw on 4xx/5xx** — you must check `res.ok` or `res.status`.",
    "whyUse": "**HTTP Methods & Status Codes** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTTP Methods & Status Codes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Open Network tab",
        "body": "Reproduce the bug with DevTools open. Preserve log across redirects."
      },
      {
        "title": "Check method + URL",
        "body": "POST when you meant PATCH? Wrong ID in path?"
      },
      {
        "title": "Read status first",
        "body": "401 → auth. 400 → your payload. 500 → server team."
      },
      {
        "title": "Read response body",
        "body": "APIs return { message, errors[] } — show to user."
      },
      {
        "title": "Map to UX",
        "body": "401 redirect, 404 empty state, 500 retry button."
      }
    ],
    "example": "```javascript\nasync function apiFetch(url, options) {\n  const res = await fetch(url, options);\n  if (res.status === 401) {\n    window.location.href = \"/login\";\n    return;\n  }\n  if (res.status === 404) {\n    throw new NotFoundError(\"Resource missing\");\n  }\n  if (!res.ok) {\n    const err = await res.json().catch(() => ({}));\n    throw new ApiError(res.status, err.message ?? \"Request failed\");\n  }\n  return res.status === 204 ? null : res.json();\n}\n```",
    "realWorld": "Stripe returns 402 for card declined. GitHub 403 for private repo. Slack maps 500 to friendly error.",
    "commonMistakes": "1. **Ignoring status** — only checking res.json() throws\n2. **404 = offline** — network tab shows 404, not failed fetch\n3. **POST for idempotent updates** — use PUT/PATCH\n4. **Missing Content-Type: application/json** on POST body\n5. **Retrying 400** — client error won't fix itself",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand HTTP Methods & Status Codes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the HTTP Methods & Status Codes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to HTTP Methods & Status Codes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain HTTP Methods & Status Codes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "404 means…",
        "options": [
          "Server crash",
          "Resource not found",
          "Success",
          "Logged in"
        ],
        "answer": 1
      },
      {
        "question": "POST is usually for…",
        "options": [
          "Reading cache",
          "Creating new resource",
          "CSS only",
          "Deleting"
        ],
        "answer": 1
      },
      {
        "question": "401 means…",
        "options": [
          "Authentication required",
          "Forbidden forever",
          "OK",
          "Created"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "environment-variables",
    "title": "Environment Variables",
    "track": "extras",
    "level": "intermediate",
    "order": 3,
    "estimatedMinutes": 36,
    "summary": "Environment variables keep secrets out of git and let one codebase run in dev, staging, and production. This lesson covers .env files, NEXT_PUBLIC_ rules, and Vercel config.",
    "objectives": [
      "Store secrets in .env.local with .gitignore",
      "Explain NEXT_PUBLIC_ browser exposure rule",
      "Use process.env in Next.js server vs client",
      "Configure per-environment values on Vercel"
    ],
    "whatIs": "### What env vars solve\n\nSame code, different config per environment:\n\n```bash\n# .env.local — NEVER commit (add to .gitignore)\nDATABASE_URL=postgres://localhost:5432/dev\nAPI_SECRET=sk_live_xxx\nSTRIPE_WEBHOOK_SECRET=whsec_xxx\n\n# Client-safe (Next.js requires prefix)\nNEXT_PUBLIC_API_URL=https://api.example.com\nNEXT_PUBLIC_APP_ENV=development\n```\n\n### The golden rule\n\n| Variable | Where it runs | In browser? |\n|----------|---------------|-------------|\n| `API_SECRET` | Server only | **Never** |\n| `NEXT_PUBLIC_API_URL` | Bundled into JS | **Yes — public** |\n\n```typescript\n// app/api/route.ts — SERVER (safe for secrets)\nconst secret = process.env.API_SECRET;\n\n// components/Client.tsx — CLIENT (only NEXT_PUBLIC_*)\nconst apiUrl = process.env.NEXT_PUBLIC_API_URL;\n```\n\n### Vite equivalent\n\n```bash\nVITE_API_URL=https://api.example.com  # exposed to client\n```\n\nOnly `VITE_` prefixed vars are injected into client bundle.\n\n### .env file priority (Next.js)\n\n`.env.local` > `.env.development` > `.env` — local overrides win.",
    "whyUse": "**Environment Variables** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Environment Variables when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Create .env.local",
        "body": "Copy from .env.example. Add .env.local to .gitignore."
      },
      {
        "title": "Prefix rule",
        "body": "NEXT_PUBLIC_ or VITE_ only for values safe in browser."
      },
      {
        "title": "Never hardcode",
        "body": "No sk_live_ in source. Use env or server route."
      },
      {
        "title": "Vercel dashboard",
        "body": "Project → Settings → Environment Variables per env."
      },
      {
        "title": "Rotate on leak",
        "body": "If committed, revoke key immediately and rotate."
      }
    ],
    "example": "```typescript\n// lib/config.ts — validate at startup\nconst apiUrl = process.env.NEXT_PUBLIC_API_URL;\nif (!apiUrl) throw new Error(\"Missing NEXT_PUBLIC_API_URL\");\n\n// Server action — secret stays server-side\nexport async function chargeCard(amount: number) {\n  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);\n  // ...\n}\n```",
    "realWorld": "GitHub secret scanning alerts on leaked keys. Vercel injects env at build and runtime. Docker uses -e flags.",
    "commonMistakes": "1. **Committing .env** — use .env.example with placeholders\n2. **Secret in NEXT_PUBLIC_** — bundled into client JS\n3. **Same prod keys in dev** — use test/sandbox keys locally\n4. **Assuming env in client without prefix** — undefined at runtime\n5. **Logging process.env in browser** — exposes config",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for Environment Variables.\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
    "quiz": [
      {
        "question": "NEXT_PUBLIC_ vars are…",
        "options": [
          "Server only",
          "Exposed to browser bundle",
          "Auto gitignored",
          "SQL tables"
        ],
        "answer": 1
      },
      {
        "question": ".env.local should be…",
        "options": [
          "Committed to main",
          "In .gitignore",
          "Public on npm",
          "In CSS"
        ],
        "answer": 1
      },
      {
        "question": "Stripe secret key belongs…",
        "options": [
          "In GitHub repo",
          "Server env variable only",
          "HTML comment",
          "localStorage"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "cors",
    "title": "CORS Explained",
    "track": "extras",
    "level": "intermediate",
    "order": 4,
    "estimatedMinutes": 42,
    "summary": "CORS blocks browsers from reading cross-origin API responses unless the server allows it. This lesson explains why your fetch fails and the correct fixes — not hacks.",
    "objectives": [
      "Define origin as protocol + domain + port",
      "Read CORS errors in browser console",
      "Explain server-side Access-Control-Allow-Origin fix",
      "Use dev proxy or same-origin API routes correctly"
    ],
    "whatIs": "### Same-origin policy\n\nBrowser **blocks JavaScript** from reading responses when:\n\n```\nFrontend:  http://localhost:5173\nAPI:       https://api.example.com\n           ^ different origin\n```\n\n**Origin** = protocol + host + port (all three must match).\n\n### What you see\n\n```\nAccess to fetch at 'https://api.other.com' from origin 'http://localhost:3000'\nhas been blocked by CORS policy: No 'Access-Control-Allow-Origin' header\n```\n\n### Correct fixes\n\n| Fix | Who | When |\n|-----|-----|------|\n| Server sends CORS headers | Backend | Production |\n| Next.js / Vite **proxy** | You in dev | Local dev |\n| **Same-origin** API route | Full-stack | Best DX |\n\n```\n// Server must send (example):\nAccess-Control-Allow-Origin: https://yourapp.com\n```\n\n**You cannot fix CORS from fetch() options alone** — browser enforces server headers.",
    "whyUse": "**CORS Explained** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CORS Explained when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Identify two origins",
        "body": "Write frontend URL and API URL — compare all three parts."
      },
      {
        "title": "Read console error",
        "body": "Find Access-Control-Allow-Origin message."
      },
      {
        "title": "Wrong fixes list",
        "body": "CORS browser extension — dev hack only, not production."
      },
      {
        "title": "Vite proxy concept",
        "body": "/api → backend — browser sees same origin."
      },
      {
        "title": "Next.js Route Handler",
        "body": "Your API on same domain — no CORS for your own frontend."
      }
    ],
    "example": "```javascript\n// This fails if api.other.com doesn't allow your origin:\nfetch(\"https://api.other.com/data\")\n  .then(r => r.json())\n  .catch(err => console.error(err));\n// Network may show 200 but browser hides body from JS\n```",
    "realWorld": "Every public API documents CORS policy. Next.js Route Handlers avoid CORS for your own API.",
    "commonMistakes": "1. **Trying mode: 'no-cors'** — opaque response, can't read JSON\n2. **API key in frontend to bypass** — security disaster\n3. **Allow-Origin: * with credentials** — browser blocks\n4. **Blaming fetch** — it's working; server headers missing",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CORS Explained by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the CORS Explained example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CORS Explained: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CORS Explained to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "CORS enforced by…",
        "options": [
          "Database",
          "Browser",
          "CSS",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Correct production fix is usually…",
        "options": [
          "Disable browser security",
          "Server CORS headers",
          "Delete JSON",
          "More CSS"
        ],
        "answer": 1
      },
      {
        "question": "Same origin requires same…",
        "options": [
          "Git branch",
          "Protocol+domain+port",
          "Font",
          "User"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "authentication",
    "title": "Authentication (JWT, Sessions, OAuth)",
    "track": "extras",
    "level": "advanced",
    "order": 5,
    "estimatedMinutes": 55,
    "summary": "Authentication proves who the user is. This lesson covers sessions, JWTs, OAuth, secure storage, and the patterns pros use — without building crypto from scratch.",
    "objectives": [
      "Compare session cookies vs JWT bearer tokens",
      "Explain OAuth social login flow at high level",
      "Know why httpOnly cookies beat localStorage for tokens",
      "Describe protected route check pattern"
    ],
    "whatIs": "### Three patterns\n\n| Pattern | How it works | Common in |\n|---------|--------------|-----------|\n| **Session cookie** | Server stores session ID, httpOnly cookie | Traditional web apps |\n| **JWT** | Signed token, sent in Authorization header or cookie | SPAs, APIs, microservices |\n| **OAuth** | Login with Google/GitHub — delegate identity | SaaS signup |\n\n```\nLogin flow:\nUser submits credentials\n  → Server validates\n  → Server issues session OR JWT\n  → Client sends cookie/header on each request\n  → Server returns 401 if missing/invalid\n```\n\n### JWT structure (conceptual)\n\n```\nheader.payload.signature\n```\n\nServer signs payload — tampering breaks signature. **Never trust client-decoded JWT without server verify.**\n\n### OAuth simplified\n\n```\nYour app → redirect to Google\nGoogle → user logs in\nGoogle → redirect back with code\nYour server → exchange code for tokens\nYour server → creates your app session\n```",
    "whyUse": "**Authentication (JWT, Sessions, OAuth)** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Authentication (JWT, Sessions, OAuth) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Session vs JWT table",
        "body": "Draw which stores state server-side vs in token."
      },
      {
        "title": "httpOnly cookie",
        "body": "JS cannot read — XSS cannot steal easily."
      },
      {
        "title": "localStorage risk",
        "body": "XSS steals token — avoid for sensitive JWT."
      },
      {
        "title": "Authorization header",
        "body": "Bearer eyJhbG... on API requests."
      },
      {
        "title": "Protected route",
        "body": "No session → redirect /login."
      }
    ],
    "example": "```javascript\n// Authenticated API call (cookie-based — credentials included)\nfetch(\"/api/me\", { credentials: \"include\" });\n\n// JWT in header (when not using httpOnly cookie)\nfetch(\"/api/me\", {\n  headers: { Authorization: \"Bearer \" + token },\n});\n```\n\nProduction: prefer **httpOnly secure sameSite** cookies set by server.",
    "realWorld": "GitHub OAuth on Vercel. Banking session cookies. Mobile apps with refresh tokens.",
    "commonMistakes": "1. **JWT in localStorage** — XSS vulnerable\n2. **Plain text passwords in DB**\n3. **No HTTPS in production**\n4. **Rolling own OAuth** — use providers\n5. **Long-lived access tokens without refresh**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Authentication (JWT, Sessions, OAuth) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Authentication (JWT, Sessions, OAuth) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Authentication (JWT, Sessions, OAuth): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Authentication (JWT, Sessions, OAuth) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "httpOnly cookie means JS…",
        "options": [
          "Can read token easily",
          "Cannot read the cookie",
          "Deletes session",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": "OAuth lets users…",
        "options": [
          "Skip HTML",
          "Login via Google/GitHub",
          "Avoid APIs",
          "Delete database"
        ],
        "answer": 1
      },
      {
        "question": "JWT is…",
        "options": [
          "CSS file",
          "Signed token with claims",
          "Database table",
          "Image format"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "web-accessibility",
    "title": "Web Accessibility (WCAG)",
    "track": "extras",
    "level": "intermediate",
    "order": 6,
    "estimatedMinutes": 42,
    "summary": "Accessibility is not optional polish — it is legal requirement, better UX for everyone, and interview signal. This lesson teaches WCAG POUR, keyboard testing, and practical patterns for forms and modals.",
    "objectives": [
      "Apply WCAG 2.2 POUR principles to real UI",
      "Test keyboard-only navigation with visible focus",
      "Use semantic HTML before reaching for ARIA",
      "Audit with Lighthouse and axe DevTools"
    ],
    "whatIs": "### POUR — the four principles\n\n| Principle | Means | Example |\n|-----------|-------|---------|\n| **Perceivable** | Users can sense content | Alt text, 4.5:1 contrast, captions |\n| **Operable** | Users can interact | Keyboard nav, no seizure triggers |\n| **Understandable** | Content is clear | Labels, error messages, consistent nav |\n| **Robust** | Works with assistive tech | Semantic HTML, valid ARIA |\n\n**WCAG levels:** A (minimum), **AA** (legal standard), AAA (enhanced).\n\n### Semantic HTML first\n\n```html\n<!-- Bad -->\n<div onclick=\"submit()\">Click me</div>\n\n<!-- Good -->\n<button type=\"submit\">Save changes</button>\n```\n\n### Keyboard essentials\n\n- Every interactive element reachable with Tab\n- **Focus visible** — never `outline: none` without replacement\n- Modals trap focus and restore on close\n- Skip link: \"Skip to main content\"\n\n### ARIA when HTML isn't enough\n\n```html\n<button aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>\n<div id=\"menu\" role=\"menu\" hidden>...</div>\n\n<input aria-invalid=\"true\" aria-describedby=\"email-error\" />\n<p id=\"email-error\" role=\"alert\">Invalid email format</p>\n```\n\n**Rule:** No ARIA is better than wrong ARIA. Use native elements first.",
    "whyUse": "**Web Accessibility (WCAG)** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Web Accessibility (WCAG) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Semantic HTML",
        "body": "button, nav, main, h1-h6 hierarchy — not div soup."
      },
      {
        "title": "Tab through app",
        "body": "Unplug mouse. Logical focus order?"
      },
      {
        "title": "Lighthouse a11y",
        "body": "Target 90+. Fix critical issues first."
      },
      {
        "title": "axe DevTools",
        "body": "Chrome extension — catches contrast, labels."
      },
      {
        "title": "Screen reader spot check",
        "body": "VoiceOver (Mac) or NVDA (Windows) on one flow."
      }
    ],
    "example": "```html\n<dialog id=\"modal\" aria-labelledby=\"modal-title\">\n  <h2 id=\"modal-title\">Delete account?</h2>\n  <p>This cannot be undone.</p>\n  <button type=\"button\" data-action=\"cancel\">Cancel</button>\n  <button type=\"button\" data-action=\"confirm\">Delete</button>\n</dialog>\n\n<style>\n  :focus-visible {\n    outline: 2px solid #2563eb;\n    outline-offset: 2px;\n  }\n</style>\n```",
    "realWorld": "Government RFPs require WCAG AA. Shopify, Stripe invest heavily in a11y. FAANG interviews ask about inclusive design.",
    "commonMistakes": "1. **div onClick buttons** — no keyboard, no role\n2. **outline: none** without focus replacement\n3. **Color-only errors** — red border without text\n4. **aria-label on everything** — redundant on visible text\n5. **Icon buttons without labels** — aria-label=\"Close\" required",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Web Accessibility (WCAG) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Web Accessibility (WCAG) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Web Accessibility (WCAG): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Web Accessibility (WCAG) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "WCAG AA is…",
        "options": [
          "Optional hobby",
          "Common legal/compliance target",
          "CSS only",
          "Deprecated"
        ],
        "answer": 1
      },
      {
        "question": "First a11y step…",
        "options": [
          "ARIA on every div",
          "Semantic HTML",
          "Remove all CSS",
          "Images only"
        ],
        "answer": 1
      },
      {
        "question": "Focus visible helps…",
        "options": [
          "SEO crawlers only",
          "Keyboard users",
          "Database queries",
          "npm install"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<button>First</button><button>Second</button><a href=\"#\">Link</a>",
      "css": ":focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\nbutton, a { margin: 0.5rem; padding: 0.5rem 1rem; }",
      "js": ""
    }
  },
  {
    "slug": "performance-cwv",
    "title": "Performance & Core Web Vitals",
    "track": "extras",
    "level": "advanced",
    "order": 7,
    "estimatedMinutes": 45,
    "summary": "Core Web Vitals measure what users feel as fast. This lesson explains LCP, INP, and CLS, how to measure them, and the optimizations that move real metrics — not vanity scores.",
    "objectives": [
      "Define LCP, INP, and CLS with target thresholds",
      "Run Lighthouse and interpret diagnostics",
      "Apply image, font, and bundle optimizations",
      "Set performance budgets in CI"
    ],
    "whatIs": "### Core Web Vitals — Google's user-centric metrics\n\n| Metric | Measures | Good | Needs work |\n|--------|----------|------|------------|\n| **LCP** | Largest Contentful Paint | < 2.5s | > 4s |\n| **INP** | Interaction to Next Paint | < 200ms | > 500ms |\n| **CLS** | Cumulative Layout Shift | < 0.1 | > 0.25 |\n\n**LCP** — when main content appears (hero image, h1 block).\n**INP** — responsiveness to taps/clicks (replaced FID in 2024).\n**CLS** — visual stability (no jumping buttons).\n\n### Measurement tools\n\n- **Lighthouse** — lab test, one load\n- **PageSpeed Insights** — lab + field (CrUX) data\n- **web-vitals npm** — send RUM to analytics\n- **Chrome DevTools Performance** — flame charts\n\n### High-impact fixes\n\n```html\n<!-- LCP: prioritize hero, explicit dimensions -->\n<img src=\"hero.webp\" fetchpriority=\"high\" width=\"1200\" height=\"600\"\n     alt=\"Product\" loading=\"eager\">\n\n<!-- Below fold: lazy -->\n<img src=\"thumb.jpg\" loading=\"lazy\" width=\"400\" height=\"300\" alt=\"\">\n```\n\n```css\n/* Fonts — avoid invisible text */\n@font-face {\n  font-family: 'Inter';\n  font-display: swap;\n}\n```\n\n```javascript\n// Code splitting — load route on demand\nconst Dashboard = lazy(() => import('./Dashboard'));\n```",
    "whyUse": "**Performance & Core Web Vitals** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Performance & Core Web Vitals when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Baseline Lighthouse",
        "body": "Record LCP, INP, CLS. Save report."
      },
      {
        "title": "Fix LCP",
        "body": "Hero priority, CDN, reduce TTFB, optimize image format (WebP/AVIF)."
      },
      {
        "title": "Fix CLS",
        "body": "width/height on images, reserve ad space, avoid injecting above content."
      },
      {
        "title": "Fix INP",
        "body": "Split long tasks, debounce handlers, virtualize long lists."
      },
      {
        "title": "Bundle analyze",
        "body": "next build / @next/bundle-analyzer — find heavy imports."
      }
    ],
    "example": "```javascript\nimport { onLCP, onINP, onCLS } from 'web-vitals';\n\nfunction sendToAnalytics(metric) {\n  fetch('/api/vitals', {\n    method: 'POST',\n    body: JSON.stringify(metric),\n    keepalive: true,\n  });\n}\n\nonLCP(sendToAnalytics);\nonINP(sendToAnalytics);\nonCLS(sendToAnalytics);\n```",
    "realWorld": "Vercel Analytics shows Web Vitals. Shopify themes optimize LCP for merchant SEO. INP matters for SPAs with heavy JS.",
    "commonMistakes": "1. **Lazy-loading LCP image** — kills LCP score\n2. **Huge JS bundles** — 500KB+ main chunk\n3. **No font-display** — FOIT blocks text\n4. **Optimizing Lighthouse only** — field data (CrUX) matters more\n5. **Premature virtualization** — 50 items don't need it",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Performance & Core Web Vitals.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "LCP measures…",
        "options": [
          "Largest contentful paint time",
          "CSS file size",
          "Git speed",
          "SQL latency"
        ],
        "answer": 0
      },
      {
        "question": "CLS is caused by…",
        "options": [
          "Unexpected layout shift",
          "Good fonts",
          "Semantic HTML",
          "JWT size"
        ],
        "answer": 0
      },
      {
        "question": "Lazy load best for…",
        "options": [
          "Hero LCP image",
          "Below-fold images",
          "Critical CSS",
          "h1 text"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "security-frontend",
    "title": "Frontend Security (XSS, CSRF, CSP)",
    "track": "extras",
    "level": "advanced",
    "order": 8,
    "estimatedMinutes": 44,
    "summary": "Frontend security is the first line against XSS, CSRF, and supply-chain attacks. This lesson covers attack vectors, safe DOM APIs, CSP headers, and what React does vs does not protect.",
    "objectives": [
      "Explain XSS stored, reflected, and DOM-based variants",
      "Use textContent and sanitization instead of raw innerHTML",
      "Describe CSRF and SameSite cookie defenses",
      "Configure Content-Security-Policy basics"
    ],
    "whatIs": "### XSS — Cross-Site Scripting\n\nAttacker injects script that runs in victim's browser.\n\n| Type | How | Example |\n|------|-----|---------|\n| **Stored** | Saved in DB, shown to others | Comment with <script> |\n| **Reflected** | In URL, echoed on page | ?q=<script>alert(1)</script> |\n| **DOM-based** | Client JS writes unsanitized input | innerHTML = location.hash |\n\n**Fixes:**\n- `textContent` for user text (not innerHTML)\n- React escapes JSX values by default\n- `dangerouslySetInnerHTML` only with DOMPurify\n- CSP blocks inline scripts\n\n```javascript\n// BAD\nel.innerHTML = userComment;\n\n// GOOD\nel.textContent = userComment;\n```\n\n### CSRF — Cross-Site Request Forgery\n\nLogged-in user's browser sends forged request to your API.\n\n**Fixes:**\n- `SameSite=Strict/Lax` cookies\n- CSRF tokens on state-changing requests\n- Require custom headers (not simple CORS request)\n\n### CSP — Content Security Policy\n\n```\nContent-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'\n```\n\nWhitelists where scripts/styles can load from. Blocks injected inline script.",
    "whyUse": "**Frontend Security (XSS, CSRF, CSP)** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Frontend Security (XSS, CSRF, CSP) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Never trust input",
        "body": "Validate on server. Escape on output."
      },
      {
        "title": "Safe DOM APIs",
        "body": "textContent, setAttribute — not innerHTML for user data."
      },
      {
        "title": "httpOnly cookies",
        "body": "JS cannot read — limits XSS token theft."
      },
      {
        "title": "CSP header",
        "body": "Start report-only, tighten script-src."
      },
      {
        "title": "Dependency audit",
        "body": "npm audit, Dependabot, lockfile integrity."
      }
    ],
    "example": "```jsx\nimport DOMPurify from 'dompurify';\n\n// Only when HTML rendering is required\nfunction SafeHtml({ html }) {\n  const clean = DOMPurify.sanitize(html, { ALLOWED_TAGS: ['b', 'i', 'p', 'a'] });\n  return <div dangerouslySetInnerHTML={{ __html: clean }} />;\n}\n\n// Auth: prefer httpOnly cookie set by server\nfetch('/api/me', { credentials: 'include' });\n```",
    "realWorld": "React escapes JSX. WordPress plugins are XSS targets. npm supply-chain attacks (event-stream) hit frontend.",
    "commonMistakes": "1. **innerHTML with user data**\n2. **JWT in localStorage** — XSS steals it\n3. **eval() or new Function()** with user input\n4. **Ignoring npm audit** in CI\n5. **CSP 'unsafe-inline'** — defeats purpose",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Frontend Security (XSS, CSRF, CSP) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Frontend Security (XSS, CSRF, CSP) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Frontend Security (XSS, CSRF, CSP): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Frontend Security (XSS, CSRF, CSP) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "XSS injects…",
        "options": [
          "CSS files",
          "Malicious scripts",
          "Fonts",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "React JSX escapes…",
        "options": [
          "Nothing by default",
          "Interpolated values by default",
          "Only CSS",
          "SQL queries"
        ],
        "answer": 1
      },
      {
        "question": "httpOnly cookies help against…",
        "options": [
          "Slow LCP",
          "Token theft via XSS",
          "CORS errors",
          "Grid layout"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'></p><input id='in' placeholder='Try: <script>alert(1)</script>'><button id='btn'>Safe render</button>",
      "css": "",
      "js": "document.getElementById('btn').onclick = () => {\n  const v = document.getElementById('in').value;\n  document.getElementById('out').textContent = v; // safe\n};"
    }
  },
  {
    "slug": "debugging-production",
    "title": "Debugging Like a Pro",
    "track": "extras",
    "level": "intermediate",
    "order": 9,
    "estimatedMinutes": 40,
    "summary": "Pro debugging is systematic — reproduce, isolate, verify, fix. This lesson covers breakpoints, stack traces, source maps, React DevTools, and git bisect for production bugs.",
    "objectives": [
      "Follow reproduce-isolate-fix workflow",
      "Use breakpoints instead of console.log spam",
      "Read minified stacks with source maps",
      "Debug React state with Components tab"
    ],
    "whatIs": "### The pro debugging loop\n\n```\n1. REPRODUCE — exact steps, every time\n2. ISOLATE   — narrow to one file/function/request\n3. HYPOTHESIZE — what could cause this?\n4. VERIFY    — breakpoint, test, Network tab\n5. FIX + regression test\n```\n\n### Tools by layer\n\n| Layer | Tool |\n|-------|------|\n| JS runtime | Chrome DevTools breakpoints, Watch, Call Stack |\n| React | React DevTools — Components, Profiler |\n| Network | DevTools Network — status, payload, timing |\n| Production | Sentry — stack, breadcrumbs, user context |\n| History | git bisect — find breaking commit |\n\n### Breakpoints beat console.log\n\n```javascript\n// Conditional breakpoint: only when i === 42\nfor (let i = 0; i < 100; i++) { /* pause here when i===42 */ }\n\ndebugger; // pauses if DevTools open\nconsole.trace(); // print call stack\n```\n\n### Source maps\n\nProduction JS is minified. Source maps map `a.min.js:1:4829` back to `UserForm.tsx:47`.\n\nUpload source maps to Sentry — readable production errors.",
    "whyUse": "**Debugging Like a Pro** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Debugging Like a Pro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Read full error",
        "body": "Message + stack + Sentry event URL."
      },
      {
        "title": "Reproduce locally",
        "body": "Same browser, same data, incognito if needed."
      },
      {
        "title": "Breakpoint at suspect",
        "body": "Pause where state diverges from expected."
      },
      {
        "title": "Check Network",
        "body": "API returned unexpected shape?"
      },
      {
        "title": "git bisect",
        "body": "Binary search commits: git bisect start/bad/good."
      }
    ],
    "example": "```javascript\n// React bug: stale closure in useEffect\nuseEffect(() => {\n  const id = setInterval(() => {\n    console.log(count); // always logs initial count?\n  }, 1000);\n  return () => clearInterval(id);\n}, []); // missing count dependency — classic bug\n\n// Fix: add count to deps or use functional update\n```",
    "realWorld": "Sentry breadcrumbs show clicks before crash. PagerDuty pages on error spikes. VS Code debugger attaches to Node.",
    "commonMistakes": "1. **Random changes until it works**\n2. **console.log in tight loops** — obscures signal\n3. **Not reading the error message**\n4. **Debugging without repro steps**\n5. **No regression test after fix**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Debugging Like a Pro by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Debugging Like a Pro example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Debugging Like a Pro: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Debugging Like a Pro to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "First debugging step…",
        "options": [
          "Rewrite entire app",
          "Reproduce reliably",
          "Deploy again",
          "Delete code"
        ],
        "answer": 1
      },
      {
        "question": "Source maps help…",
        "options": [
          "Color pickers",
          "Map minified JS to original",
          "SQL queries",
          "Image compression"
        ],
        "answer": 1
      },
      {
        "question": "git bisect finds…",
        "options": [
          "Font files",
          "Commit that introduced bug",
          "User emails",
          "CSS variables"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "git-workflow-pro",
    "title": "Git Workflow for Teams",
    "track": "extras",
    "level": "advanced",
    "order": 10,
    "estimatedMinutes": 42,
    "summary": "Professional teams ship through feature branches, pull requests, and code review — not direct commits to main. This lesson covers branching models, conventional commits, and conflict resolution.",
    "objectives": [
      "Create feature branches and small focused PRs",
      "Write conventional commit messages",
      "Open PRs with description and test plan",
      "Resolve merge conflicts with rebase workflow"
    ],
    "whatIs": "### Feature branch workflow\n\n```bash\ngit checkout main\ngit pull origin main\ngit checkout -b feat/user-dashboard\n\n# work, commit in small logical chunks\ngit add -p                    # stage hunks thoughtfully\ngit commit -m \"feat: add stats card to dashboard\"\ngit push -u origin feat/user-dashboard\n\n# Open PR on GitHub → review → CI green → squash merge\n```\n\n### Conventional commits\n\n| Prefix | Meaning |\n|--------|---------|\n| feat: | New feature |\n| fix: | Bug fix |\n| chore: | Tooling, deps |\n| docs: | Documentation |\n| refactor: | No behavior change |\n| test: | Tests only |\n\n### Branching models\n\n| Model | When |\n|-------|------|\n| **Trunk-based** | Small PRs daily, feature flags |\n| **GitHub Flow** | main + feature branches (most startups) |\n| **GitFlow** | Release branches (enterprise, mobile) |\n\n### Resolving conflicts\n\n```bash\ngit fetch origin\ngit rebase origin/main\n# fix conflicts in files, then:\ngit add .\ngit rebase --continue\ngit push --force-with-lease\n```\n\n**Never force push shared branches** without team agreement.",
    "whyUse": "**Git Workflow for Teams** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Git Workflow for Teams when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Branch per feature",
        "body": "Never commit directly to main."
      },
      {
        "title": "Small PRs",
        "body": "< 400 lines — reviewable in 30 min."
      },
      {
        "title": "Meaningful commits",
        "body": "Each commit compiles and makes sense alone."
      },
      {
        "title": "PR description",
        "body": "What, why, screenshots, test plan."
      },
      {
        "title": "Review others",
        "body": "Learn codebase, catch bugs, build reputation."
      }
    ],
    "example": "```bash\n# See what your branch adds vs main\ngit log --oneline main..HEAD\ngit diff main...HEAD --stat\n\n# Good PR title: feat: add dark mode toggle to settings\n# Bad: fix stuff\n```",
    "realWorld": "GitHub Flow at most startups. Google uses internal version of trunk-based. OSS requires maintainer approval.",
    "commonMistakes": "1. **Giant PRs** — 2000 lines, nobody reviews properly\n2. **Vague commits** — \"fix stuff\", \"wip\", \"asdf\"\n3. **Force push main**\n4. **PR without description**\n5. **Merging with red CI**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Git Workflow for Teams by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Git Workflow for Teams example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Git Workflow for Teams: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Git Workflow for Teams to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Feature branches protect…",
        "options": [
          "CSS files",
          "main from unfinished work",
          "npm cache",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "PR purpose…",
        "options": [
          "Delete repository",
          "Code review before merge",
          "Skip all tests",
          "Change fonts only"
        ],
        "answer": 1
      },
      {
        "question": "feat: prefix means…",
        "options": [
          "Bug fix",
          "New feature",
          "Documentation only",
          "Revert commit"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "ci-cd-github-actions",
    "title": "CI/CD & GitHub Actions",
    "track": "extras",
    "level": "advanced",
    "order": 11,
    "estimatedMinutes": 44,
    "summary": "CI runs automated checks on every push; CD deploys when checks pass. This lesson reads GitHub Actions workflows, adds lint/test/build gates, and connects Vercel preview deploys.",
    "objectives": [
      "Distinguish CI (verify) from CD (deploy)",
      "Read and write a GitHub Actions workflow YAML",
      "Add lint, test, and build steps to pipeline",
      "Configure branch protection and preview deploys"
    ],
    "whatIs": "### CI vs CD\n\n| Term | Does | When |\n|------|------|------|\n| **CI** | Lint, test, build — verify quality | Every push / PR |\n| **CD** | Deploy to staging/production | Merge to main |\n\n### Minimal GitHub Actions workflow\n\n```yaml\n# .github/workflows/ci.yml\nname: CI\non:\n  pull_request:\n  push:\n    branches: [main]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n          cache: npm\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run test --if-present\n      - run: npm run build\n```\n\n### Branch protection\n\nGitHub → Settings → Branches → Require status checks before merge.\n**Red CI = no merge.** This is how pro teams prevent broken main.\n\n### Vercel integration\n\n- Connect repo → auto preview URL on every PR\n- Production deploy on merge to main\n- Env vars in Vercel dashboard per environment\n\n### Secrets in GitHub\n\n```yaml\nenv:\n  SENTRY_AUTH_TOKEN: ${{ secrets.SENTRY_AUTH_TOKEN }}\n```\n\nNever commit secrets in YAML. Use Settings → Secrets and variables.",
    "whyUse": "**CI/CD & GitHub Actions** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CI/CD & GitHub Actions when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Add ci.yml",
        "body": "npm ci, lint, build minimum."
      },
      {
        "title": "Fail PR on red",
        "body": "Branch protection rules."
      },
      {
        "title": "Preview deploys",
        "body": "Vercel comments PR URL — QA before merge."
      },
      {
        "title": "Cache dependencies",
        "body": "actions/setup-node cache: npm — faster runs."
      },
      {
        "title": "Secrets properly",
        "body": "GitHub Secrets, not hardcoded in workflow."
      }
    ],
    "example": "```yaml\n# Optional: Lighthouse CI budget\n- name: Lighthouse\n  uses: treosh/lighthouse-ci-action@v11\n  with:\n    urls: |\n      https://${{ steps.deploy.outputs.url }}\n    budgetPath: ./lighthouse-budget.json\n```",
    "realWorld": "Most OSS uses GitHub Actions. GitLab CI, CircleCI same concepts. DevLearn could run next build on every PR.",
    "commonMistakes": "1. **No CI at all**\n2. **Flaky tests ignored** — team stops trusting CI\n3. **Secrets in committed YAML**\n4. **npm install instead of npm ci** — non-reproducible\n5. **Skipping build step** — type errors ship to prod",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice Git workflow for CI/CD & GitHub Actions.\n\n**Part A — Branch** — Create branch `practice/topic-name`. Make one file change. `git status`.\n\n**Part B — Commit** — Stage and commit with conventional message `docs: ...` or `feat: ...`.\n\n**Part C — Diff** — Run `git diff HEAD~1`. Explain one line changed.\n\n**Done when:** Clean working tree after commit; you can explain branch purpose.",
    "quiz": [
      {
        "question": "CI runs…",
        "options": [
          "Only on your laptop",
          "Automated checks on push/PR",
          "CSS compilation only",
          "Once per year"
        ],
        "answer": 1
      },
      {
        "question": "Branch protection…",
        "options": [
          "Deletes git history",
          "Blocks merge if CI fails",
          "Adds CSS automatically",
          "Removes all tests"
        ],
        "answer": 1
      },
      {
        "question": "Vercel preview deploys…",
        "options": [
          "On every PR typically",
          "Never automatically",
          "Only manual FTP",
          "SQL migrations only"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "code-review",
    "title": "Code Review Best Practices",
    "track": "extras",
    "level": "advanced",
    "order": 12,
    "estimatedMinutes": 40,
    "summary": "Code review is how teams maintain quality and spread knowledge. This lesson teaches what seniors look for, how to write actionable comments, and how to receive feedback without ego.",
    "objectives": [
      "Review for correctness, readability, security, and a11y",
      "Write specific actionable PR comments",
      "Use a review checklist on every PR",
      "Respond to feedback professionally"
    ],
    "whatIs": "### What code review is (and isn't)\n\n**Is:** Collaborative quality gate — catch bugs, share patterns, onboard juniors.\n**Isn't:** Style war, ego battle, or rubber-stamp before merge.\n\n### What reviewers check\n\n| Area | Questions |\n|------|-----------|\n| **Correctness** | Edge cases? Off-by-one? Race conditions? |\n| **Tests** | New behavior covered? Regression risk? |\n| **Readability** | Can a new teammate follow this in 6 months? |\n| **Security** | XSS, secrets, auth checks, input validation? |\n| **Performance** | Unnecessary re-renders? N+1 fetches? |\n| **a11y** | Keyboard, labels, focus, contrast? |\n| **API contract** | Breaking changes documented? |\n\n### Comment quality spectrum\n\n```\nBad:  \"this is wrong\"\nOK:   \"consider extracting this hook\"\nGood: \"Could we memoize this filter? List has 2k items — re-filters every parent render. useMemo on line 34 would help.\"\n\nGreat: \"Security: user input flows to innerHTML on line 89. Use textContent or DOMPurify.\"\n```\n\n### Review etiquette\n\n- **Ask questions** — \"What happens if API returns empty array?\"\n- **Suggest, don't demand** — unless security/blocker\n- **Praise good patterns** — reinforces team standards\n- **Nit vs blocker** — label nits explicitly, don't block merge",
    "whyUse": "**Code Review Best Practices** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Code Review Best Practices when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Read PR description",
        "body": "Understand what and why before code."
      },
      {
        "title": "Pull branch locally",
        "body": "npm run dev — click through the feature."
      },
      {
        "title": "Top-down then line-by-line",
        "body": "Architecture first, then details."
      },
      {
        "title": "Leave actionable comments",
        "body": "Specific line, suggest fix, explain why."
      },
      {
        "title": "Approve or request changes",
        "body": "Blockers vs nits — be clear which is which."
      }
    ],
    "example": "```\nPR: feat: add infinite scroll to feed\n\nReview comment:\n\"Nice use of Intersection Observer for sentinel. One concern: fetchNextPage\nhas no guard against duplicate in-flight requests — rapid scroll could fire\ntwo fetches with same cursor. Consider an isFetchingNextPage check before\ncalling fetchNextPage (TanStack Query exposes this).\"\n\nApproval: Approve with comment (non-blocking suggestion)\n```",
    "realWorld": "Open source requires maintainer approval. Staff engineers review architecture in design docs before code.",
    "commonMistakes": "1. **Style-only nitpicks** — automate with ESLint/Prettier\n2. **Rubber-stamp approve** — defeats purpose\n3. **Taking feedback personally** — review the code, not you\n4. **Giant PRs** — impossible to review well\n5. **Bikeshedding** — debating variable names for 20 comments",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Code Review Best Practices by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Code Review Best Practices example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Code Review Best Practices: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Code Review Best Practices to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Good review comment is…",
        "options": [
          "Vague insult",
          "Specific and actionable",
          "Empty approve",
          "Only emoji"
        ],
        "answer": 1
      },
      {
        "question": "Reviewers should check…",
        "options": [
          "Only colors",
          "Correctness and security",
          "Git commit age",
          "Font choice"
        ],
        "answer": 1
      },
      {
        "question": "PR description should explain…",
        "options": [
          "Lunch menu",
          "What and why",
          "Nothing",
          "SQL schema"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "system-design-frontend",
    "title": "Frontend System Design",
    "track": "extras",
    "level": "advanced",
    "order": 13,
    "estimatedMinutes": 58,
    "summary": "Frontend system design is how you architect an entire user-facing feature — not one component. This 45–60 minute lesson walks two full mock interviews (social feed + autocomplete), teaches state layers, data flow, performance, and trade-offs so you can explain your thinking like a senior engineer.",
    "objectives": [
      "Lead a system design discussion by clarifying requirements before drawing boxes",
      "Split state into URL, server cache, and UI layers with concrete examples",
      "Draw component trees and explain data flow from API to pixels",
      "Discuss performance, accessibility, and error handling as first-class requirements",
      "Compare trade-offs (SSR vs CSR, optimistic UI, pagination) with reasoning",
      "Complete a timed mock interview using the 6-step framework"
    ],
    "whatIs": "### Component design vs system design\n\n| Level | Question | Example |\n|-------|----------|---------|\n| **Component** | How do I build one button? | Props, variants, a11y |\n| **Feature** | How does checkout work end-to-end? | Cart state, API, errors, loading |\n| **System design** | How does the whole product surface scale? | Feed for 10M users, real-time, offline |\n\nYou are **not writing code** in the interview. You are **thinking out loud** like an architect: clarify → structure → data → edge cases → trade-offs → summarize.\n\n---\n\n### What interviewers score (rubric)\n\n| Dimension | Strong signal | Weak signal |\n|-----------|---------------|-------------|\n| Requirements | 5+ clarifying questions, scoped MVP | Jumps to React components |\n| Structure | Page → containers → presentational | Flat list of files |\n| State | URL / server / UI split with examples | \"We'll use Redux for everything\" |\n| Data flow | Walks one user action end-to-end | Only lists GET endpoints |\n| Scale | Virtualization, pagination, caching | Ignores until asked |\n| Quality | Mentions a11y, perf, errors early | Happy path only |\n| Trade-offs | \"I'd start simple because…\" | Buzzwords without why |\n\n**Typical prompts:** Instagram feed, Twitter timeline, autocomplete search, e-commerce product page, collaborative editor, notification center.\n\n---\n\n### The 6-step framework (memorize this)\n\n```\nStep 1 — Clarify requirements (5–10 min)\nStep 2 — Component architecture (10 min)\nStep 3 — State layers (10 min)      ← most candidates fail here\nStep 4 — API & data flow (10 min)\nStep 5 — Perf, a11y, edge cases (8 min)\nStep 6 — Trade-offs & summary (5 min)\n```\n\nIf you only draw a component tree → fail.\nIf you only list technologies → fail.\n**Connect every choice to a user problem.**\n\n---\n\n### Step 1 — Clarify requirements (never skip)\n\nInterviewers **intentionally** give vague prompts. Your first minutes are questions.\n\n**Prompt:** \"Design a social media feed like Instagram.\"\n\n| Category | Questions to ask |\n|----------|------------------|\n| Scope | Mobile web only? Desktop? Post creation or read-only? |\n| Users | Logged-in only? Public explore? |\n| Scale | Posts per user? Global feed or chronological? |\n| Features | Likes, comments, stories, ads, video autoplay? |\n| Constraints | SEO? Offline? Real-time? Accessibility level? |\n\n**State MVP aloud:**\n\n> \"I'll design a **logged-in home feed**: infinite scroll of image/text posts, like button, pull-to-refresh on mobile, skeleton loading. I'll defer stories, ads, and DMs.\"\n\nThis shows **product sense** — you scope instead of boiling the ocean.\n\n---\n\n### Step 2 — Component architecture\n\nDraw top-down. **Page** owns data fetching; **children** mostly display.\n\n```\nFeedPage (route /feed)\n├── FeedHeader (title, refresh)\n├── FeedList\n│   ├── VirtualList          ← perf: render visible rows only\n│   │   └── PostCard (memo)  ← avoid re-render all cards\n│   │       ├── PostAuthor\n│   │       ├── PostImage (lazy)\n│   │       ├── PostActions (like, comment)\n│   │       └── PostCaption\n│   ├── FeedSkeleton\n│   ├── FeedEmpty\n│   └── FeedError (retry)\n└── ErrorBoundary\n```\n\n**Container vs presentational:**\n- **FeedPage** — `useInfiniteQuery`, cursor, error state\n- **PostCard** — receives `post` prop, calls `onLike(id)` — no direct fetch\n\n**Say aloud:** \"I keep data hooks high so PostCard stays pure and testable.\"\n\n---\n\n### Step 3 — State layers (the heart of frontend design)\n\n**Do not put everything in one global store.** Split by *kind* of state:\n\n| Layer | What | Tools | Feed example |\n|-------|------|-------|--------------|\n| **URL** | Shareable, bookmarkable | searchParams, router | `?tag=travel` |\n| **Server** | API data, cached, stale | TanStack Query, SWR | posts[], like counts |\n| **UI** | Ephemeral, local | useState, Zustand | modal open, hover |\n\n**Server state rules:**\n- Source of truth is the **server** — cache is a copy\n- Stale → **invalidation** or **optimistic updates**\n- Lists → `useInfiniteQuery` with cursor pagination\n\n**UI state rules:**\n- OK to lose on refresh → UI state\n- Another tab needs it → URL or server\n\n**Anti-pattern:** `posts[]` in Zustand + manual sync after every fetch.\n**Good:** TanStack Query owns posts; Zustand only `isComposeOpen`.\n\n---\n\n### Step 4 — API design and data flow\n\nWalk **one read** and **one write** through the system.\n\n**Read — initial load:**\n```\nGET /api/feed?cursor=null&limit=20\n→ 200 { posts: [...], nextCursor: \"abc\" }\n```\n\n1. FeedPage mounts → `useInfiniteQuery` fetches page 1\n2. Cache key `['feed', listType]`\n3. VirtualList renders ~15 visible PostCards\n4. Scroll near bottom → fetch with `cursor=abc`\n5. Append to cache — no full reload\n\n**Write — like (optimistic UI):**\n1. Tap like → **immediately** filled heart\n2. `POST /api/posts/:id/like` in background\n3. Success → confirm cache; failure → rollback + toast\n\n**Pagination trade-off:**\n- **Offset** — simple; duplicates/skips when data changes\n- **Cursor** — preferred for Instagram-style feeds\n\n---\n\n### Step 5 — Performance, a11y, edge cases\n\n**Performance (proactive):**\n- Virtualize 10k posts — DOM can't hold all nodes\n- `loading=\"lazy\"` on below-fold images\n- `React.memo(PostCard)` when parent re-renders often\n- Prefetch next page before user hits bottom\n\n**Accessibility:**\n- Feed as `<ul>` or `role=\"feed\"`\n- Like button `aria-pressed`\n- Skeleton `aria-busy`\n- Keyboard between posts\n\n**Edge cases matrix:**\n\n| State | UI | Behavior |\n|-------|-----|----------|\n| Loading | Skeleton | No flash of empty |\n| Empty | Illustration + CTA | \"Follow people\" |\n| Error | Message + Retry | Exponential backoff |\n| Offline | Banner | Cached feed + queue likes |\n| Stale | Background refetch | Refetch on window focus |\n\n---\n\n### Step 6 — Trade-offs interviewers want\n\n| Decision | Option A | Option B | When to pick |\n|----------|----------|----------|--------------|\n| Rendering | SSR/SSG | CSR | SEO public pages vs personalized feed |\n| State | Global Redux | TanStack Query | API data → query library |\n| Real-time | WebSocket | Polling | Comments live vs feed ranking |\n| Optimistic UI | Immediate update | Wait for server | Likes yes; payments no |\n\n**Closing script (30 seconds):**\n> \"FeedPage owns infinite query with cursor pagination. Server state in TanStack Query, UI modals in local state. VirtualList for perf. Optimistic likes with rollback. Skeleton/error/empty components for every state.\"\n\n---\n\n### Mock interview #2 — Autocomplete / Typeahead\n\n**Prompt:** \"Design search autocomplete like Google or GitHub.\"\n\n**Clarifying questions:**\n- Debounce delay? Min chars before search?\n- Recent searches? Trending?\n- Keyboard nav (arrows, enter, escape)?\n- Mobile vs desktop?\n\n**MVP scope:**\n> \"Debounced search after 2 chars, 300ms delay, keyboard navigable dropdown, recent searches in localStorage, API returns top 8 suggestions.\"\n\n**Component tree:**\n```\nSearchPage\n├── SearchInput (controlled value, debounced query)\n├── SuggestionsDropdown\n│   ├── RecentSearches (localStorage)\n│   ├── SuggestionList (keyboard roving tabindex)\n│   │   └── SuggestionItem (highlighted state)\n│   ├── SuggestionsSkeleton\n│   └── SuggestionsEmpty\n└── SearchResults (full results page — optional)\n```\n\n**State split:**\n| Piece | Layer | Why |\n|-------|-------|-----|\n| `?q=react` | URL | Shareable search |\n| API suggestions | Server (useQuery) | Cached per query key |\n| highlightedIndex | UI | Lost on refresh OK |\n| recentSearches | UI (localStorage) | Client-only preference |\n| isOpen | UI | Dropdown visibility |\n\n**API:**\n```\nGET /api/search/suggest?q=rea&limit=8\n→ { suggestions: [{ id, label, type }] }\n```\n\n**Debounced fetch:**\n```javascript\nconst debouncedQ = useDeferredValue(query); // or useDebouncedValue\nconst { data, isFetching } = useQuery({\n  queryKey: ['suggest', debouncedQ],\n  queryFn: () => fetchSuggestions(debouncedQ),\n  enabled: debouncedQ.length >= 2,\n  staleTime: 30_000,\n});\n```\n\n**Race condition — say this aloud:**\n> \"If user types 're' then 'react', older 're' response might arrive after 'react'. I cancel in-flight requests with AbortController or ignore stale query keys.\"\n\n**a11y:**\n- `role=\"combobox\"` + `aria-expanded` + `aria-activedescendant`\n- Arrow keys move highlight; Enter selects; Escape closes\n\n**Trade-off:** Client-side filter of cached list vs server suggest — server for large catalogs.",
    "whyUse": "Senior and staff frontend roles at Meta, Google, Airbnb, Stripe include **system design rounds** — separate from live coding.\n\n**At work:**\n- RFC before large feature rewrites\n- Architecture review with backend on API contracts\n- Code review — spotting server data wrongly in global Redux\n\nDifference between **\"I know React\"** and **\"I can ship a feature reliably at scale.\"**",
    "whenToUse": "**Use this framework when:**\n- Senior/staff frontend interviews (45–60 min)\n- RFC / design doc before feed rewrite, search overhaul\n- Refactoring unmaintainable god components\n\n**Skip for:** single button, typo fix, copy-paste from design system.\n\n**Rule:** New API + multiple UI states + list performance → system design thinking.",
    "steps": [
      {
        "title": "Step 1 — Clarify (5–10 min)",
        "body": "Never assume. Ask scope, users, scale, features, constraints. State MVP aloud in one sentence. Interviewers reward product sense."
      },
      {
        "title": "Step 2 — Component tree (10 min)",
        "body": "Page owns fetch. Containers vs presentational. Name loading/error/empty components explicitly. Say why hooks live high in tree."
      },
      {
        "title": "Step 3 — State layers (10 min)",
        "body": "Table every state piece: URL / server / UI. Never dump API data in global store. TanStack Query for server, useState/Zustand for UI only."
      },
      {
        "title": "Step 4 — API & one user action (10 min)",
        "body": "Define endpoints. Walk like button or search keystroke end-to-end. Mention optimistic UI and cache invalidation."
      },
      {
        "title": "Step 5 — Perf, a11y, edges (8 min)",
        "body": "Virtualize, lazy images, memo. aria-* for interactive lists. Matrix: loading, empty, error, offline, stale."
      },
      {
        "title": "Step 6 — Trade-offs + close (5 min)",
        "body": "SSR vs CSR, cursor vs offset, WebSocket vs poll. 30-second summary. \"I'd start simple, measure, add complexity when needed.\""
      }
    ],
    "example": "### Full walkthrough — Twitter/X timeline\n\n**Requirements (after Q&A):** Logged-in timeline, tweets with media, infinite scroll, like/retweet, compose modal.\n\n**Component tree:**\n```\nTimelinePage\n├── useInfiniteQuery(['timeline', listType], fetchPage)\n├── ComposeTweetButton → modal (UI: useState)\n├── TimelineVirtualList\n│   └── TweetCard (memo)\n│       ├── TweetBody\n│       ├── TweetMedia (lazy)\n│       └── TweetActions\n├── TimelineSkeleton\n└── NewTweetsBanner (\"3 new\" → refetch)\n```\n\n**State split:**\n```javascript\n// SERVER — TanStack Query\nconst { data, fetchNextPage, isLoading, isError, refetch } =\n  useInfiniteQuery({\n    queryKey: ['timeline', listType],\n    queryFn: ({ pageParam }) => fetchTimeline(pageParam),\n    getNextPageParam: (last) => last.nextCursor,\n  });\n\n// UI — local\nconst [composeOpen, setComposeOpen] = useState(false);\n\n// URL — filter\nconst listType = searchParams.get('list') ?? 'for-you';\n```\n\n**Optimistic like:**\n```javascript\nconst likeMutation = useMutation({\n  mutationFn: (id) => api.like(id),\n  onMutate: async (id) => {\n    await queryClient.cancelQueries({ queryKey: ['timeline'] });\n    const previous = queryClient.getQueryData(['timeline']);\n    queryClient.setQueryData(['timeline'], (old) => optimisticLike(old, id));\n    return { previous };\n  },\n  onError: (err, id, context) => {\n    queryClient.setQueryData(['timeline'], context.previous);\n    toast.error('Like failed');\n  },\n});\n```\n\n**Say while drawing:** \"Query key includes listType so For You and Following don't share cache.\"",
    "realWorld": "| Context | Application |\n|---------|-------------|\n| Meta E5+ | Dedicated frontend system design loop |\n| Airbnb | Search — autocomplete + filters + map sync |\n| Stripe Dashboard | Heavy tables, real-time balance, error boundaries |\n| Your team | RFC before checkout rewrite — problem, goals, diagram, API, risks |\n\nStaff engineers write **1–2 page design docs**: problem, non-goals, architecture, API contracts, rollout. The interview is a compressed version spoken aloud.",
    "commonMistakes": "1. **Jumping to React code** — requirements and diagrams first\n2. **One giant global store** — stale data, unnecessary re-renders\n3. **Ignoring non-functional reqs** — mention perf, a11y, mobile early\n4. **Buzzwords without trade-offs** — \"GraphQL + micro-frontends\" without why\n5. **No edge cases** — always: loading, error, empty, offline\n6. **No cache invalidation** — user posts → timeline must update\n7. **Over-engineering** — K8s for todo app; match stated scale",
    "tryIt": "### Timed practice (40 min, no code)\n\n**Prompt:** Design a todo app with REST API sync: add, complete, delete, filter (all/active/done).\n\n**Deliverables:**\n1. Five clarifying questions\n2. Component tree (8+ components)\n3. State table — URL / server / UI for each piece\n4. Two API endpoints (method, path, shape)\n5. Three edge cases + UI handling\n6. One trade-off explained aloud (optimistic complete vs wait)\n\n**Self-check:**\n- [ ] Another dev could build from your diagram\n- [ ] Server state not duplicated in global store\n- [ ] Named Skeleton/Error/Empty components\n- [ ] You explained *why*, not just *what*",
    "quiz": [
      {
        "question": "System design interviews should start with…",
        "options": [
          "Writing React code",
          "Clarifying requirements and scope",
          "Choosing a database brand",
          "CSS framework"
        ],
        "answer": 1
      },
      {
        "question": "Posts from GET /api/feed belong in…",
        "options": [
          "URL state only",
          "Server cache (e.g. TanStack Query)",
          "CSS variables",
          "sessionStorage only"
        ],
        "answer": 1
      },
      {
        "question": "Virtualize a list when…",
        "options": [
          "You have 5 items",
          "Thousands of items hurt DOM performance",
          "You use TypeScript",
          "You need dark mode"
        ],
        "answer": 1
      },
      {
        "question": "Optimistic UI means…",
        "options": [
          "Never calling API",
          "Update UI immediately, rollback if API fails",
          "Server-only rendering",
          "Disable errors"
        ],
        "answer": 1
      },
      {
        "question": "isComposeOpen modal flag lives in…",
        "options": [
          "Server cache",
          "UI/local state",
          "CDN",
          "SQL database"
        ],
        "answer": 1
      }
    ],
    "playground": "none"
  },
  {
    "slug": "interview-prep",
    "title": "Frontend Interview Prep",
    "track": "extras",
    "level": "advanced",
    "order": 14,
    "estimatedMinutes": 44,
    "summary": "Technical interviews test fundamentals under pressure — not just portfolio polish. This lesson structures JS/CSS/React prep, live coding practice, behavioral STAR stories, and mock interview habits.",
    "objectives": [
      "Prepare JavaScript fundamentals: closures, event loop, promises",
      "Practice React patterns: hooks, keys, state design",
      "Use STAR method for behavioral questions",
      "Run mock interviews with think-aloud coding"
    ],
    "whatIs": "### Interview loop anatomy\n\n| Round | Tests | Prep |\n|-------|-------|------|\n| Recruiter | Fit, salary, timeline | Research company |\n| Technical phone | JS fundamentals, easy coding | LeetCode easy, explain aloud |\n| Live coding | Build UI component | Tabs, autocomplete, timer |\n| System design | Frontend architecture | This track's system design lesson |\n| Behavioral | Collaboration, conflict | STAR stories |\n| Hiring manager | Motivation, questions | Ask about team, on-call |\n\n### Technical topics (mid-level)\n\n**JavaScript:** closures, `this`, event loop, promises/async, prototypes, map/filter/reduce\n**CSS:** Flexbox, Grid, specificity, responsive, container queries\n**React:** hooks rules, keys, lifting state, useMemo when, error boundaries\n**TypeScript:** interfaces vs types, generics basics, narrowing\n\n### Live coding tips\n\n```\n1. Repeat problem back — confirm understanding\n2. Ask constraints — data size, browser support?\n3. Think aloud — silence kills interviews\n4. Start simple — working solution first, optimize second\n5. Test edge cases — empty array, loading, error\n```\n\n### STAR for behavioral\n\n| Letter | Meaning | Example |\n|--------|---------|---------|\n| **S** | Situation | Production checkout broke |\n| **T** | Task | Fix before Black Friday |\n| **A** | Action | Bisected commit, added regression test |\n| **R** | Result | Zero incidents launch, 40% faster checkout |\n\nPrepare 3 stories: success, conflict, failure/learning.",
    "whyUse": "**Frontend Interview Prep** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Frontend Interview Prep when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Review DevLearn tracks",
        "body": "JS + TS + React deep — fundamentals first."
      },
      {
        "title": "LeetCode easy JS",
        "body": "Arrays, strings, hash maps — 2 problems/week."
      },
      {
        "title": "Build components live",
        "body": "Timer, tabs, autocomplete without copy-paste."
      },
      {
        "title": "STAR stories",
        "body": "3 projects, 2 conflicts, 1 failure — written outlines."
      },
      {
        "title": "Mock with peer",
        "body": "Pramp, interviewing.io, or study buddy."
      }
    ],
    "example": "**Question:** \"Tell me about a bug you fixed in production.\"\n\n**STAR answer:**\n\"S (**Situation**): Our SaaS dashboard showed stale revenue numbers after currency switch.\nT (**Task**): I owned the frontend fix before quarterly board demo.\nA (**Action**): Reproduced with staging data, found TanStack Query cache key missing currency param. Added currency to queryKey, wrote test, coordinated with backend on API contract.\nR (**Result**): Numbers correct within 4 hours. Added cache key lint rule. Demo went smoothly.\"",
    "realWorld": "Most mid-level loops: 1 recruiter, 1 HR, 2 technical, 1 system design, 1 hiring manager. FAANG adds more rounds.",
    "commonMistakes": "1. **Only CRUD portfolio** — no depth to discuss\n2. **Silent coding** — interviewer can't help if stuck\n3. **Skipping behavioral** — 50% of signal at many companies\n4. **No questions for interviewer** — shows lack of curiosity\n5. **Cramming night before** — spaced practice wins",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Frontend Interview Prep by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Frontend Interview Prep example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Frontend Interview Prep: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Frontend Interview Prep to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "STAR stands for…",
        "options": [
          "Style Tag Attribute Rule",
          "Situation Task Action Result",
          "SQL Table",
          "CSS Grid"
        ],
        "answer": 1
      },
      {
        "question": "Event loop tests…",
        "options": [
          "CSS specificity",
          "Async JavaScript understanding",
          "HTML semantics",
          "Git merge"
        ],
        "answer": 1
      },
      {
        "question": "Live coding needs…",
        "options": [
          "Complete silence",
          "Think-aloud communication",
          "Copy-paste only",
          "Skip edge cases"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "portfolio-pro",
    "title": "Portfolio That Gets Hired",
    "track": "extras",
    "level": "advanced",
    "order": 15,
    "estimatedMinutes": 42,
    "summary": "A hiring-grade portfolio proves you can ship — not just complete tutorials. This lesson covers project selection, case studies with metrics, deployment, and the 30-second recruiter scan.",
    "objectives": [
      "Choose 3 strong projects instead of 10 weak ones",
      "Write case studies with problem, approach, and impact metrics",
      "Deploy on custom domain with polished README",
      "Optimize layout for recruiter 30-second scan"
    ],
    "whatIs": "### The 30-second recruiter scan\n\nRecruiters open 50+ portfolios/day. You have **30 seconds**:\n\n```\n✓ Name + role clear (\"Frontend Developer\")\n✓ 3 projects with LIVE links (not broken)\n✓ GitHub with README screenshots\n✓ Tech stack visible\n✓ Contact / LinkedIn / email\n✗ 20 half-finished repos\n✗ Lorem ipsum\n✗ \"Coming soon\" deploy links\n```\n\n### Case study structure (not just screenshots)\n\n```markdown\n## Weather Dashboard\n\n**Problem:** Users need fast, accessible weather without account signup.\n**Approach:** Next.js App Router, TanStack Query cache, offline-first service worker.\n**Stack:** Next.js 15, TypeScript, OpenWeather API, Tailwind\n**Impact:** Lighthouse 96 perf, WCAG AA, sub-200ms INP on 3G\n**Links:** [Live](https://...) | [GitHub](https://...)\n```\n\n### Project selection matrix\n\n| Project | Shows |\n|---------|-------|\n| Dashboard + auth | Full-stack thinking, protected routes |\n| API-heavy app | fetch patterns, error states, loading |\n| Design-polished marketing site | CSS, responsive, a11y, perf |\n\n**3 projects > 10 todos.** One memorable project beats nine forgettable ones.",
    "whyUse": "**Portfolio That Gets Hired** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Portfolio That Gets Hired when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Pick 3 projects",
        "body": "Different skills: API, auth, design polish."
      },
      {
        "title": "Live deploy",
        "body": "Vercel + custom domain (yourname.dev)."
      },
      {
        "title": "README per repo",
        "body": "Setup, stack, screenshots, architecture diagram."
      },
      {
        "title": "Case study page",
        "body": "Problem → approach → metrics on portfolio site."
      },
      {
        "title": "Polish details",
        "body": "Real copy, mobile layout, favicon, OG image."
      }
    ],
    "example": "```markdown\n# E-Commerce Admin Dashboard\n\n![dashboard screenshot](./docs/screenshot.png)\n\n## Highlights\n- Role-based auth (admin vs viewer)\n- Virtualized product table (10k SKUs)\n- Real-time inventory via WebSocket\n- 95 Lighthouse performance score\n\n## Tech\nNext.js · TypeScript · Prisma · TanStack Query · Tailwind\n\n## Run locally\nnpm ci && cp .env.example .env.local && npm run dev\n```",
    "realWorld": "Hired candidates often have 1 project recruiters mention in debrief. Staff portfolios include writing and talks.",
    "commonMistakes": "1. **10 half-finished repos**\n2. **Broken deploy links** — test monthly\n3. **No mobile layout**\n4. **Tutorial clone without customization**\n5. **No README** — interviewer can't run your code",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Portfolio That Gets Hired by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Portfolio That Gets Hired example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Portfolio That Gets Hired: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Portfolio That Gets Hired to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Ideal project count…",
        "options": [
          "20 unfinished",
          "3 polished",
          "0 projects",
          "1 sentence"
        ],
        "answer": 1
      },
      {
        "question": "Case studies need…",
        "options": [
          "Only emoji",
          "Problem, solution, impact",
          "Lorem ipsum",
          "No links"
        ],
        "answer": 1
      },
      {
        "question": "Recruiter first scan…",
        "options": [
          "About 30 seconds",
          "3 hours",
          "Never happens",
          "CSS only"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "agile-delivery",
    "title": "Agile & Shipping Software",
    "track": "extras",
    "level": "intermediate",
    "order": 16,
    "estimatedMinutes": 36,
    "summary": "Pro teams ship in sprints with tickets, standups, and definition of done — not endless coding in isolation. This lesson teaches agile vocabulary, good tickets, estimation, and blocker communication.",
    "objectives": [
      "Understand sprint, standup, retro, and definition of done",
      "Write user stories with acceptance criteria",
      "Estimate and break down work realistically",
      "Flag blockers early in standup"
    ],
    "whatIs": "### Scrum basics (what you'll hear day one)\n\n| Ceremony | Frequency | Purpose |\n|----------|-----------|---------|\n| **Sprint** | 1–2 weeks | Fixed iteration, shippable increment |\n| **Standup** | Daily 15 min | Yesterday, today, blockers |\n| **Planning** | Sprint start | Pick tickets, estimate |\n| **Retro** | Sprint end | What improved next sprint |\n| **Review/Demo** | Sprint end | Show working software |\n\n### Definition of Done (DoD)\n\nFeature is **done** when:\n- Code merged to main\n- Tests pass / CI green\n- Code reviewed and approved\n- Deployed to staging (or prod)\n- Acceptance criteria met\n- Docs updated if needed\n\n### Good ticket anatomy\n\n```\nTitle: User can reset password via email\n\nUser story:\nAs a user I forgot my password so I can regain access to my account.\n\nAcceptance criteria:\n- [ ] \"Forgot password\" link on login page\n- [ ] Email sent within 60 seconds\n- [ ] Reset link expires in 1 hour\n- [ ] Error shown for invalid/expired link\n- [ ] Password strength validation on reset form\n\nDesign: [Figma link]\nEstimate: 3 points\n```",
    "whyUse": "**Agile & Shipping Software** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Agile & Shipping Software when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Read ticket fully",
        "body": "Acceptance criteria before writing code."
      },
      {
        "title": "Break down work",
        "body": "Subtasks if estimate > 2 days."
      },
      {
        "title": "Update status",
        "body": "In Progress → In Review → Done."
      },
      {
        "title": "Flag blockers early",
        "body": "Don't spin 3 days silent — ask in standup."
      },
      {
        "title": "Demo at sprint end",
        "body": "Show working software, not slides."
      }
    ],
    "example": "```\nTicket: Dark mode toggle\n\nAC:\n- [ ] Toggle in settings persists to localStorage\n- [ ] Respects system prefers-color-scheme on first visit\n- [ ] No flash of wrong theme on page load\n- [ ] WCAG AA contrast in both modes\n```",
    "realWorld": "Linear, Jira, Asana at virtually every tech company. Kanban teams skip sprints but keep tickets and DoD.",
    "commonMistakes": "1. **Coding without reading AC** — rebuild wrong thing\n2. **Giant tickets** — \"Build entire checkout\" as one item\n3. **Missing standup blockers** — manager can't help if unaware\n4. **Moving ticket to Done before review**\n5. **Scope creep mid-sprint** without replanning",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Agile & Shipping Software by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Agile & Shipping Software example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Agile & Shipping Software: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Agile & Shipping Software to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Definition of Done includes…",
        "options": [
          "Only started code",
          "Tested, reviewed, merged",
          "CSS color pick",
          "Nothing"
        ],
        "answer": 1
      },
      {
        "question": "Standup is for…",
        "options": [
          "Hour-long architecture debate",
          "Quick sync on blockers",
          "Salary negotiation",
          "Lunch orders"
        ],
        "answer": 1
      },
      {
        "question": "Acceptance criteria define…",
        "options": [
          "Font family",
          "When feature is complete",
          "Git version",
          "npm registry"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "monitoring-observability",
    "title": "Monitoring & Error Tracking",
    "track": "extras",
    "level": "advanced",
    "order": 17,
    "estimatedMinutes": 40,
    "summary": "Production apps break in ways you never see locally. This lesson covers Sentry setup, error boundaries, breadcrumbs, alerts, and the observability basics every frontend engineer should know.",
    "objectives": [
      "Set up Sentry for React/Next.js",
      "Read error breadcrumbs and user context",
      "Distinguish error tracking from analytics",
      "Respond to production incident basics"
    ],
    "whatIs": "### Observability triad\n\n| Pillar | Frontend examples |\n|--------|-------------------|\n| **Logs** | console (dev), structured server logs |\n| **Metrics** | Error rate, LCP/INP RUM, API failure % |\n| **Traces** | Distributed tracing (advanced) |\n\n### Sentry — error tracking\n\n```javascript\nimport * as Sentry from '@sentry/nextjs';\n\nSentry.init({\n  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,\n  tracesSampleRate: 0.1,\n  environment: process.env.NEXT_PUBLIC_APP_ENV,\n});\n```\n\nCaptures:\n- Unhandled exceptions\n- React error boundary crashes\n- Breadcrumbs (clicks, navigation before error)\n- User context (id, email — if set)\n- Release version + source maps\n\n### Error boundary\n\n```jsx\n<ErrorBoundary\n  fallback={<ErrorPage />}\n  onError={(error, info) => Sentry.captureException(error, { extra: info })}\n>\n  <App />\n</ErrorBoundary>\n```\n\n### Error tracking vs analytics\n\n| Tool | Purpose |\n|------|---------|\n| Sentry | Crashes, exceptions, stack traces |\n| Vercel Analytics / GA | Page views, Web Vitals, funnels |\n| LogRocket | Session replay (privacy considerations) |\n\nDon't conflate — Sentry is not your marketing analytics.",
    "whyUse": "**Monitoring & Error Tracking** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Monitoring & Error Tracking when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Install Sentry",
        "body": "@sentry/nextjs — wizard sets config."
      },
      {
        "title": "Error boundaries",
        "body": "Wrap app sections — report component crashes."
      },
      {
        "title": "Upload source maps",
        "body": "CI step — readable stack traces in prod."
      },
      {
        "title": "Alert rules",
        "body": "Error spike → Slack/PagerDuty notification."
      },
      {
        "title": "Triage events",
        "body": "User agent, URL, breadcrumbs → reproduce."
      }
    ],
    "example": "```javascript\n// Add context before risky operation\nSentry.setUser({ id: user.id, email: user.email });\n\ntry {\n  await checkout(cart);\n} catch (error) {\n  Sentry.captureException(error, {\n    tags: { feature: 'checkout' },\n    extra: { cartId: cart.id, itemCount: cart.items.length },\n  });\n  throw error;\n}\n```",
    "realWorld": "Datadog, Sentry, LogRocket at scale. Vercel Analytics for Web Vitals. PagerDuty for on-call rotation.",
    "commonMistakes": "1. **No production monitoring**\n2. **console.log only** — lost after user closes tab\n3. **Empty catch blocks** — swallowing errors\n4. **No source maps** — unreadable minified stacks\n5. **Alert fatigue** — too many noisy alerts ignored",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Monitoring & Error Tracking by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Monitoring & Error Tracking example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Monitoring & Error Tracking: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Monitoring & Error Tracking to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Sentry captures…",
        "options": [
          "CSS files",
          "Runtime errors and crashes",
          "Git commits only",
          "Font licenses"
        ],
        "answer": 1
      },
      {
        "question": "Source maps in prod…",
        "options": [
          "Useless",
          "Decode minified stacks to original code",
          "Delete the app",
          "Run SQL"
        ],
        "answer": 1
      },
      {
        "question": "Breadcrumbs show…",
        "options": [
          "Only colors",
          "User actions before the error",
          "Salary data",
          "npm version only"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  },
  {
    "slug": "pro-career-path",
    "title": "Pro Career Roadmap",
    "track": "extras",
    "level": "advanced",
    "order": 18,
    "estimatedMinutes": 40,
    "summary": "Completing lessons is not the finish line — it's the foundation. This lesson maps junior → mid → senior expectations, a 6–12 month plan, and habits for continuous growth after DevLearn.",
    "objectives": [
      "Map junior, mid, and senior frontend expectations",
      "Plan 6–12 month learning and job search schedule",
      "Build habits for continuous growth beyond tutorials",
      "Choose specialization path intentionally"
    ],
    "whatIs": "### Level expectations\n\n| Level | Technical | Soft skills |\n|-------|-------------|-------------|\n| **Junior** | Ship features with guidance, Git/PR basics, debug with help | Ask questions, learn codebase |\n| **Mid** | Own features end-to-end, code review, mentor juniors | System thinking, estimate work |\n| **Senior** | Architecture, cross-team RFCs, reliability | Hiring, business trade-offs, lead incidents |\n| **Staff** | Multi-team technical direction, standards | Influence without authority |\n\n### After DevLearn — realistic roadmap\n\n```\nMonth 1–2: Portfolio site + one API-heavy app (weather, dashboard)\nMonth 3:     Auth project (NextAuth/Supabase) — deployed case study\nMonth 4:     Interview prep + 10 quality applications/week\nMonth 5–6:   First job → absorb codebase, ship small PRs\nMonth 6–12:  Specialize (performance, a11y, full-stack)\n```\n\n### Specialization paths (pick one after fundamentals)\n\n| Path | Deep skills | Roles |\n|------|-------------|-------|\n| **React/FE** | Performance, design systems, system design | Frontend engineer |\n| **Full-stack** | Next.js, DB, auth, APIs | Full-stack, startup generalist |\n| **Platform/UI** | Design systems, Storybook, a11y | UI engineer |\n| **Mobile web** | PWA, responsive, touch, perf | Mobile-focused FE |\n\n### Habits that compound\n\n- **Build > tutorial** — one shipped project beats ten watched videos\n- **Write** — blog posts, READMEs, RFCs clarify thinking\n- **Network** — meetups, OSS contributions, LinkedIn presence\n- **Review code** — yours and others' — fastest learning loop",
    "whyUse": "**Pro Career Roadmap** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Pro Career Roadmap when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Finish core path",
        "body": "HTML → JS → TS → React/Angular — don't skip fundamentals."
      },
      {
        "title": "Complete Pro Projects",
        "body": "3 deployed case studies with metrics."
      },
      {
        "title": "Pro Skills track",
        "body": "CI, auth, performance, system design."
      },
      {
        "title": "Network consistently",
        "body": "1 post or comment/week, 1 meetup/month."
      },
      {
        "title": "Apply with quality",
        "body": "10 tailored applications/week when ready."
      }
    ],
    "example": "```\nPersonal 6-month plan — Example\n\nM1: Launch portfolio on yourname.dev (3 projects linked)\nM2: Weather app — Lighthouse 90+, case study written\nM3: Dashboard with auth — deploy, README, demo video\nM4: Mock interviews ×4, apply to 40 companies\nM5: (If hired) First production PR merged\nM6: Revisit specialization — performance course or OSS contrib\n```",
    "realWorld": "Most juniors land in 3–9 months with consistent projects + interview prep. Career is decades — specialization evolves.",
    "commonMistakes": "1. **Tutorial forever** — no deployed proof\n2. **Applying before ready** — burnout from rejection\n3. **No GitHub activity** — empty profile\n4. **Ignoring soft skills** — communication matters equally\n5. **Comparing to 10-year seniors** — focus on next level up",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for Pro Career Roadmap.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "Junior dev expected to…",
        "options": [
          "Design entire architecture solo",
          "Ship features with guidance",
          "Only watch videos",
          "Skip Git"
        ],
        "answer": 1
      },
      {
        "question": "After DevLearn you should…",
        "options": [
          "Stop learning entirely",
          "Build projects and apply",
          "Only read docs",
          "Avoid GitHub"
        ],
        "answer": 1
      },
      {
        "question": "Senior differs from mid in…",
        "options": [
          "Only syntax knowledge",
          "Architecture and leadership",
          "CSS only",
          "Less responsibility"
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
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "none"
  }
];
