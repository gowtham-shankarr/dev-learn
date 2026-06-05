import type { Lesson } from "@/lib/types";

export const getting_startedLessons: Lesson[] = [
  {
    "slug": "what-is-web-development",
    "title": "What is Web Development?",
    "track": "getting-started",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 32,
    "summary": "Web development is building websites and apps people open in a browser. This lesson explains frontend vs backend in plain English, shows what happens when you visit a URL, and maps the exact learning path this course follows.",
    "objectives": [
      "Define web development and name the three core frontend languages",
      "Separate frontend (visible UI) from backend (server logic and data)",
      "Trace DNS → HTTP → render when you visit a URL",
      "List the course order: HTML → CSS → JavaScript → TypeScript → React/Angular"
    ],
    "whatIs": "### What is web development?\n\n**Web development** means building **websites** and **web apps** that people open in a browser (Chrome, Safari, Firefox). You write code → users visit a URL → your code runs on their screen.\n\n### Frontend vs backend — the most important split\n\n| | **Frontend** | **Backend** |\n|---|-------------|-------------|\n| **What users see?** | Yes — buttons, colors, text | No — hidden behind the scenes |\n| **Runs where?** | In the user's browser | On a remote server |\n| **You learn it when?** | Right now (this course) | Later tracks |\n\n**Restaurant analogy:**\n- **Frontend** = dining room, menu, plates (what customers see and touch)\n- **Backend** = kitchen, recipes, inventory (work you never see, but powers everything)\n\nWhen you click \"Add to Cart\" on Amazon, the **button** is frontend. Saving your cart to a database is **backend**.\n\n### The frontend stack in this course\n\n```\nHTML     → structure (headings, forms, links)\nCSS      → design (colors, layout, responsive)\nJavaScript → interactivity (clicks, data, animations)\nTypeScript → safer JavaScript (catch bugs before run)\nReact      → large apps from reusable components\n```\n\n### What happens when you press Enter on a URL\n\n1. **DNS** turns `developer.mozilla.org` into a server IP address\n2. **HTTPS** opens a secure connection to that server\n3. Browser sends **HTTP GET** — \"give me this page\"\n4. Server responds with **HTML** (+ links to CSS, JS, images)\n5. Browser **parses HTML**, applies **CSS**, runs **JavaScript**, paints the page\n\nYou will debug every step of this chain in later lessons (Network tab, DevTools, deploy).",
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
    "estimatedMinutes": 34,
    "summary": "Before writing code, you need four free tools: VS Code, a browser, Terminal, and Git. This lesson installs everything step by step and previews your first HTML page in the browser.",
    "objectives": [
      "Install VS Code and extensions: Live Server, Prettier, ESLint, GitLens",
      "Create a project folder and index.html from the terminal",
      "Run pwd, ls, cd, mkdir confidently",
      "Preview HTML with Live Server and confirm auto-refresh on save"
    ],
    "whatIs": "### Your dev environment = four free tools\n\nThink of these as your workshop. Set them up once, use them every day:\n\n| Tool | What it does | Analogy |\n|------|--------------|---------|\n| **VS Code** | Where you write and organize code | Your workbench |\n| **Browser** | Where you test how pages look | Your preview window |\n| **Terminal** | Where you type commands (npm, git) | Your control panel |\n| **Git** | Saves snapshots of your code | Save points (next lesson) |\n\nProfessionals never use Notepad or Word. VS Code gives you **colored syntax**, **auto-complete**, a **built-in terminal**, and **extensions** that add superpowers.\n\n### VS Code layout\n\n```\n┌─────────────────────────────────────────┐\n│  EXPLORER  │  EDITOR (your code)      │\n│  (files)   │                          │\n├────────────┴────────────────────────────┤\n│  TERMINAL (npm, git, node)              │\n└─────────────────────────────────────────┘\n```\n\n### Extensions to install now\n\n1. **Live Server** — local preview with auto-refresh\n2. **Prettier** — consistent formatting on save\n3. **ESLint** — catches JS mistakes early\n4. **GitLens** — blame, history inline (pairs with Git lesson)\n\nOpen Extensions: square icon on left sidebar → search name → Install.",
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
    "estimatedMinutes": 30,
    "summary": "When you visit a website, your browser talks to a server across the internet. This lesson explains URLs, DNS, and HTTP in plain English — plus the status codes (200, 404, 500) you will see when debugging.",
    "objectives": [
      "Parse protocol, domain, path, and query in a URL",
      "Explain DNS as domain → IP lookup",
      "Describe HTTP GET request and response body",
      "Read status codes 200, 301, 404, 500 in Network tab"
    ],
    "whatIs": "### How visiting a website actually works\n\nWhen you type a URL and press Enter, six things happen:\n\n```\n1. You type: https://example.com/about\n2. DNS looks up the domain → finds server IP address (like a phone book)\n3. Browser connects securely (HTTPS = encrypted)\n4. Browser asks: \"Give me the /about page\" (HTTP request)\n5. Server replies with HTML + status code (HTTP response)\n6. Browser renders the page, loads CSS, images, JavaScript\n```\n\n**HTTP** (HyperText Transfer Protocol) is the language browsers and servers use to talk. You will see HTTP in the Network tab every time you debug.\n\n### URL anatomy\n\n```\nhttps://shop.example.com/products?id=42&ref=google\n└─┬─┘   └──────┬──────┘└──┬──┘ └────┬────┘\nprotocol   domain      path    query string\n```\n\n### HTTP simplified\n\n**Request:**\n```http\nGET /api/users HTTP/1.1\nHost: api.example.com\nAccept: application/json\n```\n\n**Response:**\n```http\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"users\": [{\"name\": \"Alice\"}]}\n```\n\n### Status codes you will see daily\n\n| Code | Meaning |\n|------|---------|\n| 200 | OK — success |\n| 301/302 | Redirect |\n| 404 | Not found — wrong path |\n| 500 | Server error — backend bug |",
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
    "estimatedMinutes": 38,
    "summary": "Git saves snapshots of your code on your computer. GitHub stores those snapshots online. This lesson explains the three places your code lives, the five commands you use every day, and how to fix common push errors — in plain English.",
    "objectives": [
      "Explain the difference between your folder, Git, and GitHub",
      "Run git add, commit, and push in the correct order",
      "Create a .gitignore so secrets and node_modules stay off GitHub",
      "Fix a 403 permission error when pushing to the wrong account"
    ],
    "whatIs": "### Three places your code lives\n\nMost beginners mix these up. Keep them separate:\n\n| Place | What it is | Real-world analogy |\n|-------|------------|-------------------|\n| **Your folder** | The files you edit in VS Code | Your notebook |\n| **Git** | Save history stored in a hidden `.git` folder on your Mac | Save checkpoints in a video game |\n| **GitHub** | Your code backed up on the internet | Google Drive for code |\n\n```\nYour folder  →  git commit (local save)  →  git push  →  GitHub (online backup)\n```\n\n### Git vs GitHub — not the same thing\n\n| | **Git** | **GitHub** |\n|---|---------|------------|\n| **Where** | On your computer | On the web (github.com) |\n| **Job** | Track every change you make | Store repos + collaborate |\n| **Works offline?** | Yes | No — needs internet |\n\n### Words you will hear\n\n- **Repository (repo)** — your project folder + all its save history\n- **Stage** — mark files as ready to save (`git add`)\n- **Commit** — take a named snapshot on your computer (`git commit`)\n- **Push** — upload your commits to GitHub (`git push`)\n- **Remote** — the GitHub copy your computer talks to (usually called `origin`)\n- **Branch** — a separate line of work; `main` is the default primary branch\n- **.gitignore** — a list of files Git should never track (secrets, `node_modules`, etc.)\n\n### The one workflow to memorize\n\n```bash\ngit status                    # What changed?\ngit add .                     # Stage everything for the next save\ngit commit -m \"What you did\"  # Save locally on your Mac\ngit push                      # Upload to GitHub\n```\n\n**Important:** `git commit` does **not** send code to GitHub. Only `git push` does.",
    "whyUse": "Without Git, one bad edit can erase hours of work. With Git you can:\n\n- **Undo** mistakes — go back to any previous save\n- **Experiment safely** — try ideas on a branch without breaking working code\n- **Collaborate** — teammates work on the same project without overwriting each other\n- **Back up** — `git push` copies your history to GitHub (protects against a dead hard drive)\n- **Deploy** — Vercel watches your GitHub repo and rebuilds your site every time you push",
    "whenToUse": "Start using Git on **day one** of every project:\n\n- Finished a small feature → `git add .` + `git commit`\n- End of a work session → push to GitHub so your work is backed up\n- Before trying something risky → create a new branch\n- Before deploying to Vercel → code must be on GitHub first\n- Applying for jobs → employers often check your GitHub profile",
    "steps": [
      {
        "title": "Install Git",
        "body": "Download from git-scm.com. Open Terminal and run `git --version` — you should see something like `git version 2.x`."
      },
      {
        "title": "Tell Git who you are (once)",
        "body": "Run `git config --global user.name 'Your Name'` and `git config --global user.email 'you@email.com'`. This name appears on every commit you make."
      },
      {
        "title": "Create a practice folder",
        "body": "Make a folder called `git-practice`, add a simple `index.html` inside it, then `cd` into that folder in Terminal."
      },
      {
        "title": "Start tracking the folder",
        "body": "Run `git init`. Git creates a hidden `.git` folder — that is where all your save history lives."
      },
      {
        "title": "Add a .gitignore first",
        "body": "Create a `.gitignore` file with `node_modules/`, `.env`, and `.DS_Store` inside. This stops secrets and huge folders from ever being committed."
      },
      {
        "title": "Make your first commit",
        "body": "Run `git add .` then `git commit -m 'Add hello page'`. Run `git status` — it should say 'nothing to commit, working tree clean'."
      },
      {
        "title": "Make a second commit",
        "body": "Edit `index.html`, then `git add .` and `git commit -m 'Add second paragraph'`. Run `git log --oneline` — you should see 2 saves."
      },
      {
        "title": "Create a GitHub repo",
        "body": "Go to github.com → New repository → name it `git-practice` → do NOT add a README (you already have local files)."
      },
      {
        "title": "Connect and push",
        "body": "Copy the repo URL. Run `git remote add origin YOUR_URL` then `git push -u origin main`. Refresh GitHub — your files should appear online."
      }
    ],
    "example": "### add → commit → push (what each step really does)\n\n| Command | What it does | Where code goes |\n|---------|--------------|-----------------|\n| `git add .` | Picks files for the next save | Staging area (temporary) |\n| `git commit -m \"msg\"` | Saves a snapshot with a message | Your Mac only |\n| `git push` | Uploads commits | GitHub |\n\n### A full session from scratch\n\n```bash\n# 1. Start tracking\ngit init\n\n# 2. Check what Git sees\ngit status\n\n# 3. Save locally (do this every time you finish something)\ngit add .\ngit commit -m \"Add contact form to homepage\"\n\n# 4. Upload to GitHub (do this when you want backup or deploy)\ngit push\n```\n\n### .gitignore — always create this early\n\n```\nnode_modules/\n.env\n.env.local\n.DS_Store\n.next/\n```\n\nGit will completely ignore these files. They never get committed, never get pushed.\n\n### Good vs bad commit messages\n\n```bash\n# BAD — future you will not know what changed\ngit commit -m \"fix\"\ngit commit -m \"stuff\"\n\n# GOOD — describes the actual change\ngit commit -m \"Fix navbar overlap on mobile screens\"\ngit commit -m \"Add login form with email validation\"\n```\n\n### Fix: \"Permission denied\" (403) when pushing\n\n```\nremote: Permission to someone-else/project.git denied to YourAccount\nfatal: unable to access '...': The requested URL returned error: 403\n```\n\n**What this means:** Your Mac is logged into GitHub as **YourAccount**, but the repo belongs to **someone-else**. You do not have write access — like trying to upload to someone else's Google Drive.\n\n**Fix options:**\n\n1. **Your own project** — create a repo under your account, then:\n   `git remote set-url origin https://github.com/YOUR_USERNAME/project.git`\n2. **Their project** — ask the owner to add you as a collaborator, or fork the repo to your account\n3. **Wrong login** — run `gh auth login` and sign in with the account that owns the repo",
    "realWorld": "Linux, React, VS Code, and this DevLearn app all use Git. At companies, you push a branch, open a pull request, teammates review your code, then it merges to main. Vercel deploys automatically every time you push to main.",
    "commonMistakes": "1. **Thinking commit = push** — `git commit` saves locally only. You still need `git push` to reach GitHub.\n\n2. **Committing secrets** — never commit `.env` files with API keys. Add them to `.gitignore`.\n\n3. **Committing node_modules** — it is huge (thousands of files). Add `node_modules/` to `.gitignore`; teammates run `npm install` instead.\n\n4. **403 permission denied** — you are logged into the wrong GitHub account, or pushing to someone else's repo without access.\n\n5. **Vague commit messages** — `git commit -m \"fix\"` tells you nothing six months later.\n\n6. **Never pushing** — local Git alone does not protect you if your laptop dies.",
    "tryIt": "### Practice — do every step in order\n\n1. Create folder `git-practice` with a simple `index.html`\n2. `cd git-practice` → `git init`\n3. Create `.gitignore` with `node_modules/` and `.env` inside\n4. `git add .` → `git commit -m \"Add hello page\"`\n5. Edit `index.html` — add a second paragraph\n6. `git add .` → `git commit -m \"Add second paragraph\"`\n7. `git log --oneline` — confirm you see **2 commits**\n\n**Bonus:** Create a free GitHub repo under **your** account, run `git remote add origin URL`, then `git push -u origin main`. Open github.com and confirm your files are there.",
    "quiz": [
      {
        "question": "git commit saves your code…",
        "options": [
          "Directly to GitHub",
          "Locally on your computer only",
          "In the browser",
          "In package.json"
        ],
        "answer": 1
      },
      {
        "question": "git push sends your commits to…",
        "options": [
          "VS Code",
          "GitHub (remote repository)",
          "npm registry",
          "Your .gitignore file"
        ],
        "answer": 1
      },
      {
        "question": ".gitignore tells Git to…",
        "options": [
          "Delete files from your folder",
          "Skip tracking certain files",
          "Format your code",
          "Run npm install"
        ],
        "answer": 1
      },
      {
        "question": "A 403 'Permission denied' on git push usually means…",
        "options": [
          "Git is not installed",
          "Wrong GitHub account or no write access",
          "You need to run npm install",
          "Your HTML has a syntax error"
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
    "estimatedMinutes": 38,
    "summary": "npm lets you download ready-made JavaScript libraries (like React) and run project commands (like starting a dev server). This lesson explains Node, npm, package.json, and node_modules in plain English — no jargon.",
    "objectives": [
      "Explain what Node.js and npm do in simple terms",
      "Create a package.json and install your first package",
      "Understand the difference between npm install and npm run",
      "Know why node_modules is huge and must stay in .gitignore"
    ],
    "whatIs": "### Three things to understand first\n\nMost beginners confuse these. Keep them separate:\n\n| Thing | What it is | Simple analogy |\n|-------|------------|----------------|\n| **Node.js** | Runs JavaScript on your computer (not in a browser) | A JavaScript engine for your Mac |\n| **npm** | Downloads and manages code libraries (packages) | An app store for JavaScript code |\n| **package.json** | A list of what your project needs | A shopping list + recipe card |\n\n```\nYou write code  →  package.json lists what you need  →  npm install downloads it  →  node_modules folder fills up\n```\n\n### What is a \"package\"?\n\nA **package** (also called a **library** or **dependency**) is someone else's code you reuse instead of writing from scratch.\n\n| Need | Package example | Without npm you would… |\n|------|-----------------|------------------------|\n| Build a UI | react | Write thousands of lines yourself |\n| Format dates | dayjs | Write date math by hand |\n| Icons | lucide-react | Draw every icon manually |\n\n### Install Node.js — you get npm free\n\nDownload **LTS** (Long Term Support) from [nodejs.org](https://nodejs.org). After install, Terminal gives you two commands:\n\n```bash\nnode --version    # e.g. v22.x — runs JavaScript files\nnpm --version     # e.g. 10.x — installs packages\n```\n\n### package.json — your project's shopping list\n\n```json\n{\n  \"name\": \"my-todo-app\",\n  \"version\": \"1.0.0\",\n  \"scripts\": {\n    \"dev\": \"next dev\",\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  },\n  \"dependencies\": {\n    \"react\": \"^19.0.0\",\n    \"next\": \"^16.0.0\"\n  },\n  \"devDependencies\": {\n    \"typescript\": \"^5.0.0\"\n  }\n}\n```\n\n| Section | Plain English |\n|---------|---------------|\n| **dependencies** | Code your app needs to run in production (React, Next.js) |\n| **devDependencies** | Tools only used while building (TypeScript, ESLint) — not shipped to users |\n| **scripts** | Shortcuts you run with `npm run <name>` |\n\n### node_modules — the downloaded code folder\n\nWhen you run `npm install`, npm creates a `node_modules/` folder containing **all** downloaded package code.\n\n- Can be **hundreds of MB** (React alone pulls in many sub-packages)\n- **Never commit to Git** — add node_modules/ to your .gitignore file\n- Teammates run npm install to recreate it from package.json\n- package-lock.json pins exact versions so everyone gets identical installs\n\n**Key rule:** You edit package.json. npm fills node_modules. You never hand-edit files inside node_modules.",
    "whyUse": "Nobody writes everything from scratch. Modern web apps use hundreds of packages:\n\n- **React** — UI components\n- **Next.js** — routing, server rendering\n- **Tailwind** — styling utilities\n- **date-fns, axios, lodash** — dates, HTTP, utilities\n\nOne command (`npm install`) downloads everything. One command (`npm run dev`) starts your dev server. Vercel runs the same commands automatically when you deploy.",
    "whenToUse": "Use npm whenever you see a `package.json` file — which means almost every modern JavaScript project:\n\n- **Starting a React, Next.js, or Angular app**\n- **Cloning a repo from GitHub** — always run `npm install` first\n- **Adding a new library** — `npm install package-name`\n- **Running the project** — `npm run dev` or `npm start`",
    "steps": [
      {
        "title": "Install Node.js LTS",
        "body": "Go to nodejs.org → download LTS → install. Open Terminal: run `node --version` and `npm --version`. Both should print version numbers."
      },
      {
        "title": "Create a practice folder",
        "body": "Run `mkdir npm-test && cd npm-test`. You are now inside an empty project folder."
      },
      {
        "title": "Create package.json",
        "body": "Run `npm init -y`. The `-y` flag accepts all defaults. This creates `package.json` — your project's shopping list."
      },
      {
        "title": "Install your first package",
        "body": "Run `npm install dayjs`. Watch: npm downloads dayjs into `node_modules/` and adds it to `dependencies` in package.json. A `package-lock.json` file also appears."
      },
      {
        "title": "Use the package in code",
        "body": "Create `index.js` with: `const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));`"
      },
      {
        "title": "Run your file with Node",
        "body": "Run `node index.js`. Today's date prints in Terminal. This proves the downloaded package works."
      },
      {
        "title": "Add an npm script shortcut",
        "body": "In package.json, under `scripts`, add `\"start\": \"node index.js\"`. Now run `npm run start` — same output, but using a named shortcut."
      },
      {
        "title": "Add node_modules to .gitignore",
        "body": "Create `.gitignore` with `node_modules/` inside. This folder is recreated by `npm install` — never push it to GitHub."
      }
    ],
    "example": "### npm install vs npm run — do not mix these up\n\n| Command | What it does | When to use |\n|---------|--------------|-------------|\n| `npm install` | Downloads packages into node_modules | First time setup, after cloning a repo, adding a new package |\n| `npm install axios` | Downloads one specific package | When you need a new library |\n| `npm run dev` | Runs the \"dev\" script from package.json | Starting your local dev server |\n| `npm run build` | Runs the \"build\" script | Creating production files before deploy |\n| `npm start` | Runs the \"start\" script (special shortcut) | Starting a production server |\n\n### Commands you will use every day\n\n```bash\nnpm install              # Install everything listed in package.json\nnpm install lodash       # Add lodash package\nnpm uninstall lodash     # Remove lodash\nnpm run dev              # Start dev server (script name varies per project)\nnpm run build            # Build for production\n```\n\n### First time opening any GitHub project\n\n```bash\ngit clone https://github.com/someone/project.git\ncd project\nnpm install      # Step 1 — always do this first\nnpm run dev      # Step 2 — start the app\n```\n\nWithout `npm install`, the project will crash — `node_modules` is not on GitHub (it is gitignored).\n\n### What DevLearn's package.json scripts do\n\n```json\n\"scripts\": {\n  \"dev\": \"next dev\",           // npm run dev → local site at localhost:3000\n  \"build\": \"next build\",       // npm run build → production files\n  \"start\": \"next start\"        // npm start → run production build locally\n}\n```",
    "realWorld": "This DevLearn app has 500+ packages inside node_modules — React, Next.js, Tailwind, Sandpack, and more. You installed them all with one `npm install`. When Vercel deploys, it runs `npm install` then `npm run build` automatically on every git push.",
    "commonMistakes": "1. **Confusing npm install with npm run** — install downloads packages; run executes a script from package.json.\n\n2. **Committing node_modules to Git** — it is huge (often 200MB+). Add `node_modules/` to `.gitignore`. Others run `npm install` to recreate it.\n\n3. **Skipping npm install after git clone** — the #1 reason a cloned project \"does not work\". Always `npm install` first.\n\n4. **Deleting package-lock.json** — this file locks exact package versions. Keep it in Git so teammates get identical installs.\n\n5. **Installing globally when local is better** — prefer `npm install package-name` (local to project) over `npm install -g` unless you truly need a CLI tool everywhere.\n\n6. **Editing files inside node_modules** — your changes get wiped on next `npm install`. Never edit there.\n\n7. **\"command not found: npm\"** — Node.js is not installed. Download LTS from nodejs.org and restart Terminal.",
    "tryIt": "### Practice — do every step in order\n\n1. Create folder `npm-test` → `cd npm-test`\n2. `npm init -y` — confirm `package.json` was created\n3. `npm install dayjs` — confirm `node_modules/` folder appeared\n4. Create `index.js`: `const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));`\n5. `node index.js` — today's date should print\n6. Open `package.json` — find `dayjs` under `dependencies`\n7. Create `.gitignore` with `node_modules/` inside\n\n**Bonus:** Add `\"start\": \"node index.js\"` to scripts, then run `npm run start` — same result as step 5.",
    "quiz": [
      {
        "question": "npm is mainly used to…",
        "options": [
          "Write HTML",
          "Download and manage JavaScript packages",
          "Deploy to Vercel directly",
          "Replace Git"
        ],
        "answer": 1
      },
      {
        "question": "node_modules contains…",
        "options": [
          "Your Git commit history",
          "Downloaded package code",
          "Browser bookmarks",
          "Only your own source files"
        ],
        "answer": 1
      },
      {
        "question": "npm install does…",
        "options": [
          "Runs the dev server",
          "Downloads packages listed in package.json",
          "Commits code to GitHub",
          "Opens VS Code"
        ],
        "answer": 1
      },
      {
        "question": "npm run dev does…",
        "options": [
          "Downloads React from the internet",
          "Runs the 'dev' script from package.json",
          "Deletes node_modules",
          "Creates a .git folder"
        ],
        "answer": 1
      },
      {
        "question": "node_modules should be gitignored because…",
        "options": [
          "It contains passwords",
          "It is huge and recreated by npm install",
          "Git cannot read JavaScript",
          "npm deletes it on push"
        ],
        "answer": 1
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
    "estimatedMinutes": 30,
    "summary": "Every real project organizes files into predictable folders — pages, components, images, config. This lesson maps a Next.js project tree so you are never lost opening a new codebase.",
    "objectives": [
      "Navigate root config files: package.json, tsconfig, next.config",
      "Explain app/ or src/app/ as URL-based routing",
      "Place static assets in public/ and UI in components/",
      "Sketch a sensible folder tree for a new app idea"
    ],
    "whatIs": "### Why folder structure matters\n\n**Bad project:** 50 files in one folder named `stuff1.js`, `new-final-v2.js`, `backup-old.js`. Nobody can find anything.\n\n**Good project:** Every file has a predictable home. Open any professional repo and you will know where to look within minutes.\n\n### The four folders you will always see\n\n| Folder | What goes inside | Example |\n|--------|------------------|---------|\n| **app/** or **src/app/** | Pages (each folder = a URL) | `app/about/page.tsx` → `/about` |\n| **components/** | Reusable UI pieces | `Button.tsx`, `Navbar.tsx` |\n| **public/** | Images, favicon (served as-is) | `public/logo.png` → `yoursite.com/logo.png` |\n| **lib/** or **utils/** | Helper functions, API code | `formatDate.ts`, `api.ts` |\n\n### Typical Next.js layout\n\n```\nmy-app/\n├── package.json          # deps + scripts\n├── tsconfig.json         # TypeScript config\n├── next.config.ts        # framework settings\n├── public/               # favicon, images (URL /logo.png)\n├── src/\n│   ├── app/              # routes: app/about/page.tsx → /about\n│   ├── components/       # Navbar, Card, Button\n│   └── lib/              # helpers, API client\n└── .gitignore\n```\n\n### File → URL mapping (App Router)\n\n```\nsrc/app/page.tsx           → /\nsrc/app/about/page.tsx     → /about\nsrc/app/blog/[slug]/page.tsx → /blog/hello-world\n```\n\nBracket folders = **dynamic segments** (you will use these in React track).",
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
    "estimatedMinutes": 32,
    "summary": "DevTools is a built-in debugger inside Chrome and Firefox. This lesson shows you how to inspect HTML/CSS, read JavaScript errors, and check network requests — skills you will use every single day as a developer.",
    "objectives": [
      "Open DevTools with F12 or Cmd+Option+I",
      "Inspect and temporarily edit HTML/CSS in Elements",
      "Read errors and run commands in Console",
      "Analyze requests, status, and timing in Network"
    ],
    "whatIs": "### DevTools = your built-in debugger\n\nEvery browser has DevTools built in. Open it with:\n- **F12** (Windows/Linux)\n- **Cmd + Option + I** (Mac)\n- Right-click any element → **Inspect**\n\n### Which tab to open when something breaks\n\n| Problem | Open this tab | What to look for |\n|---------|---------------|------------------|\n| Button does nothing | **Console** | Red error messages |\n| Layout looks wrong | **Elements** | HTML structure + CSS rules |\n| Data not loading | **Network** | Failed requests, status codes |\n| Page slow on mobile | **Device toolbar** | Responsive width testing |\n| Complex JS bug | **Sources** | Breakpoints to pause code |\n\n### Elements workflow\n\n1. Select element in tree (or click pointer icon → click page)\n2. **Styles** panel — toggle properties, see overridden rules struck through\n3. **Computed** — final values after cascade\n4. Edits are **temporary** — copy fixes to your real CSS file\n\n### Console is a live JS REPL\n\n```javascript\ndocument.title = \"Testing DevTools\";\ndocument.querySelectorAll('a').length;\nconsole.log({ clicked: true, at: Date.now() });\n```\n\nRed messages = **errors** — click stack trace to jump to Sources line.",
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
    "estimatedMinutes": 36,
    "summary": "Your code on your laptop is invisible to the world. Deployment puts it on a public URL anyone can visit. This lesson connects GitHub to Vercel and explains the push → auto-deploy workflow professionals use.",
    "objectives": [
      "Push a tested project to GitHub",
      "Import repo on Vercel and complete first deploy",
      "Run npm run build locally before deploying",
      "Set environment variables in Vercel dashboard, not in code"
    ],
    "whatIs": "### Local vs live — two different worlds\n\n| | **On your laptop** | **Deployed (live)** |\n|---|---------------------|---------------------|\n| **URL** | localhost:3000 | yourapp.vercel.app |\n| **Who can see it?** | Only you | Anyone on the internet |\n| **How to start** | `npm run dev` | Automatic on git push |\n| **Speed** | Fast reload for editing | Optimized for visitors |\n\n**Deployment** = putting your code on a public server so the world can access it.\n\n### What happens when you push to GitHub (if Vercel is connected)\n\n```\nYou: git push\n  ↓\nVercel sees the new commit\n  ↓\nVercel runs: npm install  (downloads packages)\n  ↓\nVercel runs: npm run build  (creates production files)\n  ↓\nYour site updates at yourapp.vercel.app (~1–2 minutes)\n```\n\n### Dev vs production\n\n| | npm run dev | Production (Vercel) |\n|---|-------------|---------------------|\n| URL | localhost | *.vercel.app |\n| Build | Fast, unoptimized | Minified, cached |\n| Errors | Verbose overlays | User-facing pages |\n| Audience | You | Everyone |\n\n### Environment variables\n\nSecrets (API keys, database URLs) go in **Vercel → Project → Settings → Environment Variables** — never committed in .env to Git. Vercel injects them at build/runtime.",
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
