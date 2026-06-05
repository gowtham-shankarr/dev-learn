import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Getting Started — full-depth chapters (part 1) */
export const GETTING_STARTED_PART1 = {
  "what-is-web-development": deep(
    32,
    "Web development is building websites and apps people open in a browser. This lesson explains frontend vs backend in plain English, shows what happens when you visit a URL, and maps the exact learning path this course follows.",
    [
      "Define web development and name the three core frontend languages",
      "Separate frontend (visible UI) from backend (server logic and data)",
      "Trace DNS → HTTP → render when you visit a URL",
      "List the course order: HTML → CSS → JavaScript → TypeScript → React/Angular",
    ],
    {
      whatIs: `### What is web development?

**Web development** means building **websites** and **web apps** that people open in a browser (Chrome, Safari, Firefox). You write code → users visit a URL → your code runs on their screen.

### Frontend vs backend — the most important split

| | **Frontend** | **Backend** |
|---|-------------|-------------|
| **What users see?** | Yes — buttons, colors, text | No — hidden behind the scenes |
| **Runs where?** | In the user's browser | On a remote server |
| **You learn it when?** | Right now (this course) | Later tracks |

**Restaurant analogy:**
- **Frontend** = dining room, menu, plates (what customers see and touch)
- **Backend** = kitchen, recipes, inventory (work you never see, but powers everything)

When you click "Add to Cart" on Amazon, the **button** is frontend. Saving your cart to a database is **backend**.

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
    34,
    "Before writing code, you need four free tools: VS Code, a browser, Terminal, and Git. This lesson installs everything step by step and previews your first HTML page in the browser.",
    [
      "Install VS Code and extensions: Live Server, Prettier, ESLint, GitLens",
      "Create a project folder and index.html from the terminal",
      "Run pwd, ls, cd, mkdir confidently",
      "Preview HTML with Live Server and confirm auto-refresh on save",
    ],
    {
      whatIs: `### Your dev environment = four free tools

Think of these as your workshop. Set them up once, use them every day:

| Tool | What it does | Analogy |
|------|--------------|---------|
| **VS Code** | Where you write and organize code | Your workbench |
| **Browser** | Where you test how pages look | Your preview window |
| **Terminal** | Where you type commands (npm, git) | Your control panel |
| **Git** | Saves snapshots of your code | Save points (next lesson) |

Professionals never use Notepad or Word. VS Code gives you **colored syntax**, **auto-complete**, a **built-in terminal**, and **extensions** that add superpowers.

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
    30,
    "When you visit a website, your browser talks to a server across the internet. This lesson explains URLs, DNS, and HTTP in plain English — plus the status codes (200, 404, 500) you will see when debugging.",
    [
      "Parse protocol, domain, path, and query in a URL",
      "Explain DNS as domain → IP lookup",
      "Describe HTTP GET request and response body",
      "Read status codes 200, 301, 404, 500 in Network tab",
    ],
    {
      whatIs: `### How visiting a website actually works

When you type a URL and press Enter, six things happen:

\`\`\`
1. You type: https://example.com/about
2. DNS looks up the domain → finds server IP address (like a phone book)
3. Browser connects securely (HTTPS = encrypted)
4. Browser asks: "Give me the /about page" (HTTP request)
5. Server replies with HTML + status code (HTTP response)
6. Browser renders the page, loads CSS, images, JavaScript
\`\`\`

**HTTP** (HyperText Transfer Protocol) is the language browsers and servers use to talk. You will see HTTP in the Network tab every time you debug.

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
    38,
    "Git saves snapshots of your code on your computer. GitHub stores those snapshots online. This lesson explains the three places your code lives, the five commands you use every day, and how to fix common push errors — in plain English.",
    [
      "Explain the difference between your folder, Git, and GitHub",
      "Run git add, commit, and push in the correct order",
      "Create a .gitignore so secrets and node_modules stay off GitHub",
      "Fix a 403 permission error when pushing to the wrong account",
    ],
    {
      whatIs: `### Three places your code lives

Most beginners mix these up. Keep them separate:

| Place | What it is | Real-world analogy |
|-------|------------|-------------------|
| **Your folder** | The files you edit in VS Code | Your notebook |
| **Git** | Save history stored in a hidden \`.git\` folder on your Mac | Save checkpoints in a video game |
| **GitHub** | Your code backed up on the internet | Google Drive for code |

\`\`\`
Your folder  →  git commit (local save)  →  git push  →  GitHub (online backup)
\`\`\`

### Git vs GitHub — not the same thing

| | **Git** | **GitHub** |
|---|---------|------------|
| **Where** | On your computer | On the web (github.com) |
| **Job** | Track every change you make | Store repos + collaborate |
| **Works offline?** | Yes | No — needs internet |

### Words you will hear

- **Repository (repo)** — your project folder + all its save history
- **Stage** — mark files as ready to save (\`git add\`)
- **Commit** — take a named snapshot on your computer (\`git commit\`)
- **Push** — upload your commits to GitHub (\`git push\`)
- **Remote** — the GitHub copy your computer talks to (usually called \`origin\`)
- **Branch** — a separate line of work; \`main\` is the default primary branch
- **.gitignore** — a list of files Git should never track (secrets, \`node_modules\`, etc.)

### The one workflow to memorize

\`\`\`bash
git status                    # What changed?
git add .                     # Stage everything for the next save
git commit -m "What you did"  # Save locally on your Mac
git push                      # Upload to GitHub
\`\`\`

**Important:** \`git commit\` does **not** send code to GitHub. Only \`git push\` does.`,
      whyUse: `Without Git, one bad edit can erase hours of work. With Git you can:

- **Undo** mistakes — go back to any previous save
- **Experiment safely** — try ideas on a branch without breaking working code
- **Collaborate** — teammates work on the same project without overwriting each other
- **Back up** — \`git push\` copies your history to GitHub (protects against a dead hard drive)
- **Deploy** — Vercel watches your GitHub repo and rebuilds your site every time you push`,
      whenToUse: `Start using Git on **day one** of every project:

- Finished a small feature → \`git add .\` + \`git commit\`
- End of a work session → push to GitHub so your work is backed up
- Before trying something risky → create a new branch
- Before deploying to Vercel → code must be on GitHub first
- Applying for jobs → employers often check your GitHub profile`,
      steps: [
        { title: "Install Git", body: "Download from git-scm.com. Open Terminal and run `git --version` — you should see something like `git version 2.x`." },
        { title: "Tell Git who you are (once)", body: "Run `git config --global user.name 'Your Name'` and `git config --global user.email 'you@email.com'`. This name appears on every commit you make." },
        { title: "Create a practice folder", body: "Make a folder called `git-practice`, add a simple `index.html` inside it, then `cd` into that folder in Terminal." },
        { title: "Start tracking the folder", body: "Run `git init`. Git creates a hidden `.git` folder — that is where all your save history lives." },
        { title: "Add a .gitignore first", body: "Create a `.gitignore` file with `node_modules/`, `.env`, and `.DS_Store` inside. This stops secrets and huge folders from ever being committed." },
        { title: "Make your first commit", body: "Run `git add .` then `git commit -m 'Add hello page'`. Run `git status` — it should say 'nothing to commit, working tree clean'." },
        { title: "Make a second commit", body: "Edit `index.html`, then `git add .` and `git commit -m 'Add second paragraph'`. Run `git log --oneline` — you should see 2 saves." },
        { title: "Create a GitHub repo", body: "Go to github.com → New repository → name it `git-practice` → do NOT add a README (you already have local files)." },
        { title: "Connect and push", body: "Copy the repo URL. Run `git remote add origin YOUR_URL` then `git push -u origin main`. Refresh GitHub — your files should appear online." },
      ],
      example: `### add → commit → push (what each step really does)

| Command | What it does | Where code goes |
|---------|--------------|-----------------|
| \`git add .\` | Picks files for the next save | Staging area (temporary) |
| \`git commit -m "msg"\` | Saves a snapshot with a message | Your Mac only |
| \`git push\` | Uploads commits | GitHub |

### A full session from scratch

\`\`\`bash
# 1. Start tracking
git init

# 2. Check what Git sees
git status

# 3. Save locally (do this every time you finish something)
git add .
git commit -m "Add contact form to homepage"

# 4. Upload to GitHub (do this when you want backup or deploy)
git push
\`\`\`

### .gitignore — always create this early

\`\`\`
node_modules/
.env
.env.local
.DS_Store
.next/
\`\`\`

Git will completely ignore these files. They never get committed, never get pushed.

### Good vs bad commit messages

\`\`\`bash
# BAD — future you will not know what changed
git commit -m "fix"
git commit -m "stuff"

# GOOD — describes the actual change
git commit -m "Fix navbar overlap on mobile screens"
git commit -m "Add login form with email validation"
\`\`\`

### Fix: "Permission denied" (403) when pushing

\`\`\`
remote: Permission to someone-else/project.git denied to YourAccount
fatal: unable to access '...': The requested URL returned error: 403
\`\`\`

**What this means:** Your Mac is logged into GitHub as **YourAccount**, but the repo belongs to **someone-else**. You do not have write access — like trying to upload to someone else's Google Drive.

**Fix options:**

1. **Your own project** — create a repo under your account, then:
   \`git remote set-url origin https://github.com/YOUR_USERNAME/project.git\`
2. **Their project** — ask the owner to add you as a collaborator, or fork the repo to your account
3. **Wrong login** — run \`gh auth login\` and sign in with the account that owns the repo`,
      realWorld: "Linux, React, VS Code, and this DevLearn app all use Git. At companies, you push a branch, open a pull request, teammates review your code, then it merges to main. Vercel deploys automatically every time you push to main.",
      commonMistakes: `1. **Thinking commit = push** — \`git commit\` saves locally only. You still need \`git push\` to reach GitHub.

2. **Committing secrets** — never commit \`.env\` files with API keys. Add them to \`.gitignore\`.

3. **Committing node_modules** — it is huge (thousands of files). Add \`node_modules/\` to \`.gitignore\`; teammates run \`npm install\` instead.

4. **403 permission denied** — you are logged into the wrong GitHub account, or pushing to someone else's repo without access.

5. **Vague commit messages** — \`git commit -m "fix"\` tells you nothing six months later.

6. **Never pushing** — local Git alone does not protect you if your laptop dies.`,
      tryIt: `### Practice — do every step in order

1. Create folder \`git-practice\` with a simple \`index.html\`
2. \`cd git-practice\` → \`git init\`
3. Create \`.gitignore\` with \`node_modules/\` and \`.env\` inside
4. \`git add .\` → \`git commit -m "Add hello page"\`
5. Edit \`index.html\` — add a second paragraph
6. \`git add .\` → \`git commit -m "Add second paragraph"\`
7. \`git log --oneline\` — confirm you see **2 commits**

**Bonus:** Create a free GitHub repo under **your** account, run \`git remote add origin URL\`, then \`git push -u origin main\`. Open github.com and confirm your files are there.`,
      quiz: quiz5([
        q("git commit saves your code…", ["Directly to GitHub", "Locally on your computer only", "In the browser", "In package.json"], 1),
        q("git push sends your commits to…", ["VS Code", "GitHub (remote repository)", "npm registry", "Your .gitignore file"], 1),
        q(".gitignore tells Git to…", ["Delete files from your folder", "Skip tracking certain files", "Format your code", "Run npm install"], 1),
        q("A 403 'Permission denied' on git push usually means…", ["Git is not installed", "Wrong GitHub account or no write access", "You need to run npm install", "Your HTML has a syntax error"], 1),
      ]),
    }
  ),

  "npm-package-managers": deep(
    38,
    "npm lets you download ready-made JavaScript libraries (like React) and run project commands (like starting a dev server). This lesson explains Node, npm, package.json, and node_modules in plain English — no jargon.",
    [
      "Explain what Node.js and npm do in simple terms",
      "Create a package.json and install your first package",
      "Understand the difference between npm install and npm run",
      "Know why node_modules is huge and must stay in .gitignore",
    ],
    {
      whatIs: `### Three things to understand first

Most beginners confuse these. Keep them separate:

| Thing | What it is | Simple analogy |
|-------|------------|----------------|
| **Node.js** | Runs JavaScript on your computer (not in a browser) | A JavaScript engine for your Mac |
| **npm** | Downloads and manages code libraries (packages) | An app store for JavaScript code |
| **package.json** | A list of what your project needs | A shopping list + recipe card |

\`\`\`
You write code  →  package.json lists what you need  →  npm install downloads it  →  node_modules folder fills up
\`\`\`

### What is a "package"?

A **package** (also called a **library** or **dependency**) is someone else's code you reuse instead of writing from scratch.

| Need | Package example | Without npm you would… |
|------|-----------------|------------------------|
| Build a UI | react | Write thousands of lines yourself |
| Format dates | dayjs | Write date math by hand |
| Icons | lucide-react | Draw every icon manually |

### Install Node.js — you get npm free

Download **LTS** (Long Term Support) from [nodejs.org](https://nodejs.org). After install, Terminal gives you two commands:

\`\`\`bash
node --version    # e.g. v22.x — runs JavaScript files
npm --version     # e.g. 10.x — installs packages
\`\`\`

### package.json — your project's shopping list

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

| Section | Plain English |
|---------|---------------|
| **dependencies** | Code your app needs to run in production (React, Next.js) |
| **devDependencies** | Tools only used while building (TypeScript, ESLint) — not shipped to users |
| **scripts** | Shortcuts you run with \`npm run <name>\` |

### node_modules — the downloaded code folder

When you run \`npm install\`, npm creates a \`node_modules/\` folder containing **all** downloaded package code.

- Can be **hundreds of MB** (React alone pulls in many sub-packages)
- **Never commit to Git** — add node_modules/ to your .gitignore file
- Teammates run npm install to recreate it from package.json
- package-lock.json pins exact versions so everyone gets identical installs

**Key rule:** You edit package.json. npm fills node_modules. You never hand-edit files inside node_modules.`,
      whyUse: `Nobody writes everything from scratch. Modern web apps use hundreds of packages:

- **React** — UI components
- **Next.js** — routing, server rendering
- **Tailwind** — styling utilities
- **date-fns, axios, lodash** — dates, HTTP, utilities

One command (\`npm install\`) downloads everything. One command (\`npm run dev\`) starts your dev server. Vercel runs the same commands automatically when you deploy.`,
      whenToUse: `Use npm whenever you see a \`package.json\` file — which means almost every modern JavaScript project:

- **Starting a React, Next.js, or Angular app**
- **Cloning a repo from GitHub** — always run \`npm install\` first
- **Adding a new library** — \`npm install package-name\`
- **Running the project** — \`npm run dev\` or \`npm start\``,
      steps: [
        { title: "Install Node.js LTS", body: "Go to nodejs.org → download LTS → install. Open Terminal: run `node --version` and `npm --version`. Both should print version numbers." },
        { title: "Create a practice folder", body: "Run `mkdir npm-test && cd npm-test`. You are now inside an empty project folder." },
        { title: "Create package.json", body: "Run `npm init -y`. The `-y` flag accepts all defaults. This creates `package.json` — your project's shopping list." },
        { title: "Install your first package", body: "Run `npm install dayjs`. Watch: npm downloads dayjs into `node_modules/` and adds it to `dependencies` in package.json. A `package-lock.json` file also appears." },
        { title: "Use the package in code", body: "Create `index.js` with: `const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));`" },
        { title: "Run your file with Node", body: "Run `node index.js`. Today's date prints in Terminal. This proves the downloaded package works." },
        { title: "Add an npm script shortcut", body: "In package.json, under `scripts`, add `\"start\": \"node index.js\"`. Now run `npm run start` — same output, but using a named shortcut." },
        { title: "Add node_modules to .gitignore", body: "Create `.gitignore` with `node_modules/` inside. This folder is recreated by `npm install` — never push it to GitHub." },
      ],
      example: `### npm install vs npm run — do not mix these up

| Command | What it does | When to use |
|---------|--------------|-------------|
| \`npm install\` | Downloads packages into node_modules | First time setup, after cloning a repo, adding a new package |
| \`npm install axios\` | Downloads one specific package | When you need a new library |
| \`npm run dev\` | Runs the "dev" script from package.json | Starting your local dev server |
| \`npm run build\` | Runs the "build" script | Creating production files before deploy |
| \`npm start\` | Runs the "start" script (special shortcut) | Starting a production server |

### Commands you will use every day

\`\`\`bash
npm install              # Install everything listed in package.json
npm install lodash       # Add lodash package
npm uninstall lodash     # Remove lodash
npm run dev              # Start dev server (script name varies per project)
npm run build            # Build for production
\`\`\`

### First time opening any GitHub project

\`\`\`bash
git clone https://github.com/someone/project.git
cd project
npm install      # Step 1 — always do this first
npm run dev      # Step 2 — start the app
\`\`\`

Without \`npm install\`, the project will crash — \`node_modules\` is not on GitHub (it is gitignored).

### What DevLearn's package.json scripts do

\`\`\`json
"scripts": {
  "dev": "next dev",           // npm run dev → local site at localhost:3000
  "build": "next build",       // npm run build → production files
  "start": "next start"        // npm start → run production build locally
}
\`\`\``,
      realWorld: "This DevLearn app has 500+ packages inside node_modules — React, Next.js, Tailwind, Sandpack, and more. You installed them all with one `npm install`. When Vercel deploys, it runs `npm install` then `npm run build` automatically on every git push.",
      commonMistakes: `1. **Confusing npm install with npm run** — install downloads packages; run executes a script from package.json.

2. **Committing node_modules to Git** — it is huge (often 200MB+). Add \`node_modules/\` to \`.gitignore\`. Others run \`npm install\` to recreate it.

3. **Skipping npm install after git clone** — the #1 reason a cloned project "does not work". Always \`npm install\` first.

4. **Deleting package-lock.json** — this file locks exact package versions. Keep it in Git so teammates get identical installs.

5. **Installing globally when local is better** — prefer \`npm install package-name\` (local to project) over \`npm install -g\` unless you truly need a CLI tool everywhere.

6. **Editing files inside node_modules** — your changes get wiped on next \`npm install\`. Never edit there.

7. **"command not found: npm"** — Node.js is not installed. Download LTS from nodejs.org and restart Terminal.`,
      tryIt: `### Practice — do every step in order

1. Create folder \`npm-test\` → \`cd npm-test\`
2. \`npm init -y\` — confirm \`package.json\` was created
3. \`npm install dayjs\` — confirm \`node_modules/\` folder appeared
4. Create \`index.js\`: \`const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));\`
5. \`node index.js\` — today's date should print
6. Open \`package.json\` — find \`dayjs\` under \`dependencies\`
7. Create \`.gitignore\` with \`node_modules/\` inside

**Bonus:** Add \`"start": "node index.js"\` to scripts, then run \`npm run start\` — same result as step 5.`,
      quiz: quiz5([
        q("npm is mainly used to…", ["Write HTML", "Download and manage JavaScript packages", "Deploy to Vercel directly", "Replace Git"], 1),
        q("node_modules contains…", ["Your Git commit history", "Downloaded package code", "Browser bookmarks", "Only your own source files"], 1),
        q("npm install does…", ["Runs the dev server", "Downloads packages listed in package.json", "Commits code to GitHub", "Opens VS Code"], 1),
        q("npm run dev does…", ["Downloads React from the internet", "Runs the 'dev' script from package.json", "Deletes node_modules", "Creates a .git folder"], 1),
        q("node_modules should be gitignored because…", ["It contains passwords", "It is huge and recreated by npm install", "Git cannot read JavaScript", "npm deletes it on push"], 1),
      ]),
    }
  ),

  "project-folder-structure": deep(
    30,
    "Every real project organizes files into predictable folders — pages, components, images, config. This lesson maps a Next.js project tree so you are never lost opening a new codebase.",
    [
      "Navigate root config files: package.json, tsconfig, next.config",
      "Explain app/ or src/app/ as URL-based routing",
      "Place static assets in public/ and UI in components/",
      "Sketch a sensible folder tree for a new app idea",
    ],
    {
      whatIs: `### Why folder structure matters

**Bad project:** 50 files in one folder named \`stuff1.js\`, \`new-final-v2.js\`, \`backup-old.js\`. Nobody can find anything.

**Good project:** Every file has a predictable home. Open any professional repo and you will know where to look within minutes.

### The four folders you will always see

| Folder | What goes inside | Example |
|--------|------------------|---------|
| **app/** or **src/app/** | Pages (each folder = a URL) | \`app/about/page.tsx\` → \`/about\` |
| **components/** | Reusable UI pieces | \`Button.tsx\`, \`Navbar.tsx\` |
| **public/** | Images, favicon (served as-is) | \`public/logo.png\` → \`yoursite.com/logo.png\` |
| **lib/** or **utils/** | Helper functions, API code | \`formatDate.ts\`, \`api.ts\` |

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
    32,
    "DevTools is a built-in debugger inside Chrome and Firefox. This lesson shows you how to inspect HTML/CSS, read JavaScript errors, and check network requests — skills you will use every single day as a developer.",
    [
      "Open DevTools with F12 or Cmd+Option+I",
      "Inspect and temporarily edit HTML/CSS in Elements",
      "Read errors and run commands in Console",
      "Analyze requests, status, and timing in Network",
    ],
    {
      whatIs: `### DevTools = your built-in debugger

Every browser has DevTools built in. Open it with:
- **F12** (Windows/Linux)
- **Cmd + Option + I** (Mac)
- Right-click any element → **Inspect**

### Which tab to open when something breaks

| Problem | Open this tab | What to look for |
|---------|---------------|------------------|
| Button does nothing | **Console** | Red error messages |
| Layout looks wrong | **Elements** | HTML structure + CSS rules |
| Data not loading | **Network** | Failed requests, status codes |
| Page slow on mobile | **Device toolbar** | Responsive width testing |
| Complex JS bug | **Sources** | Breakpoints to pause code |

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
    36,
    "Your code on your laptop is invisible to the world. Deployment puts it on a public URL anyone can visit. This lesson connects GitHub to Vercel and explains the push → auto-deploy workflow professionals use.",
    [
      "Push a tested project to GitHub",
      "Import repo on Vercel and complete first deploy",
      "Run npm run build locally before deploying",
      "Set environment variables in Vercel dashboard, not in code",
    ],
    {
      whatIs: `### Local vs live — two different worlds

| | **On your laptop** | **Deployed (live)** |
|---|---------------------|---------------------|
| **URL** | localhost:3000 | yourapp.vercel.app |
| **Who can see it?** | Only you | Anyone on the internet |
| **How to start** | \`npm run dev\` | Automatic on git push |
| **Speed** | Fast reload for editing | Optimized for visitors |

**Deployment** = putting your code on a public server so the world can access it.

### What happens when you push to GitHub (if Vercel is connected)

\`\`\`
You: git push
  ↓
Vercel sees the new commit
  ↓
Vercel runs: npm install  (downloads packages)
  ↓
Vercel runs: npm run build  (creates production files)
  ↓
Your site updates at yourapp.vercel.app (~1–2 minutes)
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
