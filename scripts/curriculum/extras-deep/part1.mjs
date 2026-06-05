import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Pro Developer Skills — full-depth chapters (part 1) */
export const EXTRAS_PART1 = {
  "rest-apis-json": deep(
    45,
    "REST APIs are how frontends load and save data. This lesson teaches HTTP resources, JSON format, fetch with async/await, and the loading/error pattern every dashboard uses.",
    [
      "Map CRUD operations to HTTP methods and URLs",
      "Read and write JSON payloads",
      "Fetch data with async/await and check res.ok",
      "Render API results into the DOM with error handling",
    ],
    {
      whatIs: `### REST = resources as URLs + HTTP verbs

| Method | Action | Example |
|--------|--------|---------|
| GET | Read | GET /api/users |
| GET | Read one | GET /api/users/42 |
| POST | Create | POST /api/users |
| PUT | Replace | PUT /api/users/42 |
| PATCH | Partial update | PATCH /api/users/42 |
| DELETE | Remove | DELETE /api/users/42 |

**JSON** — data format both sides understand:

\`\`\`json
{
  "id": 1,
  "name": "Alice",
  "role": "admin"
}
\`\`\`

### Frontend fetch pattern

\`\`\`javascript
async function loadUsers() {
  const res = await fetch("/api/users");
  if (!res.ok) throw new Error("HTTP " + res.status);
  const users = await res.json();
  return users;
}
\`\`\``,
      whyUse: "Every React/Angular app loads data from APIs. JSON is universal. REST conventions let teams agree without custom docs per endpoint.",
      whenToUse: "User lists, products, dashboards, form submit to server. Mobile apps hit same APIs.",
      steps: [
        { title: "Name resources as nouns", body: "/users not /getUsers — URLs are nouns, methods are verbs." },
        { title: "Parse JSON", body: "await res.json() — body is always a separate async step." },
        { title: "Check res.ok", body: "404/500 do not throw in fetch — you must check." },
        { title: "Render list", body: "map users to li elements in DOM." },
        { title: "TypeScript layer", body: "interface User { id: number; name: string } — next track." },
      ],
      example: `\`\`\`javascript
async function showUsers() {
  const list = document.getElementById("list");
  list.textContent = "Loading...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed");
    const users = await res.json();
    list.innerHTML = users.slice(0, 5)
      .map(u => "<li>" + u.name + "</li>").join("");
  } catch (e) {
    list.textContent = "Error: " + e.message;
  }
}
showUsers();
\`\`\``,
      realWorld: "Stripe API, GitHub API, Supabase REST, every SaaS admin panel.",
      commonMistakes: `1. **No error handling** — blank UI on failure
2. **Assuming fetch throws on 404**
3. **PUT for partial update** — use PATCH
4. **Sending JS object without JSON.stringify on POST**`,
      tryIt: `Fetch public users API. Show Loading, then 5 names, or error message. No page reload.`,
      quiz: quiz5([
        q("GET is for…", ["Creating data", "Reading data", "Deleting only", "CSS"], 1),
        q("JSON keys must use…", ["Single quotes", "Double quotes", "No quotes", "Semicolons"], 1),
        q("await res.json() parses…", ["HTML", "Response body as JavaScript object", "CSS file", "Headers only"], 1),
      ]),
    }
  ),

  "cors": deep(
    42,
    "CORS blocks browsers from reading cross-origin API responses unless the server allows it. This lesson explains why your fetch fails and the correct fixes — not hacks.",
    [
      "Define origin as protocol + domain + port",
      "Read CORS errors in browser console",
      "Explain server-side Access-Control-Allow-Origin fix",
      "Use dev proxy or same-origin API routes correctly",
    ],
    {
      whatIs: `### Same-origin policy

Browser **blocks JavaScript** from reading responses when:

\`\`\`
Frontend:  http://localhost:5173
API:       https://api.example.com
           ^ different origin
\`\`\`

**Origin** = protocol + host + port (all three must match).

### What you see

\`\`\`
Access to fetch at 'https://api.other.com' from origin 'http://localhost:3000'
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header
\`\`\`

### Correct fixes

| Fix | Who | When |
|-----|-----|------|
| Server sends CORS headers | Backend | Production |
| Next.js / Vite **proxy** | You in dev | Local dev |
| **Same-origin** API route | Full-stack | Best DX |

\`\`\`
// Server must send (example):
Access-Control-Allow-Origin: https://yourapp.com
\`\`\`

**You cannot fix CORS from fetch() options alone** — browser enforces server headers.`,
      whyUse: "Every junior's first API project hits CORS. Seniors know it's security + server config, not a fetch bug.",
      whenToUse: "SPA on localhost calling staging API. Third-party public APIs (some allow *, some don't).",
      steps: [
        { title: "Identify two origins", body: "Write frontend URL and API URL — compare all three parts." },
        { title: "Read console error", body: "Find Access-Control-Allow-Origin message." },
        { title: "Wrong fixes list", body: "CORS browser extension — dev hack only, not production." },
        { title: "Vite proxy concept", body: "/api → backend — browser sees same origin." },
        { title: "Next.js Route Handler", body: "Your API on same domain — no CORS for your own frontend." },
      ],
      example: `\`\`\`javascript
// This fails if api.other.com doesn't allow your origin:
fetch("https://api.other.com/data")
  .then(r => r.json())
  .catch(err => console.error(err));
// Network may show 200 but browser hides body from JS
\`\`\``,
      realWorld: "Public APIs document CORS policy. Next.js app router API routes avoid CORS for same app.",
      commonMistakes: `1. **Trying mode: 'no-cors'** — opaque response, can't read JSON
2. **API key in frontend to bypass** — security disaster
3. **Allow-Origin: * with credentials** — browser blocks
4. **Blaming fetch** — it's working; server headers missing`,
      tryIt: `Write in notes: origin of http://localhost:3000 and https://api.github.com. Are they same? What header does server need?`,
      quiz: quiz5([
        q("CORS enforced by…", ["Database", "Browser", "CSS", "Git"], 1),
        q("Correct production fix is usually…", ["Disable browser security", "Server CORS headers", "Delete JSON", "More CSS"], 1),
        q("Same origin requires same…", ["Git branch", "Protocol+domain+port", "Font", "User"], 1),
      ]),
    }
  ),

  "authentication": deep(
    55,
    "Authentication proves who the user is. This lesson covers sessions, JWTs, OAuth, secure storage, and the patterns pros use — without building crypto from scratch.",
    [
      "Compare session cookies vs JWT bearer tokens",
      "Explain OAuth social login flow at high level",
      "Know why httpOnly cookies beat localStorage for tokens",
      "Describe protected route check pattern",
    ],
    {
      whatIs: `### Three patterns

| Pattern | How it works | Common in |
|---------|--------------|-----------|
| **Session cookie** | Server stores session ID, httpOnly cookie | Traditional web apps |
| **JWT** | Signed token, sent in Authorization header or cookie | SPAs, APIs, microservices |
| **OAuth** | Login with Google/GitHub — delegate identity | SaaS signup |

\`\`\`
Login flow:
User submits credentials
  → Server validates
  → Server issues session OR JWT
  → Client sends cookie/header on each request
  → Server returns 401 if missing/invalid
\`\`\`

### JWT structure (conceptual)

\`\`\`
header.payload.signature
\`\`\`

Server signs payload — tampering breaks signature. **Never trust client-decoded JWT without server verify.**

### OAuth simplified

\`\`\`
Your app → redirect to Google
Google → user logs in
Google → redirect back with code
Your server → exchange code for tokens
Your server → creates your app session
\`\`\``,
      whyUse: "Dashboards, accounts, billing, personalization require auth. Security mistakes = data breaches.",
      whenToUse: "**Use libraries:** NextAuth, Auth0, Clerk, Supabase Auth, Firebase Auth. **Never** roll your own password hashing without expertise.",
      steps: [
        { title: "Session vs JWT table", body: "Draw which stores state server-side vs in token." },
        { title: "httpOnly cookie", body: "JS cannot read — XSS cannot steal easily." },
        { title: "localStorage risk", body: "XSS steals token — avoid for sensitive JWT." },
        { title: "Authorization header", body: "Bearer eyJhbG... on API requests." },
        { title: "Protected route", body: "No session → redirect /login." },
      ],
      example: `\`\`\`javascript
// Authenticated API call (cookie-based — credentials included)
fetch("/api/me", { credentials: "include" });

// JWT in header (when not using httpOnly cookie)
fetch("/api/me", {
  headers: { Authorization: "Bearer " + token },
});
\`\`\`

Production: prefer **httpOnly secure sameSite** cookies set by server.`,
      realWorld: "GitHub OAuth on Vercel. Banking session cookies. Mobile apps with refresh tokens.",
      commonMistakes: `1. **JWT in localStorage** — XSS vulnerable
2. **Plain text passwords in DB**
3. **No HTTPS in production**
4. **Rolling own OAuth** — use providers
5. **Long-lived access tokens without refresh**`,
      tryIt: `Draw diagram: Login form → server → cookie → GET /api/me → user JSON. Label where httpOnly helps.`,
      quiz: quiz5([
        q("httpOnly cookie means JS…", ["Can read token easily", "Cannot read the cookie", "Deletes session", "Runs CSS"], 1),
        q("OAuth lets users…", ["Skip HTML", "Login via Google/GitHub", "Avoid APIs", "Delete database"], 1),
        q("JWT is…", ["CSS file", "Signed token with claims", "Database table", "Image format"], 1),
      ]),
    }
  ),
};
