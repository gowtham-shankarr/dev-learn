import type { Lesson } from "@/lib/types";

export const getting_startedLessons: Lesson[] = [
  {
    "slug": "what-is-web-development",
    "title": "What is Web Development?",
    "track": "getting-started",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 30,
    "summary": "Web development is building sites and apps people open in a browser. This lesson maps frontend vs backend, traces a URL from click to screen, and shows the exact learning path this course follows — so you know what you are building toward.",
    "objectives": [
      "Define web development and name the three core frontend languages",
      "Separate frontend (visible UI) from backend (server logic and data)",
      "Trace DNS → HTTP → render when you visit a URL",
      "List the course order: HTML → CSS → JavaScript → TypeScript → React/Angular"
    ],
    "whatIs": "### What web developers build\n\n**Web development** is creating **websites** and **web applications** that run in browsers (Chrome, Safari, Firefox, Edge). Users type a URL or tap a link — your code runs on their device and talks to servers over the internet.\n\n### Frontend vs backend\n\n| Layer | What it is | Technologies you will learn |\n|-------|------------|----------------------------|\n| **Frontend** | Everything users see and click | HTML, CSS, JavaScript, TypeScript, React |\n| **Backend** | Servers, databases, APIs, auth | Later tracks (Node, APIs) — not day one |\n\n**Restaurant analogy:**\n- Frontend = dining room, menu, plates (what customers experience)\n- Backend = kitchen, recipes, inventory (hidden work that powers the meal)\n\n### The frontend stack in this course\n\n```\nHTML     → structure (headings, forms, links)\nCSS      → design (colors, layout, responsive)\nJavaScript → interactivity (clicks, data, animations)\nTypeScript → safer JavaScript (catch bugs before run)\nReact      → large apps from reusable components\n```\n\n### What happens when you press Enter on a URL\n\n1. **DNS** turns `developer.mozilla.org` into a server IP address\n2. **HTTPS** opens a secure connection to that server\n3. Browser sends **HTTP GET** — \"give me this page\"\n4. Server responds with **HTML** (+ links to CSS, JS, images)\n5. Browser **parses HTML**, applies **CSS**, runs **JavaScript**, paints the page\n\nYou will debug every step of this chain in later lessons (Network tab, DevTools, deploy).",
    "whyUse": "Every business needs the web — banks, shops, schools, hospitals, social media. Jobs are global and remote-friendly. You only need a laptop and free tools; no CS degree required. Confusion in week one is normal — practice beats passive watching.",
    "whenToUse": "Build a **portfolio**, **landing page**, **todo app**, or **dashboard**. Skip pure web dev for native iOS/Android (different stacks) — though many 'apps' are web views inside a shell.",
    "steps": [
      {
        "title": "Open a site you use daily",
        "body": "Pick amazon.com, youtube.com, or wikipedia.org. Everything visible was built by frontend developers; server actions (login, cart, recommendations) involve backend."
      },
      {
        "title": "Open DevTools → Elements",
        "body": "Right-click any heading → Inspect. The tree on the left is HTML structure — the skeleton of the page. You will write this yourself in the HTML track."
      },
      {
        "title": "Spot frontend pieces",
        "body": "Header, nav, cards, buttons, footer = HTML structure + CSS styling + JavaScript behavior working together."
      },
      {
        "title": "Guess one backend action",
        "body": "Login, save to cart, load your feed — browser sends a request; a server updates a database. You do not see that code in View Source."
      },
      {
        "title": "Write your learning path",
        "body": "Notebook: HTML → CSS → JavaScript → TypeScript → React. Do not skip to React first — frameworks sit on fundamentals."
      },
      {
        "title": "Save the minimal page pattern",
        "body": "Every site starts with DOCTYPE, html, head, body. Copy the example skeleton into a note — you will recreate it in the next lesson."
      }
    ],
    "example": "### Simplest valid page — every site starts here\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, Web!</h1>\n  <p>I am learning web development.</p>\n</body>\n</html>\n```\n\n| Line | Purpose |\n|------|---------|\n| `<!DOCTYPE html>` | Tells browser: modern HTML5 |\n| `<html lang=\"en\">` | Root of the document |\n| `<head>` | Invisible metadata (tab title, charset) |\n| `<body>` | Everything the user sees |\n| `<h1>` / `<p>` | Heading and paragraph — structure only, no styling yet |",
    "realWorld": "| Site | Frontend | Backend role |\n|------|----------|---------------|\n| Google Search | HTML/CSS/JS | Query billions of pages in ms |\n| Instagram | React | Photos, likes, notifications |\n| Your bank | Forms + JS | Password check, account DB |\n| DevLearn | Next.js + React | Serves lessons, could add accounts |",
    "commonMistakes": "1. **React before HTML/CSS/JS** — frameworks are shortcuts, not replacements\n2. **Thinking you need paid tools** — VS Code, Chrome, Git are free\n3. **Only watching tutorials** — you learn by typing, breaking, fixing\n4. **Expecting instant mastery** — two weeks of confusion is normal\n5. **Ignoring backend forever** — even frontend devs must read API responses and status codes",
    "tryIt": "Open three sites you use daily. For each, list two **frontend** things (search bar, video player) and one **backend** action (login, save history). Example — YouTube: player + sidebar = frontend; subscriptions = backend.",
    "quiz": [
      {
        "question": "Buttons, colors, and layout are built with…",
        "options": [
          "Backend only",
          "Frontend (HTML, CSS, JavaScript)",
          "Excel",
          "The OS"
        ],
        "answer": 1
      },
      {
        "question": "Checking your Gmail password happens on…",
        "options": [
          "Browser only",
          "The server (backend)",
          "Your keyboard",
          "A CSS file"
        ],
        "answer": 1
      },
      {
        "question": "Correct beginner order is…",
        "options": [
          "React → HTML",
          "HTML → CSS → JavaScript → frameworks",
          "Angular only",
          "Skip HTML"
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
    "slug": "setting-up-environment",
    "title": "Setting Up Your Environment",
    "track": "getting-started",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 32,
    "summary": "Your dev environment is VS Code, a browser, terminal, and Git. This lesson walks through install, four essential extensions, folder setup, and Live Server preview — the exact workflow you will use every day.",
    "objectives": [
      "Install VS Code and extensions: Live Server, Prettier, ESLint, GitLens",
      "Create a project folder and index.html from the terminal",
      "Run pwd, ls, cd, mkdir confidently",
      "Preview HTML with Live Server and confirm auto-refresh on save"
    ],
    "whatIs": "### Development environment = your daily toolkit\n\n| Tool | Role |\n|------|------|\n| **VS Code** | Write and organize code |\n| **Browser** | Test how pages look and behave |\n| **Terminal** | Run commands: npm, git, mkdir |\n| **Git** | Snapshot history (next lesson) |\n\nProfessionals do not use Notepad or Word. Editors give **syntax highlighting**, **autocomplete**, **integrated terminal**, and **extensions** that match team standards.\n\n### VS Code layout\n\n```\n┌─────────────────────────────────────────┐\n│  EXPLORER  │  EDITOR (your code)      │\n│  (files)   │                          │\n├────────────┴────────────────────────────┤\n│  TERMINAL (npm, git, node)              │\n└─────────────────────────────────────────┘\n```\n\n### Extensions to install now\n\n1. **Live Server** — local preview with auto-refresh\n2. **Prettier** — consistent formatting on save\n3. **ESLint** — catches JS mistakes early\n4. **GitLens** — blame, history inline (pairs with Git lesson)\n\nOpen Extensions: square icon on left sidebar → search name → Install.",
    "whyUse": "Set up once, save hundreds of hours. Teams share `.vscode/extensions.json` so everyone uses the same tools. Terminal commands are how you install React, run builds, and deploy — not optional for modern web dev.",
    "whenToUse": "Before writing any project code. VS Code every session; terminal for npm and git; browser DevTools whenever something looks wrong.",
    "steps": [
      {
        "title": "Download VS Code",
        "body": "https://code.visualstudio.com → Download → Install → open. Pin to dock/taskbar."
      },
      {
        "title": "Install four extensions",
        "body": "Extensions panel → install Live Server, Prettier, ESLint, GitLens. Reload if prompted."
      },
      {
        "title": "Open integrated terminal",
        "body": "View → Terminal (or Ctrl+`). You will run all shell commands here, not a separate app — unless you prefer iTerm."
      },
      {
        "title": "Create project folder",
        "body": "Terminal: mkdir my-first-site && cd my-first-site. Confirm with pwd — you should end inside my-first-site."
      },
      {
        "title": "Add index.html",
        "body": "File → New File → paste HTML skeleton from previous lesson → Save As index.html. Bottom-right must say HTML, not Plain Text."
      },
      {
        "title": "Open with Live Server",
        "body": "Right-click index.html → Open with Live Server. Browser opens http://127.0.0.1:5500. Edit h1 text, save — page updates without manual refresh."
      }
    ],
    "example": "### Terminal commands — memorize these five\n\n```bash\npwd          # where am I?\nls           # list files (dir on Windows)\ncd my-folder # enter folder\ncd ..        # go up one level\nmkdir css    # create folder\ntouch script.js   # empty file (Mac/Linux)\n```\n\n### First file content\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Setup Works</title>\n</head>\n<body>\n  <h1>Hello from VS Code!</h1>\n</body>\n</html>\n```",
    "realWorld": "70%+ of web developers use VS Code. Google, startups, and freelancers share the same editor + terminal + git workflow. Company repos often include .vscode/settings.json for format-on-save.",
    "commonMistakes": "1. **index.html.txt** — check language mode bottom-right\n2. **Opening single file not folder** — File → Open Folder for Explorer tree\n3. **Fear of terminal** — ls and cd cannot break your computer\n4. **Double-click HTML only** — Live Server auto-refresh saves minutes per edit\n5. **Skipping terminal practice** — npm and git are 100% command-line",
    "tryIt": "1) Install VS Code + Live Server. 2) Desktop folder my-portfolio. 3) index.html with your name in h1. 4) Live Server open. 5) Add your city to h1, save — browser updates. Success = name visible + auto-refresh.",
    "quiz": [
      {
        "question": "You write code in…",
        "options": [
          "Chrome",
          "VS Code",
          "Word",
          "Finder"
        ],
        "answer": 1
      },
      {
        "question": "mkdir projects creates…",
        "options": [
          "A deleted folder",
          "A folder named projects",
          "A website",
          "An npm package"
        ],
        "answer": 1
      },
      {
        "question": "Live Server auto-refreshes when you…",
        "options": [
          "Send email",
          "Save HTML",
          "Restart Mac",
          "Run git push"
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
      "html": "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Setup Works!</title>\n</head>\n<body>\n  <h1>Hello, I set up VS Code!</h1>\n  <p>Edit this text and click Run.</p>\n</body>\n</html>",
      "css": "body { font-family: system-ui; padding: 2rem; background: #f0f9ff; }\nh1 { color: #0369a1; }",
      "js": ""
    }
  },
  {
    "slug": "how-internet-works",
    "title": "How the Internet Works",
    "track": "getting-started",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 28,
    "summary": "URLs, DNS, and HTTP connect your browser to servers worldwide. This lesson breaks down each part, walks the request/response cycle, and teaches status codes 200/404/500 — essential for debugging any app.",
    "objectives": [
      "Parse protocol, domain, path, and query in a URL",
      "Explain DNS as domain → IP lookup",
      "Describe HTTP GET request and response body",
      "Read status codes 200, 301, 404, 500 in Network tab"
    ],
    "whatIs": "### Internet = computers + agreed rules (protocols)\n\nFor web developers the key protocol is **HTTP** (HyperText Transfer Protocol). Browsers and servers speak HTTP to exchange HTML, CSS, JS, images, and JSON.\n\n### Journey when you visit a page\n\n```\n1. You type URL\n2. DNS resolves domain → IP (e.g. 151.101.x.x)\n3. TCP + TLS connect (HTTPS = port 443, encrypted)\n4. Browser sends HTTP request (GET /path)\n5. Server responds: status + headers + body\n6. Browser renders HTML, fetches linked assets\n```\n\n### URL anatomy\n\n```\nhttps://shop.example.com/products?id=42&ref=google\n└─┬─┘   └──────┬──────┘└──┬──┘ └────┬────┘\nprotocol   domain      path    query string\n```\n\n### HTTP simplified\n\n**Request:**\n```http\nGET /api/users HTTP/1.1\nHost: api.example.com\nAccept: application/json\n```\n\n**Response:**\n```http\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"users\": [{\"name\": \"Alice\"}]}\n```\n\n### Status codes you will see daily\n\n| Code | Meaning |\n|------|---------|\n| 200 | OK — success |\n| 301/302 | Redirect |\n| 404 | Not found — wrong path |\n| 500 | Server error — backend bug |",
    "whyUse": "Debug faster: is the server down or is my fetch URL wrong? Interviewers ask this. Deployment (Vercel) is your code answering HTTP requests on a public server.",
    "whenToUse": "404 page missing; API fails in Network tab; slow page (too many/large requests); CORS errors (later track).",
    "steps": [
      {
        "title": "Pick a URL to study",
        "body": "Use https://developer.mozilla.org/en-US/docs/Web/HTML — note protocol https, domain, path segments."
      },
      {
        "title": "Open Network tab first",
        "body": "F12 → Network → check Preserve log. Reload. First row is the document request — your main HTML."
      },
      {
        "title": "Read status and timing",
        "body": "Click the row: Headers show status 200, remote IP, response headers. Timing shows DNS, connection, download."
      },
      {
        "title": "Trigger a 404",
        "body": "Add /this-page-does-not-exist-xyz to any site URL. Network shows 404 — browser may show custom error page but status is not 200."
      },
      {
        "title": "Count asset requests",
        "body": "One page often loads 50–200 requests (CSS, JS, fonts, images). Fewer/smaller = faster."
      },
      {
        "title": "Sketch the cycle",
        "body": "Draw: Browser → DNS → Server → Response → Render. Label GET and 200 on your diagram."
      }
    ],
    "example": "### Read Network tab on example.com\n\n1. DevTools → Network → reload\n2. First entry: Name `example.com`, Type `document`, Status `200`\n3. Click → Preview shows HTML; Response tab is raw source\n\n### curl (optional terminal check)\n\n```bash\ncurl -I https://example.com\n# Look for: HTTP/2 200\n```\n\nShows headers only — same status browser sees.",
    "realWorld": "Netflix homepage = 100+ HTTP requests (HTML, chunks, thumbnails, 'Continue Watching' API). Engineers optimize by reducing requests and compressing images. Vercel serves your build over HTTPS globally.",
    "commonMistakes": "1. **Blaming HTML when API failed** — check Network status\n2. **HTTP in production** — always HTTPS for real users\n3. **Ignoring Network on fetch errors** — 404/CORS visible there\n4. **Thinking one request per page** — assets multiply count\n5. **Confusing DNS with hosting** — DNS points name to IP; server still must respond",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand How the Internet Works by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the How the Internet Works example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to How the Internet Works: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain How the Internet Works to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "DNS converts a domain into…",
        "options": [
          "CSS",
          "An IP address",
          "JavaScript",
          "A database"
        ],
        "answer": 1
      },
      {
        "question": "HTTP 404 means…",
        "options": [
          "Success",
          "Page not found",
          "Server crash",
          "Redirect only"
        ],
        "answer": 1
      },
      {
        "question": "In https://api.site.com/users, api.site.com is the…",
        "options": [
          "Protocol",
          "Domain",
          "Query",
          "Port"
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
    "slug": "git-github-basics",
    "title": "Git & GitHub Basics",
    "track": "getting-started",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 32,
    "summary": "Git snapshots code on your machine; GitHub stores it online. This lesson covers init, add, commit, push, .gitignore, and branches — the workflow required for jobs, collaboration, and Vercel deploy.",
    "objectives": [
      "Run git init, add, commit with clear messages",
      "Configure user.name and user.email globally",
      "Push a local repo to GitHub with remote origin",
      "Use .gitignore for node_modules and .env"
    ],
    "whatIs": "### Git vs GitHub\n\n| | Git | GitHub |\n|---|-----|--------|\n| **What** | Version control on your PC | Website hosting Git repos |\n| **Analogy** | Save checkpoints in a game | Cloud backup + collaboration |\n\n```\nLaptop (git commit) → push → GitHub (cloud) → Vercel watches → live URL\n```\n\n### Core concepts\n\n- **Repository (repo)** — folder + full history\n- **Commit** — named snapshot of staged files\n- **Branch** — parallel line of work (main = primary)\n- **Remote** — copy on GitHub (origin)\n- **Push** — upload commits to remote\n\n### Daily commands\n\n```bash\ngit status          # what changed?\ngit add index.html  # stage file\ngit commit -m \"Add contact section\"\ngit push            # send to GitHub\ngit log --oneline   # history\n```",
    "whyUse": "Undo mistakes, experiment on branches, collaborate via pull requests, deploy from GitHub. Employers review your GitHub. Local-only Git dies with your hard drive.",
    "whenToUse": "Day one on every project. Commit after each logical feature. Push before deploy. Branch before risky experiments.",
    "steps": [
      {
        "title": "Install and verify Git",
        "body": "git-scm.com → install. Terminal: git --version. Should print 2.x."
      },
      {
        "title": "Set identity once",
        "body": "git config --global user.name 'Your Name' and user.email 'you@email.com' — appears on every commit."
      },
      {
        "title": "Init first repo",
        "body": "cd git-practice → git init. Hidden .git folder stores all history."
      },
      {
        "title": "First commit",
        "body": "Create index.html → git add . → git commit -m 'Add hello page'. git status should say clean."
      },
      {
        "title": "Second commit practice",
        "body": "Edit file → git add . → git commit -m 'Add second paragraph'. git log --oneline shows 2 commits."
      },
      {
        "title": "Push to GitHub",
        "body": "github.com New repo → copy URL → git remote add origin URL → git push -u origin main. Refresh GitHub — files appear."
      }
    ],
    "example": "### .gitignore (create before first commit)\n\n```\nnode_modules/\n.env\n.DS_Store\ndist/\n```\n\n### Good vs bad commit messages\n\n```bash\n# BAD\ngit commit -m \"fix\"\ngit commit -m \"stuff\"\n\n# GOOD\ngit commit -m \"Fix navbar overlap on mobile\"\ngit commit -m \"Add login form with email validation\"\n```\n\n### Amend only when you forgot files in last commit (same message)\n\n```bash\ngit add forgotten-file.js\ngit commit --amend --no-edit\n```",
    "realWorld": "Linux, React, VS Code use Git. Teams require PRs: branch → review → merge to main. Vercel deploys on push to main automatically.",
    "commonMistakes": "1. **Committing .env with API keys** — use .gitignore\n2. **Giant weekly commits** — small logical steps\n3. **Never pushing** — GitHub is backup + deploy hook\n4. **Vague messages** — future you needs context\n5. **Committing node_modules** — huge, reproducible via npm install",
    "tryIt": "Folder git-practice + index.html → git init → add + commit → edit → second commit → git log --oneline (2 lines). Bonus: GitHub repo + push. Add .gitignore with node_modules/ before pushing a Node project.",
    "quiz": [
      {
        "question": "git commit saves…",
        "options": [
          "To GitHub only",
          "A local snapshot of staged files",
          "Browser cache",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "git push sends commits to…",
        "options": [
          "VS Code",
          "Remote like GitHub",
          "npm",
          "DNS"
        ],
        "answer": 1
      },
      {
        "question": ".gitignore tells Git to…",
        "options": [
          "Delete files",
          "Skip tracking certain paths",
          "Format code",
          "Run build"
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
    "slug": "npm-package-managers",
    "title": "npm & Package Managers",
    "track": "getting-started",
    "level": "base",
    "order": 5,
    "estimatedMinutes": 30,
    "summary": "npm installs libraries and runs scripts for modern JavaScript projects. This lesson covers Node install, package.json, dependencies vs devDependencies, node_modules, and the commands every React/Next app uses.",
    "objectives": [
      "Install Node LTS and verify node and npm versions",
      "Create package.json with npm init -y",
      "Install, use, and uninstall a package locally",
      "Run npm run dev and explain why node_modules is gitignored"
    ],
    "whatIs": "### npm = Node Package Manager\n\nInstalling **Node.js** from nodejs.org (LTS) gives you:\n- **node** — runs JavaScript outside the browser\n- **npm** — downloads packages from the registry\n\n### package.json — project recipe\n\n```json\n{\n  \"name\": \"my-todo-app\",\n  \"version\": \"1.0.0\",\n  \"scripts\": {\n    \"dev\": \"next dev\",\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  },\n  \"dependencies\": {\n    \"react\": \"^19.0.0\",\n    \"next\": \"^16.0.0\"\n  },\n  \"devDependencies\": {\n    \"typescript\": \"^5.0.0\"\n  }\n}\n```\n\n| Field | Purpose |\n|-------|---------|\n| dependencies | Needed at runtime in production |\n| devDependencies | Build/test tools only |\n| scripts | Shortcuts: npm run dev |\n\n### node_modules\n\nFolder containing **all installed code** — can be 100MB–1GB. Never commit it; teammates run `npm install` to recreate from package.json + package-lock.json.",
    "whyUse": "Reuse battle-tested libraries (dates, icons, React itself). One npm install pulls hundreds of deps. Vercel runs npm install && npm run build on every deploy.",
    "whenToUse": "Any project with package.json — React, Next, Angular, Vite, tooling (TypeScript, Tailwind, ESLint).",
    "steps": [
      {
        "title": "Install Node LTS",
        "body": "nodejs.org → LTS download → install. Terminal: node --version and npm --version."
      },
      {
        "title": "Create empty project",
        "body": "mkdir npm-test && cd npm-test && npm init -y — creates package.json with defaults."
      },
      {
        "title": "Install dayjs",
        "body": "npm install dayjs — adds to node_modules and dependencies in package.json. package-lock.json pins exact versions."
      },
      {
        "title": "Write a script file",
        "body": "Create index.js: const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));"
      },
      {
        "title": "Run with node",
        "body": "node index.js — prints today's date. Proves package import works."
      },
      {
        "title": "Add npm script",
        "body": "In package.json scripts add \"start\": \"node index.js\". Run npm run start — same output, standard pattern."
      }
    ],
    "example": "### Command cheat sheet\n\n```bash\nnpm install              # all deps from lock file\nnpm install axios        # add dependency\nnpm install -D vitest    # devDependency\nnpm uninstall axios\nnpm run dev              # runs \"dev\" script\nnpm update               # bump within semver ranges\n```\n\n### After cloning any repo\n\n```bash\ngit clone <url>\ncd <project>\nnpm install    # always first step\nnpm run dev    # start local server\n```",
    "realWorld": "DevLearn has 500+ packages in node_modules from one npm install. CI/CD and Vercel repeat install + build on every push. lock file keeps teammates on identical versions.",
    "commonMistakes": "1. **Committing node_modules** — add to .gitignore\n2. **Global install habit** — prefer local npm install pkg\n3. **Deleting package-lock.json** — breaks reproducible builds\n4. **Wrong Node version** — use LTS; check .nvmrc if present\n5. **Running npm start vs npm run start** — start is special alias; custom scripts need npm run",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand npm & Package Managers by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the npm & Package Managers example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to npm & Package Managers: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain npm & Package Managers to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "package.json lists…",
        "options": [
          "HTML tags",
          "Dependencies and scripts",
          "DNS records",
          "Git branches"
        ],
        "answer": 1
      },
      {
        "question": "node_modules contains…",
        "options": [
          "Git history",
          "Installed package source code",
          "Browser cache",
          "Only CSS"
        ],
        "answer": 1
      },
      {
        "question": "npm run dev runs…",
        "options": [
          "A script named dev from package.json",
          "Deletes project",
          "Opens GitHub",
          "Formats disk"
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
    "slug": "project-folder-structure",
    "title": "Project Folder Structure",
    "track": "getting-started",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 28,
    "summary": "Real projects follow conventions so anyone can find pages, components, and config in seconds. This lesson maps a Next.js-style tree — app routes, components, public, lib — and how to plan structure for your own apps.",
    "objectives": [
      "Navigate root config files: package.json, tsconfig, next.config",
      "Explain app/ or src/app/ as URL-based routing",
      "Place static assets in public/ and UI in components/",
      "Sketch a sensible folder tree for a new app idea"
    ],
    "whatIs": "### Why structure matters\n\nBad: 50 files in one folder — stuff1.js, new-final-v2.js. Good: predictable paths — components/Button.tsx, lib/api.ts.\n\n**Convention over chaos** — teams assume:\n- Pages live under **app/** or **pages/**\n- Reusable UI in **components/**\n- Static files in **public/**\n- Shared logic in **lib/** or **utils/**\n\n### Typical Next.js layout\n\n```\nmy-app/\n├── package.json          # deps + scripts\n├── tsconfig.json         # TypeScript config\n├── next.config.ts        # framework settings\n├── public/               # favicon, images (URL /logo.png)\n├── src/\n│   ├── app/              # routes: app/about/page.tsx → /about\n│   ├── components/       # Navbar, Card, Button\n│   └── lib/              # helpers, API client\n└── .gitignore\n```\n\n### File → URL mapping (App Router)\n\n```\nsrc/app/page.tsx           → /\nsrc/app/about/page.tsx     → /about\nsrc/app/blog/[slug]/page.tsx → /blog/hello-world\n```\n\nBracket folders = **dynamic segments** (you will use these in React track).",
    "whyUse": "Scales from solo projects to 100-person teams. Interviewers scan repos for organization. CLI tools (create-next-app) generate the same shape — learn once, navigate everywhere.",
    "whenToUse": "Starting React/Next/Angular; joining a team; open-sourcing portfolio work.",
    "steps": [
      {
        "title": "List root config files",
        "body": "package.json (deps), tsconfig.json (types), next.config (build). Touch rarely after setup."
      },
      {
        "title": "Find the app router folder",
        "body": "src/app/ or app/ — each folder with page.tsx is a route. Open page.tsx at root — that's home."
      },
      {
        "title": "Locate components",
        "body": "components/ui for primitives; components/feature for page-specific pieces. Import into pages."
      },
      {
        "title": "Check public/",
        "body": "Files served at site root — public/og.png → yoursite.com/og.png. No import needed in JSX for simple img src."
      },
      {
        "title": "Find lib or utils",
        "body": "fetch wrappers, formatDate, cn() helper — not UI, shared logic."
      },
      {
        "title": "Design on paper",
        "body": "Before coding Recipe App: list routes, shared Nav, API helper, images folder — then create folders matching plan."
      }
    ],
    "example": "### DevLearn-style structure\n\n```\ndevelopment-learning/\n├── src/\n│   ├── app/                 # pages: /, /learn, /playground\n│   ├── components/\n│   │   ├── ui/              # buttons, cards\n│   │   └── learning/        # lesson UI\n│   ├── content/lessons/     # curriculum data\n│   └── lib/                 # types, progress utils\n├── public/\n├── package.json\n└── README.md\n```\n\n### Split rule of thumb\n\nWhen a single file exceeds **~200 lines** or mixes layout + data + styles — extract a component.",
    "realWorld": "create-next-app, Angular CLI, and Vite templates all scaffold similar trees. Open any job's sample repo — you will recognize app/, components/, public/ within minutes.",
    "commonMistakes": "1. **One giant file** — split into components early\n2. **Random folder names** — my-stuff, new-folder-2\n3. **Images only in src without import plan** — public/ for static URLs\n4. **Secrets in repo** — .env.local gitignored; never in components/\n5. **Duplicating utils** — one lib/format.ts, not copy-paste per page",
    "tryIt": "On paper or in a text file, sketch folders for a Recipe App: home, list, detail routes; Navbar component; api.ts helper; images. Compare to the Next.js example above — adjust names to match conventions.",
    "quiz": [
      {
        "question": "Next.js App Router pages live in…",
        "options": [
          "node_modules/",
          "app/ or src/app/",
          "package.json",
          ".git/"
        ],
        "answer": 1
      },
      {
        "question": "public/ is for…",
        "options": [
          "Secret keys",
          "Static files like favicon",
          "Git objects",
          "npm cache"
        ],
        "answer": 1
      },
      {
        "question": "Reusable UI belongs in…",
        "options": [
          "components/",
          "README only",
          ".env",
          "package-lock"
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
    "slug": "browser-devtools",
    "title": "Browser DevTools",
    "track": "getting-started",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 30,
    "summary": "Chrome DevTools is how professionals inspect HTML/CSS, catch JS errors, and audit network traffic. This lesson walks Elements, Console, Network, device mode, and breakpoints — skills you will use every debugging session.",
    "objectives": [
      "Open DevTools with F12 or Cmd+Option+I",
      "Inspect and temporarily edit HTML/CSS in Elements",
      "Read errors and run commands in Console",
      "Analyze requests, status, and timing in Network"
    ],
    "whatIs": "### DevTools = built-in browser debugger\n\nOpen: **F12**, **Cmd+Option+I** (Mac), **Ctrl+Shift+I** (Win), or right-click → Inspect.\n\n| Tab | Use when |\n|-----|----------|\n| **Elements** | Wrong layout, wrong HTML, test CSS |\n| **Console** | JS errors, quick experiments, console.log |\n| **Network** | Slow page, failed fetch, status codes |\n| **Sources** | Breakpoints, step through code |\n| **Application** | localStorage, cookies (later) |\n\n### Elements workflow\n\n1. Select element in tree (or click pointer icon → click page)\n2. **Styles** panel — toggle properties, see overridden rules struck through\n3. **Computed** — final values after cascade\n4. Edits are **temporary** — copy fixes to your real CSS file\n\n### Console is a live JS REPL\n\n```javascript\ndocument.title = \"Testing DevTools\";\ndocument.querySelectorAll('a').length;\nconsole.log({ clicked: true, at: Date.now() });\n```\n\nRed messages = **errors** — click stack trace to jump to Sources line.",
    "whyUse": "Fix layout without guessing. See exact line of JS crash. Prove API returned 404 vs CORS. Simulate mobile without a device. No DevTools = blind debugging.",
    "whenToUse": "Button dead → Console. Layout broken → Elements. Data missing → Network. Performance → Network waterfall + Performance tab.",
    "steps": [
      {
        "title": "Open Elements on any site",
        "body": "Right-click a heading → Inspect. Hover nodes — page highlights matching box. See HTML structure you will author in HTML track."
      },
      {
        "title": "Toggle a CSS property",
        "body": "Styles panel → uncheck background-color or font-size — instant visual proof before editing your stylesheet."
      },
      {
        "title": "Console experiments",
        "body": "Console tab → run document.querySelector('h1').textContent = 'Changed!' — executes only in your browser, not on server."
      },
      {
        "title": "Network reload audit",
        "body": "Network → disable cache (while DevTools open) → reload. Sort by Time — find slowest assets. Click row for status and headers."
      },
      {
        "title": "Device toolbar",
        "body": "Cmd+Shift+M / phone icon — pick iPhone width, test responsive layout."
      },
      {
        "title": "Optional breakpoint",
        "body": "Sources → open a .js file → click line number — execution pauses; inspect variables in Scope panel."
      }
    ],
    "example": "### Debug checklist\n\n```\nSymptom              → Tab        → Look for\n─────────────────────────────────────────────\nButton does nothing  → Console    → Red TypeError\nWrong color/spacing  → Elements   → Overridden CSS\nAPI empty            → Network    → Status 4xx/5xx\nLayout on phone      → Device bar → Width breakpoints\n```\n\n### console methods\n\n```javascript\nconsole.log(\"debug\", data);\nconsole.warn(\"deprecated API\");\nconsole.error(\"failed\", err);\nconsole.table([{ id: 1, name: \"A\" }]);\n```",
    "realWorld": "Facebook engineers reproduce user bugs by matching Console stack traces. Support asks for Network HAR export. You will live in DevTools more than any single npm package.",
    "commonMistakes": "1. **console.log only** — Sources breakpoints for async bugs\n2. **Skipping Network on fetch** — 404/CORS show there, not in editor\n3. **Thinking DevTools CSS saves** — refresh wipes; copy to project\n4. **Closed DevTools on mobile test** — device toolbar needs it open\n5. **Ignoring red Console count** — badge shows error count before users report",
    "tryIt": "Any website: Elements → change a heading text. Console → alert('DevTools works!'). Network → reload → count requests and note document status. On DevLearn: inspect sidebar — how many lesson links in the tree?",
    "quiz": [
      {
        "question": "JavaScript errors show in…",
        "options": [
          "Elements",
          "Console",
          "Network only",
          "Settings"
        ],
        "answer": 1
      },
      {
        "question": "Network tab lists…",
        "options": [
          "Git commits",
          "HTTP requests with status",
          "npm packages",
          "Only images"
        ],
        "answer": 1
      },
      {
        "question": "CSS edits in DevTools are…",
        "options": [
          "Permanent on server",
          "Temporary until refresh",
          "Saved to GitHub",
          "Written to package.json"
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
      "html": "<h1 id=\"title\">Original Title</h1>\n<button id=\"btn\">Click Me</button>\n<p id=\"out\"></p>",
      "css": "body { font-family: system-ui; padding: 2rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; }",
      "js": "document.getElementById('btn').addEventListener('click', () => {\n  document.getElementById('title').textContent = 'Changed via JS!';\n  document.getElementById('out').textContent = 'Open DevTools Console to see the log below:';\n  console.log('Button was clicked at', new Date().toLocaleTimeString());\n});"
    }
  },
  {
    "slug": "deploying-to-vercel",
    "title": "Deploying to Vercel",
    "track": "getting-started",
    "level": "base",
    "order": 8,
    "estimatedMinutes": 35,
    "summary": "Deployment puts your app on a public HTTPS URL. This lesson connects GitHub to Vercel, explains build vs dev, environment variables, and the push-to-deploy loop professionals use daily.",
    "objectives": [
      "Push a tested project to GitHub",
      "Import repo on Vercel and complete first deploy",
      "Run npm run build locally before deploying",
      "Set environment variables in Vercel dashboard, not in code"
    ],
    "whatIs": "### Deployment = code on a server the world can reach\n\n**Local:** http://localhost:3000 — only your machine.\n**Production:** https://yourapp.vercel.app — global CDN, HTTPS, optimized build.\n\n### Vercel pipeline (on git push)\n\n```\ngit push origin main\n    ↓\nVercel detects commit\n    ↓\nnpm install\n    ↓\nnpm run build\n    ↓\nDeploy static/server output to edge network\n    ↓\nLive URL updated (~1–2 min)\n```\n\n### Dev vs production\n\n| | npm run dev | Production (Vercel) |\n|---|-------------|---------------------|\n| URL | localhost | *.vercel.app |\n| Build | Fast, unoptimized | Minified, cached |\n| Errors | Verbose overlays | User-facing pages |\n| Audience | You | Everyone |\n\n### Environment variables\n\nSecrets (API keys, database URLs) go in **Vercel → Project → Settings → Environment Variables** — never committed in .env to Git. Vercel injects them at build/runtime.",
    "whyUse": "Portfolio URLs for resumes. Share demos without sending zip files. Preview deployments per PR. Same workflow from hobby to production scale.",
    "whenToUse": "Project builds locally, ready to share. Learning CI/CD basics. Client or employer needs a live link.",
    "steps": [
      {
        "title": "Verify local build",
        "body": "In project root: npm run build. Fix any TypeScript or compile errors before touching Vercel — deploy fails on same errors."
      },
      {
        "title": "Push to GitHub",
        "body": "git init (if needed), commit all, create github.com repo, git remote add origin, git push -u origin main. Vercel needs code on GitHub (or GitLab/Bitbucket)."
      },
      {
        "title": "Sign up Vercel with GitHub",
        "body": "vercel.com → Continue with GitHub — grants repo access for import."
      },
      {
        "title": "Import project",
        "body": "Add New → Project → select repo. Framework preset auto-detects Next.js. Root directory . unless monorepo."
      },
      {
        "title": "Deploy",
        "body": "Click Deploy — watch build logs. Success gives production URL my-app.vercel.app."
      },
      {
        "title": "Test auto-deploy",
        "body": "Change README or visible text → commit → push → Vercel dashboard shows new deployment. Friend opens URL on phone — confirms public access."
      }
    ],
    "example": "### End-to-end deploy commands\n\n```bash\n# Before first deploy\nnpm run build\n\ngit add .\ngit commit -m \"Prepare for deploy\"\ngit push origin main\n\n# After connected — every feature:\ngit add .\ngit commit -m \"Add about page\"\ngit push origin main\n# Vercel rebuilds automatically\n```\n\n### Custom domain (later)\n\nVercel → Domains → add yoursite.com → follow DNS records at registrar.",
    "realWorld": "DevLearn, thousands of startups, and Next.js docs sites use Vercel. push → preview URL on PRs → merge → production is standard across the industry.",
    "commonMistakes": "1. **Skipping npm run build locally** — discover errors early\n2. **API keys in Git** — Vercel env vars + .env.local gitignored\n3. **Manual upload only** — lose auto-deploy on push\n4. **Wrong root directory** — monorepos need subfolder setting\n5. **Ignoring build logs** — read failed step (install vs build vs env missing)",
    "tryIt": "Run npm run build in this repo — confirm success. Create GitHub repo, push code, import to Vercel, deploy. Share URL with someone on another network/device. Change one visible string, push, confirm new deployment.",
    "quiz": [
      {
        "question": "Vercel deploys when you…",
        "options": [
          "Email support",
          "Push to connected GitHub repo",
          "Open VS Code",
          "Clear cache"
        ],
        "answer": 1
      },
      {
        "question": "npm run build produces…",
        "options": [
          "Git commit",
          "Optimized production output",
          "New npm package",
          "DNS record"
        ],
        "answer": 1
      },
      {
        "question": "Production URL differs from localhost because…",
        "options": [
          "Different language",
          "Code runs on public servers for anyone",
          "No HTML",
          "Git disabled"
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
