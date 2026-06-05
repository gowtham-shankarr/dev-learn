import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Getting Started — full-depth chapters (part 1) */
export const GETTING_STARTED_PART1 = {
  "what-is-web-development": deep(
    30,
    "Web development is building sites and apps people open in a browser. This lesson maps frontend vs backend, traces a URL from click to screen, and shows the exact learning path this course follows — so you know what you are building toward.",
    [
      "Define web development and name the three core frontend languages",
      "Separate frontend (visible UI) from backend (server logic and data)",
      "Trace DNS → HTTP → render when you visit a URL",
      "List the course order: HTML → CSS → JavaScript → TypeScript → React/Angular",
    ],
    {
      whatIs: `### What web developers build

**Web development** is creating **websites** and **web applications** that run in browsers (Chrome, Safari, Firefox, Edge). Users type a URL or tap a link — your code runs on their device and talks to servers over the internet.

### Frontend vs backend

| Layer | What it is | Technologies you will learn |
|-------|------------|----------------------------|
| **Frontend** | Everything users see and click | HTML, CSS, JavaScript, TypeScript, React |
| **Backend** | Servers, databases, APIs, auth | Later tracks (Node, APIs) — not day one |

**Restaurant analogy:**
- Frontend = dining room, menu, plates (what customers experience)
- Backend = kitchen, recipes, inventory (hidden work that powers the meal)

### The frontend stack in this course

\`\`\`
HTML     → structure (headings, forms, links)
CSS      → design (colors, layout, responsive)
JavaScript → interactivity (clicks, data, animations)
TypeScript → safer JavaScript (catch bugs before run)
React      → large apps from reusable components
\`\`\`

### What happens when you press Enter on a URL

1. **DNS** turns \`developer.mozilla.org\` into a server IP address
2. **HTTPS** opens a secure connection to that server
3. Browser sends **HTTP GET** — "give me this page"
4. Server responds with **HTML** (+ links to CSS, JS, images)
5. Browser **parses HTML**, applies **CSS**, runs **JavaScript**, paints the page

You will debug every step of this chain in later lessons (Network tab, DevTools, deploy).`,
      whyUse: "Every business needs the web — banks, shops, schools, hospitals, social media. Jobs are global and remote-friendly. You only need a laptop and free tools; no CS degree required. Confusion in week one is normal — practice beats passive watching.",
      whenToUse: "Build a **portfolio**, **landing page**, **todo app**, or **dashboard**. Skip pure web dev for native iOS/Android (different stacks) — though many 'apps' are web views inside a shell.",
      steps: [
        { title: "Open a site you use daily", body: "Pick amazon.com, youtube.com, or wikipedia.org. Everything visible was built by frontend developers; server actions (login, cart, recommendations) involve backend." },
        { title: "Open DevTools → Elements", body: "Right-click any heading → Inspect. The tree on the left is HTML structure — the skeleton of the page. You will write this yourself in the HTML track." },
        { title: "Spot frontend pieces", body: "Header, nav, cards, buttons, footer = HTML structure + CSS styling + JavaScript behavior working together." },
        { title: "Guess one backend action", body: "Login, save to cart, load your feed — browser sends a request; a server updates a database. You do not see that code in View Source." },
        { title: "Write your learning path", body: "Notebook: HTML → CSS → JavaScript → TypeScript → React. Do not skip to React first — frameworks sit on fundamentals." },
        { title: "Save the minimal page pattern", body: "Every site starts with DOCTYPE, html, head, body. Copy the example skeleton into a note — you will recreate it in the next lesson." },
      ],
      example: `### Simplest valid page — every site starts here

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, Web!</h1>
  <p>I am learning web development.</p>
</body>
</html>
\`\`\`

| Line | Purpose |
|------|---------|
| \`<!DOCTYPE html>\` | Tells browser: modern HTML5 |
| \`<html lang="en">\` | Root of the document |
| \`<head>\` | Invisible metadata (tab title, charset) |
| \`<body>\` | Everything the user sees |
| \`<h1>\` / \`<p>\` | Heading and paragraph — structure only, no styling yet |`,
      realWorld: "| Site | Frontend | Backend role |\n|------|----------|---------------|\n| Google Search | HTML/CSS/JS | Query billions of pages in ms |\n| Instagram | React | Photos, likes, notifications |\n| Your bank | Forms + JS | Password check, account DB |\n| DevLearn | Next.js + React | Serves lessons, could add accounts |",
      commonMistakes: `1. **React before HTML/CSS/JS** — frameworks are shortcuts, not replacements
2. **Thinking you need paid tools** — VS Code, Chrome, Git are free
3. **Only watching tutorials** — you learn by typing, breaking, fixing
4. **Expecting instant mastery** — two weeks of confusion is normal
5. **Ignoring backend forever** — even frontend devs must read API responses and status codes`,
      tryIt: `Open three sites you use daily. For each, list two **frontend** things (search bar, video player) and one **backend** action (login, save history). Example — YouTube: player + sidebar = frontend; subscriptions = backend.`,
      quiz: quiz5([
        q("Buttons, colors, and layout are built with…", ["Backend only", "Frontend (HTML, CSS, JavaScript)", "Excel", "The OS"], 1),
        q("Checking your Gmail password happens on…", ["Browser only", "The server (backend)", "Your keyboard", "A CSS file"], 1),
        q("Correct beginner order is…", ["React → HTML", "HTML → CSS → JavaScript → frameworks", "Angular only", "Skip HTML"], 1),
      ]),
    }
  ),

  "setting-up-environment": deep(
    32,
    "Your dev environment is VS Code, a browser, terminal, and Git. This lesson walks through install, four essential extensions, folder setup, and Live Server preview — the exact workflow you will use every day.",
    [
      "Install VS Code and extensions: Live Server, Prettier, ESLint, GitLens",
      "Create a project folder and index.html from the terminal",
      "Run pwd, ls, cd, mkdir confidently",
      "Preview HTML with Live Server and confirm auto-refresh on save",
    ],
    {
      whatIs: `### Development environment = your daily toolkit

| Tool | Role |
|------|------|
| **VS Code** | Write and organize code |
| **Browser** | Test how pages look and behave |
| **Terminal** | Run commands: npm, git, mkdir |
| **Git** | Snapshot history (next lesson) |

Professionals do not use Notepad or Word. Editors give **syntax highlighting**, **autocomplete**, **integrated terminal**, and **extensions** that match team standards.

### VS Code layout

\`\`\`
┌─────────────────────────────────────────┐
│  EXPLORER  │  EDITOR (your code)      │
│  (files)   │                          │
├────────────┴────────────────────────────┤
│  TERMINAL (npm, git, node)              │
└─────────────────────────────────────────┘
\`\`\`

### Extensions to install now

1. **Live Server** — local preview with auto-refresh
2. **Prettier** — consistent formatting on save
3. **ESLint** — catches JS mistakes early
4. **GitLens** — blame, history inline (pairs with Git lesson)

Open Extensions: square icon on left sidebar → search name → Install.`,
      whyUse: "Set up once, save hundreds of hours. Teams share \`.vscode/extensions.json\` so everyone uses the same tools. Terminal commands are how you install React, run builds, and deploy — not optional for modern web dev.",
      whenToUse: "Before writing any project code. VS Code every session; terminal for npm and git; browser DevTools whenever something looks wrong.",
      steps: [
        { title: "Download VS Code", body: "https://code.visualstudio.com → Download → Install → open. Pin to dock/taskbar." },
        { title: "Install four extensions", body: "Extensions panel → install Live Server, Prettier, ESLint, GitLens. Reload if prompted." },
        { title: "Open integrated terminal", body: "View → Terminal (or Ctrl+`). You will run all shell commands here, not a separate app — unless you prefer iTerm." },
        { title: "Create project folder", body: "Terminal: mkdir my-first-site && cd my-first-site. Confirm with pwd — you should end inside my-first-site." },
        { title: "Add index.html", body: "File → New File → paste HTML skeleton from previous lesson → Save As index.html. Bottom-right must say HTML, not Plain Text." },
        { title: "Open with Live Server", body: "Right-click index.html → Open with Live Server. Browser opens http://127.0.0.1:5500. Edit h1 text, save — page updates without manual refresh." },
      ],
      example: `### Terminal commands — memorize these five

\`\`\`bash
pwd          # where am I?
ls           # list files (dir on Windows)
cd my-folder # enter folder
cd ..        # go up one level
mkdir css    # create folder
touch script.js   # empty file (Mac/Linux)
\`\`\`

### First file content

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Setup Works</title>
</head>
<body>
  <h1>Hello from VS Code!</h1>
</body>
</html>
\`\`\``,
      realWorld: "70%+ of web developers use VS Code. Google, startups, and freelancers share the same editor + terminal + git workflow. Company repos often include .vscode/settings.json for format-on-save.",
      commonMistakes: `1. **index.html.txt** — check language mode bottom-right
2. **Opening single file not folder** — File → Open Folder for Explorer tree
3. **Fear of terminal** — ls and cd cannot break your computer
4. **Double-click HTML only** — Live Server auto-refresh saves minutes per edit
5. **Skipping terminal practice** — npm and git are 100% command-line`,
      tryIt: `1) Install VS Code + Live Server. 2) Desktop folder my-portfolio. 3) index.html with your name in h1. 4) Live Server open. 5) Add your city to h1, save — browser updates. Success = name visible + auto-refresh.`,
      quiz: quiz5([
        q("You write code in…", ["Chrome", "VS Code", "Word", "Finder"], 1),
        q("mkdir projects creates…", ["A deleted folder", "A folder named projects", "A website", "An npm package"], 1),
        q("Live Server auto-refreshes when you…", ["Send email", "Save HTML", "Restart Mac", "Run git push"], 1),
      ]),
    }
  ),

  "how-internet-works": deep(
    28,
    "URLs, DNS, and HTTP connect your browser to servers worldwide. This lesson breaks down each part, walks the request/response cycle, and teaches status codes 200/404/500 — essential for debugging any app.",
    [
      "Parse protocol, domain, path, and query in a URL",
      "Explain DNS as domain → IP lookup",
      "Describe HTTP GET request and response body",
      "Read status codes 200, 301, 404, 500 in Network tab",
    ],
    {
      whatIs: `### Internet = computers + agreed rules (protocols)

For web developers the key protocol is **HTTP** (HyperText Transfer Protocol). Browsers and servers speak HTTP to exchange HTML, CSS, JS, images, and JSON.

### Journey when you visit a page

\`\`\`
1. You type URL
2. DNS resolves domain → IP (e.g. 151.101.x.x)
3. TCP + TLS connect (HTTPS = port 443, encrypted)
4. Browser sends HTTP request (GET /path)
5. Server responds: status + headers + body
6. Browser renders HTML, fetches linked assets
\`\`\`

### URL anatomy

\`\`\`
https://shop.example.com/products?id=42&ref=google
└─┬─┘   └──────┬──────┘└──┬──┘ └────┬────┘
protocol   domain      path    query string
\`\`\`

### HTTP simplified

**Request:**
\`\`\`http
GET /api/users HTTP/1.1
Host: api.example.com
Accept: application/json
\`\`\`

**Response:**
\`\`\`http
HTTP/1.1 200 OK
Content-Type: application/json

{"users": [{"name": "Alice"}]}
\`\`\`

### Status codes you will see daily

| Code | Meaning |
|------|---------|
| 200 | OK — success |
| 301/302 | Redirect |
| 404 | Not found — wrong path |
| 500 | Server error — backend bug |`,
      whyUse: "Debug faster: is the server down or is my fetch URL wrong? Interviewers ask this. Deployment (Vercel) is your code answering HTTP requests on a public server.",
      whenToUse: "404 page missing; API fails in Network tab; slow page (too many/large requests); CORS errors (later track).",
      steps: [
        { title: "Pick a URL to study", body: "Use https://developer.mozilla.org/en-US/docs/Web/HTML — note protocol https, domain, path segments." },
        { title: "Open Network tab first", body: "F12 → Network → check Preserve log. Reload. First row is the document request — your main HTML." },
        { title: "Read status and timing", body: "Click the row: Headers show status 200, remote IP, response headers. Timing shows DNS, connection, download." },
        { title: "Trigger a 404", body: "Add /this-page-does-not-exist-xyz to any site URL. Network shows 404 — browser may show custom error page but status is not 200." },
        { title: "Count asset requests", body: "One page often loads 50–200 requests (CSS, JS, fonts, images). Fewer/smaller = faster." },
        { title: "Sketch the cycle", body: "Draw: Browser → DNS → Server → Response → Render. Label GET and 200 on your diagram." },
      ],
      example: `### Read Network tab on example.com

1. DevTools → Network → reload
2. First entry: Name \`example.com\`, Type \`document\`, Status \`200\`
3. Click → Preview shows HTML; Response tab is raw source

### curl (optional terminal check)

\`\`\`bash
curl -I https://example.com
# Look for: HTTP/2 200
\`\`\`

Shows headers only — same status browser sees.`,
      realWorld: "Netflix homepage = 100+ HTTP requests (HTML, chunks, thumbnails, 'Continue Watching' API). Engineers optimize by reducing requests and compressing images. Vercel serves your build over HTTPS globally.",
      commonMistakes: `1. **Blaming HTML when API failed** — check Network status
2. **HTTP in production** — always HTTPS for real users
3. **Ignoring Network on fetch errors** — 404/CORS visible there
4. **Thinking one request per page** — assets multiply count
5. **Confusing DNS with hosting** — DNS points name to IP; server still must respond`,
      tryIt: `DevTools → Network → visit https://example.com. Record: status code, type, time (ms). Bonus: visit a fake path, confirm 404. Write one sentence: what DNS does in plain English.`,
      quiz: quiz5([
        q("DNS converts a domain into…", ["CSS", "An IP address", "JavaScript", "A database"], 1),
        q("HTTP 404 means…", ["Success", "Page not found", "Server crash", "Redirect only"], 1),
        q("In https://api.site.com/users, api.site.com is the…", ["Protocol", "Domain", "Query", "Port"], 1),
      ]),
    }
  ),

  "git-github-basics": deep(
    32,
    "Git snapshots code on your machine; GitHub stores it online. This lesson covers init, add, commit, push, .gitignore, and branches — the workflow required for jobs, collaboration, and Vercel deploy.",
    [
      "Run git init, add, commit with clear messages",
      "Configure user.name and user.email globally",
      "Push a local repo to GitHub with remote origin",
      "Use .gitignore for node_modules and .env",
    ],
    {
      whatIs: `### Git vs GitHub

| | Git | GitHub |
|---|-----|--------|
| **What** | Version control on your PC | Website hosting Git repos |
| **Analogy** | Save checkpoints in a game | Cloud backup + collaboration |

\`\`\`
Laptop (git commit) → push → GitHub (cloud) → Vercel watches → live URL
\`\`\`

### Core concepts

- **Repository (repo)** — folder + full history
- **Commit** — named snapshot of staged files
- **Branch** — parallel line of work (main = primary)
- **Remote** — copy on GitHub (origin)
- **Push** — upload commits to remote

### Daily commands

\`\`\`bash
git status          # what changed?
git add index.html  # stage file
git commit -m "Add contact section"
git push            # send to GitHub
git log --oneline   # history
\`\`\``,
      whyUse: "Undo mistakes, experiment on branches, collaborate via pull requests, deploy from GitHub. Employers review your GitHub. Local-only Git dies with your hard drive.",
      whenToUse: "Day one on every project. Commit after each logical feature. Push before deploy. Branch before risky experiments.",
      steps: [
        { title: "Install and verify Git", body: "git-scm.com → install. Terminal: git --version. Should print 2.x." },
        { title: "Set identity once", body: "git config --global user.name 'Your Name' and user.email 'you@email.com' — appears on every commit." },
        { title: "Init first repo", body: "cd git-practice → git init. Hidden .git folder stores all history." },
        { title: "First commit", body: "Create index.html → git add . → git commit -m 'Add hello page'. git status should say clean." },
        { title: "Second commit practice", body: "Edit file → git add . → git commit -m 'Add second paragraph'. git log --oneline shows 2 commits." },
        { title: "Push to GitHub", body: "github.com New repo → copy URL → git remote add origin URL → git push -u origin main. Refresh GitHub — files appear." },
      ],
      example: `### .gitignore (create before first commit)

\`\`\`
node_modules/
.env
.DS_Store
dist/
\`\`\`

### Good vs bad commit messages

\`\`\`bash
# BAD
git commit -m "fix"
git commit -m "stuff"

# GOOD
git commit -m "Fix navbar overlap on mobile"
git commit -m "Add login form with email validation"
\`\`\`

### Amend only when you forgot files in last commit (same message)

\`\`\`bash
git add forgotten-file.js
git commit --amend --no-edit
\`\`\``,
      realWorld: "Linux, React, VS Code use Git. Teams require PRs: branch → review → merge to main. Vercel deploys on push to main automatically.",
      commonMistakes: `1. **Committing .env with API keys** — use .gitignore
2. **Giant weekly commits** — small logical steps
3. **Never pushing** — GitHub is backup + deploy hook
4. **Vague messages** — future you needs context
5. **Committing node_modules** — huge, reproducible via npm install`,
      tryIt: `Folder git-practice + index.html → git init → add + commit → edit → second commit → git log --oneline (2 lines). Bonus: GitHub repo + push. Add .gitignore with node_modules/ before pushing a Node project.`,
      quiz: quiz5([
        q("git commit saves…", ["To GitHub only", "A local snapshot of staged files", "Browser cache", "CSS"], 1),
        q("git push sends commits to…", ["VS Code", "Remote like GitHub", "npm", "DNS"], 1),
        q(".gitignore tells Git to…", ["Delete files", "Skip tracking certain paths", "Format code", "Run build"], 1),
      ]),
    }
  ),

  "npm-package-managers": deep(
    30,
    "npm installs libraries and runs scripts for modern JavaScript projects. This lesson covers Node install, package.json, dependencies vs devDependencies, node_modules, and the commands every React/Next app uses.",
    [
      "Install Node LTS and verify node and npm versions",
      "Create package.json with npm init -y",
      "Install, use, and uninstall a package locally",
      "Run npm run dev and explain why node_modules is gitignored",
    ],
    {
      whatIs: `### npm = Node Package Manager

Installing **Node.js** from nodejs.org (LTS) gives you:
- **node** — runs JavaScript outside the browser
- **npm** — downloads packages from the registry

### package.json — project recipe

\`\`\`json
{
  "name": "my-todo-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "react": "^19.0.0",
    "next": "^16.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
\`\`\`

| Field | Purpose |
|-------|---------|
| dependencies | Needed at runtime in production |
| devDependencies | Build/test tools only |
| scripts | Shortcuts: npm run dev |

### node_modules

Folder containing **all installed code** — can be 100MB–1GB. Never commit it; teammates run \`npm install\` to recreate from package.json + package-lock.json.`,
      whyUse: "Reuse battle-tested libraries (dates, icons, React itself). One npm install pulls hundreds of deps. Vercel runs npm install && npm run build on every deploy.",
      whenToUse: "Any project with package.json — React, Next, Angular, Vite, tooling (TypeScript, Tailwind, ESLint).",
      steps: [
        { title: "Install Node LTS", body: "nodejs.org → LTS download → install. Terminal: node --version and npm --version." },
        { title: "Create empty project", body: "mkdir npm-test && cd npm-test && npm init -y — creates package.json with defaults." },
        { title: "Install dayjs", body: "npm install dayjs — adds to node_modules and dependencies in package.json. package-lock.json pins exact versions." },
        { title: "Write a script file", body: "Create index.js: const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));" },
        { title: "Run with node", body: "node index.js — prints today's date. Proves package import works." },
        { title: "Add npm script", body: "In package.json scripts add \"start\": \"node index.js\". Run npm run start — same output, standard pattern." },
      ],
      example: `### Command cheat sheet

\`\`\`bash
npm install              # all deps from lock file
npm install axios        # add dependency
npm install -D vitest    # devDependency
npm uninstall axios
npm run dev              # runs "dev" script
npm update               # bump within semver ranges
\`\`\`

### After cloning any repo

\`\`\`bash
git clone <url>
cd <project>
npm install    # always first step
npm run dev    # start local server
\`\`\``,
      realWorld: "DevLearn has 500+ packages in node_modules from one npm install. CI/CD and Vercel repeat install + build on every push. lock file keeps teammates on identical versions.",
      commonMistakes: `1. **Committing node_modules** — add to .gitignore
2. **Global install habit** — prefer local npm install pkg
3. **Deleting package-lock.json** — breaks reproducible builds
4. **Wrong Node version** — use LTS; check .nvmrc if present
5. **Running npm start vs npm run start** — start is special alias; custom scripts need npm run`,
      tryIt: `npm-test folder → npm init -y → npm install dayjs → index.js log today's date → node index.js. Open package.json — confirm dayjs under dependencies. Add node_modules/ to .gitignore.`,
      quiz: quiz5([
        q("package.json lists…", ["HTML tags", "Dependencies and scripts", "DNS records", "Git branches"], 1),
        q("node_modules contains…", ["Git history", "Installed package source code", "Browser cache", "Only CSS"], 1),
        q("npm run dev runs…", ["A script named dev from package.json", "Deletes project", "Opens GitHub", "Formats disk"], 0),
      ]),
    }
  ),

  "project-folder-structure": deep(
    28,
    "Real projects follow conventions so anyone can find pages, components, and config in seconds. This lesson maps a Next.js-style tree — app routes, components, public, lib — and how to plan structure for your own apps.",
    [
      "Navigate root config files: package.json, tsconfig, next.config",
      "Explain app/ or src/app/ as URL-based routing",
      "Place static assets in public/ and UI in components/",
      "Sketch a sensible folder tree for a new app idea",
    ],
    {
      whatIs: `### Why structure matters

Bad: 50 files in one folder — stuff1.js, new-final-v2.js. Good: predictable paths — components/Button.tsx, lib/api.ts.

**Convention over chaos** — teams assume:
- Pages live under **app/** or **pages/**
- Reusable UI in **components/**
- Static files in **public/**
- Shared logic in **lib/** or **utils/**

### Typical Next.js layout

\`\`\`
my-app/
├── package.json          # deps + scripts
├── tsconfig.json         # TypeScript config
├── next.config.ts        # framework settings
├── public/               # favicon, images (URL /logo.png)
├── src/
│   ├── app/              # routes: app/about/page.tsx → /about
│   ├── components/       # Navbar, Card, Button
│   └── lib/              # helpers, API client
└── .gitignore
\`\`\`

### File → URL mapping (App Router)

\`\`\`
src/app/page.tsx           → /
src/app/about/page.tsx     → /about
src/app/blog/[slug]/page.tsx → /blog/hello-world
\`\`\`

Bracket folders = **dynamic segments** (you will use these in React track).`,
      whyUse: "Scales from solo projects to 100-person teams. Interviewers scan repos for organization. CLI tools (create-next-app) generate the same shape — learn once, navigate everywhere.",
      whenToUse: "Starting React/Next/Angular; joining a team; open-sourcing portfolio work.",
      steps: [
        { title: "List root config files", body: "package.json (deps), tsconfig.json (types), next.config (build). Touch rarely after setup." },
        { title: "Find the app router folder", body: "src/app/ or app/ — each folder with page.tsx is a route. Open page.tsx at root — that's home." },
        { title: "Locate components", body: "components/ui for primitives; components/feature for page-specific pieces. Import into pages." },
        { title: "Check public/", body: "Files served at site root — public/og.png → yoursite.com/og.png. No import needed in JSX for simple img src." },
        { title: "Find lib or utils", body: "fetch wrappers, formatDate, cn() helper — not UI, shared logic." },
        { title: "Design on paper", body: "Before coding Recipe App: list routes, shared Nav, API helper, images folder — then create folders matching plan." },
      ],
      example: `### DevLearn-style structure

\`\`\`
development-learning/
├── src/
│   ├── app/                 # pages: /, /learn, /playground
│   ├── components/
│   │   ├── ui/              # buttons, cards
│   │   └── learning/        # lesson UI
│   ├── content/lessons/     # curriculum data
│   └── lib/                 # types, progress utils
├── public/
├── package.json
└── README.md
\`\`\`

### Split rule of thumb

When a single file exceeds **~200 lines** or mixes layout + data + styles — extract a component.`,
      realWorld: "create-next-app, Angular CLI, and Vite templates all scaffold similar trees. Open any job's sample repo — you will recognize app/, components/, public/ within minutes.",
      commonMistakes: `1. **One giant file** — split into components early
2. **Random folder names** — my-stuff, new-folder-2
3. **Images only in src without import plan** — public/ for static URLs
4. **Secrets in repo** — .env.local gitignored; never in components/
5. **Duplicating utils** — one lib/format.ts, not copy-paste per page`,
      tryIt: `On paper or in a text file, sketch folders for a Recipe App: home, list, detail routes; Navbar component; api.ts helper; images. Compare to the Next.js example above — adjust names to match conventions.`,
      quiz: quiz5([
        q("Next.js App Router pages live in…", ["node_modules/", "app/ or src/app/", "package.json", ".git/"], 1),
        q("public/ is for…", ["Secret keys", "Static files like favicon", "Git objects", "npm cache"], 1),
        q("Reusable UI belongs in…", ["components/", "README only", ".env", "package-lock"], 0),
      ]),
    }
  ),

  "browser-devtools": deep(
    30,
    "Chrome DevTools is how professionals inspect HTML/CSS, catch JS errors, and audit network traffic. This lesson walks Elements, Console, Network, device mode, and breakpoints — skills you will use every debugging session.",
    [
      "Open DevTools with F12 or Cmd+Option+I",
      "Inspect and temporarily edit HTML/CSS in Elements",
      "Read errors and run commands in Console",
      "Analyze requests, status, and timing in Network",
    ],
    {
      whatIs: `### DevTools = built-in browser debugger

Open: **F12**, **Cmd+Option+I** (Mac), **Ctrl+Shift+I** (Win), or right-click → Inspect.

| Tab | Use when |
|-----|----------|
| **Elements** | Wrong layout, wrong HTML, test CSS |
| **Console** | JS errors, quick experiments, console.log |
| **Network** | Slow page, failed fetch, status codes |
| **Sources** | Breakpoints, step through code |
| **Application** | localStorage, cookies (later) |

### Elements workflow

1. Select element in tree (or click pointer icon → click page)
2. **Styles** panel — toggle properties, see overridden rules struck through
3. **Computed** — final values after cascade
4. Edits are **temporary** — copy fixes to your real CSS file

### Console is a live JS REPL

\`\`\`javascript
document.title = "Testing DevTools";
document.querySelectorAll('a').length;
console.log({ clicked: true, at: Date.now() });
\`\`\`

Red messages = **errors** — click stack trace to jump to Sources line.`,
      whyUse: "Fix layout without guessing. See exact line of JS crash. Prove API returned 404 vs CORS. Simulate mobile without a device. No DevTools = blind debugging.",
      whenToUse: "Button dead → Console. Layout broken → Elements. Data missing → Network. Performance → Network waterfall + Performance tab.",
      steps: [
        { title: "Open Elements on any site", body: "Right-click a heading → Inspect. Hover nodes — page highlights matching box. See HTML structure you will author in HTML track." },
        { title: "Toggle a CSS property", body: "Styles panel → uncheck background-color or font-size — instant visual proof before editing your stylesheet." },
        { title: "Console experiments", body: "Console tab → run document.querySelector('h1').textContent = 'Changed!' — executes only in your browser, not on server." },
        { title: "Network reload audit", body: "Network → disable cache (while DevTools open) → reload. Sort by Time — find slowest assets. Click row for status and headers." },
        { title: "Device toolbar", body: "Cmd+Shift+M / phone icon — pick iPhone width, test responsive layout." },
        { title: "Optional breakpoint", body: "Sources → open a .js file → click line number — execution pauses; inspect variables in Scope panel." },
      ],
      example: `### Debug checklist

\`\`\`
Symptom              → Tab        → Look for
─────────────────────────────────────────────
Button does nothing  → Console    → Red TypeError
Wrong color/spacing  → Elements   → Overridden CSS
API empty            → Network    → Status 4xx/5xx
Layout on phone      → Device bar → Width breakpoints
\`\`\`

### console methods

\`\`\`javascript
console.log("debug", data);
console.warn("deprecated API");
console.error("failed", err);
console.table([{ id: 1, name: "A" }]);
\`\`\``,
      realWorld: "Facebook engineers reproduce user bugs by matching Console stack traces. Support asks for Network HAR export. You will live in DevTools more than any single npm package.",
      commonMistakes: `1. **console.log only** — Sources breakpoints for async bugs
2. **Skipping Network on fetch** — 404/CORS show there, not in editor
3. **Thinking DevTools CSS saves** — refresh wipes; copy to project
4. **Closed DevTools on mobile test** — device toolbar needs it open
5. **Ignoring red Console count** — badge shows error count before users report`,
      tryIt: `Any website: Elements → change a heading text. Console → alert('DevTools works!'). Network → reload → count requests and note document status. On DevLearn: inspect sidebar — how many lesson links in the tree?`,
      quiz: quiz5([
        q("JavaScript errors show in…", ["Elements", "Console", "Network only", "Settings"], 1),
        q("Network tab lists…", ["Git commits", "HTTP requests with status", "npm packages", "Only images"], 1),
        q("CSS edits in DevTools are…", ["Permanent on server", "Temporary until refresh", "Saved to GitHub", "Written to package.json"], 1),
      ]),
    }
  ),

  "deploying-to-vercel": deep(
    35,
    "Deployment puts your app on a public HTTPS URL. This lesson connects GitHub to Vercel, explains build vs dev, environment variables, and the push-to-deploy loop professionals use daily.",
    [
      "Push a tested project to GitHub",
      "Import repo on Vercel and complete first deploy",
      "Run npm run build locally before deploying",
      "Set environment variables in Vercel dashboard, not in code",
    ],
    {
      whatIs: `### Deployment = code on a server the world can reach

**Local:** http://localhost:3000 — only your machine.
**Production:** https://yourapp.vercel.app — global CDN, HTTPS, optimized build.

### Vercel pipeline (on git push)

\`\`\`
git push origin main
    ↓
Vercel detects commit
    ↓
npm install
    ↓
npm run build
    ↓
Deploy static/server output to edge network
    ↓
Live URL updated (~1–2 min)
\`\`\`

### Dev vs production

| | npm run dev | Production (Vercel) |
|---|-------------|---------------------|
| URL | localhost | *.vercel.app |
| Build | Fast, unoptimized | Minified, cached |
| Errors | Verbose overlays | User-facing pages |
| Audience | You | Everyone |

### Environment variables

Secrets (API keys, database URLs) go in **Vercel → Project → Settings → Environment Variables** — never committed in .env to Git. Vercel injects them at build/runtime.`,
      whyUse: "Portfolio URLs for resumes. Share demos without sending zip files. Preview deployments per PR. Same workflow from hobby to production scale.",
      whenToUse: "Project builds locally, ready to share. Learning CI/CD basics. Client or employer needs a live link.",
      steps: [
        { title: "Verify local build", body: "In project root: npm run build. Fix any TypeScript or compile errors before touching Vercel — deploy fails on same errors." },
        { title: "Push to GitHub", body: "git init (if needed), commit all, create github.com repo, git remote add origin, git push -u origin main. Vercel needs code on GitHub (or GitLab/Bitbucket)." },
        { title: "Sign up Vercel with GitHub", body: "vercel.com → Continue with GitHub — grants repo access for import." },
        { title: "Import project", body: "Add New → Project → select repo. Framework preset auto-detects Next.js. Root directory . unless monorepo." },
        { title: "Deploy", body: "Click Deploy — watch build logs. Success gives production URL my-app.vercel.app." },
        { title: "Test auto-deploy", body: "Change README or visible text → commit → push → Vercel dashboard shows new deployment. Friend opens URL on phone — confirms public access." },
      ],
      example: `### End-to-end deploy commands

\`\`\`bash
# Before first deploy
npm run build

git add .
git commit -m "Prepare for deploy"
git push origin main

# After connected — every feature:
git add .
git commit -m "Add about page"
git push origin main
# Vercel rebuilds automatically
\`\`\`

### Custom domain (later)

Vercel → Domains → add yoursite.com → follow DNS records at registrar.`,
      realWorld: "DevLearn, thousands of startups, and Next.js docs sites use Vercel. push → preview URL on PRs → merge → production is standard across the industry.",
      commonMistakes: `1. **Skipping npm run build locally** — discover errors early
2. **API keys in Git** — Vercel env vars + .env.local gitignored
3. **Manual upload only** — lose auto-deploy on push
4. **Wrong root directory** — monorepos need subfolder setting
5. **Ignoring build logs** — read failed step (install vs build vs env missing)`,
      tryIt: `Run npm run build in this repo — confirm success. Create GitHub repo, push code, import to Vercel, deploy. Share URL with someone on another network/device. Change one visible string, push, confirm new deployment.`,
      quiz: quiz5([
        q("Vercel deploys when you…", ["Email support", "Push to connected GitHub repo", "Open VS Code", "Clear cache"], 1),
        q("npm run build produces…", ["Git commit", "Optimized production output", "New npm package", "DNS record"], 1),
        q("Production URL differs from localhost because…", ["Different language", "Code runs on public servers for anyone", "No HTML", "Git disabled"], 1),
      ]),
    }
  ),
};
