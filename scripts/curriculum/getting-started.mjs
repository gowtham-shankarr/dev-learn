import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { GETTING_STARTED_GENERATED } from "./deep-content/generated/getting-started.mjs";
import { GETTING_STARTED_DEEP } from "./getting-started-deep/index.mjs";

export const _gettingStartedLessons = [
  L("what-is-web-development", "What is Web Development?", "getting-started", "base", 1, 20, {
    summary: "Understand what web developers build, the difference between frontend and backend, and how a browser turns code into the websites you use every day.",
    objectives: [
      "Define web development in plain language",
      "Separate frontend (what users see) from backend (server logic)",
      "Trace what happens when you type a URL and press Enter",
      "Know which technologies you will learn in this course",
    ],
    whatIs: `**Web development** is the work of creating websites and web applications that people access through browsers like Chrome, Safari, or Firefox.

Think of a website as a restaurant:
- **Frontend** = the dining room, menu, and plates (what customers see and touch)
- **Backend** = the kitchen, recipes, and inventory (work happening behind the scenes)

As a new developer, you start with the **frontend stack** this course teaches:
| Technology | Role | Analogy |
|---|---|---|
| HTML | Structure & content | The skeleton of the building |
| CSS | Visual design & layout | Paint, furniture, spacing |
| JavaScript | Interactivity & logic | Electricity — lights, buttons, animations |
| TypeScript | Safer JavaScript | JavaScript with guardrails |
| React / Angular | Large app frameworks | Pre-built rooms and plumbing kits |`,
    whyUse: `Every business needs a web presence. Banks, shops, schools, hospitals, and social media all run on web technology.

**Why learn this?**
- **High demand** — millions of developer jobs worldwide
- **Low barrier** — you only need a browser and free tools to start
- **Creative** — you build things people actually use
- **Remote-friendly** — work from anywhere with a laptop

You do not need a computer science degree. You need curiosity, practice, and patience.`,
    whenToUse: `You use web development when you want to:

- Build a **portfolio** to show employers your work
- Create a **landing page** for a small business
- Make a **web app** (todo list, dashboard, e-commerce store)
- Add interactivity to a static page (forms, animations, live data)

You do **not** need web dev for native mobile apps (iOS/Android use different tools) or embedded systems — but many "mobile apps" are actually web apps wrapped in a shell.`,
    steps: [
      { title: "Open any website", body: "Go to amazon.com or wikipedia.org. Everything you see was built by web developers." },
      { title: "Right-click → Inspect", body: "This opens DevTools. The Elements tab shows HTML structure. This is the 'source code' of the visible page." },
      { title: "Identify frontend parts", body: "The header, navigation, product cards, buttons, and footer are all HTML + CSS + JavaScript working together." },
      { title: "Guess the backend", body: "When you click 'Add to Cart', your browser sends a request to Amazon's servers. The server updates a database. You never see that code — it's backend." },
      { title: "Map your learning path", body: "Start with HTML → CSS → JavaScript → TypeScript → React or Angular. This course follows exactly that order." },
    ],
    example: `Here is the simplest possible web page. Every site — no matter how complex — starts from this structure:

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

**Line-by-line:**
- \`<!DOCTYPE html>\` — Tells the browser: "This is a modern HTML5 page"
- \`<html>\` — Root container for the entire document
- \`<head>\` — Invisible settings (title shown in browser tab, character encoding)
- \`<body>\` — Everything the user actually sees on screen
- \`<h1>\` — Main heading (biggest text)
- \`<p>\` — A paragraph of text`,
    realWorld: `| Website | Frontend tech | What backend does |
|---|---|---|
| **Google Search** | HTML, CSS, JS | Searches billions of pages in milliseconds |
| **Instagram** | React (originally) | Stores photos, handles likes, sends notifications |
| **Your bank** | HTML forms + JS | Verifies password, reads account balance from database |
| **This DevLearn app** | Next.js + React + Tailwind | Serves lesson pages (could add user accounts later) |`,
    commonMistakes: `1. **Trying to learn React before HTML/CSS/JS** — frameworks are shortcuts, not replacements. Learn the fundamentals first.

2. **Thinking you need expensive tools** — VS Code, Chrome, and Git are all free.

3. **Only watching videos without coding** — you learn web dev by typing code yourself, making mistakes, and fixing them.

4. **Expecting to understand everything immediately** — confusion is normal for the first few weeks.`,
    tryIt: `### Practice Exercise

**Task:** Open three websites you use daily. For each one, write down:

1. Two things you **see** (frontend) — e.g. "search bar", "product image"
2. One action that probably needs a **server** (backend) — e.g. "login", "save to cart"

**Example answer for YouTube:**
- Frontend: video player, sidebar recommendations, like button
- Backend: loading your subscription list, saving watch history

**Hint:** If it needs your account or saves data, it's almost certainly backend.`,
    quiz: [
      q("A website's buttons, colors, and layout are built with…", ["Backend only", "Frontend (HTML, CSS, JavaScript)", "Microsoft Excel", "The operating system"], 1),
      q("When you log into Gmail, checking your password happens on…", ["The browser only", "The server (backend)", "Your keyboard", "The CSS file"], 1),
      q("The correct order for a beginner to learn is…", ["React → HTML → CSS", "HTML → CSS → JavaScript → frameworks", "Angular only", "Skip HTML, learn Python"], 1),
    ],
  }),

  L("setting-up-environment", "Setting Up Your Environment", "getting-started", "base", 2, 25, {
    summary: "Install VS Code, essential extensions, and learn terminal commands so you can create and run code on your own computer.",
    objectives: [
      "Install VS Code and four essential extensions",
      "Create your first project folder and file",
      "Use terminal commands: ls, cd, mkdir",
      "Open and preview an HTML file in the browser",
    ],
    whatIs: `Your **development environment** is the set of tools on your computer for writing, running, and debugging code.

**Minimum toolkit for web development:**
1. **Code editor** — VS Code (where you write code)
2. **Browser** — Chrome or Firefox (where you test code)
3. **Terminal** — command-line app (where you run commands like \`npm install\`)
4. **Git** — version control (tracks your changes over time)`,
    whyUse: `Professional developers do not use Notepad or Word. They use specialized tools because:

- **Syntax highlighting** colors your code so errors are visible
- **Auto-complete** suggests tag names and properties
- **Integrated terminal** lets you run commands without switching apps
- **Extensions** add superpowers (live preview, formatting, Git integration)

Setting up once saves hundreds of hours later.`,
    whenToUse: `Set up your environment **before writing any code**. You will use these tools every single day:

- **VS Code** — every time you code
- **Terminal** — installing packages, running dev servers, using Git
- **Browser DevTools** — every time something looks wrong or breaks`,
    steps: [
      { title: "Download VS Code", body: "Go to https://code.visualstudio.com → Download → Install. Open it." },
      { title: "Install extensions", body: "Click the Extensions icon (left sidebar, square blocks). Search and install: Live Server, Prettier, ESLint, GitLens." },
      { title: "Create a project folder", body: "Terminal: mkdir my-first-site && cd my-first-site. This creates and enters a new folder." },
      { title: "Create index.html", body: "In VS Code: File → New File → save as index.html. Paste the HTML skeleton from the previous lesson." },
      { title: "Preview in browser", body: "Right-click index.html → 'Open with Live Server'. Your page opens at http://127.0.0.1:5500. Edit the file, save, and the browser auto-refreshes." },
    ],
    example: `### Terminal commands you will use daily

\`\`\`bash
# See where you are
pwd

# List files in current folder
ls

# Go into a folder
cd my-first-site

# Go back up one level
cd ..

# Create a new folder
mkdir css

# Create an empty file (Mac/Linux)
touch script.js
\`\`\`

### VS Code layout

\`\`\`
┌─────────────────────────────────────────┐
│  EXPLORER  │  EDITOR (your code here)   │
│  (files)   │                            │
│            │                            │
├────────────┴────────────────────────────┤
│  TERMINAL (run commands here)           │
└─────────────────────────────────────────┘
\`\`\``,
    realWorld: `Every company — Google, startups, freelancers — uses a code editor + terminal workflow. VS Code has 70%+ market share among web developers. The extensions you install mirror what professional teams use in their \`.vscode/extensions.json\` recommended list.`,
    commonMistakes: `1. **Saving files without .html extension** — \`index.html.txt\` will not work. In VS Code, check the bottom-right corner shows "HTML".

2. **Not opening the folder in VS Code** — use File → Open Folder, not just opening a single file.

3. **Afraid of the terminal** — it is just another way to talk to your computer. You cannot break anything with \`ls\` or \`cd\`.

4. **Skipping Live Server** — opening HTML by double-clicking works but Live Server auto-refreshes on save, which is much faster.`,
    tryIt: `### Practice Exercise

1. Install VS Code + Live Server extension
2. Create folder \`my-portfolio\` on your Desktop
3. Inside it, create \`index.html\` with your name in an \`<h1>\` tag
4. Open with Live Server
5. Change the heading to include your city — save — confirm the browser updates automatically

**Success check:** You see your name in the browser and it updates when you save.`,
    quiz: [
      q("Which tool do you write code in?", ["Chrome browser", "VS Code", "Microsoft Word", "Finder/Explorer"], 1),
      q("What does 'mkdir projects' do?", ["Deletes projects", "Creates a folder named projects", "Opens a website", "Installs npm"], 1),
      q("Live Server extension lets you…", ["Edit photos", "Auto-refresh browser when you save HTML", "Send emails", "Compile TypeScript only"], 1),
    ],
    playground: "html",
    starterCode: {
      html: "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Setup Works!</title>\n</head>\n<body>\n  <h1>Hello, I set up VS Code!</h1>\n  <p>Edit this text and click Run.</p>\n</body>\n</html>",
      css: "body { font-family: system-ui; padding: 2rem; background: #f0f9ff; }\nh1 { color: #0369a1; }",
      js: "",
    },
  }),

  L("how-internet-works", "How the Internet Works", "getting-started", "base", 3, 20, {
    summary: "Learn how URLs, DNS, and HTTP requests connect your browser to servers — essential knowledge for debugging any web app.",
    objectives: [
      "Break down a URL into its parts",
      "Explain DNS in plain language",
      "Describe the HTTP request/response cycle",
      "Read status codes like 200, 404, and 500",
    ],
    whatIs: `The **internet** is a global network of computers that talk to each other using agreed rules called **protocols**. The most important protocol for web developers is **HTTP** (HyperText Transfer Protocol).

When you visit a website, two main things happen:
1. **DNS** finds the server's address from the domain name
2. **HTTP** sends a request and receives a response (HTML, CSS, images, JSON data)`,
    whyUse: `Understanding the internet helps you:

- **Debug** — "Is the server down or is my code wrong?"
- **Build APIs** — know what GET vs POST means
- **Optimize** — understand why images load slowly
- **Interview** — this is a common junior developer question`,
    whenToUse: `You apply this knowledge when:

- A page shows **404 Not Found** — wrong URL or missing file
- An API call **fails in Network tab** — CORS, wrong endpoint, server error
- A site is **slow** — too many requests or large files
- You **deploy** to Vercel — your code goes to a server that responds to HTTP requests`,
    steps: [
      { title: "Type a URL", body: "You enter https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { title: "DNS lookup", body: "Browser asks DNS: 'What is the IP address of developer.mozilla.org?' Answer: something like 151.101.x.x" },
      { title: "TCP connection", body: "Browser connects to that server on port 443 (HTTPS = secure)." },
      { title: "HTTP request sent", body: "Browser sends: GET /en-US/docs/Web/HTML HTTP/1.1 — meaning 'give me this page'" },
      { title: "Server responds", body: "Server sends back status 200 + HTML content. Browser renders it." },
    ],
    example: `### URL anatomy

\`\`\`
https://shop.example.com/products?id=42&ref=google
└──┬──┘  └──────┬──────┘└──┬──┘ └────┬────┘
protocol    domain     path    query params
\`\`\`

### HTTP request (simplified)

\`\`\`http
GET /api/users HTTP/1.1
Host: api.example.com
Accept: application/json
\`\`\`

### HTTP response

\`\`\`http
HTTP/1.1 200 OK
Content-Type: application/json

{"users": [{"name": "Alice"}, {"name": "Bob"}]}
\`\`\`

### Common status codes

| Code | Meaning | When you see it |
|---|---|---|
| 200 | OK | Page loaded successfully |
| 301 | Redirect | URL moved permanently |
| 404 | Not Found | Wrong link or deleted page |
| 500 | Server Error | Bug in backend code |`,
    realWorld: `When Netflix loads your homepage, your browser makes 100+ HTTP requests — for HTML, CSS, JS, thumbnail images, and API calls fetching "Continue Watching" data. Developers use the Network tab to see every request and how long each takes.`,
    commonMistakes: `1. **Confusing frontend and network errors** — a blank page might be a failed API call, not bad HTML.

2. **Ignoring HTTPS** — always use https:// in production. It encrypts data between browser and server.

3. **Not checking Network tab** — when fetch() fails, open DevTools → Network to see the actual error and status code.`,
    tryIt: `### Practice Exercise

1. Open Chrome DevTools (F12) → **Network** tab
2. Go to https://example.com
3. Find the first row (the document request)
4. Write down: status code, response type, how long it took

**Bonus:** Visit a page that does not exist on any site (add /xyz123 to the URL). What status code do you get?`,
    quiz: [
      q("DNS converts a domain name into…", ["CSS styles", "An IP address", "JavaScript code", "A database table"], 1),
      q("HTTP status 404 means…", ["Success", "Page not found", "Server crash", "Redirect"], 1),
      q("In https://api.site.com/users, 'api.site.com' is the…", ["Protocol", "Domain", "Query string", "Port number"], 1),
    ],
  }),

  L("git-github-basics", "Git & GitHub Basics", "getting-started", "base", 4, 25, {
    summary: "Use Git to save snapshots of your code and GitHub to store it online — required skills for every developer job and for deploying to Vercel.",
    objectives: [
      "Initialize a Git repository",
      "Stage, commit, and view history",
      "Push code to GitHub",
      "Understand branches at a basic level",
    ],
    whatIs: `**Git** is version control software on your computer. It records every change you make so you can undo mistakes and collaborate.

**GitHub** is a website that hosts Git repositories online. It is like Google Drive, but for code.

\`\`\`
Your computer (Git)  ──push──▶  GitHub (cloud)  ──deploy──▶  Vercel (live website)
\`\`\``,
    whyUse: `Without Git, if you delete a file or break your code, it is gone forever. With Git:

- **Undo** any change (\`git checkout\`, \`git revert\`)
- **Experiment** on branches without breaking main code
- **Collaborate** — multiple developers work on the same project
- **Deploy** — Vercel watches your GitHub repo and auto-deploys`,
    whenToUse: `Use Git from **day one** on every project:

- After finishing a feature → commit
- Before trying something risky → create a branch
- When applying for jobs → employers check your GitHub profile
- When deploying → connect GitHub repo to Vercel`,
    steps: [
      { title: "Install Git", body: "Download from git-scm.com. Verify: run `git --version` in terminal." },
      { title: "Configure identity", body: "`git config --global user.name 'Your Name'` and `git config --global user.email 'you@email.com'`" },
      { title: "Initialize repo", body: "Inside your project folder: `git init`. Creates a hidden .git folder." },
      { title: "First commit", body: "`git add .` (stage all files) → `git commit -m 'Initial commit'` (save snapshot)" },
      { title: "Push to GitHub", body: "Create repo on github.com → `git remote add origin URL` → `git push -u origin main`" },
    ],
    example: `### Daily Git workflow

\`\`\`bash
# Check what changed
git status

# See exact line changes
git diff

# Stage specific file
git add index.html

# Commit with descriptive message
git commit -m "Add contact form to homepage"

# Push to GitHub
git push

# View commit history
git log --oneline
\`\`\`

### Good commit messages

\`\`\`bash
# BAD
git commit -m "fix"
git commit -m "stuff"

# GOOD
git commit -m "Fix navbar overlap on mobile screens"
git commit -m "Add user login form with email validation"
\`\`\``,
    realWorld: `Linux, React, VS Code, and this DevLearn app all use Git. Companies require pull requests (PRs) — you push a branch, teammates review code, then merge to main.`,
    commonMistakes: `1. **Committing secrets** — never commit .env files with API keys. Use .gitignore.

2. **Huge commits** — commit small, logical changes ("Add header" not "everything I did this week").

3. **Not pushing to GitHub** — local Git alone does not protect against hard drive failure.

4. **Writing vague messages** — future you will not remember what "fix" means.`,
    tryIt: `### Practice Exercise

1. Create folder \`git-practice\` with an index.html file
2. Run \`git init\`
3. \`git add .\` and \`git commit -m "Add hello page"\`
4. Edit the HTML — add a second paragraph
5. Commit again: \`git commit -am "Add second paragraph"\`
6. Run \`git log --oneline\` — you should see 2 commits

**Bonus:** Create a free GitHub account and push your repo.`,
    quiz: [
      q("git commit saves…", ["Code to GitHub only", "A snapshot of staged changes locally", "A CSS file", "Browser cache"], 1),
      q("git push sends your commits to…", ["VS Code", "Remote repository like GitHub", "The browser", "npm registry"], 1),
      q(".gitignore tells Git to…", ["Delete files", "Skip tracking certain files", "Format code", "Run tests"], 1),
    ],
  }),

  L("npm-package-managers", "npm & Package Managers", "getting-started", "base", 5, 22, {
    summary: "Use npm to install libraries (like React) and run scripts — the standard way to manage modern JavaScript projects.",
    objectives: [
      "Understand what npm and package.json do",
      "Install and remove packages",
      "Run npm scripts like dev and build",
      "Know what node_modules is and why it is gitignored",
    ],
    whatIs: `**npm** (Node Package Manager) downloads and manages JavaScript libraries for your project. It comes free when you install **Node.js**.

**package.json** is the config file listing your project's dependencies and scripts — like a recipe card for your app.`,
    whyUse: `Nobody writes everything from scratch. Need dates formatted? Use \`date-fns\`. Need icons? Use \`lucide-react\`. npm installs these in seconds.

npm also runs scripts: \`npm run dev\` starts your dev server, \`npm run build\` creates production files.`,
    whenToUse: `Use npm whenever you work with:

- **React, Next.js, Angular** — all installed via npm
- **Build tools** — TypeScript compiler, Tailwind, ESLint
- **Any modern JS project** — if you see package.json, you need npm`,
    steps: [
      { title: "Install Node.js", body: "Download from nodejs.org (LTS version). This installs both node and npm." },
      { title: "Verify", body: "Run `node --version` and `npm --version` in terminal." },
      { title: "Create project", body: "`mkdir my-app && cd my-app && npm init -y` creates package.json." },
      { title: "Install a package", body: "`npm install lodash` adds it to node_modules and package.json." },
      { title: "Run scripts", body: "Add `\"dev\": \"node server.js\"` to scripts in package.json. Run with `npm run dev`." },
    ],
    example: `### package.json example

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

### Common commands

\`\`\`bash
npm install          # Install all deps from package.json
npm install axios    # Add axios package
npm uninstall axios  # Remove it
npm run dev          # Run "dev" script
npm update           # Update packages
\`\`\``,
    realWorld: `This DevLearn app has 500+ packages in node_modules (React, Next.js, Tailwind, Sandpack, etc.). You installed them all with one command: \`npm install\`. Production apps on Vercel run \`npm install\` then \`npm run build\` automatically.`,
    commonMistakes: `1. **Committing node_modules to Git** — it is huge. Add node_modules/ to .gitignore. Others run npm install.

2. **Installing globally when you should not** — prefer local project installs (\`npm install pkg\` not \`npm install -g pkg\`).

3. **Deleting package-lock.json** — it locks exact versions. Keep it in Git for consistent installs.`,
    tryIt: `### Practice Exercise

1. Create folder \`npm-test\`, run \`npm init -y\`
2. Run \`npm install dayjs\` (a date library)
3. Create \`index.js\`: \`const dayjs = require('dayjs'); console.log(dayjs().format('YYYY-MM-DD'));\`
4. Run \`node index.js\` — prints today's date
5. Open package.json — see dayjs under dependencies`,
    quiz: [
      q("package.json lists…", ["HTML tags", "Dependencies and scripts", "CSS colors", "Database passwords"], 1),
      q("node_modules contains…", ["Your Git history", "Installed package code", "Browser cache", "Compiled CSS only"], 1),
      q("npm run dev executes…", ["A script named dev from package.json", "Deletes the project", "Opens Chrome", "Commits to Git"], 0),
    ],
  }),

  L("project-folder-structure", "Project Folder Structure", "getting-started", "base", 6, 18, {
    summary: "Learn what every folder and config file in a real web project does so you are never lost opening a new codebase.",
    objectives: [
      "Navigate a typical Next.js project structure",
      "Know the purpose of package.json, tsconfig, and public/",
      "Organize your own files logically",
      "Understand convention over random naming",
    ],
    whatIs: `A **project folder structure** is how files are organized. Good structure means you (and teammates) can find anything in seconds.

Web projects follow conventions — experienced developers expect files in certain places.`,
    whyUse: `Chaos example: 50 files in one folder named \`stuff1.js\`, \`new-final-v2.js\`. Nobody can maintain that.

Good structure scales from solo projects to teams of 100+ developers.`,
    whenToUse: `Follow standard structure when:

- Starting any new React/Next.js/Angular project
- Joining an existing team (learn their layout day one)
- Putting projects on your resume (employers scan structure)`,
    steps: [
      { title: "Root config files", body: "package.json, tsconfig.json, next.config.ts — project settings. Rarely edit after setup." },
      { title: "src/app or app/", body: "Pages and routes. Each folder = a URL path." },
      { title: "components/", body: "Reusable UI pieces: Button, Navbar, Card." },
      { title: "public/", body: "Static files served as-is: images, favicon.ico, robots.txt." },
      { title: "lib/ or utils/", body: "Helper functions, API clients, shared logic." },
    ],
    example: `### This DevLearn app's structure

\`\`\`
development-learning/
├── src/
│   ├── app/                 # Pages (/, /learn, /playground)
│   │   ├── page.tsx         # Homepage
│   │   └── learn/[track]/   # Dynamic lesson routes
│   ├── components/
│   │   ├── ui/              # Buttons, cards (shadcn)
│   │   └── learning/        # Lesson-specific components
│   ├── content/lessons/     # All lesson data
│   └── lib/                 # Types, progress, utils
├── public/                  # Static assets
├── package.json             # Dependencies
└── README.md                # Documentation
\`\`\``,
    realWorld: `Next.js, Create React App, and Angular CLI all generate similar structures. Learn one and you can navigate all of them.`,
    commonMistakes: `1. **Everything in one file** — split into components when a file exceeds ~200 lines.

2. **Random folder names** — use components/, not my-stuff/ or new-folder-2/.

3. **Images in src/** — put static images in public/ unless imported in JS.`,
    tryIt: `### Practice Exercise

Sketch (on paper or in a text file) a folder structure for a **Recipe App** with:
- Home page, recipe list, recipe detail page
- Shared Navbar component
- API helper file
- Images folder

Compare your answer to the example structure above.`,
    quiz: [
      q("In Next.js, pages live in…", ["node_modules/", "src/app/", "package.json", ".git/"], 1),
      q("public/ folder is for…", ["Secret API keys", "Static files like images", "Git commits", "npm scripts"], 1),
      q("Reusable UI pieces go in…", ["components/", "node_modules/", "README.md", ".env"], 0),
    ],
  }),

  L("browser-devtools", "Browser DevTools", "getting-started", "base", 7, 22, {
    summary: "Master Chrome DevTools — inspect HTML/CSS live, catch JavaScript errors, and monitor network requests like a professional debugger.",
    objectives: [
      "Open and navigate DevTools panels",
      "Inspect and temporarily edit HTML/CSS",
      "Read errors in the Console",
      "Analyze HTTP requests in the Network tab",
    ],
    whatIs: `**Browser DevTools** is a built-in toolkit in Chrome, Firefox, and Edge for inspecting and debugging web pages. Every professional developer uses it daily.

Open with: **F12**, **Cmd+Option+I** (Mac), or right-click → Inspect.`,
    whyUse: `DevTools let you:

- See **why CSS is not applying** (wrong selector? overridden?)
- Catch **JavaScript errors** before users report them
- Monitor **slow API calls** killing performance
- **Test mobile layouts** without a phone`,
    whenToUse: `Open DevTools whenever:

- A button does not work → **Console** tab for JS errors
- Layout looks wrong → **Elements** tab to inspect CSS
- Data not loading → **Network** tab for failed requests
- Page is slow → **Network** + **Performance** tabs`,
    steps: [
      { title: "Elements tab", body: "Hover over HTML in the tree — the page highlights that element. Edit HTML/CSS on the right panel live." },
      { title: "Console tab", body: "Type JavaScript: document.querySelector('h1').textContent = 'Changed!'. See errors in red." },
      { title: "Network tab", body: "Reload page. Every file and API call appears with status, size, and timing." },
      { title: "Device toolbar", body: "Click phone icon (Cmd+Shift+M) to simulate iPhone/Android screen sizes." },
      { title: "Sources tab", body: "Set breakpoints in JavaScript — code pauses so you can inspect variables." },
    ],
    example: `### Console experiments

\`\`\`javascript
// Change page title
document.title = "I hacked this page (legally)";

// Find all links on page
document.querySelectorAll('a').length;

// Log data for debugging
console.log("User clicked button", { time: Date.now() });
\`\`\`

### Inspecting CSS

1. Right-click a button → Inspect
2. In Styles panel, uncheck \`background-color\` — button changes instantly
3. This is temporary; refresh restores original. Use it to **test** CSS fixes before editing your file.`,
    realWorld: `When a Facebook button stops working, developers open DevTools, see \`Uncaught TypeError\` in Console, click the error to jump to the exact line in Sources, and fix it. No DevTools = guessing blindly.`,
    commonMistakes: `1. **Only using console.log** — learn breakpoints in Sources tab for complex bugs.

2. **Not checking Network** — "my fetch is broken" is often a 404 or CORS error visible only in Network tab.

3. **Editing DevTools CSS and thinking it saved** — DevTools edits are temporary. Copy changes to your actual CSS file.`,
    tryIt: `### Practice Exercise

1. Open any website → DevTools → Elements
2. Change an heading's text content in the HTML tree
3. Switch to Console — run \`alert('DevTools works!')\`
4. Network tab → reload → count how many requests the page makes

**On this DevLearn site:** Find how many lessons are in the sidebar HTML tree.`,
    quiz: [
      q("JavaScript errors appear in the…", ["Elements tab", "Console tab", "Network tab only", "Settings"], 1),
      q("Network tab shows…", ["Only CSS files", "All HTTP requests with status codes", "Git history", "npm packages"], 1),
      q("CSS changes in DevTools are…", ["Permanent", "Temporary until page refresh", "Saved to GitHub", "Sent to the server"], 1),
    ],
    playground: "html",
    starterCode: {
      html: '<h1 id="title">Original Title</h1>\n<button id="btn">Click Me</button>\n<p id="out"></p>',
      css: "body { font-family: system-ui; padding: 2rem; }\nbutton { padding: 0.5rem 1rem; cursor: pointer; }",
      js: "document.getElementById('btn').addEventListener('click', () => {\n  document.getElementById('title').textContent = 'Changed via JS!';\n  document.getElementById('out').textContent = 'Open DevTools Console to see the log below:';\n  console.log('Button was clicked at', new Date().toLocaleTimeString());\n});",
    },
  }),

  L("deploying-to-vercel", "Deploying to Vercel", "getting-started", "base", 8, 20, {
    summary: "Put your website on the internet for free using GitHub and Vercel — the same workflow professionals use every day.",
    objectives: [
      "Connect a GitHub repository to Vercel",
      "Understand automatic deployments on git push",
      "Get a public URL anyone can visit",
      "Know the difference between dev and production",
    ],
    whatIs: `**Deployment** means putting your code on a server connected to the internet so anyone with the URL can access it.

**Vercel** is a hosting platform optimized for Next.js and frontend frameworks. It watches your GitHub repo and rebuilds your site every time you push code.`,
    whyUse: `Your code on your laptop is invisible to the world. Deployment gives you:

- A **public URL** (yoursite.vercel.app) for portfolios and sharing
- **Automatic HTTPS** (secure connection)
- **Preview URLs** for every pull request
- **Global CDN** — fast loading worldwide`,
    whenToUse: `Deploy when:

- Your project is ready to share (portfolio, client site, this learning app)
- You want a **live demo** on your resume
- You are learning CI/CD basics (push code → auto deploy)`,
    steps: [
      { title: "Push to GitHub", body: "Your project must be in a GitHub repository with all code committed." },
      { title: "Sign up at vercel.com", body: "Use 'Continue with GitHub' for easy connection." },
      { title: "Import project", body: "Click 'Add New Project' → select your repo → Vercel auto-detects Next.js." },
      { title: "Deploy", body: "Click Deploy. Wait 1-2 minutes. You get a URL like my-app.vercel.app." },
      { title: "Auto updates", body: "Every git push to main triggers a new deployment automatically." },
    ],
    example: `### Deployment workflow

\`\`\`bash
# 1. Make changes locally
# 2. Commit
git add .
git commit -m "Add about page"

# 3. Push to GitHub
git push origin main

# 4. Vercel automatically:
#    - Runs npm install
#    - Runs npm run build
#    - Deploys to your URL
\`\`\`

### Dev vs Production

| | Local (npm run dev) | Production (Vercel) |
|---|---|---|
| URL | localhost:3000 | yourapp.vercel.app |
| Speed | Hot reload, unoptimized | Optimized, cached |
| Who sees it | Only you | Everyone on internet |`,
    realWorld: `This DevLearn app, Nike's storefront, and thousands of startups deploy on Vercel. The same \`git push\` workflow scales from hobby projects to enterprise.`,
    commonMistakes: `1. **Deploying without testing build locally** — run \`npm run build\` first to catch errors.

2. **Forgetting environment variables** — API keys go in Vercel dashboard Settings → Environment Variables, not in code.

3. **Not connecting GitHub** — manual uploads work but you lose auto-deploy on push.`,
    tryIt: `### Practice Exercise

1. Run \`npm run build\` in this project — confirm it succeeds
2. Create a GitHub repo and push this code
3. Import to Vercel and deploy
4. Share your live URL with a friend

**Success check:** Your friend can open the URL on their phone and see the site.`,
    quiz: [
      q("Vercel deploys your site when you…", ["Send an email", "Push code to connected GitHub repo", "Open VS Code", "Clear browser cache"], 1),
      q("npm run build creates…", ["A Git commit", "Optimized production files", "A new npm package", "Browser bookmarks"], 1),
      q("Production URL is different from localhost because…", ["Different code", "It's on a public server anyone can access", "It uses HTML only", "Git is disabled"], 1),
    ],
  }),
];

export const gettingStartedLessons = applyAllDeepOverrides(_gettingStartedLessons, GETTING_STARTED_GENERATED, GETTING_STARTED_DEEP);
