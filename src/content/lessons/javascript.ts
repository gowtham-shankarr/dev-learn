import type { Lesson } from "@/lib/types";

export const javascriptLessons: Lesson[] = [
  {
    "slug": "intro-to-javascript",
    "title": "An Introduction to JavaScript",
    "track": "javascript",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 28,
    "summary": "JavaScript is the programming language that makes websites interactive. This lesson explains what it is, where it runs, and how it fits with HTML and CSS — so you know exactly what you are learning and why.",
    "objectives": [
      "Explain what JavaScript does in a web page (in your own words)",
      "Name the three places JavaScript runs: browser, Node.js, and embedded tools",
      "Describe how HTML, CSS, and JavaScript work together",
      "Run your first line of JavaScript in the browser console"
    ],
    "whatIs": "**JavaScript** is a programming language. Unlike HTML (structure) or CSS (appearance), JavaScript adds **behavior** — logic, decisions, animations, and communication with servers.\n\n### The simplest mental model\n\nImagine a web page as a person:\n\n| Layer | Technology | What it does |\n|-------|------------|--------------|\n| Skeleton | HTML | Headings, paragraphs, buttons, forms |\n| Appearance | CSS | Colors, fonts, layout, spacing |\n| Brain | JavaScript | React to clicks, validate forms, fetch data, update the page |\n\nWithout JavaScript, a button on a page is just a visual element. **With JavaScript**, clicking it can add items to a cart, play a video, or send a message.\n\n### Where JavaScript runs\n\n1. **In the browser** — Chrome, Firefox, Safari each include a JavaScript engine (Chrome uses V8). Every interactive website you use runs JS in the browser.\n2. **On servers with Node.js** — The same language powers backends, CLIs, and build tools (Vite, Next.js).\n3. **Inside apps** — VS Code extensions, Figma plugins, React Native mobile apps.\n\nYou are learning the **browser + language fundamentals** first. That foundation applies everywhere else later.\n\n### What JavaScript looks like\n\n```javascript\n// This is a comment — the computer ignores it\nconsole.log('Hello from JavaScript');\n\nlet clicks = 0;\nclicks = clicks + 1;\nconsole.log('Button was clicked', clicks, 'times');\n```\n\n- `console.log()` prints to the Developer Console (F12)\n- `let clicks = 0` creates a variable (a named box for data)\n- `clicks = clicks + 1` updates the value — this is **programming logic**",
    "whyUse": "Every modern website and web app depends on JavaScript:\n\n- **Google Docs** — typing, collaboration, autosave\n- **Netflix** — video player controls, recommendations\n- **Your bank** — login validation, balance display after API call\n- **This DevLearn app** — lesson navigation, progress saved in localStorage\n\n**Why learn it before React?** React is JavaScript with extra structure. If you skip JS fundamentals, React feels like magic spells instead of understandable code. Senior developers debug React by reading plain JavaScript underneath.\n\n**Job market:** JavaScript is the most-used language on GitHub. Frontend, full-stack, and many mobile roles require it.",
    "whenToUse": "You write JavaScript whenever the page needs to **do something**:\n\n| Situation | Example |\n|-----------|---------|\n| User clicks a button | Toggle dark mode, open modal |\n| User submits a form | Validate email, show errors |\n| Page loads | Fetch user profile from API |\n| Timer / animation | Countdown, image carousel |\n| Game or quiz | Score tracking, random questions |\n\nYou do **not** use JavaScript for document structure (that's HTML) or visual styling alone (that's CSS) — though JS can change both dynamically.\n\n**When NOT to rely on JS alone:** Critical content (article text, product info for SEO) should exist in HTML first. JS can enhance it, but shouldn't be the only way users access information.",
    "steps": [
      {
        "title": "Open any website and press F12",
        "body": "This opens **Developer Tools**. Click the **Console** tab.\n\nYou are looking at a live JavaScript environment. Type:\n\n```javascript\n2 + 2\n```\n\nPress Enter. You see `4`. **You just ran JavaScript.** No file needed."
      },
      {
        "title": "Understand the three layers on one page",
        "body": "On the same site, go to the **Elements** tab. You see HTML — tags like `<div>`, `<button>`.\n\nSwitch to **Sources** or **Network** later when you learn more. For now, remember:\n\n- Elements tab = HTML structure\n- Console tab = run JavaScript\n- Styles panel (inside Elements) = CSS\n\nAll three work together on every professional site."
      },
      {
        "title": "Run the lesson example line by line",
        "body": "Copy this into the Console:\n\n```javascript\nconsole.log('Hello from JavaScript');\nlet clicks = 0;\nclicks = clicks + 1;\nconsole.log('Clicks:', clicks);\n```\n\n**Predict before you run:** What will the second `console.log` print? (Answer: `Clicks: 1`)\n\nIf your guess was wrong, that's normal — re-read the `clicks = clicks + 1` line until it clicks."
      },
      {
        "title": "Connect to HTML (preview of what's next)",
        "body": "JavaScript can change the page:\n\n```javascript\ndocument.body.style.backgroundColor = 'lightblue';\n```\n\nRun that in Console on any site. The background changes. **`document`** is the browser's representation of the page — you'll learn DOM in depth later.\n\nDon't worry about memorizing this yet. The point: JS controls the live page."
      },
      {
        "title": "Set your learning expectation",
        "body": "JavaScript has ~200 topics in this course. You will not memorize all syntax.\n\n**What \"learned\" means:**\n- You can read unfamiliar JS and guess what it does\n- You can write small scripts without copy-pasting blindly\n- You know where to look in this course when stuck\n\nRead slowly. Run every example. One lesson per sitting is fine."
      }
    ],
    "example": "### Example 1 — Output to the console\n\n```javascript\nconsole.log('JavaScript powers the web!');\n```\n\n**Line 1:** `console.log(...)` calls the **log function** on the **console object**. Whatever you put inside the parentheses gets printed. Strings use quotes.\n\n---\n\n### Example 2 — Variables and updates\n\n```javascript\nlet score = 0;\nscore = score + 10;\nconsole.log(score); // 10\n```\n\n| Line | What happens |\n|------|----------------|\n| `let score = 0` | Create variable `score`, store number 0 |\n| `score = score + 10` | Read current score (0), add 10, store 10 back |\n| `console.log(score)` | Print 10 |\n\n---\n\n### Example 3 — Changing the page (from Live Demo)\n\n```javascript\ndocument.getElementById('greeting').textContent = 'Hello, world!';\n```\n\nThis finds an HTML element with `id=\"greeting\"` and sets its text. HTML provides the element; JavaScript provides the action.",
    "realWorld": "| Product | JavaScript's role |\n|---------|-------------------|\n| **Gmail** | Compose, send, search mail without full page reload |\n| **Spotify Web** | Play/pause, queue, volume — all JS talking to APIs |\n| **Amazon** | Add to cart, filters, infinite product scroll |\n| **DevLearn** | Track lesson progress in localStorage, tab switching |\n\n**Node.js angle:** The same language builds the tools you will use — `npm run dev` runs JavaScript. Learning JS once unlocks frontend and tooling.",
    "commonMistakes": "1. **Confusing Java with JavaScript** — Completely unrelated languages. Similar name, different history.\n\n2. **Trying to learn React first** — You will copy code without understanding. HTML → CSS → JavaScript → TypeScript → React is the correct order.\n\n3. **Only reading, never running** — JavaScript is learned by typing and breaking things in Console and Live Demo.\n\n4. **Expecting to understand closures/async on day one** — Those come after variables, functions, and types. Trust the course order.\n\n5. **Ignoring errors** — Red text in Console is your teacher. Read the message; it usually says exactly what's wrong.",
    "tryIt": "### Practice (about 15 minutes)\n\n**Part A — Console**\n1. Open this site's Console (F12)\n2. Print your name: `console.log('Your Name')`\n3. Create `let year = 2026` and log it\n4. Change year to 2027 and log again\n\n**Part B — Predict output** (write answers before running)\n```javascript\nlet a = 5;\nlet b = 3;\nconsole.log(a + b);\nconsole.log(a - b);\n```\n\n**Part C — Reflection** (say out loud or write one sentence each)\n- What does HTML do on a page?\n- What does CSS do?\n- What does JavaScript add?\n\n**Done when:** You can answer Part C without peeking.",
    "quiz": [
      {
        "question": "JavaScript's main job on a web page is…",
        "options": [
          "Structure and headings",
          "Colors and fonts",
          "Behavior and interactivity",
          "Database storage only"
        ],
        "answer": 2
      },
      {
        "question": "The best place to quickly try JavaScript on any site is…",
        "options": [
          "The Elements tab",
          "The Console tab (F12)",
          "View Page Source",
          "The Network tab"
        ],
        "answer": 1
      },
      {
        "question": "Learning order in this course puts JavaScript…",
        "options": [
          "Before HTML",
          "After HTML and CSS",
          "After React only",
          "Skipped entirely"
        ],
        "answer": 1
      },
      {
        "question": "let count = 0; count = count + 1; — count is now…",
        "options": [
          "0",
          "1",
          "undefined",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "React without JavaScript fundamentals feels confusing because…",
        "options": [
          "React is not JavaScript",
          "React is built on JavaScript — you need the base first",
          "React replaces JavaScript",
          "Browsers don't run JavaScript"
        ],
        "answer": 1
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log('JavaScript powers the web!');\n// JS can change HTML, handle clicks, fetch data, and more\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "history-of-javascript",
    "title": "History of JavaScript",
    "track": "javascript",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 24,
    "summary": "JavaScript went from a 10-day browser experiment to the language powering the web, servers, and apps. This lesson gives you the timeline so modern features and quirks make sense.",
    "objectives": [
      "Name who created JavaScript and why it was built",
      "Identify major ECMAScript milestones (ES5, ES2015, yearly releases)",
      "Explain why JavaScript and Java are unrelated",
      "Connect history to why old patterns (var) still appear in codebases"
    ],
    "whatIs": "### 1995 — born in a hurry\n\n**Brendan Eich** created JavaScript in about **10 days** at Netscape. The browser needed a language for **interactive pages** — things like form validation and animations without full page reloads.\n\nOriginal name: **LiveScript** → renamed **JavaScript** for marketing (similar name to Java, but **completely different languages**).\n\n### Evolution timeline\n\n| Year | Milestone | What changed |\n|------|-----------|--------------|\n| 1997 | ECMAScript standard (ES1) | Official spec — \"ECMAScript\" = spec name, \"JavaScript\" = implementation |\n| 2009 | ES5 | JSON, strict mode, better object tools |\n| 2015 | ES2015 (ES6) | `let`/`const`, classes, modules, arrow functions — **modern JS starts here** |\n| 2016+ | Yearly releases | ES2017, ES2018… optional chaining, async improvements |\n\n### Why history matters to you\n\n- **var** exists because ES5 had no `let`/`const`\n- **Babel** exists because teams need new syntax on older browsers\n- Interviewers ask \"ES6 features\" — they mean ES2015+\n\nJavaScript won because it was the **only language built into browsers**. That is still true today.",
    "whyUse": "- Understand why JS has both old and new syntax side by side\n- Read job posts mentioning ES6+ with confidence\n- Know TC39 evolves the language yearly — you keep learning",
    "whenToUse": "Reference this when you see `var` in legacy code, when choosing build tools, or when someone asks 'why is JavaScript called JavaScript?'",
    "steps": [
      {
        "title": "Memorize the origin story",
        "body": "Netscape, 1995, Brendan Eich, interactive web pages. Ten days — explains some quirks."
      },
      {
        "title": "Mark ES2015 on your mental timeline",
        "body": "ES2015 = ES6 = `let`, `const`, arrow functions, classes, modules. **Your course teaches modern JS built on this.**"
      },
      {
        "title": "Learn the naming",
        "body": "**ECMAScript** = specification document. **JavaScript** = what Chrome/V8 actually runs. **TypeScript** compiles to JavaScript."
      },
      {
        "title": "Run the timeline code",
        "body": "Open Live Demo — comments walk through releases. Add `console.log('I am learning modern ES2015+ JS')`."
      },
      {
        "title": "Connect to today",
        "body": "Next.js, React, Node — all JavaScript. The 1995 browser language now runs everywhere."
      }
    ],
    "example": "```javascript\n// Timeline in comments — run in Console\nconsole.log('ECMAScript = the spec, JavaScript = the language');\nconsole.log('ES2015 brought: let, const, arrow functions, classes');\n```\n\n**Takeaway:** When docs say \"ES2015 feature\" — they mean modern JavaScript you should use today.",
    "realWorld": "VS Code, Slack desktop, and Figma plugins use JavaScript/TypeScript. Banks still maintain ES5-era files while new code uses ES2020+.",
    "commonMistakes": "1. **Thinking JavaScript = Java** — Different languages, different design\n2. **Ignoring ES2015** — \"I'll learn old JS first\" slows you down\n3. **Assuming browsers support everything** — check caniuse.com for new APIs\n4. **Believing JS is 'just for buttons'** — servers, ML tooling, mobile apps use it",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand History of JavaScript by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the History of JavaScript example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to History of JavaScript: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain History of JavaScript to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "JavaScript was created primarily for…",
        "options": [
          "Database queries",
          "Interactive web pages in browsers",
          "Operating systems",
          "CSS styling"
        ],
        "answer": 1
      },
      {
        "question": "ES2015 is also commonly called…",
        "options": [
          "ES1",
          "ES6",
          "Python 3",
          "HTML5"
        ],
        "answer": 1
      },
      {
        "question": "JavaScript and Java are…",
        "options": [
          "The same language",
          "Unrelated languages despite similar names",
          "Both CSS preprocessors",
          "Both databases"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// 1995: LiveScript → JavaScript\n// 2009: ES5 — JSON, strict mode\n// 2015: ES6/ES2015 — let, const, classes, modules\n// 2016+: yearly ES releases\nconsole.log('ECMAScript = the spec, JavaScript = the language');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "javascript-versions",
    "title": "JavaScript Versions (ECMAScript)",
    "track": "javascript",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 26,
    "summary": "ECMAScript versions add features to JavaScript every year. This lesson explains how versioning works, what ES2015/ES2020 mean, and how to know if a feature works in your target browser.",
    "objectives": [
      "Define ECMAScript vs JavaScript vs engine (V8)",
      "Read version labels like ES2015 and ES2022",
      "Use caniuse.com mindset for feature support",
      "Explain what Babel/transpilers do at a high level"
    ],
    "whatIs": "### Three names you will see\n\n| Name | What it is |\n|------|------------|\n| **ECMAScript** | Official specification (TC39 committee writes it) |\n| **JavaScript** | Implementation in Chrome (V8), Firefox (SpiderMonkey), Safari (JavaScriptCore) |\n| **ES20XX** | Edition year — ES2015, ES2020, ES2024 |\n\nAfter ES2015, releases are **yearly** instead of rare huge updates.\n\n### Important feature waves\n\n**ES2015 (ES6):** `let`/`const`, arrow functions, classes, modules, template literals, destructuring\n\n**ES2020:** Optional chaining `obj?.prop`, nullish coalescing `??`\n\n**ES2022:** Top-level await, class fields, `Array.at()`\n\n### Browser support reality\n\nEngines implement spec at different speeds. **caniuse.com** shows support tables.\n\n**Transpilers (Babel)** rewrite new syntax → older syntax so more browsers run your code.\n\n```javascript\n// You write (ES2020):\nconst city = user?.address?.city ?? 'Unknown';\n\n// Older browser might need Babel output with && checks\n```",
    "whyUse": "- Avoid using features that break in your users' browsers\n- Understand job requirements: 'ES6+' = modern JavaScript\n- Know why build tools exist in every professional project",
    "whenToUse": "**Check compatibility** before using brand-new APIs. **Default to modern syntax** in learning and greenfield projects — DevLearn targets current browsers.",
    "steps": [
      {
        "title": "Read ES2015 feature list",
        "body": "Arrow functions, let/const, modules — you'll learn each in this track."
      },
      {
        "title": "Try optional chaining preview",
        "body": "`const x = {}?.missing?.deep` — no error, returns undefined. (Full lesson later.)"
      },
      {
        "title": "Visit caniuse.com",
        "body": "Search 'arrow functions' — see green = supported. Habit for real projects."
      },
      {
        "title": "Understand Babel in one sentence",
        "body": "Babel converts **your** modern code into **older** syntax for wider support."
      },
      {
        "title": "Run version demo",
        "body": "Live Demo logs which features you're learning. Add a comment with today's year release you'd look up."
      }
    ],
    "example": "```javascript\n// ES2015 — template literals\nconst name = 'Alice';\nconsole.log(`Hello, ${name}`);\n\n// ES2020 — nullish coalescing\nconst count = 0;\nconsole.log(count ?? 10); // 0 kept\n\n// ES2022 — Array.at (negative index)\nconst arr = [10, 20, 30];\nconsole.log(arr.at(-1)); // 30\n```\n\nRun each block. Note which features fail in very old browsers — that's why tools exist.",
    "realWorld": "Create React App and Vite use Babel/esbuild. Next.js targets modern browsers by default. Enterprise apps may support IE11 legacy — rare now.",
    "commonMistakes": "1. **Chasing every new feature** — master fundamentals first\n2. **Assuming Node version = browser version** — check both\n3. **Skipping package.json \"engines\"** — Node projects declare minimum version\n4. **Using stage-3 proposals in production** without team agreement",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand JavaScript Versions (ECMAScript) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the JavaScript Versions (ECMAScript) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to JavaScript Versions (ECMAScript): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain JavaScript Versions (ECMAScript) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "ES2015 is the same as…",
        "options": [
          "ES1",
          "ES6",
          "CSS3",
          "HTML4"
        ],
        "answer": 1
      },
      {
        "question": "caniuse.com shows…",
        "options": [
          "Git commits",
          "Browser feature support",
          "npm downloads",
          "Salary data"
        ],
        "answer": 1
      },
      {
        "question": "Babel primarily…",
        "options": [
          "Styles CSS",
          "Transpiles modern JS to older syntax",
          "Replaces HTML",
          "Runs SQL"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// ES2015 = ES6 (classes, arrow functions, modules)\n// ES2020 (optional chaining ?., nullish ??)\n// ES2022 (top-level await, class fields)\nconsole.log('Use Babel or modern browsers for new syntax');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "how-to-run-javascript",
    "title": "How to Run JavaScript",
    "track": "javascript",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 28,
    "summary": "You can run JavaScript in the browser console, inside HTML script tags, in Node.js, and in online playgrounds. This lesson shows every path so you never wonder 'where does this code execute?'",
    "objectives": [
      "Run code in Chrome DevTools Console",
      "Embed script in HTML and see page + console output",
      "Explain when to use browser vs Node.js",
      "Use DevLearn Live Demo as your practice environment"
    ],
    "whatIs": "### Four ways to run JavaScript\n\n| Method | Where | Best for |\n|--------|-------|----------|\n| **Console (F12)** | Any website | Quick experiments, debugging |\n| **`<script>` in HTML** | .html file | Learning, small pages |\n| **Node.js** | Terminal: `node file.js` | Servers, scripts, tooling |\n| **Online IDE** | CodePen, Sandpack | Sharing snippets |\n\n### Browser path\n\n```html\n<script>\n  console.log('Runs when page loads');\n</script>\n```\n\nOr external file:\n```html\n<script src=\"app.js\"></script>\n```\n\n### Node.js path\n\n```bash\nnode app.js\n```\n\nSame language — different APIs. Browser has `document`; Node has `fs` for files.\n\n### DevLearn Live Demo\n\nCombines HTML + JS panel — same as real development, with instant Run.",
    "whyUse": "- **Console** — fastest feedback loop while learning\n- **HTML script** — see JS change the page\n- **Node** — backend career path uses same language\n- Multiple environments = professional flexibility",
    "whenToUse": "**Console** — one-liners, testing syntax.\n**HTML file** — DOM lessons, small UI.\n**Node** — APIs, file processing, CLIs.\n**DevLearn** — structured lessons with starter code.",
    "steps": [
      {
        "title": "Console: 2 + 2",
        "body": "F12 → Console → type `2 + 2` → Enter. Result: 4."
      },
      {
        "title": "Console: multi-line",
        "body": "Shift+Enter for new line. Paste a 3-line script with `let x = 1; console.log(x);`"
      },
      {
        "title": "Live Demo: page output",
        "body": "Run starter code. See Console message AND page text update from `document.getElementById`."
      },
      {
        "title": "Understand Node (conceptual)",
        "body": "Install Node from nodejs.org. `node -e \"console.log('hi')\"` runs JS in terminal — no browser."
      },
      {
        "title": "Pick your default",
        "body": "For this course: **Live Demo first**, Console second, VS Code project when building apps."
      }
    ],
    "example": "```javascript\n// Runs in browser Console OR Live Demo OR Node\nconsole.log('This runs in browser or Node');\n\n// Browser-only (needs document):\n// document.body.style.background = 'lightyellow';\n```\n\n**Rule:** If code uses `document` or `window`, it needs a browser. Pure `console.log` and math work in Node too.",
    "realWorld": "Developers keep Console open all day. CI pipelines run `node test.js`. Next.js runs JS on server and client.",
    "commonMistakes": "1. **Pasting unknown code in Console on banking sites** — security risk; use blank tab or DevLearn\n2. **Script in `<head>` before HTML exists** — DOM elements not found; use defer or script at end\n3. **Expecting document in Node** — ReferenceError\n4. **Not opening Console** — miss errors; page looks broken with no clue",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand How to Run JavaScript by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the How to Run JavaScript example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to How to Run JavaScript: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain How to Run JavaScript to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Fastest way to try one line of JS on a webpage?",
        "options": [
          "Reinstall Windows",
          "DevTools Console",
          "Print PDF",
          "Edit CSS only"
        ],
        "answer": 1
      },
      {
        "question": "document.getElementById requires…",
        "options": [
          "Node.js only",
          "A browser environment",
          "SQL database",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "node file.js runs JavaScript in…",
        "options": [
          "The terminal without browser UI",
          "Microsoft Word",
          "Figma",
          "CSS file"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// 1. Browser Console (F12)\n// 2. HTML: <script>console.log('hi')</script>\n// 3. Node.js: node app.js\nconsole.log('This runs in browser or Node');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "manuals-and-specs",
    "title": "Manuals and Specifications",
    "track": "javascript",
    "level": "base",
    "order": 5,
    "estimatedMinutes": 22,
    "summary": "When you're stuck, official docs beat random tutorials. This lesson teaches you to use MDN and the ECMAScript spec mindset — so you can verify answers yourself after this course.",
    "objectives": [
      "Use MDN as your primary JavaScript reference",
      "Know what the ECMAScript spec is for",
      "Read a MDN page structure: syntax, examples, browser compatibility",
      "Avoid outdated blog posts for syntax questions"
    ],
    "whatIs": "### MDN Web Docs — your daily reference\n\n**URL:** developer.mozilla.org\n\nMDN is maintained by Mozilla + community. For each JavaScript feature you get:\n\n- **Syntax** — how to write it\n- **Parameters / return values**\n- **Examples** — runnable patterns\n- **Browser compatibility** — support tables\n\n**Example:** Search \"Array map MDN\" → official `map` documentation.\n\n### ECMAScript specification\n\n**URL:** tc39.es/ecma262/\n\nThe **legal definition** of the language — dense, for implementers and language lawyers. You rarely read it as a beginner; you use MDN which translates it.\n\n### javascript.info\n\nAnother excellent tutorial reference — deep explanations. **DevLearn aims to be your first pass**; MDN is verification when you need exact syntax.\n\n### How to read MDN efficiently\n\n1. Skim **Description**\n2. Copy **Example** into Console\n3. Check **Compatibility** if feature is new\n4. Ignore SEO spam sites on Google",
    "whyUse": "- **Correct syntax** — MDN is updated with language changes\n- **Interview prep** — 'I'd check MDN' shows professionalism\n- **Long career** — you cannot memorize every method; you learn to look up fast",
    "whenToUse": "**MDN:** 'What does `slice` vs `splice` do?'\n**Spec:** settling edge-case debates, library authors\n**DevLearn:** first-time learning with guided path\n**Stack Overflow:** specific error messages (verify answers against MDN)",
    "steps": [
      {
        "title": "Open MDN Array.prototype.map",
        "body": "Note sections: Description, Syntax, Examples, Specifications, Browser compatibility."
      },
      {
        "title": "Run MDN's example in Console",
        "body": "Copy their `map` example. Modify it. MDN examples are tested."
      },
      {
        "title": "Bookmark MDN JavaScript guide",
        "body": "MDN JavaScript Guide — table of contents for entire language."
      },
      {
        "title": "Know spec exists",
        "body": "If MDN links 'ECMAScript spec' — that's the source of truth."
      },
      {
        "title": "Practice lookup",
        "body": "Look up `parseInt` on MDN. Find one gotcha (hint: radix parameter)."
      }
    ],
    "example": "When you see unknown code:\n\n```javascript\nconst nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\n```\n\n**Lookup path:** MDN → Array → map → read \"creates new array with callback result.\"\n\n**DevLearn teaches concepts; MDN confirms details.**",
    "realWorld": "Senior devs have MDN open daily. ESLint rules link to MDN. TypeScript docs reference ECMAScript behavior.",
    "commonMistakes": "1. **Random tutorial sites** — outdated `var` examples, wrong APIs\n2. **ChatGPT without verification** — hallucinated methods; always test\n3. **Reading spec as beginner** — use MDN first\n4. **Not checking compatibility** — shipping code that fails Safari",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for Manuals and Specifications.\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "Primary beginner-friendly JS reference?",
        "options": [
          "MDN Web Docs",
          "Random forum from 2009",
          "CSS tricks only",
          "Excel help"
        ],
        "answer": 0
      },
      {
        "question": "ECMAScript spec is mainly for…",
        "options": [
          "Replacing MDN for day one",
          "Precise language definition",
          "HTML layout",
          "Git commands"
        ],
        "answer": 1
      },
      {
        "question": "Before using a new API in production you should check…",
        "options": [
          "Browser compatibility",
          "Font color only",
          "Twitter trends",
          "Monitor size"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// MDN: developer.mozilla.org\n// Spec: tc39.es/ecma262/\nconsole.log('Always check MDN when unsure');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "code-editors-js",
    "title": "Code Editors for JavaScript",
    "track": "javascript",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 24,
    "summary": "VS Code is the industry-standard editor for JavaScript. This lesson sets up your environment: extensions, formatting, and habits that professional teams use from day one.",
    "objectives": [
      "Install VS Code and essential extensions (ESLint, Prettier)",
      "Explain what IntelliSense/autocomplete gives you",
      "Format code consistently on save",
      "Open integrated terminal for Node and npm commands"
    ],
    "whatIs": "### VS Code — free, dominant, extensible\n\n**Download:** code.visualstudio.com\n\nWhy teams use it:\n- **IntelliSense** — autocomplete for JS/TS, parameter hints\n- **Integrated terminal** — run `node`, `npm` inside editor\n- **Extensions** — ESLint, Prettier, GitLens, Live Server\n- **Debugger** — breakpoints in JS files\n\n### Essential extensions for JavaScript\n\n| Extension | Purpose |\n|-----------|---------|\n| **ESLint** | Finds bugs and bad patterns |\n| **Prettier** | Auto-formats code style |\n| **Live Server** | Local HTML preview with reload |\n\n### Settings that matter\n\n```json\n\"editor.formatOnSave\": true\n\"editor.defaultFormatter\": \"esbenp.prettier-vscode\"\n```\n\nConsistent formatting = readable team code.\n\n### File workflow\n\n```\nmy-project/\n  index.html\n  app.js\n  package.json  (later, for Node/npm)\n```\n\nOpen folder in VS Code — not just single files — for full project support.",
    "whyUse": "- Catch typos before run time with ESLint\n- Save time with autocomplete on object methods\n- Match what employers expect on day one\n- Debug with breakpoints instead of only console.log",
    "whenToUse": "**VS Code** for all real projects. **DevLearn Live Demo** for in-lesson snippets. **Console** for one-liners. Move to VS Code when building multi-file apps.",
    "steps": [
      {
        "title": "Install VS Code",
        "body": "Download, open, complete first-run setup."
      },
      {
        "title": "Install ESLint + Prettier",
        "body": "Extensions panel → search → Install → Reload if prompted."
      },
      {
        "title": "Create practice folder",
        "body": "`learn-js/index.html` + `app.js`. Open **folder** in VS Code."
      },
      {
        "title": "Enable format on save",
        "body": "Settings → format on save → Prettier as default formatter."
      },
      {
        "title": "Open terminal in VS Code",
        "body": "View → Terminal. Run `node -v` to verify Node if installed."
      }
    ],
    "example": "Minimal `app.js` in VS Code:\n\n```javascript\nconst greeting = 'Hello from VS Code';\nconsole.log(greeting);\n```\n\nRight-click → Run (with Code Runner extension) OR terminal: `node app.js`\n\n**IntelliSense:** type `console.` and see `log`, `warn`, `error` suggestions.",
    "realWorld": "Stack Overflow 2024 surveys: VS Code tops editor usage. React docs assume VS Code. Bootcamps standardize on it.",
    "commonMistakes": "1. **Not opening project folder** — extensions and npm break\n2. **Ignoring red squiggles** — ESLint warnings often mean real bugs\n3. **Inconsistent formatting** — fights in code review; use Prettier\n4. **Only using online editors** — miss debugger and Git integration",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Code Editors for JavaScript by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Code Editors for JavaScript example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Code Editors for JavaScript: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Code Editors for JavaScript to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Industry-standard free editor for JS?",
        "options": [
          "VS Code",
          "Notepad only",
          "Photoshop",
          "Figma"
        ],
        "answer": 0
      },
      {
        "question": "ESLint helps by…",
        "options": [
          "Finding code problems and bad patterns",
          "Editing video",
          "Sending email",
          "Compiling to Python"
        ],
        "answer": 0
      },
      {
        "question": "Prettier primarily…",
        "options": [
          "Formats code style automatically",
          "Runs SQL",
          "Deploys to AWS",
          "Draws wireframes"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Code Editors for JavaScript\nconsole.log(\"Code Editors for JavaScript — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "developer-console",
    "title": "Developer Console",
    "track": "javascript",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 30,
    "summary": "The browser Developer Console is your X-ray machine for JavaScript. This lesson teaches console.log, error reading, console.table, and debugging habits you'll use every working day.",
    "objectives": [
      "Open DevTools and use the Console tab confidently",
      "Use console.log, warn, error, and table appropriately",
      "Read red error messages and locate line numbers",
      "Clear console and filter messages during debugging"
    ],
    "whatIs": "### Opening DevTools\n\n- **F12** or **Ctrl+Shift+I** (Windows/Linux)\n- **Cmd+Option+I** (Mac)\n- Right-click page → **Inspect** → **Console** tab\n\nThe Console is a **REPL** — Read-Eval-Print Loop. Type JavaScript, press Enter, see result immediately.\n\n### Core console methods\n\n| Method | When to use |\n|--------|-------------|\n| `console.log()` | General output, debugging values |\n| `console.warn()` | Something suspicious but not fatal |\n| `console.error()` | Problems, failed operations |\n| `console.table()` | Arrays of objects — spreadsheet view |\n| `console.time()` / `timeEnd()` | Measure how long code takes |\n\n### Reading errors\n\n```\nUncaught ReferenceError: foo is not defined\n    at app.js:12\n```\n\n- **Error type** — ReferenceError = variable doesn't exist\n- **Message** — what went wrong\n- **Stack trace** — file and **line number** — click to jump in Sources tab\n\n**Yellow warnings** — often deprecated APIs. **Red** — script stopped at that point.",
    "whyUse": "- See output without changing HTML\n- Catch errors during development\n- Inspect variables at runtime\n- Faster than `alert()` debugging",
    "whenToUse": "**Always** during development. **Remove or replace** verbose logs before production (or use proper logging libraries). Keep error logging in production.",
    "steps": [
      {
        "title": "log, warn, error",
        "body": "Run all three in Console. See color differences — helps scan output."
      },
      {
        "title": "Log objects and arrays",
        "body": "`console.log({name:'Alice', age:25})` — expand object in Console UI."
      },
      {
        "title": "console.table",
        "body": "`console.table([{a:1},{a:2}])` — compare to plain log."
      },
      {
        "title": "Trigger and read an error",
        "body": "`console.log(undefinedVariable)` — read ReferenceError. Note line number."
      },
      {
        "title": "Clear and filter",
        "body": "Clear button (🚫) or `clear()`. Filter box: type 'error' to hide logs."
      }
    ],
    "example": "```javascript\nconst users = [\n  { id: 1, name: 'Alice', role: 'admin' },\n  { id: 2, name: 'Bob', role: 'user' },\n];\n\nconsole.log('All users:', users);\nconsole.table(users);\nconsole.warn('Deprecated API used');\nconsole.error('Failed to load config');\n\nconsole.time('loop');\nfor (let i = 0; i < 1000; i++) {}\nconsole.timeEnd('loop');\n```\n\nRun in Live Demo with F12 open. Compare log vs table for the users array.",
    "realWorld": "Every frontend developer keeps Console open. React DevTools complements it. Sentry captures production errors users see in Console during dev.",
    "commonMistakes": "1. **Leaving 50 console.logs** — 'log pollution'; hard to find signal\n2. **Ignoring errors** — page half-works with silent failures\n3. **Logging sensitive data** — passwords, tokens in production logs\n4. **Only using alert()** — blocks UI, unprofessional",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Developer Console by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Developer Console example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Developer Console: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Developer Console to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "ReferenceError usually means…",
        "options": [
          "CSS broken",
          "Variable doesn't exist",
          "Internet down",
          "HTML invalid"
        ],
        "answer": 1
      },
      {
        "question": "console.table is best for…",
        "options": [
          "Arrays of objects",
          "Playing video",
          "Sending HTTP",
          "Styling buttons"
        ],
        "answer": 0
      },
      {
        "question": "Red error in Console means…",
        "options": [
          "Success",
          "Script hit an uncaught error",
          "Page loaded",
          "CSS applied"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log('Hello from Console');\nconsole.warn('Warning');\nconsole.error('Error example');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "hello-world",
    "title": "Hello, World!",
    "track": "javascript",
    "level": "base",
    "order": 8,
    "estimatedMinutes": 25,
    "summary": "Your first real JavaScript program: output text to the console and update the page. This lesson explains every line so you understand what 'running code' actually means.",
    "objectives": [
      "Write console.log to print messages",
      "Connect JavaScript to an HTML element by id",
      "Predict what each line does before running it",
      "Use the Live Demo and DevTools Console together"
    ],
    "whatIs": "**Hello, World** is the traditional first program in any language. In JavaScript, it proves three things work:\n\n1. Your **JavaScript engine** runs code\n2. **console.log** can display output for debugging\n3. JavaScript can **read and change** the HTML page (the DOM)\n\n```javascript\nconsole.log('Hello, world!');\ndocument.getElementById('greeting').textContent = 'Hello, world!';\n```\n\n- Line 1: prints to the **Console** tab (F12) — developers use this to debug\n- Line 2: finds an HTML element with `id=\"greeting\"` and sets its visible text\n\nHTML provides the placeholder (`<h1 id=\"greeting\"></h1>`). JavaScript fills it in. This is how every dynamic website works at the lowest level.",
    "whyUse": "- **Confirms your setup** — if Hello World works, browser + editor + script loading work\n- **Teaches the two outputs** — Console (for you) vs page (for users)\n- **Foundation for DOM lessons** — getElementById returns an element object you can modify",
    "whenToUse": "**console.log** — while learning and debugging; remove or replace with proper logging in production.\n\n**textContent** — when you want to show plain text to users (safe — no HTML injection).\n\n**Every** interactive feature eventually does something like: select element → change property → react to event.",
    "steps": [
      {
        "title": "Run console.log only",
        "body": "In Live Demo or Console, run:\n\n```javascript\nconsole.log('Hello, world!');\n```\n\nOpen F12 → Console tab. You should see the text. If not, check for typos — quotes must match."
      },
      {
        "title": "Find the HTML element",
        "body": "The page has `<h1 id='greeting'></h1>`. The `id` is unique — like a name tag. `document.getElementById('greeting')` returns that element."
      },
      {
        "title": "Set textContent",
        "body": "`element.textContent = 'Hello, world!'` replaces visible text. Run the full script — heading on page AND console message appear."
      },
      {
        "title": "Change the message yourself",
        "body": "Edit the string to your name. Run again. **You wrote a program that changes a webpage.**"
      },
      {
        "title": "Break it on purpose",
        "body": "Change `'greeting'` to `'wrongId'`. `getElementById` returns `null`. Setting `.textContent` on null throws error. Read the error — it teaches debugging."
      }
    ],
    "example": "### HTML + JS together\n\n```html\n<h1 id=\"greeting\"></h1>\n```\n\n```javascript\nconsole.log('Script started');\nconst heading = document.getElementById('greeting');\nheading.textContent = 'Hello, world!';\nconsole.log('Heading updated');\n```\n\n| Line | Explanation |\n|------|-------------|\n| `const heading = ...` | Store element reference — don't query DOM repeatedly |\n| `heading.textContent = ...` | Set plain text inside the heading |\n| Second console.log | Confirms script finished without error |",
    "realWorld": "Every React app ultimately does `document` operations under the hood. Vue, Angular, Svelte too. Hello World is the thinnest layer over what frameworks automate.",
    "commonMistakes": "1. **Forgetting quotes** — `console.log(Hello)` looks for variable Hello, not string\n2. **Wrong id** — typo in getElementById returns null\n3. **Script runs before HTML** — put `<script>` at end of body or use defer (covered later)\n4. **Using innerHTML with user input** — security risk; prefer textContent for plain text",
    "tryIt": "1. Change the greeting to \"Hello, [your name]!\"\n2. Add `console.log(heading.textContent)` after setting text — verify it matches\n3. Add a second element `<p id=\"sub\"></p>` in HTML and set its text from JS",
    "quiz": [
      {
        "question": "console.log output appears in…",
        "options": [
          "Elements tab",
          "Console tab",
          "Network tab",
          "CSS panel"
        ],
        "answer": 1
      },
      {
        "question": "document.getElementById('greeting') returns…",
        "options": [
          "A CSS file",
          "The element with that id",
          "All paragraphs",
          "undefined always"
        ],
        "answer": 1
      },
      {
        "question": "textContent is preferred over innerHTML when…",
        "options": [
          "You need HTML tags from users",
          "You only set plain text safely",
          "You want faster CSS",
          "You delete the page"
        ],
        "answer": 1
      },
      {
        "question": "const heading = getElementById(...) then heading.textContent = 'Hi' — this…",
        "options": [
          "Changes CSS color only",
          "Updates visible text in the element",
          "Sends email",
          "Runs SQL"
        ],
        "answer": 1
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<h1 id='greeting'></h1>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('greeting').textContent = 'Hello, world!';"
    }
  },
  {
    "slug": "code-structure",
    "title": "Code Structure",
    "track": "javascript",
    "level": "base",
    "order": 9,
    "estimatedMinutes": 24,
    "summary": "JavaScript programs are lines of statements, comments, and blocks. This lesson teaches how code is organized, semicolons, and comments — the grammar before vocabulary.",
    "objectives": [
      "Write single-line and multi-line comments",
      "Identify statements vs expressions at a basic level",
      "Know when semicolons matter (ASI)",
      "Read code top-to-bottom as execution order"
    ],
    "whatIs": "### How a script is built\n\n```javascript\n// Single-line comment — ignored by engine\n\n/*\n  Multi-line comment\n  Good for longer notes\n*/\n\nconsole.log('Statement 1');\nconsole.log('Statement 2');\n```\n\n**Statement** — complete instruction ending (usually) with semicolon. Executes top to bottom.\n\n**Comment** — for humans; browser skips it. Explain **why**, not what obvious code does.\n\n### Semicolons\n\nJavaScript has **Automatic Semicolon Insertion (ASI)** — engine adds semicolons where it thinks lines end. Still, use semicolons while learning to avoid surprises.\n\n```javascript\nconst a = 1\nconst b = 2  // usually fine\nreturn\n  3          // ASI bug: return; then 3 alone — returns undefined!\n```\n\n### Case sensitivity\n\n`name` and `Name` are different variables. `console.log` not `Console.log`.",
    "whyUse": "- Comments document intent for future you and teammates\n- Structure prevents ASI bugs in returns and loops\n- Reading structure helps debug 'why did line 2 run before line 1?'",
    "whenToUse": "**Comments** — non-obvious business rules, workarounds, TODO with ticket number.\n**Avoid** — commenting `i++ // increment i` (noise).",
    "steps": [
      {
        "title": "Add comments to sample code",
        "body": "Explain WHY a tax rate is 0.2, not what multiplication does."
      },
      {
        "title": "Run statements in order",
        "body": "Swap two console.log lines — order of output changes. Execution is sequential."
      },
      {
        "title": "Test semicolon on returns",
        "body": "Never put line break between `return` and value — keep on same line or use parentheses."
      },
      {
        "title": "Use strict formatting",
        "body": "One statement per line while learning. Prettier enforces this later."
      },
      {
        "title": "Practice readability",
        "body": "Blank lines between logical sections — like paragraphs in an essay."
      }
    ],
    "example": "```javascript\n// Order total calculation\nconst price = 19.99;\nconst quantity = 2;\n\n// Apply bulk discount above 1 item\nconst discount = quantity > 1 ? 0.1 : 0;\nconst subtotal = price * quantity;\nconst total = subtotal * (1 - discount);\n\nconsole.log('Total:', total.toFixed(2));\n```\n\nComments mark **sections**. Statements run in order. `toFixed(2)` formats money — method on number.",
    "realWorld": "ESLint enforces comment rules in teams. Prettier formats structure. Code review rejects unclear 'ninja' formatting.",
    "commonMistakes": "1. **Over-commenting obvious code**\n2. **return newline bug** — returns undefined accidentally\n3. **Inconsistent indentation** — use 2 spaces (Prettier default)\n4. **Mixing tabs and spaces** — pick one",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Code Structure by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Code Structure example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Code Structure: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Code Structure to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Comments are for…",
        "options": [
          "Slowing the CPU",
          "Human readers — engine ignores them",
          "Replacing variables",
          "HTML only"
        ],
        "answer": 1
      },
      {
        "question": "JavaScript executes statements…",
        "options": [
          "Random order",
          "Top to bottom",
          "Bottom to top",
          "Only on Tuesday"
        ],
        "answer": 1
      },
      {
        "question": "return on one line then value on next can cause…",
        "options": [
          "Faster code",
          "ASI returning undefined",
          "HTML error",
          "CSS leak"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Single-line comment\n/* Multi-line\n   comment */\nconsole.log('Statements end with semicolons');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "use-strict",
    "title": "The Modern Mode: use strict",
    "track": "javascript",
    "level": "base",
    "order": 10,
    "estimatedMinutes": 26,
    "summary": "'use strict' enables modern JavaScript rules that catch silent mistakes. This lesson explains what strict mode blocks and why modules and build tools enable it by default.",
    "objectives": [
      "Enable strict mode with 'use strict'",
      "List mistakes strict mode turns into errors",
      "Explain why undeclared variables fail in strict mode",
      "Know that modules and bundlers use strict by default"
    ],
    "whatIs": "### What strict mode does\n\nAdd at top of file or function:\n\n```javascript\n'use strict';\n\nx = 10; // ReferenceError — x was never declared\n```\n\n**Without strict mode (sloppy mode)** in old scripts, assigning to undeclared variable creates **global** variable — silent bug.\n\n**With strict mode:**\n- Undeclared assignment → **ReferenceError**\n- Duplicate parameter names → **SyntaxError**\n- `delete` plain variable → error\n- `with` statement forbidden\n- `this` in plain function → `undefined` (not global object)\n\n### Modern default\n\nES **modules** (`import`/`export`) are strict automatically. Vite, Next.js, Webpack bundles are strict. You should write strict-compatible code always.",
    "whyUse": "- Catch typos in variable names immediately\n- Prevent accidental global pollution\n- Match behavior of all modern tooling\n- Required knowledge for interviews",
    "whenToUse": "**Always** in new code. **Legacy** scripts without strict — migrate when touching file. **Never** disable strict to 'fix' errors — fix the code.",
    "steps": [
      {
        "title": "Enable strict in Live Demo",
        "body": "First line: `'use strict';` — already in starter code."
      },
      {
        "title": "Try undeclared assignment",
        "body": "Uncomment `x = 10` — ReferenceError in strict. Good."
      },
      {
        "title": "Declare properly",
        "body": "`let x = 10` — works. Strict forces good habits."
      },
      {
        "title": "Understand modules",
        "body": "When you learn `import`, file is strict without the string."
      },
      {
        "title": "Interview note",
        "body": "Say: 'I write strict-mode-compatible JS — let/const, no undeclared globals.'"
      }
    ],
    "example": "```javascript\n'use strict';\n\nlet name = 'Alice';\n// mistypedName = 'Bob'; // ReferenceError in strict\n\nfunction duplicate(a, a) { // SyntaxError in strict\n  return a;\n}\n```\n\nSecond error: duplicate parameter name `a` — illegal in strict.",
    "realWorld": "Every npm package targets strict mode. `'use strict'` at top of IIFE legacy bundles. TypeScript compiles to strict JS.",
    "commonMistakes": "1. **Disabling strict to silence errors**\n2. **Forgetting let/const** — strict exposes the bug\n3. **Assuming strict fixes all bugs** — logic errors still happen\n4. **Using with statement** — forbidden and obsolete",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand The Modern Mode: use strict by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the The Modern Mode: use strict example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to The Modern Mode: use strict: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain The Modern Mode: use strict to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "'use strict' makes undeclared assignment…",
        "options": [
          "Create global silently",
          "Throw ReferenceError",
          "Run faster",
          "Style CSS"
        ],
        "answer": 1
      },
      {
        "question": "ES modules are strict…",
        "options": [
          "Never",
          "Automatically",
          "Only on Sundays",
          "Only in Node"
        ],
        "answer": 1
      },
      {
        "question": "Strict mode helps catch…",
        "options": [
          "Typos in variable names",
          "Monitor brightness",
          "WiFi speed",
          "HTML tags"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "'use strict';\n// Prevents common mistakes\n// x = 10; // ERROR in strict mode without declaration\nlet x = 10;\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "variables",
    "title": "Variables: let, const, var",
    "track": "javascript",
    "level": "base",
    "order": 11,
    "estimatedMinutes": 32,
    "summary": "Variables are named boxes that store data your program uses. This lesson teaches let, const, and why var is dead — with examples, scope rules, and the mistakes that cause real bugs in production apps.",
    "objectives": [
      "Declare variables with const (default) and let (when value changes)",
      "Explain block scope and why var causes bugs",
      "Predict what happens when you reassign const vs let",
      "Name variables clearly using camelCase conventions"
    ],
    "whatIs": "A **variable** is a named container for a value. Instead of typing `42` everywhere, you write `let age = 42` and use `age` by name.\n\n### The two keywords you actually use\n\n```javascript\nconst siteName = 'DevLearn';  // cannot reassign\nlet score = 0;                // can reassign\nscore = 10;                   // OK\n```\n\n| Keyword | Reassign? | Scope | When to use |\n|---------|-----------|-------|-------------|\n| `const` | No | Block `{ }` | **Default** — 90%+ of declarations |\n| `let` | Yes | Block `{ }` | Counters, loops, values that change |\n| `var` | Yes | Function | **Never in new code** — legacy only |\n\n### Block scope (critical concept)\n\n```javascript\nif (true) {\n  let inside = 'I live in the block';\n  const alsoInside = 42;\n}\n// console.log(inside); // ERROR — doesn't exist here\n```\n\nVariables declared inside `{ }` stay inside. This prevents accidental name collisions — a feature, not a bug.\n\n### const does NOT freeze objects\n\n```javascript\nconst user = { name: 'Alice' };\nuser.name = 'Bob';   // OK — mutating the object\n// user = {};        // ERROR — cannot replace the whole reference\n```\n\n`const` means the **binding** (the variable name) cannot point to a new value. Object properties can still change unless you use `Object.freeze()`.",
    "whyUse": "- **Readability** — `totalPrice` tells a story; `749.99` scattered in code does not\n- **Reuse** — declare once, use in ten places; change in one place\n- **State** — games, forms, and carts need values that update over time\n- **Safety** — `const` catches accidental reassignment bugs at development time",
    "whenToUse": "**Use `const` when:**\n- Importing modules\n- DOM element references: `const btn = document.querySelector('.btn')`\n- Configuration objects\n- Functions that won't be reassigned\n\n**Use `let` when:**\n- Loop counters: `for (let i = 0; ...)`\n- Accumulators: `let total = 0`\n- Values reassigned in if/else logic\n\n**Naming rules:**\n- `camelCase` for variables: `userName`, `isLoggedIn`\n- `UPPER_SNAKE` for true constants: `const MAX_RETRIES = 3`\n- Start with letter, `_`, or `$` — not a digit\n- No reserved words: `let let = 1` is invalid",
    "steps": [
      {
        "title": "Declare with const first",
        "body": "```javascript\nconst productName = 'Keyboard';\nconst price = 49.99;\nconsole.log(productName, price);\n```\n\nTry reassigning: `productName = 'Mouse'` — you get **TypeError: Assignment to constant variable**.\n\nThat error is protecting you from a mistake."
      },
      {
        "title": "Use let when the value must change",
        "body": "```javascript\nlet quantity = 1;\nquantity = quantity + 1;\nquantity += 2;  // same as quantity = quantity + 2\nconsole.log(quantity); // 4\n```\n\nShopping carts, click counters, and game scores almost always use `let`."
      },
      {
        "title": "See block scope in action",
        "body": "```javascript\nlet outer = 'outside';\nif (true) {\n  let inner = 'inside block';\n  console.log(outer); // works\n  console.log(inner); // works\n}\nconsole.log(outer); // works\n// console.log(inner); // ReferenceError\n```\n\nRun it. Uncomment the last line and read the error. **inner** only exists inside the `if` block."
      },
      {
        "title": "Understand why var is dangerous",
        "body": "```javascript\nif (true) {\n  var leaked = 'I escape the block';\n}\nconsole.log(leaked); // works — var ignores block scope!\n```\n\nLegacy code and old tutorials use `var`. Modern JavaScript uses `let`/`const`. If you see `var` in a job codebase, know it's older style."
      },
      {
        "title": "Build a mini cart total",
        "body": "```javascript\nconst itemName = 'Notebook';\nconst unitPrice = 12.5;\nlet quantity = 2;\nlet total = unitPrice * quantity;\nquantity = 3;\ntotal = unitPrice * quantity;\nconsole.log(itemName, 'total:', total); // 37.5\n```\n\n**Practice:** Change quantity to 5 and predict total before running."
      }
    ],
    "example": "### Full example — order summary\n\n```javascript\nconst TAX_RATE = 0.2;\nconst item = 'Monitor';\nconst price = 200;\nlet quantity = 1;\n\nlet subtotal = price * quantity;\nlet tax = subtotal * TAX_RATE;\nlet total = subtotal + tax;\n\nconsole.log(item, 'x', quantity);\nconsole.log('Subtotal:', subtotal);\nconsole.log('Tax:', tax);\nconsole.log('Total:', total);\n\nquantity = 2;\nsubtotal = price * quantity;\ntax = subtotal * TAX_RATE;\ntotal = subtotal + tax;\nconsole.log('Updated total:', total);\n```\n\n**Walkthrough:**\n- `TAX_RATE` in UPPER_SNAKE — won't change during the script\n- `quantity` uses `let` because we update it\n- Each recalculation overwrites `subtotal`, `tax`, `total` — all `let`",
    "realWorld": "- **React:** `const [count, setCount] = useState(0)` — state variable pattern everywhere\n- **API responses:** `const data = await response.json()` — one fetch result, many reads\n- **Config:** `const API_URL = process.env.NEXT_PUBLIC_API_URL` in Next.js apps\n- **Bugs from var:** Old codebases have loop-closure bugs with `var` in `for` loops — reason interviews ask about let vs var",
    "commonMistakes": "1. **Defaulting to let everywhere** — use `const` unless you need reassignment. Linters (ESLint) enforce this.\n\n2. **Thinking const makes objects immutable** — `obj.x = 1` still works. Use immutability patterns later (spread, Immer).\n\n3. **Using variables before declaration** — `let`/`const` have temporal dead zone; accessing before line throws ReferenceError.\n\n4. **Vague names** — `let x = 10` vs `let retryCount = 10`. Code is read more than written.\n\n5. **Reusing one let for unrelated things** — `let temp` used for user, then price, then date. Use specific names.",
    "tryIt": "### Practice exercise\n\nBuild a **loyalty points** calculator:\n\n1. `const` for `pointsPerDollar = 1`\n2. `let` for `purchaseAmount` starting at 50\n3. `let` for `points` = purchaseAmount * pointsPerDollar\n4. Log points\n5. Set purchaseAmount to 120, recalculate points, log again\n\n**Bonus:** Add `const memberName = 'You'` and log `${memberName} earned ${points} points`",
    "quiz": [
      {
        "question": "Modern default for variables that won't be reassigned?",
        "options": [
          "var",
          "let",
          "const",
          "global"
        ],
        "answer": 2
      },
      {
        "question": "let x = 1; { let x = 2; } — how many different x variables?",
        "options": [
          "One — var behavior",
          "Two — block scope creates inner x",
          "Zero",
          "Syntax error"
        ],
        "answer": 1
      },
      {
        "question": "const arr = [1]; arr.push(2); — result?",
        "options": [
          "TypeError",
          "[1, 2] — mutation allowed",
          "undefined",
          "[2]"
        ],
        "answer": 1
      },
      {
        "question": "Best name for a boolean 'is user logged in'?",
        "options": [
          "logged",
          "isLoggedIn",
          "x",
          "BOOLEAN"
        ],
        "answer": 1
      },
      {
        "question": "var inside an if block is accessible outside because…",
        "options": [
          "var is function-scoped, not block-scoped",
          "JavaScript has no scope",
          "const forces it",
          "Browsers ignore blocks"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let age = 25;\nconst name = 'Alice';\n// var is old — avoid it\nage = 26;\nconsole.log(name, age);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "variable-naming-rules",
    "title": "Rules for Naming Variables",
    "track": "javascript",
    "level": "base",
    "order": 12,
    "estimatedMinutes": 24,
    "summary": "Good names make code readable; bad names make debugging painful. This lesson covers camelCase, constants, valid characters, and reserved words.",
    "objectives": [
      "Name variables with camelCase",
      "Use UPPER_SNAKE for true constants",
      "Avoid reserved words and invalid starts (numbers)",
      "Choose names that describe purpose not type"
    ],
    "whatIs": "### Valid names\n\n```javascript\nconst userName = 'Alice';    // camelCase — standard\nconst MAX_RETRIES = 3;       // UPPER_SNAKE — module-level constants\nconst _internal = 1;         // leading _ — \"private by convention\"\nconst $el = document.body;   // $ — common in DOM libraries\n\n// Invalid:\n// const 2fast = true;       // starts with digit\n// const user-name = 'x';    // hyphen not allowed\n// const let = 5;            // reserved word\n```\n\n### Naming principles\n\n| Bad | Good | Why |\n|-----|------|-----|\n| `x` | `retryCount` | Describes role |\n| `data` | `userProfile` | Specific |\n| `arr` | `activeUsers` | Domain language |\n| `strName` | `name` | Hungarian notation outdated |\n\n**Boolean** names often start with `is`, `has`, `can`: `isLoggedIn`, `hasPermission`.",
    "whyUse": "- Code read 10× more than written\n- Reviews focus on logic when names are clear\n- Search/replace safer with unique meaningful names",
    "whenToUse": "**camelCase** variables and functions. **PascalCase** classes/React components. **UPPER_SNAKE** true constants. **kebab-case** only in CSS/HTML filenames.",
    "steps": [
      {
        "title": "Rename bad variables",
        "body": "Change `let x = 10` to `let itemCount = 10` in a sample script."
      },
      {
        "title": "Boolean naming",
        "body": "`const isActive = true` — reads like English in if statements."
      },
      {
        "title": "Trigger invalid name errors",
        "body": "Try `let class = 1` — reserved. Try `let 1a = 1` — syntax error."
      },
      {
        "title": "Constants",
        "body": "`const API_BASE_URL = 'https://api.example.com'` — never reassigns."
      },
      {
        "title": "Review your practice code",
        "body": "Every variable name should answer 'what does this hold?'"
      }
    ],
    "example": "```javascript\nconst MAX_CART_ITEMS = 50;\nlet cartItemCount = 0;\nconst isCartFull = cartItemCount >= MAX_CART_ITEMS;\n\nif (isCartFull) {\n  console.warn('Cannot add more items');\n}\n```\n\nNames tell the story without reading logic.",
    "realWorld": "Airbnb and Google style guides enforce naming. ESLint has naming-convention rules. React: `UserCard` component, `isLoading` state.",
    "commonMistakes": "1. **Single letter except loop i,j,k**\n2. **Abbreviations nobody knows** — usrCnt style names\n3. **Reserved words** — class, let, return as names\n4. **Misleading names** — users holding a single object",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for Rules for Naming Variables.\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
    "quiz": [
      {
        "question": "Standard variable casing in JS?",
        "options": [
          "snake_case",
          "camelCase",
          "ALLCAPS",
          "kebab-case"
        ],
        "answer": 1
      },
      {
        "question": "const 2bad = 1 is…",
        "options": [
          "Valid",
          "Invalid — starts with number",
          "Required",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Boolean often named like…",
        "options": [
          "isLoggedIn",
          "loggedInString",
          "LOGGED",
          "x"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const MAX_RETRIES = 3;   // constant\nlet userName = 'Alice';    // camelCase\nlet _private = 1;          // underscore OK\n// let 2bad = 1;           // ERROR: can't start with number\nconsole.log(userName, MAX_RETRIES);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "hoisting",
    "title": "Hoisting",
    "track": "javascript",
    "level": "base",
    "order": 13,
    "estimatedMinutes": 32,
    "summary": "Hoisting means declarations are processed before execution — but let/const behave differently from var. This lesson clears up the #1 interview confusion with predictable examples.",
    "objectives": [
      "Explain hoisting for var, let, const, and function declarations",
      "Define temporal dead zone for let/const",
      "Predict output of hoisting quiz snippets",
      "Explain why let/const replaced var for daily use"
    ],
    "whatIs": "### JavaScript reads code in two phases\n\n1. **Creation phase** — registers declarations\n2. **Execution phase** — runs line by line\n\n**Hoisting** — behavior where `var` and `function` declarations are moved to top of their scope during creation (conceptually).\n\n### var — hoisted, initialized undefined\n\n```javascript\nconsole.log(x); // undefined (not error!)\nvar x = 5;\n```\n\n### let / const — hoisted but in TDZ\n\n```javascript\n// console.log(y); // ReferenceError — Temporal Dead Zone\nlet y = 10;\n```\n\n**TDZ:** from scope start until declaration line — access throws.\n\n### function declaration — hoisted fully\n\n```javascript\nhello(); // works!\nfunction hello() { console.log('hi'); }\n```\n\n### function expression — not hoisted like declaration\n\n```javascript\n// greet(); // TypeError or ReferenceError\nconst greet = function() { console.log('hi'); };\n```",
    "whyUse": "- Explain bizarre var behavior in legacy code\n- Ace interview hoisting questions\n- Understand why TDZ makes let/const safer",
    "whenToUse": "**Debugging** 'why is this undefined not error?' **Interviews.** **Never** rely on hoisting — declare before use in your own code.",
    "steps": [
      {
        "title": "var undefined before assign",
        "body": "Run `console.log(x); var x = 5` — predict undefined, not 5."
      },
      {
        "title": "let TDZ",
        "body": "Uncomment access before `let y` — ReferenceError. Compare to var."
      },
      {
        "title": "Function declaration",
        "body": "Call `hello()` before function declaration — works."
      },
      {
        "title": "Function expression",
        "body": "Try calling before `const fn = function...` — fails."
      },
      {
        "title": "Rule for your code",
        "body": "Declare all let/const at top of scope. Don't depend on hoisting."
      }
    ],
    "example": "```javascript\nconsole.log(typeof fnDecl); // 'function'\nconsole.log(typeof fnExpr); // 'undefined' (var-like) or TDZ error with let\n\nfunction fnDecl() { return 1; }\nvar fnExpr = function() { return 2; };\n```\n\nDraw on paper: creation phase registers names, execution runs assignments.",
    "realWorld": "Legacy codebases have var hoisting bugs. Bundlers don't change hoisting semantics. Interviews love TDZ questions.",
    "commonMistakes": "1. **Thinking let isn't hoisted** — it is, but TDZ blocks access\n2. **Using var to 'fix' TDZ** — wrong direction\n3. **Hoisting function expressions** — they behave like variables\n4. **var in loops + setTimeout** — classic closure/hoisting interview trap",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Hoisting by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Hoisting example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Hoisting: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Hoisting to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "console.log(x); var x = 5; prints…",
        "options": [
          "5",
          "undefined",
          "ReferenceError",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "TDZ applies to…",
        "options": [
          "var",
          "let and const",
          "function declarations",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Function declaration before call…",
        "options": [
          "Works — fully hoisted",
          "Always fails",
          "Only in strict",
          "Only in Node"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(x); // undefined (var hoisted)\nvar x = 5;\n// console.log(y); // ReferenceError — let not hoisted like var\nlet y = 10;\nhello(); // works — function hoisted\nfunction hello() { console.log('hoisted!'); }\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "variable-scopes",
    "title": "Variable Scopes",
    "track": "javascript",
    "level": "base",
    "order": 14,
    "estimatedMinutes": 30,
    "summary": "Scope determines where a variable name is visible. This lesson teaches block scope, function scope, global scope, and why var leaks cause real bugs.",
    "objectives": [
      "Distinguish block, function, and global scope",
      "Demonstrate var leaking out of blocks",
      "Use let/const for loop variables safely",
      "Avoid accidental global variables"
    ],
    "whatIs": "### Scope levels\n\n```javascript\nconst global = 'I am global'; // script/module scope\n\nfunction outer() {\n  const fnScoped = 'function scope';\n  if (true) {\n    const blockScoped = 'block scope';\n    var leaks = 'var ignores block';\n  }\n  // console.log(blockScoped); // ReferenceError\n  console.log(leaks); // works — var leaked to function scope\n}\n```\n\n| Keyword | Scope boundary |\n|---------|----------------|\n| `let`/`const` | Nearest `{ }` block |\n| `var` | Nearest function (or global) |\n| Parameter names | Inside function only |\n\n### Global pollution\n\nAssigning without declaration in sloppy mode: `oops = 1` → global. Strict mode prevents this.\n\n### Nested scopes — inner sees outer\n\nInner function can read outer variables (closure foundation). Outer cannot see inner-only variables.",
    "whyUse": "- Prevent name collisions in large files\n- Loop variables don't leak into outer scope with let\n- Understand closure and module patterns later",
    "whenToUse": "**let/const** everywhere in new code. **Minimize globals** — one source of truth. **IIFE/modules** to hide implementation details.",
    "steps": [
      {
        "title": "Block scope demo",
        "body": "Declare `let inner` inside if block — access outside fails."
      },
      {
        "title": "var leak demo",
        "body": "Same with `var` — accessible outside block inside function."
      },
      {
        "title": "Loop scope",
        "body": "`for (let i = 0; i < 3; i++)` — each iteration has own `i` binding."
      },
      {
        "title": "Nested function access",
        "body": "Inner function logs outer variable — works."
      },
      {
        "title": "Draw scope diagram",
        "body": "Boxes inside boxes on paper — global > function > block."
      }
    ],
    "example": "```javascript\nfunction createCounters() {\n  const counters = [];\n  for (let i = 0; i < 3; i++) {\n    counters.push(() => i);\n  }\n  return counters;\n}\nconst c = createCounters();\nconsole.log(c[0](), c[1](), c[2]()); // 0, 1, 2 — let per iteration\n```\n\nWith `var i`, all functions would return 3.",
    "realWorld": "ES modules have module scope — not global. React component variables are function-scoped per render. Linters flag globals.",
    "commonMistakes": "1. **var in for loops with callbacks**\n2. **Global variables for shared state** — use modules/state management\n3. **Shadowing outer names** — inner let name hides outer name — confusing\n4. **Assuming if-block creates function scope** — only block for let/const",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for Variable Scopes.\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
    "quiz": [
      {
        "question": "let inside { } block is accessible…",
        "options": [
          "Only inside block",
          "Everywhere globally",
          "Only in CSS",
          "Never"
        ],
        "answer": 0
      },
      {
        "question": "var inside if block leaks to…",
        "options": [
          "Outer function scope",
          "Nowhere",
          "Only block",
          "HTML"
        ],
        "answer": 0
      },
      {
        "question": "for (let i=0...) creates…",
        "options": [
          "One shared i for all iterations",
          "New i binding each iteration",
          "No i variable",
          "Global i only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let global = 'global';\nif (true) {\n  let block = 'block scope';\n  var fnScoped = 'function scope leaks';\n}\n// console.log(block); // ERROR\nconsole.log(fnScoped); // works — var leaks\nconsole.log(global);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "data-types",
    "title": "Data Types",
    "track": "javascript",
    "level": "base",
    "order": 15,
    "estimatedMinutes": 34,
    "summary": "JavaScript values have types: string, number, boolean, null, undefined, object, symbol, bigint. This lesson teaches typeof, primitives vs objects, and the mental model for dynamic typing.",
    "objectives": [
      "List the 8 JavaScript types",
      "Use typeof on different values",
      "Explain null's typeof quirk",
      "Distinguish primitive values from objects"
    ],
    "whatIs": "### Primitive types (7 + bigint)\n\n| Type | Example | typeof |\n|------|---------|--------|\n| string | `'hello'` | 'string' |\n| number | `42`, `3.14` | 'number' |\n| boolean | `true`, `false` | 'boolean' |\n| undefined | `undefined` | 'undefined' |\n| null | `null` | **'object'** (historic bug) |\n| symbol | `Symbol('id')` | 'symbol' |\n| bigint | `9007199254740991n` | 'bigint' |\n\n**Objects** — arrays, functions, dates, plain `{}` — typeof returns `'object'` (functions → `'function'`).\n\n### Dynamic typing\n\n```javascript\nlet value = 42;       // number\nvalue = 'forty-two';  // now string — same variable!\n```\n\nType is on the **value**, not locked on variable name.\n\n### Primitives vs references\n\nPrimitives copy by value. Objects copy **reference** (same house, two keys).",
    "whyUse": "- typeof checks before operations\n- Prevents 'why is 5 + \"5\" = \"55\"?'\n- Foundation for TypeScript later",
    "whenToUse": "**typeof** debugging unknown API data. **null** intentional absence. **undefined** not assigned yet.",
    "steps": [
      {
        "title": "typeof tour",
        "body": "Run typeof on string, number, boolean, undefined, null, {}, [], function."
      },
      {
        "title": "Note null quirk",
        "body": "`typeof null === 'object'` — memorize for interviews; use `x === null` to check."
      },
      {
        "title": "Dynamic reassignment",
        "body": "Same let variable holds number then string — legal in JS."
      },
      {
        "title": "Array is object",
        "body": "`typeof []` → 'object'. Use `Array.isArray([])` for arrays."
      },
      {
        "title": "Practice typeof",
        "body": "Function `describe(value)` returning typeof result — test 5 inputs."
      }
    ],
    "example": "```javascript\nlet str = 'text';\nlet num = 42;\nlet bool = true;\nlet nothing = null;\nlet notDefined = undefined;\n\nconsole.log(typeof str);        // string\nconsole.log(typeof num);        // number\nconsole.log(typeof bool);       // boolean\nconsole.log(typeof nothing);    // object (quirk!)\nconsole.log(typeof notDefined); // undefined\nconsole.log(typeof [1,2]);      // object\nconsole.log(typeof function(){}); // function\n```",
    "realWorld": "API JSON has string numbers — typeof before math. React props types mirror these. TypeScript adds static types on top.",
    "commonMistakes": "1. **typeof null** surprise\n2. **typeof array** not 'array'\n3. **Confusing undefined and null** — undefined = missing, null = intentional empty\n4. **NaN is number** — typeof NaN === 'number'",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Data Types.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "typeof null returns…",
        "options": [
          "null",
          "object",
          "undefined",
          "number"
        ],
        "answer": 1
      },
      {
        "question": "JavaScript variables are…",
        "options": [
          "Statically typed",
          "Dynamically typed",
          "Untyped binary",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "typeof [] is…",
        "options": [
          "array",
          "object",
          "string",
          "list"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let str = 'text';\nlet num = 42;\nlet bool = true;\nlet nothing = null;\nlet notDefined = undefined;\nconsole.log(typeof str, typeof num);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "alert-prompt-confirm",
    "title": "Interaction: alert, prompt, confirm",
    "track": "javascript",
    "level": "base",
    "order": 16,
    "estimatedMinutes": 30,
    "summary": "alert, prompt, and confirm are browser-only dialog functions that block the main thread. This lesson teaches when they help in prototypes and why production apps replace them with custom UI.",
    "objectives": [
      "Call alert, prompt, and confirm and observe blocking behavior",
      "Read return values from prompt and confirm",
      "Explain why modals block JavaScript execution",
      "Choose custom UI over native dialogs in production"
    ],
    "whatIs": "### Browser dialog trio\n\n| Function | Purpose | Return value |\n|----------|---------|--------------|\n| `alert(msg)` | Show message, OK only | `undefined` |\n| `prompt(msg, default?)` | Ask for text input | string or `null` (Cancel) |\n| `confirm(msg)` | Yes / No question | `true` or `false` |\n\n```javascript\nalert('Saved!'); // blocks until user clicks OK\n\nconst name = prompt('Your name?', 'Guest');\nif (name === null) {\n  console.log('User cancelled');\n} else {\n  console.log('Hello', name);\n}\n\nconst ok = confirm('Delete this file?');\nif (ok) console.log('Deleted');\n```\n\n### Mental model: synchronous modal\n\nWhile the dialog is open, **no other JavaScript runs** on the page — no animations, no fetch callbacks, no timers firing. The browser pauses your script at that line.\n\n```javascript\nconsole.log('before');\nalert('pause');\nconsole.log('after'); // runs only after OK\n```\n\nThese APIs exist only in browsers — **not in Node.js**.",
    "whyUse": "- Quick debugging during learning\n- Tiny prototypes without building modal components\n- Confirm destructive actions in internal tools",
    "whenToUse": "**Learning and demos** — fine. **Production UX** — replace with accessible custom modals (focus trap, keyboard, styling). **Never** for login/password in real apps.",
    "steps": [
      {
        "title": "Run alert",
        "body": "alert('Hi') — notice page freezes until dismissed."
      },
      {
        "title": "Test prompt cancel",
        "body": "const x = prompt('test'); log x when you click Cancel — null."
      },
      {
        "title": "Test confirm branches",
        "body": "if (confirm('Continue?')) { ... } else { ... }"
      },
      {
        "title": "Observe blocking",
        "body": "setInterval before alert — timer pauses until dialog closes."
      },
      {
        "title": "Plan replacement",
        "body": "List what a custom modal needs: overlay, focus, Escape key."
      }
    ],
    "example": "```javascript\nfunction greetUser() {\n  const name = prompt('Enter your name:');\n  if (name === null || name.trim() === '') {\n    alert('No name provided.');\n    return;\n  }\n  alert(`Welcome, ${name}!`);\n}\n\n// greetUser(); // uncomment in browser console\n```",
    "realWorld": "Legacy admin panels still use confirm() for delete. Modern React/Vue apps use design-system modals. alert() appears in tutorial sites and quick debugging.",
    "commonMistakes": "1. **Using alert in loops** — user must click OK per iteration\n2. **Treating prompt empty string as cancel** — '' is valid; null is cancel\n3. **Relying on dialogs in Node** — they don't exist server-side\n4. **No accessibility** — screen readers struggle with native dialogs",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Interaction: alert, prompt, confirm by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Interaction: alert, prompt, confirm example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Interaction: alert, prompt, confirm: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Interaction: alert, prompt, confirm to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "prompt() returns null when…",
        "options": [
          "User clicks OK",
          "User clicks Cancel",
          "String is empty",
          "Page loads"
        ],
        "answer": 1
      },
      {
        "question": "confirm('Go?') returns…",
        "options": [
          "string",
          "boolean",
          "undefined",
          "Promise"
        ],
        "answer": 1
      },
      {
        "question": "While alert is open, JS on the page…",
        "options": [
          "Runs normally",
          "Is blocked",
          "Runs faster",
          "Only async runs"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// alert('Hello!');\n// const name = prompt('Your name?');\n// const ok = confirm('Continue?');\nconsole.log('Uncomment in browser to try alert/prompt/confirm');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "type-conversions",
    "title": "Type Conversions",
    "track": "javascript",
    "level": "base",
    "order": 17,
    "estimatedMinutes": 30,
    "summary": "Explicit conversion turns values from one type to another using Number(), String(), Boolean(). This lesson teaches when and how to convert safely for forms and APIs.",
    "objectives": [
      "Convert string to number with Number() and parseInt()",
      "Convert number to string with String() and template literals",
      "Convert to boolean with Boolean() or !!",
      "Handle failed conversions (NaN)"
    ],
    "whatIs": "### Explicit conversion — you choose\n\n```javascript\nNumber('42');      // 42\nNumber('42px');    // NaN\nparseInt('42px');  // 42 — parses until invalid char\nString(42);        // '42'\nBoolean(0);        // false\nBoolean('hi');     // true\n```\n\n### Common patterns\n\n```javascript\nconst input = '19.99';\nconst price = Number(input);\nif (Number.isNaN(price)) {\n  console.error('Invalid price');\n}\n```\n\n**Template literals** also convert: ``42`` → `'42'`.\n\n### Boolean conversion rules\n\nFalsy: `0`, `''`, `null`, `undefined`, `NaN`, `false`\nEverything else → truthy",
    "whyUse": "- Form inputs are strings — math needs numbers\n- Display numbers in UI needs strings\n- Validation pipelines convert + check",
    "whenToUse": "**Number()** clean numeric strings. **parseInt** integers from mixed strings (specify radix 10). **Boolean()** explicit predicate.",
    "steps": [
      {
        "title": "String to number",
        "body": "Number('42'), Number(''), Number('abc') — note NaN."
      },
      {
        "title": "parseInt vs Number",
        "body": "parseInt('42px', 10) vs Number('42px')."
      },
      {
        "title": "Number to string",
        "body": "String(100) and template `${100}`."
      },
      {
        "title": "To boolean",
        "body": "Boolean(0), Boolean('0') — 0 false, '0' true!"
      },
      {
        "title": "Validate input",
        "body": "Wrap Number in Number.isNaN check before calculate."
      }
    ],
    "example": "```javascript\nfunction parseAge(input) {\n  const age = Number(input);\n  if (Number.isNaN(age)) return null;\n  return age;\n}\n\nconsole.log(parseAge('25'));   // 25\nconsole.log(parseAge(''));     // 0 — watch out!\nconsole.log(parseAge('kid'));  // null\n```\n\nEmpty string → 0 with Number('') — validate empty separately.",
    "realWorld": "Checkout forms: quantity string → number. Query params are strings. JSON numbers stay numbers; form fields don't.",
    "commonMistakes": "1. **Number('') is 0** not NaN\n2. **parseInt without radix** — use 10\n3. **+'42' unary plus** — works but Number() clearer\n4. **Truthy '0'** — string zero is true in if()",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Type Conversions.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "Number('42px') is…",
        "options": [
          "42",
          "NaN",
          "42px",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "parseInt('42px', 10) is…",
        "options": [
          "42",
          "NaN",
          "0",
          "42px"
        ],
        "answer": 0
      },
      {
        "question": "Boolean('') is…",
        "options": [
          "true",
          "false",
          "null",
          "NaN"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(Number('42'));    // 42\nconsole.log(String(42));    // '42'\nconsole.log(Boolean(0));    // false\nconsole.log(Boolean('hi')); // true\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "coercion-vs-conversion",
    "title": "Type Coercion vs Conversion",
    "track": "javascript",
    "level": "base",
    "order": 18,
    "estimatedMinutes": 30,
    "summary": "Coercion is when JavaScript silently converts types; conversion is when you do it explicitly. This lesson explains why '5' + 1 is '51' and how to avoid bugs.",
    "objectives": [
      "Define implicit coercion vs explicit conversion",
      "Predict results of mixed string/number operations",
      "Use === to avoid coercion surprises",
      "Know common coercion traps in if and +"
    ],
    "whatIs": "### Implicit coercion — JS converts for you\n\n```javascript\nconsole.log('5' + 1);   // '51' — number 1 → string, concat\nconsole.log('5' - 1);   // 4 — string '5' → number, subtract\nconsole.log('5' * '2'); // 10 — both → numbers\n```\n\n**Rule thumb:** `+` with string often means string concat. Other math operators convert to number.\n\n### Explicit conversion — you control\n\n```javascript\nNumber('5') + 1;  // 6\nString(5) + 1;    // '51'\n```\n\n### == vs ===\n\n```javascript\n0 == false;   // true — coercion\n0 === false;  // false — strict, no coercion\n```\n\n**Always prefer ===** unless you have a specific reason for ==.",
    "whyUse": "- Debug 'impossible' math results\n- Write predictable comparisons\n- Read legacy code safely",
    "whenToUse": "**===** for equality. **Explicit Number()** before math on user input. **Avoid** == in new code.",
    "steps": [
      {
        "title": "+ with string",
        "body": "'5' + 1 and 1 + '5' — predict '51'."
      },
      {
        "title": "- with string",
        "body": "'5' - 1 → 4 — coercion to number."
      },
      {
        "title": "== vs ===",
        "body": "Run 0 == false and 0 === false side by side."
      },
      {
        "title": "if ('0')",
        "body": "Non-empty string is truthy — '0' enters if block!"
      },
      {
        "title": "Fix with explicit Number",
        "body": "Number(input) + 1 for form math."
      }
    ],
    "example": "```javascript\nconst input = '10';\nconsole.log(input + 5);        // '105' — concat trap\nconsole.log(Number(input) + 5); // 15 — correct math\n```",
    "realWorld": "Form bugs: price strings concatenating. API query params always strings. TypeScript catches many at compile time.",
    "commonMistakes": "1. **+ for addition on strings**\n2. **== true** checks — use === or Boolean()\n3. **Array + array** — coerces to string\n4. **null + 1** — null → 0 in math",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Type Coercion vs Conversion.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "'5' + 1 equals…",
        "options": [
          "6",
          "'51'",
          "51",
          "NaN"
        ],
        "answer": 1
      },
      {
        "question": "'5' - 1 equals…",
        "options": [
          "4",
          "'4'",
          "51",
          "NaN"
        ],
        "answer": 0
      },
      {
        "question": "Avoid coercion surprises with…",
        "options": [
          "=== strict equality",
          "== only",
          "CSS",
          "var"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Implicit coercion\nconsole.log('5' + 1);      // '51' string\nconsole.log('5' - 1);      // 4 number\n// Explicit conversion\nconsole.log(Number('42')); // 42\nconsole.log(String(42));   // '42'\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "operators-maths",
    "title": "Basic Operators & Maths",
    "track": "javascript",
    "level": "base",
    "order": 19,
    "estimatedMinutes": 28,
    "summary": "Arithmetic operators perform math; % gives remainder; ** raises powers. This lesson covers operator precedence and the string concatenation trap with +.",
    "objectives": [
      "Use + - * / % ** correctly",
      "Explain modulo use cases (even/odd, wrap)",
      "Remember + also concatenates strings",
      "Apply operator precedence with parentheses"
    ],
    "whatIs": "### Arithmetic operators\n\n```javascript\nlet a = 10, b = 3;\nconsole.log(a + b);  // 13\nconsole.log(a - b);  // 7\nconsole.log(a * b);  // 30\nconsole.log(a / b);  // 3.333...\nconsole.log(a % b);  // 1 remainder\nconsole.log(2 ** 10); // 1024 — exponentiation\n```\n\n### Modulo (%) uses\n\n- Even/odd: `n % 2 === 0`\n- Wrap index in circle: `(index + 1) % length`\n- Clock arithmetic\n\n### Precedence\n\n`*` and `/` before `+` and `-`. Use **parentheses** when unsure.\n\n```javascript\n2 + 3 * 4;    // 14 not 20\n(2 + 3) * 4;  // 20\n```\n\n### + dual personality\n\nIf either operand is string, + often concatenates.",
    "whyUse": "Games scores, pricing, layouts, timers — all need math. % powers pagination and carousel logic.",
    "whenToUse": "**/** for division (watch floating point). **%** for cycles. ****** for powers — Math.pow alternative.",
    "steps": [
      {
        "title": "Basic ops",
        "body": "Compute 10 and 3 for all five operators."
      },
      {
        "title": "Modulo even/odd",
        "body": "`n % 2 === 0` for even check."
      },
      {
        "title": "Exponent",
        "body": "2 ** 10 vs 10 ** 2 — different!"
      },
      {
        "title": "Precedence",
        "body": "Add parentheses to make intent obvious in complex formulas."
      },
      {
        "title": "Cart calc",
        "body": "price * quantity * (1 - discount) — real formula."
      }
    ],
    "example": "```javascript\nconst price = 9.99;\nconst qty = 3;\nconst taxRate = 0.08;\nconst subtotal = price * qty;\nconst tax = subtotal * taxRate;\nconst total = subtotal + tax;\nconsole.log(total.toFixed(2));\n```",
    "realWorld": "E-commerce totals, game damage formulas, CSS-in-JS calc, animation easing all use these operators.",
    "commonMistakes": "1. **0.1 + 0.2 !== 0.3** — floating point; use toFixed or cents-as-integers\n2. **+ with strings**\n3. **Forgetting parentheses**\n4. **% with negatives** — sign follows divisor in JS",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Basic Operators & Maths by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Basic Operators & Maths example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Basic Operators & Maths: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Basic Operators & Maths to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "10 % 3 equals…",
        "options": [
          "3",
          "1",
          "0",
          "3.33"
        ],
        "answer": 1
      },
      {
        "question": "2 ** 5 equals…",
        "options": [
          "10",
          "32",
          "25",
          "64"
        ],
        "answer": 1
      },
      {
        "question": "2 + 3 * 4 equals…",
        "options": [
          "20",
          "14",
          "24",
          "12"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let a = 10, b = 3;\nconsole.log(a + b, a - b, a * b, a / b, a % b);\nconsole.log(2 ** 10); // 1024\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "assignment-operators",
    "title": "Assignment Operators",
    "track": "javascript",
    "level": "base",
    "order": 20,
    "estimatedMinutes": 32,
    "summary": "Assignment operators store values in variables and can combine assignment with math or logic. This lesson covers =, +=, -=, and the difference between assignment and comparison.",
    "objectives": [
      "Use = and compound assignments +=, -=, *=, /=",
      "Distinguish = (assign) from === (compare)",
      "Understand assignment return value and chaining pitfalls",
      "Apply logical assignment &&=, ||=, ??= when appropriate"
    ],
    "whatIs": "### Basic and compound assignment\n\n| Operator | Example | Same as |\n|----------|---------|---------|\n| `=` | `x = 5` | assign 5 to x |\n| `+=` | `x += 2` | `x = x + 2` |\n| `-=` | `x -= 2` | `x = x - 2` |\n| `*=` | `x *= 2` | `x = x * 2` |\n| `/=` | `x /= 2` | `x = x / 2` |\n\n```javascript\nlet score = 10;\nscore += 5;   // 15\nscore *= 2;   // 30\nscore -= 10;  // 20\n```\n\n### Assignment returns a value\n\n```javascript\nlet a, b;\na = b = 5; // b = 5 returns 5, assigned to a — both are 5\n```\n\n### Logical assignment (ES2021)\n\n```javascript\nlet opts = {};\nopts.timeout ??= 3000;  // assign only if null/undefined\nopts.debug &&= true;      // assign only if opts.debug is truthy\nopts.theme ||= 'dark';    // assign only if opts.theme is falsy\n```\n\n**Critical:** `=` assigns. `===` compares. `if (x = 5)` is assignment inside if — almost always a bug.",
    "whyUse": "Shorter loops and accumulators: total += price. Config defaults with ??=. Feature flags with &&=.",
    "whenToUse": "**+= in loops** for sums. **??=** for default config. **Avoid** chained assignment in complex code — hurts readability.",
    "steps": [
      {
        "title": "Compound math",
        "body": "let n=1; n+=4; n*=3 — predict 15."
      },
      {
        "title": "Assignment vs compare",
        "body": "let x=0; if (x===5) vs if (x=5) — see the bug."
      },
      {
        "title": "Chained assignment",
        "body": "let a,b; a=b=10 — both 10."
      },
      {
        "title": "??= default",
        "body": "const cfg={}; cfg.retries??=3 — only sets if missing."
      },
      {
        "title": "Loop accumulator",
        "body": "let sum=0; for (const v of [1,2,3]) sum+=v;"
      }
    ],
    "example": "```javascript\nlet total = 0;\nconst prices = [9.99, 4.50, 12.00];\n\nfor (const price of prices) {\n  total += price;\n}\n\ntotal = Math.round(total * 100) / 100;\nconsole.log('Total:', total); // 26.49\n```",
    "realWorld": "Cart totals, game score += points, request counters, config merging in build tools.",
    "commonMistakes": "1. **= instead of === in if**\n2. **+= on strings** — concatenation: count += '1' becomes string\n3. **Overusing chained assignment** — unclear order\n4. **??= vs ||= confusion** — ?? only null/undefined; || any falsy",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Assignment Operators by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Assignment Operators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Assignment Operators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Assignment Operators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "x += 2 is equivalent to…",
        "options": [
          "x = 2",
          "x = x + 2",
          "x == x + 2",
          "x + 2"
        ],
        "answer": 1
      },
      {
        "question": "??= assigns when left side is…",
        "options": [
          "falsy",
          "null or undefined",
          "zero only",
          "always"
        ],
        "answer": 1
      },
      {
        "question": "In if (x = 5), = means…",
        "options": [
          "compare",
          "assign",
          "strict equal",
          "not equal"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let x = 10;\nx += 5;  // 15\nx -= 3;  // 12\nx *= 2;  // 24\nx /= 4;  // 6\nx %= 5;  // 1\nconsole.log(x);\n// Also: &&= ||= ??= (logical assignment)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "unary-operators",
    "title": "Unary Operators",
    "track": "javascript",
    "level": "base",
    "order": 21,
    "estimatedMinutes": 30,
    "summary": "Unary operators work on a single operand: +, -, !, typeof, void, and delete. This lesson builds intuition for coercion, negation, and type inspection.",
    "objectives": [
      "Apply unary +, -, !, typeof, void, and delete",
      "Explain how unary + triggers number coercion",
      "Use typeof for primitive type checks",
      "Recognize delete vs setting undefined"
    ],
    "whatIs": "### Common unary operators\n\n| Operator | Name | Example result |\n|----------|------|----------------|\n| `+` | Unary plus (coerce number) | `+'42'` → `42` |\n| `-` | Unary minus | `-5` → `-5` |\n| `!` | Logical NOT | `!true` → `false` |\n| `typeof` | Type string | `typeof 42` → `'number'` |\n| `void` | Evaluate, return undefined | `void 0` → `undefined` |\n| `delete` | Remove object property | `delete obj.key` |\n\n```javascript\n+'42';        // 42 — string to number\n+'';          // 0\n+true;        // 1\n\n!0;           // true — falsy → true when negated\n!!'hello';    // true — double NOT → boolean\n\ntypeof null;  // 'object' — famous historical bug\ntypeof [];    // 'object'\nArray.isArray([]); // true — use for arrays\n```\n\n### delete mental model\n\n```javascript\nconst user = { name: 'Ada', temp: true };\ndelete user.temp;\n// user.temp is gone from the object — not just undefined\n```\n\ndelete does **not** free variables — only removes properties from objects.",
    "whyUse": "+ for quick coercion. typeof for debugging. !! for boolean conversion. delete for removing optional keys.",
    "whenToUse": "**Number() or +** for string-to-number. **typeof** for primitives. **delete** sparingly — prefer omitting keys or nullish patterns.",
    "steps": [
      {
        "title": "Unary + coercion",
        "body": "+'10', +'', +true — predict each."
      },
      {
        "title": "Negation and !",
        "body": "!'' true, !!'hi' true, !0 true."
      },
      {
        "title": "typeof traps",
        "body": "typeof null, typeof function, typeof Symbol()."
      },
      {
        "title": "delete property",
        "body": "const o={a:1,b:2}; delete o.b; 'b' in o → false."
      },
      {
        "title": "void expression",
        "body": "void console.log('x') — logs but expression is undefined."
      }
    ],
    "example": "```javascript\nfunction toNumber(value) {\n  const n = +value;\n  return Number.isNaN(n) ? null : n;\n}\n\nconsole.log(toNumber('42'));  // 42\nconsole.log(toNumber(''));    // 0\nconsole.log(toNumber('abc')); // null\n```",
    "realWorld": "+prefix in form parsers. typeof in logging. delete in dynamic config cleanup. !! in React prop booleans.",
    "commonMistakes": "1. **typeof null === 'object'**\n2. **delete on const variable** — SyntaxError; delete is for properties\n3. **Confusing -x with x-1**\n4. **Using delete on array indices** — leaves holes, prefer splice/filter",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Unary Operators by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Unary Operators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Unary Operators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Unary Operators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "+'5' evaluates to…",
        "options": [
          "'5'",
          "5",
          "NaN",
          "true"
        ],
        "answer": 1
      },
      {
        "question": "typeof null is…",
        "options": [
          "'null'",
          "'object'",
          "'undefined'",
          "'number'"
        ],
        "answer": 1
      },
      {
        "question": "!!0 is…",
        "options": [
          "true",
          "false",
          "0",
          "null"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let n = 5;\nconsole.log(+n);    // 5 (unary plus)\nconsole.log(-n);    // -5\nconsole.log(++n);   // 6 (pre-increment)\nconsole.log(n++);   // 6 (post-increment, then n=7)\nconsole.log(typeof n); // 'number'\nconsole.log(!true);  // false\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "bitwise-operators",
    "title": "Bitwise Operators",
    "track": "javascript",
    "level": "intermediate",
    "order": 22,
    "estimatedMinutes": 34,
    "summary": "Bitwise operators manipulate individual bits in 32-bit integers. This lesson covers &, |, ^, ~, <<, >> and when they matter in real JavaScript — flags, permissions, and performance tricks.",
    "objectives": [
      "Explain numbers as 32-bit integers in bitwise ops",
      "Use &, |, ^, ~, <<, and >> on integers",
      "Combine flags with OR and test with AND",
      "Know when bitwise tricks help vs hurt readability"
    ],
    "whatIs": "### Bitwise operators (32-bit signed integers)\n\n| Operator | Name | Example |\n|----------|------|---------|\n| `&` | AND | `5 & 1` → `1` |\n| `|` | OR | `5 | 1` → `5` |\n| `^` | XOR | `5 ^ 1` → `4` |\n| `~` | NOT | `~0` → `-1` |\n| `<<` | Left shift | `1 << 2` → `4` |\n| `>>` | Sign-propagating right shift | |\n| `>>>` | Zero-fill right shift | |\n\n```javascript\n// Permission flags pattern\nconst READ   = 1 << 0; // 1\nconst WRITE  = 1 << 1; // 2\nconst DELETE = 1 << 2; // 4\n\nlet perms = READ | WRITE; // 3\n\nconst canWrite = (perms & WRITE) !== 0; // true\nperms |= DELETE;  // add flag\nperms &= ~WRITE;  // remove WRITE flag\n```\n\n### Mental model\n\nEach bit is a switch. OR turns switches on. AND checks if a switch is on. XOR toggles.\n\nNon-integers are converted: `9.7 & 1` uses `9`.\n\n```javascript\nMath.floor(n) === (n | 0); // fast int floor trick (niche)\n```",
    "whyUse": "Compact flags in games and systems. Hash mixing. Low-level codecs. Understanding how numbers work under the hood.",
    "whenToUse": "**Flags/enums** in performance-sensitive code. **Avoid** for business logic that reads clearer with booleans or Sets.",
    "steps": [
      {
        "title": "AND check bit",
        "body": "(5 & 1) — 5 is 101, 1 is 001 → 1."
      },
      {
        "title": "OR combine flags",
        "body": "READ | WRITE — add permissions together."
      },
      {
        "title": "XOR toggle",
        "body": "x ^ 1 flips last bit — classic trick."
      },
      {
        "title": "Left shift powers of 2",
        "body": "1 << 3 === 8."
      },
      {
        "title": "Readable alternative",
        "body": "Rewrite flags as { read: true, write: false } — compare clarity."
      }
    ],
    "example": "```javascript\nconst FLAG_A = 1;\nconst FLAG_B = 2;\nconst FLAG_C = 4;\n\nfunction hasFlag(bits, flag) {\n  return (bits & flag) === flag;\n}\n\nlet state = FLAG_A | FLAG_C;\nconsole.log(hasFlag(state, FLAG_B)); // false\nstate |= FLAG_B;\nconsole.log(hasFlag(state, FLAG_B)); // true\n```",
    "realWorld": "Canvas pixel manipulation, WebGL, compression, Redis bitfields, old-school React fiber flags (internal).",
    "commonMistakes": "1. **Using bitwise on floats expecting decimals**\n2. **Unreadable flag soup** — document each bit\n3. **Signed shift surprises with >>**\n4. **Premature optimization** — boolean objects are fine for most apps",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Bitwise Operators by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Bitwise Operators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Bitwise Operators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Bitwise Operators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "1 << 3 equals…",
        "options": [
          "3",
          "4",
          "8",
          "16"
        ],
        "answer": 2
      },
      {
        "question": "(perms & FLAG) !== 0 checks…",
        "options": [
          "If flag is set",
          "String length",
          "Object type",
          "Array index"
        ],
        "answer": 0
      },
      {
        "question": "Bitwise ops treat numbers as…",
        "options": [
          "64-bit floats only",
          "32-bit integers",
          "strings",
          "booleans"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(5 & 1);   // 1 (AND)\nconsole.log(5 | 1);   // 5 (OR)\nconsole.log(5 ^ 1);   // 4 (XOR)\nconsole.log(~5);      // -6 (NOT)\nconsole.log(5 << 1);  // 10 (left shift)\nconsole.log(5 >> 1);  // 2 (right shift)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "comparisons",
    "title": "Comparisons",
    "track": "javascript",
    "level": "base",
    "order": 23,
    "estimatedMinutes": 28,
    "summary": "Comparison operators return true or false for branching. This lesson covers > < >= <= and sets up the critical difference between == and ===.",
    "objectives": [
      "Use comparison operators to return booleans",
      "Understand type coercion in comparisons",
      "Prefer === for equality (covered next lesson)",
      "Chain comparisons in if statements"
    ],
    "whatIs": "### Comparison operators\n\n| Operator | Meaning |\n|----------|---------|\n| `>` | greater than |\n| `<` | less than |\n| `>=` | greater or equal |\n| `<=` | less or equal |\n| `==` | loose equality (coercion) |\n| `===` | strict equality (no coercion) |\n\n```javascript\nconsole.log(2 > 1);        // true\nconsole.log('2' > 1);      // true — '2' coerced to number\nconsole.log('10' > '9');   // false! — string comparison, lexicographic\n```\n\n**String comparison** compares character by character — '10' < '9' because '1' < '9'.\n\n### Comparisons return boolean\n\n```javascript\nconst canVote = age >= 18; // boolean stored in variable\n```",
    "whyUse": "Every if statement, filter, sort, and validation uses comparisons.",
    "whenToUse": "**Numbers** — numeric compare. **Strings** — alphabetical sort (be careful). **Dates** — compare timestamps as numbers.",
    "steps": [
      {
        "title": "Numeric compares",
        "body": "Test 5 > 3, 5 >= 5, 5 < 10."
      },
      {
        "title": "String number trap",
        "body": "'10' > '9' — false. Number('10') > Number('9') — true."
      },
      {
        "title": "Store result",
        "body": "`const adult = age >= 18` — boolean variable."
      },
      {
        "title": "Use in if",
        "body": "Combine with && for ranges: age >= 18 && age < 65."
      },
      {
        "title": "Avoid == for now",
        "body": "Use === — next lesson deep dive."
      }
    ],
    "example": "```javascript\nconst score = 85;\nconst passed = score >= 60;\nconst excellent = score >= 90;\nconsole.log('Passed:', passed, 'Excellent:', excellent);\n```",
    "realWorld": "Form validation: age >= 18, password.length >= 8. E-commerce: stock > 0. Leaderboards: score comparisons.",
    "commonMistakes": "1. **String number lexical compare**\n2. **Comparing objects with >** — NaN, use specific fields\n3. **== when === needed**\n4. **Floating point equality** — use epsilon or integer cents",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Comparisons by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Comparisons example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Comparisons: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Comparisons to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "'10' > '9' as strings is…",
        "options": [
          "true",
          "false",
          "NaN",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "score >= 60 returns…",
        "options": [
          "number",
          "boolean",
          "string",
          "object"
        ],
        "answer": 1
      },
      {
        "question": "2 > 1 evaluates to…",
        "options": [
          "true",
          "false",
          "1",
          "0"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(2 > 1);       // true\nconsole.log('2' > 1);     // true (type coercion)\nconsole.log(0 == false);  // true\nconsole.log(0 === false); // false (strict)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "equality-object-is",
    "title": "Equality: ===, ==, and Object.is",
    "track": "javascript",
    "level": "base",
    "order": 24,
    "estimatedMinutes": 32,
    "summary": "=== compares value and type without coercion. == coerces types and causes bugs. Object.is handles NaN and -0 edge cases. This lesson ends equality confusion permanently.",
    "objectives": [
      "Use === and !== for all normal equality checks",
      "Explain why 0 == false but 0 === false",
      "Use Object.is for NaN and -0/+0 cases",
      "Compare object references vs deep equality"
    ],
    "whatIs": "### Strict equality ===\n\n```javascript\n0 === false;      // false — different types\n'5' === 5;        // false\n5 === 5;          // true\nnull === undefined; // false\n```\n\nNo type conversion — types and values must match.\n\n### Loose equality == (avoid)\n\n```javascript\n0 == false;   // true — false → 0\n'' == false;  // true\nnull == undefined; // true — special rule\n```\n\n### Object.is — edge cases\n\n```javascript\nNaN === NaN;              // false\nObject.is(NaN, NaN);      // true\nObject.is(-0, +0);        // false\n```\n\n### Objects compare by reference\n\n```javascript\n{a:1} === {a:1}; // false — different objects in memory\n```",
    "whyUse": "=== prevents silent coercion bugs. Object.is for spec-perfect NaN checks. Reference equality explains React re-renders.",
    "whenToUse": "**=== always** for primitives. **Object.is** rarely — NaN checks. **Deep equality** — lodash isEqual or JSON.stringify hack for simple objects.",
    "steps": [
      {
        "title": "=== pairs",
        "body": "Run 0===false, '5'===5, 5===5 — predict each."
      },
      {
        "title": "== trap",
        "body": "0==false, ''==false — see coercion."
      },
      {
        "title": "Object.is NaN",
        "body": "Object.is(NaN, NaN) true."
      },
      {
        "title": "Object reference",
        "body": "const a={}; const b=a; a===b true. const c={}; a===c false."
      },
      {
        "title": "Rule",
        "body": "Lint rule eqeqeq: always ===."
      }
    ],
    "example": "```javascript\nfunction isEmptyArray(arr) {\n  return Array.isArray(arr) && arr.length === 0;\n}\nconsole.log(isEmptyArray([]));  // true\nconsole.log(isEmptyArray([1])); // false\n```",
    "realWorld": "React.memo shallow compare. API id === selectedId. Password confirm field === password field.",
    "commonMistakes": "1. **== with false** — 0, '', null coerced\n2. **Comparing object contents with ===**\n3. **NaN checks with ===** — use Number.isNaN(x)\n4. **== null checking both null and undefined** — idiomatic but learn explicitly first",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Equality: ===, ==, and Object.is by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Equality: ===, ==, and Object.is example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Equality: ===, ==, and Object.is: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Equality: ===, ==, and Object.is to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "0 === false is…",
        "options": [
          "true",
          "false",
          "null",
          "NaN"
        ],
        "answer": 1
      },
      {
        "question": "0 == false is…",
        "options": [
          "true",
          "false",
          "undefined",
          "error"
        ],
        "answer": 0
      },
      {
        "question": "Object.is(NaN, NaN) is…",
        "options": [
          "true",
          "false",
          "NaN",
          "null"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(0 === false);     // false\nconsole.log(0 == false);      // true\nconsole.log(NaN === NaN);     // false\nconsole.log(Object.is(NaN, NaN)); // true\nconsole.log(Object.is(-0, +0));   // false\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "conditional-if",
    "title": "Conditional Branching: if",
    "track": "javascript",
    "level": "base",
    "order": 25,
    "estimatedMinutes": 30,
    "summary": "if/else runs code only when conditions are true. Ternary operator picks between two values. This lesson teaches branching for validation, routing, and game logic.",
    "objectives": [
      "Write if, else if, and else chains",
      "Use ternary for simple value selection",
      "Combine conditions with && and ||",
      "Avoid deeply nested if without early return"
    ],
    "whatIs": "### if / else\n\n```javascript\nlet age = 20;\nif (age >= 18) {\n  console.log('Adult');\n} else {\n  console.log('Minor');\n}\n```\n\n### else if chain\n\n```javascript\nif (score >= 90) grade = 'A';\nelse if (score >= 80) grade = 'B';\nelse if (score >= 70) grade = 'C';\nelse grade = 'F';\n```\n\n### Ternary operator\n\n```javascript\nconst label = age >= 18 ? 'Adult' : 'Minor';\n```\n\nExpression form — use for **assignments**, not multi-line logic.\n\n### Truthy/falsy in if\n\n```javascript\nif (user) { /* runs if user not null/undefined */ }\n```",
    "whyUse": "Apps must decide — show error, allow checkout, route admin vs user.",
    "whenToUse": "**if/else** multiple branches. **Ternary** simple pick. **Early return** in functions to flatten nesting.",
    "steps": [
      {
        "title": "Basic if/else",
        "body": "Age check — change age variable, re-run."
      },
      {
        "title": "else if grades",
        "body": "Implement grade calculator for 4 thresholds."
      },
      {
        "title": "Ternary",
        "body": "const status = loggedIn ? 'Hi' : 'Login';"
      },
      {
        "title": "Combine conditions",
        "body": "if (age >= 18 && hasId) allowEntry();"
      },
      {
        "title": "Early return",
        "body": "function process(user) { if (!user) return; ... }"
      }
    ],
    "example": "```javascript\nfunction getShippingCost(total, isMember) {\n  if (total >= 50) return 0;\n  if (isMember) return 2.99;\n  return 5.99;\n}\n```",
    "realWorld": "Permission gates, form validation messages, A/B feature flags, pricing tiers.",
    "commonMistakes": "1. **= instead of === in condition**\n2. **Nested ternaries** — unreadable\n3. **if (x = 5)** assignment bug\n4. **Not handling else** — missing edge case",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Conditional Branching: if by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Conditional Branching: if example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Conditional Branching: if: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Conditional Branching: if to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Ternary age >= 18 ? 'A' : 'M' means…",
        "options": [
          "Loop",
          "Pick A or M based on condition",
          "Define function",
          "Import module"
        ],
        "answer": 1
      },
      {
        "question": "else if runs when…",
        "options": [
          "Always",
          "Previous if/else if false and its condition true",
          "Never",
          "Only on error"
        ],
        "answer": 1
      },
      {
        "question": "if (!user) return; is…",
        "options": [
          "Early return guard",
          "Syntax error",
          "CSS",
          "Loop"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let age = 20;\nif (age >= 18) {\n  console.log('Adult');\n} else {\n  console.log('Minor');\n}\n// Ternary: const s = age >= 18 ? 'Adult' : 'Minor';\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "logical-operators",
    "title": "Logical Operators",
    "track": "javascript",
    "level": "base",
    "order": 26,
    "estimatedMinutes": 32,
    "summary": "&&, ||, and ! combine boolean logic. Short-circuit evaluation skips unnecessary work. This lesson covers guard clauses and React-style conditional patterns.",
    "objectives": [
      "Evaluate &&, ||, ! with truth tables",
      "Explain short-circuit behavior",
      "Use && for guard clauses safely",
      "Distinguish || from ?? for defaults"
    ],
    "whatIs": "### Logical operators\n\n| Operator | Name | True when |\n|----------|------|-----------|\n| `&&` | AND | Both sides true |\n| `\\|\\|` | OR | At least one true |\n| `!` | NOT | Flips boolean |\n\n```javascript\nconsole.log(true && false);  // false\nconsole.log(true || false);  // true\nconsole.log(!true);          // false\n```\n\n### Short-circuit\n\n```javascript\nfalse && console.log('skipped'); // doesn't log\ntrue || console.log('skipped');  // doesn't log\n```\n\n### Guard pattern\n\n```javascript\nconst city = user && user.address && user.address.city;\n```\n\nStops at first falsy — avoids error on null user.",
    "whyUse": "Combine validation checks. Conditional rendering. Default values (careful with || vs ??).",
    "whenToUse": "**&&** all conditions required. **||** fallback (not for 0/'' defaults — use ??). **!** invert.",
    "steps": [
      {
        "title": "Truth tables",
        "body": "Log all four && and || combos."
      },
      {
        "title": "Short-circuit demo",
        "body": "false && expensive() — expensive never runs."
      },
      {
        "title": "Guard chain",
        "body": "user && user.name on null user — undefined not error."
      },
      {
        "title": "if with &&",
        "body": "loggedIn && isAdmin && showPanel()."
      },
      {
        "title": "|| vs ??",
        "body": "0 || 10 → 10. 0 ?? 10 → 0."
      }
    ],
    "example": "```javascript\nfunction canCheckout(cart, user) {\n  return cart.length > 0 && user && user.paymentValid;\n}\n```",
    "realWorld": "React: {error && <ErrorBanner />}. Form: enable submit when all fields valid.",
    "commonMistakes": "1. **0 && fn()** — 0 is falsy\n2. **|| for 0 default** — use ??\n3. **Long chains without parens**\n4. **Confusing & bitwise with &&**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Logical Operators by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Logical Operators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Logical Operators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Logical Operators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "true && false equals…",
        "options": [
          "true",
          "false",
          "null",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "false && console.log('x') prints…",
        "options": [
          "x",
          "nothing — short-circuit",
          "false",
          "error"
        ],
        "answer": 1
      },
      {
        "question": "0 || 10 vs 0 ?? 10 — second gives…",
        "options": [
          "10",
          "0",
          "null",
          "undefined"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(true && false);  // false\nconsole.log(true || false);  // true\nconsole.log(!true);          // false\nif (5 > 3 && 2 < 4) console.log('Both true');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "nullish-coalescing",
    "title": "Nullish Coalescing ??",
    "track": "javascript",
    "level": "base",
    "order": 27,
    "estimatedMinutes": 28,
    "summary": "?? returns the right side only when left is null or undefined — keeping valid 0 and empty strings. Essential for API defaults and React props.",
    "objectives": [
      "Use ?? for null/undefined defaults",
      "Contrast ?? with || using 0 and ''",
      "Combine ?? with optional chaining",
      "Avoid mixing ?? and && without parentheses"
    ],
    "whatIs": "```javascript\nlet count = 0;\nconsole.log(count ?? 10);  // 0\nconsole.log(count || 10);  // 10 — || treats 0 as falsy\n\nlet user;\nconsole.log(user ?? 'Guest'); // Guest\n```\n\n**Nullish** = only `null` and `undefined`.\n\n```javascript\nconst city = user?.address?.city ?? 'Unknown';\n```\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction resolveTheme(prefs) {\n  return prefs?.theme ?? prefs?.systemTheme ?? 'light';\n}\n\nlet user;\nlet name = user ?? 'Guest';\nconsole.log(name); // Guest\nlet count = 0;\nconsole.log(count ?? 10); // 0 (not null/undefined)\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Nullish Coalescing ?? in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Nullish Coalescing ??** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Nullish Coalescing ?? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "?? vs || with 0",
        "body": "Run both — see difference."
      },
      {
        "title": "undefined user",
        "body": "user ?? 'Guest'"
      },
      {
        "title": "With ?.",
        "body": "Chain optional access then ?? default."
      },
      {
        "title": "'' and false",
        "body": "'' ?? 'x' → ''. false ?? true → false."
      },
      {
        "title": "getPort helper",
        "body": "config.port ?? 3000"
      }
    ],
    "example": "```javascript\nfunction resolveTheme(prefs) {\n  return prefs?.theme ?? prefs?.systemTheme ?? 'light';\n}\n```",
    "realWorld": "React props: limit ?? 10. env vars: process.env.PORT ?? 3000.",
    "commonMistakes": "1. **Mixing ?? and || without ()** — SyntaxError\n2. **Using || when 0 valid**\n3. **Replacing all || with ??** — different semantics",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply deployment/CI concepts from Nullish Coalescing ??.\n\n**Part A — Checklist** — List 5 pre-deploy checks (build, lint, env vars, preview URL, smoke test).\n\n**Part B — Script** — Run `npm run build` locally. Fix any error before proceeding.\n\n**Part C — Document** — Write 3-line deploy runbook: trigger, verify, rollback.\n\n**Done when:** Build passes; runbook is actionable.",
    "quiz": [
      {
        "question": "0 ?? 10 returns…",
        "options": [
          "10",
          "0",
          "null",
          "false"
        ],
        "answer": 1
      },
      {
        "question": "?? triggers for…",
        "options": [
          "null/undefined only",
          "all falsy",
          "only null",
          "only 0"
        ],
        "answer": 0
      },
      {
        "question": "'' ?? 'Guest' returns…",
        "options": [
          "'Guest'",
          "''",
          "null",
          "undefined"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let user;\nlet name = user ?? 'Guest';\nconsole.log(name); // Guest\nlet count = 0;\nconsole.log(count ?? 10); // 0 (not null/undefined)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "loops-while-for",
    "title": "Loops: while and for",
    "track": "javascript",
    "level": "base",
    "order": 28,
    "estimatedMinutes": 32,
    "summary": "for and while repeat code. for fits known counts; while fits unknown iterations. This lesson builds iteration habits before array methods.",
    "objectives": [
      "Write for loop with init, condition, increment",
      "Write while loop with manual increment",
      "Choose for vs while appropriately",
      "Avoid infinite loops"
    ],
    "whatIs": "### for loop\n\n```javascript\nfor (let i = 0; i < 3; i++) {\n  console.log('for:', i);\n}\n```\n\n1. `let i = 0` — start\n2. `i < 3` — condition (checked before each iteration)\n3. `i++` — increment after each iteration\n\n### while loop\n\n```javascript\nlet n = 0;\nwhile (n < 3) {\n  console.log('while:', n);\n  n++;\n}\n```\n\nCondition checked **before** each run — may run **zero** times.\n\n### Infinite loop danger\n\n```javascript\nwhile (true) { } // never stops — crash tab\n```\n\nAlways ensure condition becomes false.",
    "whyUse": "Process lists, repeat actions, polling, rendering rows.",
    "whenToUse": "**for** known iterations. **while** read until done, game loops, stream processing.",
    "steps": [
      {
        "title": "for 0 to 2",
        "body": "Predict output 0,1,2 before run."
      },
      {
        "title": "while equivalent",
        "body": "Rewrite same with while."
      },
      {
        "title": "Sum loop",
        "body": "let sum=0; for i 1..5 sum+=i → 15."
      },
      {
        "title": "Use let not var",
        "body": "for (let i...) — block scoped i."
      },
      {
        "title": "Spot infinite",
        "body": "Find missing increment bug in sample while."
      }
    ],
    "example": "```javascript\nlet total = 0;\nfor (let price of [9.99, 4.50, 2.00]) {\n  total += price;\n}\nconsole.log(total.toFixed(2));\n```\n(for...of preview — arrays lesson expands)",
    "realWorld": "Pagination loops, retry with backoff, animation frames, batch processing.",
    "commonMistakes": "1. **Infinite while** — forgot increment\n2. **var i in loops** — closure bugs\n3. **off-by-one** — < vs <= confusion\n4. **for everything** — map/filter often clearer",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Loops: while and for by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Loops: while and for example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Loops: while and for: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Loops: while and for to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "for (let i=0; i<3; i++) runs body…",
        "options": [
          "3 times",
          "2 times",
          "forever",
          "0 times"
        ],
        "answer": 0
      },
      {
        "question": "while checks condition…",
        "options": [
          "After each iteration only",
          "Before each iteration",
          "Never",
          "Once at end"
        ],
        "answer": 1
      },
      {
        "question": "Infinite loop risk when…",
        "options": [
          "Condition never becomes false",
          "Using let",
          "Using console.log",
          "Using const"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "for (let i = 0; i < 3; i++) console.log('for:', i);\nlet n = 0;\nwhile (n < 3) { console.log('while:', n); n++; }\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "do-while-loop",
    "title": "do...while Loop",
    "track": "javascript",
    "level": "base",
    "order": 29,
    "estimatedMinutes": 24,
    "summary": "do...while runs the body at least once, then checks condition. Useful for menus and input validation that must run once.",
    "objectives": [
      "Write do...while with correct semicolon syntax",
      "Explain difference from while",
      "Identify when at-least-once is required",
      "Avoid infinite do...while"
    ],
    "whatIs": "```javascript\nlet i = 0;\ndo {\n  console.log('do-while:', i);\n  i++;\n} while (i < 3);\n```\n\nBody runs **first**, condition checked **after**. Runs **at least once** even if condition starts false.\n\n```javascript\nlet x = 10;\ndo { console.log(x); } while (x < 5); // logs 10 once\n```\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nlet input;\ndo {\n  input = Math.floor(Math.random() * 6) + 1;\n  console.log('Rolled:', input);\n} while (input !== 6);\nconsole.log('Got a 6!');\n\nlet i = 0;\ndo {\n  console.log('do-while:', i);\n  i++;\n} while (i < 3);\n// Runs at least once even if condition is false\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain do...while Loop in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**do...while Loop** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for do...while Loop when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Run standard do-while",
        "body": "0,1,2 output."
      },
      {
        "title": "False from start",
        "body": "Condition false initially — still one run."
      },
      {
        "title": "Compare while",
        "body": "Same with while — zero runs if false start."
      },
      {
        "title": "Menu pattern",
        "body": "Pseudo: show menu, get choice, while not quit."
      },
      {
        "title": "Semicolon",
        "body": "while (cond); — semicolon required after while line."
      }
    ],
    "example": "```javascript\nlet input;\ndo {\n  input = Math.floor(Math.random() * 6) + 1;\n  console.log('Rolled:', input);\n} while (input !== 6);\nconsole.log('Got a 6!');\n```",
    "realWorld": "CLI tools, game loops, validation retry. Less common in React event-driven UI.",
    "commonMistakes": "1. **Skipping the example** — reading about do...while Loop without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — do...while Loop connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand do...while Loop by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the do...while Loop example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to do...while Loop: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain do...while Loop to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "do...while runs body minimum…",
        "options": [
          "0 times",
          "1 time",
          "10 times",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "Condition checked…",
        "options": [
          "Before body",
          "After body",
          "Never",
          "Only at compile"
        ],
        "answer": 1
      },
      {
        "question": "do {} while (false) runs body…",
        "options": [
          "once",
          "never",
          "twice",
          "forever"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let i = 0;\ndo {\n  console.log('do-while:', i);\n  i++;\n} while (i < 3);\n// Runs at least once even if condition is false\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "break-continue",
    "title": "break and continue",
    "track": "javascript",
    "level": "base",
    "order": 30,
    "estimatedMinutes": 26,
    "summary": "break exits a loop early; continue skips to next iteration. This lesson uses them for search and filter patterns inside loops.",
    "objectives": [
      "Use break to stop loop when item found",
      "Use continue to skip current iteration",
      "Know break only exits innermost loop",
      "Prefer array methods when clearer"
    ],
    "whatIs": "```javascript\nfor (let i = 0; i < 5; i++) {\n  if (i === 2) continue; // skip printing 2\n  if (i === 4) break;    // stop before 4\n  console.log(i);\n}\n// 0, 1, 3\n```\n\n**continue** — jump to next iteration.\n**break** — exit loop entirely.\n\n**Labels** — rare: `outer: for(...) { break outer; }`\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst ids = [3, 7, 12, 45];\nlet found = null;\nfor (const id of ids) {\n  if (id > 10) { found = id; break; }\n}\nconsole.log(found); // 12\n\nfor (let i = 0; i < 5; i++) {\n  if (i === 2) continue; // skip 2\n  if (i === 4) break;    // stop at 4\n  console.log(i);\n}\n// Output: 0, 1, 3\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain break and continue in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**break and continue** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for break and continue when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "continue demo",
        "body": "Skip evens: if (i%2===0) continue."
      },
      {
        "title": "break demo",
        "body": "Search array for 'target' — break when found."
      },
      {
        "title": "Nested loops",
        "body": "break only exits inner — know limitation."
      },
      {
        "title": "vs find()",
        "body": "arr.find(x => x.id===5) — often cleaner."
      },
      {
        "title": "Practice search",
        "body": "Find first number > 100 in list."
      }
    ],
    "example": "```javascript\nconst ids = [3, 7, 12, 45];\nlet found = null;\nfor (const id of ids) {\n  if (id > 10) { found = id; break; }\n}\nconsole.log(found); // 12\n```",
    "realWorld": "Parsing until delimiter. Retry max 3 attempts then break. Skip disabled users in batch job.",
    "commonMistakes": "1. **break in forEach** — doesn't break loop! use for...of\n2. **continue in if/else confusion**\n3. **Overusing when .find/.filter work**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand break and continue by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the break and continue example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to break and continue: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain break and continue to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "continue in a loop…",
        "options": [
          "Exits loop",
          "Skips to next iteration",
          "Restarts program",
          "Throws error"
        ],
        "answer": 1
      },
      {
        "question": "break in nested loop exits…",
        "options": [
          "All loops",
          "Innermost loop only",
          "Browser",
          "Function"
        ],
        "answer": 1
      },
      {
        "question": "arr.forEach + break…",
        "options": [
          "Works",
          "Does not break forEach — use for...of",
          "Deletes array",
          "CSS error"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "for (let i = 0; i < 5; i++) {\n  if (i === 2) continue; // skip 2\n  if (i === 4) break;    // stop at 4\n  console.log(i);\n}\n// Output: 0, 1, 3\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "for-of-loop",
    "title": "for...of Loop",
    "track": "javascript",
    "level": "base",
    "order": 31,
    "estimatedMinutes": 28,
    "summary": "for...of iterates values of iterables — arrays, strings, maps. Cleaner than index loops when you don't need the index.",
    "objectives": [
      "Loop array elements with for...of",
      "Loop string characters",
      "Choose for...of vs classic for",
      "Know for...of doesn't loop plain object keys"
    ],
    "whatIs": "```javascript\nconst fruits = ['apple', 'banana', 'cherry'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n\nfor (const char of 'hi') {\n  console.log(char); // h, i\n}\n```\n\nGets **values** directly — no `fruits[i]` index syntax.\n\n**Iterable** — arrays, strings, Map, Set, NodeList.\n\n**Not for plain objects** — use `for...in` or `Object.keys`.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst prices = [9.99, 4.50, 2.00];\nlet total = 0;\nfor (const p of prices) total += p;\nconsole.log(total.toFixed(2));\n\nconst fruits = ['apple', 'banana', 'cherry'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n// Works with any iterable (arrays, strings, maps)\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain for...of Loop in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**for...of Loop** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for for...of Loop when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Array for...of",
        "body": "Log each fruit."
      },
      {
        "title": "String chars",
        "body": "Count vowels in string with for...of."
      },
      {
        "title": "Sum array",
        "body": "let sum=0; for (const n of nums) sum+=n;"
      },
      {
        "title": "vs for...in on array",
        "body": "for...in gives indices as strings — avoid on arrays."
      },
      {
        "title": "entries()",
        "body": "for (const [i, val] of arr.entries()) when index needed."
      }
    ],
    "example": "```javascript\nconst prices = [9.99, 4.50, 2.00];\nlet total = 0;\nfor (const p of prices) total += p;\nconsole.log(total.toFixed(2));\n```",
    "realWorld": "DOM NodeList iteration. Processing API array results. Unicode-safe string iteration.",
    "commonMistakes": "1. **for...of on plain {}** — not iterable\n2. **for...in on arrays** — indices not values\n3. **Reassigning const fruit** — use let if reassigning loop var",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand for...of Loop by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the for...of Loop example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to for...of Loop: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain for...of Loop to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "for...of on array gives…",
        "options": [
          "Indices",
          "Values",
          "Keys only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "for...of on plain {a:1}…",
        "options": [
          "Works",
          "Not iterable — error or avoid",
          "Always empty",
          "Returns keys"
        ],
        "answer": 1
      },
      {
        "question": "Iterate string characters use…",
        "options": [
          "for...of",
          "for...in only",
          "switch",
          "typeof"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const fruits = ['apple', 'banana', 'cherry'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n// Works with any iterable (arrays, strings, maps)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "for-in-loop",
    "title": "for...in Loop",
    "track": "javascript",
    "level": "intermediate",
    "order": 32,
    "estimatedMinutes": 26,
    "summary": "for...in loops enumerable keys of objects. Use for plain objects; prefer for...of for arrays.",
    "objectives": [
      "Loop object keys with for...in",
      "Access values with obj[key]",
      "Avoid for...in on arrays",
      "Know inherited keys can appear (hasOwnProperty)"
    ],
    "whatIs": "```javascript\nconst user = { name: 'Alice', age: 25, city: 'London' };\nfor (const key in user) {\n  console.log(key, user[key]);\n}\n```\n\n**key** is string — property name.\n\n**Arrays:** for...in gives index strings \"0\",\"1\" — use for...of instead.\n\n**Inherited properties:** for...in may include prototype chain — use `Object.hasOwn(user, key)` filter.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst scores = { math: 90, english: 85 };\nlet sum = 0, count = 0;\nfor (const subject in scores) {\n  if (Object.hasOwn(scores, subject)) {\n    sum += scores[subject];\n    count++;\n  }\n}\nconsole.log('Average:', sum / count);\n\nconst user = { name: 'Alice', age: 25, city: 'London' };\nfor (const key in user) {\n  console.log(key, user[key]);\n}\n// for...in loops object keys (use for...of for arrays)\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain for...in Loop in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**for...in Loop** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for for...in Loop when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Object loop",
        "body": "Log key + value pairs."
      },
      {
        "title": "Object.entries compare",
        "body": "for (const [k,v] of Object.entries(user))"
      },
      {
        "title": "Array anti-pattern",
        "body": "for...in on [10,20] — indices weird."
      },
      {
        "title": "hasOwn filter",
        "body": "Skip inherited with Object.hasOwn."
      },
      {
        "title": "Summarize object",
        "body": "Count numeric values in mixed object."
      }
    ],
    "example": "```javascript\nconst scores = { math: 90, english: 85 };\nlet sum = 0, count = 0;\nfor (const subject in scores) {\n  if (Object.hasOwn(scores, subject)) {\n    sum += scores[subject];\n    count++;\n  }\n}\nconsole.log('Average:', sum / count);\n```",
    "realWorld": "Config normalization. Form field mapping. JSON object iteration.",
    "commonMistakes": "1. **for...in on arrays**\n2. **Order not guaranteed** for all keys historically\n3. **Forgetting hasOwn** on polluted prototypes",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand for...in Loop by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the for...in Loop example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to for...in Loop: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain for...in Loop to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "for...in on object gives…",
        "options": [
          "Values",
          "Keys/property names",
          "Array buffer",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "for...in on arrays is…",
        "options": [
          "Recommended",
          "Usually wrong — use for...of",
          "Required",
          "Faster always"
        ],
        "answer": 1
      },
      {
        "question": "user[key] accesses…",
        "options": [
          "CSS class",
          "Value for that key",
          "Prototype only",
          "typeof"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const user = { name: 'Alice', age: 25, city: 'London' };\nfor (const key in user) {\n  console.log(key, user[key]);\n}\n// for...in loops object keys (use for...of for arrays)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "switch-statement",
    "title": "The switch Statement",
    "track": "javascript",
    "level": "base",
    "order": 33,
    "estimatedMinutes": 28,
    "summary": "switch compares one value against many cases. Cleaner than long if/else chains for discrete options like menu days or HTTP status codes.",
    "objectives": [
      "Write switch with case and break",
      "Use default for fallback",
      "Understand fall-through without break",
      "Know when switch vs object lookup"
    ],
    "whatIs": "```javascript\nconst day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;\n  case 2: console.log('Tue'); break;\n  case 3: console.log('Wed'); break;\n  default: console.log('Other');\n}\n```\n\n**break** stops matching — without it, execution **falls through** to next case.\n\n```javascript\nswitch (status) {\n  case 200:\n  case 201:\n    console.log('Success');\n    break;\n  case 404:\n    console.log('Not found');\n    break;\n}\n```\n\n**Strict equality** — `===` under the hood.",
    "whyUse": "Menu actions, status codes, role permissions, calculator operators.",
    "whenToUse": "**switch** many discrete values same variable. **Object map** very large sets. **if/else** ranges.",
    "steps": [
      {
        "title": "Basic switch",
        "body": "Day number → weekday name."
      },
      {
        "title": "default case",
        "body": "Handle unknown input."
      },
      {
        "title": "Fall-through intentional",
        "body": "Group case 200 and 201."
      },
      {
        "title": "Missing break bug",
        "body": "Remove break — see double logs."
      },
      {
        "title": "Refactor to object",
        "body": "const days = {1:'Mon',...}; days[d];"
      }
    ],
    "example": "```javascript\nfunction httpMessage(code) {\n  switch (code) {\n    case 200: return 'OK';\n    case 404: return 'Not Found';\n    case 500: return 'Server Error';\n    default: return 'Unknown';\n  }\n}\n```",
    "realWorld": "Redux reducers, API routers, game state machines, keyboard shortcuts.",
    "commonMistakes": "1. **Forgetting break**\n2. **switch on floating point**\n3. **Huge switch** — object lookup or map cleaner",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand The switch Statement by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the The switch Statement example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to The switch Statement: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain The switch Statement to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "break in switch…",
        "options": [
          "Ends case execution",
          "Deletes variable",
          "Loops forever",
          "Imports module"
        ],
        "answer": 0
      },
      {
        "question": "default runs when…",
        "options": [
          "Always first",
          "No case matches",
          "Only on error",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "switch uses…",
        "options": [
          "== loose",
          "=== strict comparison",
          "No comparison",
          "CSS match"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;\n  case 3: console.log('Wed'); break;\n  default: console.log('Other');\n}\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "functions",
    "title": "Functions",
    "track": "javascript",
    "level": "base",
    "order": 34,
    "estimatedMinutes": 38,
    "summary": "Functions are reusable blocks of code you name once and call many times. This lesson covers declarations, parameters, return values, and the mental model you need before arrow functions and callbacks.",
    "objectives": [
      "Declare a function and call it with arguments",
      "Explain parameters vs arguments and return values",
      "Write functions that solve small real problems (tax, greet, format)",
      "Know when to return vs console.log inside a function"
    ],
    "whatIs": "A **function** is a recipe you label with a name. You write it once; you **call** (invoke) it whenever needed.\n\n```javascript\nfunction greet(name) {\n  return 'Hello, ' + name + '!';\n}\n\nconst message = greet('Alice');\nconsole.log(message); // Hello, Alice!\n```\n\n| Term | Meaning |\n|------|---------|\n| **Parameter** | `name` — placeholder in the definition |\n| **Argument** | `'Alice'` — actual value passed when calling |\n| **return** | Sends value back to caller; function **stops** at return |\n| **Call / invoke** | `greet('Alice')` — run the function |\n\nWithout `return`, a function gives back `undefined`.\n\n```javascript\nfunction broken() {\n  console.log('I print but return nothing');\n}\nconst x = broken(); // undefined\n```\n\n**console.log** is for debugging. **return** is how functions produce results other code uses.",
    "whyUse": "- **DRY** — Don't Repeat Yourself; one function, many calls\n- **Organize** — split 200 lines into named pieces\n- **Test** — test `calcTax(100)` in isolation\n- **Callbacks** — functions passed to other functions (buttons, arrays, promises)",
    "whenToUse": "**Function declaration** — main named logic:\n```javascript\nfunction calculateTotal(price, qty) { return price * qty; }\n```\n\n**When to create a function:**\n- Same logic appears twice\n- Logic has a clear name (\"validateEmail\", \"formatDate\")\n- You need to pass behavior as data (event handlers)\n\n**Small functions are good** — one job per function makes debugging easier.",
    "steps": [
      {
        "title": "Write and call greet",
        "body": "```javascript\nfunction greet(name) {\n  return 'Hello, ' + name;\n}\nconsole.log(greet('Bob'));\n```\nPredict output before Run."
      },
      {
        "title": "Multiple parameters",
        "body": "```javascript\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3)); // 5\n```\nOrder matters: first arg → first parameter."
      },
      {
        "title": "return vs console.log",
        "body": "```javascript\nfunction double(n) { return n * 2; }\nconst result = double(4);\nconsole.log(result); // 8\n```\nCaller uses return value. Don't only log inside unless debugging."
      },
      {
        "title": "Early return pattern",
        "body": "```javascript\nfunction isAdult(age) {\n  if (age < 18) return false;\n  return true;\n}\n```\nExit early — avoids deep nesting."
      },
      {
        "title": "Real mini-problem",
        "body": "Write `function calcTax(price, rate)` returning tax amount. Call with price 100, rate 0.2 → 20."
      }
    ],
    "example": "### Order receipt function\n\n```javascript\nfunction formatMoney(amount) {\n  return '$' + amount.toFixed(2);\n}\n\nfunction calcOrderTotal(price, quantity, taxRate) {\n  const subtotal = price * quantity;\n  const tax = subtotal * taxRate;\n  const total = subtotal + tax;\n  return {\n    subtotal: formatMoney(subtotal),\n    tax: formatMoney(tax),\n    total: formatMoney(total),\n  };\n}\n\nconst receipt = calcOrderTotal(19.99, 2, 0.08);\nconsole.log(receipt.total);\n```\n\n**Composition:** `calcOrderTotal` calls `formatMoney` — functions building on functions.",
    "realWorld": "React components are functions. `array.map(item => ...)` takes a function per item. `addEventListener('click', handleClick)` passes a function. Functions are the unit of behavior in JavaScript.",
    "commonMistakes": "1. **Forgetting return** — function runs but caller gets undefined\n2. **Logging instead of returning** — can't use result in calculations\n3. **Side effects everywhere** — function changes global variables unpredictably\n4. **Giant 200-line functions** — split into smaller named functions",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write and call a reusable function with parameters and return value.\n\n**Part A — Implement** — Write:\n```javascript\nfunction area(width, height) {\n  return width * height;\n}\nconsole.log(area(4, 5));\nconsole.log(area(10, 3));\n```\n\n**Part B — Extend** — Add `function perimeter(w, h)` returning `2 * (w + h)`. Log both for same rectangle.\n\n**Part C — Arrow** — Rewrite `area` as arrow function assigned to `const areaArrow`. Verify same results.\n\n**Done when:** Both functions return correct numbers for test inputs.\n\n**Bonus:** Add default parameter `unit = 'px'` and include in a string return.",
    "quiz": [
      {
        "question": "Function parameter is…",
        "options": [
          "Value passed when calling",
          "Placeholder in function definition",
          "Always a number",
          "A CSS selector"
        ],
        "answer": 1
      },
      {
        "question": "Function without return statement returns…",
        "options": [
          "0",
          "null",
          "undefined",
          "true"
        ],
        "answer": 2
      },
      {
        "question": "greet('Alice') — 'Alice' is the…",
        "options": [
          "Parameter",
          "Argument",
          "Return type",
          "Module"
        ],
        "answer": 1
      },
      {
        "question": "Why use functions?",
        "options": [
          "To avoid repeating logic",
          "To replace HTML",
          "To style pages",
          "To disable JavaScript"
        ],
        "answer": 0
      },
      {
        "question": "return inside function…",
        "options": [
          "Continues to next line always",
          "Stops function and sends value to caller",
          "Deletes the function",
          "Opens Console"
        ],
        "answer": 1
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function greet(name) {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet('World'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "default-parameters",
    "title": "Default Parameters",
    "track": "javascript",
    "level": "base",
    "order": 35,
    "estimatedMinutes": 26,
    "summary": "Default parameters fill in missing arguments. They make functions safer and APIs cleaner without manual undefined checks.",
    "objectives": [
      "Define default values in parameter list",
      "Know defaults trigger for undefined only",
      "Combine defaults with destructuring later",
      "Avoid mutable object defaults"
    ],
    "whatIs": "```javascript\nfunction greet(name = 'Guest', greeting = 'Hello') {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());\nconsole.log(greet('Alice', 'Hi'));\n```\n\nMissing args → `undefined` → default used.\n\n```javascript\nfunction log(msg, level = 'info') { ... }\nlog('hi');           // level info\nlog('err', 'error'); // level error\n```\n\n**Only undefined triggers default** — `greet(null)` won't use 'Guest' for null.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction createUser(name, role = 'user', active = true) {\n  return { name, role, active };\n}\n\nfunction greet(name = 'Guest', greeting = 'Hello') {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());\nconsole.log(greet('Alice', 'Hi'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Default Parameters in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Default Parameters** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Default Parameters when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Call with zero args",
        "body": "See Guest appear."
      },
      {
        "title": "Pass undefined explicitly",
        "body": "greet(undefined) — still default."
      },
      {
        "title": "Pass null",
        "body": "null not replaced — know difference."
      },
      {
        "title": "Default expression",
        "body": "function fn(x = getDefault()) — getDefault runs if x undefined."
      },
      {
        "title": "Mutable default trap",
        "body": "function bad(arr=[]) — shared array! Use arr = arr ?? [] inside."
      }
    ],
    "example": "```javascript\nfunction createUser(name, role = 'user', active = true) {\n  return { name, role, active };\n}\n```",
    "realWorld": "React component default props pattern (legacy). API wrappers with optional timeout=5000.",
    "commonMistakes": "1. **Mutable default object/array**\n2. **Defaults before required params** — syntax error\n3. **Expecting null to trigger default**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Default Parameters by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Default Parameters example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Default Parameters: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Default Parameters to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "function f(x=5) f() returns…",
        "options": [
          "undefined",
          "5",
          "null",
          "error"
        ],
        "answer": 1
      },
      {
        "question": "Default triggers when arg is…",
        "options": [
          "undefined",
          "null",
          "0",
          "''"
        ],
        "answer": 0
      },
      {
        "question": "function f(a=[], b) is invalid because…",
        "options": [
          "Optional before required? — actually b required after default a is OK in JS",
          "Defaults illegal",
          "Arrays illegal",
          "CSS"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function greet(name = 'Guest', greeting = 'Hello') {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());\nconsole.log(greet('Alice', 'Hi'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "function-expressions",
    "title": "Function Expressions",
    "track": "javascript",
    "level": "base",
    "order": 36,
    "estimatedMinutes": 28,
    "summary": "Function expressions assign functions to variables. They are not hoisted like declarations — important for callbacks and conditional loading.",
    "objectives": [
      "Write const fn = function() {} expression",
      "Contrast with function declaration hoisting",
      "Use expressions as callbacks",
      "Name function expressions for stack traces"
    ],
    "whatIs": "### Declaration\n\n```javascript\nfunction add(a, b) { return a + b; }\n```\n\nHoisted — call before line.\n\n### Expression\n\n```javascript\nconst sayHi = function(name) {\n  return 'Hi, ' + name;\n};\n```\n\nNot hoisted — `sayHi` in TDZ until line runs.\n\n### Named expression\n\n```javascript\nconst factorial = function fact(n) {\n  return n <= 1 ? 1 : n * fact(n - 1);\n};\n```\n\n`fact` visible inside for recursion.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst operations = {\n  add: function(a, b) { return a + b; },\n  sub: function(a, b) { return a - b; },\n};\n\nconst sayHi = function(name) {\n  return `Hi, ${name}`;\n};\nconsole.log(sayHi('Bob'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Function Expressions in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Function Expressions** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Function Expressions when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Write expression",
        "body": "const double = function(n) { return n*2; }"
      },
      {
        "title": "Hoisting test",
        "body": "Try call before const — error."
      },
      {
        "title": "Pass to function",
        "body": "[1,2,3].map(function(n){ return n*2; })"
      },
      {
        "title": "Named recursion",
        "body": "factorial named expression."
      },
      {
        "title": "Arrow preview",
        "body": "const add = (a,b) => a+b — shorter expression."
      }
    ],
    "example": "```javascript\nconst operations = {\n  add: function(a, b) { return a + b; },\n  sub: function(a, b) { return a - b; },\n};\n```",
    "realWorld": "Event listeners. Array methods. Module pattern before ES modules.",
    "commonMistakes": "1. **Skipping the example** — reading about Function Expressions without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Function Expressions connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Function Expressions.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Function expression hoisting…",
        "options": [
          "Fully hoisted",
          "Not hoisted like declaration",
          "Only in Node",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "const f = function(){} — f is…",
        "options": [
          "A variable holding a function",
          "A CSS rule",
          "HTML tag",
          "Database"
        ],
        "answer": 0
      },
      {
        "question": "Named function expression helps…",
        "options": [
          "Recursion inside itself",
          "CSS color",
          "WiFi",
          "HTML parse"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const sayHi = function(name) {\n  return `Hi, ${name}`;\n};\nconsole.log(sayHi('Bob'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "arrow-functions",
    "title": "Arrow Functions Basics",
    "track": "javascript",
    "level": "base",
    "order": 37,
    "estimatedMinutes": 32,
    "summary": "Arrow functions are concise function syntax with lexical this. Essential for callbacks, array methods, and React — but not for object methods needing dynamic this.",
    "objectives": [
      "Write arrow functions with 0, 1, and 2+ parameters",
      "Use implicit return for one-expression bodies",
      "Explain arrow functions have no own this",
      "Choose arrow vs regular function appropriately"
    ],
    "whatIs": "```javascript\nconst add = (a, b) => a + b;\nconst square = x => x * x;\nconst greet = () => 'Hello!';\nconst nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\n```\n\n| Syntax | When |\n|--------|------|\n| `() => expr` | No params |\n| `x => expr` | One param (parens optional) |\n| `(a,b) => expr` | Multiple params |\n| `() => { statements }` | Block body — need explicit return |\n\n### No own `this`\n\nArrow inherits `this` from surrounding scope — critical for React class issues and event handlers (covered in this-keyword lesson).",
    "whyUse": "Shorter callbacks. Readable map/filter. React event handlers in functional components.",
    "whenToUse": "**Arrow** callbacks, short transforms. **Regular** object methods, constructors, when you need `arguments` object.",
    "steps": [
      {
        "title": "One-liners",
        "body": "add, square, greet — implicit return."
      },
      {
        "title": "Block body",
        "body": "(x) => { const y = x*2; return y; }"
      },
      {
        "title": "map callback",
        "body": "Double array with arrow in map."
      },
      {
        "title": "vs function",
        "body": "Object method — regular function for dynamic this."
      },
      {
        "title": "Return object",
        "body": "() => ({a:1}) — parens around object."
      }
    ],
    "example": "```javascript\nconst users = [{name:'Alice'}, {name:'Bob'}];\nconst names = users.map(u => u.name);\nconst hasAlice = users.some(u => u.name === 'Alice');\n```",
    "realWorld": "Every React onClick={() => ...}. Every .filter in data processing. Express middleware.",
    "commonMistakes": "1. **Arrow as object method** — wrong this\n2. **Implicit return object without ()**\n3. **Arrow constructor** — SyntaxError\n4. **Overusing for readability** — long logic → named function",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Arrow Functions Basics.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "x => x * 2 returns…",
        "options": [
          "Implicit return x*2",
          "undefined always",
          "Syntax error",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "Arrow functions have own this?",
        "options": [
          "Yes",
          "No — lexical this",
          "Only in Node",
          "Only in CSS"
        ],
        "answer": 1
      },
      {
        "question": "Return object from arrow…",
        "options": [
          "() => {a:1}",
          "() => ({a:1})",
          "() => a:1",
          "() => [a:1]"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const add = (a, b) => a + b;\nconst square = x => x * x;\nconst greet = () => 'Hello!';\nconsole.log(add(2, 3), square(4), greet());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "iife",
    "title": "IIFE (Immediately Invoked Function Expression)",
    "track": "javascript",
    "level": "intermediate",
    "order": 38,
    "estimatedMinutes": 30,
    "summary": "An Immediately Invoked Function Expression runs as soon as it is defined. This lesson explains the classic pattern for private scope before let/const block scope and modules.",
    "objectives": [
      "Write an IIFE in both function and arrow forms",
      "Explain why IIFE creates a private scope",
      "Pass arguments into an IIFE for jQuery-style plugins",
      "Compare IIFE to ES modules and block scope today"
    ],
    "whatIs": "### IIFE structure\n\n```javascript\n(function () {\n  const secret = 42;\n  console.log(secret);\n})(); // ← invoking parentheses\n\n// Arrow IIFE\n(() => {\n  console.log('runs immediately');\n})();\n```\n\n### Mental model: one-time private room\n\nThe function runs **once**, right now. Variables inside are **not** global — they die when the function ends (unless closed over by inner functions).\n\n### Classic jQuery pattern\n\n```javascript\n(function ($) {\n  // $ is local alias — safe even if window.jQuery renamed\n  $('#app').hide();\n})(jQuery);\n```\n\n### With return value\n\n```javascript\nconst module = (function () {\n  let count = 0;\n  return {\n    inc() { count++; },\n    get() { return count; },\n  };\n})();\n\nmodule.inc();\nconsole.log(module.get()); // 1 — count is private\n```\n\nModern **ES modules** and **let/const** replaced most IIFE use cases, but you'll still see IIFEs in legacy bundles and linters (avoid global pollution).",
    "whyUse": "- Private variables before modules\n- Avoid polluting global namespace\n- Run setup code once at load time",
    "whenToUse": "**Legacy scripts** without modules. **Bundle wrappers** (old UMD). **Today:** prefer import/export or block-scoped let.",
    "steps": [
      {
        "title": "Basic IIFE",
        "body": "(function(){ const x=1; console.log(x); })();"
      },
      {
        "title": "Verify privacy",
        "body": "Try console.log(x) outside — ReferenceError."
      },
      {
        "title": "Pass argument",
        "body": "(function(msg){ console.log(msg); })('hi');"
      },
      {
        "title": "Return API object",
        "body": "Module pattern with inc/get — only public methods exposed."
      },
      {
        "title": "Compare to block",
        "body": "{ let y=1; } — y not accessible outside block either."
      }
    ],
    "example": "```javascript\nconst counter = (function (start) {\n  let value = start;\n  return {\n    add(n) { value += n; },\n    value() { return value; },\n  };\n})(10);\n\ncounter.add(5);\nconsole.log(counter.value()); // 15\n```",
    "realWorld": "Minified libraries wrapping entire file in (function(){...})();. Old WordPress plugins. Babel helpers occasionally.",
    "commonMistakes": "1. **Missing outer parentheses** — function becomes declaration, not expression\n2. **Forgetting trailing ()** — function defined but never run\n3. **Overusing when modules exist**\n4. **Semicolon before IIFE** — needed after previous statement: ;(function...",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate IIFE (Immediately Invoked Function Expression).\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "IIFE means the function…",
        "options": [
          "Runs later on click",
          "Runs immediately",
          "Never runs",
          "Exports default"
        ],
        "answer": 1
      },
      {
        "question": "Variables inside IIFE are…",
        "options": [
          "Always global",
          "Private to that function",
          "On window only",
          "Shared across files"
        ],
        "answer": 1
      },
      {
        "question": "Modern alternative to IIFE modules is…",
        "options": [
          "var only",
          "ES modules import/export",
          "alert()",
          "goto"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "(function() {\n  const secret = 'private';\n  console.log('IIFE runs immediately');\n})();\n// Creates private scope before modules existed\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "arguments-object",
    "title": "The arguments Object",
    "track": "javascript",
    "level": "intermediate",
    "order": 39,
    "estimatedMinutes": 32,
    "summary": "Inside non-arrow functions, arguments is an array-like object holding all call parameters. This lesson covers legacy patterns, conversion to real arrays, and why rest parameters replaced it.",
    "objectives": [
      "Access arguments in a regular function",
      "Convert arguments to a real array",
      "Contrast arguments with rest parameters (...args)",
      "Explain why arrow functions have no arguments object"
    ],
    "whatIs": "### The arguments object\n\n```javascript\nfunction sum() {\n  console.log(arguments); // { '0': 1, '1': 2, length: 2 }\n  let total = 0;\n  for (let i = 0; i < arguments.length; i++) {\n    total += arguments[i];\n  }\n  return total;\n}\n\nsum(1, 2, 3); // 6\n```\n\n| Feature | arguments | Rest (...args) |\n|---------|-----------|----------------|\n| Available in | Regular functions | Any function with ... |\n| Is real Array? | No (array-like) | Yes |\n| Arrow functions | No | Yes (rest only) |\n| Named params + extras | Yes | Yes, cleaner |\n\n```javascript\n// Modern replacement\nfunction sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\n\n// Convert legacy arguments\nfunction legacy() {\n  const args = Array.from(arguments);\n  // or [...arguments]\n}\n```\n\n**Arrow functions** do not have their own `arguments` — they inherit from enclosing scope if any.",
    "whyUse": "Read old codebases. Understand libraries written pre-ES6. Debug when rest params weren't used.",
    "whenToUse": "**Never in new code** — use rest parameters. **Reading** legacy utilities that loop arguments.",
    "steps": [
      {
        "title": "Log arguments",
        "body": "function f(a,b){ console.log(arguments); } f(1,2,3)"
      },
      {
        "title": "Length property",
        "body": "arguments.length — count all passed args."
      },
      {
        "title": "Array.from",
        "body": "const arr = Array.from(arguments);"
      },
      {
        "title": "Rest rewrite",
        "body": "function f(a, ...rest) — rest is real array."
      },
      {
        "title": "Arrow trap",
        "body": "const f = () => arguments — ReferenceError in strict module."
      }
    ],
    "example": "```javascript\nfunction maxOf() {\n  const nums = Array.from(arguments);\n  return Math.max(...nums);\n}\n\nconsole.log(maxOf(3, 9, 1)); // 9\n\nfunction maxModern(...nums) {\n  return Math.max(...nums);\n}\n```",
    "realWorld": "jQuery internals, old MDN examples, Stack Overflow answers pre-2015. Linters flag arguments in favor of rest.",
    "commonMistakes": "1. **arguments.map** — doesn't exist; convert first\n2. **Assuming arguments in arrows**\n3. **Mixing named param and arguments inconsistently**\n4. **Strict mode + arguments aliasing** — non-simple params don't link to arguments",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand The arguments Object by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the The arguments Object example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to The arguments Object: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain The arguments Object to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "arguments is a…",
        "options": [
          "Real Array",
          "Array-like object",
          "Promise",
          "Map"
        ],
        "answer": 1
      },
      {
        "question": "Arrow functions and arguments…",
        "options": [
          "Always have arguments",
          "Do not have own arguments",
          "Require arguments",
          "Throw on call"
        ],
        "answer": 1
      },
      {
        "question": "Modern replacement is…",
        "options": [
          "...rest parameters",
          "var args",
          "prompt()",
          "delete"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function sum() {\n  let total = 0;\n  for (let i = 0; i < arguments.length; i++) {\n    total += arguments[i];\n  }\n  return total;\n}\nconsole.log(sum(1, 2, 3, 4)); // 10\n// Prefer rest params: function sum(...nums)\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "built-in-functions",
    "title": "JavaScript Built-in Functions",
    "track": "javascript",
    "level": "intermediate",
    "order": 40,
    "estimatedMinutes": 36,
    "summary": "JavaScript ships hundreds of built-in functions on globals, Object, Array, String, Math, and more. This lesson maps the landscape so you know what exists before reinventing it.",
    "objectives": [
      "Navigate built-ins on Math, Array, String, and Object",
      "Use parseInt, parseFloat, isNaN, and Number methods correctly",
      "Choose Array methods vs manual loops",
      "Reference MDN for any built-in signature"
    ],
    "whatIs": "### Categories of built-ins\n\n| Category | Examples | Purpose |\n|----------|----------|---------|\n| **Math** | abs, floor, random, max | Numbers |\n| **Array** | map, filter, reduce, find | Collections |\n| **String** | slice, includes, trim, split | Text |\n| **Object** | keys, assign, freeze | Objects |\n| **Number** | isNaN, isInteger, parseFloat | Validation |\n| **JSON** | parse, stringify | Serialization |\n| **Global** | parseInt, encodeURI, setTimeout | Utilities |\n\n```javascript\nMath.max(1, 5, 3);           // 5\n[1, 2, 3].includes(2);       // true\n'  hello  '.trim();           // 'hello'\nNumber.isNaN(NaN);             // true — prefer over isNaN\nparseInt('42px', 10);          // 42 — always pass radix 10\n```\n\n### Mental model: standard library\n\nJavaScript is not just syntax — the **runtime library** is your toolbox. Before writing a loop, ask: does Array already have a method?\n\n```javascript\nconst users = [{ id: 1, active: true }, { id: 2, active: false }];\nconst activeIds = users.filter(u => u.active).map(u => u.id);\n```",
    "whyUse": "Less code, fewer bugs, optimized native implementations. Interview and code-review expectation.",
    "whenToUse": "**Always check built-ins first.** Custom utils only when composition is awkward or domain-specific.",
    "steps": [
      {
        "title": "Math basics",
        "body": "Math.floor, ceil, round, random — try each."
      },
      {
        "title": "Array trinity",
        "body": "map transforms, filter selects, reduce accumulates."
      },
      {
        "title": "String search",
        "body": "includes, startsWith, indexOf — pick by use case."
      },
      {
        "title": "Number parsing",
        "body": "parseInt('08', 10), Number('3.14'), Number.isFinite."
      },
      {
        "title": "MDN habit",
        "body": "Pick one unknown method — read MDN page top to bottom."
      }
    ],
    "example": "```javascript\nconst prices = ['19.99', 'free', '5.50', ''];\n\nconst numbers = prices\n  .map(p => parseFloat(p))\n  .filter(n => Number.isFinite(n));\n\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total.toFixed(2));\n```",
    "realWorld": "Every production codebase chains map/filter. Linters suggest Number.isNaN over isNaN. Date, Intl, structuredClone expand the library further.",
    "commonMistakes": "1. **parseInt without radix** — octal legacy bugs\n2. **isNaN('hello')** — false; use Number.isNaN after coercion\n3. **Reimplementing find/filter manually**\n4. **Mutating during map** — return new values instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate JavaScript Built-in Functions.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Number.isNaN(NaN) is…",
        "options": [
          "false",
          "true",
          "NaN",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "parseInt('42px', 10) is…",
        "options": [
          "NaN",
          "42",
          "0",
          "'42px'"
        ],
        "answer": 1
      },
      {
        "question": "[1,2,3].reduce((a,b)=>a+b,0) is…",
        "options": [
          "6",
          "3",
          "[1,2,3]",
          "0"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(parseInt('42px'));     // 42\nconsole.log(parseFloat('3.14'));   // 3.14\nconsole.log(isNaN('hello'));       // true\nconsole.log(isFinite(100));        // true\nconsole.log(encodeURI('hello world'));\nconsole.log(decodeURI('hello%20world'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "js-specials",
    "title": "JavaScript Specials",
    "track": "javascript",
    "level": "base",
    "order": 41,
    "estimatedMinutes": 34,
    "summary": "JavaScript has unique rules: automatic semicolon insertion, truthy/falsy values, null vs undefined, and the typeof null bug. This lesson collects the specials that trip up every developer once.",
    "objectives": [
      "List major truthy and falsy values",
      "Explain null vs undefined and when each appears",
      "Describe automatic semicolon insertion (ASI) basics",
      "Recognize special typeof and comparison cases"
    ],
    "whatIs": "### Falsy values (only 8)\n\n`false`, `0`, `''`, `null`, `undefined`, `NaN`, `document.all` (legacy), `0n` (BigInt zero)\n\n**Everything else is truthy** — including `'0'`, `'false'`, `[]`, `{}`.\n\n### null vs undefined\n\n| | null | undefined |\n|---|------|-----------|\n| Meaning | intentional absence | not assigned / missing |\n| typeof | 'object' (bug) | 'undefined' |\n| Default param | — | missing arg → undefined |\n\n```javascript\nlet x;\nconsole.log(x); // undefined\n\nconst user = { name: 'Ada' };\nconsole.log(user.age); // undefined — property missing\n\nconst selected = null; // explicitly no selection\n```\n\n### ASI (Automatic Semicolon Insertion)\n\n```javascript\nreturn\n  { ok: true }; // returns undefined! ASI after return\n\n// fix:\nreturn { ok: true };\n```\n\nLine breaks can trigger semicolons in limited cases — **don't rely on ASI**; use explicit semicolons or format with Prettier.",
    "whyUse": "Avoid silent bugs in conditionals and returns. Read minified code behavior. Pass interviews and code review.",
    "whenToUse": "**?? and ||** for defaults — know falsy traps. **=== null** when you mean null only. **Prettier** for ASI safety.",
    "steps": [
      {
        "title": "Truthy traps",
        "body": "if ('0') and if ([]) — both run body."
      },
      {
        "title": "null vs undefined",
        "body": "Declare let a; log a. const b=null; compare intent."
      },
      {
        "title": "Return ASI",
        "body": "See broken return example — format on one line."
      },
      {
        "title": "typeof specials",
        "body": "typeof null, typeof NaN (number!), typeof undeclared (error in module)."
      },
      {
        "title": "Default params",
        "body": "function f(x=10) — undefined triggers default, null does not."
      }
    ],
    "example": "```javascript\nfunction pickLabel(value) {\n  if (value === null) return 'None selected';\n  if (value === undefined) return 'Loading…';\n  return String(value);\n}\n\nconsole.log(pickLabel(0));        // '0' — 0 is valid\nconsole.log(pickLabel(null));     // 'None selected'\nconsole.log(pickLabel(undefined)); // 'Loading…'\n```",
    "realWorld": "API fields null when cleared, undefined when omitted in JSON. Form values '' vs null. React optional props undefined.",
    "commonMistakes": "1. **if (value)** treating 0 and '' as missing\n2. **return newline ASI bug**\n3. **== null** idioms without understanding\n4. **Confusing undefined property with null assignment**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for JavaScript Specials.\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "Which is falsy?",
        "options": [
          "'0'",
          "[]",
          "0",
          "{}"
        ],
        "answer": 2
      },
      {
        "question": "typeof null is…",
        "options": [
          "'null'",
          "'object'",
          "'undefined'",
          "'number'"
        ],
        "answer": 1
      },
      {
        "question": "undefined means…",
        "options": [
          "Intentional empty",
          "Not assigned or missing",
          "Same as null always",
          "Error type"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// JavaScript Specials\nconsole.log(\"JavaScript Specials — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "debugging-browser",
    "title": "Debugging in the Browser",
    "track": "javascript",
    "level": "intermediate",
    "order": 42,
    "estimatedMinutes": 38,
    "summary": "Browser DevTools let you pause execution, inspect variables, and trace network calls. This lesson builds a repeatable debugging workflow beyond console.log.",
    "objectives": [
      "Set breakpoints and step through code in DevTools",
      "Use console methods: log, table, warn, error, trace",
      "Inspect Scope, Call Stack, and Watch expressions",
      "Debug fetch failures in the Network tab"
    ],
    "whatIs": "### DevTools debugging workflow\n\n| Tool | Use for |\n|------|---------|\n| **Sources** | Breakpoints, step over/into, watch |\n| **Console** | Log output, run expressions live |\n| **Network** | Failed requests, slow APIs, payloads |\n| **Elements** | DOM state, event listeners |\n\n```javascript\nfunction calculateTotal(items) {\n  debugger; // pauses here if DevTools open\n  let total = 0;\n  for (const item of items) {\n    total += item.price * item.qty; // breakpoint on this line\n  }\n  return total;\n}\n```\n\n### Console beyond log\n\n```javascript\nconsole.table([{ id: 1, name: 'Ada' }, { id: 2, name: 'Lin' }]);\nconsole.time('fetch');\n// await fetch(...)\nconsole.timeEnd('fetch');\nconsole.trace('How did I get here?');\n```\n\n### Mental model: time travel at a breakpoint\n\nWhen paused, the **Call Stack** shows how you arrived. **Scope** shows local variables *right now*. Change a variable in console and resume — see effect.",
    "whyUse": "Find bugs faster than random logs. Understand async and event flows. Required skill for any frontend job.",
    "whenToUse": "**Any** bug that reproduces in browser. **Network tab** for 404/CORS/500. **Breakpoints** over logging spam in loops.",
    "steps": [
      {
        "title": "Open DevTools",
        "body": "F12 or Cmd+Option+I — dock to bottom or side."
      },
      {
        "title": "Set breakpoint",
        "body": "Click line number in Sources — reload page."
      },
      {
        "title": "Step controls",
        "body": "Resume, step over (F10), step into (F11)."
      },
      {
        "title": "Console table",
        "body": "console.table(arrayOfObjects) for readable data."
      },
      {
        "title": "Network inspect",
        "body": "Filter Fetch/XHR — click failed request — Preview/Response."
      }
    ],
    "example": "```javascript\nfunction processUsers(users) {\n  const enriched = users.map((user, index) => {\n    if (!user.email) {\n      console.warn('Missing email at index', index, user);\n      return null;\n    }\n    return { ...user, domain: user.email.split('@')[1] };\n  });\n  console.table(enriched.filter(Boolean));\n  return enriched;\n}\n```",
    "realWorld": "Every React/Vue bug hunt. Stripe checkout failing — Network shows 402. Infinite loop — pause debugger, see call stack.",
    "commonMistakes": "1. **console.log objects that mutate later**\n2. **Ignoring Network for 'fetch failed'**\n3. **Breakpoints in minified code without source maps**\n4. **Leaving debugger statements in production commits**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Debugging in the Browser by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Debugging in the Browser example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Debugging in the Browser: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Debugging in the Browser to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "debugger statement…",
        "options": [
          "Deletes code",
          "Pauses if DevTools open",
          "Fixes bugs",
          "Compiles TS"
        ],
        "answer": 1
      },
      {
        "question": "Network tab helps debug…",
        "options": [
          "CSS colors only",
          "HTTP requests",
          "Git history",
          "npm install"
        ],
        "answer": 1
      },
      {
        "question": "console.table is best for…",
        "options": [
          "Single number",
          "Array of objects",
          "Binary files",
          "DOM nodes only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let x = 10;\ndebugger; // Pauses here in DevTools\nconsole.log(x * 2);\nconsole.table([{a:1},{a:2}]);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "performance-debugging",
    "title": "Performance Issues & Profiling",
    "track": "javascript",
    "level": "intermediate",
    "order": 43,
    "estimatedMinutes": 40,
    "summary": "Performance debugging finds why pages feel slow — long tasks, layout thrashing, memory leaks. This lesson introduces Performance panel, Lighthouse, and practical measurement habits.",
    "objectives": [
      "Record a Performance profile and identify long tasks",
      "Use console.time and performance.now for micro-benchmarks",
      "Recognize layout thrashing and excessive re-renders",
      "Apply Lighthouse audits for actionable scores"
    ],
    "whatIs": "### Measurement first\n\n| Tool | Measures |\n|------|----------|\n| **Performance panel** | CPU flame chart, long tasks, frames |\n| **Lighthouse** | Load time, CLS, TBT, suggestions |\n| **performance.now()** | High-resolution timestamps |\n| **Memory panel** | Heap snapshots, detached DOM nodes |\n\n```javascript\nconst t0 = performance.now();\nheavyWork();\nconst t1 = performance.now();\nconsole.log(`heavyWork took ${(t1 - t0).toFixed(2)} ms`);\n```\n\n### Long task mental model\n\nMain thread busy > **50ms** → user feels jank. Scroll, click, paint wait in queue.\n\n```javascript\n// Bad: read/write layout interleaved\nels.forEach(el => {\n  const h = el.offsetHeight; // forces layout\n  el.style.height = h + 10 + 'px'; // invalidates layout\n});\n\n// Better: batch reads, then batch writes\nconst heights = els.map(el => el.offsetHeight);\nels.forEach((el, i) => { el.style.height = heights[i] + 10 + 'px'; });\n```\n\n### Lighthouse workflow\n\nRun audit → fix highest-impact items (large images, unused JS, render-blocking CSS) → re-run.",
    "whyUse": "Users leave slow sites. Core Web Vitals affect SEO. Expensive loops cost battery on mobile.",
    "whenToUse": "**Before** optimizing — profile first. **Lighthouse** on staging. **Performance panel** when scroll stutters.",
    "steps": [
      {
        "title": "performance.now",
        "body": "Wrap a loop — log duration."
      },
      {
        "title": "Record profile",
        "body": "Performance → Record → interact → Stop — find yellow long tasks."
      },
      {
        "title": "Lighthouse run",
        "body": "Generate report — note LCP and Total Blocking Time."
      },
      {
        "title": "Layout thrash demo",
        "body": "Compare interleaved read/write vs batched."
      },
      {
        "title": "Fix one thing",
        "body": "Pick top Lighthouse suggestion — implement — re-score."
      }
    ],
    "example": "```javascript\nfunction timeIt(label, fn) {\n  const start = performance.now();\n  const result = fn();\n  const ms = performance.now() - start;\n  console.log(`${label}: ${ms.toFixed(2)}ms`);\n  return result;\n}\n\ntimeIt('sort 10k', () => {\n  const arr = Array.from({ length: 10000 }, () => Math.random());\n  arr.sort((a, b) => a - b);\n});\n```",
    "realWorld": "E-commerce cart lag. Dashboard with 10k DOM nodes. React DevTools Profiler + Chrome Performance together.",
    "commonMistakes": "1. **Optimizing without measuring**\n2. **Micro-optimizing loops while LCP is a 4MB hero image**\n3. **console.time in production hot paths**\n4. **Ignoring mobile throttling in Lighthouse**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Performance Issues & Profiling.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "Long tasks block the…",
        "options": [
          "GPU only",
          "Main thread",
          "DNS server",
          "Database"
        ],
        "answer": 1
      },
      {
        "question": "performance.now() returns…",
        "options": [
          "Seconds since 1970 only",
          "High-res milliseconds",
          "FPS count",
          "Memory bytes"
        ],
        "answer": 1
      },
      {
        "question": "Profile BEFORE optimizing because…",
        "options": [
          "Guessing is faster",
          "Data shows real bottleneck",
          "Lighthouse is decorative",
          "Logs replace profiling"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.time('loop');\nfor (let i = 0; i < 1e6; i++) {}\nconsole.timeEnd('loop');\n// Performance tab: record, find slow functions\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "coding-style",
    "title": "Coding Style",
    "track": "javascript",
    "level": "intermediate",
    "order": 44,
    "estimatedMinutes": 30,
    "summary": "Coding style is how teams keep JavaScript readable and consistent. This lesson covers naming, line length, structure, and why linters enforce rules automatically.",
    "objectives": [
      "Apply consistent naming for variables, functions, and constants",
      "Structure files with clear top-to-bottom flow",
      "Configure ESLint and Prettier for team consistency",
      "Balance brevity with readability"
    ],
    "whatIs": "### Style pillars\n\n| Area | Convention (common) |\n|------|---------------------|\n| Variables | camelCase: `userName` |\n| Constants | UPPER_SNAKE or camelCase |\n| Functions | verb first: `getUser`, `handleClick` |\n| Classes | PascalCase: `UserService` |\n| Files | kebab-case or camelCase per project |\n\n```javascript\n// Readable structure\nconst MAX_RETRIES = 3;\n\nfunction fetchWithRetry(url, retries = MAX_RETRIES) {\n  return attempt(url, retries);\n}\n\nasync function attempt(url, left) {\n  try {\n    return await fetch(url);\n  } catch (err) {\n    if (left <= 1) throw err;\n    return attempt(url, left - 1);\n  }\n}\n```\n\n### Mental model: code is communication\n\nYou write once; teammates read many times. **Vertical rhythm**: imports → constants → main logic → exports.\n\n### Automated style\n\n**Prettier** formats spacing. **ESLint** catches bugs and style rules. Don't debate tabs in PRs — let tools decide.",
    "whyUse": "Faster reviews. Fewer nit comments. Onboarding speed. Fewer bugs from inconsistent patterns.",
    "whenToUse": "**Every** team project — commit .eslintrc + .prettierrc day one. **Solo** — still worth it for future you.",
    "steps": [
      {
        "title": "Naming pass",
        "body": "Rename vague d, temp, data to domain names."
      },
      {
        "title": "Function size",
        "body": "If >30 lines, extract named helper."
      },
      {
        "title": "Early return",
        "body": "Guard clauses at top reduce nesting."
      },
      {
        "title": "Run Prettier",
        "body": "Format file — observe consistent quotes and width."
      },
      {
        "title": "ESLint fix",
        "body": "npx eslint --fix src/ — review auto-fixes."
      }
    ],
    "example": "```javascript\n// Before style pass\nfunction x(a,b){if(a){if(b){return a+b}else{return a}}return 0}\n\n// After\nfunction sumIfBothPresent(first, second) {\n  if (!first) return 0;\n  if (!second) return first;\n  return first + second;\n}\n```",
    "realWorld": "Airbnb style guide historically influential. Google JS guide. Every OSS repo has CI lint step.",
    "commonMistakes": "1. **Cryptic abbreviations** — ctx ok in scope; xjk no\n2. **Inconsistent quote style in one file**\n3. **Fighting formatter in PRs**\n4. **Clever one-liners** that need comments to explain",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Coding Style by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Coding Style example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Coding Style: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Coding Style to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "camelCase example is…",
        "options": [
          "user_name",
          "userName",
          "USERNAME",
          "user-name"
        ],
        "answer": 1
      },
      {
        "question": "Prettier mainly handles…",
        "options": [
          "Automatic formatting",
          "Deploy to prod",
          "Database migrations",
          "DNS"
        ],
        "answer": 0
      },
      {
        "question": "Functions should often start with…",
        "options": [
          "A noun only",
          "A verb describing action",
          "A number",
          "Special char"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Coding Style\nconsole.log(\"Coding Style — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "comments",
    "title": "Comments",
    "track": "javascript",
    "level": "intermediate",
    "order": 45,
    "estimatedMinutes": 28,
    "summary": "Comments explain why code exists, not what each line does. This lesson teaches JSDoc, TODO markers, and when silence (good naming) beats commentary.",
    "objectives": [
      "Write comments that explain why, not what",
      "Document public APIs with JSDoc",
      "Use TODO and FIXME responsibly with tickets",
      "Remove obsolete comments during refactors"
    ],
    "whatIs": "### Comment types\n\n| Form | Use |\n|------|-----|\n| `// line` | Short note above tricky line |\n| `/* block */` | Multi-line or section headers |\n| `/** JSDoc */` | Function types, IDE tooltips |\n\n```javascript\n// BAD: increments i\ni++;\n\n// GOOD: wrap index — canvas is toroidal for game board\ni = (i + 1) % width;\n\n/**\n * Fetch user profile by id.\n * @param {string} userId\n * @returns {Promise<{ id: string, name: string }>}\n */\nasync function getUser(userId) {\n  const res = await fetch(`/api/users/${userId}`);\n  return res.json();\n}\n```\n\n### Mental model: comments rot\n\nCode changes; comments often don't. **Incorrect comment < no comment.** Prefer renaming `calculateTaxInclusive` over commenting a vague `calc`.\n\n```javascript\n// TODO(DEV-123): replace with WebSocket when API ships\nconst pollInterval = setInterval(fetchStatus, 5000);\n```",
    "whyUse": "Onboarding, IDE hints, legal/license headers, explaining non-obvious business rules.",
    "whenToUse": "**Why** something surprising. **JSDoc** on library exports. **Avoid** narrating obvious loops.",
    "steps": [
      {
        "title": "Delete noise",
        "body": "Remove comments that repeat the code."
      },
      {
        "title": "Add why",
        "body": "One business rule comment where code looks wrong intentionally."
      },
      {
        "title": "JSDoc one function",
        "body": "@param @returns — hover in VS Code."
      },
      {
        "title": "TODO with ticket",
        "body": "TODO(JIRA-42): ... — searchable."
      },
      {
        "title": "License header",
        "body": "See if project needs copyright block at file top."
      }
    ],
    "example": "```javascript\n/**\n * Round to 2 decimal places for currency display.\n * We use this instead of toFixed for negative numbers in legacy reports.\n */\nfunction roundMoney(amount) {\n  return Math.round(amount * 100) / 100;\n}\n```",
    "realWorld": "TypeScript reduces JSDoc need. OpenAPI replaces hand docs for REST. CHANGELOG comments for public libs.",
    "commonMistakes": "1. **Commented-out dead code** — delete; git remembers\n2. **War story paragraphs** — link to doc instead\n3. **Wrong JSDoc types** — misleads IDE\n4. **Sarcastic comments in production**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Comments by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Comments example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Comments: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Comments to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Best comments explain…",
        "options": [
          "Every variable name",
          "Why code exists",
          "How to install npm",
          "Git history"
        ],
        "answer": 1
      },
      {
        "question": "JSDoc helps…",
        "options": [
          "IDE tooltips and docs",
          "Compile to Java",
          "Replace tests",
          "Minify code"
        ],
        "answer": 0
      },
      {
        "question": "TODO should ideally include…",
        "options": [
          "Your lunch order",
          "Ticket or issue reference",
          "Random emoji only",
          "Nothing"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Good: explains WHY\nlet tax = price * 0.2; // 20% VAT\n/* API response handler */\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "ninja-code",
    "title": "Ninja Code (Anti-patterns)",
    "track": "javascript",
    "level": "intermediate",
    "order": 46,
    "estimatedMinutes": 30,
    "summary": "Ninja code uses clever tricks that impress in golf contests but harm real projects. This lesson shows famous patterns so you recognize and refactor them.",
    "objectives": [
      "Identify ninja patterns: bitwise hacks, comma operator, implicit coercion",
      "Explain why readability beats cleverness in teams",
      "Refactor ninja one-liners into clear code",
      "Know when a trick is acceptable in perf-critical inner loops"
    ],
    "whatIs": "### Famous ninja moves (don't do this at work)\n\n```javascript\n// Comma operator — runs both, returns last\nlet x = (console.log('hi'), 42);\n\n// Double tilde — old truncate trick\n~~3.7; // 3 — use Math.trunc\n\n// Implicit coercion soup\n[] + []; // ''\n[] + {}; // '[object Object]'\n{} + []; // 0 (statement vs expression!)\n\n// Yoda condition (sometimes in linters)\nif (42 === x) { /* prevents accidental = */ }\n```\n\n### Mental model: clever vs clear\n\n| Ninja | Clear |\n|-------|-------|\n| `~~n` | `Math.trunc(n)` |\n| `a & 1` for odd | `n % 2 !== 0` |\n| `!!x` | `Boolean(x)` |\n| `fn.call(null)` hacks | named params |\n\n```javascript\n// Ninja\nconst r=~~(Math.random()*n);\n\n// Professional\nconst r = Math.floor(Math.random() * n);\n```\n\nCode golf and interview brain-teasers != maintainable software.",
    "whyUse": "Recognize legacy tricks in old code. Avoid writing new ones. Pass reviews that reject cleverness.",
    "whenToUse": "**Never** in team app code by default. **Maybe** documented micro-optimization after profiling proves need.",
    "steps": [
      {
        "title": "Comma operator",
        "body": "Run (1,2,3) in console — returns 3."
      },
      {
        "title": "Coercion weirdness",
        "body": "Try []+{}, {}+[] — understand expression context."
      },
      {
        "title": "Refactor ~~",
        "body": "Replace with Math.trunc in sample."
      },
      {
        "title": "Readability test",
        "body": "Show snippet to teammate — can they explain in 10s?"
      },
      {
        "title": "ESLint no-nested-ternary",
        "body": "Enable opinionated rules that ban ninja."
      }
    ],
    "example": "```javascript\n// Legacy ninja\nfunction isOdd(n) { return n & 1; }\n\n// Clear replacement\nfunction isOdd(n) {\n  return n % 2 !== 0;\n}\n```",
    "realWorld": "Minified bundles look like ninja — don't copy style. Old Stack Overflow answers. Code review 'nit: please simplify'.",
    "commonMistakes": "1. **Copying minified patterns into source**\n2. **Bitwise for odd/even without comment**\n3. **Nested ternaries 4 levels deep**\n4. **Using tricks to avoid 'looking junior'**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Ninja Code (Anti-patterns) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Ninja Code (Anti-patterns) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Ninja Code (Anti-patterns): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Ninja Code (Anti-patterns) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Ninja code prioritizes…",
        "options": [
          "Cleverness over clarity",
          "Team readability",
          "Documentation",
          "Tests"
        ],
        "answer": 0
      },
      {
        "question": "~~3.7 truncates to…",
        "options": [
          "3",
          "4",
          "3.7",
          "NaN"
        ],
        "answer": 0
      },
      {
        "question": "In production code prefer…",
        "options": [
          "Math.floor over obscure tricks",
          "Comma operator chains",
          "Implicit coercion",
          "No names"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Ninja Code (Anti-patterns)\nconsole.log(\"Ninja Code (Anti-patterns) — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "automated-testing-mocha",
    "title": "Automated Testing with Mocha",
    "track": "javascript",
    "level": "intermediate",
    "order": 47,
    "estimatedMinutes": 40,
    "summary": "Automated tests run code expectations without manual clicking. This lesson introduces Mocha, Chai, and the describe/it structure for unit tests in JavaScript.",
    "objectives": [
      "Write describe/it test blocks with Mocha",
      "Assert with Chai expect and should syntax",
      "Structure tests: arrange, act, assert",
      "Run npm test and interpret pass/fail output"
    ],
    "whatIs": "### Test anatomy\n\n```javascript\nimport { expect } from 'chai';\nimport { add, divide } from './math.js';\n\ndescribe('math', () => {\n  describe('add', () => {\n    it('adds two positive numbers', () => {\n      expect(add(2, 3)).to.equal(5);\n    });\n\n    it('handles zero', () => {\n      expect(add(0, 0)).to.equal(0);\n    });\n  });\n\n  describe('divide', () => {\n    it('throws on divide by zero', () => {\n      expect(() => divide(1, 0)).to.throw('Division by zero');\n    });\n  });\n});\n```\n\n### AAA pattern\n\n| Step | Meaning |\n|------|---------|\n| **Arrange** | Set up inputs |\n| **Act** | Call function |\n| **Assert** | expect result |\n\n```bash\nnpm test\n# Mocha finds test/**/*.test.js\n```\n\n### Mental model: executable specification\n\nTests document expected behavior. When refactor breaks behavior, **red test** catches it before users do.",
    "whyUse": "Regression safety. Refactor confidence. Living documentation. CI blocks broken merges.",
    "whenToUse": "**Pure functions** first. **API handlers** with mocks. **E2E** (Playwright) for critical user flows — separate layer.",
    "steps": [
      {
        "title": "Install stack",
        "body": "npm i -D mocha chai — add test script."
      },
      {
        "title": "First passing test",
        "body": "expect(true).to.be.true — green baseline."
      },
      {
        "title": "Test real function",
        "body": "Import sum — expect(sum(1,2)).to.equal(3)."
      },
      {
        "title": "Failure on purpose",
        "body": "Wrong expected value — read Mocha diff output."
      },
      {
        "title": "AAA refactor",
        "body": "Separate arrange/act/assert with blank lines."
      }
    ],
    "example": "```javascript\n// math.js\nexport function clamp(n, min, max) {\n  return Math.min(max, Math.max(min, n));\n}\n\n// math.test.js\nimport { expect } from 'chai';\nimport { clamp } from './math.js';\n\ndescribe('clamp', () => {\n  it('keeps value in range', () => {\n    expect(clamp(5, 0, 10)).to.equal(5);\n    expect(clamp(-1, 0, 10)).to.equal(0);\n    expect(clamp(99, 0, 10)).to.equal(10);\n  });\n});\n```",
    "realWorld": "Jest in React projects (similar API). Vitest for Vite. GitHub Actions runs npm test on every PR.",
    "commonMistakes": "1. **Testing implementation details** — test public behavior\n2. **No assert** — test always passes vacuously\n3. **Flaky async without await**\n4. **One giant test file** — group with describe",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for Automated Testing with Mocha.\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "describe/it comes from…",
        "options": [
          "Mocha test structure",
          "CSS framework",
          "HTML5",
          "Git"
        ],
        "answer": 0
      },
      {
        "question": "expect(x).to.equal(5) is…",
        "options": [
          "An assertion",
          "A loop",
          "A import",
          "A CSS rule"
        ],
        "answer": 0
      },
      {
        "question": "AAA stands for…",
        "options": [
          "Arrange Act Assert",
          "Always Assert All",
          "Array And Apply",
          "Async Await API"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Automated Testing with Mocha\nconsole.log(\"Automated Testing with Mocha — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "polyfills-transpilers",
    "title": "Polyfills and Transpilers",
    "track": "javascript",
    "level": "intermediate",
    "order": 48,
    "estimatedMinutes": 42,
    "summary": "Polyfills add missing APIs to old browsers; transpilers (Babel) convert modern syntax to older JS. This lesson explains the build pipeline that makes ES2024 code run everywhere.",
    "objectives": [
      "Define polyfill vs transpilation",
      "Read a typical Babel + core-js setup",
      "Understand browserslist targets",
      "Know what runs at build time vs runtime"
    ],
    "whatIs": "### Two compatibility tools\n\n| Tool | Fixes | Example |\n|------|-------|---------|\n| **Transpiler** | Syntax | `const`, arrows, async/await → ES5 |\n| **Polyfill** | Missing APIs | `Promise`, `Array.prototype.at` |\n\n```javascript\n// You write (modern):\nconst nums = [1, 2, 3];\nconst last = nums.at(-1);\n\n// Babel might output (older syntax):\nvar nums = [1, 2, 3];\nvar last = nums[nums.length - 1];\n\n// Polyfill adds .at if missing:\nif (!Array.prototype.at) {\n  Array.prototype.at = function (index) { /* ... */ };\n}\n```\n\n### Build pipeline mental model\n\n```text\nSource (.tsx, ES2024)\n  → Babel (syntax downlevel)\n  → Bundler (Vite/Webpack — tree-shake polyfills)\n  → Bundle sent to browser\n```\n\n### browserslist\n\n```json\n\"browserslist\": [\">0.2%\", \"not dead\"]\n```\n\nBabel uses this to decide **how much** to transform. **core-js** imports add only needed polyfills.",
    "whyUse": "Ship modern DX while supporting contract-required browsers. Use new syntax without waiting years.",
    "whenToUse": "**Always** in apps targeting varied browsers. **Libraries** ship untranspiled ESM + document minimum environment.",
    "steps": [
      {
        "title": "Identify syntax vs API",
        "body": "async/await = transpile; structuredClone = polyfill."
      },
      {
        "title": "Read babel.config",
        "body": "Find @babel/preset-env and core-js usage."
      },
      {
        "title": "browserslist effect",
        "body": "Change target — observe bundle size difference."
      },
      {
        "title": "Vite esbuild layer",
        "body": "Dev uses esbuild; production may use Babel for targets."
      },
      {
        "title": "Check caniuse",
        "body": "Look up one API — decide polyfill need."
      }
    ],
    "example": "```javascript\n// babel.config.cjs (typical preset-env)\n// presets: [['@babel/preset-env', { useBuiltIns: 'usage', corejs: 3 }]]\n\n// Your code — Babel injects only needed polyfills per file:\nasync function load() {\n  const data = await fetch('/api').then(r => r.json());\n  return Object.hasOwn(data, 'id') ? data : null;\n}\n```",
    "realWorld": "Create React App, Next.js, Vite all transpile. Airbnb supporting older mobile WebViews. npm package 'core-js'.",
    "commonMistakes": "1. **Importing entire core-js** — bloats bundle; use preset usage\n2. **Transpiling node_modules** unnecessarily\n3. **Assuming TypeScript compiles polyfills** — TS strips types only\n4. **Shipping different syntax to unsupported browsers without checking**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Polyfills and Transpilers by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Polyfills and Transpilers example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Polyfills and Transpilers: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Polyfills and Transpilers to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Transpiler converts…",
        "options": [
          "Syntax to older syntax",
          "PNG to JPG",
          "SQL to HTML",
          "CSS to SCSS"
        ],
        "answer": 0
      },
      {
        "question": "Polyfill provides…",
        "options": [
          "Missing runtime API",
          "Faster CPU",
          "Git hooks",
          "CSS variables only"
        ],
        "answer": 0
      },
      {
        "question": "browserslist tells tools…",
        "options": [
          "Which browsers to support",
          "Font sizes",
          "Tab width",
          "Git branch"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Polyfills and Transpilers\nconsole.log(\"Polyfills and Transpilers — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "objects-basics",
    "title": "Objects: The Basics",
    "track": "javascript",
    "level": "base",
    "order": 49,
    "estimatedMinutes": 34,
    "summary": "Objects store named properties — the shape of users, products, and API JSON. This lesson teaches creation, access, mutation, and methods.",
    "objectives": [
      "Create objects with literal syntax",
      "Access properties with dot and bracket notation",
      "Add and update properties dynamically",
      "Define methods as function properties"
    ],
    "whatIs": "### Object literal\n\n```javascript\nconst user = {\n  name: 'Alice',\n  age: 25,\n  isAdmin: false,\n  greet() {\n    return 'Hi, ' + this.name;\n  },\n};\n```\n\n**Key-value pairs** — keys are strings (or symbols). Values any type.\n\n### Access\n\n```javascript\nuser.name;        // dot — when key is valid identifier\nuser['age'];      // bracket — dynamic keys\nconst field = 'name';\nuser[field];      // 'Alice'\n```\n\n### Mutation\n\n```javascript\nuser.email = 'a@test.com';  // add\nuser.age = 26;              // update\ndelete user.isAdmin;        // remove (rare)\n```\n\nObjects are **mutable** — const prevents reassigning variable, not changing properties.",
    "whyUse": "Model entities. JSON APIs are objects. Config, settings, grouped data.",
    "whenToUse": "**Object** when named fields. **Map** when keys aren't strings or need order. **Array** when ordered list.",
    "steps": [
      {
        "title": "Create and log",
        "body": "const product = { name, price, inStock }."
      },
      {
        "title": "Dot vs bracket",
        "body": "Dynamic key with bracket notation."
      },
      {
        "title": "Add property",
        "body": "product.discount = 0.1 after creation."
      },
      {
        "title": "Method call",
        "body": "user.greet() — shorthand method syntax."
      },
      {
        "title": "Nested object",
        "body": "user.address = { city: 'London' }."
      }
    ],
    "example": "```javascript\nconst cart = {\n  items: [],\n  add(item) {\n    this.items.push(item);\n  },\n  total() {\n    return this.items.reduce((s, i) => s + i.price, 0);\n  },\n};\ncart.add({ name: 'Book', price: 12 });\nconsole.log(cart.total());\n```",
    "realWorld": "REST JSON responses. React props objects. localStorage JSON.parse → object.",
    "commonMistakes": "1. **Dot with invalid keys** — user.favorite-color needs bracket\n2. **Mutating shared references** — copy when needed\n3. **Comparing objects with ===** — reference only",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Objects: The Basics by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Objects: The Basics example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Objects: The Basics: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Objects: The Basics to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "user.name uses…",
        "options": [
          "Bracket only",
          "Dot notation",
          "CSS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "const obj = {}; obj.x = 1 is…",
        "options": [
          "Invalid — const",
          "Valid mutation",
          "Syntax error",
          "HTML error"
        ],
        "answer": 1
      },
      {
        "question": "JSON from API is usually…",
        "options": [
          "Array or object",
          "CSS file",
          "Binary only",
          "undefined"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const user = { name: 'Alice', age: 25 };\nconsole.log(user.name);\nuser.email = 'a@test.com';\nconsole.log(user);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "object-references",
    "title": "Object References and Copying",
    "track": "javascript",
    "level": "intermediate",
    "order": 50,
    "estimatedMinutes": 32,
    "summary": "Variables holding objects store references — not copies. This lesson explains shared mutation, shallow copy with spread, and why clone depth matters.",
    "objectives": [
      "Explain reference vs value for objects",
      "Demonstrate two variables same object",
      "Create shallow copy with spread or Object.assign",
      "Know spread is one level deep only"
    ],
    "whatIs": "### Reference semantics\n\n```javascript\nconst a = { x: 1 };\nconst b = a;   // same reference — same house, two keys\nb.x = 2;\nconsole.log(a.x); // 2 — a changed too!\n```\n\n### Shallow copy\n\n```javascript\nconst copy = { ...a };\ncopy.x = 99;\nconsole.log(a.x); // 2 — independent top level\n```\n\n### Nested trap\n\n```javascript\nconst orig = { nested: { count: 1 } };\nconst shallow = { ...orig };\nshallow.nested.count = 99;\nconsole.log(orig.nested.count); // 99 — nested shared!\n```\n\n**Deep clone** — structuredClone() modern, or library, or manual for nested.",
    "whyUse": "Prevent accidental shared state bugs. React immutability. Redux patterns.",
    "whenToUse": "**Spread** top-level clone. **structuredClone** nested safe clone. **JSON parse/stringify** simple data without functions/dates.",
    "steps": [
      {
        "title": "Reference demo",
        "body": "a and b same mutation."
      },
      {
        "title": "Spread copy",
        "body": "Change copy only — top level."
      },
      {
        "title": "Nested mutation",
        "body": "See shallow fail nested."
      },
      {
        "title": "structuredClone",
        "body": "structuredClone(orig) — deep in modern browsers."
      },
      {
        "title": "Array spread",
        "body": "[...arr] same shallow rules."
      }
    ],
    "example": "```javascript\nconst defaults = { theme: 'light', flags: { beta: false } };\nconst userSettings = { ...defaults, theme: 'dark' };\n// userSettings.flags still shares with defaults.flags!\n```",
    "realWorld": "React setState must copy. Form draft copies. Config merge bugs from shallow share.",
    "commonMistakes": "1. **Thinking spread is deep clone**\n2. **b = a then mutate b** — both change\n3. **JSON clone loses Date, undefined, functions**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Object References and Copying by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Object References and Copying example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Object References and Copying: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Object References and Copying to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "const b = a for objects means…",
        "options": [
          "Copy values",
          "Same reference",
          "New memory always",
          "CSS link"
        ],
        "answer": 1
      },
      {
        "question": "{...obj} creates…",
        "options": [
          "Shallow copy",
          "Deep clone always",
          "Empty object always",
          "Error"
        ],
        "answer": 0
      },
      {
        "question": "Nested object in shallow copy…",
        "options": [
          "Still shared",
          "Always duplicated deep",
          "Becomes null",
          "Becomes array"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const a = { x: 1 };\nconst b = a; // same reference\nb.x = 2;\nconsole.log(a.x); // 2\nconst copy = { ...a }; // shallow copy\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "memory-lifecycle",
    "title": "Memory Lifecycle",
    "track": "javascript",
    "level": "intermediate",
    "order": 51,
    "estimatedMinutes": 36,
    "summary": "Every value in JavaScript lives in memory with a lifecycle: allocate, use, release. This lesson explains the stack, heap, references, and why mutating shared objects surprises beginners.",
    "objectives": [
      "Distinguish stack (primitives) from heap (objects)",
      "Trace reference assignment vs copy",
      "Explain when two variables point to the same object",
      "Recognize memory implications of closures and globals"
    ],
    "whatIs": "### Memory mental model\n\n| Storage | Holds | Example |\n|---------|-------|---------|\n| **Stack** | Primitives, references (pointers) | `let n = 5` |\n| **Heap** | Objects, arrays, functions | `{ name: 'Ada' }` |\n\n```javascript\nlet a = { count: 1 };\nlet b = a;        // b references SAME object\nb.count = 2;\nconsole.log(a.count); // 2 — not a copy!\n\nconst copy = { ...a }; // shallow copy — new object\ncopy.count = 99;\nconsole.log(a.count); // still 2\n```\n\n### Lifecycle stages\n\n1. **Allocate** — value created\n2. **Use** — read/write through variables\n3. **Release** — garbage collector frees unreachable heap (next lesson)\n\n```javascript\nfunction makeUser() {\n  const user = { id: 1 }; // allocated in heap\n  return user;            // reference escapes — stays alive\n}\n```\n\nPrimitives are **copied by value**. Objects are **copied by reference** (the reference is copied, not the object).",
    "whyUse": "Debug shared-state bugs. Understand React immutability. Reason about performance and leaks.",
    "whenToUse": "**Always** when passing objects to functions or storing in state. **Clone** when you need independent copies.",
    "steps": [
      {
        "title": "Reference demo",
        "body": "const a={x:1}; const b=a; b.x=2; log a.x."
      },
      {
        "title": "Primitive copy",
        "body": "let m=1; let n=m; n=2; m still 1."
      },
      {
        "title": "Shallow spread",
        "body": "{...obj} — top-level new, nested still shared."
      },
      {
        "title": "Function param",
        "body": "function f(o){ o.z=1 } — mutates caller's object."
      },
      {
        "title": "Draw boxes",
        "body": "Sketch stack variables pointing to heap objects."
      }
    ],
    "example": "```javascript\nconst original = { settings: { theme: 'dark' } };\nconst shallow = { ...original };\n\nshallow.settings.theme = 'light';\nconsole.log(original.settings.theme); // 'light' — nested shared!\n\nconst deepClone = structuredClone(original);\ndeepClone.settings.theme = 'dark';\nconsole.log(original.settings.theme); // 'light' — independent\n```",
    "realWorld": "Redux/Zustand immutability. Config objects passed by reference. structuredClone in modern browsers.",
    "commonMistakes": "1. **Thinking spread is deep clone**\n2. **Mutating shared default objects** — const DEFAULT = {} reused\n3. **Assuming reassign param breaks caller ref** — only reassigns local binding\n4. **Global object accumulation** — never released",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Memory Lifecycle by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Memory Lifecycle example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Memory Lifecycle: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Memory Lifecycle to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Object assignment copies…",
        "options": [
          "The whole object",
          "The reference",
          "Nothing",
          "Stack frame"
        ],
        "answer": 1
      },
      {
        "question": "Primitives are passed…",
        "options": [
          "By reference",
          "By value",
          "By pointer only in C",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "{...obj} creates…",
        "options": [
          "Shallow copy",
          "Deep clone",
          "Immutable frozen object",
          "New primitive"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// 1. Allocate: let obj = { data: [] }\n// 2. Use: obj.data.push(1)\n// 3. Release: obj = null (GC collects when unreachable)\nlet cache = new Map();\ncache.set('key', { big: new Array(1000) });\ncache.delete('key'); // allow GC\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "garbage-collection",
    "title": "Garbage Collection",
    "track": "javascript",
    "level": "intermediate",
    "order": 52,
    "estimatedMinutes": 38,
    "summary": "JavaScript automatically frees memory when objects become unreachable. This lesson covers reachability, mark-and-sweep, and common leak patterns in browsers.",
    "objectives": [
      "Define reachability as the GC criterion",
      "Explain mark-and-sweep at a high level",
      "Identify closure and DOM reference leaks",
      "Use WeakRef/WeakMap concepts for cache patterns"
    ],
    "whatIs": "### Reachability rule\n\nMemory is kept while an object is **reachable** from roots (global, current call stack, closures).\n\n```javascript\nlet user = { name: 'Ada' };\nuser = null; // object { name: 'Ada' } becomes unreachable → eligible for GC\n```\n\n### Mark-and-sweep (simplified)\n\n1. Start from roots, mark all reachable objects\n2. Sweep unmarked objects — free heap\n\nRuns automatically; you **cannot** force immediate free in standard JS (`global.gc()` only in special Node flags).\n\n### Leak patterns\n\n```javascript\n// Accidental global\nfunction leak() {\n  forgotten = new Array(1e6); // no let — becomes window property\n}\n\n// Detached DOM\nconst cache = [];\nfunction onClick() {\n  const el = document.getElementById('big');\n  cache.push(el); // keeps DOM subtree alive after removal\n}\n\n// Closure holding large data\nfunction setup() {\n  const huge = new Array(1e6).fill('x');\n  return () => console.log(huge.length); // huge stays while handler lives\n}\n```",
    "whyUse": "Fix memory growth in SPAs. Understand why event listeners need cleanup. Pass senior interviews.",
    "whenToUse": "**Profile** when tab RAM climbs. **removeEventListener** / **AbortController** on teardown. **WeakMap** for object-keyed caches.",
    "steps": [
      {
        "title": "Null assignment",
        "body": "Drop last reference — object collectible."
      },
      {
        "title": "Closure leak demo",
        "body": "Handler references large array — note memory in DevTools."
      },
      {
        "title": "DOM leak",
        "body": "Remove node but keep reference in array — still in heap."
      },
      {
        "title": "Memory snapshot",
        "body": "DevTools Memory → Take snapshot → search constructor."
      },
      {
        "title": "Fix with cleanup",
        "body": "abortController.abort() or weak references."
      }
    ],
    "example": "```javascript\nconst listeners = new Map();\n\nfunction subscribe(el, handler) {\n  const controller = new AbortController();\n  el.addEventListener('click', handler, { signal: controller.signal });\n  listeners.set(el, controller);\n}\n\nfunction unsubscribe(el) {\n  listeners.get(el)?.abort();\n  listeners.delete(el);\n}\n```",
    "realWorld": "React useEffect cleanup. Mapbox/Three.js dispose patterns. Node long-running servers and closure caches.",
    "commonMistakes": "1. **Never removing listeners**\n2. **Global arrays as caches without eviction**\n3. **Expecting delete to run destructors immediately**\n4. **Circular references** — modern GC handles them if unreachable from root",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Garbage Collection by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Garbage Collection example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Garbage Collection: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Garbage Collection to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "GC frees objects that are…",
        "options": [
          "Unreachable",
          "Empty",
          "Frozen",
          "Exported"
        ],
        "answer": 0
      },
      {
        "question": "Detached DOM leak means…",
        "options": [
          "Node removed but still referenced in JS",
          "CSS missing",
          "Slow network",
          "Strict mode"
        ],
        "answer": 0
      },
      {
        "question": "user = null on last reference makes object…",
        "options": [
          "Immediately deleted always",
          "Eligible for collection",
          "Copied",
          "Frozen"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Garbage Collection\nconsole.log(\"Garbage Collection — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "this-keyword-deep-dive",
    "title": "The this Keyword",
    "track": "javascript",
    "level": "intermediate",
    "order": 53,
    "estimatedMinutes": 42,
    "summary": "this is not defined by where a function is written — it is defined by HOW the function is called. This lesson covers the rules that explain React class bugs and interview questions.",
    "objectives": [
      "List the four ways this gets its value",
      "Predict this in method vs standalone vs arrow calls",
      "Use call, apply, bind to set this explicitly",
      "Explain why arrow functions don't have their own this"
    ],
    "whatIs": "### this binding rules (simplified)\n\n| Call style | this is |\n|------------|---------|\n| `obj.method()` | obj |\n| Plain `fn()` | undefined (strict) or global |\n| `new Fn()` | new empty object |\n| `fn.call(ctx)` | ctx |\n| Arrow function | **lexical** — this from outer scope |\n\n```javascript\nconst user = {\n  name: 'Alice',\n  greet() { return 'Hi, ' + this.name; }\n};\nuser.greet(); // Hi, Alice — method call\n\nconst fn = user.greet;\nfn(); // undefined name — lost this\n\nconst bound = user.greet.bind(user);\nbound(); // Hi, Alice\n```\n\n**Arrow functions** capture this from surrounding function — cannot be rebound with call/bind.",
    "whyUse": "Event handlers lose this without bind. Class methods in React 16. Object-oriented patterns. Interview staple.",
    "whenToUse": "**Regular methods** on objects. **Arrow** for callbacks needing outer this (React hooks). **bind** when passing methods as callbacks.",
    "steps": [
      {
        "title": "Method call",
        "body": "user.greet() — this === user."
      },
      {
        "title": "Detached method",
        "body": "const g = user.greet; g() — broken this."
      },
      {
        "title": "call/apply",
        "body": "greet.call({ name: 'Bob' })"
      },
      {
        "title": "bind",
        "body": "const safe = user.greet.bind(user)"
      },
      {
        "title": "Arrow in object",
        "body": "arrow: () => this — NOT user, outer scope!"
      }
    ],
    "example": "```javascript\nconst counter = {\n  count: 0,\n  inc() { this.count++; return this.count; },\n  incArrow: () => { /* this is NOT counter */ }\n};\nconsole.log(counter.inc());\nconst broken = counter.inc;\n// console.log(broken()); // NaN or error in strict\n```",
    "realWorld": "React class components needed bind on handlers. DOM addEventListener with class methods. jQuery plugins.",
    "commonMistakes": "1. **Arrow as object method** when you need dynamic this\n2. **Callback loses this** — use bind or arrow wrapper\n3. **this in modules** — undefined at top level strict\n4. **Confusing this with scope**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand The this Keyword by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the The this Keyword example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to The this Keyword: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain The this Keyword to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "user.greet() — this is…",
        "options": [
          "user object",
          "global always",
          "undefined always",
          "greet function"
        ],
        "answer": 0
      },
      {
        "question": "Arrow function this is…",
        "options": [
          "Call site",
          "Lexical outer this",
          "Always window",
          "null always"
        ],
        "answer": 1
      },
      {
        "question": "bind() does…",
        "options": [
          "Deletes function",
          "Permanently sets this",
          "Styles CSS",
          "Parses JSON"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const user = { name: 'Alice', greet() { return this.name; } };\nconsole.log(user.greet()); // 'Alice' — method call\nconst fn = user.greet;\n// console.log(fn()); // undefined — lost context\nconsole.log(user.greet.call({ name: 'Bob' })); // 'Bob'\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "object-methods-this",
    "title": "Object Methods and this",
    "track": "javascript",
    "level": "intermediate",
    "order": 54,
    "estimatedMinutes": 34,
    "summary": "Methods are functions stored as object properties. this inside a method refers to the object before the dot — unless the function is detached. This lesson builds the binding mental model.",
    "objectives": [
      "Define object methods and call them with dot notation",
      "Predict this when method is called obj.method()",
      "Explain this loss when assigning method to a variable",
      "Use arrow functions for callbacks that need lexical this"
    ],
    "whatIs": "### Method syntax\n\n```javascript\nconst user = {\n  name: 'Ada',\n  greet() {\n    return `Hi, I'm ${this.name}`;\n  },\n};\n\nuser.greet(); // \"Hi, I'm Ada\" — this === user\n```\n\n### this binding rule (call-time)\n\n**this is determined by how the function is called**, not where it is written.\n\n```javascript\nconst greet = user.greet;\ngreet(); // this is undefined (strict) or global — name lost!\n\nconst admin = { name: 'Root', greet: user.greet };\nadmin.greet(); // \"Hi, I'm Root\" — this === admin\n```\n\n### Arrow methods caveat\n\nArrow functions in object literals **don't have own this** — inherit from enclosing scope (often wrong for methods).\n\n```javascript\nconst bad = {\n  name: 'X',\n  greet: () => this.name, // this is NOT bad\n};\n```",
    "whyUse": "OOP-style objects. Class methods. Event handlers. Understanding React class components (legacy).",
    "whenToUse": "**Regular function** for object methods. **Arrow** for nested callbacks inside methods. **bind** when passing method (next lessons).",
    "steps": [
      {
        "title": "Dot call",
        "body": "obj.method() — this is obj."
      },
      {
        "title": "Detached call",
        "body": "const f = obj.method; f() — this lost."
      },
      {
        "title": "Borrowed method",
        "body": "otherObj.method = obj.method; otherObj.method()."
      },
      {
        "title": "Nested arrow",
        "body": "Inside method, arrow uses method's this."
      },
      {
        "title": "Log this",
        "body": "console.log(this) at start of method in strict mode."
      }
    ],
    "example": "```javascript\nconst counter = {\n  value: 0,\n  inc() {\n    this.value++;\n    return this;\n  },\n  reset() {\n    this.value = 0;\n    return this;\n  },\n};\n\ncounter.inc().inc();\nconsole.log(counter.value); // 2\n```",
    "realWorld": "DOM handlers: button.addEventListener('click', obj.handle) loses this — use bind or arrow wrapper.",
    "commonMistakes": "1. **Arrow as object method**\n2. **Callback without bind** — setTimeout(obj.tick, 100)\n3. **Assuming this is always the object**\n4. **Nested function (non-arrow) inside method** — this not method object",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Object Methods and this by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Object Methods and this example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Object Methods and this: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Object Methods and this to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "In obj.method(), this is usually…",
        "options": [
          "obj",
          "global only",
          "undefined always",
          "method name"
        ],
        "answer": 0
      },
      {
        "question": "const f = obj.m; f() loses this because…",
        "options": [
          "Syntax error",
          "Detached call — no object before dot",
          "Arrow rule",
          "typeof"
        ],
        "answer": 1
      },
      {
        "question": "Object method should typically use…",
        "options": [
          "Arrow function property",
          "Regular function shorthand",
          "class only",
          "eval"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const user = {\n  name: 'Alice',\n  greet() { return `Hi, ${this.name}`; }\n};\nconsole.log(user.greet());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "constructor-new",
    "title": "Constructor and new Operator",
    "track": "javascript",
    "level": "intermediate",
    "order": 55,
    "estimatedMinutes": 36,
    "summary": "Constructor functions with new create objects with shared prototype methods. This lesson explains new's four steps and how class syntax is sugar on top.",
    "objectives": [
      "Call a constructor with new and inspect the result",
      "List what new does internally (four steps)",
      "Add methods on prototype vs constructor",
      "Compare constructor pattern to ES class"
    ],
    "whatIs": "### Constructor + new\n\n```javascript\nfunction User(name) {\n  this.name = name;\n}\n\nUser.prototype.greet = function () {\n  return `Hello, ${this.name}`;\n};\n\nconst ada = new User('Ada');\nada.greet(); // Hello, Ada\n```\n\n### What new does\n\n| Step | Action |\n|------|--------|\n| 1 | Create empty object |\n| 2 | Link `[[Prototype]]` to `Constructor.prototype` |\n| 3 | Call function with `this` = new object |\n| 4 | Return object (unless function returns object) |\n\n```javascript\n// Class is sugar\nclass User {\n  constructor(name) {\n    this.name = name;\n  }\n  greet() {\n    return `Hello, ${this.name}`;\n  }\n}\n```\n\n**Always** use new with constructors — otherwise `this` may be global/window in sloppy mode.\n\n```javascript\nfunction User(name) {\n  if (!new.target) {\n    throw new Error('User must be called with new');\n  }\n  this.name = name;\n}\n```",
    "whyUse": "Understand how class works under hood. Read older JS. Shared methods save memory vs per-instance functions.",
    "whenToUse": "**class** in modern code. **Constructor functions** in legacy libs. **Factory functions** when simpler without new.",
    "steps": [
      {
        "title": "new instance",
        "body": "const u = new User('Lin'); inspect u.__proto__ or Object.getPrototypeOf."
      },
      {
        "title": "Prototype method",
        "body": "User.prototype.say — shared by all instances."
      },
      {
        "title": "Without new",
        "body": "User('x') in sloppy mode — pollutes global."
      },
      {
        "title": "Class equivalent",
        "body": "Rewrite as class — same behavior."
      },
      {
        "title": "instanceof",
        "body": "ada instanceof User — prototype chain check."
      }
    ],
    "example": "```javascript\nfunction Point(x, y) {\n  this.x = x;\n  this.y = y;\n}\n\nPoint.prototype.distance = function (other) {\n  const dx = this.x - other.x;\n  const dy = this.y - other.y;\n  return Math.hypot(dx, dy);\n};\n\nconst a = new Point(0, 0);\nconst b = new Point(3, 4);\nconsole.log(a.distance(b)); // 5\n```",
    "realWorld": "Date, Error, custom DOM errors. Libraries pre-ES6. instanceof checks in APIs.",
    "commonMistakes": "1. **Forgetting new**\n2. **Methods inside constructor** — duplicates per instance\n3. **Returning primitive from constructor** — ignored, still get this\n4. **Arrow as prototype method** — wrong this if ever detached",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for Constructor and new Operator.\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
    "quiz": [
      {
        "question": "new creates…",
        "options": [
          "A primitive",
          "A new object linked to prototype",
          "A Promise",
          "A CSS class"
        ],
        "answer": 1
      },
      {
        "question": "Methods on prototype are…",
        "options": [
          "Shared by instances",
          "Copied per instance",
          "Only static",
          "Deleted on new"
        ],
        "answer": 0
      },
      {
        "question": "class in JS is…",
        "options": [
          "Syntactic sugar over prototypes",
          "A new runtime",
          "Only in TypeScript",
          "Deprecated"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function User(name) {\n  this.name = name;\n}\nconst u = new User('Bob');\nconsole.log(u.name);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "optional-chaining",
    "title": "Optional Chaining ?.",
    "track": "javascript",
    "level": "intermediate",
    "order": 56,
    "estimatedMinutes": 30,
    "summary": "Optional chaining ?. safely reads nested properties when intermediate values might be null or undefined. This lesson covers ?., ?.[], and optional calls ?.()",
    "objectives": [
      "Use ?. for safe property access",
      "Apply ?.[index] and ?.(method) forms",
      "Combine with nullish coalescing ?? for defaults",
      "Avoid over-chaining where early validation is clearer"
    ],
    "whatIs": "### Optional chaining operators\n\n| Syntax | Stops if |\n|--------|----------|\n| `obj?.prop` | obj is null/undefined |\n| `obj?.[expr]` | obj is null/undefined |\n| `fn?.()` | fn is null/undefined |\n\n```javascript\nconst user = {\n  name: 'Ada',\n  address: { city: 'London' },\n};\n\nconsole.log(user.address?.zip);     // undefined — no throw\nconsole.log(user.contact?.email);   // undefined\n\nconst key = 'city';\nconsole.log(user.address?.[key]);   // 'London'\n\nconst maybeFn = null;\nmaybeFn?.(); // undefined — doesn't call\n```\n\n### With nullish coalescing\n\n```javascript\nconst zip = user.address?.zip ?? 'N/A';\n```\n\n**Short-circuit:** if left of ?. is null/undefined, entire chain returns undefined — no further access attempted.\n\n```javascript\n// Before optional chaining\nconst zip = user && user.address && user.address.zip;\n```",
    "whyUse": "API responses with partial data. Deep config. Fewer try/catch for missing paths.",
    "whenToUse": "**Nested optional data** from fetch/GraphQL. **Not** for required fields — validate upfront instead.",
    "steps": [
      {
        "title": "Safe nested",
        "body": "user.profile?.avatar?.url — missing middle → undefined."
      },
      {
        "title": "Bracket form",
        "body": "data?.[dynamicKey]"
      },
      {
        "title": "Optional call",
        "body": "callback?.(result)"
      },
      {
        "title": "With ??",
        "body": "value?.count ?? 0"
      },
      {
        "title": "Compare old style",
        "body": "Rewrite && chain as ?. — same behavior, shorter."
      }
    ],
    "example": "```javascript\nfunction displayUser(response) {\n  const name = response?.data?.user?.name ?? 'Anonymous';\n  const role = response?.data?.user?.roles?.[0] ?? 'guest';\n  return `${name} (${role})`;\n}\n\nconsole.log(displayUser({})); // Anonymous (guest)\n```",
    "realWorld": "Every TypeScript strict template. JSON API mapping. React optional props user?.settings?.theme.",
    "commonMistakes": "1. **?. on required root** — validate response first\n2. **Confusing undefined result with 'missing property'**\n3. **Optional chain on number 0 or ''** — only stops on null/undefined\n4. **Left-hand assignment user?.x = 1** — syntax error",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Optional Chaining ?. by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Optional Chaining ?. example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Optional Chaining ?.: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Optional Chaining ?. to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "obj?.prop returns undefined when obj is…",
        "options": [
          "null or undefined",
          "zero",
          "empty string",
          "false"
        ],
        "answer": 0
      },
      {
        "question": "?? provides…",
        "options": [
          "Default for null/undefined",
          "Bitwise OR",
          "Strict equal",
          "Type check"
        ],
        "answer": 0
      },
      {
        "question": "fn?.() means…",
        "options": [
          "Always call fn",
          "Call only if fn exists",
          "Delete fn",
          "Bind fn"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const user = { address: { city: 'London' } };\nconsole.log(user?.address?.city);\nconsole.log(user?.phone?.number); // undefined, no error\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "symbol-type",
    "title": "Symbol Type",
    "track": "javascript",
    "level": "intermediate",
    "order": 57,
    "estimatedMinutes": 34,
    "summary": "Symbol is a primitive type for unique identifiers. This lesson covers Symbol(), well-known symbols, and using symbols as hidden object keys.",
    "objectives": [
      "Create symbols with Symbol() and Symbol.for()",
      "Use symbols as unique property keys",
      "List well-known symbols like Symbol.iterator",
      "Explain why symbols don't appear in for..in"
    ],
    "whatIs": "### Symbol uniqueness\n\n```javascript\nconst id1 = Symbol('id');\nconst id2 = Symbol('id');\nconsole.log(id1 === id2); // false — every Symbol() is unique\n\nconst globalId = Symbol.for('app.id');\nconst same = Symbol.for('app.id');\nconsole.log(globalId === same); // true — registry\n```\n\n### As property key\n\n```javascript\nconst SECRET = Symbol('secret');\nconst user = { name: 'Ada', [SECRET]: 'token123' };\n\nconsole.log(user[SECRET]); // token123\nconsole.log(Object.keys(user)); // ['name'] — symbol hidden\nconsole.log(Object.getOwnPropertySymbols(user)); // [SECRET]\n```\n\n### Well-known symbols\n\n| Symbol | Purpose |\n|--------|---------|\n| `Symbol.iterator` | makes object iterable |\n| `Symbol.toStringTag` | Object.prototype.toString label |\n| `Symbol.toPrimitive` | conversion hooks |\n\n```javascript\nconst arr = [1, 2];\nconst iter = arr[Symbol.iterator]();\niter.next(); // { value: 1, done: false }\n```",
    "whyUse": "Avoid key collisions in meta-data. Library internals. Custom iteration behavior.",
    "whenToUse": "**Framework internals** and meta. **Rare** in app code — strings/Map usually enough.",
    "steps": [
      {
        "title": "Create two Symbol('x')",
        "body": "Compare with === — false."
      },
      {
        "title": "Symbol property",
        "body": "obj[sym] = 1 — hidden from Object.keys."
      },
      {
        "title": "Symbol.for registry",
        "body": "Global registry across files/realms."
      },
      {
        "title": "Symbol.iterator",
        "body": "Inspect array's iterator with [Symbol.iterator]."
      },
      {
        "title": "typeof",
        "body": "typeof Symbol() === 'symbol'"
      }
    ],
    "example": "```javascript\nconst META = Symbol('meta');\n\nfunction attachMeta(target, data) {\n  target[META] = data;\n  return target;\n}\n\nfunction readMeta(target) {\n  return target[META];\n}\n\nconst config = attachMeta({ theme: 'dark' }, { version: 2 });\nconsole.log(readMeta(config)); // { version: 2 }\n```",
    "realWorld": "React internal fiber types (historically). Redux Toolkit internals. Custom iterable objects.",
    "commonMistakes": "1. **Expecting Symbol('a') === Symbol('a')**\n2. **JSON.stringify drops symbol keys**\n3. **Using symbol without documenting for team**\n4. **Confusing Symbol.for with Symbol**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Symbol Type.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "Symbol('x') === Symbol('x') is…",
        "options": [
          "true",
          "false",
          "null",
          "error"
        ],
        "answer": 1
      },
      {
        "question": "Symbol keys are skipped by…",
        "options": [
          "Object.keys",
          "Object.getOwnPropertySymbols",
          "Reflect.ownKeys only",
          "None"
        ],
        "answer": 0
      },
      {
        "question": "Symbol.iterator enables…",
        "options": [
          "for..of iteration",
          "JSON parse",
          "CSS",
          "fetch"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const id = Symbol('id');\nconst user = { [id]: 123, name: 'Alice' };\nconsole.log(user[id]);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "object-to-primitive",
    "title": "Object to Primitive Conversion",
    "track": "javascript",
    "level": "advanced",
    "order": 58,
    "estimatedMinutes": 36,
    "summary": "When objects meet operators or string context, JavaScript converts them via ToPrimitive using valueOf and toString. This lesson demystifies coercion hooks.",
    "objectives": [
      "Explain ToPrimitive hint: string, number, default",
      "Implement toString and valueOf on objects",
      "Use Symbol.toPrimitive for full control",
      "Predict [] + {} style coercion results"
    ],
    "whatIs": "### Conversion hooks\n\n```javascript\nconst item = {\n  value: 42,\n  valueOf() { return this.value; },\n  toString() { return `item(${this.value})`; },\n};\n\nconsole.log(item + 8);    // 50 — hint number → valueOf\nconsole.log(String(item)); // 'item(42)' — hint string → toString\n```\n\n### Symbol.toPrimitive (preferred)\n\n```javascript\nconst money = {\n  amount: 9.99,\n  currency: 'USD',\n  [Symbol.toPrimitive](hint) {\n    if (hint === 'number') return this.amount;\n    return `${this.amount} ${this.currency}`;\n  },\n};\n\nconsole.log(+money);        // 9.99\nconsole.log(`Price: ${money}`); // Price: 9.99 USD\n```\n\n### Order of attempts (simplified)\n\n| Hint | Try first |\n|------|-----------|\n| string | toString → valueOf |\n| number | valueOf → toString |\n| default | number path |\n\n```javascript\n[] + []; // '' — arrays toString to ''\n{} + []; // 0 in expression context — complex ASI\n```",
    "whyUse": "Custom numeric types. Date-like objects. Debugging weird + concatenation. Library design.",
    "whenToUse": "**Rare** in app code. **Implement** when object participates in math or template strings intentionally.",
    "steps": [
      {
        "title": "valueOf math",
        "body": "Object with valueOf — add to number."
      },
      {
        "title": "toString concat",
        "body": "Object with toString — template string."
      },
      {
        "title": "Symbol.toPrimitive",
        "body": "Single hook for all hints."
      },
      {
        "title": "Array + array",
        "body": "[]+[] → '' in console."
      },
      {
        "title": "Avoid coercion",
        "body": "Prefer explicit .amount in production code."
      }
    ],
    "example": "```javascript\nclass Temperature {\n  constructor(celsius) {\n    this.celsius = celsius;\n  }\n  [Symbol.toPrimitive](hint) {\n    if (hint === 'number') return this.celsius;\n    return `${this.celsius}°C`;\n  }\n}\n\nconst t = new Temperature(25);\nconsole.log(t + 5);           // 30\nconsole.log(`Room: ${t}`);     // Room: 25°C\n```",
    "realWorld": "Date object valueOf returns timestamp. String(obj) for logging. Avoid relying on coercion in business logic.",
    "commonMistakes": "1. **Returning non-primitive from toPrimitive** — throws\n2. **Infinite recursion** — hook calls String(this) again\n3. **Relying on + for object concat**\n4. **One hook returning wrong type for hint**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Object to Primitive Conversion by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Object to Primitive Conversion example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Object to Primitive Conversion: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Object to Primitive Conversion to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Symbol.toPrimitive controls…",
        "options": [
          "Object coercion",
          "CSS only",
          "GC",
          "Imports"
        ],
        "answer": 0
      },
      {
        "question": "hint 'number' tries…",
        "options": [
          "valueOf first typically",
          "JSON.stringify",
          "delete",
          "parseInt only"
        ],
        "answer": 0
      },
      {
        "question": "[] + [] equals…",
        "options": [
          "0",
          "''",
          "[]",
          "NaN"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Object to Primitive Conversion\nconsole.log(\"Object to Primitive Conversion — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "methods-of-primitives",
    "title": "Methods of Primitives",
    "track": "javascript",
    "level": "intermediate",
    "order": 59,
    "estimatedMinutes": 30,
    "summary": "Primitives temporarily wrap in object wrappers to access methods like 'hello'.toUpperCase(). This lesson explains autoboxing and why primitives stay primitive.",
    "objectives": [
      "Call methods on string, number, and boolean primitives",
      "Describe temporary wrapper object creation",
      "Explain why typeof 'hi' is still string after method call",
      "Avoid new String() wrapper objects"
    ],
    "whatIs": "### Autoboxing\n\n```javascript\nconst s = 'hello';\ns.toUpperCase(); // 'HELLO' — s is still a string primitive\n\n// Engine briefly: new String(s).toUpperCase() — wrapper discarded\n```\n\n| Primitive | Wrapper | Example method |\n|-----------|---------|----------------|\n| string | String | slice, toUpperCase |\n| number | Number | toFixed, toString |\n| boolean | Boolean | valueOf |\n\n```javascript\n(42).toFixed(2);     // '42.00' — parentheses required for literal\ntrue.toString();     // SyntaxError on literal — use (true).toString()\n```\n\n### Never use new String/Number/Boolean\n\n```javascript\nconst bad = new String('hi');\ntypeof bad; // 'object' — breaks === with primitives\nbad === 'hi'; // false\n```\n\n### Mental model\n\nMethods live on **wrapper prototypes** (`String.prototype`). Engine boxes primitive → calls method → throws away box.",
    "whyUse": "Use string/array methods daily. Understand typeof surprises with wrappers. Read spec discussions.",
    "whenToUse": "**Primitive methods** freely. **Never** new String(). **Symbol/BigInt** also box similarly.",
    "steps": [
      {
        "title": "String methods",
        "body": "'  hi  '.trim().toUpperCase()"
      },
      {
        "title": "Number literal",
        "body": "(3.14159).toFixed(2)"
      },
      {
        "title": "typeof after",
        "body": "const x='a'; x.toUpperCase(); typeof x === 'string'"
      },
      {
        "title": "new String trap",
        "body": "Compare new String('a') === 'a'"
      },
      {
        "title": "null/undefined",
        "body": "null.toString() — TypeError, no boxing"
      }
    ],
    "example": "```javascript\nfunction formatPrice(amount) {\n  return `$${amount.toFixed(2)}`;\n}\n\nfunction slugify(title) {\n  return title\n    .trim()\n    .toLowerCase()\n    .replace(/[^a-z0-9]+/g, '-')\n    .replace(/(^-|-$)/g, '');\n}\n\nconsole.log(slugify('  Hello World!  ')); // hello-world\n```",
    "realWorld": "Every string transform pipeline. Currency formatting. Parsing with Number('42').",
    "commonMistakes": "1. **new String() in code**\n2. **3.toString() syntax** — use (3).toString()\n3. **Expecting to add properties to primitives** — silently lost or ignored\n4. **Calling methods on null/undefined**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Methods of Primitives by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Methods of Primitives example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Methods of Primitives: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Methods of Primitives to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Primitives get methods via…",
        "options": [
          "Autoboxing",
          "Changing to object permanently",
          "eval",
          "import"
        ],
        "answer": 0
      },
      {
        "question": "new String('a') typeof is…",
        "options": [
          "string",
          "object",
          "symbol",
          "number"
        ],
        "answer": 1
      },
      {
        "question": "(42).toFixed(1) is…",
        "options": [
          "42",
          "'42.0'",
          "object",
          "undefined"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "let str = 'hello';\nconsole.log(str.toUpperCase());\nconsole.log((123).toFixed(2));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "numbers",
    "title": "Numbers",
    "track": "javascript",
    "level": "intermediate",
    "order": 60,
    "estimatedMinutes": 32,
    "summary": "JavaScript numbers are IEEE 754 doubles. This lesson covers integers, floats, NaN, Infinity, parsing, and the famous 0.1 + 0.2 problem.",
    "objectives": [
      "Perform arithmetic with numbers",
      "Parse strings with Number and parseInt",
      "Detect NaN with Number.isNaN",
      "Handle floating point rounding in money"
    ],
    "whatIs": "### Number type\n\n```javascript\nconst int = 42;\nconst float = 3.14;\nconst billion = 1e9;\nconst negative = -Infinity;\nconst notANumber = NaN;\n```\n\n### Parsing\n\n```javascript\nNumber('42');       // 42\nparseInt('42px', 10); // 42\nparseFloat('3.14em'); // 3.14\n```\n\n### Floating point gotcha\n\n```javascript\n0.1 + 0.2; // 0.30000000000000004\n(0.1 + 0.2).toFixed(1); // '0.3' string\n```\n\n**Money:** store cents as integers (1999 = $19.99) or use decimal libraries.\n\n### Special values\n\n```javascript\nNumber.isNaN(NaN);     // true\nNumber.isFinite(100);  // true\n```",
    "whyUse": "Math, pricing, ratings, timers, coordinates, game physics.",
    "whenToUse": "**Number()** clean strings. **parseInt** integers from mixed. **toFixed** display decimals — not for precise math.",
    "steps": [
      {
        "title": "0.1 + 0.2",
        "body": "See float surprise — industry-wide JS issue."
      },
      {
        "title": "Parse inputs",
        "body": "Number vs parseInt on '42px'."
      },
      {
        "title": "isNaN check",
        "body": "Number.isNaN after bad parse."
      },
      {
        "title": "toFixed money",
        "body": "Display (19.99).toFixed(2)."
      },
      {
        "title": "Cents pattern",
        "body": "const cents = 1999; dollars = cents/100."
      }
    ],
    "example": "```javascript\nfunction formatCents(cents) {\n  return '$' + (cents / 100).toFixed(2);\n}\nconsole.log(formatCents(1999));\n```",
    "realWorld": "Stripe amounts in cents. Star ratings as floats. Performance timing with performance.now().",
    "commonMistakes": "1. **isNaN('hello')** — coerces; use Number.isNaN\n2. **toFixed returns string**\n3. **parseInt without radix**\n4. **Comparing floats with ===**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Numbers by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Numbers example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Numbers: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Numbers to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "0.1 + 0.2 === 0.3 is…",
        "options": [
          "true",
          "false",
          "NaN",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "Number.isNaN(NaN) is…",
        "options": [
          "true",
          "false",
          "error",
          "null"
        ],
        "answer": 0
      },
      {
        "question": "parseInt('42px', 10) is…",
        "options": [
          "42",
          "NaN",
          "0",
          "42px"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(1));\nconsole.log(Number('42'), parseInt('42px'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "strings",
    "title": "Strings",
    "track": "javascript",
    "level": "intermediate",
    "order": 61,
    "estimatedMinutes": 34,
    "summary": "Strings store text. This lesson covers quotes, template literals, length, indexing, immutability, and essential string methods.",
    "objectives": [
      "Create strings with quotes and template literals",
      "Interpolate variables with ${}",
      "Use length, includes, slice, toUpperCase",
      "Explain strings are immutable"
    ],
    "whatIs": "### String creation\n\n```javascript\nconst single = 'hello';\nconst double = \"world\";\nconst name = 'Alice';\nconst greeting = `Hello, ${name}!`;  // template literal\n```\n\n**Template literals** — backticks, multiline, `${expression}` interpolation.\n\n### Key methods\n\n```javascript\nconst s = 'Hello';\ns.length;              // 5\ns.includes('ell');     // true\ns.slice(1, 4);         // 'ell'\ns.toUpperCase();       // 'HELLO'\ns.trim();              // whitespace ends\n```\n\n**Immutable** — methods return new strings; original unchanged.",
    "whyUse": "UI text, URLs, form validation, template building, API messages.",
    "whenToUse": "**Template literals** for interpolation. **slice** substring. **split/join** parse CSV-like.",
    "steps": [
      {
        "title": "Template literal",
        "body": "Build sentence with ${variables}."
      },
      {
        "title": "includes test",
        "body": "Validate email contains '@' (simple check)."
      },
      {
        "title": "slice",
        "body": "Extract first 3 chars."
      },
      {
        "title": "Immutability",
        "body": "s.toUpperCase() — s still 'Hello'."
      },
      {
        "title": "Multiline",
        "body": "Backtick string with line breaks."
      }
    ],
    "example": "```javascript\nfunction formatLabel(user) {\n  return `${user.firstName} ${user.lastName} (${user.role})`.trim();\n}\n```",
    "realWorld": "React JSX text. URL builders. Slug generation. i18n string templates.",
    "commonMistakes": "1. **Single vs double quote** — same in JS\n2. **' vs ` for interpolation** — only backticks\n3. **Emoji length** — .length may not match visual chars",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Strings by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Strings example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Strings: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Strings to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Interpolation needs…",
        "options": [
          "Single quotes",
          "Backticks",
          "HTML only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Strings are immutable means…",
        "options": [
          "Cannot change original — methods return new",
          "Cannot read",
          "Always empty",
          "Are numbers"
        ],
        "answer": 0
      },
      {
        "question": "'hello'.includes('ell') is…",
        "options": [
          "true",
          "false",
          "NaN",
          "null"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const s = 'Hello';\nconsole.log(s.length, s[0], s.includes('ell'));\nconsole.log(`Template ${s}!`);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "arrays",
    "title": "Arrays",
    "track": "javascript",
    "level": "intermediate",
    "order": 62,
    "estimatedMinutes": 36,
    "summary": "Arrays are ordered lists — the most used data structure in JavaScript. This lesson covers creation, indexing, length, push/pop, and iteration.",
    "objectives": [
      "Create arrays and access by index",
      "Use push, pop, shift, unshift",
      "Iterate with for...of and forEach",
      "Understand length and last index"
    ],
    "whatIs": "### Array basics\n\n```javascript\nconst fruits = ['apple', 'banana', 'cherry'];\nconsole.log(fruits[0]);    // apple\nconsole.log(fruits.length); // 3\nfruits.push('date');       // end\nfruits.pop();              // remove end\n```\n\n| Method | Effect |\n|--------|--------|\n| push | add end |\n| pop | remove end |\n| shift | remove start |\n| unshift | add start |\n\n**Zero-indexed** — last index is `length - 1`.\n\n```javascript\nconst mixed = [1, 'two', true, { x: 1 }];\n```\n\nArrays are objects — typeof 'object'.",
    "whyUse": "Lists of users, cart items, search results, tags, timeline posts.",
    "whenToUse": "**Array** ordered list. **map/filter/reduce** transforms (next lesson). **Set** unique values only.",
    "steps": [
      {
        "title": "Create and index",
        "body": "Access first and last element."
      },
      {
        "title": "push/pop",
        "body": "Stack behavior at end."
      },
      {
        "title": "for...of iteration",
        "body": "Log each fruit."
      },
      {
        "title": "forEach",
        "body": "fruits.forEach((f, i) => console.log(i, f))."
      },
      {
        "title": "includes",
        "body": "fruits.includes('banana') → true."
      }
    ],
    "example": "```javascript\nconst todos = [];\ntodos.push({ text: 'Learn JS', done: false });\ntodos.push({ text: 'Build app', done: false });\ntodos[0].done = true;\nconsole.log(todos.filter(t => !t.done).length, 'remaining');\n```",
    "realWorld": "React .map() renders lists. API arrays of records. Shopping cart lines.",
    "commonMistakes": "1. **Index out of bounds** — undefined not error\n2. **Sparse arrays** — holes behave oddly\n3. **for...in on arrays**\n4. **Mutating while iterating** — skip items",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Create, read, update, and iterate an array.\n\n**Part A — CRUD** — Start with `const todos = ['learn HTML', 'learn CSS']`. Push a third item. Log todos[0] and todos.length.\n\n**Part B — Loop** — Use `for...of` to log each todo prefixed with `- `.\n\n**Part C — Transform** — Use `.map` to produce array of uppercase strings. Log result without mutating original.\n\n**Done when:** Original array unchanged after map; loop output is correct.",
    "quiz": [
      {
        "question": "First index in array is…",
        "options": [
          "1",
          "0",
          "-1",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "push adds to…",
        "options": [
          "Start",
          "End",
          "Middle only",
          "Deletes all"
        ],
        "answer": 1
      },
      {
        "question": "typeof [] is…",
        "options": [
          "array",
          "object",
          "list",
          "json"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const fruits = ['apple', 'banana'];\nfruits.push('cherry');\nconsole.log(fruits[0], fruits.length);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "typed-arrays",
    "title": "Typed Arrays",
    "track": "javascript",
    "level": "advanced",
    "order": 63,
    "estimatedMinutes": 36,
    "summary": "Typed arrays are fixed-length binary buffers for raw bytes — essential for WebGL, audio, files, and WASM. This lesson covers ArrayBuffer, views, and Uint8Array.",
    "objectives": [
      "Create ArrayBuffer and typed views like Uint8Array",
      "Explain shared buffer, different interpretations",
      "Convert between buffers and regular arrays",
      "Know when typed arrays beat normal arrays"
    ],
    "whatIs": "### Buffer + views\n\n```javascript\nconst buffer = new ArrayBuffer(8); // 8 bytes raw\nconst view = new Uint8Array(buffer);\n\nview[0] = 255;\nview[1] = 1;\nconsole.log(view.length); // 8\n```\n\n| Type | Bytes per element | Use |\n|------|-------------------|-----|\n| Uint8Array | 1 | bytes, files |\n| Int16Array | 2 | audio samples |\n| Float32Array | 4 | graphics coords |\n| Float64Array | 8 | high precision |\n\n```javascript\nconst floats = new Float32Array([1.5, 2.5, 3.5]);\nconst doubled = floats.map(x => x * 2); // returns regular Array!\n\n// Multiple views same buffer\nconst buf = new ArrayBuffer(4);\nconst u8 = new Uint8Array(buf);\nconst u16 = new Uint16Array(buf);\nu16[0] = 256;\nconsole.log(u8[0], u8[1]); // 0 1 — little-endian\n```",
    "whyUse": "Performance, binary protocols, canvas ImageData, fetch ArrayBuffer, WebCrypto.",
    "whenToUse": "**Binary data** and interop with C/WASM. **Normal arrays** for general app logic.",
    "steps": [
      {
        "title": "Allocate buffer",
        "body": "new ArrayBuffer(16) — raw, no index access."
      },
      {
        "title": "Uint8Array view",
        "body": "Fill bytes 0-255."
      },
      {
        "title": "Shared buffer two views",
        "body": "Write u16, read u8 bytes."
      },
      {
        "title": "From array",
        "body": "new Int16Array([1,2,3])"
      },
      {
        "title": "Blob/file",
        "body": "fetch → arrayBuffer → Uint8Array."
      }
    ],
    "example": "```javascript\nfunction sumBytes(buffer) {\n  const bytes = new Uint8Array(buffer);\n  let total = 0;\n  for (const b of bytes) total += b;\n  return total;\n}\n\nconst buf = new Uint8Array([10, 20, 30]).buffer;\nconsole.log(sumBytes(buf)); // 60\n```",
    "realWorld": "PNG decoding, Web Audio PCM, socket.io binary, TensorFlow.js tensors.",
    "commonMistakes": "1. **Treating ArrayBuffer like array** — need view\n2. **Endianness surprises**\n3. **map returns regular Array not typed**\n4. **Huge allocations without pooling in games**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for Typed Arrays.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "Uint8Array elements are…",
        "options": [
          "0-255 integers",
          "strings",
          "objects",
          "booleans only"
        ],
        "answer": 0
      },
      {
        "question": "ArrayBuffer stores…",
        "options": [
          "Raw bytes",
          "JSON",
          "DOM nodes",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "Multiple typed views on one buffer…",
        "options": [
          "Share same memory",
          "Are always copies",
          "Cannot exist",
          "Only in Node"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const bytes = new Uint8Array([0, 255, 128]);\nconsole.log(bytes[0], bytes.length);\nconst buffer = new ArrayBuffer(8);\nconst view = new Int32Array(buffer);\nview[0] = 42;\nconsole.log(view[0]);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "array-methods",
    "title": "Array Methods",
    "track": "javascript",
    "level": "intermediate",
    "order": 64,
    "estimatedMinutes": 40,
    "summary": "map, filter, and reduce transform arrays without manual for-loops. This lesson teaches each method with line-by-line examples — the foundation of React lists and data processing.",
    "objectives": [
      "Use map to transform every element into a new array",
      "Use filter to keep elements matching a condition",
      "Use reduce to aggregate to a single value",
      "Choose map/filter/reduce vs for-loop appropriately"
    ],
    "whatIs": "### The big three\n\n```javascript\nconst nums = [1, 2, 3, 4];\n\nconst doubled = nums.map(n => n * 2);        // [2,4,6,8]\nconst evens = nums.filter(n => n % 2 === 0); // [2,4]\nconst sum = nums.reduce((acc, n) => acc + n, 0); // 10\n```\n\n| Method | Returns | Callback args |\n|--------|---------|---------------|\n| map | New array same length | (item, index, array) |\n| filter | New array subset | (item, index, array) |\n| reduce | Single accumulated value | (acc, item, index, array) |\n\n**Immutable style** — original nums unchanged (map/filter return new arrays).",
    "whyUse": "React renders lists with .map. Data pipelines. Readable declarative code vs imperative loops.",
    "whenToUse": "**map** transform UI list. **filter** search/sort subset. **reduce** sum, group, flatten. **find/some/every** for single check.",
    "steps": [
      {
        "title": "map prices",
        "body": "Double each price in products array."
      },
      {
        "title": "filter adults",
        "body": "users.filter(u => u.age >= 18)"
      },
      {
        "title": "reduce total",
        "body": "cart.reduce((sum, item) => sum + item.price, 0)"
      },
      {
        "title": "Chain",
        "body": "users.filter(adult).map(u => u.name)"
      },
      {
        "title": "Compare for-loop",
        "body": "Rewrite map version as for — see verbosity."
      }
    ],
    "example": "```javascript\nconst orders = [\n  { id: 1, total: 50, status: 'paid' },\n  { id: 2, total: 120, status: 'pending' },\n  { id: 3, total: 30, status: 'paid' },\n];\n\nconst paidTotal = orders\n  .filter(o => o.status === 'paid')\n  .map(o => o.total)\n  .reduce((sum, t) => sum + t, 0);\n\nconsole.log(paidTotal); // 80\n```",
    "realWorld": "React: items.map(item => <Card key={item.id} />). Analytics dashboards. CSV processing.",
    "commonMistakes": "1. **map without return** in {} body — undefined array\n2. **mutating in map** — use map for new data\n3. **reduce without initial value** — bugs on empty array\n4. **forEach when map needed** — forEach returns undefined",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for Array Methods.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "map returns…",
        "options": [
          "Same mutated array",
          "New array same length",
          "Single number",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "reduce needs initial value when…",
        "options": [
          "Never",
          "Safer always — especially sum/empty",
          "Only strings",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "filter keeps elements where callback…",
        "options": [
          "Returns truthy",
          "Returns 0",
          "Throws",
          "Is async only"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const nums = [1, 2, 3, 4];\nconsole.log(nums.map(n => n * 2));\nconsole.log(nums.filter(n => n > 2));\nconsole.log(nums.reduce((s, n) => s + n, 0));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "iterables",
    "title": "Iterables",
    "track": "javascript",
    "level": "intermediate",
    "order": 65,
    "estimatedMinutes": 32,
    "summary": "Iterable objects implement Symbol.iterator so for..of, spread, and destructuring can consume them. This lesson builds custom iteration and connects to generators.",
    "objectives": [
      "Identify built-in iterables: Array, String, Map, Set",
      "Use for..of and spread on iterables",
      "Implement custom iterable with Symbol.iterator",
      "Return iterator with next() yielding { value, done }"
    ],
    "whatIs": "### Iterable protocol\n\nObject with `[Symbol.iterator]()` returning iterator.\n\nIterator has `next()` returning `{ value, done }`.\n\n```javascript\nconst range = {\n  from: 1,\n  to: 3,\n  [Symbol.iterator]() {\n    let current = this.from;\n    const last = this.to;\n    return {\n      next() {\n        if (current <= last) {\n          return { value: current++, done: false };\n        }\n        return { done: true };\n      },\n    };\n  },\n};\n\nfor (const n of range) console.log(n); // 1, 2, 3\nconsole.log([...range]); // [1, 2, 3]\n```\n\n### Built-in iterables\n\n| Iterable | Notes |\n|----------|-------|\n| Array | values in order |\n| String | Unicode code units |\n| Map | [key, value] pairs |\n| Set | values |\n| NodeList | DOM collection |\n\n```javascript\nconst [a, b] = 'hi'; // destructuring uses iterator\n```",
    "whyUse": "Custom collections. Lazy sequences. Library APIs that work with for..of. Generator foundation.",
    "whenToUse": "**Custom data structures** users will loop. **Generators** for simpler iterables (advanced).",
    "steps": [
      {
        "title": "for..of array",
        "body": "for (const x of [1,2,3])"
      },
      {
        "title": "String iterate",
        "body": "for (const ch of 'hi')"
      },
      {
        "title": "Manual iterator",
        "body": "const it = arr[Symbol.iterator](); it.next() twice."
      },
      {
        "title": "Custom range",
        "body": "Implement object above — spread into array."
      },
      {
        "title": "Map pairs",
        "body": "for (const [k,v] of map)"
      }
    ],
    "example": "```javascript\nclass Queue {\n  #items = [];\n  enqueue(item) { this.#items.push(item); }\n  [Symbol.iterator]() {\n    return this.#items[Symbol.iterator]();\n  }\n}\n\nconst q = new Queue();\nq.enqueue('a');\nq.enqueue('b');\nconsole.log([...q]); // ['a', 'b']\n```",
    "realWorld": "Fetch streams async iteration. React children helpers. lodash lazy chains (legacy).",
    "commonMistakes": "1. **for..in on arrays** — keys not values\n2. **Iterable vs Array** — spread works on both but APIs differ\n3. **Iterator not returning { done: true }** — infinite loop\n4. **Mutating during iteration** — skipped/shifted elements",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Iterables by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Iterables example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Iterables: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Iterables to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Symbol.iterator makes object…",
        "options": [
          "Iterable",
          "Promise",
          "Frozen",
          "JSON"
        ],
        "answer": 0
      },
      {
        "question": "next() returns…",
        "options": [
          "value and done",
          "Only value",
          "Promise",
          "Array"
        ],
        "answer": 0
      },
      {
        "question": "for..of works on…",
        "options": [
          "Iterables",
          "Plain objects by default",
          "null",
          "Functions only"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const range = {\n  from: 1, to: 3,\n  *[Symbol.iterator]() {\n    for (let i = this.from; i <= this.to; i++) yield i;\n  }\n};\nfor (const n of range) console.log(n);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "map-and-set",
    "title": "Map and Set",
    "track": "javascript",
    "level": "intermediate",
    "order": 66,
    "estimatedMinutes": 34,
    "summary": "Map stores key-value pairs with any key type; Set stores unique values. This lesson compares them to Object and Array for collections and deduplication.",
    "objectives": [
      "Create Map and Set with basic operations",
      "Iterate Map entries and Set values",
      "Choose Map over Object for non-string keys",
      "Deduplicate arrays with Set"
    ],
    "whatIs": "### Map\n\n```javascript\nconst map = new Map();\nmap.set('name', 'Ada');\nmap.set(42, 'answer');\nmap.set({ id: 1 }, 'obj key');\n\nconsole.log(map.get('name')); // Ada\nconsole.log(map.size);        // 3\nmap.delete(42);\n```\n\n### Set\n\n```javascript\nconst set = new Set([1, 2, 2, 3]);\nconsole.log(set.size); // 3\nset.add(4);\nset.has(2); // true\n\nconst unique = [...new Set([1, 1, 2])]; // [1, 2]\n```\n\n### Map vs Object\n\n| | Map | Object |\n|---|-----|--------|\n| Keys | Any type | string/Symbol |\n| Size | .size | manual count |\n| Order | insertion | mostly insertion |\n| Default keys | none | prototype chain |\n| JSON | no | yes |\n\n```javascript\nfor (const [key, value] of map) {\n  console.log(key, value);\n}\n```",
    "whyUse": "Cache by object id. Frequency counts. Unique tags. Avoid prototype pollution on dictionaries.",
    "whenToUse": "**Map** for dynamic keys and frequent add/delete. **Set** for uniqueness. **Object** for fixed-shape records and JSON.",
    "steps": [
      {
        "title": "Map set/get",
        "body": "Use object and number as keys."
      },
      {
        "title": "Map iteration",
        "body": "map.keys(), map.values(), map.entries()."
      },
      {
        "title": "Set dedupe",
        "body": "[...new Set(arr)]"
      },
      {
        "title": "Object.fromEntries",
        "body": "Map → object when need JSON."
      },
      {
        "title": "Frequency map",
        "body": "Count words with Map."
      }
    ],
    "example": "```javascript\nfunction wordCount(text) {\n  const counts = new Map();\n  for (const word of text.toLowerCase().split(/\\s+/)) {\n    counts.set(word, (counts.get(word) ?? 0) + 1);\n  }\n  return counts;\n}\n\nconsole.log(wordCount('hi hi bye'));\n// Map { 'hi' => 2, 'bye' => 1 }\n```",
    "realWorld": "React state normalization by id. Analytics unique visitors Set. LRU caches with Map insertion order.",
    "commonMistakes": "1. **Using object as map** — keys become '[object Object]'\n2. **Forgetting Set compares like ===** — NaN unique each add (use Map)\n3. **Mutating Set while iterating**\n4. **JSON.stringify(Map)** — {} empty",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for Map and Set.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "Map keys can be…",
        "options": [
          "Any type including objects",
          "Only strings",
          "Only numbers",
          "Only symbols"
        ],
        "answer": 0
      },
      {
        "question": "new Set([1,1,2]).size is…",
        "options": [
          "1",
          "2",
          "3",
          "0"
        ],
        "answer": 1
      },
      {
        "question": "Prefer Map over Object when…",
        "options": [
          "Keys are objects or dynamic",
          "Sending JSON only",
          "Need prototype",
          "No iteration"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const map = new Map([['a', 1], ['b', 2]]);\nconst set = new Set([1, 2, 2, 3]);\nconsole.log(map.get('a'), set.size);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "weakmap-weakset",
    "title": "WeakMap and WeakSet",
    "track": "javascript",
    "level": "advanced",
    "order": 67,
    "estimatedMinutes": 32,
    "summary": "WeakMap and WeakSet hold object keys weakly — entries disappear when the key object is garbage-collected. This lesson covers private metadata and cache patterns.",
    "objectives": [
      "Create WeakMap and WeakSet with object keys only",
      "Explain weak references and GC interaction",
      "Use WeakMap for private data attached to objects",
      "Know WeakMap is not iterable"
    ],
    "whatIs": "### WeakMap\n\n```javascript\nconst wm = new WeakMap();\nlet obj = { id: 1 };\n\nwm.set(obj, { secret: 'token' });\nconsole.log(wm.get(obj).secret); // token\n\nobj = null; // { id: 1 } unreachable — WeakMap entry may be collected\n```\n\n| | Map | WeakMap |\n|---|-----|---------|\n| Keys | any | objects only |\n| Iterable | yes | **no** |\n| size | yes | **no** |\n| GC | strong refs | weak keys |\n\n### WeakSet\n\n```javascript\nconst visited = new WeakSet();\nlet node = { tag: 'div' };\nvisited.add(node);\nvisited.has(node); // true\n```\n\n### Private data pattern\n\n```javascript\nconst privateData = new WeakMap();\n\nclass Account {\n  constructor(balance) {\n    privateData.set(this, { balance });\n  }\n  getBalance() {\n    return privateData.get(this).balance;\n  }\n}\n```",
    "whyUse": "Avoid memory leaks in caches keyed by DOM nodes. Hide implementation details. Library metadata.",
    "whenToUse": "**DOM/node metadata** without leak. **Private fields** — prefer #field in modern classes. **Not** for general dictionaries.",
    "steps": [
      {
        "title": "WeakMap set/get",
        "body": "Key must be object — primitive throws."
      },
      {
        "title": "No iteration",
        "body": "Try wm.keys() — undefined, not supported."
      },
      {
        "title": "GC thought experiment",
        "body": "Drop last ref to key — entry collectible."
      },
      {
        "title": "WeakSet membership",
        "body": "Track processed objects without leak."
      },
      {
        "title": "Compare # private field",
        "body": "Modern class #x replaces many WeakMap patterns."
      }
    ],
    "example": "```javascript\nconst cache = new WeakMap();\n\nfunction expensiveRender(element) {\n  if (cache.has(element)) return cache.get(element);\n  const result = { html: '<div>...</div>', ts: Date.now() };\n  cache.set(element, result);\n  return result;\n}\n```",
    "realWorld": "Polyfills attaching meta to DOM. Metabook keeping private state. Vue 2 reactivity (historical internals).",
    "commonMistakes": "1. **Primitive keys in WeakMap**\n2. **Expecting to list all entries**\n3. **Using WeakMap as general cache with string keys**\n4. **Assuming immediate GC after null** — timing is engine-dependent",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for WeakMap and WeakSet.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "WeakMap keys must be…",
        "options": [
          "Objects",
          "Strings",
          "Numbers",
          "Any primitive"
        ],
        "answer": 0
      },
      {
        "question": "WeakMap is not…",
        "options": [
          "Iterable",
          "A constructor",
          "Usable with objects",
          "In ES6"
        ],
        "answer": 0
      },
      {
        "question": "Weak references allow GC when…",
        "options": [
          "Key object unreachable",
          "Map is empty",
          "JSON.stringify called",
          "setTimeout fires"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// WeakMap and WeakSet\nconsole.log(\"WeakMap and WeakSet — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "object-keys-values",
    "title": "Object.keys, values, entries",
    "track": "javascript",
    "level": "intermediate",
    "order": 68,
    "estimatedMinutes": 30,
    "summary": "Object.keys, values, entries, and static methods like assign and freeze inspect and manipulate objects. This lesson maps the Object toolkit.",
    "objectives": [
      "Use Object.keys, values, entries, and fromEntries",
      "Copy and merge with Object.assign",
      "Freeze and seal objects for immutability",
      "Check properties with hasOwn and in operator"
    ],
    "whatIs": "### Enumeration and conversion\n\n```javascript\nconst user = { id: 1, name: 'Ada', role: 'admin' };\n\nObject.keys(user);    // ['id', 'name', 'role']\nObject.values(user);  // [1, 'Ada', 'admin']\nObject.entries(user); // [['id',1], ['name','Ada'], ...]\n\nconst clone = Object.fromEntries(Object.entries(user));\n```\n\n### assign and defineProperty\n\n```javascript\nconst defaults = { theme: 'light', lang: 'en' };\nconst config = Object.assign({}, defaults, { theme: 'dark' });\n```\n\n### Immutability helpers\n\n| Method | Effect |\n|--------|--------|\n| `Object.freeze(obj)` | no add/change/delete |\n| `Object.seal(obj)` | no add/delete, can change |\n| `Object.preventExtensions(obj)` | no new properties |\n\n```javascript\nconst frozen = Object.freeze({ x: 1 });\nfrozen.x = 2; // fails silently or throws in strict\n```\n\n### Own vs inherited\n\n```javascript\n'toString' in {};        // true — inherited\nObject.hasOwn({}, 'toString'); // false\n```",
    "whyUse": "Transform objects for APIs. Immutable config. Loop keys safely. Merge options objects.",
    "whenToUse": "**entries** for Map conversion. **assign** shallow merge. **freeze** dev constants — deep immutability needs libraries.",
    "steps": [
      {
        "title": "keys/values/entries",
        "body": "Same object — three views."
      },
      {
        "title": "fromEntries",
        "body": "Reverse entries to object."
      },
      {
        "title": "assign merge",
        "body": "Merge two option objects."
      },
      {
        "title": "hasOwn",
        "body": "Distinguish own vs inherited prop."
      },
      {
        "title": "freeze demo",
        "body": "Try mutate frozen — observe failure."
      }
    ],
    "example": "```javascript\nfunction pick(obj, keys) {\n  return Object.fromEntries(\n    keys.filter(k => Object.hasOwn(obj, k)).map(k => [k, obj[k]])\n  );\n}\n\nconst user = { id: 1, name: 'Ada', password: 'secret' };\nconsole.log(pick(user, ['id', 'name']));\n```",
    "realWorld": "Form field whitelist before API POST. Env config merge. Immutable Redux state patterns (freeze in dev).",
    "commonMistakes": "1. **for..in without hasOwn** — lists inherited keys\n2. **Thinking freeze is deep**\n3. **Object.assign mutates first argument**\n4. **keys only strings/symbols** — skips non-enumerable",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Object.keys, values, entries by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Object.keys, values, entries example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Object.keys, values, entries: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Object.keys, values, entries to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Object.entries returns…",
        "options": [
          "Key-value pairs array",
          "Only keys",
          "Only values",
          "Map object"
        ],
        "answer": 0
      },
      {
        "question": "Object.freeze prevents…",
        "options": [
          "All JS execution",
          "Mutating that object",
          "Network",
          "Parsing JSON"
        ],
        "answer": 1
      },
      {
        "question": "Object.hasOwn(obj,'x') checks…",
        "options": [
          "Own property only",
          "Prototype chain",
          "Array length",
          "Symbol.iterator"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const obj = { a: 1, b: 2 };\nconsole.log(Object.keys(obj));\nconsole.log(Object.values(obj));\nconsole.log(Object.entries(obj));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "destructuring",
    "title": "Destructuring Assignment",
    "track": "javascript",
    "level": "intermediate",
    "order": 69,
    "estimatedMinutes": 36,
    "summary": "Destructuring unpacks values from arrays and properties from objects into variables. This lesson covers defaults, rest, nested destructuring, and function parameters.",
    "objectives": [
      "Destructure arrays with const [a, b] = arr",
      "Destructure objects with const { name } = user",
      "Use defaults and rest in destructuring",
      "Destructure function parameters"
    ],
    "whatIs": "### Array destructuring\n\n```javascript\nconst [first, second, ...rest] = [10, 20, 30, 40];\n// first 10, second 20, rest [30,40]\n```\n\n### Object destructuring\n\n```javascript\nconst user = { name: 'Alice', age: 25, city: 'London' };\nconst { name, age } = user;\nconst { country = 'UK' } = user; // default\n```\n\n### Function params\n\n```javascript\nfunction greet({ name, greeting = 'Hello' }) {\n  return greeting + ', ' + name;\n}\n```\n\n### Rename while destructuring\n\n```javascript\nconst { name: userName } = user;\n```",
    "whyUse": "Clean API response handling. React props: function Card({ title, children }). Swap variables.",
    "whenToUse": "**Object destructuring** for options objects, props, API JSON. **Array** for coordinates, useState tuple.",
    "steps": [
      {
        "title": "Array basics",
        "body": "const [x,y] = [1,2]"
      },
      {
        "title": "Object basics",
        "body": "const {name, age} = user"
      },
      {
        "title": "Defaults",
        "body": "{ role = 'guest' } when missing"
      },
      {
        "title": "Rest",
        "body": "const {id, ...fields} = user — fields has rest"
      },
      {
        "title": "useState preview",
        "body": "const [count, setCount] = useState(0) — array destructure"
      }
    ],
    "example": "```javascript\nfunction printUser({ name, age, role = 'user' }) {\n  console.log(name, age, role);\n}\nprintUser({ name: 'Bob', age: 30 });\n```",
    "realWorld": "Every React component with props. Express req destructuring. Config objects in Vite/Next.",
    "commonMistakes": "1. **Destructuring null** — error; optional chaining first\n2. **Wrong property name** — undefined silently\n3. **Deep destructure on missing path** — crash\n4. **Over-destructuring** — hurts readability",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Destructuring Assignment by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Destructuring Assignment example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Destructuring Assignment: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Destructuring Assignment to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "const {x} = {x:1} sets x to…",
        "options": [
          "1",
          "undefined",
          "object",
          "error"
        ],
        "answer": 0
      },
      {
        "question": "const [a,...rest] = [1,2,3] rest is…",
        "options": [
          "[2,3]",
          "[1,2,3]",
          "3",
          "undefined"
        ],
        "answer": 0
      },
      {
        "question": "useState returns array destructure for…",
        "options": [
          "count and setter",
          "CSS only",
          "fetch",
          "HTML"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const [a, b] = [1, 2];\nconst { name, age } = { name: 'Alice', age: 25 };\nconsole.log(a, b, name, age);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "date-and-time",
    "title": "Date and Time",
    "track": "javascript",
    "level": "intermediate",
    "order": 70,
    "estimatedMinutes": 36,
    "summary": "The Date object represents moments in time — with quirks. This lesson covers creation, timestamps, parsing, and modern Intl alternatives.",
    "objectives": [
      "Create Date from components, strings, and timestamps",
      "Use getTime and Date.now for numeric comparison",
      "Format with toISOString and Intl.DateTimeFormat",
      "Avoid parsing ambiguous date strings"
    ],
    "whatIs": "### Creating dates\n\n```javascript\nconst now = new Date();\nconst specific = new Date(2026, 5, 5); // month 0-indexed: June 5, 2026 local\nconst fromMs = new Date(1_700_000_000_000);\nconst fromIso = new Date('2026-06-05T12:00:00.000Z');\n```\n\n### Comparison mental model\n\nCompare **timestamps** (numbers), not Date objects with ===.\n\n```javascript\nconst a = new Date('2026-01-01');\nconst b = new Date('2026-01-01');\na === b; // false — different objects\na.getTime() === b.getTime(); // true\n```\n\n### Formatting\n\n```javascript\nnow.toISOString(); // UTC: 2026-06-05T...\nnew Intl.DateTimeFormat('en-GB', {\n  dateStyle: 'medium',\n  timeStyle: 'short',\n}).format(now);\n```\n\n| Pitfall | Fix |\n|---------|-----|\n| Month 0-indexed | January is 0 |\n| Parsing '01/02/2026' | ambiguous US/EU — use ISO |\n| Mutating Date | methods like setMonth mutate in place |",
    "whyUse": "Timestamps, scheduling, expiry, age calculation, locale-aware display.",
    "whenToUse": "**Date.now()** for performance. **ISO strings** for APIs. **Intl** for user-facing format. **Temporal** (stage 3) future improvement.",
    "steps": [
      {
        "title": "Date.now",
        "body": "Log timestamp — number of ms since epoch."
      },
      {
        "title": "ISO parse",
        "body": "new Date('2026-06-05T00:00:00Z')"
      },
      {
        "title": "Compare getTime",
        "body": "Sort array of dates by getTime()."
      },
      {
        "title": "Intl format",
        "body": "Format for de-DE locale."
      },
      {
        "title": "UTC vs local",
        "body": "getHours vs getUTCHours on same Date."
      }
    ],
    "example": "```javascript\nfunction isExpired(isoDate, ttlMs) {\n  const created = new Date(isoDate).getTime();\n  return Date.now() - created > ttlMs;\n}\n\nfunction formatRelative(isoDate, locale = 'en') {\n  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });\n  const diffDays = Math.round((new Date(isoDate) - Date.now()) / 86400000);\n  return rtf.format(diffDays, 'day');\n}\n```",
    "realWorld": "JWT exp. Session cookies. 'Posted 2 hours ago' UI. Cron schedulers. Analytics event timestamps.",
    "commonMistakes": "1. **Month off-by-one**\n2. **=== two Date objects**\n3. **Parsing locale date strings**\n4. **Ignoring timezone in displays**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Date and Time by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Date and Time example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Date and Time: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Date and Time to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Date month argument is…",
        "options": [
          "1-indexed",
          "0-indexed",
          "Named only",
          "Ignored"
        ],
        "answer": 1
      },
      {
        "question": "Compare dates reliably with…",
        "options": [
          "=== on Date objects",
          "getTime() numbers",
          "toString",
          "typeof"
        ],
        "answer": 1
      },
      {
        "question": "ISO 8601 strings are…",
        "options": [
          "Ambiguous local",
          "Good for API storage",
          "CSS format",
          "Binary"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const now = new Date();\nconsole.log(now.toISOString());\nconsole.log(now.getFullYear(), now.getMonth() + 1);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "json-methods",
    "title": "JSON Methods",
    "track": "javascript",
    "level": "intermediate",
    "order": 71,
    "estimatedMinutes": 30,
    "summary": "JSON.stringify and JSON.parse convert between JavaScript values and JSON text. This lesson covers the format limits, revivers, replacers, and API payloads.",
    "objectives": [
      "Serialize objects with JSON.stringify",
      "Parse JSON strings with JSON.parse safely",
      "List values JSON cannot represent",
      "Use replacer and reviver for custom transforms"
    ],
    "whatIs": "### Basic round trip\n\n```javascript\nconst user = { id: 1, name: 'Ada', active: true, tags: ['js'] };\nconst json = JSON.stringify(user);\n// '{\"id\":1,\"name\":\"Ada\",\"active\":true,\"tags\":[\"js\"]}'\n\nconst back = JSON.parse(json);\nback.name; // 'Ada'\n```\n\n### JSON supports\n\n| Type | In JSON? |\n|------|----------|\n| object, array | yes |\n| string, number, boolean, null | yes |\n| undefined, function, Symbol | **no** — omitted or null |\n| Date | becomes string if you convert |\n| Infinity, NaN | **invalid JSON** |\n\n```javascript\nJSON.stringify({ a: 1, b: undefined, c: () => {} });\n// '{\"a\":1}' — b and c dropped\n\nJSON.stringify({ x: 1 }, null, 2); // pretty print indent 2\n```\n\n### Reviver / replacer\n\n```javascript\nconst text = '{\"created\":\"2026-06-05T00:00:00.000Z\"}';\nconst data = JSON.parse(text, (key, value) => {\n  if (key === 'created') return new Date(value);\n  return value;\n});\n```",
    "whyUse": "REST APIs, localStorage, config files, logging. Universal data interchange format.",
    "whenToUse": "**API bodies** and storage. **Not** for functions, circular structures (without custom handling), or binary.",
    "steps": [
      {
        "title": "stringify object",
        "body": "Log JSON string — note double quotes."
      },
      {
        "title": "parse back",
        "body": "typeof JSON.parse('{\\\"a\\\":1}')"
      },
      {
        "title": "Lost values",
        "body": "stringify { fn: () => {}, u: undefined }."
      },
      {
        "title": "Pretty print",
        "body": "JSON.stringify(obj, null, 2) for debugging."
      },
      {
        "title": "try/catch parse",
        "body": "Invalid JSON throws SyntaxError."
      }
    ],
    "example": "```javascript\nfunction safeParse(json, fallback = null) {\n  try {\n    return JSON.parse(json);\n  } catch {\n    return fallback;\n  }\n}\n\nfunction toApiPayload(obj) {\n  return JSON.stringify(obj, (key, value) => {\n    if (value instanceof Date) return value.toISOString();\n    return value;\n  });\n}\n```",
    "realWorld": "fetch body/response.json(). localStorage.setItem. package.json. Webhook payloads.",
    "commonMistakes": "1. **Circular reference stringify** — throws\n2. **Trusting parsed JSON without validation**\n3. **Assuming undefined round-trips**\n4. **Large number precision loss** — BigInt needs custom serializer",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand JSON Methods by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the JSON Methods example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to JSON Methods: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain JSON Methods to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "JSON.stringify drops…",
        "options": [
          "undefined function properties",
          "strings",
          "numbers",
          "booleans"
        ],
        "answer": 0
      },
      {
        "question": "JSON.parse on invalid JSON…",
        "options": [
          "Returns null",
          "Throws SyntaxError",
          "Returns undefined silently",
          "Fixes automatically"
        ],
        "answer": 1
      },
      {
        "question": "JSON keys must be…",
        "options": [
          "Double-quoted strings",
          "Single-quoted",
          "Unquoted",
          "Symbols"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const obj = { name: 'Alice', age: 25 };\nconst json = JSON.stringify(obj);\nconsole.log(json);\nconsole.log(JSON.parse(json));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "recursion",
    "title": "Recursion and Stack",
    "track": "javascript",
    "level": "intermediate",
    "order": 72,
    "estimatedMinutes": 34,
    "summary": "Recursion is when a function calls itself to solve smaller subproblems. This lesson covers base cases, call stacks, and when iteration is clearer.",
    "objectives": [
      "Write recursive functions with base and recursive cases",
      "Trace call stack depth for small inputs",
      "Convert simple recursion to loops",
      "Recognize stack overflow risks"
    ],
    "whatIs": "### Structure\n\nEvery recursion needs:\n\n1. **Base case** — stop condition\n2. **Recursive step** — smaller problem\n\n```javascript\nfunction factorial(n) {\n  if (n <= 1) return 1;           // base\n  return n * factorial(n - 1);      // recursive\n}\n\nfactorial(5); // 120\n```\n\n### Call stack mental model\n\n```text\nfactorial(3)\n  → 3 * factorial(2)\n        → 2 * factorial(1)\n              → 1  (base)\n        → 2 * 1 = 2\n  → 3 * 2 = 6\n```\n\n```javascript\nfunction sumArray(arr, i = 0) {\n  if (i >= arr.length) return 0;\n  return arr[i] + sumArray(arr, i + 1);\n}\n```\n\nDeep recursion (> ~10k) can **stack overflow**. Trees and DOM traversal often use recursion naturally.",
    "whyUse": "Tree/graph traversal. Nested comments. Divide-and-conquer algorithms. Expresses problem structure.",
    "whenToUse": "**Nested structures** (JSON tree, filesystem). **Simple math** — iteration often fine. **Tail calls** not optimized reliably in JS.",
    "steps": [
      {
        "title": "factorial trace",
        "body": "Log n at entry — see unwind order."
      },
      {
        "title": "Missing base case",
        "body": "See RangeError stack overflow."
      },
      {
        "title": "sum recursive",
        "body": "sumArray([1,2,3]) → 6."
      },
      {
        "title": "Loop rewrite",
        "body": "factorial with for loop — compare."
      },
      {
        "title": "Tree walk",
        "body": "Recursive print nested object keys."
      }
    ],
    "example": "```javascript\nfunction flatten(obj, prefix = '', out = {}) {\n  for (const [key, value] of Object.entries(obj)) {\n    const path = prefix ? `${prefix}.${key}` : key;\n    if (value && typeof value === 'object' && !Array.isArray(value)) {\n      flatten(value, path, out);\n    } else {\n      out[path] = value;\n    }\n  }\n  return out;\n}\n\nflatten({ a: { b: 1 }, c: 2 }); // { 'a.b': 1, c: 2 }\n```",
    "realWorld": "ESLint AST walkers. File system trees. React recursive components (Comment threads). JSON schema validation.",
    "commonMistakes": "1. **No base case**\n2. **Not progressing toward base** — infinite recursion\n3. **Deep recursion on large data** — use iterative or trampoline\n4. **Recursion where simple loop clearer**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Recursion and Stack by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Recursion and Stack example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Recursion and Stack: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Recursion and Stack to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Base case…",
        "options": [
          "Stops recursion",
          "Starts loop",
          "Parses JSON",
          "Creates class"
        ],
        "answer": 0
      },
      {
        "question": "Stack overflow means…",
        "options": [
          "Too many nested calls",
          "Out of RAM always",
          "Syntax error",
          "JSON invalid"
        ],
        "answer": 0
      },
      {
        "question": "factorial(0) typically returns…",
        "options": [
          "0",
          "1",
          "undefined",
          "NaN"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "rest-spread",
    "title": "Rest Parameters and Spread",
    "track": "javascript",
    "level": "intermediate",
    "order": 73,
    "estimatedMinutes": 34,
    "summary": "Rest collects remaining items into an array; spread expands arrays and objects. This lesson covers function params, array copy, and object merge.",
    "objectives": [
      "Use rest params function sum(...nums)",
      "Spread arrays for copy and concat",
      "Spread objects for shallow merge",
      "Distinguish rest vs spread by position"
    ],
    "whatIs": "### Rest — collect\n\n```javascript\nfunction sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3); // 6\n```\n\n### Spread — expand\n\n```javascript\nconst arr = [1, 2];\nconst more = [...arr, 3, 4]; // [1,2,3,4]\n\nconst defaults = { theme: 'light' };\nconst user = { ...defaults, name: 'Alice', theme: 'dark' };\n```\n\n**Same ... syntax** — rest in parameter/ destructuring position collects; spread in value position expands.",
    "whyUse": "Flexible function args. Immutable updates in React. Clone arrays/objects shallowly.",
    "whenToUse": "**Rest** unknown arg count. **Spread** copy, merge, pass array as individual args Math.max(...nums).",
    "steps": [
      {
        "title": "sum(...nums)",
        "body": "Pass any count of numbers."
      },
      {
        "title": "Array spread copy",
        "body": "const copy = [...arr]"
      },
      {
        "title": "Object merge",
        "body": "Later keys override in spread merge."
      },
      {
        "title": "Math.max spread",
        "body": "Math.max(...[3,9,1])"
      },
      {
        "title": "React setState preview",
        "body": "setUser({ ...user, name: 'New' })"
      }
    ],
    "example": "```javascript\nfunction createConfig(base, overrides) {\n  return { ...base, ...overrides, updatedAt: Date.now() };\n}\n```",
    "realWorld": "React state updates. Redux reducers. Function wrappers. ESLint spread preferred over Object.assign.",
    "commonMistakes": "1. **Shallow copy nested objects**\n2. **Rest must be last param**\n3. **Spread in wrong position**\n4. **Mutating after spread thinking it's deep clone**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Rest Parameters and Spread by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Rest Parameters and Spread example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Rest Parameters and Spread: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Rest Parameters and Spread to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "...nums in function param collects…",
        "options": [
          "Spread",
          "Rest arguments array",
          "CSS",
          "Error"
        ],
        "answer": 1
      },
      {
        "question": "[...arr, 3] …",
        "options": [
          "Mutates arr",
          "New array with 3 appended",
          "Deletes arr",
          "Returns number"
        ],
        "answer": 1
      },
      {
        "question": "{...a, ...b} merge…",
        "options": [
          "Deep clone",
          "Shallow — top-level keys",
          "Only arrays",
          "SQL"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }\nconsole.log(sum(1, 2, 3));\nconst arr = [1, 2];\nconsole.log([...arr, 3, 4]);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "closures-scope",
    "title": "Variable Scope and Closures",
    "track": "javascript",
    "level": "intermediate",
    "order": 74,
    "estimatedMinutes": 45,
    "summary": "A closure is when a function remembers variables from the place it was created — even after that outer function finished. This lesson builds the idea step by step with counters, privacy, and the patterns used in React hooks and event handlers.",
    "objectives": [
      "Define closure in plain language without jargon",
      "Build a makeCounter function and explain why it works",
      "Explain how closures enable private variables",
      "Recognize closures in real code (callbacks, hooks, debounce)"
    ],
    "whatIs": "### Start with scope\n\nWhen a function runs, it can access:\n1. Its **own** variables\n2. Variables from **outer** functions that still exist in memory\n3. **Global** variables\n\nA **closure** happens when an **inner function** keeps access to outer variables **after** the outer function has returned.\n\n### The classic example\n\n```javascript\nfunction makeCounter() {\n  let count = 0;  // outer variable — \"enclosed\" by inner function\n\n  return function () {\n    count = count + 1;\n    return count;\n  };\n}\n\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2\nconsole.log(counter()); // 3\n```\n\n**What happened:**\n1. `makeCounter` runs, creates `count = 0`, returns an inner function\n2. `makeCounter` finishes — but `count` is **not garbage collected** because the returned function still references it\n3. Each `counter()` call increments the **same** `count`\n\nThat persistent link — inner function + outer variables — is the **closure**.\n\n### Analogy: backpack\n\nThe inner function carries a **backpack** with variables from where it was born. It takes that backpack everywhere it goes, even after leaving the building.",
    "whyUse": "Closures are not academic — they power:\n\n- **Private state** — hide `count` from the rest of the program\n- **Factory functions** — `makeCounter`, `createLogger`, `buildValidator`\n- **Event handlers** — button click remembers which item was clicked\n- **React hooks** — `useState` closure holds state between renders\n- **Debounce/throttle** — timer IDs stored in closure scope\n- **Callbacks** — async code remembers request context\n\nIf you use JavaScript professionally, you use closures daily whether you name them or not.",
    "whenToUse": "**Use closure patterns when:**\n\n| Need | Closure approach |\n|------|------------------|\n| Hide implementation details | Outer function returns API, keeps secrets inside |\n| Each call needs its own state | `makeCounter()` vs `makeCounter()` — two independent counts |\n| Loop + event listeners | IIFE or `let` + closure to capture correct index |\n| Partial application | `const add5 = add(5)` remembers 5 |\n\n**Watch out in loops (historical bug):**\n\n```javascript\n// Wrong with var — all handlers log 3\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n// Fix: use let (block scope) or IIFE closure\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n```",
    "steps": [
      {
        "title": "Nested function reads outer variable",
        "body": "```javascript\nfunction outer() {\n  let message = 'Hello';\n  function inner() {\n    console.log(message);\n  }\n  inner();\n}\nouter(); // Hello\n```\n\n`inner` looks \"up\" the scope chain. This is **lexical scope** — where code is written determines what it can see."
      },
      {
        "title": "Inner function outlives outer",
        "body": "```javascript\nfunction outer() {\n  let message = 'Hello';\n  return function () {\n    console.log(message);\n  };\n}\nconst fn = outer();\nfn(); // Hello — outer() finished, message still alive\n```\n\n**This is the closure moment.** `fn` closed over `message`."
      },
      {
        "title": "Build makeCounter yourself",
        "body": "Type the counter example from scratch — don't paste.\n\nAfter it works, call `const counter2 = makeCounter()` and verify `counter` and `counter2` are independent (each returns 1 on first call)."
      },
      {
        "title": "Private variable pattern",
        "body": "```javascript\nfunction createBankAccount(initial) {\n  let balance = initial;\n\n  return {\n    deposit(amount) { balance += amount; },\n    getBalance() { return balance; },\n  };\n}\n\nconst account = createBankAccount(100);\naccount.deposit(50);\nconsole.log(account.getBalance()); // 150\n// balance is NOT accessible from outside\n```\n\nNo `balance` property on the returned object — only methods can touch it. **Encapsulation** via closure."
      },
      {
        "title": "Spot closure in a click handler",
        "body": "```javascript\nfunction attachLogger(label) {\n  return function () {\n    console.log(label, 'clicked');\n  };\n}\ndocument.querySelector('button').addEventListener('click', attachLogger('Submit'));\n```\n\nThe handler function remembers `label` from when `attachLogger` was called."
      }
    ],
    "example": "### Example — multiplier factory\n\n```javascript\nfunction multiply(factor) {\n  return function (number) {\n    return number * factor;\n  };\n}\n\nconst double = multiply(2);\nconst triple = multiply(3);\n\nconsole.log(double(5));  // 10\nconsole.log(triple(5));  // 15\n```\n\n`double` closes over `factor = 2`. `triple` closes over `factor = 3`. Same structure, different backpacks.\n\n---\n\n### Example — debounce (simplified)\n\n```javascript\nfunction debounce(fn, delay) {\n  let timeoutId;\n  return function (...args) {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => fn(...args), delay);\n  };\n}\n```\n\n`timeoutId` lives in closure — each debounced function has its own timer state.",
    "realWorld": "- **React useState:** State variable lives in closure tied to component instance\n- **lodash debounce/throttle:** Closure holds timer IDs\n- **Module pattern (pre-ES modules):** IIFE returned public API, private vars inside\n- **Interview question:** \"Explain closures\" — expect makeCounter-level answer",
    "commonMistakes": "1. **Thinking closure copies values at creation only for primitives in loops** — study the var vs let loop example until clear\n\n2. **Memory leaks** — closures holding large objects or DOM nodes when no longer needed\n\n3. **Defining closure without knowing it** — \"My callback doesn't work\" often means wrong variable captured\n\n4. **Overusing closures for simple cases** — sometimes plain object or class is clearer",
    "tryIt": "### Practice\n\n1. Write `makeCounter(start)` accepting optional start value (default 0)\n2. Write `createGreeter(greeting)` returning `function(name) { return greeting + ', ' + name }`\n3. Create `const sayHi = createGreeter('Hi')` and call `sayHi('Alice')`\n\n**Challenge:** Write `once(fn)` that runs `fn` only the first time it's called, then ignores later calls. (Hint: closure + boolean flag.)",
    "quiz": [
      {
        "question": "A closure is…",
        "options": [
          "A type of loop",
          "A function remembering outer scope variables",
          "A CSS class",
          "A database connection"
        ],
        "answer": 1
      },
      {
        "question": "makeCounter() called twice gives…",
        "options": [
          "Same counter shared",
          "Two independent counters",
          "Syntax error",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "Why does let fix the var + setTimeout loop bug?",
        "options": [
          "let is faster",
          "let creates new binding per iteration",
          "let removes closures",
          "let disables setTimeout"
        ],
        "answer": 1
      },
      {
        "question": "createBankAccount hides balance using…",
        "options": [
          "private keyword",
          "Closure — balance only in outer scope",
          "localStorage",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "React useState state persists between renders because…",
        "options": [
          "Global variables",
          "Closure holds state for that component instance",
          "Magic",
          "HTML attributes"
        ],
        "answer": 1
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst counter = makeCounter();\nconsole.log(counter(), counter(), counter());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "var-keyword",
    "title": "The Old var",
    "track": "javascript",
    "level": "intermediate",
    "order": 75,
    "estimatedMinutes": 30,
    "summary": "var is function-scoped and hoisted with undefined initialization. This lesson explains legacy behavior and why let/const replaced var in modern code.",
    "objectives": [
      "Describe var hoisting and function scope",
      "Contrast var with let and const block scope",
      "Explain var in loops creating shared binding",
      "Know when reading legacy var code"
    ],
    "whatIs": "### var behavior\n\n```javascript\nconsole.log(x); // undefined — hoisted declaration\nvar x = 5;\n\nfunction demo() {\n  var y = 1;\n  if (true) {\n    var y = 2; // same function-scoped y\n  }\n  console.log(y); // 2\n}\n```\n\n### vs let/const\n\n| | var | let/const |\n|---|-----|-----------|\n| Scope | function | block |\n| Hoist | yes (undefined) | TDZ until line |\n| Redeclare | allowed in scope | SyntaxError |\n| Loop closure | one shared var | per-iteration let |\n\n```javascript\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0); // 3, 3, 3\n}\n\nfor (let j = 0; j < 3; j++) {\n  setTimeout(() => console.log(j), 0); // 0, 1, 2\n}\n```\n\n**Global var** becomes property on global object (window in browser). **let** does not.",
    "whyUse": "Read old tutorials, WordPress snippets, legacy bundles. Understand interview hoisting questions.",
    "whenToUse": "**Never in new code** — use let/const. **Reading** pre-ES6 codebases only.",
    "steps": [
      {
        "title": "Hoist log",
        "body": "console.log(v); var v=1; — undefined not error."
      },
      {
        "title": "Block leak",
        "body": "if(true){ var a=1 } console.log(a) — works."
      },
      {
        "title": "Loop var trap",
        "body": "setTimeout in var loop — all print final i."
      },
      {
        "title": "let fix",
        "body": "Same loop with let — per iteration."
      },
      {
        "title": "eslint no-var",
        "body": "Enable rule — migrate to let/const."
      }
    ],
    "example": "```javascript\n// Legacy pattern — immediately replace in new code\nvar users = [];\nfunction addUser(name) {\n  var entry = { name: name };\n  users.push(entry);\n  return entry;\n}\n\n// Modern equivalent\nconst usersModern = [];\nfunction addUserModern(name) {\n  const entry = { name };\n  usersModern.push(entry);\n  return entry;\n}\n```",
    "realWorld": "Old jQuery plugins. var in minified ES5. Stack Overflow answers before 2015.",
    "commonMistakes": "1. **var in new projects**\n2. **Assuming block scope**\n3. **Loop + async + var**\n4. **Redeclaring let in same block** — confused with var allowance",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for The Old var.\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
    "quiz": [
      {
        "question": "var is scoped to…",
        "options": [
          "Block",
          "Function",
          "Module only",
          "Loop only"
        ],
        "answer": 1
      },
      {
        "question": "Hoisted var before assignment is…",
        "options": [
          "ReferenceError",
          "undefined",
          "null",
          "0"
        ],
        "answer": 1
      },
      {
        "question": "Modern code should use…",
        "options": [
          "let/const instead of var",
          "var only",
          "goto",
          "with statement"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// The Old var\nconsole.log(\"The Old var — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "global-object",
    "title": "Global Object",
    "track": "javascript",
    "level": "advanced",
    "order": 76,
    "estimatedMinutes": 32,
    "summary": "The global object (window in browsers, globalThis everywhere) is the root namespace. This lesson explains globals, pollution risks, and globalThis for cross-environment code.",
    "objectives": [
      "Identify global object in browser and Node",
      "Use globalThis for portable global access",
      "Explain why polluting globals is dangerous",
      "Use modules to avoid accidental globals"
    ],
    "whatIs": "### Environments\n\n| Environment | Global object |\n|-------------|---------------|\n| Browser | `window` (also `globalThis`) |\n| Node.js | `global` (`globalThis`) |\n| Web Worker | `self` (`globalThis`) |\n\n```javascript\nconsole.log(globalThis === window); // true in browser\n\n// Accidental global in sloppy mode\nfunction oops() {\n  leaked = 42; // becomes window.leaked\n}\n```\n\n### var on global\n\n```javascript\nvar legacy = 1;\nconsole.log(window.legacy); // 1 in browser\n\nlet modern = 1;\nconsole.log(window.modern); // undefined — not global property\n```\n\n### Mental model: one shared backpack\n\nGlobals are **one shared namespace** — libraries can collide on names like jQuery ($), lodash (_), or app. Modules give each file **own scope** — exports explicit.",
    "whyUse": "Understand script tag pollution. Configure polyfills. Read legacy IIFE patterns. isomorphic packages.",
    "whenToUse": "**globalThis** for tiny cross-platform checks. **Avoid** adding custom globals. **Modules** for app code.",
    "steps": [
      {
        "title": "Log globalThis",
        "body": "Browser vs Node — same name, different object."
      },
      {
        "title": "var on window",
        "body": "var x=1; 'x' in window."
      },
      {
        "title": "let not on window",
        "body": "let y=1; window.y undefined."
      },
      {
        "title": "Strict assignment",
        "body": "Strict mode accidental global throws."
      },
      {
        "title": "Module scope",
        "body": "top-level const not global — verify in module file."
      }
    ],
    "example": "```javascript\n// Portable global check\nconst root = globalThis;\n\nfunction getConfig() {\n  return root.__APP_CONFIG__ ?? { api: '/api' };\n}\n\n// Prefer explicit export over global __APP_CONFIG__\n```",
    "realWorld": "Analytics attaching window.gtag. Node global.process. UMD bundles choosing root. ESLint no-implicit-globals.",
    "commonMistakes": "1. **Implicit global assignment**\n2. **Naming collisions between scripts**\n3. **Assuming let creates window prop**\n4. **Relying on window in Node tests without mock**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Global Object by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Global Object example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Global Object: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Global Object to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "globalThis works in…",
        "options": [
          "Browser and Node",
          "Browser only",
          "Node only",
          "CSS only"
        ],
        "answer": 0
      },
      {
        "question": "let at top level in module…",
        "options": [
          "Is global property",
          "Is module-scoped",
          "Is syntax error",
          "Is var"
        ],
        "answer": 1
      },
      {
        "question": "Accidental globals often come from…",
        "options": [
          "Missing let/const on assignment",
          "Using const",
          "import",
          "strict ==="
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(typeof window !== 'undefined' ? 'browser' : 'node');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "function-object-nfe",
    "title": "Function Object and NFE",
    "track": "javascript",
    "level": "advanced",
    "order": 77,
    "estimatedMinutes": 34,
    "summary": "Functions are first-class objects — they can have properties and be assigned like any value. This lesson covers Function Declaration vs Expression, Named Function Expressions (NFE), and why names matter for debugging and recursion.",
    "objectives": [
      "Explain that functions are objects with callable behavior",
      "Distinguish Function Declaration from Function Expression",
      "Define Named Function Expression and its use in recursion",
      "Understand hoisting differences between declaration and expression"
    ],
    "whatIs": "### Functions are objects\n\n```javascript\nfunction sayHi() {\n  console.log('Hi');\n}\nsayHi.test = 1;        // add property\nsayHi();               // still callable\n```\n\n### Function Declaration\n\n```javascript\nfunction sum(a, b) {\n  return a + b;\n}\n```\n\nHoisted entirely — callable before its line in the file.\n\n### Function Expression\n\n```javascript\nconst sum = function(a, b) {\n  return a + b;\n};\n```\n\nCreated when execution reaches the line. `const sum` is in TDZ until assigned.\n\n### Named Function Expression (NFE)\n\n```javascript\nlet factorial = function fact(n) {\n  return n <= 1 ? 1 : n * fact(n - 1);\n};\n```\n\n`fact` is visible **only inside** the function — perfect for recursion without polluting outer scope. In DevTools stack traces, `fact` appears instead of anonymous.\n\n**Anonymous** expressions show up as empty or outer variable name in stack traces — harder to debug.",
    "whyUse": "- Functions as callbacks and values\n- NFE for self-referencing without global name\n- Clear stack traces in production debugging",
    "whenToUse": "**Declaration** top-level utilities. **Expression** when passing as value or conditional creation. **NFE** recursion inside expressions or IIFEs.",
    "steps": [
      {
        "title": "Add property to function",
        "body": "fn.help = 'docs' — functions are objects."
      },
      {
        "title": "Declaration hoisting",
        "body": "Call greet() before its line — works."
      },
      {
        "title": "Expression TDZ",
        "body": "const f = function(){} — f not callable before assignment."
      },
      {
        "title": "NFE recursion",
        "body": "function fact(n) inside expression calls itself."
      },
      {
        "title": "Compare stack traces",
        "body": "Named vs anonymous in thrown Error stack."
      }
    ],
    "example": "```javascript\nconst createGreeter = function greet(name) {\n  return {\n    hello() { return greet('Hello, ' + name); },\n    log: greet, // internal name not accessible outside\n  };\n};\n```",
    "realWorld": "Callback registration in event systems. Middleware naming in Express. Library internals use NFE to hide helper names.",
    "commonMistakes": "1. **Thinking function expression is hoisted like declaration**\n2. **NFE name visible outside** — it's not\n3. **Confusing NFE with function declaration inside block**\n4. **Arrow functions can't be NFE with separate internal name** — use const recurse = () => recurse() pattern carefully",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Function Object and NFE.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Function Declaration is hoisted…",
        "options": [
          "No",
          "Yes — fully",
          "Only in strict mode",
          "Only in Node"
        ],
        "answer": 1
      },
      {
        "question": "NFE internal name is visible…",
        "options": [
          "Globally",
          "Only inside the function",
          "In CSS",
          "Never exists"
        ],
        "answer": 1
      },
      {
        "question": "Functions in JS are…",
        "options": [
          "Primitives only",
          "Callable objects",
          "HTML elements",
          "CSS classes"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Function Object and NFE\nconsole.log(\"Function Object and NFE — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "new-function-syntax",
    "title": "The new Function Syntax",
    "track": "javascript",
    "level": "advanced",
    "order": 78,
    "estimatedMinutes": 30,
    "summary": "The Function constructor creates functions from strings at runtime — rare but important to recognize. This lesson explains new Function, its scope rules, and security risks.",
    "objectives": [
      "Create a function with new Function('a', 'b', 'return a + b')",
      "Explain that body runs in global scope, not closure",
      "Recognize security risks of evaluating user strings",
      "Compare to safer alternatives like predefined callbacks"
    ],
    "whatIs": "### Syntax\n\n```javascript\nconst sum = new Function('a', 'b', 'return a + b');\nconsole.log(sum(2, 3)); // 5\n```\n\nArguments before the last string are **parameter names**. The last argument is the **function body** as a string.\n\n```javascript\nconst sayHi = new Function('alert(\"Hi\")');\n```\n\n### Scope trap\n\n```javascript\nconst value = 10;\nconst f = new Function('return value'); // no local value\nf(); // ReferenceError or global value — NOT closure over outer value\n```\n\n`new Function` cannot see local variables — only globals. Real functions created with `function` or `() =>` **do** close over outer scope.\n\n### Historical note\n\nOlder pattern before modules. Still appears in template engines and some DSL parsers.",
    "whyUse": "Understand legacy dynamic code. Recognize eval-like patterns. Interview question on scope.",
    "whenToUse": "**Almost never** in application code. Prefer normal functions, modules, or safe DSL parsers. **Avoid** with user input.",
    "steps": [
      {
        "title": "Create add with new Function",
        "body": "Two params + return statement string."
      },
      {
        "title": "Closure contrast",
        "body": "Normal function sees outer let; new Function does not."
      },
      {
        "title": "No params body only",
        "body": "new Function('return 42')()"
      },
      {
        "title": "Security discussion",
        "body": "User-controlled string = arbitrary code execution."
      },
      {
        "title": "Find in codebase",
        "body": "grep new Function — should be rare and justified."
      }
    ],
    "example": "```javascript\n// Dynamic formula — still risky if input is user-controlled\nfunction makeMultiplier(factor) {\n  return new Function('n', 'return n * ' + factor);\n}\nconst double = makeMultiplier(2);\nconsole.log(double(5)); // 10\n```",
    "realWorld": "Some spreadsheet formula engines. Legacy templating. Security audits flag new Function with user strings.",
    "commonMistakes": "1. **Expecting closure** — locals invisible to new Function\n2. **User input in body** — XSS / RCE in Node\n3. **Using instead of normal function** — harder to debug and optimize\n4. **Confusing with Function.prototype.bind**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate The new Function Syntax.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "new Function body can access outer let…",
        "options": [
          "Yes always",
          "No — global only",
          "Only in browser",
          "Only with async"
        ],
        "answer": 1
      },
      {
        "question": "Last argument to new Function is…",
        "options": [
          "Parameter name",
          "Function body string",
          "CSS",
          "Import path"
        ],
        "answer": 1
      },
      {
        "question": "User-controlled new Function is…",
        "options": [
          "Safe",
          "Security risk",
          "Required for React",
          "HTML feature"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// The new Function Syntax\nconsole.log(\"The new Function Syntax — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "settimeout-setinterval",
    "title": "setTimeout and setInterval",
    "track": "javascript",
    "level": "intermediate",
    "order": 79,
    "estimatedMinutes": 32,
    "summary": "setTimeout and setInterval schedule callbacks on the macrotask queue. This lesson covers delays, nesting, clearing timers, and why the delay is a minimum — not a guarantee.",
    "objectives": [
      "Schedule one-shot work with setTimeout(fn, ms)",
      "Repeat work with setInterval and clear with clearInterval",
      "Explain minimum delay vs actual delay under load",
      "Chain setTimeout for reliable intervals vs drift-prone setInterval"
    ],
    "whatIs": "### setTimeout — run once later\n\n```javascript\nconst id = setTimeout(() => {\n  console.log('2 seconds later');\n}, 2000);\n\nclearTimeout(id); // cancel before it fires\n```\n\nReturns **timer id** for cancellation.\n\n### setInterval — repeat\n\n```javascript\nconst tick = setInterval(() => {\n  console.log('tick');\n}, 1000);\n\nclearInterval(tick);\n```\n\n### Delay is minimum\n\nBrowsers throttle background tabs. Heavy main thread delays callbacks. `setTimeout(fn, 0)` runs after current sync code and microtasks — not instantly.\n\n### Nested setTimeout pattern\n\n```javascript\nfunction poll() {\n  doWork();\n  setTimeout(poll, 1000); // next run after work finishes — no overlap pile-up\n}\n```\n\n`setInterval` can queue overlapping calls if work takes longer than interval.",
    "whyUse": "Debounce UI updates. Poll APIs. Animate sequences. Break up long tasks.",
    "whenToUse": "**setTimeout** one-shot delay, debounce, chained polling. **setInterval** fixed clock ticks when overlap is OK. **requestAnimationFrame** for visual 60fps.",
    "steps": [
      {
        "title": "Basic setTimeout",
        "body": "Log after 1s — note timer id."
      },
      {
        "title": "clearTimeout",
        "body": "Schedule then cancel — nothing logs."
      },
      {
        "title": "setInterval + clear",
        "body": "Run 3 ticks then clearInterval."
      },
      {
        "title": "setTimeout 0 order",
        "body": "After sync and Promise microtasks."
      },
      {
        "title": "Recursive setTimeout",
        "body": "Prefer over setInterval for async work."
      }
    ],
    "example": "```javascript\nfunction debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\n```",
    "realWorld": "Search autocomplete debounce. Toast auto-dismiss. Game loops. Node.js setInterval for health checks.",
    "commonMistakes": "1. **Forgetting clearInterval** — memory leak and ghost timers\n2. **setInterval for async API** — overlapping requests\n3. **Assuming exact ms delay**\n4. **Passing string to setTimeout** — legacy eval behavior; always pass function",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand setTimeout and setInterval by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the setTimeout and setInterval example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to setTimeout and setInterval: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain setTimeout and setInterval to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "setTimeout delay is…",
        "options": [
          "Exact guarantee",
          "Minimum delay",
          "Infinite",
          "Microtask"
        ],
        "answer": 1
      },
      {
        "question": "clearInterval needs…",
        "options": [
          "HTML id",
          "Timer id from setInterval",
          "CSS class",
          "fetch URL"
        ],
        "answer": 1
      },
      {
        "question": "setTimeout(fn, 0) runs…",
        "options": [
          "Before sync code",
          "After sync and microtasks",
          "Never",
          "On GPU"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log('Start');\nsetTimeout(() => console.log('After 1s'), 1000);\nlet count = 0;\nconst id = setInterval(() => {\n  console.log('tick', ++count);\n  if (count >= 3) clearInterval(id);\n}, 500);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "decorators-call-apply",
    "title": "call, apply, and bind",
    "track": "javascript",
    "level": "advanced",
    "order": 80,
    "estimatedMinutes": 38,
    "summary": "call, apply, and bind explicitly set this and arguments. Decorators (stage proposal) wrap functions with extra behavior. This lesson covers explicit invocation and wrapper patterns.",
    "objectives": [
      "Invoke functions with call and apply setting this",
      "Create bound functions with bind",
      "Write manual function decorators (wrappers)",
      "Understand decorator proposal status and Babel"
    ],
    "whatIs": "### call / apply / bind\n\n```javascript\nfunction greet(greeting, punct) {\n  return `${greeting}, ${this.name}${punct}`;\n}\n\nconst user = { name: 'Ada' };\n\ngreet.call(user, 'Hello', '!');     // Hello, Ada!\ngreet.apply(user, ['Hi', '.']);     // Hi, Ada.\n\nconst bound = greet.bind(user, 'Hey');\nbound('?'); // Hey, Ada?\n```\n\n| Method | Args | Invokes now? |\n|--------|------|--------------|\n| call | comma-separated | yes |\n| apply | array | yes |\n| bind | partial args | returns new function |\n\n### Decorator pattern (manual)\n\n```javascript\nfunction logCalls(fn) {\n  return function (...args) {\n    console.log('calling', fn.name, args);\n    return fn.apply(this, args);\n  };\n}\n\nconst add = logCalls((a, b) => a + b);\nadd(2, 3); // logs + returns 5\n```\n\n### TC39 class decorators (proposal)\n\n```javascript\n// @logged — syntax sugar over wrapper (requires transpiler)\n// class User { @logged save() {} }\n```\n\nCheck current stage — decorators may need Babel plugin.",
    "whyUse": "Borrow methods. Partial application. AOP logging, timing, auth guards. Framework internals.",
    "whenToUse": "**bind** for callbacks losing this. **apply** for spread args array. **Decorators** when team tooling supports proposal.",
    "steps": [
      {
        "title": "call borrow",
        "body": "[].slice.call(arguments) — array-like to array."
      },
      {
        "title": "apply Math.max",
        "body": "Math.max.apply(null, [1,5,3])"
      },
      {
        "title": "bind partial",
        "body": "const logError = console.error.bind(console)"
      },
      {
        "title": "Wrapper decorator",
        "body": "logCalls around slow function — measure time."
      },
      {
        "title": "Preserve this",
        "body": "Wrapper uses fn.apply(this, args)."
      }
    ],
    "example": "```javascript\nfunction timed(fn) {\n  return function (...args) {\n    const start = performance.now();\n    const result = fn.apply(this, args);\n    console.log(`${fn.name || 'fn'}: ${(performance.now() - start).toFixed(2)}ms`);\n    return result;\n  };\n}\n\nconst slow = timed((n) => {\n  let s = 0;\n  for (let i = 0; i < n; i++) s += i;\n  return s;\n});\n\nslow(1e6);\n```",
    "realWorld": "setTimeout(fn.bind(obj)). Function.prototype.bind polyfills. Angular @Component historical decorators. Express middleware as decorators.",
    "commonMistakes": "1. **Arrow with bind expecting dynamic this**\n2. **Forgetting new bound functions can't be construct easily**\n3. **Decorator losing return value**\n4. **Using proposal syntax without build support**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand call, apply, and bind by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the call, apply, and bind example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to call, apply, and bind: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain call, apply, and bind to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "fn.apply(this, args) passes args as…",
        "options": [
          "Array",
          "Single string only",
          "Promise",
          "Map"
        ],
        "answer": 0
      },
      {
        "question": "bind returns…",
        "options": [
          "New function with fixed this",
          "Immediate result",
          "Object copy",
          "undefined always"
        ],
        "answer": 0
      },
      {
        "question": "Manual decorator wraps…",
        "options": [
          "Function to add behavior",
          "CSS file",
          "DOM node only",
          "JSON schema"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function greet(greeting) { return `${greeting}, ${this.name}`; }\nconst user = { name: 'Alice' };\nconsole.log(greet.call(user, 'Hello'));\nconst bound = greet.bind(user, 'Hi');\nconsole.log(bound());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "function-binding",
    "title": "Function Binding",
    "track": "javascript",
    "level": "advanced",
    "order": 81,
    "estimatedMinutes": 40,
    "summary": "Function binding determines what this refers to when a function runs. This lesson unifies call-site rules, bind, arrows, and class fields for predictable this.",
    "objectives": [
      "Apply the four this binding rules: default, implicit, explicit, new",
      "Fix lost this with bind or arrow wrappers",
      "Use class field arrows for React-style handlers",
      "Debug this surprises in callbacks and timers"
    ],
    "whatIs": "### Four binding rules (priority high → low)\n\n| Rule | How | this is |\n|------|-----|---------|\n| **new** | new Fn() | new object |\n| **explicit** | call/apply/bind | first arg |\n| **implicit** | obj.method() | obj |\n| **default** | plain call | undefined (strict) / global |\n\n```javascript\nconst button = {\n  label: 'Save',\n  click() {\n    console.log(this.label);\n  },\n};\n\nbutton.click(); // Save — implicit\n\nconst fn = button.click;\nfn(); // undefined label — default binding\n\nconst bound = button.click.bind(button);\ndocument.getElementById('btn').addEventListener('click', bound);\n```\n\n### Arrow functions — lexical this\n\n```javascript\nclass Panel {\n  label = 'Panel';\n  handle = () => {\n    console.log(this.label); // Panel — no bind needed\n  };\n}\n```\n\nArrows don't have own this — inherit from enclosing scope at **creation** time.",
    "whyUse": "Event handlers. Class methods passed as callbacks. setTimeout/setInterval. Library callbacks expecting specific this.",
    "whenToUse": "**bind** once in constructor or class field. **Arrow field** in React class components. **Arrow wrapper** inside method for nested callbacks.",
    "steps": [
      {
        "title": "Implicit loss",
        "body": "const f = obj.m; f() — break and fix."
      },
      {
        "title": "bind fix",
        "body": "addEventListener('click', obj.m.bind(obj))"
      },
      {
        "title": "call explicit",
        "body": "method.call(otherObj)"
      },
      {
        "title": "Arrow class field",
        "body": "handle = () => this — stable this."
      },
      {
        "title": "Rule priority",
        "body": "bind beats implicit? bound function ignores obj.method call."
      }
    ],
    "example": "```javascript\nfunction createCounter() {\n  return {\n    value: 0,\n    inc() { this.value++; },\n    // safe callback without bind at call site\n    onTick: null,\n    start(intervalMs) {\n      this.onTick = () => {\n        this.inc();\n        console.log(this.value);\n      };\n      setInterval(this.onTick, intervalMs);\n    },\n  };\n}\n\nconst c = createCounter();\nc.start(1000);\n```",
    "realWorld": "Every DOM listener with class methods. D3/Vue method callbacks. Node EventEmitter with this context.",
    "commonMistakes": "1. **Passing obj.method without bind**\n2. **Arrow as prototype method expecting dynamic this**\n3. **Re-binding already bound function unnecessarily**\n4. **this in nested non-arrow function inside method**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Function Binding.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "obj.method() uses…",
        "options": [
          "Implicit binding",
          "Default binding",
          "new binding",
          "No this"
        ],
        "answer": 0
      },
      {
        "question": "Arrow functions get this from…",
        "options": [
          "Call site",
          "Lexical enclosing scope",
          "global always",
          "prototype"
        ],
        "answer": 1
      },
      {
        "question": "bind creates function with…",
        "options": [
          "Permanent this (mostly)",
          "New this each call",
          "No this",
          "Async only"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Function Binding\nconsole.log(\"Function Binding — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "arrow-functions-revisited",
    "title": "Arrow Functions Revisited",
    "track": "javascript",
    "level": "intermediate",
    "order": 82,
    "estimatedMinutes": 34,
    "summary": "Arrow functions are compact and lexically bind this — but they are not drop-in replacements. This lesson revisits syntax, implicit return, and when not to use arrows.",
    "objectives": [
      "Write single-line and block arrow functions",
      "Explain lexical this — no own this binding",
      "Know arrows lack arguments object and cannot be constructors",
      "Choose arrow vs function for object methods and callbacks"
    ],
    "whatIs": "### Syntax\n\n```javascript\nconst double = n => n * 2;\nconst sum = (a, b) => a + b;\nconst log = () => console.log('hi');\n\nconst process = (items) => {\n  const out = [];\n  for (const x of items) out.push(x * 2);\n  return out;\n};\n```\n\n### Lexical this\n\n```javascript\nconst user = {\n  name: 'Alice',\n  greetRegular: function() { return this.name; },\n  greetArrow: () => this?.name, // this is outer lexical — often window/undefined\n};\n```\n\nArrows **don't have their own this** — they inherit from enclosing scope. Great for callbacks inside methods:\n\n```javascript\nclass Timer {\n  constructor() { this.seconds = 0; }\n  start() {\n    setInterval(() => { this.seconds++; }, 1000); // arrow sees class instance this\n  }\n}\n```\n\n### Limitations\n\n- No `new` — not constructors\n- No `arguments` — use rest `...args`\n- No `prototype` property\n- Should not be used as object literal methods if you need dynamic `this`",
    "whyUse": "Shorter callbacks. Correct this in class/setTimeout. Functional style map/filter chains.",
    "whenToUse": "**Arrow** callbacks, array methods, short expressions. **function** object methods, constructors, when you need arguments or dynamic this.",
    "steps": [
      {
        "title": "Implicit return",
        "body": "n => n * 2 — no braces needed."
      },
      {
        "title": "Object return",
        "body": "() => ({ x: 1 }) — wrap object in parens."
      },
      {
        "title": "this in setTimeout",
        "body": "Arrow inside method preserves this."
      },
      {
        "title": "Broken object method",
        "body": "const o = { m: () => this } — this is lexical."
      },
      {
        "title": "Rest args",
        "body": "(...args) => args.length replaces arguments."
      }
    ],
    "example": "```javascript\nclass DataStore {\n  constructor() { this.items = []; }\n  onAdd(handler) {\n    this.handlers = this.handlers || [];\n    this.handlers.push(handler);\n  }\n  add(item) {\n    this.items.push(item);\n    this.handlers?.forEach(h => h(item)); // arrow OK — no own this needed\n  }\n}\n```",
    "realWorld": "React event handlers in class components (legacy). Array transforms. Promise .then callbacks.",
    "commonMistakes": "1. **Arrow as object method needing this**\n2. **Returning object without parens** — syntax error\n3. **Using arrow as constructor**\n4. **Overusing arrows in readable code** — long block arrows hurt scanability",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Arrow Functions Revisited.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Arrow functions have…",
        "options": [
          "Own dynamic this",
          "Lexical this from outer scope",
          "No this ever",
          "HTML this"
        ],
        "answer": 1
      },
      {
        "question": "n => ({ value: n }) needs parens because…",
        "options": [
          "CSS",
          "Without them body looks like block",
          "Strict mode",
          "async"
        ],
        "answer": 1
      },
      {
        "question": "Arrow as constructor with new…",
        "options": [
          "Works",
          "TypeError — not a constructor",
          "Returns undefined always",
          "HTML only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const obj = {\n  name: 'Alice',\n  regular() { return this.name; },\n  arrow: () => 'arrow has no own this'\n};\nconsole.log(obj.regular());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "property-descriptors",
    "title": "Property Flags and Descriptors",
    "track": "javascript",
    "level": "advanced",
    "order": 83,
    "estimatedMinutes": 36,
    "summary": "Every property has hidden attributes — writable, enumerable, configurable — controlled by property descriptors. This lesson teaches Object.defineProperty, getters of descriptors, and immutability patterns.",
    "objectives": [
      "Read property descriptors with Object.getOwnPropertyDescriptor",
      "Define properties with Object.defineProperty",
      "Explain writable, enumerable, and configurable flags",
      "Use Object.defineProperties and Object.preventExtensions"
    ],
    "whatIs": "### Descriptor shape\n\n```javascript\nconst user = { name: 'Alice' };\nconst desc = Object.getOwnPropertyDescriptor(user, 'name');\n// { value: 'Alice', writable: true, enumerable: true, configurable: true }\n```\n\n### defineProperty\n\n```javascript\nconst obj = {};\nObject.defineProperty(obj, 'id', {\n  value: 42,\n  writable: false,      // cannot reassign\n  enumerable: false,    // hidden from for...in\n  configurable: false,  // cannot delete or change descriptor\n});\nobj.id = 99; // silently fails (or throws in strict mode)\n```\n\n### Accessor descriptor\n\nUse `get` and `set` instead of `value` — mutually exclusive with value/writable.\n\n### Object control\n\n| API | Effect |\n|-----|--------|\n| Object.preventExtensions | No new properties |\n| Object.seal | No add/delete; can change values if writable |\n| Object.freeze | Fully immutable own properties |",
    "whyUse": "Library internals. Define constants on objects. Hide implementation details. Proxy-like behavior without Proxy.",
    "whenToUse": "**Descriptors** fine-grained control. **freeze** shallow immutability for config. **Symbols** for hidden enumerable:false keys.",
    "steps": [
      {
        "title": "getOwnPropertyDescriptor",
        "body": "Inspect normal vs defined property."
      },
      {
        "title": "writable: false",
        "body": "Try assignment — see failure mode."
      },
      {
        "title": "enumerable: false",
        "body": "for...in skips; Object.keys skips."
      },
      {
        "title": "Object.freeze",
        "body": "Freeze config — nested still mutable."
      },
      {
        "title": "configurable: false",
        "body": "Cannot delete or redefine."
      }
    ],
    "example": "```javascript\nconst CONFIG = {};\nObject.defineProperties(CONFIG, {\n  API_URL: { value: 'https://api.example.com', writable: false, enumerable: true },\n  _secret: { value: 'key', enumerable: false },\n});\n```",
    "realWorld": "Framework decorators. Immutable state patterns before Immer. Testing Object mocking.",
    "commonMistakes": "1. **Thinking freeze is deep** — nested objects mutable\n2. **Mixing value and get in same descriptor** — TypeError\n3. **Forgetting enumerable:false still visible via direct access**\n4. **Strict vs sloppy assignment to non-writable**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Property Flags and Descriptors by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Property Flags and Descriptors example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Property Flags and Descriptors: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Property Flags and Descriptors to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "writable: false means…",
        "options": [
          "Cannot read",
          "Cannot change value",
          "Cannot call",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "enumerable: false property…",
        "options": [
          "Skipped by for...in",
          "Deleted automatically",
          "Becomes string",
          "Is Symbol only"
        ],
        "answer": 0
      },
      {
        "question": "Object.freeze is…",
        "options": [
          "Deep freeze always",
          "Shallow immutability of own props",
          "HTML API",
          "Async only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const obj = {};\nObject.defineProperty(obj, 'x', { value: 42, writable: false });\nconsole.log(Object.getOwnPropertyDescriptor(obj, 'x'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "getters-setters",
    "title": "Property Getters and Setters",
    "track": "javascript",
    "level": "advanced",
    "order": 84,
    "estimatedMinutes": 32,
    "summary": "Getters and setters intercept property access — computed properties, validation, and lazy loading without calling functions explicitly.",
    "objectives": [
      "Define get and set in object literals and classes",
      "Use getters for computed properties",
      "Validate in setters before assigning",
      "Know getters run on every access — cache if expensive"
    ],
    "whatIs": "### Object literal\n\n```javascript\nconst user = {\n  firstName: 'Alice',\n  lastName: 'Smith',\n  get fullName() {\n    return this.firstName + ' ' + this.lastName;\n  },\n  set fullName(value) {\n    [this.firstName, this.lastName] = value.split(' ');\n  },\n};\n\nconsole.log(user.fullName); // Alice Smith — looks like property\nuser.fullName = 'Bob Jones';\n```\n\n### Class syntax\n\n```javascript\nclass Rectangle {\n  constructor(w, h) { this.width = w; this.height = h; }\n  get area() { return this.width * this.height; }\n}\n```\n\n### Descriptor form\n\n```javascript\nObject.defineProperty(obj, 'id', {\n  get() { return this._id; },\n  set(v) { if (v < 0) throw new Error('Invalid'); this._id = v; },\n});\n```\n\n**Getter** — no args, runs on read. **Setter** — one arg, runs on assign.",
    "whyUse": "Computed fields. Encapsulation without _prefix convention. Vue/React computed property mental model.",
    "whenToUse": "**Getter** derived values (area, fullName). **Setter** validation and side effects. **Avoid** expensive getters without caching.",
    "steps": [
      {
        "title": "Computed fullName",
        "body": "get combines first + last."
      },
      {
        "title": "Setter split",
        "body": "Assign fullName parses string."
      },
      {
        "title": "Class get area",
        "body": "Read rect.area without ()."
      },
      {
        "title": "Validation setter",
        "body": "Reject negative age."
      },
      {
        "title": "Performance note",
        "body": "Heavy getter — cache or method instead."
      }
    ],
    "example": "```javascript\nclass CelsiusStore {\n  constructor(c) { this._c = c; }\n  get fahrenheit() { return this._c * 9/5 + 32; }\n  set fahrenheit(f) { this._c = (f - 32) * 5/9; }\n}\n```",
    "realWorld": "DOM element offsetWidth (native getters). MobX/ Vue reactive properties. API client lazy token refresh.",
    "commonMistakes": "1. **Infinite recursion** — get x() { return this.x }\n2. **Setter without getter** — still works but read undefined\n3. **Expensive getter in hot loop**\n4. **Confusing getter with method** — no () but runs code",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Property Getters and Setters by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Property Getters and Setters example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Property Getters and Setters: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Property Getters and Setters to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Getter is invoked on…",
        "options": [
          "Function call obj.get()",
          "Property read obj.x",
          "delete only",
          "import"
        ],
        "answer": 1
      },
      {
        "question": "Setter receives…",
        "options": [
          "Zero args",
          "One argument — assigned value",
          "Callback",
          "Promise"
        ],
        "answer": 1
      },
      {
        "question": "get area() allows…",
        "options": [
          "area() syntax required",
          "rect.area without parentheses",
          "Only in CSS",
          "Only static"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const user = {\n  _name: '',\n  get name() { return this._name; },\n  set name(v) { this._name = v.trim(); }\n};\nuser.name = '  Alice  ';\nconsole.log(user.name);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "prototypal-inheritance",
    "title": "Prototypal Inheritance",
    "track": "javascript",
    "level": "advanced",
    "order": 85,
    "estimatedMinutes": 38,
    "summary": "JavaScript inherits through prototypes — objects delegate to other objects. This lesson builds the mental model behind __proto__, Object.create, and how classes sit on top.",
    "objectives": [
      "Explain [[Prototype]] chain and property lookup",
      "Create objects with Object.create(proto)",
      "Set prototype with Object.setPrototypeOf vs __proto__",
      "Describe difference between prototype property and [[Prototype]] link"
    ],
    "whatIs": "### [[Prototype]] chain\n\n```javascript\nconst animal = { eats: true };\nconst rabbit = { jumps: true };\n\nObject.setPrototypeOf(rabbit, animal);\n\nconsole.log(rabbit.eats); // true — found on animal\n```\n\nLookup: own property → [[Prototype]] → its prototype → … → null.\n\n### Object.create\n\n```javascript\nconst person = Object.create(null); // no Object.prototype — pure dict\nconst child = Object.create({ greet() { return 'hi'; } });\nchild.greet(); // hi — delegated\n```\n\n### __proto__ vs prototype\n\n| | Meaning |\n|---|---------|\n| **obj.__proto__** | Link to parent object (getter/setter; legacy) |\n| **Func.prototype** | Object used as [[Prototype]] for instances of Func |\n\n```javascript\nfunction User(name) { this.name = name; }\nUser.prototype.sayHi = function() { return 'Hi ' + this.name; };\nconst u = new User('Ann');\nu.sayHi(); // method on User.prototype\n```",
    "whyUse": "Core JS OOP model. Read how classes desugar. Extend built-ins. Understand instanceof.",
    "whenToUse": "**Object.create** for clean delegation. **Classes** for readable syntax. **Avoid** mutating Object.prototype.",
    "steps": [
      {
        "title": "Delegation demo",
        "body": "Parent has method, child doesn't — still works."
      },
      {
        "title": "Object.create",
        "body": "Create with explicit proto."
      },
      {
        "title": "Own vs inherited",
        "body": "rabbit.hasOwnProperty('eats') → false."
      },
      {
        "title": "Constructor + prototype",
        "body": "new User gets User.prototype as [[Prototype]]."
      },
      {
        "title": "Chain end",
        "body": "null prototype — stop inheritance."
      }
    ],
    "example": "```javascript\nconst canWalk = { walk() { return 'walking'; } };\nconst canSwim = { swim() { return 'swimming'; } };\n\nconst duck = Object.create(canWalk);\nObject.assign(duck, canSwim);\nduck.walk(); duck.swim();\n```",
    "realWorld": "All class methods live on prototype. Object.create for pure dictionaries. Library extension patterns.",
    "commonMistakes": "1. **Confusing prototype property with [[Prototype]]**\n2. **Modifying Object.prototype** — breaks all objects\n3. **Deep inheritance chains** — hard to debug\n4. **Using __proto__ in production** — prefer Object.getPrototypeOf",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Prototypal Inheritance by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Prototypal Inheritance example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Prototypal Inheritance: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Prototypal Inheritance to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Property not on object is sought on…",
        "options": [
          "CSS file",
          "[[Prototype]]",
          "GPU",
          "import map"
        ],
        "answer": 1
      },
      {
        "question": "Object.create(proto) sets…",
        "options": [
          "CSS class",
          "New object's [[Prototype]]",
          "Array length",
          "fetch URL"
        ],
        "answer": 1
      },
      {
        "question": "User.prototype is used when…",
        "options": [
          "Defining CSS",
          "new User() links instance to it",
          "Parsing JSON",
          "HTTP only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const animal = { eats: true };\nconst rabbit = { jumps: true };\nObject.setPrototypeOf(rabbit, animal);\nconsole.log(rabbit.eats);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "function-prototype",
    "title": "F.prototype",
    "track": "javascript",
    "level": "advanced",
    "order": 86,
    "estimatedMinutes": 34,
    "summary": "Every function has a prototype property — but only functions used with new pass it to instances. This lesson clarifies F.prototype vs instance [[Prototype]] and method sharing.",
    "objectives": [
      "Assign methods to Constructor.prototype",
      "Explain new sets instance [[Prototype]] to Constructor.prototype",
      "Replace vs mutate prototype object",
      "Use constructor property on prototype"
    ],
    "whatIs": "### The prototype property\n\n```javascript\nfunction Rabbit(name) {\n  this.name = name;\n}\n\nRabbit.prototype.jump = function() {\n  return this.name + ' jumps';\n};\n\nconst r = new Rabbit('Fluffy');\nr.jump(); // Fluffy jumps\n```\n\n`new Rabbit`:\n1. Empty object created\n2. `obj.__proto__ = Rabbit.prototype` (internal)\n3. Constructor runs with this = obj\n4. Returns obj\n\n### Shared methods\n\nAll instances share **one** jump function on prototype — memory efficient.\n\n```javascript\nconst a = new Rabbit('A');\nconst b = new Rabbit('B');\nconsole.log(a.jump === b.jump); // true — same function object\n```\n\n### constructor property\n\n```javascript\nRabbit.prototype.constructor === Rabbit; // default until overwritten\n```\n\nReplacing entire prototype:\n\n```javascript\nRabbit.prototype = {\n  constructor: Rabbit, // fix constructor or instanceof breaks subtly\n  jump() { /* ... */ },\n};\n```",
    "whyUse": "Pre-class OOP. Understand class desugaring. Memory-efficient method sharing.",
    "whenToUse": "**prototype methods** shared behavior. **Own properties in constructor** per-instance data. **Classes** modern syntax for same model.",
    "steps": [
      {
        "title": "Add method on prototype",
        "body": "Not inside constructor — shared."
      },
      {
        "title": "new links prototype",
        "body": "Instance delegates to Rabbit.prototype."
      },
      {
        "title": "Same method reference",
        "body": "Two instances — strict equal jump."
      },
      {
        "title": "Per-instance in constructor",
        "body": "this.name = name in constructor."
      },
      {
        "title": "Replace prototype object",
        "body": "Reassign prototype — fix constructor."
      }
    ],
    "example": "```javascript\nfunction Counter() {\n  this.count = 0;\n}\nCounter.prototype.inc = function() { this.count++; };\nCounter.prototype.reset = function() { this.count = 0; };\n```",
    "realWorld": "Legacy JS libraries (pre-ES6). How Babel compiles classes. Performance: methods on prototype not recreated per instance.",
    "commonMistakes": "1. **Methods inside constructor** — new function per instance\n2. **Forgetting constructor after prototype replace**\n3. **Arrow on prototype** — no dynamic this issues rare but no own this\n4. **Confusing F.prototype with instance proto**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate F.prototype.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Methods on Constructor.prototype are…",
        "options": [
          "Per-instance copies",
          "Shared by all instances",
          "CSS only",
          "Deleted on new"
        ],
        "answer": 1
      },
      {
        "question": "new F() sets instance [[Prototype]] to…",
        "options": [
          "F itself",
          "F.prototype",
          "Object",
          "null always"
        ],
        "answer": 1
      },
      {
        "question": "this.name in constructor creates…",
        "options": [
          "Prototype method",
          "Own property per instance",
          "Global var",
          "CSS"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// F.prototype\nconsole.log(\"F.prototype — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "native-prototypes",
    "title": "Native Prototypes",
    "track": "javascript",
    "level": "advanced",
    "order": 87,
    "estimatedMinutes": 32,
    "summary": "Built-in types — Array, String, Function — have prototypes too. This lesson explains String.prototype, why primitives access methods, and the danger of modifying native prototypes.",
    "objectives": [
      "Locate Array.prototype and String.prototype",
      "Explain boxing — temporary object wraps primitives for method access",
      "Use Object.getPrototypeOf on arrays and functions",
      "State why changing native prototypes is forbidden in teams"
    ],
    "whatIs": "### Native prototypes\n\n```javascript\nconst arr = [1, 2, 3];\nconsole.log(arr.__proto__ === Array.prototype); // true\n\nconst s = 'hello';\ns.toUpperCase(); // HELLO — via String.prototype\n```\n\nPrimitives don't have methods — engine briefly boxes:\n\n```javascript\n// conceptual\nconst tmp = new String('hello');\ntmp.toUpperCase();\n// tmp discarded\n```\n\n### Prototype chain to Object\n\n```javascript\nconst proto = Object.getPrototypeOf(Array.prototype);\nconsole.log(proto === Object.prototype); // true\n```\n\n### Don't patch natives\n\n```javascript\nArray.prototype.myMethod = function() { /* ... */ }; // BAD in libraries\n```\n\nCollides with other libraries, for...in pollution, future spec conflicts.",
    "whyUse": "Understand how .map, .slice work. Read spec and MDN. Polyfill history.",
    "whenToUse": "**Read** native prototypes to learn APIs. **Extend** via wrapper functions or subclasses (Array subclass tricky). **Never** modify Object.prototype/Array.prototype in app code.",
    "steps": [
      {
        "title": "Array.prototype chain",
        "body": "arr → Array.prototype → Object.prototype → null."
      },
      {
        "title": "String method on primitive",
        "body": "'hi'.slice(0,1) — boxing."
      },
      {
        "title": "Function is object",
        "body": "fn.__proto__ === Function.prototype."
      },
      {
        "title": "Object.getPrototypeOf",
        "body": "Preferred over __proto__."
      },
      {
        "title": "Polyfill discussion",
        "body": "Feature detect + add only if missing — namespaced."
      }
    ],
    "example": "```javascript\nfunction last(arr) {\n  return arr[arr.length - 1];\n}\n// Prefer utility over Array.prototype.last = ...\n```",
    "realWorld": "MDN documents native methods. Babel polyfills core-js. Security: don't trust for...in on arrays if prototype polluted.",
    "commonMistakes": "1. **Patching Array.prototype**\n2. **Assuming primitive has own method**\n3. **for...in on arrays** — lists enumerable keys including bad patches\n4. **Subclassing Array** — broken length in some engines historically",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Native Prototypes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Native Prototypes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Native Prototypes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Native Prototypes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "'hello'.slice uses…",
        "options": [
          "String.prototype via boxing",
          "Global slice",
          "CSS",
          "JSON"
        ],
        "answer": 0
      },
      {
        "question": "Modifying Array.prototype in app code is…",
        "options": [
          "Best practice",
          "Risky — collisions",
          "Required",
          "HTML only"
        ],
        "answer": 1
      },
      {
        "question": "Array.prototype's parent is typically…",
        "options": [
          "null",
          "Object.prototype",
          "Function only",
          "CSS"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Native Prototypes\nconsole.log(\"Native Prototypes — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "prototype-methods",
    "title": "Prototype Methods",
    "track": "javascript",
    "level": "advanced",
    "order": 88,
    "estimatedMinutes": 34,
    "summary": "Object has powerful static methods for working with prototypes — getPrototypeOf, setPrototypeOf, isPrototypeOf, hasOwn. This lesson teaches safe introspection without __proto__.",
    "objectives": [
      "Use Object.getPrototypeOf and Object.setPrototypeOf",
      "Check inheritance with obj instanceof Constructor",
      "Distinguish hasOwnProperty from inherited properties",
      "Iterate own keys with Object.keys vs for...in"
    ],
    "whatIs": "### Introspection\n\n```javascript\nconst animal = { eats: true };\nconst rabbit = Object.create(animal);\nrabbit.jumps = true;\n\nObject.getPrototypeOf(rabbit) === animal; // true\nanimal.isPrototypeOf(rabbit);           // true\n\nrabbit.hasOwnProperty('jumps'); // true\nrabbit.hasOwnProperty('eats');  // false — inherited\n```\n\n### Object.keys vs for...in\n\n```javascript\nObject.keys(rabbit);     // ['jumps'] — own enumerable\nfor (const k in rabbit) { /* jumps, eats if enumerable on chain */ }\n```\n\n### setPrototypeOf — slow, use sparingly\n\n```javascript\nconst obj = {};\nObject.setPrototypeOf(obj, animal);\n```\n\nPrefer `Object.create` at creation time over mutating later.\n\n### instanceof\n\n```javascript\n[] instanceof Array;  // true\n[] instanceof Object; // true — Array.prototype chain reaches Object\n```",
    "whyUse": "Debug inheritance. Safe object iteration. Library type checks.",
    "whenToUse": "**hasOwnProperty** filter inherited. **getPrototypeOf** debugging. **instanceof** type checks — know symbol.hasInstance override.",
    "steps": [
      {
        "title": "getPrototypeOf chain",
        "body": "Walk until null."
      },
      {
        "title": "hasOwn vs in",
        "body": "'eats' in rabbit true; hasOwn false."
      },
      {
        "title": "Object.keys own only",
        "body": "Compare for...in output."
      },
      {
        "title": "setPrototypeOf",
        "body": "Mutate proto — performance note."
      },
      {
        "title": "instanceof dual true",
        "body": "[] instanceof Array and Object."
      }
    ],
    "example": "```javascript\nfunction ownKeys(obj) {\n  return Object.keys(obj).filter(k => obj.hasOwnProperty(k));\n}\n```",
    "realWorld": "Utility libraries checking plain objects. Serialization skipping inherited. Testing mock inheritance.",
    "commonMistakes": "1. **for...in without hasOwn check on objects**\n2. **obj.hasOwnProperty(key)** — use Object.hasOwn(obj, key) ES2022\n3. **Frequent setPrototypeOf** — V8 deoptimizes\n4. **instanceof across iframes** — false negatives",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Prototype Methods by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Prototype Methods example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Prototype Methods: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Prototype Methods to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "hasOwnProperty('eats') on rabbit with animal proto…",
        "options": [
          "true if inherited",
          "false — not own",
          "always true",
          "CSS error"
        ],
        "answer": 1
      },
      {
        "question": "Object.keys returns…",
        "options": [
          "Own enumerable string keys",
          "All inherited",
          "Symbols only",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "Object.getPrototypeOf preferred over…",
        "options": [
          "Object.create",
          "__proto__ in new code",
          "JSON.parse",
          "fetch"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Prototype Methods\nconsole.log(\"Prototype Methods — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "class-basic-syntax",
    "title": "Class Basic Syntax",
    "track": "javascript",
    "level": "intermediate",
    "order": 89,
    "estimatedMinutes": 36,
    "summary": "Classes are syntactic sugar over prototypes for defining object blueprints. This lesson teaches constructor, methods, and new — before inheritance and TypeScript classes.",
    "objectives": [
      "Define a class with constructor and methods",
      "Create instances with new",
      "Explain class fields vs constructor assignment",
      "Compare class syntax to constructor functions"
    ],
    "whatIs": "```javascript\nclass User {\n  constructor(name) {\n    this.name = name;\n  }\n  greet() {\n    return 'Hi, ' + this.name;\n  }\n}\n\nconst u = new User('Alice');\nconsole.log(u.greet());\n```\n\n**new** does:\n1. Creates empty object\n2. Sets prototype link\n3. Runs constructor with this = new object\n4. Returns object (unless constructor returns object)\n\nModern **class fields**:\n\n```javascript\nclass Counter {\n  count = 0;\n  inc() { this.count++; }\n}\n```",
    "whyUse": "Organize OOP-style code. React class components (legacy). Models with behavior. TypeScript classes build on this.",
    "whenToUse": "**class** multiple instances same shape. **Plain objects** one-off data. **Functions** stateless utilities.",
    "steps": [
      {
        "title": "Write User class",
        "body": "constructor + greet method."
      },
      {
        "title": "new instance",
        "body": "const u = new User('Bob')"
      },
      {
        "title": "Multiple instances",
        "body": "u1 and u2 independent."
      },
      {
        "title": "Class field",
        "body": "count = 0 at class level."
      },
      {
        "title": "typeof check",
        "body": "typeof User === 'function' — classes are functions!"
      }
    ],
    "example": "```javascript\nclass Product {\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n  discount(percent) {\n    return this.price * (1 - percent);\n  }\n}\nconst p = new Product('Book', 20);\nconsole.log(p.discount(0.1));\n```",
    "realWorld": "Game entities, SDK clients, Error subclasses. TS/React OOP patterns.",
    "commonMistakes": "1. **Calling class without new** — TypeError\n2. **Arrow methods expecting this in callbacks** — bind or regular method\n3. **Forgetting new** with constructor\n4. **Class is not hoisted like function declarations** — TDZ until defined",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Class Basic Syntax by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Class Basic Syntax example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Class Basic Syntax: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Class Basic Syntax to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "new User() creates…",
        "options": [
          "Class definition",
          "Instance object",
          "CSS rule",
          "Module"
        ],
        "answer": 1
      },
      {
        "question": "Methods in class use…",
        "options": [
          "this for instance",
          "No this ever",
          "Only global",
          "HTML"
        ],
        "answer": 0
      },
      {
        "question": "Class in JS is primarily…",
        "options": [
          "Database",
          "Syntactic sugar over prototypes",
          "CSS",
          "HTTP"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class User {\n  constructor(name) { this.name = name; }\n  greet() { return `Hi, ${this.name}`; }\n}\nconst u = new User('Alice');\nconsole.log(u.greet());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "class-inheritance",
    "title": "Class Inheritance",
    "track": "javascript",
    "level": "intermediate",
    "order": 90,
    "estimatedMinutes": 36,
    "summary": "Class extends builds prototype chains with super for parent methods. This lesson covers extends, constructor super() requirement, and method override.",
    "objectives": [
      "Extend a parent class with extends",
      "Call super() in child constructor before using this",
      "Override methods and call super.method()",
      "Understand extends sets up prototype chain like manual linking"
    ],
    "whatIs": "### Basic inheritance\n\n```javascript\nclass Animal {\n  constructor(name) { this.name = name; }\n  move() { return this.name + ' moves'; }\n}\n\nclass Rabbit extends Animal {\n  constructor(name, jumpsHigh) {\n    super(name); // MUST before this in derived class\n    this.jumpsHigh = jumpsHigh;\n  }\n  move() {\n    return super.move() + ' by jumping';\n  }\n}\n\nconst r = new Rabbit('Fluffy', true);\n```\n\n`extends`:\n- Sets Rabbit.prototype [[Prototype]] to Animal.prototype\n- Sets Rabbit itself [[Prototype]] to Animal (static inheritance)\n\n### super in methods\n\n`super.move()` calls parent prototype method with correct `this`.\n\n### Without constructor in child\n\nDefault child constructor calls `super(...args)` automatically.",
    "whyUse": "Reuse and specialize behavior. Domain models. UI component hierarchies. TypeScript extends.",
    "whenToUse": "**extends** is-a relationship. **Composition** has-a often simpler. **Mixins** for partial behavior (later lesson).",
    "steps": [
      {
        "title": "Parent Animal",
        "body": "constructor + move."
      },
      {
        "title": "Child extends",
        "body": "super(name) first line."
      },
      {
        "title": "Override move",
        "body": "super.move() + extra."
      },
      {
        "title": "instanceof chain",
        "body": "r instanceof Rabbit && Animal."
      },
      {
        "title": "Compare desugared prototypes",
        "body": "Same as manual Object.setPrototypeOf."
      }
    ],
    "example": "```javascript\nclass HttpError extends Error {\n  constructor(message, status) {\n    super(message);\n    this.name = 'HttpError';\n    this.status = status;\n  }\n}\n```",
    "realWorld": "Custom Error classes. React class components extend Component. ORM model hierarchies.",
    "commonMistakes": "1. **Using this before super()** — ReferenceError in derived constructor\n2. **Forgetting super() in child constructor** when child has constructor\n3. **Arrow methods and super** — super only in methods with [[HomeObject]]\n4. **Deep inheritance towers** — prefer composition",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Class Inheritance by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Class Inheritance example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Class Inheritance: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Class Inheritance to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "In derived class constructor super() must run…",
        "options": [
          "After this.name =",
          "Before using this",
          "Never",
          "Only static"
        ],
        "answer": 1
      },
      {
        "question": "super.move() calls…",
        "options": [
          "Global move",
          "Parent class method with current this",
          "CSS",
          "JSON"
        ],
        "answer": 1
      },
      {
        "question": "extends sets up…",
        "options": [
          "CSS import",
          "Prototype chain like manual linking",
          "HTTP only",
          "No prototypes"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  bark() { return `${this.name} says woof!`; }\n}\nconsole.log(new Dog('Rex').bark());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "static-properties-methods",
    "title": "Static Properties and Methods",
    "track": "javascript",
    "level": "advanced",
    "order": 91,
    "estimatedMinutes": 32,
    "summary": "Static members belong to the class itself — not instances. This lesson covers static methods, static fields, and when factory patterns use static.",
    "objectives": [
      "Define static methods and properties on a class",
      "Call static members as ClassName.method()",
      "Explain static inheritance with extends",
      "Use static for factories and utility tied to type"
    ],
    "whatIs": "### Static syntax\n\n```javascript\nclass User {\n  static role = 'user';\n  static createGuest() {\n    return new User('guest');\n  }\n  constructor(name) { this.name = name; }\n}\n\nconsole.log(User.role);        // 'user'\nconst g = User.createGuest();  // factory\n```\n\nStatics live on **constructor function** — `User`, not `User.prototype`.\n\n### Inheritance\n\n```javascript\nclass Admin extends User {\n  static role = 'admin';\n}\nAdmin.createGuest(); // inherited static unless shadowed\n```\n\n### vs instance method\n\n```javascript\nuser.createGuest(); // TypeError — not on instance\n```\n\nUse static when operation relates to **class as a whole** — parsing, factories, counters.",
    "whyUse": "Factory methods. Type-level utilities. Constants scoped to class.",
    "whenToUse": "**static** factories, fromJSON, counters. **Instance** anything needing this.name per object.",
    "steps": [
      {
        "title": "static field",
        "body": "ClassName.prop — not on instance."
      },
      {
        "title": "static factory",
        "body": "User.fromId(id) returns new User."
      },
      {
        "title": "Call on class",
        "body": "Not on instance — TypeError demo."
      },
      {
        "title": "Inherited static",
        "body": "Child sees parent static unless overridden."
      },
      {
        "title": "Private static",
        "body": "static #secret for class-only."
      }
    ],
    "example": "```javascript\nclass Temperature {\n  static fromCelsius(c) { return new Temperature(c, 'C'); }\n  static fromFahrenheit(f) { return new Temperature((f-32)*5/9, 'C'); }\n  constructor(value, unit) { this.value = value; this.unit = unit; }\n}\n```",
    "realWorld": "React.createElement historically. Promise.resolve. Date.now. ORM Model.findAll.",
    "commonMistakes": "1. **Calling static on instance**\n2. **Using static for state that should be per-instance**\n3. **Expecting this in static** — this is class constructor\n4. **Confusing with prototype methods**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Static Properties and Methods by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Static Properties and Methods example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Static Properties and Methods: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Static Properties and Methods to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Static method is called as…",
        "options": [
          "instance.method()",
          "Class.method()",
          "import only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Static properties live on…",
        "options": [
          "Each instance",
          "Constructor/class object",
          "prototype only",
          "window"
        ],
        "answer": 1
      },
      {
        "question": "Factory method pattern often uses…",
        "options": [
          "static create()",
          "constructor only",
          "CSS",
          "delete"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class MathHelper {\n  static PI = 3.14159;\n  static square(n) { return n * n; }\n}\nconsole.log(MathHelper.PI, MathHelper.square(4));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "private-protected-properties",
    "title": "Private and Protected Properties",
    "track": "javascript",
    "level": "advanced",
    "order": 92,
    "estimatedMinutes": 34,
    "summary": "ES2022 private fields (#name) enforce true encapsulation. Protected is a TypeScript convention — this lesson covers # private, weak _ convention, and tradeoffs.",
    "objectives": [
      "Declare private fields with # syntax inside class",
      "Access #fields only inside class body",
      "Compare # private to _underscore convention",
      "Know protected exists in TypeScript not native JS"
    ],
    "whatIs": "### Private fields (#)\n\n```javascript\nclass BankAccount {\n  #balance = 0;\n  deposit(amount) {\n    if (amount > 0) this.#balance += amount;\n  }\n  getBalance() { return this.#balance; }\n}\n\nconst acc = new BankAccount();\nacc.#balance; // SyntaxError — outside access illegal\n```\n\n`#` names are **hard private** — enforced by engine, not convention.\n\n### Weak convention\n\n```javascript\nclass User {\n  constructor() { this._password = 'secret'; } // still accessible!\n}\n```\n\nUnderscore means \"please don't touch\" — not enforced.\n\n### TypeScript protected\n\n```typescript\nclass Base { protected id = 1; }\nclass Child extends Base { log() { console.log(this.id); } }\n```\n\nCompiles away — runtime has no protected.\n\n### Private methods\n\n```javascript\nclass Worker {\n  #compute() { return 42; }\n  run() { return this.#compute(); }\n}\n```",
    "whyUse": "True encapsulation in libraries. Prevent external tampering. Clear public API surface.",
    "whenToUse": "**# private** internal state helpers. **Public methods** API. **_ convention** quick team agreement without #.",
    "steps": [
      {
        "title": "Declare #balance",
        "body": "Only methods inside class access."
      },
      {
        "title": "Outside SyntaxError",
        "body": "acc.#balance fails parse/access."
      },
      {
        "title": "_ vs #",
        "body": "Underscore still readable from outside."
      },
      {
        "title": "Private method",
        "body": "#validate() called from public method."
      },
      {
        "title": "TS protected note",
        "body": "Compile-time only — know if using TS."
      }
    ],
    "example": "```javascript\nclass Counter {\n  #value = 0;\n  inc() { this.#value++; }\n  get value() { return this.#value; }\n}\n```",
    "realWorld": "Modern npm packages use # for internals. React doesn't use # in user code. TS protected in Angular/Nest services.",
    "commonMistakes": "1. **# in object literal** — only classes\n2. **Private name must be declared in class body**\n3. **Subclass accessing parent #field** — not allowed\n4. **Thinking _ is private** — it's not",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Private and Protected Properties by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Private and Protected Properties example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Private and Protected Properties: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Private and Protected Properties to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "# private field outside class…",
        "options": [
          "Works fine",
          "SyntaxError / illegal access",
          "Returns undefined only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "_underscore convention is…",
        "options": [
          "Engine enforced",
          "Team convention only",
          "HTML attribute",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "protected in TypeScript at runtime…",
        "options": [
          "Enforced by JS engine",
          "Not enforced — compile-time",
          "Same as #",
          "HTTP"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class Account {\n  #balance = 0;\n  deposit(amount) { this.#balance += amount; }\n  getBalance() { return this.#balance; }\n}\nconst a = new Account();\na.deposit(100);\nconsole.log(a.getBalance());\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "extending-built-in-classes",
    "title": "Extending Built-in Classes",
    "track": "javascript",
    "level": "advanced",
    "order": 93,
    "estimatedMinutes": 34,
    "summary": "You can extend Array, Error, and other natives — but built-ins have quirks. This lesson covers extending Error, Array subclass issues, and tagged template use cases.",
    "objectives": [
      "Extend native Error with custom properties",
      "Understand why Array subclassing needed species/slice care",
      "Use super in extended native constructors",
      "Recognize when composition beats extending Array"
    ],
    "whatIs": "### Extending Error — recommended pattern\n\n```javascript\nclass HttpError extends Error {\n  constructor(message, status) {\n    super(message);\n    this.name = 'HttpError';\n    this.status = status;\n  }\n}\n```\n\nSet `name` for correct stack traces. Some engines need `Error.captureStackTrace` in Node.\n\n### Extending Array\n\n```javascript\nclass PowerArray extends Array {\n  isEmpty() { return this.length === 0; }\n}\n\nconst arr = new PowerArray(1, 2);\nconsole.log(arr.isEmpty()); // false\nconsole.log(arr instanceof PowerArray); // true\n```\n\nMethods like `filter` return plain Array unless you override `static get [Symbol.species]() { return PowerArray; }`.\n\n### Built-in internals\n\nNative constructors do extra setup — always call `super(...)` with correct args.",
    "whyUse": "Custom errors with metadata. Specialized collections. Framework hooks on Error types.",
    "whenToUse": "**Extend Error** for typed failures. **Extend Array** rarely — often wrap instead. **Extend Map/Set** similar species caveats.",
    "steps": [
      {
        "title": "HttpError extends Error",
        "body": "super(message), this.status."
      },
      {
        "title": "Catch typed error",
        "body": "if (e instanceof HttpError) handle status."
      },
      {
        "title": "PowerArray isEmpty",
        "body": "Custom method on array subclass."
      },
      {
        "title": "Symbol.species",
        "body": "filter returns subclass when overridden."
      },
      {
        "title": "Composition alt",
        "body": "class List { constructor() { this.items = []; } }"
      }
    ],
    "example": "```javascript\nclass ValidationError extends Error {\n  constructor(field, message) {\n    super(message);\n    this.name = 'ValidationError';\n    this.field = field;\n  }\n}\n```",
    "realWorld": "Node.js SystemError patterns. GraphQL error extensions. Rare Array subclass in data libs.",
    "commonMistakes": "1. **Forgetting to set name on custom Error**\n2. **Array subclass map/filter losing type**\n3. **Not calling super in native extend**\n4. **Extending Date** — especially painful; avoid",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Extending Built-in Classes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Extending Built-in Classes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Extending Built-in Classes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Extending Built-in Classes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Custom Error should call…",
        "options": [
          "super(message)",
          "JSON.parse",
          "eval",
          "import"
        ],
        "answer": 0
      },
      {
        "question": "Array subclass filter may return plain Array unless…",
        "options": [
          "CSS changed",
          "Symbol.species configured",
          "strict off",
          "async"
        ],
        "answer": 1
      },
      {
        "question": "HttpError status property typical use…",
        "options": [
          "CSS color",
          "HTTP status code on error",
          "Array index",
          "GPU"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Extending Built-in Classes\nconsole.log(\"Extending Built-in Classes — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "instanceof",
    "title": "Class Checking: instanceof",
    "track": "javascript",
    "level": "intermediate",
    "order": 94,
    "estimatedMinutes": 30,
    "summary": "instanceof checks whether an object's prototype chain includes a constructor's prototype. This lesson explains the mechanism, cross-realm limits, and Symbol.hasInstance.",
    "objectives": [
      "Explain how obj instanceof Constructor works",
      "Demonstrate chain checks for subclasses",
      "Recognize iframe/realm false negatives",
      "Override with static Symbol.hasInstance"
    ],
    "whatIs": "### Mechanism\n\n```javascript\nfunction Rabbit() {}\nconst r = new Rabbit();\nr instanceof Rabbit; // true — Rabbit.prototype in chain\n\n[] instanceof Array;  // true\n[] instanceof Object; // true\n```\n\nRoughly: `Constructor.prototype` appears somewhere in `obj`'s [[Prototype]] chain.\n\n### Primitives\n\n```javascript\n'hello' instanceof String; // false — primitive not object\nnew String('hello') instanceof String; // true — avoid wrapper objects\n```\n\n### Cross-realm\n\nArrays from another iframe have different Array constructor — `instanceof Array` may be **false**. Use `Array.isArray(arr)` instead.\n\n### Custom behavior\n\n```javascript\nclass Even {\n  static [Symbol.hasInstance](num) {\n    return typeof num === 'number' && num % 2 === 0;\n  }\n}\n10 instanceof Even; // true\n```",
    "whyUse": "Type branching in error handling. Polymorphic APIs. Understanding class checks.",
    "whenToUse": "**instanceof** custom classes. **Array.isArray** for arrays. **typeof** primitives. **Duck typing** for cross-realm.",
    "steps": [
      {
        "title": "Basic instanceof",
        "body": "new Rabbit instanceof Rabbit."
      },
      {
        "title": "Subclass chain",
        "body": "child instanceof Parent too."
      },
      {
        "title": "Primitive false",
        "body": "5 instanceof Number — false."
      },
      {
        "title": "Array.isArray",
        "body": "Prefer over instanceof for arrays."
      },
      {
        "title": "Symbol.hasInstance",
        "body": "Custom instanceof logic."
      }
    ],
    "example": "```javascript\nfunction handleError(err) {\n  if (err instanceof TypeError) return 'type';\n  if (err instanceof HttpError) return 'http ' + err.status;\n  return 'unknown';\n}\n```",
    "realWorld": "Express error middleware type checks. DOM Node checks in browsers. Library export type guards.",
    "commonMistakes": "1. **instanceof for arrays cross-frame**\n2. **Wrapper objects new String**\n3. **Null prototype objects instanceof Object** — can be false\n4. **Relying on instanceof for plain object** — use Object.prototype.toString or duck check",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Class Checking: instanceof by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Class Checking: instanceof example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Class Checking: instanceof: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Class Checking: instanceof to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "instanceof checks…",
        "options": [
          "CSS class",
          "Prototype chain includes Constructor.prototype",
          "typeof only",
          "JSON schema"
        ],
        "answer": 1
      },
      {
        "question": "[] instanceof Array in same realm…",
        "options": [
          "false always",
          "true",
          "SyntaxError",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "Cross-iframe array check prefer…",
        "options": [
          "instanceof only",
          "Array.isArray",
          "eval",
          "innerHTML"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class User {}\nconst u = new User();\nconsole.log(u instanceof User);\nconsole.log(u instanceof Object);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "mixins",
    "title": "Mixins",
    "track": "javascript",
    "level": "advanced",
    "order": 95,
    "estimatedMinutes": 32,
    "summary": "Mixins copy methods from multiple sources onto a class — JavaScript has no multiple inheritance, but Object.assign and helper functions simulate shared behavior.",
    "objectives": [
      "Define mixin as object of methods applied to class prototype",
      "Use Object.assign on prototype for method copy",
      "Compare mixins to composition and multiple inheritance",
      "Apply mixin pattern without name collisions"
    ],
    "whatIs": "### Simple mixin\n\n```javascript\nconst canEat = {\n  eat(food) { return this.name + ' eats ' + food; },\n};\n\nconst canWalk = {\n  walk() { return this.name + ' walks'; },\n};\n\nclass User {\n  constructor(name) { this.name = name; }\n}\n\nObject.assign(User.prototype, canEat, canWalk);\n\nconst u = new User('Ann');\nu.eat('apple'); u.walk();\n```\n\n### Mixin function pattern\n\n```javascript\nconst eventMixin = (Base) => class extends Base {\n  on(type, handler) { /* ... */ }\n  emit(type, data) { /* ... */ }\n};\n```\n\nHigher-order class pattern — related to decorators.\n\n### Collisions\n\nLater mixin overwrites same-named method — order matters.",
    "whyUse": "Share cross-cutting behavior (logging, events). Avoid deep inheritance trees.",
    "whenToUse": "**Mixin** several orthogonal behaviors. **extends** clear is-a. **Composition** delegate to helper objects often clearest.",
    "steps": [
      {
        "title": "Object.assign prototype",
        "body": "Copy methods onto class."
      },
      {
        "title": "Method collision",
        "body": "Two mixins same name — last wins."
      },
      {
        "title": "Composition alt",
        "body": "this.logger = createLogger()."
      },
      {
        "title": "Functional mixin",
        "body": "Higher-order class extends Base."
      },
      {
        "title": "Bound this",
        "body": "Mixin methods use instance this correctly."
      }
    ],
    "example": "```javascript\nconst timestampMixin = {\n  touched() { this.updatedAt = Date.now(); },\n};\nObject.assign(Document.prototype, timestampMixin);\n```",
    "realWorld": "Backbone.extend mixins. Ruby-style concerns in Rails-inspired JS. Cross-cutting analytics on models.",
    "commonMistakes": "1. **Method name collisions silent overwrite**\n2. **Mixin needing constructor state** — must init in class\n3. **Over-mixin instead of composition**\n4. **Copying getters wrong** — use Object.getOwnPropertyDescriptors",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Mixins by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Mixins example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Mixins: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Mixins to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Mixin typically copies methods to…",
        "options": [
          "CSS file",
          "Class prototype",
          "Global window only",
          "JSON"
        ],
        "answer": 1
      },
      {
        "question": "JS multiple class inheritance…",
        "options": [
          "extends A, B native",
          "Not native — mixins simulate",
          "HTML only",
          "Automatic"
        ],
        "answer": 1
      },
      {
        "question": "Method collision in mixins…",
        "options": [
          "Ignored",
          "Later mixin often wins",
          "Throws always",
          "Deletes class"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Mixins\nconsole.log(\"Mixins — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "try-catch",
    "title": "Error Handling: try...catch",
    "track": "javascript",
    "level": "intermediate",
    "order": 96,
    "estimatedMinutes": 32,
    "summary": "try/catch/finally handles runtime errors without crashing your app. Essential for JSON parsing, user input, and network code.",
    "objectives": [
      "Wrap risky code in try/catch",
      "Read error.message and error stack",
      "Use finally for cleanup",
      "Re-throw errors when caller should handle"
    ],
    "whatIs": "```javascript\ntry {\n  const data = JSON.parse('invalid json');\n} catch (err) {\n  console.error('Parse failed:', err.message);\n} finally {\n  console.log('Cleanup always runs');\n}\n```\n\n**try** — run code that might throw\n**catch** — receives Error object if throw happens\n**finally** — runs whether or not error occurred\n\n```javascript\nthrow new Error('Something went wrong');\n```\n\nOnly **catch** errors you can handle. Otherwise re-throw or let bubble.",
    "whyUse": "Graceful degradation. User-friendly messages. Prevent white screen of death.",
    "whenToUse": "**try/catch** JSON.parse, fetch+parse, user file read. **async** use try/catch with await. **Don't** wrap everything — only fragile ops.",
    "steps": [
      {
        "title": "JSON parse fail",
        "body": "Invalid JSON — catch SyntaxError."
      },
      {
        "title": "Log err.message",
        "body": "User-safe message vs full stack in dev."
      },
      {
        "title": "finally demo",
        "body": "Runs after success and failure."
      },
      {
        "title": "Custom throw",
        "body": "throw new Error('Invalid email')"
      },
      {
        "title": "async try/catch",
        "body": "try { await fetch() } catch (e) { ... }"
      }
    ],
    "example": "```javascript\nfunction safeParse(json) {\n  try {\n    return JSON.parse(json);\n  } catch {\n    return null;\n  }\n}\n```",
    "realWorld": "API error boundaries. Form validation. Node middleware error handlers.",
    "commonMistakes": "1. **Empty catch** — swallow errors silently\n2. **try around huge blocks** — catch can't tell what failed\n3. **catching non-Errors** — throw Error objects\n4. **Using try/catch for flow control**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Error Handling: try...catch by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Error Handling: try...catch example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Error Handling: try...catch: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Error Handling: try...catch to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "finally runs…",
        "options": [
          "Only on error",
          "Always",
          "Never",
          "Only on success"
        ],
        "answer": 1
      },
      {
        "question": "JSON.parse invalid string throws…",
        "options": [
          "Nothing",
          "Error caught by try/catch",
          "CSS error",
          "HTTP 404"
        ],
        "answer": 1
      },
      {
        "question": "err.message typically contains…",
        "options": [
          "Human-readable error description",
          "CSS",
          "HTML tag",
          "WiFi password"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "try {\n  const data = JSON.parse('invalid json');\n} catch (err) {\n  console.error('Caught:', err.message);\n} finally {\n  console.log('Always runs');\n}\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "custom-errors",
    "title": "Custom Errors",
    "track": "javascript",
    "level": "advanced",
    "order": 97,
    "estimatedMinutes": 32,
    "summary": "Custom Error subclasses carry domain context — status codes, field names, error codes — while preserving stack traces and catch semantics.",
    "objectives": [
      "Extend Error with custom name and properties",
      "Throw and catch typed custom errors",
      "Preserve stack with super(message) and this.name",
      "Aggregate errors with AggregateError (ES2021)"
    ],
    "whatIs": "### Custom error class\n\n```javascript\nclass ValidationError extends Error {\n  constructor(field, message) {\n    super(message);\n    this.name = 'ValidationError';\n    this.field = field;\n  }\n}\n\nthrow new ValidationError('email', 'Invalid format');\n```\n\n**name** appears in stack and logs. **message** human-readable.\n\n### Catching by type\n\n```javascript\ntry {\n  validate(user);\n} catch (err) {\n  if (err instanceof ValidationError) {\n    showFieldError(err.field, err.message);\n  } else throw err;\n}\n```\n\n### AggregateError\n\n```javascript\nthrow new AggregateError(\n  [new Error('a'), new Error('b')],\n  'Multiple failures'\n);\n```\n\nPromise.any rejection uses AggregateError.",
    "whyUse": "API error handling. User-facing field errors. Monitoring categorization.",
    "whenToUse": "**Custom Error** domain failures. **Generic Error** internal unexpected. **Re-throw** after logging what you can't handle.",
    "steps": [
      {
        "title": "ValidationError class",
        "body": "field + message + name."
      },
      {
        "title": "throw and catch",
        "body": "instanceof branch UI."
      },
      {
        "title": "Stack trace",
        "body": "console.log(err.stack) includes name."
      },
      {
        "title": "Wrap lower error",
        "body": "cause property ES2022: new Error('wrap', { cause: err })."
      },
      {
        "title": "AggregateError",
        "body": "Bundle multiple validation failures."
      }
    ],
    "example": "```javascript\nclass NotFoundError extends Error {\n  constructor(resource, id) {\n    super(`${resource} ${id} not found`);\n    this.name = 'NotFoundError';\n    this.status = 404;\n  }\n}\n```",
    "realWorld": "HTTP 4xx/5xx mapping in APIs. Zod/Yup validation wrappers. Node.js SystemError codes.",
    "commonMistakes": "1. **Forgetting this.name**\n2. **Throwing strings** — lose stack\n3. **Catching all and swallowing**\n4. **Too many error types** — hard to maintain",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Custom Errors by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Custom Errors example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Custom Errors: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Custom Errors to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Custom Error should set…",
        "options": [
          "this.name for identification",
          "Only CSS",
          "innerHTML",
          "eval"
        ],
        "answer": 0
      },
      {
        "question": "throw 'string' vs throw new Error…",
        "options": [
          "Same stack",
          "Error has stack trace",
          "Error illegal",
          "String better"
        ],
        "answer": 1
      },
      {
        "question": "err instanceof ValidationError useful for…",
        "options": [
          "CSS color",
          "Branching handler logic",
          "GPU",
          "JSON only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class ValidationError extends Error {\n  constructor(msg) { super(msg); this.name = 'ValidationError'; }\n}\nthrow new ValidationError('Invalid email');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "introduction-callbacks",
    "title": "Introduction: Callbacks",
    "track": "javascript",
    "level": "intermediate",
    "order": 98,
    "estimatedMinutes": 32,
    "summary": "Before Promises, JavaScript used callbacks for async work. This lesson explains the pattern, callback hell, and why Promises and async/await replaced it — so you can read any legacy code.",
    "objectives": [
      "Define a callback and pass it to a function",
      "Explain error-first callback convention (err, data)",
      "Recognize callback hell and why it hurts maintainability",
      "Connect callbacks to how setTimeout and event handlers work"
    ],
    "whatIs": "A **callback** is a function you pass to another function, to be called **later** when work finishes.\n\n```javascript\nfunction loadData(callback) {\n  setTimeout(() => {\n    callback(null, { id: 1, name: 'Post' });\n  }, 500);\n}\n\nloadData((err, data) => {\n  if (err) console.error(err);\n  else console.log(data);\n});\n```\n\n### Error-first convention (Node.js style)\n\nFirst argument is **error** (or null), second is **result**. Callers must check err first.\n\n### Callback hell\n\n```javascript\ngetUser(id, (err, user) => {\n  getPosts(user.id, (err, posts) => {\n    getComments(posts[0].id, (err, comments) => {\n      // nested pyramid — hard to read and debug\n    });\n  });\n});\n```\n\nCallbacks are not evil — they're fundamental. **Uncontrolled nesting** is the problem Promises solved.",
    "whyUse": "- Still used: event listeners, array methods, setTimeout\n- Node.js legacy APIs use callbacks\n- Understanding callbacks = understanding async roots",
    "whenToUse": "**Callbacks today:** event handlers, simple one-shot async. **Prefer Promises/async** for chained async logic and error handling.",
    "steps": [
      {
        "title": "Pass function as argument",
        "body": "function execute(fn) { fn(); } — fn is a callback."
      },
      {
        "title": "Async callback",
        "body": "setTimeout(() => console.log('later'), 500) — callback runs after delay."
      },
      {
        "title": "Error-first pattern",
        "body": "callback(null, data) success; callback(err) failure."
      },
      {
        "title": "Read nested example",
        "body": "Draw pyramid — each indent is waiting on previous."
      },
      {
        "title": "Motivation for Promises",
        "body": "Same logic with .then() reads flat — next lessons."
      }
    ],
    "example": "```javascript\nfunction fetchSimulated(url, callback) {\n  setTimeout(() => {\n    if (!url) callback(new Error('Missing URL'));\n    else callback(null, { url, ok: true });\n  }, 300);\n}\n\nfetchSimulated('/api/user', (err, res) => {\n  if (err) return console.error(err.message);\n  console.log('Success:', res);\n});\n```",
    "realWorld": "fs.readFile (Node), onclick handlers, jQuery.ajax (legacy). Modern code wraps these in Promises.",
    "commonMistakes": "1. **Callback hell** — refactor to async/await\n2. **Forgetting err check** — silent failures\n3. **Callback called twice** — bugs and double charges\n4. **Sync callback assumption** — order surprises with async",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Introduction: Callbacks.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Callback is…",
        "options": [
          "A CSS class",
          "Function passed to run later",
          "Database table",
          "HTML tag"
        ],
        "answer": 1
      },
      {
        "question": "Node error-first callback first arg is…",
        "options": [
          "Data",
          "Error or null",
          "URL",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Callback hell refers to…",
        "options": [
          "Fast code",
          "Deep nested callbacks",
          "Strict mode",
          "Loops"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function loadData(callback) {\n  setTimeout(() => callback(null, { id: 1 }), 500);\n}\nloadData((err, data) => console.log(data));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "promise-basics",
    "title": "Promise Basics",
    "track": "javascript",
    "level": "intermediate",
    "order": 99,
    "estimatedMinutes": 38,
    "summary": "A Promise represents a value that will exist in the future — or an error. This lesson builds the mental model from scratch so async/await and fetch make sense.",
    "objectives": [
      "Create a Promise with resolve and reject",
      "Consume with .then() and .catch()",
      "Explain pending, fulfilled, and rejected states",
      "Chain .then() to transform results"
    ],
    "whatIs": "### Promise states\n\n| State | Meaning |\n|-------|---------|\n| **pending** | Still working |\n| **fulfilled** | Success — got value |\n| **rejected** | Failed — got error |\n\n```javascript\nconst p = new Promise((resolve, reject) => {\n  setTimeout(() => resolve('done!'), 500);\n});\n\np.then(result => console.log(result));\n```\n\n**Executor** runs immediately. `resolve(value)` fulfills; `reject(error)` rejects.\n\n```javascript\nfetch('/api/user')  // returns Promise<Response>\n  .then(res => res.json())\n  .then(user => console.log(user))\n  .catch(err => console.error(err));\n```\n\nOnce settled (fulfilled or rejected), a Promise **cannot change state**.",
    "whyUse": "- Flatten callback pyramids\n- Unified error path with .catch\n- fetch, async/await built on Promises",
    "whenToUse": "**Every** modern async API. Wrap old callbacks with new Promise(). **async/await** is syntax on top — learn Promises first.",
    "steps": [
      {
        "title": "Create resolving Promise",
        "body": "new Promise(r => r(42)).then(console.log)"
      },
      {
        "title": "Create rejecting Promise",
        "body": "new Promise((_, rej) => rej(new Error('fail'))).catch(...)"
      },
      {
        "title": "Delay with Promise",
        "body": "Wrap setTimeout in Promise for practice."
      },
      {
        "title": "Chain transforms",
        "body": ".then(n => n * 2).then(console.log)"
      },
      {
        "title": "Always .catch",
        "body": "Unhandled rejection = console error in modern browsers."
      }
    ],
    "example": "```javascript\nfunction wait(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}\n\nwait(500)\n  .then(() => 'ready')\n  .then(msg => console.log(msg))\n  .catch(err => console.error(err));\n```",
    "realWorld": "Every fetch call. Prisma, Supabase clients. AWS SDK v3. Browser APIs increasingly Promise-based.",
    "commonMistakes": "1. **Forgetting return in .then** — breaks chain\n2. **Nested .then instead of return** — pyramid again\n3. **No .catch** — unhandled rejection\n4. **Mixing callbacks + Promises** without discipline",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Promise Basics.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "Promise starts in…",
        "options": [
          "fulfilled",
          "pending",
          "rejected",
          "closed"
        ],
        "answer": 1
      },
      {
        "question": ".catch handles…",
        "options": [
          "Only syntax errors",
          "Rejected promises",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "fetch() returns…",
        "options": [
          "Object",
          "Promise",
          "string",
          "undefined"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const p = new Promise((resolve) => {\n  setTimeout(() => resolve('done!'), 500);\n});\np.then(result => console.log(result));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "promise-chaining",
    "title": "Promise Chaining",
    "track": "javascript",
    "level": "intermediate",
    "order": 100,
    "estimatedMinutes": 34,
    "summary": "Promise chaining runs async steps in order, passing each result to the next .then(). This lesson teaches return rules and how to avoid breaking the chain.",
    "objectives": [
      "Chain multiple .then() handlers in sequence",
      "Return values from .then to pass to next step",
      "Return Promises from .then to flatten async steps",
      "Handle errors at the end with one .catch()"
    ],
    "whatIs": "```javascript\nPromise.resolve(1)\n  .then(n => n + 1)      // 2\n  .then(n => n * 2)      // 4\n  .then(n => {\n    console.log(n);      // 4\n    return n + 10;       // MUST return to continue chain\n  })\n  .then(n => console.log('final', n)); // 14\n```\n\n### Golden rule\n\n**Return** the next value (or Promise) from .then. If you don't return, next .then gets undefined.\n\n```javascript\n// Broken:\n.then(data => { doSomething(data); }) // implicit undefined\n\n// Fixed:\n.then(data => { doSomething(data); return data; })\n```\n\nReturning a Promise from .then **flattens** — next .then waits for it.",
    "whyUse": "Sequential API calls: auth → profile → settings. Data pipelines without nested callbacks.",
    "whenToUse": "**Chain** when steps depend on previous results. **Promise.all** when independent parallel tasks.",
    "steps": [
      {
        "title": "Three-step math chain",
        "body": "1 → +1 → *2 — predict 4."
      },
      {
        "title": "Broken chain demo",
        "body": "Forget return — see undefined in next .then."
      },
      {
        "title": "Return Promise in .then",
        "body": "wait(100).then(() => fetchData()) — nested async flattened."
      },
      {
        "title": "Single .catch at end",
        "body": "Any step rejection jumps to catch."
      },
      {
        "title": "Refactor to async/await",
        "body": "Same logic with await reads linear — compare readability."
      }
    ],
    "example": "```javascript\nfunction getUserId() {\n  return Promise.resolve(42);\n}\nfunction getPosts(userId) {\n  return Promise.resolve([{ id: 1, title: 'Hi' }]);\n}\n\ngetUserId()\n  .then(id => getPosts(id))\n  .then(posts => posts[0].title)\n  .then(title => console.log(title))\n  .catch(err => console.error(err));\n```",
    "realWorld": "OAuth flows, multi-step checkout, ETL scripts in Node.",
    "commonMistakes": "1. **Not returning** in .then\n2. **Nested .then inside .then** — use return instead\n3. **catch in wrong place** — swallows errors unexpectedly\n4. **Sequential when parallel possible**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Promise Chaining.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "If .then doesn't return, next .then gets…",
        "options": [
          "Same value",
          "undefined",
          "Error always",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "Returning Promise from .then…",
        "options": [
          "Breaks chain",
          "Flattens — next waits",
          "Deletes Promise",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": ".catch at end catches rejection from…",
        "options": [
          "Any prior .then",
          "Only last .then",
          "Never",
          "HTML only"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "Promise.resolve(1)\n  .then(n => n + 1)\n  .then(n => n * 2)\n  .then(console.log);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "promise-error-handling",
    "title": "Error Handling with Promises",
    "track": "javascript",
    "level": "intermediate",
    "order": 101,
    "estimatedMinutes": 34,
    "summary": "Promise errors flow through .catch and reject — or become unhandled rejections. This lesson covers rejection propagation, try/catch with async/await, and finally.",
    "objectives": [
      "Reject promises and handle with .catch",
      "Propagate errors through .then chains",
      "Use try/catch with async/await",
      "Understand unhandledrejection and always handle errors"
    ],
    "whatIs": "### Rejection paths\n\n```javascript\nPromise.reject(new Error('fail'))\n  .catch(err => console.error(err.message));\n\nPromise.resolve()\n  .then(() => { throw new Error('oops'); })\n  .catch(err => console.error(err.message));\n```\n\nThrow inside .then → rejected promise.\n\n### Chain propagation\n\n```javascript\nfetch('/api')\n  .then(r => r.json())\n  .then(data => process(data)) // throw here\n  .catch(err => showToast(err.message)); // one catch for chain\n```\n\n### async/await\n\n```javascript\nasync function load() {\n  try {\n    const res = await fetch('/api');\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return await res.json();\n  } catch (err) {\n    console.error(err);\n    return null;\n  }\n}\n```\n\n### finally\n\n```javascript\npromise\n  .then(handle)\n  .catch(handleErr)\n  .finally(() => hideSpinner()); // always\n```\n\nUnhandled rejection: no .catch — browser/Node logs error.",
    "whyUse": "Reliable async error UX. Prevent silent failures. Spinner cleanup in finally.",
    "whenToUse": "**.catch** end of chain. **try/catch** async functions. **finally** cleanup regardless. **Don't** empty catch.",
    "steps": [
      {
        "title": "Promise.reject catch",
        "body": "Log error message."
      },
      {
        "title": "throw in then",
        "body": "Caught by following catch."
      },
      {
        "title": "async try/catch",
        "body": "await fetch with !res.ok throw."
      },
      {
        "title": "finally spinner",
        "body": "Hide loading in finally."
      },
      {
        "title": "Unhandled demo",
        "body": "Missing catch — console rejection."
      }
    ],
    "example": "```javascript\nasync function safeJson(res) {\n  if (!res.ok) {\n    const body = await res.text();\n    throw new Error(`HTTP ${res.status}: ${body}`);\n  }\n  return res.json();\n}\n```",
    "realWorld": "fetch error handling in SPAs. Express async wrapper. Global unhandledrejection listener in production.",
    "commonMistakes": "1. **Forgetting catch on chain**\n2. **catch returns undefined — next then runs**\n3. **Mixing throw and reject incorrectly**\n4. **Empty catch hiding production bugs**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Error Handling with Promises.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "throw inside .then makes promise…",
        "options": [
          "Fulfilled",
          "Rejected",
          "Pending forever",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "finally runs…",
        "options": [
          "Only on success",
          "On success and failure",
          "Never",
          "Before try"
        ],
        "answer": 1
      },
      {
        "question": "Unhandled rejection means…",
        "options": [
          "No .catch handler attached",
          "Success",
          "Strict mode",
          "HTML parsed"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "Promise.reject(new Error('fail'))\n  .catch(err => console.error('Caught:', err.message));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "promise-api",
    "title": "Promise API",
    "track": "javascript",
    "level": "intermediate",
    "order": 102,
    "estimatedMinutes": 36,
    "summary": "Static Promise methods orchestrate multiple async operations — Promise.all, allSettled, race, any. This lesson teaches when each combinator fits.",
    "objectives": [
      "Run parallel tasks with Promise.all",
      "Use Promise.allSettled for partial failure tolerance",
      "Understand Promise.race and Promise.any semantics",
      "Know Promise.resolve and Promise.reject shortcuts"
    ],
    "whatIs": "### Promise.all — all or nothing\n\n```javascript\nconst [user, posts] = await Promise.all([\n  fetchUser(),\n  fetchPosts(),\n]);\n// One rejection → entire all rejects\n```\n\n### Promise.allSettled — never rejects\n\n```javascript\nconst results = await Promise.allSettled([\n  fetch('/a'), fetch('/b'),\n]);\n// [{ status: 'fulfilled', value }, { status: 'rejected', reason }]\n```\n\n### Promise.race — first settled wins\n\n```javascript\nconst winner = await Promise.race([\n  fetch('/fast'),\n  timeout(5000),\n]);\n```\n\nFirst fulfill **or** reject ends race.\n\n### Promise.any — first success\n\n```javascript\nawait Promise.any([tryMirror1(), tryMirror2()]);\n// Rejects AggregateError if all fail\n```\n\n### Shortcuts\n\n```javascript\nPromise.resolve(42);\nPromise.reject(new Error('nope'));\n```",
    "whyUse": "Parallel API calls. Timeout patterns. Batch uploads with partial success reporting.",
    "whenToUse": "**all** dependent parallel success. **allSettled** report cards. **race** timeout. **any** redundant mirrors.",
    "steps": [
      {
        "title": "Promise.all parallel",
        "body": "Two delays — total time max not sum."
      },
      {
        "title": "all rejects on one fail",
        "body": "See entire rejection."
      },
      {
        "title": "allSettled inspect",
        "body": "Map status fulfilled/rejected."
      },
      {
        "title": "race with timeout",
        "body": "Slow fetch loses to timer."
      },
      {
        "title": "any first success",
        "body": "One resolving enough."
      }
    ],
    "example": "```javascript\nfunction withTimeout(promise, ms) {\n  return Promise.race([\n    promise,\n    new Promise((_, rej) =>\n      setTimeout(() => rej(new Error('Timeout')), ms)\n    ),\n  ]);\n}\n```",
    "realWorld": "Dashboard loading N widgets. CDN mirror fallback. Batch user import rows with allSettled.",
    "commonMistakes": "1. **Promise.all when partial OK needed** — use allSettled\n2. **race for first success only** — use any\n3. **Not handling AggregateError from any**\n4. **Sequential await in loop** — slow; batch with all",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Promise API.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "Promise.all on one rejection…",
        "options": [
          "Ignores it",
          "Rejects entire all",
          "Returns null",
          "Retries"
        ],
        "answer": 1
      },
      {
        "question": "Promise.allSettled…",
        "options": [
          "Never rejects with all results",
          "Same as all",
          "CSS only",
          "Sync only"
        ],
        "answer": 0
      },
      {
        "question": "Promise.race ends when…",
        "options": [
          "All complete",
          "First settle fulfill or reject",
          "Never",
          "Microtask only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const p1 = Promise.resolve(1);\nconst p2 = Promise.resolve(2);\nPromise.all([p1, p2]).then(console.log);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "promisification",
    "title": "Promisification",
    "track": "javascript",
    "level": "advanced",
    "order": 103,
    "estimatedMinutes": 32,
    "summary": "Promisification wraps callback-style APIs in Promises — the bridge from Node callbacks to async/await. This lesson builds a generic promisify and discusses official util.promisify.",
    "objectives": [
      "Wrap callback API in new Promise",
      "Implement promisify(fn) for error-first callbacks",
      "Use Node util.promisify for fs.readFile etc.",
      "Preserve this binding when promisifying methods"
    ],
    "whatIs": "### Manual wrap\n\n```javascript\nfunction readFilePromise(path) {\n  return new Promise((resolve, reject) => {\n    fs.readFile(path, 'utf8', (err, data) => {\n      if (err) reject(err);\n      else resolve(data);\n    });\n  });\n}\n```\n\n### Generic promisify\n\n```javascript\nfunction promisify(fn) {\n  return function (...args) {\n    return new Promise((resolve, reject) => {\n      fn.call(this, ...args, (err, result) => {\n        if (err) reject(err);\n        else resolve(result);\n      });\n    });\n  };\n}\n\nconst readFile = promisify(fs.readFile);\n```\n\nError-first callback: `(err, result) =>`.\n\n### Node built-in\n\n```javascript\nconst { promisify } = require('util');\nconst readFile = promisify(fs.readFile);\nawait readFile('file.txt', 'utf8');\n```\n\nModern Node often ships `fs.promises` directly.",
    "whyUse": "async/await legacy Node code. Consistent error handling. Library modernization.",
    "whenToUse": "**promisify** error-first callbacks. **Native Promise API** when available (fs.promises). **Don't** promisify non-error-first APIs blindly.",
    "steps": [
      {
        "title": "Manual Promise wrap",
        "body": "readFile callback → resolve/reject."
      },
      {
        "title": "Generic promisify",
        "body": "Append callback automatically."
      },
      {
        "title": "await result",
        "body": "const data = await readFile(path)."
      },
      {
        "title": "this binding",
        "body": "fn.call(this, ...) for methods."
      },
      {
        "title": "fs.promises",
        "body": "Prefer built-in promise API when exists."
      }
    ],
    "example": "```javascript\nfunction delay(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}\n// promisify style for callback: (cb) => cb(null, done)\n```",
    "realWorld": "Migrating Express callbacks to async handlers. Bluebird promisify history. Node fs/pipeline promisified.",
    "commonMistakes": "1. **Wrong callback convention** — not error-first\n2. **Double callback invocation** — unpredictable Promise\n3. **Losing this on methods**\n4. **Promisifying already-promise API**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Promisification by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Promisification example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Promisification: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Promisification to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Node promisify expects callback…",
        "options": [
          "(result only)",
          "(err, result) error-first",
          "(err only)",
          "No callback"
        ],
        "answer": 1
      },
      {
        "question": "Promisify wraps…",
        "options": [
          "CSS",
          "Callback API in Promise",
          "HTML",
          "GPU"
        ],
        "answer": 1
      },
      {
        "question": "Modern Node fs often provides…",
        "options": [
          "fs.promises direct",
          "Only callbacks",
          "No async",
          "eval"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Promisification\nconsole.log(\"Promisification — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "microtasks",
    "title": "Microtasks",
    "track": "javascript",
    "level": "advanced",
    "order": 104,
    "estimatedMinutes": 36,
    "summary": "Microtasks — Promise callbacks, queueMicrotask, MutationObserver — run before the next macrotask. This lesson goes deeper than the event loop intro on scheduling and starvation.",
    "objectives": [
      "Define microtasks vs macrotasks (tasks)",
      "Schedule with queueMicrotask and Promise.resolve().then",
      "Predict interleaving with setTimeout and await",
      "Recognize microtask starvation risks"
    ],
    "whatIs": "### Microtask queue\n\nSources:\n- `Promise.then/catch/finally`\n- `queueMicrotask(fn)`\n- `await` (continuations are microtasks)\n- `MutationObserver` callbacks\n\n```javascript\nconsole.log('sync');\n\nqueueMicrotask(() => console.log('micro'));\n\nsetTimeout(() => console.log('macro'), 0);\n\nPromise.resolve().then(() => console.log('promise'));\n\nconsole.log('sync end');\n// sync, sync end, micro, promise, macro\n```\n\n### Event loop rule\n\nAfter current sync stack empties:\n1. **Drain microtask queue completely** (new microtasks from microtasks run too)\n2. **One macrotask** (setTimeout, I/O, click)\n3. Repeat — render may occur between macrotasks\n\n### await\n\n```javascript\nasync function f() {\n  console.log(1);\n  await null;\n  console.log(2); // microtask continuation\n}\nf();\nconsole.log(3);\n// 1, 3, 2\n```\n\n### Starvation\n\nInfinite `queueMicrotask` loop blocks setTimeout and UI updates.",
    "whyUse": "Predict async ordering. Debug subtle bugs. Understand React 18 batching context.",
    "whenToUse": "**queueMicrotask** defer after current sync before paint. **setTimeout** yield to browser between chunks. **Never** infinite microtask chains.",
    "steps": [
      {
        "title": "Order experiment",
        "body": "sync → micro → macro."
      },
      {
        "title": "await continuation",
        "body": "Code after await is microtask."
      },
      {
        "title": "Nested Promise.then",
        "body": "All microtasks before next timeout."
      },
      {
        "title": "queueMicrotask",
        "body": "Explicit micro scheduling."
      },
      {
        "title": "Starvation warning",
        "body": "Recursive queueMicrotask blocks UI."
      }
    ],
    "example": "```javascript\nasync function batch() {\n  const a = await Promise.resolve(1);\n  const b = await Promise.resolve(2);\n  return a + b; // each await yields microtasks\n}\n```",
    "realWorld": "Vue/nextTick microtask. Promise polyfill queue. Performance: chunk work across macrotasks.",
    "commonMistakes": "1. **Thinking await is sync after resolve**\n2. **Microtask infinite loop**\n3. **Assuming setTimeout(0) before Promise**\n4. **Confusing requestAnimationFrame with microtasks** — rAF before paint, different queue",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Microtasks by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Microtasks example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Microtasks: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Microtasks to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Microtasks run before next macrotask…",
        "options": [
          "False",
          "True — drain micro queue first",
          "Random",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "Code after await runs as…",
        "options": [
          "Sync immediately",
          "Microtask continuation",
          "Macrotask only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "queueMicrotask schedules…",
        "options": [
          "setTimeout",
          "Microtask",
          "Script tag",
          "GPU render only"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Microtasks\nconsole.log(\"Microtasks — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "async-await",
    "title": "Async/Await",
    "track": "javascript",
    "level": "intermediate",
    "order": 105,
    "estimatedMinutes": 42,
    "summary": "async/await lets you write asynchronous code (API calls, timers) in a straight top-to-bottom style. This lesson explains Promises underneath, error handling, and the mistakes that cause silent failures in production apps.",
    "objectives": [
      "Explain what async/await is syntactic sugar for",
      "Write an async function that fetches and parses JSON",
      "Handle errors with try/catch around await",
      "Know when to use Promise.all for parallel requests"
    ],
    "whatIs": "### The problem async solves\n\nSome operations **take time**: network requests, reading files, waiting 1 second. JavaScript does **not** freeze the browser while waiting — it continues running other code. When the slow operation finishes, your code needs to **resume**.\n\n**Synchronous (blocking) — bad for web:**\n```javascript\n// This does NOT exist in real browser JS:\nconst data = fetchFromServer(); // imagine browser frozen until done\n```\n\n**Asynchronous — how the web works:**\n```javascript\nfetch('/api/user').then(response => response.json()).then(data => console.log(data));\n// Code below runs BEFORE fetch finishes\n```\n\n### Promises — the foundation\n\nA **Promise** is an object representing a value that will exist **later** (or an error).\n\nStates: **pending** → **fulfilled** (success) or **rejected** (error)\n\n### async/await — readable Promises\n\n```javascript\nasync function loadUser() {\n  const response = await fetch('/api/user');\n  const user = await response.json();\n  return user;\n}\n```\n\n| Piece | Meaning |\n|-------|---------|\n| `async` | This function always returns a Promise |\n| `await` | Pause here until Promise settles; get the value |\n| `try/catch` | Handle rejections like normal errors |\n\n**Under the hood:** `await` is `.then()` with cleaner syntax. You must understand Promises to debug async bugs.",
    "whyUse": "- **Readable** — no pyramid of `.then().then().then()`\n- **Familiar errors** — try/catch instead of only `.catch()`\n- **Sequential logic** — fetch user, then fetch their posts using user.id\n- **Industry standard** — every modern codebase uses async/await at the top level",
    "whenToUse": "**Use async/await for:**\n- REST API calls (`fetch`)\n- Database queries (Node.js)\n- File reads (Node.js)\n- Any function returning a Promise\n\n**Sequential (one after another):**\n```javascript\nconst user = await fetchUser();\nconst posts = await fetchPosts(user.id);\n```\n\n**Parallel (independent tasks — faster):**\n```javascript\nconst [user, settings] = await Promise.all([fetchUser(), fetchSettings()]);\n```\n\n**Don't await in a loop when parallel works** — 10 sequential awaits = 10× slower than Promise.all.",
    "steps": [
      {
        "title": "See async always returns a Promise",
        "body": "```javascript\nasync function getValue() {\n  return 42;\n}\nconst result = getValue();\nconsole.log(result); // Promise { <fulfilled>: 42 }\n\ngetValue().then(v => console.log(v)); // 42\n```\n\nEven `return 42` becomes Promise.resolve(42)."
      },
      {
        "title": "Await a resolved Promise",
        "body": "```javascript\nasync function demo() {\n  const value = await Promise.resolve('done');\n  console.log(value); // done\n}\ndemo();\n```\n\n`await` unwraps the Promise. Code after `await` waits."
      },
      {
        "title": "Simulate delay like a real API",
        "body": "```javascript\nfunction wait(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}\n\nasync function load() {\n  console.log('Loading...');\n  await wait(1000);\n  console.log('Done!');\n}\nload();\n```\n\nWatch Console — 1 second gap. This is the same pattern as `fetch`, just faster to practice."
      },
      {
        "title": "Error handling with try/catch",
        "body": "```javascript\nasync function risky() {\n  try {\n    const res = await fetch('https://invalid.example.nowhere');\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return await res.json();\n  } catch (err) {\n    console.error('Failed:', err.message);\n    return null;\n  }\n}\n```\n\n**Critical:** `fetch` does NOT throw on 404 — check `res.ok`. Network failure does throw."
      },
      {
        "title": "Parallel with Promise.all",
        "body": "```javascript\nasync function loadDashboard() {\n  const [users, stats] = await Promise.all([\n    fetch('/api/users').then(r => r.json()),\n    fetch('/api/stats').then(r => r.json()),\n  ]);\n  return { users, stats };\n}\n```\n\nBoth requests start at once. Total time ≈ slowest request, not sum of both."
      }
    ],
    "example": "### Full pattern — fetch with loading states (conceptual)\n\n```javascript\nasync function fetchPosts() {\n  try {\n    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');\n    if (!response.ok) {\n      throw new Error('Server returned ' + response.status);\n    }\n    const posts = await response.json();\n    return posts;\n  } catch (error) {\n    console.error('Could not load posts:', error);\n    return [];\n  }\n}\n\nfetchPosts().then(posts => {\n  console.log('Got', posts.length, 'posts');\n  console.log(posts[0].title);\n});\n```\n\n**Line by line:**\n1. `fetch` returns Promise<Response>\n2. `await` pauses until response headers arrive\n3. `response.ok` is false for 4xx/5xx — we throw manually\n4. `response.json()` returns another Promise — await again\n5. Return data to caller; caller can `.then` or `await`",
    "realWorld": "- **Next.js Server Components:** `async function Page() { const data = await db.query() }`\n- **React useEffect:** often wraps async IIFE because useEffect callback can't be async directly\n- **Express routes:** `app.get('/', async (req, res) => { ... })`\n- **Every mobile/web app login flow:** await auth API, then redirect",
    "commonMistakes": "1. **Forgetting await** — `const data = fetch(url)` gives Promise, not data. Bug: `data.json is not a function`\n\n2. **async function without await** — unnecessary async; still returns Promise\n\n3. **await inside non-async function** — SyntaxError. Mark function `async` or use `.then()`\n\n4. **Sequential awaits in loop** — `for (const id of ids) { await fetch(id) }` is slow; batch with Promise.all when safe\n\n5. **Unhandled rejection** — missing try/catch; app shows blank screen with error only in Console\n\n6. **useEffect(async () => {})** — invalid; use inner async function instead",
    "tryIt": "### Practice\n\n1. Write `wait(ms)` returning a Promise\n2. Write `async function countdown()` that logs 3, 2, 1, Go! with 500ms between each (use await wait(500))\n3. Write `async function safeFetch(url)` that returns null on any error\n\n**Bonus:** Fetch `https://jsonplaceholder.typicode.com/users/1` in Live Demo (if network allowed) and log `user.name`",
    "quiz": [
      {
        "question": "async function return type is always…",
        "options": [
          "number",
          "Promise",
          "undefined",
          "string"
        ],
        "answer": 1
      },
      {
        "question": "await can only be used inside…",
        "options": [
          "sync function",
          "async function or top-level module",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "fetch('/api') on 404 response…",
        "options": [
          "Throws automatically",
          "Returns response with ok: false — you must check",
          "Returns null",
          "Crashes browser"
        ],
        "answer": 1
      },
      {
        "question": "Two independent API calls — fastest approach?",
        "options": [
          "Two sequential awaits",
          "Promise.all with both",
          "setTimeout",
          "while loop"
        ],
        "answer": 1
      },
      {
        "question": "Missing await on fetch(url) means…",
        "options": [
          "Instant data",
          "You hold a Promise object, not parsed data",
          "Syntax error",
          "CSS fails"
        ],
        "answer": 1
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "async function fetchData() {\n  const data = await Promise.resolve({ users: [] });\n  return data;\n}\nfetchData().then(console.log);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "generators",
    "title": "Generators",
    "track": "javascript",
    "level": "advanced",
    "order": 106,
    "estimatedMinutes": 38,
    "summary": "Generators are pausable functions with yield — they produce iterators for lazy sequences and custom iteration protocols.",
    "objectives": [
      "Declare function* generator and call with next()",
      "Yield values and receive next(arg) back",
      "Use for...of to iterate generators",
      "Build lazy infinite sequences with generators"
    ],
    "whatIs": "### Syntax\n\n```javascript\nfunction* idGenerator() {\n  let id = 1;\n  while (true) {\n    yield id++;\n  }\n}\n\nconst gen = idGenerator();\ngen.next(); // { value: 1, done: false }\ngen.next(); // { value: 2, done: false }\n```\n\nGenerators return **iterators** — objects with `next()` returning `{ value, done }`.\n\n### yield receives input\n\n```javascript\nfunction* dialog() {\n  const name = yield 'What is your name?';\n  yield 'Hello, ' + name;\n}\nconst g = dialog();\ng.next();           // { value: 'What is your name?', done: false }\ng.next('Alice');    // passes 'Alice' into yield\n```\n\n### for...of\n\n```javascript\nfunction* range(n) {\n  for (let i = 0; i < n; i++) yield i;\n}\nfor (const x of range(3)) console.log(x); // 0,1,2\n```\n\n### return and throw\n\n`gen.return(val)` finishes. `gen.throw(err)` injects error at yield.",
    "whyUse": "Lazy sequences. Custom iterators without boilerplate. Coroutine-style before async/await.",
    "whenToUse": "**Generators** infinite/lazy data, custom iteration. **async/await** most async today. **Iterators** protocol interop.",
    "steps": [
      {
        "title": "Basic yield",
        "body": "next() twice — values and done:false."
      },
      {
        "title": "yield receives",
        "body": "next(arg) passes into yield."
      },
      {
        "title": "for...of range",
        "body": "Iterate generator."
      },
      {
        "title": "Infinite id",
        "body": "while true yield — lazy not infinite loop sync."
      },
      {
        "title": "Compare async",
        "body": "async replaces most coroutine use cases."
      }
    ],
    "example": "```javascript\nfunction* fibonacci() {\n  let a = 0, b = 1;\n  while (true) {\n    yield a;\n    [a, b] = [b, a + b];\n  }\n}\n```",
    "realWorld": "Redux-saga uses generators. Python-style iterators in data pipelines. ID generators in games.",
    "commonMistakes": "1. **Calling generator without ()** — function* idGenerator vs idGenerator()\n2. **Forgetting done:true ends iteration**\n3. **Using generators for simple async** — use async/await\n4. **Not closing infinite generators** — memory if holding references",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Generators by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Generators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Generators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Generators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Generator function syntax is…",
        "options": [
          "function*",
          "async function only",
          "class*",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "gen.next() returns…",
        "options": [
          "{ value, done }",
          "Promise only",
          "Array",
          "CSS rule"
        ],
        "answer": 0
      },
      {
        "question": "yield in generator…",
        "options": [
          "Pauses and produces value",
          "Ends program",
          "CSS only",
          "Deletes object"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "function* gen() {\n  yield 1;\n  yield 2;\n  yield 3;\n}\nfor (const v of gen()) console.log(v);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "async-generators",
    "title": "Async Iteration and Generators",
    "track": "javascript",
    "level": "advanced",
    "order": 107,
    "estimatedMinutes": 36,
    "summary": "Async generators combine function* with async/await — yielding Promises and producing async iterators for streaming data and pagination.",
    "objectives": [
      "Declare async function* and use for await...of",
      "Yield awaited values in async generators",
      "Consume with for await...of and manual next()",
      "Compare async generators to async iteration protocols"
    ],
    "whatIs": "### Syntax\n\n```javascript\nasync function* fetchPages(url) {\n  let page = 1;\n  while (page <= 3) {\n    const res = await fetch(`${url}?page=${page}`);\n    yield await res.json();\n    page++;\n  }\n}\n\nfor await (const data of fetchPages('/api/items')) {\n  console.log(data);\n}\n```\n\n`async function*` returns **async iterator** — `next()` returns Promise of `{ value, done }`.\n\n### Manual consumption\n\n```javascript\nconst gen = fetchPages('/api');\nconst { value, done } = await gen.next();\n```\n\n### Use cases\n\n- Paginated API streaming\n- Reading file chunks\n- Real-time event streams with backpressure patterns",
    "whyUse": "Lazy async sequences. Cleaner than manual pagination loops. Interop with ReadableStream patterns.",
    "whenToUse": "**async generator** paginated/streaming data. **async function** single result. **Sync generator** CPU-only lazy sequences.",
    "steps": [
      {
        "title": "async function* skeleton",
        "body": "yield await fetch chunk."
      },
      {
        "title": "for await...of",
        "body": "Iterate async generator."
      },
      {
        "title": "Pagination loop",
        "body": "while hasMore yield page."
      },
      {
        "title": "await gen.next()",
        "body": "Manual pull one item."
      },
      {
        "title": "Error in generator",
        "body": "throw propagates to consumer try/catch."
      }
    ],
    "example": "```javascript\nasync function* rangeAsync(n) {\n  for (let i = 0; i < n; i++) {\n    await new Promise(r => setTimeout(r, 100));\n    yield i;\n  }\n}\n```",
    "realWorld": "Node.js readline async iteration. GraphQL @defer streaming. Data pipeline ETL chunk processing.",
    "commonMistakes": "1. **for...of instead of for await...of** — gets promises not values\n2. **Forgetting await inside generator**\n3. **Not handling generator return**\n4. **Using when simple async loop suffices**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Async Iteration and Generators.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "async function* returns…",
        "options": [
          "Sync iterator",
          "Async iterator",
          "CSS",
          "DOM node"
        ],
        "answer": 1
      },
      {
        "question": "for await...of is for…",
        "options": [
          "Sync arrays only",
          "Async iterables",
          "CSS classes",
          "HTML ids"
        ],
        "answer": 1
      },
      {
        "question": "yield in async generator often pairs with…",
        "options": [
          "await",
          "eval only",
          "innerHTML",
          "CSS"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Async Iteration and Generators\nconsole.log(\"Async Iteration and Generators — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "modules-introduction",
    "title": "Modules Introduction",
    "track": "javascript",
    "level": "intermediate",
    "order": 108,
    "estimatedMinutes": 32,
    "summary": "Modules split code into files with explicit imports and exports — scope isolation, dependency graphs, and tree-shaking for modern JavaScript apps.",
    "objectives": [
      "Explain why modules replace global script tags",
      "Describe module scope — top-level vars not global",
      "Recognize ES modules vs script type=module in browser",
      "Understand static import graph at parse time"
    ],
    "whatIs": "### Problem modules solve\n\n```html\n<script src=\"a.js\"></script>\n<script src=\"b.js\"></script>\n<!-- globals collide, load order fragile -->\n```\n\n### ES module file\n\n```javascript\n// utils.js\nexport function add(a, b) { return a + b; }\n\n// main.js\nimport { add } from './utils.js';\nconsole.log(add(2, 3));\n```\n\n### Key properties\n\n| Feature | Module | Classic script |\n|---------|--------|----------------|\n| Scope | Module scope | Global (var) |\n| Strict mode | Always | Optional |\n| defer | Yes (browser) | Blocks unless defer |\n| Top-level await | Allowed (ESM) | No |\n\nBrowser: `<script type=\"module\" src=\"main.js\">`.\n\nNode: `\"type\": \"module\"` in package.json or `.mjs` extension.",
    "whyUse": "Maintainable large codebases. Explicit dependencies. Bundler tree-shaking. No global namespace pollution.",
    "whenToUse": "**Always** in modern apps. **import/export** between files. **Bundler** (Vite, webpack) for production optimization.",
    "steps": [
      {
        "title": "export function",
        "body": "Named export from module file."
      },
      {
        "title": "import in main",
        "body": "Relative path with .js extension in browser."
      },
      {
        "title": "type=module script",
        "body": "Deferred, strict, CORS in browser."
      },
      {
        "title": "No global leak",
        "body": "Top-level const not on window."
      },
      {
        "title": "Dependency graph",
        "body": "Imports form DAG — cycles need care."
      }
    ],
    "example": "```javascript\n// math.js\nexport const PI = 3.14159;\nexport function square(x) { return x * x; }\n\n// app.js\nimport { PI, square } from './math.js';\n```",
    "realWorld": "Every Vite/Next/React project. npm packages as modules. Deno native ESM.",
    "commonMistakes": "1. **Forgetting .js extension in browser ESM**\n2. **Mixing module and non-module scripts expecting globals**\n3. **Circular imports causing undefined exports**\n4. **CORS blocking file:// module loads**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Modules Introduction by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Modules Introduction example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Modules Introduction: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Modules Introduction to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "ES module top-level scope is…",
        "options": [
          "Global window",
          "Module scope — not global",
          "CSS scope",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Browser loads ESM with…",
        "options": [
          "type=module script",
          "inline CSS",
          "eval only",
          "iframe"
        ],
        "answer": 0
      },
      {
        "question": "Modules enable…",
        "options": [
          "Global pollution",
          "Explicit imports/exports",
          "Only one file",
          "No strict mode"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Modules Introduction\nconsole.log(\"Modules Introduction — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "commonjs-vs-esm",
    "title": "CommonJS vs ES Modules",
    "track": "javascript",
    "level": "intermediate",
    "order": 109,
    "estimatedMinutes": 34,
    "summary": "Node.js historically used CommonJS (require/module.exports); modern JavaScript standard is ESM (import/export). This lesson compares both and interop pain points.",
    "objectives": [
      "Write CommonJS require and module.exports",
      "Contrast with ESM import and export",
      "Explain __dirname and import.meta.url differences",
      "Know default interop when importing CJS in ESM"
    ],
    "whatIs": "### CommonJS (CJS)\n\n```javascript\n// math.cjs\nmodule.exports = { add: (a, b) => a + b };\nconst fs = require('fs');\n```\n\n- **Synchronous** load at require time\n- `module.exports`, `exports`, `require()`\n- Node default for .js without \"type\":\"module\"\n\n### ESM\n\n```javascript\n// math.mjs\nexport function add(a, b) { return a + b; }\nimport fs from 'node:fs';\n```\n\n- **Static** import/export — analyzable\n- Top-level await supported\n- Browser native\n\n### Interop\n\n```javascript\n// ESM importing CJS default\nimport pkg from 'legacy-package';\n// default export may be module.exports whole object\n```\n\n`import.meta.url` replaces `__filename` / `__dirname` patterns in ESM.",
    "whyUse": "Navigate npm ecosystem. Migrate Node projects. Configure bundlers correctly.",
    "whenToUse": "**ESM** new code and browsers. **CJS** legacy Node deps. **Dual package** libraries ship both.",
    "steps": [
      {
        "title": "CJS require",
        "body": "const x = require('./x')"
      },
      {
        "title": "ESM import",
        "body": "import x from './x.js'"
      },
      {
        "title": "module.exports vs export",
        "body": "Default vs named mapping."
      },
      {
        "title": "import.meta.url",
        "body": "fileURLToPath for __dirname equivalent."
      },
      {
        "title": "package.json type",
        "body": "\"type\":\"module\" flips .js to ESM."
      }
    ],
    "example": "```javascript\n// dirname ESM pattern\nimport { fileURLToPath } from 'node:url';\nimport { dirname } from 'node:path';\nconst __dirname = dirname(fileURLToPath(import.meta.url));\n```",
    "realWorld": "npm packages migrating to ESM. Next.js server components ESM. Jest mocking CJS vs ESM.",
    "commonMistakes": "1. **require in ESM file** — SyntaxError\n2. **import without extension in Node ESM**\n3. **Default import interop surprises**\n4. **Mixing type module and require in same project**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CommonJS vs ES Modules by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the CommonJS vs ES Modules example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CommonJS vs ES Modules: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CommonJS vs ES Modules to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "CommonJS uses…",
        "options": [
          "import/export",
          "require/module.exports",
          "CSS @import",
          "HTML only"
        ],
        "answer": 1
      },
      {
        "question": "ESM import is resolved…",
        "options": [
          "At runtime sync only",
          "Statically analyzable",
          "Never in Node",
          "By CSS"
        ],
        "answer": 1
      },
      {
        "question": "import.meta.url replaces in ESM…",
        "options": [
          "innerHTML",
          "__filename patterns",
          "eval",
          "GPU"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// ESM (modern):\n// export const add = (a,b) => a+b;\n// import { add } from './math.js';\n// CommonJS (Node legacy):\n// const fs = require('fs');\n// module.exports = { add };\nconsole.log('Use ESM for new projects');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "export-import",
    "title": "Export and Import",
    "track": "javascript",
    "level": "intermediate",
    "order": 110,
    "estimatedMinutes": 34,
    "summary": "Named exports, default exports, re-exports, and import aliases — the full syntax for wiring modules together cleanly.",
    "objectives": [
      "Use named export and named import with curly braces",
      "Use default export and default import",
      "Re-export from barrel files",
      "Import namespace as obj with import * as"
    ],
    "whatIs": "### Named exports\n\n```javascript\nexport const VERSION = '1.0';\nexport function log(msg) { console.log(msg); }\n\nimport { VERSION, log } from './lib.js';\n```\n\n### Default export — one per file convention\n\n```javascript\nexport default class App {}\nimport App from './App.js'; // name your choice\n```\n\n### Rename on import\n\n```javascript\nimport { log as print } from './lib.js';\n```\n\n### Re-export barrel\n\n```javascript\n// index.js\nexport { Button } from './Button.js';\nexport { Modal } from './Modal.js';\nexport * from './utils.js';\n```\n\n### Namespace import\n\n```javascript\nimport * as utils from './utils.js';\nutils.log('hi');\n```\n\n### Side-effect import\n\n```javascript\nimport './polyfills.js'; // runs module for side effects\n```",
    "whyUse": "Clean public API surfaces. Tree-shaking named exports. Component libraries with barrel imports.",
    "whenToUse": "**Named** multiple exports. **Default** single main export (React component). **Barrel** careful — can hurt tree-shake.",
    "steps": [
      {
        "title": "Named export/import",
        "body": "Curly braces required."
      },
      {
        "title": "Default export",
        "body": "No braces on import."
      },
      {
        "title": "Rename import",
        "body": "as alias syntax."
      },
      {
        "title": "Barrel re-export",
        "body": "index.js aggregates package."
      },
      {
        "title": "import * as",
        "body": "Namespace object of exports."
      }
    ],
    "example": "```javascript\n// user.js\nexport const role = 'admin';\nexport default function createUser(name) {\n  return { name, role };\n}\n\n// app.js\nimport createUser, { role } from './user.js';\n```",
    "realWorld": "React default export components. lodash-es named imports for tree-shake. Package index.ts barrels.",
    "commonMistakes": "1. **Default + named confusion** — defaults need no braces\n2. **Barrel circular deps**\n3. **import { default as X }** — rare edge syntax\n4. **Exporting then importing same binding** — live binding surprises",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Export and Import by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Export and Import example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Export and Import: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Export and Import to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Named import syntax…",
        "options": [
          "import x from",
          "import { x } from",
          "require only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Default export per file convention…",
        "options": [
          "Unlimited defaults",
          "One default primary export",
          "No default allowed",
          "HTML only"
        ],
        "answer": 1
      },
      {
        "question": "import * as ns gives…",
        "options": [
          "CSS namespace",
          "Object of all exports",
          "Promise only",
          "Global window"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// export function add(a, b) { return a + b; }\n// import { add } from './math.js';\nconsole.log('Modules use export/import across files');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "dynamic-imports",
    "title": "Dynamic Imports",
    "track": "javascript",
    "level": "advanced",
    "order": 111,
    "estimatedMinutes": 32,
    "summary": "import() returns a Promise — load modules on demand for code splitting, lazy routes, and conditional loading.",
    "objectives": [
      "Use import('./module.js') for dynamic load",
      "Await dynamic import in async functions",
      "Explain code splitting in bundlers",
      "Load modules conditionally at runtime"
    ],
    "whatIs": "### Syntax\n\n```javascript\nconst module = await import('./heavy-chart.js');\nmodule.renderChart(data);\n```\n\n`import()` is a function-like operator returning **Promise<ModuleNamespaceObject>`.\n\n### Conditional load\n\n```javascript\nif (featureFlags.newEditor) {\n  const { Editor } = await import('./Editor.js');\n  mount(Editor);\n}\n```\n\n### vs static import\n\n```javascript\nimport { always } from './core.js';     // load at startup — static\nconst lazy = await import('./lazy.js'); // load when line runs — dynamic\n```\n\nBundlers (Vite/webpack) create **separate chunks** for dynamic imports — smaller initial bundle.",
    "whyUse": "Faster initial page load. Load heavy libs only when needed. Plugin architectures.",
    "whenToUse": "**Dynamic** routes, modals, admin-only tools. **Static** critical path code.",
    "steps": [
      {
        "title": "await import()",
        "body": "Log module exports after load."
      },
      {
        "title": "Conditional branch",
        "body": "Load only if flag true."
      },
      {
        "title": "Catch load error",
        "body": "Network fail — try/catch."
      },
      {
        "title": "Bundler chunk",
        "body": "Inspect network tab separate file."
      },
      {
        "title": "React lazy",
        "body": "React.lazy(() => import('./X')) pattern."
      }
    ],
    "example": "```javascript\nasync function loadLocale(lang) {\n  const dict = await import(`./locales/${lang}.js`);\n  return dict.default;\n}\n```",
    "realWorld": "Next.js dynamic(). React Router lazy routes. Admin dashboards loading reports module.",
    "commonMistakes": "1. **Using import() where static suffices** — complexity\n2. **Wrong path in dynamic template** — bundler needs hints\n3. **Not handling load failure**\n4. **Assuming sync after import() without await**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Dynamic Imports by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Dynamic Imports example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Dynamic Imports: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Dynamic Imports to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "import() returns…",
        "options": [
          "Sync object",
          "Promise",
          "CSS",
          "undefined always"
        ],
        "answer": 1
      },
      {
        "question": "Dynamic import enables…",
        "options": [
          "Code splitting / lazy load",
          "Global vars only",
          "No bundler",
          "CSS only"
        ],
        "answer": 0
      },
      {
        "question": "await import() must be in…",
        "options": [
          "async context or top-level await module",
          "Classic script only",
          "CSS file",
          "HTML attribute"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// const module = await import('./heavy.js');\nconsole.log('import() loads modules on demand — great for code splitting');\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "proxy-reflect",
    "title": "Proxy and Reflect",
    "track": "javascript",
    "level": "advanced",
    "order": 112,
    "estimatedMinutes": 38,
    "summary": "Proxy wraps objects to intercept operations — get, set, apply. Reflect provides forwarding methods that match Proxy traps — used in reactive frameworks and validation.",
    "objectives": [
      "Create Proxy with get/set traps",
      "Use Reflect.get/set inside traps for default behavior",
      "Validate assignments in set trap",
      "Recognize Proxy limitations — no private fields interception same way"
    ],
    "whatIs": "### Basic Proxy\n\n```javascript\nconst user = { name: 'Alice', age: 25 };\n\nconst proxy = new Proxy(user, {\n  get(target, prop, receiver) {\n    console.log('read', prop);\n    return Reflect.get(target, prop, receiver);\n  },\n  set(target, prop, value, receiver) {\n    if (prop === 'age' && typeof value !== 'number') {\n      throw new TypeError('age must be number');\n    }\n    return Reflect.set(target, prop, value, receiver);\n  },\n});\n\nproxy.name;    // logs read name\nproxy.age = 30;\n```\n\n### Reflect\n\nMirrors Proxy traps — `Reflect.get`, `Reflect.set`, `Reflect.has`, etc. Return booleans where appropriate.\n\n### Revocable proxy\n\n```javascript\nconst { proxy, revoke } = Proxy.revocable(target, handlers);\nrevoke(); // proxy now throws\n```\n\nVue 3 reactivity uses Proxy on objects.",
    "whyUse": "Validation layers. Logging access. Immutable-style wrappers. Mocking in tests.",
    "whenToUse": "**Proxy** meta-programming, reactive state. **Normal objects** default. **Performance** — Proxy has overhead.",
    "steps": [
      {
        "title": "get trap log",
        "body": "Intercept property read."
      },
      {
        "title": "set validation",
        "body": "Reject bad age type."
      },
      {
        "title": "Reflect forwarding",
        "body": "Always Reflect in traps for correct this."
      },
      {
        "title": "has / deleteProperty",
        "body": "Optional extra traps."
      },
      {
        "title": "revocable",
        "body": "Disable proxy after use."
      }
    ],
    "example": "```javascript\nfunction createValidated(schema) {\n  return new Proxy({}, {\n    set(target, key, value) {\n      if (schema[key] && typeof value !== schema[key]) {\n        throw new TypeError(`Invalid ${key}`);\n      }\n      target[key] = value;\n      return true;\n    },\n  });\n}\n```",
    "realWorld": "Vue 3 reactive(). ORM lazy loading traps. Test spies on objects.",
    "commonMistakes": "1. **Forgetting return true in set trap**\n2. **Not using Reflect — wrong receiver this**\n3. **Proxying primitives** — wrap in object first\n4. **Assuming Proxy catches everything** — some ops untrappable",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Proxy and Reflect by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Proxy and Reflect example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Proxy and Reflect: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Proxy and Reflect to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Proxy intercepts…",
        "options": [
          "Object operations like get/set",
          "CSS only",
          "GPU only",
          "HTTP headers only"
        ],
        "answer": 0
      },
      {
        "question": "Reflect.get in trap ensures…",
        "options": [
          "CSS",
          "Correct default forwarding",
          "No return",
          "eval"
        ],
        "answer": 1
      },
      {
        "question": "set trap must return…",
        "options": [
          "true/false for success in strict mode",
          "Always undefined",
          "Promise",
          "CSS class"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Proxy and Reflect\nconsole.log(\"Proxy and Reflect — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "eval",
    "title": "Eval: Running Code Strings",
    "track": "javascript",
    "level": "advanced",
    "order": 113,
    "estimatedMinutes": 30,
    "summary": "eval executes a string as JavaScript code in current scope — powerful and dangerous. This lesson covers direct vs indirect eval, strict mode, and why to avoid it.",
    "objectives": [
      "Explain what eval(string) does to scope",
      "Distinguish direct eval vs indirect eval scope rules",
      "List security and performance reasons to avoid eval",
      "Name safer alternatives — JSON.parse, Function, parsers"
    ],
    "whatIs": "### Direct eval\n\n```javascript\nconst x = 10;\nfunction run() {\n  eval('console.log(x)'); // sees local x if in scope\n}\n```\n\nDirect eval (called as `eval(...)`) can **read and write** local scope — optimizer killer.\n\n### Indirect eval\n\n```javascript\nconst indirect = eval;\nindirect('var hacked = 1'); // runs in global scope, not local\n```\n\n`(0, eval)('code')` same global effect.\n\n### Strict mode\n\n```javascript\neval('\"use strict\"; let a = 1;');\n```\n\nCreates own lexical scope in strict direct eval.\n\n### Safer alternatives\n\n| Need | Use |\n|------|-----|\n| Parse JSON | JSON.parse |\n| Math expressions | Parser library |\n| Template DSL | Sandboxed VM or compiled |",
    "whyUse": "Recognize XSS vectors. Audit legacy code. Interview security question.",
    "whenToUse": "**Avoid** in application code. **JSON.parse** for data. **Structured config** files not eval.",
    "steps": [
      {
        "title": "eval logs variable",
        "body": "Direct eval sees outer let."
      },
      {
        "title": "Indirect global",
        "body": "window.eval equivalent scope."
      },
      {
        "title": "JSON.parse contrast",
        "body": "Data only — not code."
      },
      {
        "title": "Performance",
        "body": "eval prevents JIT optimization."
      },
      {
        "title": "Security audit",
        "body": "User string + eval = RCE."
      }
    ],
    "example": "```javascript\n// NEVER do this with user input:\n// eval(userFormula);\n\nconst data = JSON.parse('{\"ok\":true}');\n```",
    "realWorld": "Legacy spreadsheet apps. CSP blocks eval in secure sites. Chrome DevTools snippet not production.",
    "commonMistakes": "1. **eval(userInput)** — critical vulnerability\n2. **setTimeout(string)** — implicit eval\n3. **new Function slightly less scope leak but still risky**\n4. **Thinking JSON.parse executes code**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Eval: Running Code Strings by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Eval: Running Code Strings example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Eval: Running Code Strings: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Eval: Running Code Strings to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "eval(userInput) is…",
        "options": [
          "Best practice",
          "Critical security risk",
          "Required for React",
          "HTML feature"
        ],
        "answer": 1
      },
      {
        "question": "JSON.parse is for…",
        "options": [
          "Running code",
          "Parsing JSON data only",
          "CSS",
          "DOM"
        ],
        "answer": 1
      },
      {
        "question": "Indirect eval typically runs in…",
        "options": [
          "Local function scope",
          "Global scope",
          "CSS scope",
          "Worker only always"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Eval: Running Code Strings\nconsole.log(\"Eval: Running Code Strings — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "currying",
    "title": "Currying",
    "track": "javascript",
    "level": "advanced",
    "order": 114,
    "estimatedMinutes": 32,
    "summary": "Currying transforms f(a, b, c) into f(a)(b)(c) — partial application one argument at a time. Common in functional libraries and configurable APIs.",
    "objectives": [
      "Define currying and partial application",
      "Implement manual curry for two-argument add",
      "Use currying for reusable specialized functions",
      "Compare curry to bind for fixing arguments"
    ],
    "whatIs": "### Idea\n\n```javascript\nfunction add(a, b) { return a + b; }\n\nfunction curriedAdd(a) {\n  return function(b) {\n    return a + b;\n  };\n}\n\nconst add5 = curriedAdd(5);\nadd5(3); // 8\n```\n\nEach call with one arg returns function waiting for rest **or** result when enough args collected.\n\n### Generic curry sketch\n\n```javascript\nfunction curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) {\n      return fn.apply(this, args);\n    }\n    return (...more) => curried.apply(this, args.concat(more));\n  };\n}\n\nconst mul = curry((a, b, c) => a * b * c);\nmul(2)(3)(4); // 24\nmul(2, 3)(4); // 24\n```\n\n### vs bind\n\n`fn.bind(null, a)` fixes first arg once. Curry more flexible for multi-arg pipelines.",
    "whyUse": "Specialized functions from general. Functional composition. Event handler factories.",
    "whenToUse": "**Curry** configurable libraries (lodash fp). **bind** quick first-arg fix. **Don't** over-curry readable app code.",
    "steps": [
      {
        "title": "curriedAdd",
        "body": "add5 = curriedAdd(5)."
      },
      {
        "title": "Generic curry",
        "body": "mul(2)(3)(4)."
      },
      {
        "title": "Partial application",
        "body": "Fix locale in formatter."
      },
      {
        "title": "bind comparison",
        "body": "const logErr = console.error.bind(console)."
      },
      {
        "title": "Arity fn.length",
        "body": "Curry uses expected param count."
      }
    ],
    "example": "```javascript\nconst format = curry((locale, style, value) =>\n  new Intl.NumberFormat(locale, style).format(value)\n);\nconst usd = format('en-US')({ style: 'currency', currency: 'USD' });\nusd(99.5);\n```",
    "realWorld": "Ramda/lodash fp. Redux middleware factories. SQL query builders with chained calls.",
    "commonMistakes": "1. **Currying everything** — hurts readability\n2. **Wrong fn.length** with rest params\n3. **Confusing partial apply with curry**\n4. **Losing this binding** — use call/apply in curry wrapper",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Currying by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Currying example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Currying: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Currying to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Currying transforms…",
        "options": [
          "CSS",
          "Multi-arg fn to nested unary fns",
          "HTML to JSON",
          "Sync to async"
        ],
        "answer": 1
      },
      {
        "question": "curriedAdd(5)(3) equals…",
        "options": [
          "53 string",
          "8",
          "15",
          "undefined"
        ],
        "answer": 1
      },
      {
        "question": "bind vs curry — curry…",
        "options": [
          "Only works on DOM",
          "Collects args stepwise",
          "Is CSS",
          "Replaces Promise"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const add = a => b => a + b;\nconst add5 = add(5);\nconsole.log(add5(3));\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "reference-type",
    "title": "Reference Type",
    "track": "javascript",
    "level": "advanced",
    "order": 115,
    "estimatedMinutes": 32,
    "summary": "The Reference Type spec mechanism explains why obj.method() gets correct this but (obj.method)() may not — critical for method extraction bugs.",
    "objectives": [
      "Define Reference Type (base, name, strict)",
      "Explain obj.method() preserves this as obj",
      "Show (obj.method)() losing this in non-strict",
      "Fix with bind, arrow wrapper, or call"
    ],
    "whatIs": "### Method call — Reference Type\n\n```javascript\nconst user = {\n  name: 'Alice',\n  greet() { return this.name; },\n};\n\nuser.greet(); // 'Alice' — Reference Type sets this = user\n```\n\nWhen call is `obj.method()`, JS evaluates **Reference** with base `obj` and property `method` — `this` binds to base.\n\n### Lost reference\n\n```javascript\nconst g = user.greet;\ng(); // undefined name in strict — this is undefined/global\n```\n\nAssigning method to variable loses **base** — plain function call.\n\n```javascript\n(user.greet)(); // still Reference — works!\nconst { greet } = user;\ngreet(); // broken — destructuring extracts function only\n```\n\n### Fixes\n\n```javascript\nconst g = user.greet.bind(user);\ng();\n\n// or\nuser.greet.call(user);\n```",
    "whyUse": "Debug this bugs in callbacks. Understand React class binding. Read spec-deep articles.",
    "whenToUse": "**Know** when passing methods as callbacks. **bind** in constructor (legacy React). **Arrow fields** avoid issue.",
    "steps": [
      {
        "title": "user.greet() works",
        "body": "this.name correct."
      },
      {
        "title": "Extract to const g",
        "body": "g() breaks this."
      },
      {
        "title": "Destructuring break",
        "body": "const { greet } = user."
      },
      {
        "title": "bind fix",
        "body": "greet.bind(user) stable callback."
      },
      {
        "title": "Parentheses nuance",
        "body": "(user.greet)() still Reference."
      }
    ],
    "example": "```javascript\nconst button = { label: 'OK', click() { console.log(this.label); } };\nsetTimeout(button.click.bind(button), 0);\n```",
    "realWorld": "React class this.handleClick = this.handleClick.bind(this). Event emitter off(handler) needing same ref.",
    "commonMistakes": "1. **Passing obj.method to setTimeout without bind**\n2. **Destructuring methods from props**\n3. **Assuming arrow on prototype helps instances**\n4. **Optional chaining call obj?.method() still needs bind if extracted**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Reference Type.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "user.greet() has this…",
        "options": [
          "Always window",
          "user object",
          "undefined always",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "const g = user.greet; g() loses this because…",
        "options": [
          "Reference base lost",
          "Strict only bug",
          "HTML",
          "JSON"
        ],
        "answer": 0
      },
      {
        "question": "bind(user) fixes…",
        "options": [
          "CSS color",
          "Stable this in extracted callback",
          "Array length",
          "import"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Reference Type\nconsole.log(\"Reference Type — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "bigint",
    "title": "BigInt",
    "track": "javascript",
    "level": "advanced",
    "order": 116,
    "estimatedMinutes": 30,
    "summary": "BigInt represents integers beyond Number.MAX_SAFE_INTEGER — append n to literal or use BigInt() for large IDs and crypto math.",
    "objectives": [
      "Create bigint with 123n or BigInt(string)",
      "Know BigInt cannot mix with Number in arithmetic",
      "Use for integers beyond 2^53 - 1",
      "Convert carefully between BigInt and Number"
    ],
    "whatIs": "### Syntax\n\n```javascript\nconst big = 9007199254740991n;\nconst fromStr = BigInt('90071992547409919999');\n\nconsole.log(big + 1n); // 9007199254740992n\n```\n\n### Safe integer limit\n\n```javascript\nNumber.MAX_SAFE_INTEGER; // 9007199254740991\n9007199254740992 === 9007199254740993; // true — precision lost!\n```\n\nBigInt exact for arbitrary integers (memory limits apply).\n\n### No mixing\n\n```javascript\n1n + 2; // TypeError\n1n + BigInt(2); // 3n\n```\n\n### Comparison OK\n\n```javascript\n1n == 1;  // true loose\n1n === 1; // false — different types\n```\n\n### JSON\n\nJSON.stringify(1n) throws — need custom replacer.",
    "whyUse": "Twitter/snowflake IDs. Blockchain balances. Factorials permutations.",
    "whenToUse": "**BigInt** integers > MAX_SAFE_INTEGER. **Number** floats and most UI math.",
    "steps": [
      {
        "title": "Create with n suffix",
        "body": "123456789012345678901234567890n"
      },
      {
        "title": "MAX_SAFE_INTEGER demo",
        "body": "Number precision loss."
      },
      {
        "title": "No mix add",
        "body": "TypeError 1n + 1."
      },
      {
        "title": "BigInt conversion",
        "body": "BigInt(42) → 42n"
      },
      {
        "title": "JSON limitation",
        "body": "stringify replacer for bigint."
      }
    ],
    "example": "```javascript\nfunction factorialBig(n) {\n  let result = 1n;\n  for (let i = 2n; i <= n; i++) result *= i;\n  return result;\n}\nfactorialBig(50n);\n```",
    "realWorld": "Discord snowflake IDs as strings/bigint. Ethereum wei amounts. Postgres bigint columns.",
    "commonMistakes": "1. **1n + 1 mixing**\n2. **BigInt for decimals** — truncates\n3. **JSON.stringify without handler**\n4. **Converting huge BigInt to Number** — precision loss",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand BigInt by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the BigInt example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to BigInt: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain BigInt to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "BigInt literal syntax…",
        "options": [
          "123b",
          "123n",
          "123i",
          "123big"
        ],
        "answer": 1
      },
      {
        "question": "1n + 2 throws…",
        "options": [
          "Nothing",
          "TypeError — no mix",
          "3n",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "BigInt used when…",
        "options": [
          "Float currency UI only",
          "Integers beyond safe Number range",
          "CSS colors",
          "DOM"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const big = 9007199254740991n;\nconsole.log(big + 1n);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "unicode-strings",
    "title": "Unicode and Strings",
    "track": "javascript",
    "level": "advanced",
    "order": 117,
    "estimatedMinutes": 34,
    "summary": "JavaScript strings are UTF-16 — surrogate pairs, grapheme clusters, and normalization affect length, iteration, and slicing emoji correctly.",
    "objectives": [
      "Explain UTF-16 code units vs Unicode code points",
      "Fix emoji length with [...str] or Intl.Segmenter",
      "Use codePointAt and fromCodePoint for astral chars",
      "Apply normalize() for string comparison"
    ],
    "whatIs": "### Length trap\n\n```javascript\nconst smile = '😀';\nconsole.log(smile.length); // 2 — surrogate pair!\n```\n\nStrings indexed by **UTF-16 code units**, not visual characters.\n\n### Code points\n\n```javascript\nconsole.log(smile.codePointAt(0)); // 128512\nString.fromCodePoint(0x1F600);     // '😀'\n```\n\n### Iterate code points\n\n```javascript\n[...'😀a']; // ['😀', 'a'] — spread by code point\nfor (const ch of 'a😀b') { /* code points */ }\n```\n\n### Grapheme clusters\n\nFamily emoji + skin tone + ZWJ sequences need **Intl.Segmenter**:\n\n```javascript\nconst segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });\n[...segmenter.segment('👨‍👩‍👧')].length; // user-perceived characters\n```\n\n### normalize\n\n```javascript\n'e\\u0301' === 'é'; // false different bytes\n'e\\u0301'.normalize() === 'é'.normalize(); // true NFC\n```",
    "whyUse": "Correct text UI. Search/filter international names. Twitter char counts. Collation.",
    "whenToUse": "**Segmenter/spread** user-visible length. **normalize** before compare. **Avoid** naive slice for emoji.",
    "steps": [
      {
        "title": "emoji length 2",
        "body": "Demonstrate .length surprise."
      },
      {
        "title": "spread code points",
        "body": "[...str].length user-ish."
      },
      {
        "title": "fromCodePoint",
        "body": "Build astral char."
      },
      {
        "title": "normalize NFC",
        "body": "Compare accented strings."
      },
      {
        "title": "Intl.Segmenter",
        "body": "Grapheme count complex emoji."
      }
    ],
    "example": "```javascript\nfunction charCount(str) {\n  return [...new Intl.Segmenter().segment(str)].length;\n}\n```",
    "realWorld": "Twitter/X character limits. Input maxlength with emoji. Slug generation i18n.",
    "commonMistakes": "1. **str.length for maxlength with emoji**\n2. **str[i] breaks surrogate pair**\n3. **slice(0,5) splits emoji**\n4. **Ignoring normalization in password/username compare**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Unicode and Strings by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Unicode and Strings example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Unicode and Strings: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Unicode and Strings to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "'😀'.length is 2 because…",
        "options": [
          "UTF-16 surrogate pair",
          "Bug",
          "CSS",
          "JSON"
        ],
        "answer": 0
      },
      {
        "question": "[...'a😀b'].length is…",
        "options": [
          "4",
          "3",
          "2",
          "5"
        ],
        "answer": 1
      },
      {
        "question": "normalize() helps…",
        "options": [
          "GPU",
          "Canonical string comparison",
          "fetch",
          "DOM events"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const emoji = '😀';\nconsole.log(emoji.length, [...emoji].length);\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "weakref-finalization",
    "title": "WeakRef and FinalizationRegistry",
    "track": "javascript",
    "level": "advanced",
    "order": 118,
    "estimatedMinutes": 32,
    "summary": "WeakRef holds weak reference to objects without preventing GC — FinalizationRegistry runs callback after object collected. Advanced memory management APIs.",
    "objectives": [
      "Create WeakRef and read .deref()",
      "Explain garbage collection interaction",
      "Use FinalizationRegistry for cleanup side effects",
      "Know when weak refs are rarely needed in app code"
    ],
    "whatIs": "### WeakRef\n\n```javascript\nlet obj = { data: 'important' };\nconst ref = new WeakRef(obj);\n\nobj = null; // strong ref gone — obj may be GC'd\n\nconst deref = ref.deref();\n// undefined if collected, else object\n```\n\nDoes **not** prevent garbage collection of target.\n\n### FinalizationRegistry\n\n```javascript\nconst registry = new FinalizationRegistry((heldValue) => {\n  console.log('Cleaned up', heldValue);\n});\n\nlet resource = { id: 1 };\nregistry.register(resource, 'cache-key-1');\nresource = null;\n// Sometime later GC may run callback — not immediate!\n```\n\n**heldValue** cannot be the object itself — metadata for cleanup.\n\n### WeakMap/WeakSet recap\n\nWeak collections also don't prevent GC of keys — different use case (private metadata).",
    "whyUse": "Cache without memory leaks. Native addon cleanup. Advanced library internals.",
    "whenToUse": "**Rarely** in app code — prefer explicit dispose. **WeakMap** for metadata on objects. **WeakRef** large object caches with fallbacks.",
    "steps": [
      {
        "title": "WeakRef deref",
        "body": "Strong ref — object alive."
      },
      {
        "title": "Clear strong ref",
        "body": "deref may become undefined."
      },
      {
        "title": "FinalizationRegistry register",
        "body": "Metadata on register."
      },
      {
        "title": "No timing guarantee",
        "body": "GC callback not deterministic."
      },
      {
        "title": "WeakMap contrast",
        "body": "Keys weakly held — not WeakRef pattern."
      }
    ],
    "example": "```javascript\nconst cache = new Map();\nfunction getCached(key, factory) {\n  if (cache.has(key)) return cache.get(key);\n  const value = factory();\n  cache.set(key, value);\n  return value;\n}\n// WeakRef alternative for large values — advanced\n```",
    "realWorld": "Browser extension internals. Game engine asset caches. Node native module bindings.",
    "commonMistakes": "1. **Relying on finalizer timing** — non-deterministic\n2. **WeakRef as primary cache without strong fallback**\n3. **Registering primitives** — must be object\n4. **Overusing in app when Map + delete suffices**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand WeakRef and FinalizationRegistry by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the WeakRef and FinalizationRegistry example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to WeakRef and FinalizationRegistry: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain WeakRef and FinalizationRegistry to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "WeakRef.deref() after GC may return…",
        "options": [
          "Always object",
          "undefined if collected",
          "CSS",
          "Promise"
        ],
        "answer": 1
      },
      {
        "question": "FinalizationRegistry callback runs…",
        "options": [
          "Synchronously on null",
          "After GC — timing not guaranteed",
          "Never",
          "On click"
        ],
        "answer": 1
      },
      {
        "question": "WeakRef prevents GC…",
        "options": [
          "Yes forever",
          "No — weak reference",
          "Only in CSS",
          "Only arrays"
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
      "html": "<p id='out'>Open DevTools Console (F12) to see output</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// WeakRef and FinalizationRegistry\nconsole.log(\"WeakRef and FinalizationRegistry — practice in DevTools Console (F12)\");\ndocument.getElementById('out').textContent = 'Check Console (F12)';"
    }
  },
  {
    "slug": "browser-environment",
    "title": "Browser Environment and Specs",
    "track": "javascript",
    "level": "intermediate",
    "order": 119,
    "estimatedMinutes": 30,
    "summary": "JavaScript in the browser is more than the language — you get window, document, timers, storage, and fetch. This lesson maps the browser APIs you will use every day.",
    "objectives": [
      "Name the three layers: JS language, DOM, Browser Object Model",
      "Use window as the global object in browsers",
      "Open DevTools and inspect document, location, navigator",
      "Explain why browser APIs are not in Node.js by default"
    ],
    "whatIs": "### Two worlds: language vs host\n\n**ECMAScript** = the JavaScript language (variables, functions, Promises).\n\n**Browser host** = extra objects the browser injects:\n\n| API | Purpose |\n|-----|---------|\n| window | Global object, tabs, dialogs |\n| document | DOM tree of the page |\n| location | Current URL, navigation |\n| navigator | Browser info, geolocation |\n| localStorage | Persist key-value data |\n| fetch | HTTP requests |\n\n```javascript\nconsole.log(typeof window);       // 'object' (browser)\nconsole.log(document.title);      // <title> text\nconsole.log(location.href);       // full URL\nconsole.log(navigator.language);  // e.g. 'en-US'\n```\n\n**Node.js** gives different globals: `process`, `fs`, no `document`. Same language, different host.",
    "whyUse": "You cannot build interactive pages without knowing what the browser provides beyond vanilla JS syntax.",
    "whenToUse": "**document** for DOM. **window** for viewport size and scroll. **localStorage** for client persistence. **fetch** for APIs.",
    "steps": [
      {
        "title": "Inspect globals",
        "body": "In console: `window`, `document`, `location` — explore properties."
      },
      {
        "title": "DOM vs BOM",
        "body": "document = page tree. location/history/screen = browser chrome around page."
      },
      {
        "title": "Specs",
        "body": "DOM → WHATWG. fetch → Fetch standard. Not all browsers ship features same day — check caniuse."
      },
      {
        "title": "Node contrast",
        "body": "Same `const`/`async` syntax; no `document` in Node unless you use jsdom."
      },
      {
        "title": "DevTools",
        "body": "Elements tab = live DOM. Console = run JS against current page."
      }
    ],
    "example": "```javascript\n// Page metadata\ndocument.title = 'DevLearn — Browser APIs';\n\n// Viewport\nconsole.log(window.innerWidth, window.innerHeight);\n\n// Navigate (usually avoid — prefer links or router)\n// location.href = '/learn/javascript';\n```",
    "realWorld": "Every frontend app runs inside this environment. React still renders to document. Next.js hydrates DOM on client.",
    "commonMistakes": "1. **Assuming Node globals in browser** — no require/fs in browser without bundler\n2. **Using window in SSR** — crashes on server; guard with typeof window !== 'undefined'\n3. **Treating all APIs as standard JS** — fetch/localStorage are host features",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for Browser Environment and Specs.\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "document represents…",
        "options": [
          "CSS file",
          "DOM tree of the page",
          "Git repo",
          "npm package"
        ],
        "answer": 1
      },
      {
        "question": "window in browser is…",
        "options": [
          "Only CSS",
          "Global object + browser APIs",
          "SQL database",
          "TypeScript compiler"
        ],
        "answer": 1
      },
      {
        "question": "fetch exists because…",
        "options": [
          "ECMAScript 1",
          "Browser host provides HTTP API",
          "HTML only",
          "CSS spec"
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
      "html": "<p id=\"out\">Browser Environment and Specs</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Browser Environment and Specs\nconsole.log(\"Browser Environment and Specs — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "dom-tree",
    "title": "DOM Tree",
    "track": "javascript",
    "level": "intermediate",
    "order": 120,
    "estimatedMinutes": 32,
    "summary": "The DOM is the browser's live tree of your HTML — JavaScript can read and change every node. This lesson teaches document, nodes, and traversal so interactive pages finally make sense.",
    "objectives": [
      "Explain DOM as a tree of nodes built from HTML",
      "Use document and document.body as entry points",
      "Distinguish element nodes from text nodes",
      "Traverse children with .children and parentElement"
    ],
    "whatIs": "When the browser loads HTML, it builds the **DOM** (Document Object Model) — a tree of **nodes** in memory.\n\n```html\n<div id=\"root\">\n  <p>Hello</p>\n</div>\n```\n\nTree:\n```\ndocument\n └── html\n      └── body\n           └── div#root\n                └── p\n                     └── \"Hello\" (text node)\n```\n\n```javascript\nconsole.log(document);           // entire document\nconsole.log(document.body);      // <body>\nconsole.log(document.getElementById('root'));\nconsole.log(document.body.children); // HTMLCollection of child elements\n```\n\n**document** is the root. **Elements** are tags. **Text nodes** hold text inside elements.",
    "whyUse": "Every button click, form update, and React render ultimately manipulates the DOM (React batches updates for you).",
    "whenToUse": "Vanilla JS widgets, browser extensions, understanding what frameworks abstract away.",
    "steps": [
      {
        "title": "Inspect Elements tab",
        "body": "F12 → Elements — live DOM tree. Edit HTML — page updates instantly."
      },
      {
        "title": "Log document.body.children",
        "body": "See HTMLCollection of top-level body children."
      },
      {
        "title": "parentElement chain",
        "body": "el.parentElement walks up the tree."
      },
      {
        "title": "childNodes vs children",
        "body": "children = elements only; childNodes includes text/comment nodes."
      },
      {
        "title": "Connect to React",
        "body": "React creates virtual tree, commits minimal real DOM changes."
      }
    ],
    "example": "```javascript\nconst root = document.getElementById('root');\nconsole.log(root.tagName);        // DIV\nconsole.log(root.children.length); // 1 (the p)\nconsole.log(root.firstElementChild.textContent); // Hello\n```",
    "realWorld": "Chrome DevTools Elements panel. WordPress themes. Every document.querySelector call starts from this tree.",
    "commonMistakes": "1. **Confusing DOM with HTML source** — DOM changes after JS runs\n2. **childNodes[0] when you want first element** — use firstElementChild\n3. **Assuming IDs exist** — always null-check",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for DOM Tree.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "DOM is…",
        "options": [
          "CSS file",
          "In-memory tree of page nodes",
          "SQL database",
          "Git repo"
        ],
        "answer": 1
      },
      {
        "question": "document.body is…",
        "options": [
          "The body element node",
          "A CSS class",
          "JSON",
          "npm package"
        ],
        "answer": 0
      },
      {
        "question": ".children returns…",
        "options": [
          "Only element child nodes",
          "Only text",
          "CSS rules",
          "Promises"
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
    "playground": "html",
    "starterCode": {
      "html": "<div id='root'><p>Hello</p></div>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(document.getElementById('root'));\nconsole.log(document.body.children);"
    }
  },
  {
    "slug": "walking-the-dom",
    "title": "Walking the DOM",
    "track": "javascript",
    "level": "intermediate",
    "order": 121,
    "estimatedMinutes": 34,
    "summary": "DOM traversal moves between nodes — children, parent, siblings — with treeWalker and recursive walks for scraping and UI automation.",
    "objectives": [
      "Navigate parentNode, children, nextElementSibling",
      "Distinguish childNodes vs children",
      "Use document.createTreeWalker for filtered walks",
      "Write recursive walk callback on element tree"
    ],
    "whatIs": "### Family links\n\n```javascript\nconst el = document.querySelector('.item');\n\nel.parentElement;\nel.children;           // HTMLCollection of element children\nel.childNodes;         // NodeList incl text nodes\nel.nextElementSibling;\nel.previousElementSibling;\nel.firstElementChild;\nel.lastElementChild;\n```\n\n### childNodes vs children\n\n```javascript\n<div>Hello <span>world</span></div>\n// childNodes: text, span, text...\n// children: span only\n```\n\n### TreeWalker\n\n```javascript\nconst walker = document.createTreeWalker(\n  document.body,\n  NodeFilter.SHOW_ELEMENT,\n  { acceptNode: node => node.matches('a') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }\n);\n\nlet node;\nwhile ((node = walker.nextNode())) {\n  console.log(node.href);\n}\n```\n\n### Recursive walk\n\n```javascript\nfunction walk(el, fn) {\n  fn(el);\n  for (const child of el.children) walk(child, fn);\n}\n```",
    "whyUse": "Scrape structured data. Accessibility tree tools. Bulk DOM updates without querySelectorAll('*').",
    "whenToUse": "**TreeWalker** filtered deep search. **children loop** simple recursion. **querySelector** when CSS selector enough.",
    "steps": [
      {
        "title": "parent and children",
        "body": "Log element family."
      },
      {
        "title": "childNodes text nodes",
        "body": "See whitespace text siblings."
      },
      {
        "title": "nextElementSibling",
        "body": "Skip text — element only."
      },
      {
        "title": "TreeWalker links",
        "body": "Collect all anchors."
      },
      {
        "title": "Recursive walk",
        "body": "Count elements depth-first."
      }
    ],
    "example": "```javascript\nfunction countTags(root, tag) {\n  let n = 0;\n  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);\n  while (walker.nextNode()) {\n    if (walker.currentNode.tagName === tag) n++;\n  }\n  return n;\n}\n```",
    "realWorld": "Testing library DOM queries. Browser extensions content scripts. Editor outline views.",
    "commonMistakes": "1. **childNodes when meaning elements** — use children\n2. **Live HTMLCollection mutation surprises**\n3. **Including script/style in walk** — filter\n4. **Infinite loop on broken parent links**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Walking the DOM.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "children vs childNodes — children has…",
        "options": [
          "Only element nodes",
          "All nodes incl text",
          "CSS only",
          "Attributes"
        ],
        "answer": 0
      },
      {
        "question": "nextElementSibling skips…",
        "options": [
          "Elements only path",
          "Text nodes between elements",
          "Nothing",
          "Parent"
        ],
        "answer": 1
      },
      {
        "question": "createTreeWalker useful for…",
        "options": [
          "Filtered DOM traversal",
          "CSS files",
          "JSON parse",
          "fetch only"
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
    "playground": "html",
    "starterCode": {
      "html": "<ul id='list'><li>A</li><li>B</li></ul>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const list = document.getElementById('list');\nfor (const child of list.children) console.log(child.textContent);"
    }
  },
  {
    "slug": "getelement-queryselector",
    "title": "getElement* and querySelector*",
    "track": "javascript",
    "level": "intermediate",
    "order": 122,
    "estimatedMinutes": 36,
    "summary": "querySelector and querySelectorAll are how JavaScript finds elements on the page using CSS selectors. This lesson makes selection second nature before events and fetch.",
    "objectives": [
      "Select first match with querySelector",
      "Select all matches with querySelectorAll",
      "Use getElementById when ID is known",
      "Scope queries with element.querySelector"
    ],
    "whatIs": "| Method | Returns | Selector |\n|--------|---------|----------|\n| querySelector('.btn') | First match or null | Any CSS selector |\n| querySelectorAll('.btn') | NodeList of all | Any CSS selector |\n| getElementById('id') | One element or null | ID only |\n\n```javascript\nconst first = document.querySelector('.item');\nconst all = document.querySelectorAll('.item');\nall.forEach(el => console.log(el.textContent));\n\n// Scoped — search inside container only\nconst nav = document.querySelector('nav');\nconst link = nav.querySelector('a.active');\n```\n\n**Prefer querySelector** — you already know CSS selectors from the CSS track.",
    "whyUse": "Target elements before changing text, styles, or attaching event listeners. Foundation of all interactive pages.",
    "whenToUse": "**querySelector** one element. **querySelectorAll** lists, tables, all buttons. **getElementById** when you have unique ID.",
    "steps": [
      {
        "title": "Select by class",
        "body": "document.querySelector('.item') — first match only."
      },
      {
        "title": "Select all",
        "body": "querySelectorAll — loop with for...of."
      },
      {
        "title": "Read textContent",
        "body": "Plain text inside element."
      },
      {
        "title": "Null check",
        "body": "if (!el) return; — selector typos return null."
      },
      {
        "title": "Complex selector",
        "body": "#nav .item.active — full CSS power."
      }
    ],
    "example": "```javascript\nconst items = document.querySelectorAll('.item');\nlet total = 0;\nfor (const el of items) {\n  total += Number(el.dataset.price || 0);\n}\nconsole.log('Total:', total);\n```",
    "realWorld": "Every click-to-update tutorial. React uses refs for similar targeting under the hood.",
    "commonMistakes": "1. **querySelector when you need all**\n2. **#class vs .class** — # is ID, . is class\n3. **No null check** — crashes on missing element\n4. **Stale NodeList** — usually live for querySelectorAll on static DOM",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for getElement* and querySelector*.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "querySelector no match returns…",
        "options": [
          "undefined",
          "null",
          "[]",
          "throws"
        ],
        "answer": 1
      },
      {
        "question": "Select ALL .card elements…",
        "options": [
          "querySelector",
          "querySelectorAll",
          "getElementById",
          "typeof"
        ],
        "answer": 1
      },
      {
        "question": "#header selects element with…",
        "options": [
          "class header",
          "id header",
          "tag header",
          "attribute only"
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
      "html": "<p class='item'>One</p><p class='item'>Two</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(document.querySelector('.item').textContent);\nconsole.log(document.querySelectorAll('.item').length);"
    }
  },
  {
    "slug": "node-properties",
    "title": "Node Properties: type, tag, contents",
    "track": "javascript",
    "level": "intermediate",
    "order": 123,
    "estimatedMinutes": 32,
    "summary": "DOM nodes expose nodeType, nodeName, tagName, and data properties — the type system for distinguishing elements, text, and documents.",
    "objectives": [
      "Identify nodeType constants ELEMENT_NODE TEXT_NODE",
      "Read tagName nodeName for elements",
      "Use nodeValue for text and comment nodes",
      "Check document documentElement and body"
    ],
    "whatIs": "### nodeType\n\n| Constant | Value | Meaning |\n|----------|-------|---------|\n| ELEMENT_NODE | 1 | Element |\n| TEXT_NODE | 3 | Text |\n| COMMENT_NODE | 8 | Comment |\n| DOCUMENT_NODE | 9 | Document |\n\n```javascript\ndocument.body.nodeType;  // 1\ndocument.nodeType;       // 9\n```\n\n### Names\n\n```javascript\nconst div = document.createElement('div');\ndiv.tagName;   // 'DIV' uppercase HTML\ndiv.nodeName;  // 'DIV'\n```\n\nXML/SVG may differ case.\n\n### Text node\n\n```javascript\nconst text = document.createTextNode('hi');\ntext.nodeValue; // 'hi'\ntext.data;      // same\n```\n\n### Document structure\n\n```javascript\ndocument.documentElement; // <html>\ndocument.head;\ndocument.body;\n```",
    "whyUse": "DOM debugging. Write parsers and sanitizers. Distinguish node kinds in walks.",
    "whenToUse": "**nodeType** generic walkers. **tagName** element switches. **textContent** usually easier than text nodes.",
    "steps": [
      {
        "title": "Log body nodeType",
        "body": "ELEMENT_NODE = 1."
      },
      {
        "title": "Create text node",
        "body": "nodeValue content."
      },
      {
        "title": "tagName uppercase",
        "body": "DIV for html elements."
      },
      {
        "title": "documentElement",
        "body": "html root element."
      },
      {
        "title": "Comment node",
        "body": "nodeType 8 walk skip."
      }
    ],
    "example": "```javascript\nfunction nodeLabel(node) {\n  if (node.nodeType === Node.ELEMENT_NODE) return '<' + node.tagName.toLowerCase() + '>';\n  if (node.nodeType === Node.TEXT_NODE) return '#text';\n  return String(node.nodeType);\n}\n```",
    "realWorld": "Sanitizer walking tree skipping non-elements. SSR hydration matching. Test utils node dumps.",
    "commonMistakes": "1. **tagName on text node** — undefined\n2. **Assuming lowercase tagName in HTML**\n3. **Ignoring whitespace text siblings**\n4. **Comparing nodeType without Node constants**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Node Properties: type, tag, contents.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "Element nodeType value is…",
        "options": [
          "3",
          "1",
          "9",
          "8"
        ],
        "answer": 1
      },
      {
        "question": "HTML element tagName is…",
        "options": [
          "lowercase div",
          "Uppercase DIV",
          "undefined",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "document.documentElement is…",
        "options": [
          "body",
          "html element",
          "head only",
          "text node"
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
      "html": "<div id='box'>Text <b>bold</b></div>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const el = document.getElementById('box');\nconsole.log(el.tagName, el.innerHTML, el.textContent);"
    }
  },
  {
    "slug": "attributes-and-properties",
    "title": "Attributes and Properties",
    "track": "javascript",
    "level": "intermediate",
    "order": 124,
    "estimatedMinutes": 36,
    "summary": "Attributes live in HTML markup; properties live on DOM objects — they often sync but differ for values, checked, and custom data-* attrs.",
    "objectives": [
      "Distinguish getAttribute vs obj.property",
      "Use dataset for data-* attributes",
      "Explain checked property vs attribute lag",
      "Set attributes with setAttribute and classList"
    ],
    "whatIs": "### Attribute vs property\n\n```javascript\n<input id=\"age\" value=\"25\" type=\"number\">\n\nconst input = document.querySelector('#age');\ninput.getAttribute('value'); // '25' — HTML attribute\ninput.value;                 // '25' — property (current)\ninput.value = '30';\ninput.getAttribute('value'); // still '25' until setAttribute!\n```\n\n### Boolean attributes\n\n```javascript\ncheckbox.checked = true;  // property drives UI\ncheckbox.getAttribute('checked'); // may be '' or null — inconsistent\n```\n\n### data-* and dataset\n\n```html\n<div data-user-id=\"42\" data-role=\"admin\"></div>\n```\n\n```javascript\ndiv.dataset.userId; // '42' camelCase\ndiv.dataset.role;   // 'admin'\n```\n\n### class vs className\n\n```javascript\nel.classList.add('active');\nel.className = 'btn primary';\n```\n\nPrefer **classList** for toggles.",
    "whyUse": "Correct form reading. Framework bindings (React controlled inputs). Custom data on elements.",
    "whenToUse": "**property** current state (value, checked). **getAttribute** initial HTML or SVG. **dataset** custom metadata.",
    "steps": [
      {
        "title": "value attr vs prop",
        "body": "Change property — attribute stale."
      },
      {
        "title": "checked checkbox",
        "body": "Property true, attribute may not reflect."
      },
      {
        "title": "dataset read",
        "body": "data-user-id → dataset.userId."
      },
      {
        "title": "setAttribute",
        "body": "Update id, aria-* attributes."
      },
      {
        "title": "classList toggle",
        "body": "el.classList.toggle('open')."
      }
    ],
    "example": "```javascript\nfunction readForm(input) {\n  return {\n    attr: input.getAttribute('value'),\n    prop: input.value,\n    checked: input.checked,\n  };\n}\n```",
    "realWorld": "React controlled inputs use value property. Analytics data-track attributes. ARIA attribute accessibility.",
    "commonMistakes": "1. **getAttribute('value') on live form** — wrong current value\n2. **Setting attribute for checked** — use property\n3. **dataset wrong casing** — data-userId invalid HTML\n4. **class vs className confusion**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Attributes and Properties by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Attributes and Properties example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Attributes and Properties: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Attributes and Properties to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Current input text reads from…",
        "options": [
          "value property",
          "CSS",
          "tagName",
          "nodeType"
        ],
        "answer": 0
      },
      {
        "question": "data-user-id maps to dataset…",
        "options": [
          "user-id string",
          "userId",
          "UserId",
          "dataUserId"
        ],
        "answer": 1
      },
      {
        "question": "checkbox state best read via…",
        "options": [
          "checked property",
          "href attribute",
          "innerHTML",
          "eval"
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
    "playground": "html",
    "starterCode": {
      "html": "<input id='inp' type='text' value='hello'>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const inp = document.getElementById('inp');\nconsole.log(inp.type, inp.value);\ninp.value = 'changed';"
    }
  },
  {
    "slug": "modifying-document",
    "title": "Modifying the Document",
    "track": "javascript",
    "level": "intermediate",
    "order": 125,
    "estimatedMinutes": 34,
    "summary": "createElement, append, remove, and textContent let you build and change pages dynamically. This lesson is how todo lists and feeds work before React.",
    "objectives": [
      "Create elements with createElement",
      "Append with append or appendChild",
      "Set textContent vs innerHTML safely",
      "Remove nodes from the tree"
    ],
    "whatIs": "```javascript\nconst container = document.getElementById('container');\n\nconst div = document.createElement('div');\ndiv.textContent = 'Created dynamically!';\ndiv.classList.add('card');\n\ncontainer.append(div); // modern — can append multiple\n\n// Remove\ndiv.remove();\n```\n\n| API | Purpose |\n|-----|---------|\n| createElement(tag) | New element node |\n| append / prepend | Add children |\n| remove() | Delete from tree |\n| textContent | Safe plain text |\n| innerHTML | Parse HTML string — XSS risk with user input |",
    "whyUse": "Dynamic lists, notifications, modals, infinite scroll placeholders — UI that changes without full page reload.",
    "whenToUse": "**textContent** for user text. **createElement** for structure. **innerHTML** only with trusted HTML.",
    "steps": [
      {
        "title": "Create and append",
        "body": "Empty container → add div with text."
      },
      {
        "title": "Build list",
        "body": "Loop array, create li, append to ul."
      },
      {
        "title": "clear container",
        "body": "container.textContent = '' removes all children."
      },
      {
        "title": "insertAdjacentHTML",
        "body": "Alternative for trusted HTML snippets."
      },
      {
        "title": "DocumentFragment",
        "body": "Batch many inserts — one reflow (performance)."
      }
    ],
    "example": "```javascript\nconst ul = document.createElement('ul');\n['HTML', 'CSS', 'JS'].forEach(skill => {\n  const li = document.createElement('li');\n  li.textContent = skill;\n  ul.append(li);\n});\ndocument.body.append(ul);\n```",
    "realWorld": "Chat message append. Notification toasts. Legacy jQuery .append(). React virtual DOM does this in batches.",
    "commonMistakes": "1. **innerHTML with user input** — XSS vulnerability\n2. **appendChild in loop without fragment** — slow reflows\n3. **Forgetting to attach to document** — created but invisible",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Modifying the Document by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Modifying the Document example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Modifying the Document: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Modifying the Document to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Safest way to set plain user text…",
        "options": [
          "innerHTML",
          "textContent",
          "eval",
          "document.write"
        ],
        "answer": 1
      },
      {
        "question": "createElement('div') returns…",
        "options": [
          "string",
          "new element node",
          "CSS rule",
          "Promise"
        ],
        "answer": 1
      },
      {
        "question": "element.remove()…",
        "options": [
          "Hides with CSS",
          "Removes from DOM tree",
          "Deletes JS variable only",
          "Reloads page"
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
      "html": "<div id='container'></div>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const div = document.createElement('div');\ndiv.textContent = 'Created!';\ndocument.getElementById('container').append(div);"
    }
  },
  {
    "slug": "styles-and-classes",
    "title": "Styles and Classes",
    "track": "javascript",
    "level": "intermediate",
    "order": 126,
    "estimatedMinutes": 32,
    "summary": "JavaScript can toggle CSS classes and inline styles to change appearance — the right way is usually classList, not fighting CSS with style strings.",
    "objectives": [
      "Use classList.add/remove/toggle/contains",
      "Prefer CSS classes over inline style for maintainability",
      "Read computed styles with getComputedStyle when needed",
      "Set CSS custom properties via style.setProperty"
    ],
    "whatIs": "### classList — the standard pattern\n\nHTML:\n```html\n<p id=\"msg\" class=\"text\">Hello</p>\n```\n\nCSS:\n```css\n.text { color: #333; }\n.highlight { background: #fef08a; font-weight: bold; }\n```\n\nJS:\n```javascript\nconst msg = document.querySelector('#msg');\n\nmsg.classList.add('highlight');     // add class\nmsg.classList.remove('highlight');    // remove\nmsg.classList.toggle('highlight');    // on/off\nmsg.classList.contains('highlight');  // true/false\n```\n\n### Inline styles — use sparingly\n\n```javascript\nmsg.style.color = 'red';\nmsg.style.setProperty('--theme', 'dark'); // CSS variables\n```\n\n**getComputedStyle(el)** — final resolved styles after CSS cascade.",
    "whyUse": "Dark mode toggles, error states, open/closed menus, animations triggered by JS.",
    "whenToUse": "**classList** for state (`.is-open`, `.error`). **style** for dynamic values (progress bar width %). **CSS files** hold actual rules.",
    "steps": [
      {
        "title": "toggle class",
        "body": "Button toggles highlight on paragraph."
      },
      {
        "title": "Multiple classes",
        "body": "add/remove without wiping others — unlike className ="
      },
      {
        "title": "data attribute",
        "body": "el.dataset.state = 'open' for CSS [data-state=open] selectors."
      },
      {
        "title": "getComputedStyle",
        "body": "Read actual color after CSS applied."
      },
      {
        "title": "Avoid",
        "body": "el.style = '...' wipes all inline styles."
      }
    ],
    "example": "```javascript\nbtn.addEventListener('click', () => {\n  document.body.classList.toggle('dark-theme');\n  localStorage.setItem('theme',\n    document.body.classList.contains('dark-theme') ? 'dark' : 'light'\n  );\n});\n```",
    "realWorld": "Theme switchers. Toast notifications. Accordion open state. React className={isOpen ? 'open' : ''} same idea.",
    "commonMistakes": "1. **className += ' foo'** — duplicates classes, hard to remove\n2. **Inline everything** — unmaintainable vs CSS file\n3. **Toggling display in JS** — prefer class .hidden { display: none }",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Styles and Classes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Styles and Classes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Styles and Classes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Styles and Classes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "classList.toggle does…",
        "options": [
          "Deletes element",
          "Adds or removes class",
          "Loads CSS file",
          "Runs fetch"
        ],
        "answer": 1
      },
      {
        "question": "Best practice for error state styling…",
        "options": [
          "100 inline styles",
          "CSS class .error + classList.add",
          "alert()",
          "innerHTML style tag each time"
        ],
        "answer": 1
      },
      {
        "question": "getComputedStyle returns…",
        "options": [
          "HTML source",
          "Final styles after CSS cascade",
          "JavaScript functions",
          "npm version"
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
      "html": "<p id='p'>Styled text</p>",
      "css": ".highlight { color: red; font-weight: bold; }",
      "js": "const p = document.getElementById('p');\np.classList.add('highlight');"
    }
  },
  {
    "slug": "element-size-scrolling",
    "title": "Element Size and Scrolling",
    "track": "javascript",
    "level": "intermediate",
    "order": 127,
    "estimatedMinutes": 36,
    "summary": "Element geometry — offsetWidth, clientHeight, getBoundingClientRect, scrollTop — drives layouts, infinite scroll, and sticky UI.",
    "objectives": [
      "Distinguish offset client scroll dimension families",
      "Use getBoundingClientRect for viewport position",
      "Read and set scrollTop scrollLeft",
      "Handle window scroll vs element scroll"
    ],
    "whatIs": "### Three families\n\n| Family | Includes | Excludes |\n|--------|----------|----------|\n| **offset** | border + padding + content | margin |\n| **client** | padding + content | border, scrollbar |\n| **scroll** | full scrollable content size | visible viewport only |\n\n```javascript\nconst el = document.querySelector('.box');\nel.offsetWidth;\nel.clientHeight;\nel.scrollHeight;\n```\n\n### getBoundingClientRect\n\n```javascript\nconst rect = el.getBoundingClientRect();\n// top, left, right, bottom relative to viewport\n```\n\n### Scrolling\n\n```javascript\nel.scrollTop = 100;\nel.scrollBy({ top: 50, behavior: 'smooth' });\nwindow.scrollY; // page scroll\n```\n\n### Infinite scroll pattern\n\n```javascript\nwindow.addEventListener('scroll', () => {\n  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {\n    loadMore();\n  }\n});\n```",
    "whyUse": "Sticky headers. Lazy load images. Tooltips positioned to viewport. Virtual lists.",
    "whenToUse": "**getBoundingClientRect** position to viewport. **scrollHeight** overflow detection. **IntersectionObserver** often better than scroll listeners.",
    "steps": [
      {
        "title": "Log offset client scroll",
        "body": "Same box three numbers."
      },
      {
        "title": "getBoundingClientRect",
        "body": "top/left on scroll change."
      },
      {
        "title": "scrollTop set",
        "body": "Scroll inner div content."
      },
      {
        "title": "window.scrollY",
        "body": "Page vs element scroll."
      },
      {
        "title": "IntersectionObserver note",
        "body": "Modern alternative for visibility."
      }
    ],
    "example": "```javascript\nfunction isNearBottom(threshold = 200) {\n  return window.innerHeight + window.scrollY\n    >= document.documentElement.scrollHeight - threshold;\n}\n```",
    "realWorld": "Infinite feeds Twitter/Reddit. Chat scroll-to-bottom. Canvas games viewport culling.",
    "commonMistakes": "1. **offset vs client vs scroll confusion**\n2. **getBoundingClientRect without scroll account** — viewport-relative\n3. **Scroll listener performance** — throttle or IntersectionObserver\n4. **Mixing window and element scroll**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Element Size and Scrolling.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "getBoundingClientRect returns position relative to…",
        "options": [
          "Document origin only",
          "Viewport",
          "CSS file",
          "Parent always"
        ],
        "answer": 1
      },
      {
        "question": "scrollHeight is…",
        "options": [
          "Visible height only",
          "Full scrollable content height",
          "Border width",
          "Margin"
        ],
        "answer": 1
      },
      {
        "question": "scrollTop on element sets…",
        "options": [
          "CSS color",
          "Vertical scroll offset",
          "font-size",
          "href"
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
      "html": "<p id=\"out\">Element Size and Scrolling</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Element Size and Scrolling\nconsole.log(\"Element Size and Scrolling — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "window-size-scrolling",
    "title": "Window Sizes and Scrolling",
    "track": "javascript",
    "level": "intermediate",
    "order": 128,
    "estimatedMinutes": 32,
    "summary": "The window object exposes viewport dimensions and scroll position — essential for responsive layouts, sticky headers, and scroll-to-top buttons.",
    "objectives": [
      "Read viewport size with innerWidth and innerHeight",
      "Get scroll position with scrollY and scrollX",
      "Scroll programmatically with scrollTo and scrollBy",
      "Distinguish window scroll from element scroll"
    ],
    "whatIs": "### Window dimensions\n\n| Property | Meaning |\n|----------|---------|\n| window.innerWidth / innerHeight | Viewport size (visible area, includes scrollbar) |\n| window.outerWidth / outerHeight | Whole browser window including toolbars |\n| document.documentElement.clientWidth | Viewport without scrollbar (sometimes) |\n\n```javascript\nconsole.log(window.innerWidth, window.innerHeight);\nconsole.log('Scrolled:', window.scrollY); // pixels from top (alias: pageYOffset)\n```\n\n### Scrolling the page\n\n```javascript\nwindow.scrollTo(0, 0);           // jump to top\nwindow.scrollBy(0, 200);         // scroll down 200px\nwindow.scrollTo({\n  top: 500,\n  behavior: 'smooth'            // animated scroll\n});\n```\n\n**window** scrolls the document. **element.scrollTop** scrolls inside a div (see element-size-scrolling lesson).",
    "whyUse": "Responsive breakpoints in JS, infinite scroll triggers, parallax, scroll-spy nav, back-to-top buttons.",
    "whenToUse": "**innerWidth** for layout decisions. **scrollY** for scroll progress. **scrollTo** for anchor navigation and UX polish.",
    "steps": [
      {
        "title": "Log viewport",
        "body": "Resize browser — watch innerWidth change in console."
      },
      {
        "title": "Log scrollY",
        "body": "Scroll page, log window.scrollY after each scroll."
      },
      {
        "title": "scrollTo top",
        "body": "Button calls window.scrollTo(0, 0)."
      },
      {
        "title": "Smooth scroll",
        "body": "scrollTo({ top: 1000, behavior: 'smooth' })."
      },
      {
        "title": "Resize listener",
        "body": "window.addEventListener('resize', ...) — debounce in production."
      }
    ],
    "example": "```javascript\nconst btn = document.querySelector('#top');\nbtn.addEventListener('click', () => {\n  window.scrollTo({ top: 0, behavior: 'smooth' });\n});\n\nwindow.addEventListener('scroll', () => {\n  btn.hidden = window.scrollY < 300;\n});\n```",
    "realWorld": "Sticky headers that shrink on scroll. Analytics scroll depth. Mobile 100vh fixes using innerHeight.",
    "commonMistakes": "1. **Using outerWidth for layout** — toolbars skew it; use innerWidth\n2. **Forgetting scroll is async with smooth** — can't read final position immediately\n3. **Mixing window scroll with element scroll** — overflow:auto div has its own scrollTop\n4. **No resize debounce** — layout thrashing on every pixel",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Window Sizes and Scrolling by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Window Sizes and Scrolling example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Window Sizes and Scrolling: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Window Sizes and Scrolling to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "window.innerWidth measures…",
        "options": [
          "Whole monitor",
          "Visible viewport width",
          "Document total width always",
          "CSS file size"
        ],
        "answer": 1
      },
      {
        "question": "window.scrollY is…",
        "options": [
          "CSS color",
          "Pixels scrolled from top",
          "Number of scripts",
          "Tab count"
        ],
        "answer": 1
      },
      {
        "question": "scrollTo({ behavior: 'smooth' })…",
        "options": [
          "Deletes DOM",
          "Animates scroll",
          "Loads new page",
          "Stops events"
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
      "html": "<p id=\"out\">Window Sizes and Scrolling</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(window.innerWidth, window.innerHeight);\nwindow.scrollTo(0, 0);"
    }
  },
  {
    "slug": "coordinates",
    "title": "Coordinates",
    "track": "javascript",
    "level": "advanced",
    "order": 129,
    "estimatedMinutes": 34,
    "summary": "Mouse events and element positioning use multiple coordinate systems — client, page, and screen. getBoundingClientRect() is how you measure elements on screen.",
    "objectives": [
      "Read clientX/clientY relative to viewport",
      "Convert to document coordinates with scroll offset",
      "Use getBoundingClientRect() for element position and size",
      "Place tooltips and popovers using rect values"
    ],
    "whatIs": "### Mouse event coordinates\n\n| Property | Relative to |\n|----------|-------------|\n| event.clientX, clientY | Viewport (window) top-left |\n| event.pageX, pageY | Whole document (includes scroll) |\n| event.screenX, screenY | User's physical screen |\n\n```javascript\ndocument.addEventListener('click', (e) => {\n  console.log('Viewport:', e.clientX, e.clientY);\n  console.log('Document:', e.pageX, e.pageY);\n  // pageY ≈ clientY + window.scrollY\n});\n```\n\n### Element position\n\n```javascript\nconst rect = element.getBoundingClientRect();\n// rect.left, rect.top — viewport coords of top-left corner\n// rect.width, rect.height — size including padding + border\n// rect.right, rect.bottom — computed edges\n\nconst docTop = rect.top + window.scrollY;\nconst docLeft = rect.left + window.scrollX;\n```\n\n**getBoundingClientRect()** updates when you scroll — always fresh per call.",
    "whyUse": "Drag-and-drop positioning, tooltips near cursor, drawing on canvas, collision detection in games.",
    "whenToUse": "**clientX/Y** for UI fixed to viewport. **getBoundingClientRect** for aligning overlays to elements. **pageX/Y** when layout depends on document scroll.",
    "steps": [
      {
        "title": "Click log coords",
        "body": "Log clientX/Y and pageX/Y — scroll and compare."
      },
      {
        "title": "getBoundingClientRect",
        "body": "Log rect of a box — resize window, call again."
      },
      {
        "title": "Tooltip position",
        "body": "Place div at clientX + 10, clientY + 10 on mousemove."
      },
      {
        "title": "Document coords",
        "body": "rect.top + scrollY for absolute page position."
      },
      {
        "title": "elementFromPoint",
        "body": "document.elementFromPoint(clientX, clientY) — hit testing."
      }
    ],
    "example": "```javascript\nconst box = document.querySelector('#box');\nconst tip = document.querySelector('#tooltip');\n\nbox.addEventListener('mousemove', (e) => {\n  const rect = box.getBoundingClientRect();\n  const inside = e.clientX >= rect.left && e.clientX <= rect.right\n    && e.clientY >= rect.top && e.clientY <= rect.bottom;\n  tip.hidden = !inside;\n  tip.style.left = e.clientX + 12 + 'px';\n  tip.style.top = e.clientY + 12 + 'px';\n});\n```",
    "realWorld": "Figma-style selection boxes. Google Maps drag. Chart.js hover tooltips. Context menu placement.",
    "commonMistakes": "1. **Using offsetLeft for viewport position** — ignores scroll and offset parents\n2. **Caching rect too long** — stale after scroll/resize\n3. **Confusing client vs page** — tooltip jumps when scrolled\n4. **Ignoring CSS transforms** — getBoundingClientRect includes transforms (usually what you want)",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Coordinates by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Coordinates example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Coordinates: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Coordinates to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "clientX is relative to…",
        "options": [
          "Document origin",
          "Viewport",
          "Parent element only",
          "Screen corner always"
        ],
        "answer": 1
      },
      {
        "question": "getBoundingClientRect().top is…",
        "options": [
          "Distance from viewport top",
          "CSS class name",
          "Scroll speed",
          "Font size"
        ],
        "answer": 0
      },
      {
        "question": "pageY equals roughly…",
        "options": [
          "clientY + scrollY",
          "clientY - scrollY",
          "screenY only",
          "innerWidth"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Coordinates</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Coordinates\nconsole.log(\"Coordinates — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "introduction-browser-events",
    "title": "Introduction to Browser Events",
    "track": "javascript",
    "level": "intermediate",
    "order": 130,
    "estimatedMinutes": 38,
    "summary": "Events are how the browser tells JavaScript that something happened — clicks, keys, form submit. This lesson teaches addEventListener, the event object, and the handler pattern.",
    "objectives": [
      "Attach handlers with addEventListener",
      "Access event.target and event.type",
      "Explain why addEventListener beats onclick property",
      "Remove listeners when no longer needed"
    ],
    "whatIs": "### User action → event → handler\n\n```javascript\nconst btn = document.querySelector('#btn');\nconst out = document.querySelector('#out');\n\nbtn.addEventListener('click', (event) => {\n  out.textContent = 'Clicked!';\n  console.log(event.type, event.target);\n});\n```\n\n**event object** carries context:\n- event.type — 'click', 'keydown', etc.\n- event.target — element that triggered event\n- event.preventDefault() — stop default browser action\n- event.stopPropagation() — stop bubbling (next lesson)\n\n### addEventListener vs onclick\n\n```javascript\nbtn.onclick = () => {}; // one handler only, overwrites\nbtn.addEventListener('click', fn); // multiple listeners OK\n```",
    "whyUse": "Buttons, forms, keyboard shortcuts, drag-drop — all events. React onClick wraps this pattern.",
    "whenToUse": "**addEventListener** always in vanilla JS. **passive: true** for scroll performance. **once: true** for one-shot handlers.",
    "steps": [
      {
        "title": "Click handler",
        "body": "Button updates paragraph text."
      },
      {
        "title": "event.target",
        "body": "Log which element was clicked."
      },
      {
        "title": "Multiple listeners",
        "body": "Two addEventListener on same button — both run."
      },
      {
        "title": "keydown on input",
        "body": "Log event.key on each key press."
      },
      {
        "title": "removeEventListener",
        "body": "Must pass same function reference to remove."
      }
    ],
    "example": "```javascript\nfunction handleClick(e) {\n  console.log('Clicked', e.currentTarget.id);\n}\ndocument.querySelector('#btn').addEventListener('click', handleClick);\n```\n\n**currentTarget** — element listener is attached to. **target** — deepest clicked element.",
    "realWorld": "Every interactive site. Analytics click tracking. React synthetic events normalize cross-browser behavior.",
    "commonMistakes": "1. **Anonymous function in removeEventListener** — won't remove\n2. **Forgetting preventDefault on forms** — full page reload\n3. **Attaching before DOM ready** — element null",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Introduction to Browser Events.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "addEventListener advantage over onclick…",
        "options": [
          "Faster CSS",
          "Multiple handlers per event",
          "No JS needed",
          "Replaces HTML"
        ],
        "answer": 1
      },
      {
        "question": "event.target is…",
        "options": [
          "CSS file",
          "Element that triggered event",
          "Always document",
          "JSON"
        ],
        "answer": 1
      },
      {
        "question": "preventDefault stops…",
        "options": [
          "All JavaScript",
          "Browser default action",
          "CSS loading",
          "Git push"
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
      "html": "<button id='btn'>Click</button><p id='out'></p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('btn').onclick = () => {\n  document.getElementById('out').textContent = 'Clicked!';\n};"
    }
  },
  {
    "slug": "bubbling-and-capturing",
    "title": "Bubbling and Capturing",
    "track": "javascript",
    "level": "intermediate",
    "order": 131,
    "estimatedMinutes": 34,
    "summary": "Events travel through the DOM in two phases — capturing down and bubbling up. Understanding this unlocks delegation, nested menus, and stopping unwanted handlers.",
    "objectives": [
      "Describe bubbling: inner element → ancestors → document",
      "Use stopPropagation to limit event travel",
      "Attach listener in capture phase with third argument true",
      "Predict order when parent and child both listen"
    ],
    "whatIs": "Click on inner div inside outer div:\n\n```\nCAPTURE (rare): document → … → outer → inner\nTARGET: inner\nBUBBLE (default): inner → outer → … → document\n```\n\n```javascript\nconst outer = document.querySelector('#outer');\nconst inner = document.querySelector('#inner');\n\nouter.addEventListener('click', () => console.log('outer bubble'));\ninner.addEventListener('click', () => console.log('inner bubble'));\n// Click inner → logs: inner bubble, then outer bubble\n\ninner.addEventListener('click', (e) => {\n  e.stopPropagation(); // outer never hears it\n});\n```\n\n**Capture phase** — third param `true`:\n\n```javascript\nouter.addEventListener('click', () => console.log('outer capture'), true);\n// Runs before inner bubble handler\n```",
    "whyUse": "Event delegation relies on bubbling. Modals and dropdowns need stopPropagation. Debugging 'why did parent fire?' requires this model.",
    "whenToUse": "**Bubble (default)** for delegation on parent. **stopPropagation** when inner click should not close outer menu. **Capture** for intercepting early (rare).",
    "steps": [
      {
        "title": "Nested click",
        "body": "Log order: inner then outer on click."
      },
      {
        "title": "stopPropagation",
        "body": "Inner stops — outer silent."
      },
      {
        "title": "stopImmediatePropagation",
        "body": "Blocks other listeners on same element too."
      },
      {
        "title": "Capture listener",
        "body": "outer with true — fires before inner."
      },
      {
        "title": "Delegation link",
        "body": "Parent receives bubbled clicks from any child li."
      }
    ],
    "example": "```javascript\ndocument.querySelector('#menu').addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn) return;\n  console.log('Menu action:', btn.dataset.action);\n});\n```\n\nClicks bubble from button up to #menu — one listener handles all buttons.",
    "realWorld": "React event system historically pooled and delegated to document. Analytics tracks bubbled clicks. Nested accordions stop propagation.",
    "commonMistakes": "1. **stopPropagation everywhere** — breaks delegation unintentionally\n2. **Forgetting capture exists** — confused when handler order seems wrong\n3. **Assuming only one phase** — both exist; bubble is default",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Bubbling and Capturing by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Bubbling and Capturing example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Bubbling and Capturing: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Bubbling and Capturing to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Default addEventListener phase is…",
        "options": [
          "Capture only",
          "Bubble",
          "No travel",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "stopPropagation prevents…",
        "options": [
          "CSS load",
          "Event reaching parent listeners",
          "JSON parse",
          "All JS on page"
        ],
        "answer": 1
      },
      {
        "question": "Event delegation uses…",
        "options": [
          "Bubbling to parent",
          "No events",
          "Only capture",
          "innerHTML only"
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
    "playground": "html",
    "starterCode": {
      "html": "<div id='outer' style='padding:20px;background:#eee'><div id='inner' style='padding:20px;background:#ccc'>Click me</div></div>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('outer').addEventListener('click', () => console.log('outer'));\ndocument.getElementById('inner').addEventListener('click', (e) => { e.stopPropagation(); console.log('inner'); });"
    }
  },
  {
    "slug": "event-delegation",
    "title": "Event Delegation",
    "track": "javascript",
    "level": "intermediate",
    "order": 132,
    "estimatedMinutes": 36,
    "summary": "Event delegation attaches one listener on a parent to handle events on many children — essential for dynamic lists and performance.",
    "objectives": [
      "Attach single listener on parent container",
      "Use event.target to identify clicked child",
      "Explain why delegation works with bubbling",
      "Handle dynamically added list items without new listeners"
    ],
    "whatIs": "Instead of 100 buttons = 100 listeners:\n\n```javascript\nconst menu = document.querySelector('#menu');\n\nmenu.addEventListener('click', (e) => {\n  const li = e.target.closest('li');\n  if (!li || !menu.contains(li)) return;\n  console.log('Clicked:', li.textContent);\n});\n```\n\n**Flow:**\n1. User clicks li\n2. Event bubbles up to menu\n3. One handler checks event.target\n4. Works for li elements added **later** — no re-bind\n\n**closest(selector)** — finds nearest ancestor (or self) matching selector.",
    "whyUse": "Performance (fewer listeners). Dynamic lists (todos, tables). React event delegation at root similar idea.",
    "whenToUse": "**Lists** with many items. **Tables** row clicks. **Dynamic** content from API.",
    "steps": [
      {
        "title": "Menu click demo",
        "body": "One listener on ul, log which li clicked."
      },
      {
        "title": "Add li dynamically",
        "body": "New items work without new listeners."
      },
      {
        "title": "Filter with closest",
        "body": "Ignore clicks on padding outside li."
      },
      {
        "title": "Button in row",
        "body": "Check e.target.matches('button.delete')"
      },
      {
        "title": "Compare 100 listeners",
        "body": "Understand memory and setup cost."
      }
    ],
    "example": "```javascript\ndocument.querySelector('#todo-list').addEventListener('click', (e) => {\n  if (e.target.matches('button.complete')) {\n    e.target.closest('li').classList.toggle('done');\n  }\n});\n```",
    "realWorld": "Todo apps, data tables, nested menus, infinite scroll lists.",
    "commonMistakes": "1. **Not checking target** — handler runs for wrong clicks\n2. **Forgetting closest** — clicks on child span miss li handler\n3. **stopPropagation too early** — breaks delegation",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Event Delegation.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "Delegation attaches listener to…",
        "options": [
          "Every child",
          "Parent container",
          "CSS file",
          "window only"
        ],
        "answer": 1
      },
      {
        "question": "Works for dynamically added children because…",
        "options": [
          "Events bubble to parent",
          "CSS animates",
          "Git",
          "SQL"
        ],
        "answer": 0
      },
      {
        "question": "closest('li') finds…",
        "options": [
          "Nearest li ancestor or self",
          "All li on page",
          "CSS only",
          "First script tag"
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
    "playground": "html",
    "starterCode": {
      "html": "<ul id='menu'><li>Home</li><li>About</li><li>Contact</li></ul>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('menu').addEventListener('click', (e) => {\n  if (e.target.tagName === 'LI') console.log('Clicked:', e.target.textContent);\n});"
    }
  },
  {
    "slug": "browser-default-actions",
    "title": "Browser Default Actions",
    "track": "javascript",
    "level": "intermediate",
    "order": 133,
    "estimatedMinutes": 28,
    "summary": "Browsers do things automatically — follow links, submit forms, open context menus. preventDefault lets your JavaScript take control while keeping accessible HTML.",
    "objectives": [
      "List common default actions: link navigation, form submit, right-click menu",
      "Call event.preventDefault() in handler",
      "Know when NOT to prevent (accessibility, middle-click)",
      "Combine preventDefault with your own UI update"
    ],
    "whatIs": "### Browser acts unless you stop it\n\n| Element / event | Default action |\n|-----------------|----------------|\n| <a href> click | Navigate to URL |\n| <form> submit | Send data + reload/navigate |\n| Checkbox click | Toggle checked |\n| Right-click | Context menu |\n\n```javascript\ndocument.querySelector('#link').addEventListener('click', (e) => {\n  e.preventDefault();\n  console.log('SPA route instead of full navigation');\n});\n\ndocument.querySelector('form').addEventListener('submit', (e) => {\n  e.preventDefault();\n  const data = new FormData(e.target);\n  console.log(Object.fromEntries(data));\n});\n```\n\n**preventDefault** does not stop propagation — parent listeners still run unless you stopPropagation too.",
    "whyUse": "SPAs handle routing without reload. AJAX forms. Custom file upload UI. Validate before submit.",
    "whenToUse": "**Forms** — almost always preventDefault + fetch. **Links** — prevent when using client router. **Don't prevent** middle-click or Ctrl+click if you want new tab.",
    "steps": [
      {
        "title": "Link prevent",
        "body": "Click link — page stays, log message."
      },
      {
        "title": "Form prevent",
        "body": "Submit — no reload, read input values."
      },
      {
        "title": "return false",
        "body": "Old onclick return false — avoid; use preventDefault explicitly."
      },
      {
        "title": "Checkbox",
        "body": "Usually let default run; prevent only for custom toggle UI."
      },
      {
        "title": "Keyboard",
        "body": "preventDefault on Space in custom button role."
      }
    ],
    "example": "```javascript\nform.addEventListener('submit', async (e) => {\n  e.preventDefault();\n  const email = e.target.email.value;\n  if (!email.includes('@')) {\n    showError('Invalid email');\n    return;\n  }\n  await saveEmail(email);\n});\n```",
    "realWorld": "Gmail send without reload. GitHub PR comment submit. DevLearn lesson progress saved without navigation.",
    "commonMistakes": "1. **No preventDefault on submit** — full page refresh loses SPA state\n2. **Blocking all link clicks** — breaks open-in-new-tab\n3. **preventDefault without alternative** — user clicks nothing happens",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Browser Default Actions by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Browser Default Actions example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Browser Default Actions: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Browser Default Actions to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "preventDefault on form submit stops…",
        "options": [
          "JavaScript execution",
          "Browser navigation/reload",
          "CSS",
          "localStorage"
        ],
        "answer": 1
      },
      {
        "question": "Default action of <a href> click is…",
        "options": [
          "Delete DOM",
          "Navigate to href",
          "Open DevTools",
          "Run npm"
        ],
        "answer": 1
      },
      {
        "question": "preventDefault vs stopPropagation…",
        "options": [
          "Same thing",
          "Default action vs event bubbling",
          "Both stop CSS",
          "Neither exists"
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
      "html": "<a id='link' href='https://example.com'>Link</a>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('link').addEventListener('click', (e) => {\n  e.preventDefault();\n  console.log('Default prevented');\n});"
    }
  },
  {
    "slug": "custom-events",
    "title": "Dispatching Custom Events",
    "track": "javascript",
    "level": "advanced",
    "order": 134,
    "estimatedMinutes": 30,
    "summary": "CustomEvent lets components communicate through the DOM event system — dispatch named events with a detail payload, same bubbling and capture rules as clicks.",
    "objectives": [
      "Create events with new CustomEvent(name, options)",
      "Pass data via the detail property",
      "Listen with addEventListener on any target",
      "Dispatch with element.dispatchEvent(event)"
    ],
    "whatIs": "Native events: `click`, `submit`. **Custom events** are names you define:\n\n```javascript\n// Component A — dispatches\nconst event = new CustomEvent('cart-updated', {\n  bubbles: true,       // travels up DOM (default false for CustomEvent!)\n  detail: { count: 3, total: 29.99 }\n});\ndocument.dispatchEvent(event);\n\n// Component B — listens\ndocument.addEventListener('cart-updated', (e) => {\n  console.log('Cart:', e.detail.count, e.detail.total);\n});\n```\n\n**Event** is the base class. **CustomEvent** adds `detail`. Names are case-sensitive strings — convention: `kebab-case`.\n\n```javascript\n// On a specific element\nconst widget = document.querySelector('#widget');\nwidget.addEventListener('slide-change', (e) => {\n  updateDots(e.detail.index);\n});\nwidget.dispatchEvent(new CustomEvent('slide-change', { detail: { index: 2 } }));\n```",
    "whyUse": "Decouple widgets without global state. Web Components use custom events as public API. Legacy jQuery .trigger() pattern modernized.",
    "whenToUse": "**Cross-component** signals (cart updated, theme changed). **Web Components** notifying parent. **Not** for every internal function call — don't overuse.",
    "steps": [
      {
        "title": "Basic dispatch",
        "body": "CustomEvent on document, log detail in listener."
      },
      {
        "title": "bubbles: true",
        "body": "Dispatch on child — parent hears it when bubbling enabled."
      },
      {
        "title": "cancelable",
        "body": "e.preventDefault() if cancelable: true — rare for custom."
      },
      {
        "title": "Element target",
        "body": "Listen on specific widget, not always document."
      },
      {
        "title": "TypeScript",
        "body": "Extend Event interface for detail typing in TS projects."
      }
    ],
    "example": "```javascript\nclass CartBadge extends HTMLElement {\n  connectedCallback() {\n    document.addEventListener('cart-updated', (e) => {\n      this.textContent = String(e.detail.count);\n    });\n  }\n}\ncustomElements.define('cart-badge', CartBadge);\n\nfunction addToCart(item) {\n  // ... update cart state\n  document.dispatchEvent(new CustomEvent('cart-updated', {\n    bubbles: true,\n    detail: { count: cart.length }\n  }));\n}\n```",
    "realWorld": "Web Components (Lit, Shoelace). Micro-frontends signaling shell app. Native dialog events pattern.",
    "commonMistakes": "1. **Forgetting bubbles: true** — parent never hears event\n2. **Putting data on event itself** — use detail, not e.foo = bar\n3. **Typos in event name** — silent failure, no listener fires\n4. **Replacing all function calls** — over-engineering internal modules",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Dispatching Custom Events.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "Custom event payload goes in…",
        "options": [
          "detail",
          "target",
          "bubbles only",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "dispatchEvent is called on…",
        "options": [
          "Event object",
          "Event target element/document",
          "CSS file",
          "fetch Response"
        ],
        "answer": 1
      },
      {
        "question": "CustomEvent bubbles by default…",
        "options": [
          "true always",
          "false — set bubbles: true",
          "only on window",
          "never configurable"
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
      "html": "<p id=\"out\">Dispatching Custom Events</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const event = new CustomEvent('my-event', { detail: { msg: 'hello' } });\ndocument.addEventListener('my-event', (e) => console.log(e.detail));\ndocument.dispatchEvent(event);"
    }
  },
  {
    "slug": "mouse-events",
    "title": "Mouse Events",
    "track": "javascript",
    "level": "intermediate",
    "order": 135,
    "estimatedMinutes": 32,
    "summary": "Mouse events cover clicks, movement, and buttons — mousedown/mouseup/click, modifiers, and which button was pressed.",
    "objectives": [
      "Handle click, dblclick, and contextmenu",
      "Use mousedown and mouseup for drag starts",
      "Read event.button and modifier keys (shiftKey, ctrlKey)",
      "Understand click = mousedown + mouseup on same element"
    ],
    "whatIs": "### Common mouse events\n\n| Event | When |\n|-------|------|\n| mousedown | Button pressed |\n| mouseup | Button released |\n| click | mousedown + mouseup on same element (left button) |\n| dblclick | Two quick clicks |\n| contextmenu | Right-click (or long-press) |\n| mousemove | Cursor moves (fires often — throttle in production) |\n\n```javascript\nconst box = document.querySelector('#box');\n\nbox.addEventListener('click', (e) => {\n  console.log('Click at', e.clientX, e.clientY);\n  console.log('Shift held?', e.shiftKey);\n});\n\nbox.addEventListener('mousedown', (e) => {\n  console.log('Button:', e.button); // 0=left, 1=middle, 2=right\n});\n\nbox.addEventListener('contextmenu', (e) => {\n  e.preventDefault(); // block default browser menu\n  showCustomMenu(e.clientX, e.clientY);\n});\n```\n\n**buttons** (plural) — bitmask of which buttons are down during mousemove.",
    "whyUse": "Every interactive UI — buttons, drawing apps, custom context menus, resize handles.",
    "whenToUse": "**click** for actions. **mousedown/mouseup** for drag. **contextmenu** for right-click menus. **mousemove** for hover tracking (careful: performance).",
    "steps": [
      {
        "title": "click coords",
        "body": "Log clientX/Y on box click."
      },
      {
        "title": "Modifiers",
        "body": "Shift+click vs normal click — check shiftKey."
      },
      {
        "title": "contextmenu",
        "body": "preventDefault, show custom menu div."
      },
      {
        "title": "mousedown vs click",
        "body": "mousedown fires before click — order matters for drag."
      },
      {
        "title": "dblclick",
        "body": "Edit-in-place on double-click text."
      }
    ],
    "example": "```javascript\nlet isDrawing = false;\n\ncanvas.addEventListener('mousedown', () => { isDrawing = true; });\ncanvas.addEventListener('mouseup', () => { isDrawing = false; });\ncanvas.addEventListener('mousemove', (e) => {\n  if (!isDrawing) return;\n  drawDot(e.offsetX, e.offsetY);\n});\n```",
    "realWorld": "Figma canvas. Google Docs text selection. Image crop handles. Game click-to-move.",
    "commonMistakes": "1. **mousemove without throttle** — freezes page\n2. **Only listening click for drag** — need mousedown/mouseup on document for drag outside element\n3. **Ignoring touch** — use Pointer Events for unified input\n4. **contextmenu without preventDefault** — browser menu still shows",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Mouse Events.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "event.button === 0 is…",
        "options": [
          "Right click",
          "Left click",
          "Middle only",
          "No button"
        ],
        "answer": 1
      },
      {
        "question": "click fires when…",
        "options": [
          "Mouse enters element",
          "mousedown then mouseup on same element",
          "Page loads",
          "Key pressed"
        ],
        "answer": 1
      },
      {
        "question": "contextmenu default shows…",
        "options": [
          "Alert box",
          "Browser right-click menu",
          "New tab",
          "Form submit"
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
      "html": "<div id='box' style='width:100px;height:100px;background:#3b82f6'></div>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('box').addEventListener('click', (e) => console.log('click', e.clientX, e.clientY));"
    }
  },
  {
    "slug": "mouseover-mouseout",
    "title": "Mouseover and Mouseout",
    "track": "javascript",
    "level": "intermediate",
    "order": 136,
    "estimatedMinutes": 28,
    "summary": "mouseover and mouseout bubble — they fire when entering children too. mouseenter and mouseleave do not bubble, making them better for pure hover effects.",
    "objectives": [
      "Explain bubbling difference: over/out vs enter/leave",
      "Use mouseenter for hover without child flicker",
      "Build dropdown menus with mouseover delegation",
      "Avoid hover gaps between parent and child"
    ],
    "whatIs": "### The bubbling trap\n\n```html\n<div id=\"parent\">Parent <span>Child</span></div>\n```\n\n```javascript\nparent.addEventListener('mouseover', () => console.log('mouseover'));\nparent.addEventListener('mouseenter', () => console.log('mouseenter'));\n// Move from parent text into span:\n// mouseover fires again (entered child)!\n// mouseenter does NOT (still inside parent)\n```\n\n| Event | Bubbles | Fires on child entry |\n|-------|---------|----------------------|\n| mouseover | Yes | Yes — flicker on nested elements |\n| mouseout | Yes | Yes |\n| mouseenter | No | No — stable hover on container |\n| mouseleave | No | No |\n\n```javascript\nbtn.addEventListener('mouseenter', () => {\n  btn.classList.add('hover');\n});\nbtn.addEventListener('mouseleave', () => {\n  btn.classList.remove('hover');\n});\n```",
    "whyUse": "Tooltips, button highlights, mega-menus. Wrong event choice causes hover menus that flicker closed.",
    "whenToUse": "**mouseenter/leave** for simple hover on one element. **mouseover/out** when you need delegation (rare) or legacy code.",
    "steps": [
      {
        "title": "Nested demo",
        "body": "Log mouseover vs mouseenter moving into child span."
      },
      {
        "title": "Hover class",
        "body": "mouseenter/leave toggles highlight — no flicker."
      },
      {
        "title": "Menu gap",
        "body": "Small delay before close — relatedTarget check."
      },
      {
        "title": "CSS :hover",
        "body": "Pure CSS hover often enough — JS when complex."
      },
      {
        "title": "Touch devices",
        "body": "No hover on mobile — don't rely on hover-only UX."
      }
    ],
    "example": "```javascript\nconst menu = document.querySelector('#dropdown');\n\nmenu.addEventListener('mouseenter', () => {\n  menu.querySelector('.panel').hidden = false;\n});\nmenu.addEventListener('mouseleave', () => {\n  menu.querySelector('.panel').hidden = true;\n});\n```",
    "realWorld": "Nav dropdowns. Amazon category menus. Tooltip show/hide. Card lift on hover.",
    "commonMistakes": "1. **mouseover for simple hover** — flickers on nested tags\n2. **Hover-only critical UI** — inaccessible on touch\n3. **No delay on menu close** — user can't move to submenu\n4. **Confusing with pointerenter** — Pointer Events have same enter/leave pattern",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Mouseover and Mouseout by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Mouseover and Mouseout example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Mouseover and Mouseout: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Mouseover and Mouseout to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "mouseenter bubbles…",
        "options": [
          "Yes",
          "No",
          "Only to document",
          "Only on buttons"
        ],
        "answer": 1
      },
      {
        "question": "mouseover fires again when…",
        "options": [
          "Page scrolls",
          "Moving into child element",
          "Key pressed",
          "CSS loads"
        ],
        "answer": 1
      },
      {
        "question": "Best for stable button hover…",
        "options": [
          "mouseout",
          "mouseenter/leave",
          "scroll",
          "submit"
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
      "html": "<button id='btn'>Hover me</button>",
      "css": "#btn:hover { background: #2563eb; }",
      "js": "document.getElementById('btn').addEventListener('mouseenter', () => console.log('enter'));"
    }
  },
  {
    "slug": "drag-and-drop",
    "title": "Drag and Drop",
    "track": "javascript",
    "level": "advanced",
    "order": 137,
    "estimatedMinutes": 36,
    "summary": "HTML5 Drag and Drop uses draggable elements and drag/drop events with dataTransfer — built for moving items between zones, not always the best choice for custom UIs.",
    "objectives": [
      "Set draggable=true on source elements",
      "Handle dragstart to set dataTransfer data",
      "Use dragover with preventDefault to allow drop",
      "Handle drop to read data and update UI"
    ],
    "whatIs": "### Minimal drag-and-drop\n\nHTML:\n```html\n<div id=\"item\" draggable=\"true\">Drag me</div>\n<div id=\"zone\">Drop zone</div>\n```\n\n```javascript\nconst item = document.querySelector('#item');\nconst zone = document.querySelector('#zone');\n\nitem.addEventListener('dragstart', (e) => {\n  e.dataTransfer.setData('text/plain', item.id);\n  e.dataTransfer.effectAllowed = 'move';\n});\n\nzone.addEventListener('dragover', (e) => {\n  e.preventDefault(); // REQUIRED — else drop won't fire\n  e.dataTransfer.dropEffect = 'move';\n});\n\nzone.addEventListener('drop', (e) => {\n  e.preventDefault();\n  const id = e.dataTransfer.getData('text/plain');\n  const el = document.getElementById(id);\n  zone.append(el);\n});\n```\n\n**Event sequence:** dragstart → drag → dragenter/dragover (many) → drop → dragend\n\n**dataTransfer** — only accessible in drag events. Stores string MIME types.",
    "whyUse": "Kanban boards, file upload zones, reorderable lists. Native feel with OS file drag from desktop.",
    "whenToUse": "**HTML5 DnD** for lists/kanban/file drop. **mousedown + mousemove** for smoother custom drag (sliders, canvas) — often simpler.",
    "steps": [
      {
        "title": "draggable=true",
        "body": "Without it, dragstart never fires on element."
      },
      {
        "title": "dragover preventDefault",
        "body": "Most common bug — drop never happens without it."
      },
      {
        "title": "setData in dragstart",
        "body": "Store id or JSON string for drop handler."
      },
      {
        "title": "dragend cleanup",
        "body": "Remove ghost styles after drag completes."
      },
      {
        "title": "File drop",
        "body": "e.dataTransfer.files in drop — no draggable needed on files."
      }
    ],
    "example": "```javascript\nzone.addEventListener('drop', (e) => {\n  e.preventDefault();\n  for (const file of e.dataTransfer.files) {\n    if (!file.type.startsWith('image/')) continue;\n    const img = document.createElement('img');\n    img.src = URL.createObjectURL(file);\n    zone.append(img);\n  }\n});\n```",
    "realWorld": "Trello cards. Gmail attachments. Figma layer reorder (often custom impl). OS file → browser upload.",
    "commonMistakes": "1. **Missing dragover preventDefault** — #1 bug, drop blocked\n2. **Storing objects in dataTransfer** — strings only; JSON.stringify\n3. **Using DnD for simple sort** — pointer events + transform often smoother\n4. **No keyboard alternative** — accessibility requires non-drag path",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Drag and Drop by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Drag and Drop example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Drag and Drop: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Drag and Drop to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "drop fires only if dragover calls…",
        "options": [
          "stopPropagation",
          "preventDefault",
          "alert",
          "fetch"
        ],
        "answer": 1
      },
      {
        "question": "draggable attribute value for enable…",
        "options": [
          "false",
          "true",
          "auto only",
          "1px"
        ],
        "answer": 1
      },
      {
        "question": "dataTransfer stores…",
        "options": [
          "Any JS object directly",
          "String data by MIME type",
          "CSS only",
          "DOM nodes"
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
      "html": "<p id=\"out\">Drag and Drop</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Drag and Drop\nconsole.log(\"Drag and Drop — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "pointer-events",
    "title": "Pointer Events",
    "track": "javascript",
    "level": "intermediate",
    "order": 138,
    "estimatedMinutes": 32,
    "summary": "Pointer Events unify mouse, touch, and pen input — one set of handlers (pointerdown, pointermove, pointerup) with pointerId for multi-touch.",
    "objectives": [
      "Use pointerdown/move/up instead of separate mouse/touch",
      "Track pointerId for multi-touch",
      "Call setPointerCapture for drag outside element",
      "Set touch-action CSS to control browser gestures"
    ],
    "whatIs": "### Unified input\n\n```javascript\nconst pad = document.querySelector('#pad');\n\npad.addEventListener('pointerdown', (e) => {\n  pad.setPointerCapture(e.pointerId); // keep receiving events even outside pad\n  startDraw(e.clientX, e.clientY);\n});\n\npad.addEventListener('pointermove', (e) => {\n  if (!pad.hasPointerCapture(e.pointerId)) return;\n  continueDraw(e.clientX, e.clientY);\n});\n\npad.addEventListener('pointerup', (e) => {\n  pad.releasePointerCapture(e.pointerId);\n  endDraw();\n});\n```\n\n| Property | Meaning |\n|----------|---------|\n| pointerId | Unique per active touch/pen/mouse |\n| pointerType | 'mouse', 'touch', or 'pen' |\n| pressure | 0–1 for stylus (0.5 default mouse) |\n| isPrimary | First touch in multi-touch |\n\n**touch-action: none** on element — browser won't scroll/zoom during pointer events.",
    "whyUse": "One code path for mobile and desktop. Drawing apps, sliders, custom gestures without duplicate listeners.",
    "whenToUse": "**Pointer Events** for new interactive widgets. **Mouse + touch separately** only in legacy support.",
    "steps": [
      {
        "title": "pointerdown log",
        "body": "Log pointerType on click vs touch."
      },
      {
        "title": "setPointerCapture",
        "body": "Drag outside element — still receives pointermove."
      },
      {
        "title": "Multi-touch",
        "body": "Two pointerIds — track Map of active pointers."
      },
      {
        "title": "touch-action CSS",
        "body": "none on canvas — prevent scroll while drawing."
      },
      {
        "title": "releasePointerCapture",
        "body": "Clean up on pointerup/cancel."
      }
    ],
    "example": "```javascript\nconst pointers = new Map();\n\nel.addEventListener('pointerdown', (e) => {\n  el.setPointerCapture(e.pointerId);\n  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });\n});\n\nel.addEventListener('pointermove', (e) => {\n  if (!pointers.has(e.pointerId)) return;\n  const prev = pointers.get(e.pointerId);\n  drawLine(prev.x, prev.y, e.clientX, e.clientY);\n  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });\n});\n```",
    "realWorld": "Excalidraw, tldraw. iOS Safari drawing. Custom range sliders. Signature pads.",
    "commonMistakes": "1. **No setPointerCapture** — drag stops at element boundary\n2. **Forgetting touch-action** — page scrolls during drag\n3. **Mixing mouse and pointer listeners** — double events\n4. **Not handling pointercancel** — touch interrupted by system gesture",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Pointer Events.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "setPointerCapture ensures…",
        "options": [
          "CSS loads",
          "Events continue outside element",
          "Form submits",
          "Page reloads"
        ],
        "answer": 1
      },
      {
        "question": "pointerType can be…",
        "options": [
          "mouse, touch, or pen",
          "only mouse",
          "only CSS",
          "JSON"
        ],
        "answer": 0
      },
      {
        "question": "pointerId helps with…",
        "options": [
          "Distinguishing multiple simultaneous touches",
          "CSS colors",
          "HTTP status",
          "Git branches"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Pointer Events</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Pointer Events\nconsole.log(\"Pointer Events — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "keyboard-events",
    "title": "Keyboard: keydown and keyup",
    "track": "javascript",
    "level": "intermediate",
    "order": 139,
    "estimatedMinutes": 30,
    "summary": "Keyboard events — keydown and keyup — let you build shortcuts, games, and accessible custom controls. Use event.key for character, event.code for physical key.",
    "objectives": [
      "Listen for keydown and keyup on window or element",
      "Use event.key for character ('a', 'Enter')",
      "Use event.code for physical key (KeyA, ArrowLeft)",
      "preventDefault to override browser shortcuts carefully"
    ],
    "whatIs": "### keydown vs keyup\n\n- **keydown** — key pressed (repeats if held)\n- **keyup** — key released\n\n```javascript\ndocument.addEventListener('keydown', (e) => {\n  console.log('key:', e.key);     // 'a', 'Enter', 'ArrowLeft'\n  console.log('code:', e.code);   // 'KeyA', 'Enter', 'ArrowLeft'\n  console.log('Shift?', e.shiftKey);\n});\n\ninput.addEventListener('keydown', (e) => {\n  if (e.key === 'Enter') {\n    e.preventDefault();\n    submitForm();\n  }\n});\n```\n\n| Use | Property |\n|-----|----------|\n| \"Did user type a?\" | e.key === 'a' (layout-aware) |\n| \"Was left arrow pressed?\" | e.code === 'ArrowLeft' (layout-independent) |\n| Game WASD | e.code === 'KeyW' |\n\n**e.repeat** — true when OS auto-repeats held key.",
    "whyUse": "Keyboard shortcuts (Ctrl+S), games, accessible custom buttons with role=button + keydown Enter/Space.",
    "whenToUse": "**keydown** for shortcuts and game loops. **keyup** for release detection. **input event** for text field value changes (not keydown).",
    "steps": [
      {
        "title": "Log key and code",
        "body": "Type letters vs hold Shift — see key change, code stable."
      },
      {
        "title": "Arrow keys game",
        "body": "Move box with ArrowLeft/Right using code."
      },
      {
        "title": "preventDefault",
        "body": "Space on button role — prevent page scroll."
      },
      {
        "title": "Focus target",
        "body": "Keyboard events go to focused element — tabindex matters."
      },
      {
        "title": "Modifier shortcuts",
        "body": "e.ctrlKey && e.key === 's' — respect OS, often don't override."
      }
    ],
    "example": "```javascript\nconst player = { x: 0, y: 0 };\nconst SPEED = 10;\n\ndocument.addEventListener('keydown', (e) => {\n  if (e.code === 'ArrowLeft') player.x -= SPEED;\n  if (e.code === 'ArrowRight') player.x += SPEED;\n  if (e.code === 'ArrowUp') player.y -= SPEED;\n  if (e.code === 'ArrowDown') player.y += SPEED;\n  render(player);\n});\n```",
    "realWorld": "VS Code shortcuts. Google Docs. Slack quick switcher. Accessible modal Escape to close.",
    "commonMistakes": "1. **key vs code confusion** — AZERTY layout breaks key-based movement\n2. **keydown on input blocks typing** — target specific elements\n3. **Overriding Ctrl+W/Ctrl+T** — users hate it; browser may ignore\n4. **Forgetting focus** — shortcuts need document or focused element listener",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Keyboard: keydown and keyup.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "e.code represents…",
        "options": [
          "Physical key on keyboard",
          "Only lowercase letter",
          "Mouse button",
          "CSS property"
        ],
        "answer": 0
      },
      {
        "question": "Held key repeats on…",
        "options": [
          "keyup only",
          "keydown with e.repeat",
          "click",
          "load"
        ],
        "answer": 1
      },
      {
        "question": "Enter in text input inside form may…",
        "options": [
          "Submit form",
          "Delete page",
          "Load CSS only",
          "Close browser"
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
    "playground": "html",
    "starterCode": {
      "html": "<input id='inp' placeholder='Type here'>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('inp').addEventListener('keydown', (e) => console.log('Key:', e.key));"
    }
  },
  {
    "slug": "scrolling-events",
    "title": "Scrolling",
    "track": "javascript",
    "level": "intermediate",
    "order": 140,
    "estimatedMinutes": 28,
    "summary": "The scroll event fires when an element or window scrolls — use it for scroll-spy, lazy load, and progress bars, but debounce because it fires very often.",
    "objectives": [
      "Attach scroll listener to window or scrollable element",
      "Read scrollTop or scrollY inside handler",
      "Use passive listeners for performance",
      "Prefer IntersectionObserver over scroll for visibility"
    ],
    "whatIs": "### Window scroll\n\n```javascript\nwindow.addEventListener('scroll', () => {\n  console.log(window.scrollY);\n}, { passive: true }); // tells browser you won't preventDefault — smoother\n```\n\n### Element scroll\n\n```javascript\nconst feed = document.querySelector('#feed');\nfeed.addEventListener('scroll', () => {\n  const nearBottom = feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 50;\n  if (nearBottom) loadMore();\n});\n```\n\n**Scroll events don't bubble** — listener must be on the scrolling element itself.\n\n**No scroll-end event** — use debounce or scrollend (newer browsers).",
    "whyUse": "Infinite scroll, reading progress bar, sticky nav active section, parallax (careful: performance).",
    "whenToUse": "**scroll** for position-dependent UI. **IntersectionObserver** for 'is element visible?' — usually better. **scrollend** for after-scroll actions.",
    "steps": [
      {
        "title": "window scroll log",
        "body": "Log scrollY — notice many events per gesture."
      },
      {
        "title": "Element scroll",
        "body": "overflow:auto div — listen on div not window."
      },
      {
        "title": "passive: true",
        "body": "Add option — improves scroll performance."
      },
      {
        "title": "Debounce",
        "body": "Run expensive work 100ms after scroll stops."
      },
      {
        "title": "IntersectionObserver",
        "body": "Replace 'near bottom' checks when possible."
      }
    ],
    "example": "```javascript\nconst bar = document.querySelector('#progress');\n\nfunction updateProgress() {\n  const max = document.documentElement.scrollHeight - window.innerHeight;\n  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;\n  bar.style.width = pct + '%';\n}\n\nwindow.addEventListener('scroll', updateProgress, { passive: true });\nupdateProgress();\n```",
    "realWorld": "Twitter/X infinite feed. Medium reading progress. DevLearn scroll-spy sidebar. Analytics scroll depth.",
    "commonMistakes": "1. **Heavy work every scroll event** — jank; debounce or use CSS\n2. **Listening on wrong element** — scroll doesn't bubble\n3. **scroll for visibility** — IntersectionObserver is cleaner\n4. **Forgetting mobile address bar** — innerHeight changes affect calculations",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Scrolling.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "scroll event bubbles…",
        "options": [
          "Yes always",
          "No",
          "Only on mobile",
          "To form only"
        ],
        "answer": 1
      },
      {
        "question": "passive: true tells browser…",
        "options": [
          "Handler won't call preventDefault",
          "Event is fake",
          "CSS required",
          "No JS allowed"
        ],
        "answer": 0
      },
      {
        "question": "For 'element entered viewport' prefer…",
        "options": [
          "IntersectionObserver",
          "setInterval only",
          "alert",
          "innerHTML"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Scrolling</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "window.addEventListener('scroll', () => console.log('scrollY:', window.scrollY));"
    }
  },
  {
    "slug": "form-properties-methods",
    "title": "Form Properties and Methods",
    "track": "javascript",
    "level": "intermediate",
    "order": 141,
    "estimatedMinutes": 30,
    "summary": "HTML forms expose elements, validation, and methods — form.elements, checkValidity(), requestSubmit(), and reset() are the programmatic API.",
    "objectives": [
      "Access named fields via form.elements.name",
      "Use checkValidity and reportValidity",
      "Submit programmatically with requestSubmit()",
      "Reset fields with form.reset()"
    ],
    "whatIs": "### Form as API object\n\n```javascript\nconst form = document.querySelector('#signup');\n\n// Named inputs — <input name=\"email\">\nconsole.log(form.elements.email.value);\nconsole.log(form.email.value); // shorthand also works\n\n// All controls\nfor (const el of form.elements) {\n  console.log(el.name, el.value);\n}\n\n// Methods\nform.reset();              // restore defaults\nform.requestSubmit();      // fire submit event + validation (preferred)\n// form.submit();          // bypasses submit listeners — avoid!\n\n// Validation\nif (!form.checkValidity()) {\n  form.reportValidity();   // show native browser messages\n  return;\n}\n```\n\n**form.elements** — HTMLFormControlsCollection (array-like + named access).\n\n**fieldset.disabled** — disables all nested controls.",
    "whyUse": "Multi-step wizards, programmatic submit after async validation, reading all fields without querySelector each one.",
    "whenToUse": "**elements** for named fields. **requestSubmit** to trigger validation flow. **checkValidity** before fetch.",
    "steps": [
      {
        "title": "elements.email",
        "body": "Read/write named input through form.elements."
      },
      {
        "title": "Loop elements",
        "body": "Log all name/value pairs on submit."
      },
      {
        "title": "checkValidity",
        "body": "Add required attribute — fail validation."
      },
      {
        "title": "requestSubmit vs submit",
        "body": "requestSubmit runs listeners; submit() skips them."
      },
      {
        "title": "reset",
        "body": "Button type=reset or form.reset() clears to defaults."
      }
    ],
    "example": "```javascript\nform.addEventListener('submit', async (e) => {\n  e.preventDefault();\n  if (!form.checkValidity()) {\n    form.reportValidity();\n    return;\n  }\n  const payload = Object.fromEntries(new FormData(form));\n  await fetch('/api/signup', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify(payload),\n  });\n});\n```",
    "realWorld": "Checkout forms. Admin dashboards. DevLearn quiz forms. Stripe Elements alongside native validation.",
    "commonMistakes": "1. **form.submit()** — skips your submit handler\n2. **Missing name attributes** — excluded from FormData and elements\n3. **Only validating in JS** — duplicate HTML required/minlength for UX\n4. **Disabled fields not submitted** — expected, but surprises API design",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Form Properties and Methods.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "form.elements.email accesses…",
        "options": [
          "Named input in form",
          "CSS rule",
          "Window object",
          "Script tag"
        ],
        "answer": 0
      },
      {
        "question": "requestSubmit vs submit()…",
        "options": [
          "Same — both fire listeners",
          "requestSubmit fires submit event",
          "submit adds CSS",
          "Neither works"
        ],
        "answer": 1
      },
      {
        "question": "checkValidity returns false when…",
        "options": [
          "HTML constraints fail",
          "CSS invalid",
          "fetch fails",
          "Tab closes"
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
    "playground": "html",
    "starterCode": {
      "html": "<form id='f'><input name='email' value='test@test.com'></form>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const f = document.getElementById('f');\nconsole.log(f.elements.email.value);"
    }
  },
  {
    "slug": "focus-blur",
    "title": "Focusing: focus and blur",
    "track": "javascript",
    "level": "intermediate",
    "order": 142,
    "estimatedMinutes": 28,
    "summary": "focus and blur track which element receives keyboard input — focusin/focusout bubble, making them ideal for form-wide focus styling and validation UX.",
    "objectives": [
      "Handle focus and blur on inputs",
      "Use focusin/focusout for bubbling form listeners",
      "Move focus programmatically with element.focus()",
      "Manage tabindex for custom focus order"
    ],
    "whatIs": "### Focus events\n\n| Event | Bubbles |\n|-------|---------|\n| focus | No |\n| blur | No |\n| focusin | Yes |\n| focusout | Yes |\n\n```javascript\nconst input = document.querySelector('#email');\n\ninput.addEventListener('focus', () => {\n  input.classList.add('ring');\n});\ninput.addEventListener('blur', () => {\n  input.classList.remove('ring');\n  validateEmail(input.value);\n});\n\n// One listener for whole form\nform.addEventListener('focusin', (e) => {\n  if (e.target.matches('input, textarea')) {\n    e.target.closest('.field')?.classList.add('active');\n  }\n});\n```\n\n**element.focus()** — programmatic focus (modals, error fields).\n**element.blur()** — remove focus.\n**tabindex=\"0\"** — make div focusable. **tabindex=\"-1\"** — programmatic only.",
    "whyUse": "Validation on blur. Search autocomplete on focus. Modal trap focus. Accessibility — keyboard users need visible focus.",
    "whenToUse": "**blur** for validate-after-edit. **focusin** on form for delegated styling. **focus()** after opening modal.",
    "steps": [
      {
        "title": "focus/blur class",
        "body": "Input border highlight on focus."
      },
      {
        "title": "focusin delegation",
        "body": "Form-level listener highlights active field wrapper."
      },
      {
        "title": "focus() on load",
        "body": "Autofocus first input — don't overuse on mobile."
      },
      {
        "title": "tabindex",
        "body": "Custom button div needs tabindex=0 and keydown Enter."
      },
      {
        "title": "Modal focus trap",
        "body": "Focus first focusable, Tab cycles inside."
      }
    ],
    "example": "```javascript\ndialog.addEventListener('close', () => triggerButton.focus());\n\nopenBtn.addEventListener('click', () => {\n  dialog.showModal();\n  dialog.querySelector('input')?.focus();\n});\n```",
    "realWorld": "Login form error focus. Google search focus on '/'. Slack message box. WCAG focus indicators.",
    "commonMistakes": "1. **focus for validation only on submit** — blur validation gives earlier feedback\n2. **Removing focus outline in CSS** — accessibility violation\n3. **Autofocus everywhere** — disorienting on mobile\n4. **focus vs focusin** — form delegation needs focusin",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Focusing: focus and blur by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Focusing: focus and blur example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Focusing: focus and blur: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Focusing: focus and blur to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "focusin bubbles…",
        "options": [
          "Yes",
          "No",
          "Only on buttons",
          "Never"
        ],
        "answer": 0
      },
      {
        "question": "tabindex=\"0\" on div…",
        "options": [
          "Makes it focusable in tab order",
          "Hides element",
          "Submits form",
          "Loads script"
        ],
        "answer": 0
      },
      {
        "question": "element.focus()…",
        "options": [
          "Moves keyboard focus to element",
          "Deletes element",
          "Runs CSS",
          "Closes tab"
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
    "playground": "html",
    "starterCode": {
      "html": "<input id='inp'>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const inp = document.getElementById('inp');\ninp.addEventListener('focus', () => console.log('focused'));\ninp.addEventListener('blur', () => console.log('blurred'));"
    }
  },
  {
    "slug": "change-input-events",
    "title": "Events: change, input, paste",
    "track": "javascript",
    "level": "intermediate",
    "order": 143,
    "estimatedMinutes": 30,
    "summary": "input fires on every keystroke; change fires when value commits — on blur for text, immediately for select/checkbox. paste is input's cousin for clipboard.",
    "objectives": [
      "Use input for live search and character counters",
      "Use change for select, checkbox, and committed text",
      "Handle paste for sanitization or auto-format",
      "Know change doesn't fire per keystroke on text inputs"
    ],
    "whatIs": "### input vs change\n\n| Event | Text input | Checkbox | Select |\n|-------|------------|----------|--------|\n| input | Every keystroke | — | — |\n| change | On blur if changed | Immediately on toggle | Immediately on pick |\n\n```javascript\nconst search = document.querySelector('#search');\nconst counter = document.querySelector('#count');\n\nsearch.addEventListener('input', (e) => {\n  counter.textContent = e.target.value.length;\n  filterResults(e.target.value);\n});\n\nselect.addEventListener('change', (e) => {\n  console.log('Selected:', e.target.value);\n});\n\ncheckbox.addEventListener('change', (e) => {\n  console.log('Checked:', e.target.checked);\n});\n```\n\n### paste\n\n```javascript\ninput.addEventListener('paste', (e) => {\n  const text = e.clipboardData.getData('text');\n  if (!/^\\d+$/.test(text)) e.preventDefault();\n});\n```",
    "whyUse": "Live search, character limits, tag inputs, masked phone fields, WYSIWYG paste cleanup.",
    "whenToUse": "**input** for reactive UI while typing. **change** for dropdowns and 'final' value. **paste** to validate/transform clipboard.",
    "steps": [
      {
        "title": "input counter",
        "body": "Span updates length on every keystroke."
      },
      {
        "title": "change on select",
        "body": "Log value when option picked — not on every key."
      },
      {
        "title": "change on checkbox",
        "body": "Toggle fires change immediately."
      },
      {
        "title": "paste filter",
        "body": "Block non-numeric paste in number field."
      },
      {
        "title": "Debounce input",
        "body": "Search API 300ms after typing stops."
      }
    ],
    "example": "```javascript\nlet timer;\nsearch.addEventListener('input', (e) => {\n  clearTimeout(timer);\n  const q = e.target.value.trim();\n  timer = setTimeout(() => {\n    if (q.length < 2) return;\n    fetchResults(q);\n  }, 300);\n});\n```",
    "realWorld": "Google search suggest. Twitter compose counter. Phone mask inputs. Notion paste handling.",
    "commonMistakes": "1. **change for live search** — only fires on blur for text; use input\n2. **input without debounce on API** — floods server\n3. **Ignoring paste** — users bypass keypress validation via paste\n4. **Forgetting e.target.value** — read from event target",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Events: change, input, paste.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "input event on text field fires…",
        "options": [
          "On blur only",
          "On each keystroke",
          "On page load",
          "On CSS change"
        ],
        "answer": 1
      },
      {
        "question": "checkbox change fires…",
        "options": [
          "On blur only",
          "Immediately when toggled",
          "Never",
          "On scroll"
        ],
        "answer": 1
      },
      {
        "question": "paste event gives clipboard via…",
        "options": [
          "e.clipboardData",
          "localStorage",
          "fetch",
          "CSS"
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
    "playground": "html",
    "starterCode": {
      "html": "<input id='inp' type='text'>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('inp').addEventListener('input', (e) => console.log('value:', e.target.value));"
    }
  },
  {
    "slug": "form-submit",
    "title": "Form Submit Event",
    "track": "javascript",
    "level": "intermediate",
    "order": 144,
    "estimatedMinutes": 34,
    "summary": "Form submit events let you validate and send data in JavaScript without reloading the page. This lesson covers preventDefault, FormData, and reading field values.",
    "objectives": [
      "Intercept submit with addEventListener",
      "Call preventDefault to stop page reload",
      "Read input values from the form",
      "Build object payload for API or validation"
    ],
    "whatIs": "```javascript\nconst form = document.querySelector('#signup');\n\nform.addEventListener('submit', (e) => {\n  e.preventDefault(); // don't navigate away\n\n  const email = form.elements.email.value;\n  const password = form.elements.password.value;\n\n  if (!email.includes('@')) {\n    alert('Invalid email');\n    return;\n  }\n\n  console.log({ email, password: '***' });\n  // await fetch('/api/signup', { method: 'POST', body: JSON.stringify(...) })\n});\n```\n\n**Without preventDefault** — browser GET/POST navigates, page reloads.\n\n**FormData** for multipart/file uploads:\n```javascript\nconst data = new FormData(form);\ndata.get('email');\n```",
    "whyUse": "Login, signup, search, checkout — every app form. SPA pattern before React controlled forms.",
    "whenToUse": "**submit event** on form element (not button click only — Enter key submits too).",
    "steps": [
      {
        "title": "Basic preventDefault",
        "body": "Submit logs values — page stays."
      },
      {
        "title": "Validation",
        "body": "Block submit if fields empty."
      },
      {
        "title": "elements API",
        "body": "form.elements.name — named inputs."
      },
      {
        "title": "FormData",
        "body": "new FormData(form) for file inputs later."
      },
      {
        "title": "Connect fetch",
        "body": "POST JSON after validation passes."
      }
    ],
    "example": "```javascript\nform.addEventListener('submit', async (e) => {\n  e.preventDefault();\n  const q = e.target.elements.q.value.trim();\n  if (!q) return;\n  const res = await fetch('/api/search?q=' + encodeURIComponent(q));\n  const data = await res.json();\n  renderResults(data);\n});\n```",
    "realWorld": "Google search could work this way. Every React form calls preventDefault in onSubmit.",
    "commonMistakes": "1. **Listen on button only** — misses Enter key submit\n2. **No preventDefault** — full reload loses SPA state\n3. **Sending password to console.log** in production\n4. **Forgetting trim() on text**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Form Submit Event.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "preventDefault on submit stops…",
        "options": [
          "JavaScript",
          "Browser form navigation/reload",
          "CSS",
          "fetch"
        ],
        "answer": 1
      },
      {
        "question": "Enter key in text input…",
        "options": [
          "Does nothing",
          "Submits form",
          "Deletes form",
          "Opens CSS"
        ],
        "answer": 1
      },
      {
        "question": "form.elements.email.value reads…",
        "options": [
          "CSS color",
          "Named input value",
          "Git config",
          "HTTP header"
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
      "html": "<form id='f'><input name='q'><button>Go</button></form><p id='out'></p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('out').textContent = 'Submitted: ' + e.target.q.value;\n});"
    }
  },
  {
    "slug": "page-lifecycle-events",
    "title": "Page Lifecycle Events",
    "track": "javascript",
    "level": "intermediate",
    "order": 145,
    "estimatedMinutes": 30,
    "summary": "Page lifecycle events mark when HTML is parsed, resources loaded, and the user leaves — DOMContentLoaded, load, beforeunload, and visibilitychange.",
    "objectives": [
      "Run DOM scripts on DOMContentLoaded",
      "Wait for images on window load",
      "Warn user with beforeunload on unsaved changes",
      "Pause work on visibilitychange hidden"
    ],
    "whatIs": "### Loading timeline\n\n```\nHTML parsing starts\n    ↓\nDOMContentLoaded  ← DOM ready, defer scripts run, images may still load\n    ↓\nload              ← all resources (images, styles) loaded\n```\n\n```javascript\ndocument.addEventListener('DOMContentLoaded', () => {\n  console.log('DOM ready — safe to query elements');\n  initApp();\n});\n\nwindow.addEventListener('load', () => {\n  console.log('All images/styles loaded');\n  hideLoadingSpinner();\n});\n\ndocument.addEventListener('visibilitychange', () => {\n  if (document.hidden) pauseVideo();\n  else resumeVideo();\n});\n\nwindow.addEventListener('beforeunload', (e) => {\n  if (hasUnsavedChanges) {\n    e.preventDefault();\n    e.returnValue = ''; // triggers browser confirm dialog\n  }\n});\n```",
    "whyUse": "Init timing bugs are common — DOMContentLoaded vs load matters. Tab visibility saves battery. Unsaved work warnings.",
    "whenToUse": "**DOMContentLoaded** for DOM setup. **load** when need full assets. **visibilitychange** pause timers/video. **beforeunload** sparingly for dirty forms.",
    "steps": [
      {
        "title": "DOMContentLoaded",
        "body": "Log when DOM ready — before images finish."
      },
      {
        "title": "load event",
        "body": "Log after — compare timing in Network-throttled demo."
      },
      {
        "title": "visibilitychange",
        "body": "Tab away — log document.hidden true."
      },
      {
        "title": "beforeunload",
        "body": "Dirty flag — refresh shows leave confirm."
      },
      {
        "title": "defer scripts",
        "body": "DOMContentLoaded waits for defer scripts (next lesson)."
      }
    ],
    "example": "```javascript\nlet dirty = false;\neditor.addEventListener('input', () => { dirty = true; });\n\nform.addEventListener('submit', () => { dirty = false; });\n\nwindow.addEventListener('beforeunload', (e) => {\n  if (!dirty) return;\n  e.preventDefault();\n  e.returnValue = '';\n});\n```",
    "realWorld": "Google Docs unsaved warning. YouTube pauses on tab hide. Analytics page load timing. SPA still uses DOMContentLoaded for boot.",
    "commonMistakes": "1. **load when DOMContentLoaded enough** — delays interactivity\n2. **beforeunload abuse** — annoying ads used this; browsers restrict custom text\n3. **Heavy work on beforeunload** — unreliable, may not run\n4. **Ignoring visibilitychange** — animations drain battery in background tabs",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Page Lifecycle Events.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "DOMContentLoaded fires when…",
        "options": [
          "DOM parsed, defer scripts done",
          "Every image loaded",
          "User clicks",
          "CSS deleted"
        ],
        "answer": 0
      },
      {
        "question": "document.hidden true when…",
        "options": [
          "Tab in background",
          "DOM ready",
          "Form valid",
          "fetch done"
        ],
        "answer": 0
      },
      {
        "question": "beforeunload is for…",
        "options": [
          "Unsaved changes warning",
          "Loading images",
          "JSON parse",
          "CSS animation"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Page Lifecycle Events</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "document.addEventListener('DOMContentLoaded', () => console.log('DOM ready'));\nwindow.addEventListener('load', () => console.log('All loaded'));"
    }
  },
  {
    "slug": "async-defer-scripts",
    "title": "Scripts: async and defer",
    "track": "javascript",
    "level": "intermediate",
    "order": 146,
    "estimatedMinutes": 28,
    "summary": "Script loading order shapes when your code runs — async and defer change parse-blocking behavior. Pick the right one for analytics vs app bundle.",
    "objectives": [
      "Compare default, async, and defer script behavior",
      "Know defer preserves document order",
      "Know async runs as soon as downloaded",
      "Place scripts correctly in HTML"
    ],
    "whatIs": "### Three ways to load external scripts\n\n```html\n<script src=\"a.js\"></script>           <!-- blocks HTML parse until done -->\n<script defer src=\"b.js\"></script>     <!-- download parallel, run after HTML parse, order preserved -->\n<script async src=\"c.js\"></script>     <!-- download parallel, run ASAP, order NOT guaranteed -->\n```\n\n| | Blocks parse? | Run order | Best for |\n|---|---------------|-----------|----------|\n| (none) | Yes | Order | Legacy — avoid |\n| defer | No | Document order | App bundles, modules |\n| async | No | First-ready wins | Analytics, ads, independent widgets |\n\n```html\n<!-- Modern app pattern -->\n<script defer src=\"app.js\"></script>\n\n<!-- Independent tracker -->\n<script async src=\"analytics.js\"></script>\n\n<!-- ES modules are defer by default -->\n<script type=\"module\" src=\"main.js\"></script>\n```\n\n**type=\"module\"** — automatically deferred, strict mode, import/export.",
    "whyUse": "Wrong script tag blocks first paint. defer is default mental model for app JS. async for third-party snippets.",
    "whenToUse": "**defer** main app code at end of body or head. **async** independent scripts. **module** for modern bundled apps.",
    "steps": [
      {
        "title": "Blocking script",
        "body": "Large sync script in head — watch slow first paint."
      },
      {
        "title": "defer order",
        "body": "defer a.js then b.js — b always after a."
      },
      {
        "title": "async race",
        "body": "Two async scripts — unpredictable order."
      },
      {
        "title": "DOMContentLoaded + defer",
        "body": "Deferred scripts run before DOMContentLoaded."
      },
      {
        "title": "module",
        "body": "type=module — defer default, top-level await allowed."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html>\n<head>\n  <script defer src=\"/js/vendor.js\"></script>\n  <script defer src=\"/js/app.js\"></script>\n</head>\n<body>\n  <div id=\"root\"></div>\n  <!-- app.js runs after parse, before DOMContentLoaded -->\n</body>\n</html>\n```",
    "realWorld": "Google Analytics async snippet. Vite/Webpack output with defer. Next.js script component strategies.",
    "commonMistakes": "1. **async for dependent scripts** — b.js may run before a.js\n2. **Sync script in head** — blocks rendering\n3. **Inline script expecting async external** — race condition\n4. **Mixing defer and document.write** — document.write breaks with async parsing",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Scripts: async and defer.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "defer scripts run…",
        "options": [
          "Before HTML parse",
          "After HTML parse in order",
          "Never",
          "Only on click"
        ],
        "answer": 1
      },
      {
        "question": "async scripts preserve order…",
        "options": [
          "Yes always",
          "No — first downloaded runs first",
          "Only in CSS",
          "Only modules"
        ],
        "answer": 1
      },
      {
        "question": "type=\"module\" scripts are…",
        "options": [
          "Deferred by default",
          "Blocking always",
          "CSS only",
          "Invalid HTML"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Scripts: async and defer</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Scripts: async and defer\nconsole.log(\"Scripts: async and defer — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "resource-loading",
    "title": "Resource Loading: onload and onerror",
    "track": "javascript",
    "level": "intermediate",
    "order": 147,
    "estimatedMinutes": 28,
    "summary": "Images, scripts, and stylesheets fire load and error events — track when assets succeed or fail for spinners, fallbacks, and lazy loading.",
    "objectives": [
      "Use onload and onerror on img elements",
      "Detect already-cached images with complete property",
      "Handle script load failures",
      "Show placeholders until resources load"
    ],
    "whatIs": "### Image loading\n\n```javascript\nconst img = document.querySelector('#hero');\n\nimg.addEventListener('load', () => {\n  img.classList.add('loaded');\n  hideSpinner();\n});\n\nimg.addEventListener('error', () => {\n  img.src = '/fallback.png';\n  console.error('Hero image failed');\n});\n\n// Already cached before listener attached?\nif (img.complete && img.naturalWidth > 0) {\n  hideSpinner();\n} else {\n  showSpinner();\n}\n```\n\n### Script loading\n\n```javascript\nconst script = document.createElement('script');\nscript.src = '/widget.js';\nscript.onload = () => initWidget();\nscript.onerror = () => showError('Widget failed to load');\ndocument.head.append(script);\n```\n\n**naturalWidth/naturalHeight** — intrinsic image dimensions after load.",
    "whyUse": "Skeleton screens, lazy load fade-in, CDN fallback, dynamic import error UI.",
    "whenToUse": "**load/error** on dynamically added resources. **complete** check for cache race. **link.onload** for CSS (limited browser support — often use load event on img).",
    "steps": [
      {
        "title": "img onload",
        "body": "Fade in image when load fires."
      },
      {
        "title": "onerror fallback",
        "body": "Swap to placeholder on broken URL."
      },
      {
        "title": "complete check",
        "body": "Handle cached image before listener added."
      },
      {
        "title": "Dynamic script",
        "body": "createElement script, onload callback."
      },
      {
        "title": "decode()",
        "body": "await img.decode() before showing — avoids flash."
      }
    ],
    "example": "```javascript\nfunction loadImage(src) {\n  return new Promise((resolve, reject) => {\n    const img = new Image();\n    img.onload = () => resolve(img);\n    img.onerror = reject;\n    img.src = src;\n  });\n}\n\nasync function showAvatar(url) {\n  try {\n    const img = await loadImage(url);\n    avatar.replaceChildren(img);\n  } catch {\n    avatar.textContent = '?';\n  }\n}\n```",
    "realWorld": "Medium image blur-up. E-commerce product galleries. Lazy-loaded avatars. Dynamic SDK loading (Stripe, maps).",
    "commonMistakes": "1. **Listener after cached load** — spinner stuck; check complete\n2. **No error handler** — broken image icon forever\n3. **Infinite error loop** — fallback also fails, triggers error again\n4. **Assuming CSS onload everywhere** — inconsistent; use different patterns",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Resource Loading: onload and onerror by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Resource Loading: onload and onerror example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Resource Loading: onload and onerror: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Resource Loading: onload and onerror to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "img.complete true means…",
        "options": [
          "Image finished loading attempt",
          "CSS loaded",
          "Form valid",
          "JS parsed"
        ],
        "answer": 0
      },
      {
        "question": "onerror on img should…",
        "options": [
          "Always ignore",
          "Provide fallback or message",
          "Delete document",
          "Stop all JS"
        ],
        "answer": 1
      },
      {
        "question": "Dynamic script onload fires when…",
        "options": [
          "Script downloaded and executed",
          "HTML parsed only",
          "User scrolls",
          "CSS animates"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Resource Loading: onload and onerror</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Resource Loading: onload and onerror\nconsole.log(\"Resource Loading: onload and onerror — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "mutation-observer",
    "title": "Mutation Observer",
    "track": "javascript",
    "level": "advanced",
    "order": 148,
    "estimatedMinutes": 32,
    "summary": "MutationObserver watches DOM changes — childList, attributes, characterData — and batches callbacks. Frameworks and editor plugins use it instead of polling.",
    "objectives": [
      "Create MutationObserver with callback",
      "Configure childList, attributes, subtree options",
      "Disconnect observer when done",
      "Use for third-party DOM you don't control"
    ],
    "whatIs": "### Watch DOM mutations\n\n```javascript\nconst target = document.querySelector('#feed');\n\nconst observer = new MutationObserver((mutations) => {\n  for (const m of mutations) {\n    if (m.type === 'childList') {\n      console.log('Added:', m.addedNodes.length);\n      console.log('Removed:', m.removedNodes.length);\n    }\n    if (m.type === 'attributes') {\n      console.log('Attr changed:', m.attributeName, m.target);\n    }\n  }\n});\n\nobserver.observe(target, {\n  childList: true,    // add/remove children\n  attributes: true,   // attribute changes\n  attributeFilter: ['class', 'data-id'],\n  subtree: true,      // watch descendants too\n  characterData: false\n});\n\n// Later — stop watching\nobserver.disconnect();\n```\n\nCallbacks are **microtasks** — batched after DOM change, before paint.",
    "whyUse": "React DevTools, Grammarly overlay, analytics on dynamic content, polyfills, syncing with non-React widgets.",
    "whenToUse": "**Third-party** injects DOM. **Contenteditable** sync. **Not** for your own React state — use React.",
    "steps": [
      {
        "title": "childList watch",
        "body": "appendChild triggers callback — log added nodes."
      },
      {
        "title": "attributes",
        "body": "classList.add triggers attribute mutation."
      },
      {
        "title": "subtree",
        "body": "Watch parent including nested changes."
      },
      {
        "title": "disconnect",
        "body": "Stop observer on SPA route change."
      },
      {
        "title": "Performance",
        "body": "Narrow subtree and filters — broad observe is expensive."
      }
    ],
    "example": "```javascript\nconst observer = new MutationObserver(() => {\n  syncToolbarWithSelection();\n});\n\nobserver.observe(document.body, {\n  childList: true,\n  subtree: true,\n});\n\nfunction onRouteChange() {\n  observer.disconnect();\n}\n```",
    "realWorld": "Browser extensions injecting UI. WYSIWYG editors. Lazy hydration detectors. A/B test tools watching DOM.",
    "commonMistakes": "1. **Observing entire document.body subtree** — performance hit\n2. **Forgetting disconnect** — memory leak on SPA navigation\n3. **Mutating DOM inside callback** — infinite loop risk\n4. **Using instead of framework state** — wrong tool for own components",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Mutation Observer by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Mutation Observer example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Mutation Observer: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Mutation Observer to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "MutationObserver detects…",
        "options": [
          "DOM tree changes",
          "HTTP requests",
          "CSS files on disk",
          "Git commits"
        ],
        "answer": 0
      },
      {
        "question": "subtree: true means…",
        "options": [
          "Watch descendant nodes too",
          "Delete tree",
          "Only attributes",
          "No callback"
        ],
        "answer": 0
      },
      {
        "question": "Stop observing with…",
        "options": [
          "observer.disconnect()",
          "delete DOM",
          "preventDefault",
          "localStorage.clear"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Mutation Observer</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Mutation Observer\nconsole.log(\"Mutation Observer — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "selection-range",
    "title": "Selection and Range",
    "track": "javascript",
    "level": "advanced",
    "order": 149,
    "estimatedMinutes": 30,
    "summary": "Selection APIs control highlighted text — window.getSelection() for page text, selectionStart/End for inputs, and Range for precise control.",
    "objectives": [
      "Read/write input selectionStart and selectionEnd",
      "Use window.getSelection() for page text",
      "Create Range objects for partial selections",
      "Build editor toolbar bold/insert features"
    ],
    "whatIs": "### Input / textarea\n\n```javascript\nconst input = document.querySelector('#code');\n\ninput.selectionStart; // caret start\ninput.selectionEnd;   // caret end\n\n// Select all\ninput.select();\n\n// Select characters 2–5\ninput.setSelectionRange(2, 5);\n\n// Insert at caret\nconst start = input.selectionStart;\nconst end = input.selectionEnd;\nconst val = input.value;\ninput.value = val.slice(0, start) + 'INSERT' + val.slice(end);\ninput.setSelectionRange(start + 6, start + 6);\n```\n\n### Page content\n\n```javascript\nconst sel = window.getSelection();\nconsole.log(sel.toString()); // highlighted text\n\nconst range = document.createRange();\nrange.selectNodeContents(document.querySelector('#para'));\nsel.removeAllRanges();\nsel.addRange(range);\n```",
    "whyUse": "Code editors, mention autocomplete (@user), rich text toolbars, copy selected text buttons.",
    "whenToUse": "**selectionStart/End** for inputs. **getSelection** for contenteditable and page copy. **Range** for complex selections.",
    "steps": [
      {
        "title": "Log selection",
        "body": "Select text in input — log start/end on mouseup."
      },
      {
        "title": "select()",
        "body": "Button selects all input text."
      },
      {
        "title": "setSelectionRange",
        "body": "Highlight substring programmatically."
      },
      {
        "title": "getSelection",
        "body": "Log selected text from paragraph."
      },
      {
        "title": "contenteditable",
        "body": "Same getSelection API — different DOM context."
      }
    ],
    "example": "```javascript\ncopyBtn.addEventListener('click', async () => {\n  const text = input.value.slice(\n    input.selectionStart,\n    input.selectionEnd\n  );\n  if (!text) return;\n  await navigator.clipboard.writeText(text);\n});\n```",
    "realWorld": "VS Code editor selections. Twitter compose @mentions. Google Docs formatting. Monaco editor API.",
    "commonMistakes": "1. **getSelection on input** — use selectionStart for inputs\n2. **Forgetting setSelectionRange after value change** — caret jumps to end\n3. **Selection lost on button mousedown** — preventDefault on mousedown of toolbar\n4. **Cross-browser Range quirks** — test contenteditable carefully",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Selection and Range by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Selection and Range example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Selection and Range: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Selection and Range to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "input selection uses…",
        "options": [
          "selectionStart/End",
          "getSelection only",
          "scrollY",
          "innerHTML"
        ],
        "answer": 0
      },
      {
        "question": "window.getSelection().toString() returns…",
        "options": [
          "Highlighted page text",
          "Input value always",
          "CSS",
          "URL"
        ],
        "answer": 0
      },
      {
        "question": "setSelectionRange sets…",
        "options": [
          "Caret/selection in input",
          "Window size",
          "Cookie",
          "fetch header"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Selection and Range</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Selection and Range\nconsole.log(\"Selection and Range — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "event-loop",
    "title": "Event Loop: Microtasks and Macrotasks",
    "track": "javascript",
    "level": "advanced",
    "order": 150,
    "estimatedMinutes": 45,
    "summary": "The event loop is how JavaScript runs async code on a single thread. This lesson explains call stack, task queue, microtasks, and why Promise.then runs before setTimeout(0).",
    "objectives": [
      "Explain call stack vs task queue",
      "Predict order of console.log, Promise, setTimeout",
      "Define microtasks vs macrotasks",
      "Explain why blocking the main thread freezes UI"
    ],
    "whatIs": "### Single-threaded async\n\nJavaScript has **one call stack** — one thing executes at a time. Async work waits in **queues**; the **event loop** moves tasks when stack is empty.\n\n```javascript\nconsole.log('1');\n\nsetTimeout(() => console.log('2'), 0);\n\nPromise.resolve().then(() => console.log('3'));\n\nconsole.log('4');\n// Output: 1, 4, 3, 2\n```\n\n**Why?**\n1. Sync: 1, 4\n2. **Microtasks** (Promise .then) run before next macrotask\n3. **Macrotask** (setTimeout) runs after\n\n### Main thread = UI thread (browser)\n\nLong sync loop blocks clicks and paint — **never block** the event loop.",
    "whyUse": "Debug 'why did this log first?' Interview essential. Understand UI jank. Reason about React batching and fetch timing.",
    "whenToUse": "**Interview prep.** **Debugging** async order bugs. **Performance** — chunk heavy work with setTimeout or requestIdleCallback.",
    "steps": [
      {
        "title": "Run classic 1-4-3-2",
        "body": "Predict before run — microtask beats setTimeout."
      },
      {
        "title": "Nested Promises",
        "body": "Promise inside .then — still microtask queue."
      },
      {
        "title": "setTimeout 0 vs Promise",
        "body": "0ms timeout is NOT immediate — after microtasks."
      },
      {
        "title": "Blocking demo",
        "body": "while loop 3s — page frozen. Never in production."
      },
      {
        "title": "Draw diagram",
        "body": "Stack | Microtask queue | Macrotask queue | Event loop arrow."
      }
    ],
    "example": "```javascript\nconsole.log('start');\n\nsetTimeout(() => console.log('timeout'), 0);\n\nPromise.resolve()\n  .then(() => console.log('promise 1'))\n  .then(() => console.log('promise 2'));\n\nconsole.log('end');\n// start, end, promise 1, promise 2, timeout\n```",
    "realWorld": "React 18 automatic batching. requestAnimationFrame before paint. Node.js event loop phases.",
    "commonMistakes": "1. **Thinking setTimeout(0) is instant**\n2. **Blocking main thread** with sync work\n3. **Infinite microtask chain** — starves macrotasks\n4. **Assuming parallel threads** for every async",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Event Loop: Microtasks and Macrotasks.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "Promise .then runs before setTimeout(0) because…",
        "options": [
          "Microtasks before macrotasks",
          "Promises faster CPU",
          "CSS",
          "HTML"
        ],
        "answer": 0
      },
      {
        "question": "Output 1,4,3,2 pattern means…",
        "options": [
          "Sync first, then microtasks, then macrotasks",
          "Random order",
          "Reverse only",
          "CSS order"
        ],
        "answer": 0
      },
      {
        "question": "Long sync loop on main thread…",
        "options": [
          "Improves UX",
          "Freezes browser UI",
          "Runs on GPU",
          "Only affects Node"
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
      "html": "<p id=\"out\">Event Loop: Microtasks and Macrotasks</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log('1');\nsetTimeout(() => console.log('4'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('2');\n// Order: 1, 2, 3, 4"
    }
  },
  {
    "slug": "popups-window-methods",
    "title": "Popups and Window Methods",
    "track": "javascript",
    "level": "advanced",
    "order": 151,
    "estimatedMinutes": 28,
    "summary": "window.open creates new browser windows or tabs — popup blockers and UX guidelines mean you should use them sparingly, usually only in direct response to user clicks.",
    "objectives": [
      "Open windows with window.open(url, target, features)",
      "Understand popup blocker rules",
      "Close with window.close() on windows you opened",
      "Prefer links and SPA routing over popups"
    ],
    "whatIs": "### window.open\n\n```javascript\n// Usually must be direct result of user click — else blocked\nbtn.addEventListener('click', () => {\n  const popup = window.open(\n    'https://example.com/oauth',\n    'oauth',\n    'width=500,height=600,noopener'\n  );\n\n  if (!popup) {\n    alert('Popup blocked — allow popups for this site');\n    return;\n  }\n});\n\n// Close window you opened (or window opened itself)\npopup.close();\nwindow.close(); // only works on script-opened windows\n```\n\n**noopener** — prevents new window accessing window.opener (security).\n**noreferrer** — also hides referrer.\n\n| target | Behavior |\n|--------|----------|\n| '_blank' | New tab/window |\n| named | Reuse window with that name |",
    "whyUse": "OAuth login flows, print preview, payment provider windows, legacy admin tools.",
    "whenToUse": "**OAuth** popup from click handler. **Avoid** for ads and unsolicited windows. **Prefer** same-tab navigation or modal.",
    "steps": [
      {
        "title": "Click-gated open",
        "body": "open from click — works. open from setTimeout — blocked."
      },
      {
        "title": "Check null",
        "body": "window.open returns null if blocked."
      },
      {
        "title": "noopener",
        "body": "Always use for external URLs — tabnabbing prevention."
      },
      {
        "title": "close()",
        "body": "OAuth callback page calls window.close()."
      },
      {
        "title": "Modern alt",
        "body": "Same-tab OAuth redirect flow more common today."
      }
    ],
    "example": "```javascript\nloginBtn.addEventListener('click', () => {\n  const w = window.open('/auth/google', 'oauth', 'width=480,height=640');\n  if (!w) {\n    // Fallback — same tab redirect\n    location.href = '/auth/google';\n  }\n});\n```",
    "realWorld": "Sign in with Google popup. PayPal checkout window. PDF print preview. Banks' 3D Secure flows.",
    "commonMistakes": "1. **open not from user gesture** — popup blocked\n2. **No noopener** — security vulnerability (tabnabbing)\n3. **Popup for normal navigation** — bad UX, blocked\n4. **close() on main tab** — ignored by browser",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Popups and Window Methods by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Popups and Window Methods example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Popups and Window Methods: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Popups and Window Methods to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Popups usually require…",
        "options": [
          "User click gesture",
          "Page scroll",
          "CSS load",
          "midnight"
        ],
        "answer": 0
      },
      {
        "question": "noopener prevents…",
        "options": [
          "New window accessing opener",
          "CSS",
          "JSON parse",
          "Images"
        ],
        "answer": 0
      },
      {
        "question": "window.open blocked returns…",
        "options": [
          "null",
          "true",
          "document",
          "throws always"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Popups and Window Methods</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Popups and Window Methods\nconsole.log(\"Popups and Window Methods — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "cross-window-communication",
    "title": "Cross-window Communication",
    "track": "javascript",
    "level": "advanced",
    "order": 152,
    "estimatedMinutes": 32,
    "summary": "postMessage is the safe way for windows and iframes to talk across origins — always verify event.origin before trusting data.",
    "objectives": [
      "Send messages with targetWindow.postMessage(data, origin)",
      "Listen with message event on window",
      "Validate event.origin and event.source",
      "Communicate with embedded iframe widgets"
    ],
    "whatIs": "### Parent ↔ iframe / popup\n\n```javascript\n// Parent sends to iframe\nconst iframe = document.querySelector('iframe');\niframe.contentWindow.postMessage(\n  { type: 'SET_THEME', theme: 'dark' },\n  'https://widget.example.com'  // target origin — NOT '*'\n);\n\n// Child iframe receives\nwindow.addEventListener('message', (event) => {\n  if (event.origin !== 'https://parent.example.com') return;\n  if (event.data?.type === 'SET_THEME') {\n    applyTheme(event.data.theme);\n  }\n});\n\n// Child replies to parent\nwindow.parent.postMessage({ type: 'READY' }, 'https://parent.example.com');\n```\n\n**structured clone** — postMessage copies objects (no functions).\n\n**target origin '\\*'** — any origin can receive — avoid for sensitive data.",
    "whyUse": "Stripe embed, YouTube iframe API, OAuth callback communication, micro-frontend shells.",
    "whenToUse": "**iframe widgets** from different domains. **Popup OAuth** notifying opener. **Never** skip origin check.",
    "steps": [
      {
        "title": "Basic postMessage",
        "body": "Parent/child log messages — same origin first."
      },
      {
        "title": "origin check",
        "body": "Reject messages from wrong event.origin."
      },
      {
        "title": "Specific target origin",
        "body": "Replace '*' with exact parent URL."
      },
      {
        "title": "Message schema",
        "body": "Use type field — switch on event.data.type."
      },
      {
        "title": "source check",
        "body": "Verify event.source is expected iframe window."
      }
    ],
    "example": "```javascript\nconst ALLOWED = 'https://app.devlearn.com';\n\nwindow.addEventListener('message', (e) => {\n  if (e.origin !== ALLOWED) return;\n  if (e.data?.type !== 'LESSON_COMPLETE') return;\n\n  markProgress(e.data.slug);\n});\n```",
    "realWorld": "CodePen embeds. Stripe Elements. Disqus comments iframe. VS Code web worker messaging (different API, same idea).",
    "commonMistakes": "1. **No origin validation** — XSS via malicious iframe\n2. **targetOrigin '*'** — data leak to any embedder\n3. **Trusting event.data without schema** — prototype pollution risks\n4. **Confusing with WebSocket** — postMessage is same-browser windows only",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Cross-window Communication by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Cross-window Communication example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Cross-window Communication: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Cross-window Communication to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Always verify…",
        "options": [
          "event.origin",
          "event.type CSS",
          "scrollY",
          "innerHTML"
        ],
        "answer": 0
      },
      {
        "question": "postMessage target origin '*' …",
        "options": [
          "Safest option",
          "Allows any receiver — risky",
          "Required always",
          "Blocks message"
        ],
        "answer": 1
      },
      {
        "question": "iframe.contentWindow.postMessage sends…",
        "options": [
          "Message into iframe",
          "HTTP request",
          "CSS file",
          "Cookie"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Cross-window Communication</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Cross-window Communication\nconsole.log(\"Cross-window Communication — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "clickjacking",
    "title": "The Clickjacking Attack",
    "track": "javascript",
    "level": "advanced",
    "order": 153,
    "estimatedMinutes": 26,
    "summary": "Clickjacking tricks users into clicking invisible overlays — attackers embed your site in a transparent iframe. Defend with X-Frame-Options and CSP frame-ancestors.",
    "objectives": [
      "Explain the transparent iframe overlay attack",
      "Set X-Frame-Options DENY or SAMEORIGIN",
      "Use CSP frame-ancestors directive",
      "Know why sensitive actions need frame busting"
    ],
    "whatIs": "### The attack\n\n1. Attacker embeds **your bank site** in invisible iframe\n2. Places fake \"Win prize!\" button **exactly over** your \"Transfer\" button\n3. User thinks they click prize — actually confirms bank transfer\n\n```html\n<!-- Attacker page -->\n<iframe src=\"https://bank.com/transfer\" style=\"opacity:0; position:absolute\"></iframe>\n<button style=\"position:absolute; top:200px\">Click for free iPhone!</button>\n```\n\n### Defenses (server headers)\n\n```http\nX-Frame-Options: DENY\n# or allow same site only:\nX-Frame-Options: SAMEORIGIN\n\nContent-Security-Policy: frame-ancestors 'self'\n# or block all embedding:\nContent-Security-Policy: frame-ancestors 'none'\n```\n\n**frame-ancestors** (CSP) is modern replacement — more flexible than X-Frame-Options.\n\nClient-side `if (top !== self) top.location = self.location` — weak alone; headers are real fix.",
    "whyUse": "Security requirement for login, payment, account settings. Compliance and user trust.",
    "whenToUse": "**DENY/frame-ancestors 'none'** for sensitive apps. **SAMEORIGIN** if you embed own pages. **Allowlist** specific partners in CSP.",
    "steps": [
      {
        "title": "Understand overlay",
        "body": "Diagram invisible iframe + decoy button."
      },
      {
        "title": "X-Frame-Options",
        "body": "Set on server — browser refuses to render in iframe."
      },
      {
        "title": "CSP frame-ancestors",
        "body": "Prefer over XFO for fine-grained control."
      },
      {
        "title": "Test embed",
        "body": "Try iframe your app — should be blocked with headers."
      },
      {
        "title": "Legitimate embeds",
        "body": "YouTube needs embed — uses allowlist CSP."
      }
    ],
    "example": "```http\n# Next.js / Express response headers\nContent-Security-Policy: frame-ancestors 'self' https://trusted-partner.com;\nX-Frame-Options: SAMEORIGIN\n```",
    "realWorld": "Every major bank. Google Login. Facebook Like button embed policies. OWASP Top 10 client-side risks.",
    "commonMistakes": "1. **JS-only frame busting** — attacker disables with sandbox tricks\n2. **SAMEORIGIN on multi-subdomain** — a.evil.com embeds b.evil.com\n3. **Forgetting admin panels** — high value targets\n4. **Conflicting XFO and CSP** — know which browser prefers",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for The Clickjacking Attack.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "Clickjacking uses…",
        "options": [
          "Invisible iframe overlay",
          "SQL injection",
          "CSS colors only",
          "Git merge"
        ],
        "answer": 0
      },
      {
        "question": "X-Frame-Options: DENY…",
        "options": [
          "Blocks all framing",
          "Allows any site",
          "Loads faster",
          "Enables cookies"
        ],
        "answer": 0
      },
      {
        "question": "frame-ancestors is in…",
        "options": [
          "Content-Security-Policy",
          "package.json",
          "CSS file",
          "robots.txt"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">The Clickjacking Attack</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// The Clickjacking Attack\nconsole.log(\"The Clickjacking Attack — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "arraybuffer",
    "title": "ArrayBuffer and Binary Arrays",
    "track": "javascript",
    "level": "advanced",
    "order": 154,
    "estimatedMinutes": 32,
    "summary": "ArrayBuffer is raw binary memory in JavaScript — typed arrays like Uint8Array are views into that buffer for files, images, WebGL, and network protocols.",
    "objectives": [
      "Create ArrayBuffer with byte length",
      "Use Uint8Array and other typed views",
      "Share one buffer across multiple views",
      "Understand byteLength vs view length"
    ],
    "whatIs": "### Raw bytes\n\n```javascript\nconst buffer = new ArrayBuffer(8); // 8 bytes raw memory\nconsole.log(buffer.byteLength);    // 8\n\nconst bytes = new Uint8Array(buffer);\nbytes[0] = 255;\nbytes[1] = 72; // ASCII 'H'\n\nconst floats = new Float32Array(buffer); // shares same memory — careful!\nconsole.log(bytes[0]); // may change if float view writes\n\n// Copy buffer\nconst copy = buffer.slice(0, 4); // new ArrayBuffer, copies bytes\n```\n\n| Typed array | Bytes per element |\n|-------------|-------------------|\n| Uint8Array | 1 |\n| Uint16Array | 2 |\n| Uint32Array | 4 |\n| Float32Array | 4 |\n| Float64Array | 8 |\n\n**ArrayBuffer** — opaque container. **Typed arrays** — lenses to read/write numbers.",
    "whyUse": "File parsing, image pixels, WebGL vertices, WebSocket binary frames, crypto APIs.",
    "whenToUse": "**Uint8Array** for byte streams. **Float32Array** for 3D math. **DataView** for mixed-endian manual reads.",
    "steps": [
      {
        "title": "Allocate buffer",
        "body": "new ArrayBuffer(16), log byteLength."
      },
      {
        "title": "Uint8Array view",
        "body": "Write bytes 0–255, read back."
      },
      {
        "title": "Shared memory",
        "body": "Two views on same buffer — writes visible to both."
      },
      {
        "title": "slice copy",
        "body": "buffer.slice — independent copy."
      },
      {
        "title": "From fetch",
        "body": "await res.arrayBuffer() — network bytes."
      }
    ],
    "example": "```javascript\nasync function sha256File(file) {\n  const buffer = await file.arrayBuffer();\n  const hash = await crypto.subtle.digest('SHA-256', buffer);\n  return new Uint8Array(hash);\n}\n```",
    "realWorld": "Canvas image data. PDF.js rendering. Socket.io binary. WASM linear memory.",
    "commonMistakes": "1. **Confusing length** — Uint8Array.length is elements, not bytes (unless 1 byte each)\n2. **Overlapping views with different types** — aliasing bugs\n3. **Treating buffer as array** — not iterable without view\n4. **Huge allocations** — crash tab; stream large files",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for ArrayBuffer and Binary Arrays.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "ArrayBuffer stores…",
        "options": [
          "Raw binary bytes",
          "DOM nodes",
          "CSS rules",
          "JSON only"
        ],
        "answer": 0
      },
      {
        "question": "Uint8Array element size…",
        "options": [
          "1 byte",
          "4 bytes always",
          "8 bytes always",
          "0 bytes"
        ],
        "answer": 0
      },
      {
        "question": "buffer.slice creates…",
        "options": [
          "Copy of byte range",
          "CSS class",
          "Promise",
          "DOM element"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">ArrayBuffer and Binary Arrays</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// ArrayBuffer and Binary Arrays\nconsole.log(\"ArrayBuffer and Binary Arrays — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "textencoder-decoder",
    "title": "TextDecoder and TextEncoder",
    "track": "javascript",
    "level": "advanced",
    "order": 155,
    "estimatedMinutes": 28,
    "summary": "TextEncoder and TextDecoder convert between JavaScript strings and UTF-8 bytes — the bridge between text and ArrayBuffer in fetch, crypto, and WebSockets.",
    "objectives": [
      "Encode strings with TextEncoder.encode()",
      "Decode bytes with TextDecoder.decode()",
      "Handle UTF-8 in binary protocols",
      "Combine with Uint8Array for file text"
    ],
    "whatIs": "```javascript\nconst encoder = new TextEncoder();\nconst decoder = new TextDecoder(); // default utf-8\n\nconst bytes = encoder.encode('Hello 🌍');\nconsole.log(bytes); // Uint8Array — UTF-8 bytes\n\nconst back = decoder.decode(bytes);\nconsole.log(back); // 'Hello 🌍'\n\n// Partial decode from buffer\nconst buffer = new ArrayBuffer(10);\nconst view = new Uint8Array(buffer);\nview.set(encoder.encode('Hi'));\ndecoder.decode(view); // 'Hi'\n```\n\n**encode()** returns **Uint8Array** (not ArrayBuffer directly).\n**decode()** accepts Uint8Array or ArrayBuffer.\n\n```javascript\n// Streaming decode (large chunks)\nconst dec = new TextDecoder();\ndec.decode(chunk1, { stream: true });\ndec.decode(chunk2, { stream: true });\ndec.decode(chunk3); // flush\n```",
    "whyUse": "WebSocket text frames as bytes, crypto sign/verify on strings, custom binary file formats with text headers.",
    "whenToUse": "**TextEncoder** before sending string as binary. **TextDecoder** after reading bytes. **FileReader** alternative for files (see file-filereader).",
    "steps": [
      {
        "title": "Round trip",
        "body": "encode string, decode bytes, compare."
      },
      {
        "title": "Emoji bytes",
        "body": "Log byte length — emoji is multi-byte UTF-8."
      },
      {
        "title": "decode fetch",
        "body": "res.arrayBuffer() then decoder.decode."
      },
      {
        "title": "stream option",
        "body": "Multi-chunk decode with stream: true."
      },
      {
        "title": "Encoding label",
        "body": "new TextDecoder('utf-8') — others rarely needed."
      }
    ],
    "example": "```javascript\nasync function postJsonAsUtf8(url, obj) {\n  const body = new TextEncoder().encode(JSON.stringify(obj));\n  await fetch(url, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body,\n  });\n}\n```",
    "realWorld": "WebSocket protocols. WASM string passing. Node Buffer similar role. gRPC-web binary headers.",
    "commonMistakes": "1. **Assuming 1 char = 1 byte** — UTF-8 multi-byte\n2. **Forgetting encode returns Uint8Array** — not ArrayBuffer\n3. **Wrong encoding** — legacy Latin1 vs UTF-8 mojibake\n4. **Using for huge files** — stream with decode stream option",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand TextDecoder and TextEncoder by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the TextDecoder and TextEncoder example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to TextDecoder and TextEncoder: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain TextDecoder and TextEncoder to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "TextEncoder.encode returns…",
        "options": [
          "Uint8Array",
          "String",
          "DOM node",
          "Promise"
        ],
        "answer": 0
      },
      {
        "question": "Default TextDecoder encoding…",
        "options": [
          "UTF-8",
          "ASCII only",
          "Base64",
          "JSON"
        ],
        "answer": 0
      },
      {
        "question": "Emoji in UTF-8 uses…",
        "options": [
          "Multiple bytes",
          "Always 1 byte",
          "No bytes",
          "CSS"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">TextDecoder and TextEncoder</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const enc = new TextEncoder();\nconst bytes = enc.encode('Hello');\nconsole.log(bytes);"
    }
  },
  {
    "slug": "blob",
    "title": "Blob",
    "track": "javascript",
    "level": "advanced",
    "order": 156,
    "estimatedMinutes": 30,
    "summary": "Blob (Binary Large Object) represents immutable file-like data in memory — combine with URL.createObjectURL for previews and FormData for uploads.",
    "objectives": [
      "Create Blob from strings or typed arrays",
      "Set MIME type in options",
      "Generate object URLs for download/preview",
      "Revoke URLs to free memory"
    ],
    "whatIs": "```javascript\nconst blob = new Blob(['Hello, ', 'world!'], { type: 'text/plain' });\nconsole.log(blob.size);  // bytes\nconsole.log(blob.type);  // 'text/plain'\n\nconst jsonBlob = new Blob(\n  [JSON.stringify({ ok: true })],\n  { type: 'application/json' }\n);\n\n// Preview in browser\nconst url = URL.createObjectURL(blob);\nimg.src = url;           // if image blob\na.href = url;              // download link\na.download = 'notes.txt';\n\n// Cleanup — important!\nURL.revokeObjectURL(url);\n```\n\n**Blob is immutable** — create new Blob to change content.\n\n```javascript\nconst part1 = new Blob(['abc']);\nconst part2 = new Blob(['def']);\nconst combined = new Blob([part1, part2]);\n```",
    "whyUse": "Client-generated PDFs, image thumbnails, download export, upload without real file picker.",
    "whenToUse": "**createObjectURL** for img/video src. **FormData.append** with Blob for upload. **slice()** for chunks.",
    "steps": [
      {
        "title": "Create text blob",
        "body": "Log size and type."
      },
      {
        "title": "Object URL",
        "body": "Download link with createObjectURL."
      },
      {
        "title": "revokeObjectURL",
        "body": "Revoke after load — prevent memory leak."
      },
      {
        "title": "Image blob",
        "body": "Canvas toBlob — preview with object URL."
      },
      {
        "title": "fetch blob",
        "body": "await res.blob() — binary response."
      }
    ],
    "example": "```javascript\nfunction downloadText(filename, text) {\n  const blob = new Blob([text], { type: 'text/plain' });\n  const url = URL.createObjectURL(blob);\n  const a = document.createElement('a');\n  a.href = url;\n  a.download = filename;\n  a.click();\n  URL.revokeObjectURL(url);\n}\n```",
    "realWorld": "Figma export. Screenshot download. Client-side CSV export. Zoom video blobs.",
    "commonMistakes": "1. **Never revokeObjectURL** — memory leak in long SPAs\n2. **Wrong MIME type** — browser mishandles file\n3. **Huge blob in memory** — use streams for large files\n4. **Mutating blob** — impossible; create new one",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Blob by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Blob example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Blob: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Blob to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "URL.createObjectURL(blob) gives…",
        "options": [
          "Temporary URL for blob data",
          "Permanent CDN URL",
          "CSS class",
          "HTTP header"
        ],
        "answer": 0
      },
      {
        "question": "revokeObjectURL is needed to…",
        "options": [
          "Free memory",
          "Delete DOM",
          "Parse JSON",
          "Submit form"
        ],
        "answer": 0
      },
      {
        "question": "Blob type option sets…",
        "options": [
          "MIME type",
          "CSS color",
          "Tab title",
          "Git branch"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Blob</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Blob\nconsole.log(\"Blob — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "file-filereader",
    "title": "File and FileReader",
    "track": "javascript",
    "level": "advanced",
    "order": 157,
    "estimatedMinutes": 32,
    "summary": "File extends Blob with name and metadata — FileReader reads file contents as text, data URL, or ArrayBuffer from input[type=file] or drag-and-drop.",
    "objectives": [
      "Get File objects from input.files or dataTransfer",
      "Read text with readAsText",
      "Read binary with readAsArrayBuffer",
      "Show image preview with readAsDataURL"
    ],
    "whatIs": "### File from input\n\n```html\n<input type=\"file\" id=\"pick\" accept=\"image/*\">\n```\n\n```javascript\npick.addEventListener('change', (e) => {\n  const file = e.target.files[0];\n  if (!file) return;\n  console.log(file.name, file.size, file.type);\n});\n\nconst reader = new FileReader();\n\nreader.addEventListener('load', () => {\n  console.log(reader.result); // depends on read method\n});\n\nreader.addEventListener('error', () => {\n  console.error(reader.error);\n});\n\nreader.readAsText(file);           // string\nreader.readAsDataURL(file);        // base64 data: URL — image preview\nreader.readAsArrayBuffer(file);    // ArrayBuffer — binary parse\n```\n\n**Modern alternative:** `await file.text()`, `await file.arrayBuffer()` — Promise-based, simpler.\n\n```javascript\nconst text = await file.text();\nconst buffer = await file.arrayBuffer();\n```",
    "whyUse": "Avatar upload preview, CSV import, local image editing before upload, client-side validation.",
    "whenToUse": "**readAsDataURL** image preview. **readAsText** config/CSV. **arrayBuffer/text()** for crypto or parsing.",
    "steps": [
      {
        "title": "input change",
        "body": "Log file name, size, type from files[0]."
      },
      {
        "title": "readAsText",
        "body": "Display .txt contents in pre."
      },
      {
        "title": "readAsDataURL",
        "body": "Set img.src for image preview."
      },
      {
        "title": "file.text()",
        "body": "Modern async read — compare to FileReader."
      },
      {
        "title": "Validate size",
        "body": "Reject file.size > 5MB before read."
      }
    ],
    "example": "```javascript\ninput.addEventListener('change', async (e) => {\n  const file = e.target.files?.[0];\n  if (!file || !file.type.startsWith('image/')) return;\n  if (file.size > 5 * 1024 * 1024) {\n    alert('Max 5MB');\n    return;\n  }\n  const dataUrl = await new Promise((res, rej) => {\n    const r = new FileReader();\n    r.onload = () => res(r.result);\n    r.onerror = rej;\n    r.readAsDataURL(file);\n  });\n  preview.src = dataUrl;\n});\n```",
    "realWorld": "Profile photo upload. Gmail attachments preview. Excel CSV import in browser. Instagram filter before upload.",
    "commonMistakes": "1. **Reading before file selected** — files[0] undefined\n2. **Huge file readAsDataURL** — doubles size in memory; use object URL\n3. **No size/type validation** — server must validate too\n4. **Sync expecting reader.result** — async; wait for load event",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand File and FileReader by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the File and FileReader example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to File and FileReader: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain File and FileReader to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "File object adds to Blob…",
        "options": [
          "name and lastModified",
          "CSS classes",
          "DOM parent",
          "HTTP status"
        ],
        "answer": 0
      },
      {
        "question": "readAsDataURL result is…",
        "options": [
          "Base64 data URL string",
          "ArrayBuffer always",
          "JSON",
          "undefined"
        ],
        "answer": 0
      },
      {
        "question": "Modern Promise read for text…",
        "options": [
          "file.text()",
          "file.json()",
          "file.css()",
          "file.dom()"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">File and FileReader</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// File and FileReader\nconsole.log(\"File and FileReader — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "fetch-api-deep",
    "title": "Fetch API",
    "track": "javascript",
    "level": "intermediate",
    "order": 158,
    "estimatedMinutes": 42,
    "summary": "fetch is the modern browser API for HTTP requests. This lesson covers GET/POST, JSON, error handling, and the patterns every React data layer builds on.",
    "objectives": [
      "Make GET request with fetch and parse JSON",
      "Check res.ok before treating response as success",
      "Handle errors with try/catch",
      "Send POST with JSON body and headers"
    ],
    "whatIs": "```javascript\nasync function loadTodos() {\n  try {\n    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');\n\n    if (!res.ok) {\n      throw new Error('HTTP ' + res.status);\n    }\n\n    const todo = await res.json();\n    console.log(todo.title);\n    return todo;\n  } catch (err) {\n    console.error('Fetch failed:', err.message);\n    return null;\n  }\n}\n```\n\n### Critical facts\n\n1. **fetch only rejects on network failure** — 404/500 return resolved Response with ok: false\n2. **await res.json()** — second async step for body\n3. **POST** needs method + headers + body\n\n```javascript\nawait fetch('/api/users', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ name: 'Alice' }),\n});\n```",
    "whyUse": "Load users, posts, weather, products. Replace XMLHttpRequest. Foundation of TanStack Query queryFn.",
    "whenToUse": "**fetch** REST JSON APIs. **credentials: 'include'** for cookies. **AbortController** to cancel (advanced lesson).",
    "steps": [
      {
        "title": "GET + json",
        "body": "Fetch public API in Live Demo, log one field."
      },
      {
        "title": "Check res.ok",
        "body": "Fetch bad URL path — handle 404."
      },
      {
        "title": "try/catch",
        "body": "Network offline — catch error."
      },
      {
        "title": "POST shape",
        "body": "method, headers, JSON.stringify body."
      },
      {
        "title": "Render to DOM",
        "body": "fetch → json → createElement list items."
      }
    ],
    "example": "```javascript\nasync function renderUsers() {\n  const res = await fetch('https://jsonplaceholder.typicode.com/users');\n  if (!res.ok) throw new Error('Failed');\n  const users = await res.json();\n  const list = document.querySelector('#list');\n  list.innerHTML = users.slice(0, 5).map(u =>\n    '<li>' + u.name + '</li>'\n  ).join('');\n}\n```",
    "realWorld": "Every SPA data load. GitHub API. Weather apps. Supabase/Firebase client SDKs wrap similar HTTP.",
    "commonMistakes": "1. **No res.ok check** — treat 500 as success\n2. **Forgetting await on json()**\n3. **CORS errors** — server config, not fetch bug\n4. **No loading/error UI** — user sees blank forever",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Fetch API by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Fetch API example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Fetch API: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Fetch API to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "fetch on 404…",
        "options": [
          "Throws automatically",
          "Resolves with ok: false",
          "Returns null",
          "Crashes tab"
        ],
        "answer": 1
      },
      {
        "question": "await res.json() returns…",
        "options": [
          "Response object",
          "Parsed JavaScript object",
          "CSS",
          "string only always"
        ],
        "answer": 1
      },
      {
        "question": "POST JSON needs header…",
        "options": [
          "Content-Type: application/json",
          "Content-Type: text/css",
          "No headers",
          "Authorization only always"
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
    "playground": "html",
    "starterCode": {
      "html": "<p id=\"out\">Fetch API</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "fetch('https://jsonplaceholder.typicode.com/todos/1')\n  .then(r => r.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));"
    }
  },
  {
    "slug": "formdata",
    "title": "FormData",
    "track": "javascript",
    "level": "intermediate",
    "order": 159,
    "estimatedMinutes": 34,
    "summary": "FormData collects form fields and files into a body you can POST with fetch — no manual string building. This lesson covers building FormData from forms, appending fields, and uploading files.",
    "objectives": [
      "Create FormData from a form element or manually with append",
      "POST multipart data with fetch and FormData body",
      "Read file inputs and append File objects",
      "Know when FormData beats JSON.stringify"
    ],
    "whatIs": "**FormData** is a key-value container for sending form fields and files over HTTP.\n\n```javascript\n// From an existing <form>\nconst form = document.querySelector('#upload-form');\nform.addEventListener('submit', async (e) => {\n  e.preventDefault();\n  const data = new FormData(e.target);\n  console.log(data.get('email')); // field named email\n\n  const res = await fetch('/api/upload', {\n    method: 'POST',\n    body: data, // browser sets Content-Type with boundary\n  });\n});\n```\n\n### Manual FormData\n\n```javascript\nconst fd = new FormData();\nfd.append('name', 'Alice');\nfd.append('avatar', fileInput.files[0]); // File from <input type=\"file\">\n\nfor (const [key, value] of fd.entries()) {\n  console.log(key, value);\n}\n```\n\n**Do not** set `Content-Type: application/json` when body is FormData — the browser adds the correct multipart boundary.",
    "whyUse": "File uploads, profile images, contact forms with attachments. Matches how HTML forms work natively.",
    "whenToUse": "**FormData** when sending files or mixed field types. **JSON** for pure API payloads without files.",
    "steps": [
      {
        "title": "Form → FormData",
        "body": "new FormData(form) auto-collects named inputs."
      },
      {
        "title": "append fields",
        "body": "fd.append('key', value) — strings, Blobs, Files."
      },
      {
        "title": "fetch POST",
        "body": "body: fd, no manual Content-Type header."
      },
      {
        "title": "File input",
        "body": "input.files[0] is a File object — append it."
      },
      {
        "title": "Debug entries",
        "body": "Loop fd.entries() to verify before send."
      }
    ],
    "example": "```javascript\nasync function uploadAvatar(file) {\n  const fd = new FormData();\n  fd.append('avatar', file);\n  fd.append('userId', '42');\n\n  const res = await fetch('/api/avatar', { method: 'POST', body: fd });\n  if (!res.ok) throw new Error('Upload failed');\n  return res.json();\n}\n```",
    "realWorld": "Instagram photo upload. Job application PDFs. Any multipart POST in Rails, Express, or Django backends.",
    "commonMistakes": "1. **JSON.stringify FormData** — wrong; pass FormData directly\n2. **Setting Content-Type manually** — breaks multipart boundary\n3. **Forgetting name on inputs** — FormData skips unnamed fields\n4. **Empty file input** — check files.length before append",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for FormData.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "FormData body with fetch should…",
        "options": [
          "Use JSON.stringify",
          "Be passed directly as body",
          "Use GET only",
          "Set text/css header"
        ],
        "answer": 1
      },
      {
        "question": "fd.append accepts…",
        "options": [
          "Only strings",
          "Strings, Blobs, and Files",
          "Only numbers",
          "CSS classes"
        ],
        "answer": 1
      },
      {
        "question": "new FormData(form) collects…",
        "options": [
          "Only buttons",
          "Named form fields",
          "CSS rules",
          "Git commits"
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
      "html": "<p id=\"out\">FormData</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// FormData\nconsole.log(\"FormData — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "fetch-download-progress",
    "title": "Fetch: Download Progress",
    "track": "javascript",
    "level": "advanced",
    "order": 160,
    "estimatedMinutes": 32,
    "summary": "fetch does not expose download progress on response.json() — you must read the body as a ReadableStream and count bytes. This lesson shows how to build a progress bar for large downloads.",
    "objectives": [
      "Read response.body as a ReadableStream",
      "Track bytes received vs Content-Length header",
      "Update UI with percentage during download",
      "Handle missing Content-Length gracefully"
    ],
    "whatIs": "**fetch** resolves when headers arrive — not when the full body downloads. For progress, stream the body:\n\n```javascript\nasync function fetchWithProgress(url, onProgress) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n\n  const total = Number(res.headers.get('Content-Length')) || 0;\n  const reader = res.body.getReader();\n  const chunks = [];\n  let received = 0;\n\n  while (true) {\n    const { done, value } = await reader.read();\n    if (done) break;\n    chunks.push(value);\n    received += value.length;\n    if (total) onProgress(Math.round((received / total) * 100));\n  }\n\n  const blob = new Blob(chunks);\n  return blob;\n}\n```\n\n| Step | What happens |\n|------|--------------|\n| fetch(url) | Headers arrive — status known |\n| res.body.getReader() | Stream chunks as they download |\n| reader.read() | Each chunk is Uint8Array bytes |\n\n**Upload progress** is harder — fetch has no built-in upload progress; XMLHttpRequest still wins for that.",
    "whyUse": "Large file downloads, video assets, export CSVs — users need feedback that something is happening.",
    "whenToUse": "**Stream + byte count** for download progress. **response.json()** when file is small and progress unnecessary.",
    "steps": [
      {
        "title": "Check Content-Length",
        "body": "res.headers.get('Content-Length') — may be missing on chunked encoding."
      },
      {
        "title": "getReader",
        "body": "res.body.getReader() returns stream reader."
      },
      {
        "title": "read loop",
        "body": "Accumulate chunks until done: true."
      },
      {
        "title": "Calculate %",
        "body": "received / total * 100 — cap at 100."
      },
      {
        "title": "Assemble Blob",
        "body": "new Blob(chunks) for binary or text decode."
      }
    ],
    "example": "```javascript\nconst bar = document.querySelector('#progress');\nawait fetchWithProgress('/api/export.csv', (pct) => {\n  bar.style.width = pct + '%';\n  bar.textContent = pct + '%';\n});\n```",
    "realWorld": "npm package download UIs. Video streaming buffers. Dashboard export buttons with spinners.",
    "commonMistakes": "1. **Expecting progress from res.json()** — body consumed in one shot\n2. **Assuming Content-Length always exists** — show indeterminate bar if missing\n3. **Not handling stream errors** — wrap read loop in try/catch\n4. **Memory on huge files** — consider writing chunks to disk APIs instead of holding all",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Fetch: Download Progress by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Fetch: Download Progress example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Fetch: Download Progress: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Fetch: Download Progress to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Download progress requires reading…",
        "options": [
          "response.json() only",
          "response.body as a stream",
          "document.cookie",
          "localStorage"
        ],
        "answer": 1
      },
      {
        "question": "Content-Length header gives…",
        "options": [
          "CSS color",
          "Total bytes expected",
          "Git branch",
          "DOM tree"
        ],
        "answer": 1
      },
      {
        "question": "reader.read() returns chunks as…",
        "options": [
          "Strings always",
          "Uint8Array in value",
          "Promises only",
          "CSS rules"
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
      "html": "<p id=\"out\">Fetch: Download Progress</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Fetch: Download Progress\nconsole.log(\"Fetch: Download Progress — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "fetch-abort",
    "title": "Fetch: Abort",
    "track": "javascript",
    "level": "advanced",
    "order": 161,
    "estimatedMinutes": 30,
    "summary": "AbortController lets you cancel an in-flight fetch — essential for search-as-you-type, route changes, and timeout guards. This lesson wires signal through fetch and handles AbortError.",
    "objectives": [
      "Create AbortController and pass signal to fetch",
      "Call controller.abort() to cancel the request",
      "Catch AbortError separately from network errors",
      "Reuse pattern for timeouts and component unmount"
    ],
    "whatIs": "**AbortController** provides a `signal` that tells fetch to stop:\n\n```javascript\nconst controller = new AbortController();\n\nfetch('/api/search?q=react', { signal: controller.signal })\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => {\n    if (err.name === 'AbortError') {\n      console.log('Request cancelled — expected');\n    } else {\n      console.error(err);\n    }\n  });\n\n// Cancel anytime — user typed new query, navigated away\ncontroller.abort();\n```\n\n### Timeout pattern\n\n```javascript\nconst controller = new AbortController();\nconst timeout = setTimeout(() => controller.abort(), 5000);\n\ntry {\n  const res = await fetch(url, { signal: controller.signal });\n  clearTimeout(timeout);\n} catch (err) {\n  if (err.name === 'AbortError') throw new Error('Timed out');\n  throw err;\n}\n```\n\nOne controller aborts all fetches sharing its signal.",
    "whyUse": "Prevent stale search results. Cancel on React useEffect cleanup. Avoid race conditions when fast user clicks.",
    "whenToUse": "**AbortController** every time a component starts fetch that might outlive the component. **New controller** per request for independent cancel.",
    "steps": [
      {
        "title": "Create controller",
        "body": "const c = new AbortController() per request."
      },
      {
        "title": "Pass signal",
        "body": "fetch(url, { signal: c.signal })."
      },
      {
        "title": "abort()",
        "body": "c.abort() — fetch rejects with AbortError."
      },
      {
        "title": "Filter AbortError",
        "body": "Don't show error toast for intentional cancel."
      },
      {
        "title": "Cleanup",
        "body": "React: return () => controller.abort() from useEffect."
      }
    ],
    "example": "```javascript\nlet searchController = null;\n\nasync function search(q) {\n  searchController?.abort();\n  searchController = new AbortController();\n\n  const res = await fetch('/api/search?q=' + encodeURIComponent(q), {\n    signal: searchController.signal,\n  });\n  return res.json();\n}\n```",
    "realWorld": "GitHub typeahead. Google Maps pan cancel. TanStack Query cancels via AbortSignal internally.",
    "commonMistakes": "1. **Treating AbortError as failure** — often expected\n2. **Reusing aborted controller** — create fresh one per fetch\n3. **No abort on unmount** — setState on unmounted component warning\n4. **Forgetting clearTimeout** — timeout fires after success",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Fetch: Abort by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Fetch: Abort example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Fetch: Abort: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Fetch: Abort to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "AbortController signal is passed via…",
        "options": [
          "headers only",
          "fetch options signal",
          "JSON body",
          "CSS class"
        ],
        "answer": 1
      },
      {
        "question": "controller.abort() causes fetch to…",
        "options": [
          "Return null silently",
          "Reject with AbortError",
          "Retry forever",
          "Parse JSON"
        ],
        "answer": 1
      },
      {
        "question": "AbortError usually means…",
        "options": [
          "Server 500",
          "Request was cancelled",
          "Invalid CSS",
          "Syntax error"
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
      "html": "<p id=\"out\">Fetch: Abort</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const controller = new AbortController();\n// fetch(url, { signal: controller.signal });\ncontroller.abort();"
    }
  },
  {
    "slug": "fetch-cross-origin",
    "title": "Fetch: Cross-Origin Requests",
    "track": "javascript",
    "level": "advanced",
    "order": 162,
    "estimatedMinutes": 34,
    "summary": "Browsers block JavaScript from reading cross-origin responses unless the server allows it via CORS headers. This lesson explains same-origin, preflight, and how to debug CORS errors.",
    "objectives": [
      "Define same-origin vs cross-origin",
      "Explain Access-Control-Allow-Origin response header",
      "Recognize preflight OPTIONS for non-simple requests",
      "Distinguish CORS errors from server 404/500"
    ],
    "whatIs": "**Same origin** = same protocol + host + port.\n\n`https://app.com` fetching `https://api.app.com` = **cross-origin**.\n\nBrowser allows the request but **blocks JS from reading the response** unless server sends:\n\n```\nAccess-Control-Allow-Origin: https://app.com\n```\n\n(or `*` for public APIs — not with credentials)\n\n```javascript\n// Simple GET to public API — often works\nconst res = await fetch('https://api.example.com/data');\nconst data = await res.json();\n\n// With cookies — needs server CORS + credentials\nawait fetch('https://api.example.com/me', {\n  credentials: 'include',\n});\n```\n\n### Preflight\n\nNon-simple requests (custom headers, PUT, JSON Content-Type) trigger **OPTIONS** preflight first. Server must respond with Allow-Methods and Allow-Headers.\n\n**CORS is browser security** — curl/Postman are not restricted. Fix on **server**, not by disabling browser security.",
    "whyUse": "Every SPA calling a separate API domain hits CORS. Misunderstanding it wastes hours blaming fetch.",
    "whenToUse": "**Configure server CORS** for cross-origin APIs. **Same-origin proxy** in dev (Vite/Next rewrites). **Never** fix production CORS only in client.",
    "steps": [
      {
        "title": "Read error",
        "body": "Console: 'blocked by CORS policy' — response may still exist but JS can't read it."
      },
      {
        "title": "Check Network tab",
        "body": "See OPTIONS preflight and response headers."
      },
      {
        "title": "Allow-Origin",
        "body": "Server must echo your origin or use *."
      },
      {
        "title": "Credentials",
        "body": "credentials: 'include' requires specific origin, not *."
      },
      {
        "title": "Dev proxy",
        "body": "Proxy /api → backend so browser sees same origin."
      }
    ],
    "example": "```javascript\n// Express server side (you configure this, not fetch)\n// res.setHeader('Access-Control-Allow-Origin', 'https://myapp.com');\n// res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');\n```",
    "realWorld": "Stripe API from browser needs publishable key + CORS. Internal microservices behind API gateway. Supabase/Vercel handle CORS for you.",
    "commonMistakes": "1. **Thinking fetch is broken** — server missing CORS headers\n2. **Allow-Origin: * with credentials** — browser rejects\n3. **Fixing only in frontend** — impossible for real CORS\n4. **Ignoring preflight** — OPTIONS must succeed",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Fetch: Cross-Origin Requests by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Fetch: Cross-Origin Requests example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Fetch: Cross-Origin Requests: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Fetch: Cross-Origin Requests to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "CORS is enforced by…",
        "options": [
          "The browser",
          "JSON.parse",
          "CSS",
          "Git"
        ],
        "answer": 0
      },
      {
        "question": "Access-Control-Allow-Origin tells browser…",
        "options": [
          "Which origins may read the response",
          "Which npm package to use",
          "DOM structure",
          "Cookie size"
        ],
        "answer": 0
      },
      {
        "question": "Preflight OPTIONS happens for…",
        "options": [
          "Every GET",
          "Non-simple cross-origin requests",
          "localStorage only",
          "innerHTML"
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
      "html": "<p id=\"out\">Fetch: Cross-Origin Requests</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Fetch: Cross-Origin Requests\nconsole.log(\"Fetch: Cross-Origin Requests — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "url-objects",
    "title": "URL Objects",
    "track": "javascript",
    "level": "intermediate",
    "order": 163,
    "estimatedMinutes": 30,
    "summary": "The URL API parses and builds URLs safely — no fragile string concatenation. searchParams makes query strings trivial to read and modify.",
    "objectives": [
      "Parse URLs with new URL(href, base)",
      "Read hostname, pathname, hash, searchParams",
      "Add and delete query parameters with searchParams",
      "Build API URLs without manual ? and & errors"
    ],
    "whatIs": "```javascript\nconst url = new URL('https://example.com/path?q=1&page=2#section');\n\nconsole.log(url.hostname);   // example.com\nconsole.log(url.pathname);   // /path\nconsole.log(url.hash);       // #section\nconsole.log(url.searchParams.get('q'));    // '1'\nconsole.log(url.searchParams.get('page')); // '2'\n\n// Modify query string\nurl.searchParams.set('page', '3');\nurl.searchParams.append('sort', 'name');\nurl.searchParams.delete('q');\nconsole.log(url.href);\n// https://example.com/path?page=3&sort=name#section\n```\n\n### Relative URLs need a base\n\n```javascript\nconst rel = new URL('/api/users', 'https://api.example.com');\nconsole.log(rel.href); // https://api.example.com/api/users\n```\n\n| Property | Example |\n|----------|---------|\n| origin | https://example.com |\n| searchParams | URLSearchParams API |\n| toString() | Same as href |",
    "whyUse": "Pagination links, filter state in URL, OAuth redirect URLs. Safer than manual string splits.",
    "whenToUse": "**URL** for parsing/building HTTP URLs. **URLSearchParams** alone if you only need ?key=value. **window.location** when reading current page URL.",
    "steps": [
      {
        "title": "Parse full URL",
        "body": "new URL('https://...') — throws on invalid."
      },
      {
        "title": "searchParams.get",
        "body": "Returns string or null — not undefined."
      },
      {
        "title": "set vs append",
        "body": "set replaces key; append adds duplicate keys."
      },
      {
        "title": "Relative + base",
        "body": "new URL('/path', location.origin) in browser."
      },
      {
        "title": "encodeURIComponent",
        "body": "Still needed for individual param values with special chars."
      }
    ],
    "example": "```javascript\nfunction buildApiUrl(path, params) {\n  const url = new URL(path, 'https://api.example.com');\n  for (const [k, v] of Object.entries(params)) {\n    url.searchParams.set(k, String(v));\n  }\n  return url.href;\n}\n\nconsole.log(buildApiUrl('/search', { q: 'hello world', limit: 10 }));\n```",
    "realWorld": "React Router reads location.search. Google Analytics UTM params. Share links with filter state.",
    "commonMistakes": "1. **Manual ? concatenation** — & and encoding bugs\n2. **Forgetting base for relative paths** — Invalid URL error\n3. **searchParams.get returns null** — coalesce to default\n4. **Double-encoding** — URL API encodes; don't encode entire href twice",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand URL Objects by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the URL Objects example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to URL Objects: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain URL Objects to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "url.searchParams.get('x') returns null when…",
        "options": [
          "Key missing",
          "Key is 0",
          "CSS loads",
          "fetch fails"
        ],
        "answer": 0
      },
      {
        "question": "new URL('/api', 'https://host.com') href is…",
        "options": [
          "Invalid",
          "https://host.com/api",
          "/api only",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "searchParams.set vs append…",
        "options": [
          "Same",
          "set replaces, append can duplicate key",
          "append deletes",
          "set throws"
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
      "html": "<p id=\"out\">URL Objects</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const url = new URL('https://example.com/path?q=1');\nconsole.log(url.hostname, url.searchParams.get('q'));"
    }
  },
  {
    "slug": "xmlhttprequest",
    "title": "XMLHttpRequest",
    "track": "javascript",
    "level": "advanced",
    "order": 164,
    "estimatedMinutes": 28,
    "summary": "XMLHttpRequest (XHR) is the legacy HTTP API before fetch. You still see it in old codebases and it alone supports upload progress. This lesson reads XHR so you are not lost in maintenance.",
    "objectives": [
      "Recognize XMLHttpRequest constructor and open/send",
      "Handle onload, onerror, and readyState",
      "Compare XHR to modern fetch",
      "Know XHR upload progress events"
    ],
    "whatIs": "```javascript\nconst xhr = new XMLHttpRequest();\nxhr.open('GET', 'https://api.example.com/data');\nxhr.responseType = 'json';\n\nxhr.onload = () => {\n  if (xhr.status >= 200 && xhr.status < 300) {\n    console.log(xhr.response);\n  } else {\n    console.error('HTTP', xhr.status);\n  }\n};\n\nxhr.onerror = () => console.error('Network error');\nxhr.send();\n```\n\n| XHR | fetch |\n|-----|-------|\n| Event callbacks | Promise-based |\n| Upload progress | No upload progress |\n| Older IE support | Modern browsers |\n| More verbose | Cleaner async/await |\n\n```javascript\nxhr.upload.addEventListener('progress', (e) => {\n  if (e.lengthComputable) {\n    console.log((e.loaded / e.total) * 100 + '% uploaded');\n  }\n});\n```",
    "whyUse": "Maintain legacy apps. Upload progress before newer APIs. Understand libraries built on XHR (old axios versions).",
    "whenToUse": "**fetch** for new code. **XHR** when you need upload progress or must patch legacy. **axios** wraps XHR/fetch depending on environment.",
    "steps": [
      {
        "title": "open + send",
        "body": "xhr.open(method, url); xhr.send(body|null)."
      },
      {
        "title": "readyState 4",
        "body": "DONE — response available."
      },
      {
        "title": "status check",
        "body": "200-299 success; XHR does not auto-reject on 404."
      },
      {
        "title": "responseType",
        "body": "'json' auto-parses JSON response."
      },
      {
        "title": "Prefer fetch",
        "body": "New features — default to fetch + AbortController."
      }
    ],
    "example": "```javascript\nfunction xhrGet(url) {\n  return new Promise((resolve, reject) => {\n    const xhr = new XMLHttpRequest();\n    xhr.open('GET', url);\n    xhr.responseType = 'json';\n    xhr.onload = () => xhr.status < 300\n      ? resolve(xhr.response)\n      : reject(new Error('HTTP ' + xhr.status));\n    xhr.onerror = () => reject(new Error('Network'));\n    xhr.send();\n  });\n}\n```",
    "realWorld": "jQuery.ajax internals. Old enterprise dashboards. File upload widgets with progress bars.",
    "commonMistakes": "1. **Using XHR in new projects** — fetch is simpler\n2. **No status check** — 500 treated as success\n3. **Forgetting async** — onload fires later, not after send()\n4. **CORS same rules** — XHR also blocked without CORS headers",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand XMLHttpRequest by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the XMLHttpRequest example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to XMLHttpRequest: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain XMLHttpRequest to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "XHR upload progress uses…",
        "options": [
          "xhr.download only",
          "xhr.upload progress events",
          "localStorage",
          "CSS animations"
        ],
        "answer": 1
      },
      {
        "question": "Modern alternative to XHR is…",
        "options": [
          "innerHTML",
          "fetch",
          "querySelector only",
          "RegExp"
        ],
        "answer": 1
      },
      {
        "question": "xhr.status 404 with onload means…",
        "options": [
          "Network failed",
          "HTTP response received (error status)",
          "JSON invalid",
          "CORS fixed"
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
      "html": "<p id=\"out\">XMLHttpRequest</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// XMLHttpRequest\nconsole.log(\"XMLHttpRequest — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "websocket",
    "title": "WebSocket",
    "track": "javascript",
    "level": "advanced",
    "order": 165,
    "estimatedMinutes": 34,
    "summary": "WebSocket opens a persistent two-way connection between browser and server — ideal for chat, live scores, and collaborative editing. This lesson covers connection lifecycle and message handling.",
    "objectives": [
      "Open a WebSocket with new WebSocket(url)",
      "Listen for open, message, error, and close events",
      "Send and receive string or binary messages",
      "Compare WebSocket to polling and SSE"
    ],
    "whatIs": "**WebSocket** upgrades HTTP to a full-duplex TCP connection:\n\n```javascript\nconst ws = new WebSocket('wss://chat.example.com/socket');\n\nws.addEventListener('open', () => {\n  console.log('Connected');\n  ws.send(JSON.stringify({ type: 'join', room: 'general' }));\n});\n\nws.addEventListener('message', (event) => {\n  const data = JSON.parse(event.data);\n  console.log('Received:', data);\n});\n\nws.addEventListener('close', () => console.log('Disconnected'));\nws.addEventListener('error', (e) => console.error('WS error', e));\n\n// Send later\nws.send('Hello');\nws.close();\n```\n\n| Protocol | Direction | Use case |\n|----------|-----------|----------|\n| WebSocket | Both ways | Chat, games, collaboration |\n| SSE | Server → client | Live feeds, notifications |\n| fetch polling | Client pulls | Simple updates |\n\nUse `wss://` (secure) in production, like HTTPS.",
    "whyUse": "Low latency bidirectional messaging. Server can push without client asking every second.",
    "whenToUse": "**WebSocket** real-time two-way. **SSE** one-way server push. **fetch** request/response REST.",
    "steps": [
      {
        "title": "Connect",
        "body": "new WebSocket(url) — async until open event."
      },
      {
        "title": "JSON messages",
        "body": "JSON.stringify on send, JSON.parse on message."
      },
      {
        "title": "Reconnect logic",
        "body": "On close, exponential backoff reconnect pattern."
      },
      {
        "title": "Heartbeat",
        "body": "Ping/pong to detect dead connections."
      },
      {
        "title": "Close cleanly",
        "body": "ws.close() on page unload."
      }
    ],
    "example": "```javascript\nfunction connectChat(room) {\n  const ws = new WebSocket('wss://chat.example.com');\n  ws.onopen = () => ws.send(JSON.stringify({ join: room }));\n  ws.onmessage = (e) => renderMessage(JSON.parse(e.data));\n  return ws;\n}\n```",
    "realWorld": "Slack, Discord, Figma multiplayer cursors. Crypto price tickers. Online game state sync.",
    "commonMistakes": "1. **Sending before open** — queue messages until open event\n2. **No reconnect** — mobile networks drop connections\n3. **ws:// on HTTPS page** — mixed content blocked\n4. **Huge messages** — chunk or use binary for performance",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand WebSocket by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the WebSocket example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to WebSocket: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain WebSocket to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "WebSocket supports…",
        "options": [
          "Server to client only",
          "Two-way communication",
          "CSS only",
          "File system"
        ],
        "answer": 1
      },
      {
        "question": "Secure WebSocket URL scheme is…",
        "options": [
          "http://",
          "wss://",
          "ftp://",
          "file://"
        ],
        "answer": 1
      },
      {
        "question": "ws.send() before open event…",
        "options": [
          "Always works",
          "May fail — wait for open",
          "Deletes DOM",
          "Runs CSS"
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
      "html": "<p id=\"out\">WebSocket</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// WebSocket\nconsole.log(\"WebSocket — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "server-sent-events",
    "title": "Server Sent Events",
    "track": "javascript",
    "level": "advanced",
    "order": 166,
    "estimatedMinutes": 30,
    "summary": "Server-Sent Events (SSE) stream text events from server to browser over one long-lived HTTP connection. EventSource is simpler than WebSocket when you only need server push.",
    "objectives": [
      "Connect with new EventSource(url)",
      "Handle message and custom event types",
      "Explain SSE vs WebSocket tradeoffs",
      "Implement automatic reconnection behavior"
    ],
    "whatIs": "**EventSource** listens for server-pushed events:\n\n```javascript\nconst source = new EventSource('/api/live-feed');\n\nsource.onmessage = (event) => {\n  console.log('Default event:', event.data);\n};\n\nsource.addEventListener('price-update', (event) => {\n  const data = JSON.parse(event.data);\n  console.log('Price:', data.price);\n});\n\nsource.onerror = () => console.log('Connection error — browser retries');\n\n// Close when done\nsource.close();\n```\n\nServer sends text format:\n\n```\ndata: {\"price\": 42}\n\nevent: price-update\ndata: {\"price\": 43}\n\n```\n\n| Feature | SSE | WebSocket |\n|---------|-----|-----------|\n| Direction | Server → client | Both ways |\n| Protocol | HTTP | WS upgrade |\n| Reconnect | Built-in | Manual |\n| Binary | Text only | Yes |",
    "whyUse": "Live logs, stock tickers, AI streaming tokens, notification feeds — one-way push without WS complexity.",
    "whenToUse": "**EventSource** server-to-client streams. **WebSocket** chat and games. **fetch** one-shot data.",
    "steps": [
      {
        "title": "EventSource url",
        "body": "GET endpoint that keeps connection open."
      },
      {
        "title": "onmessage",
        "body": "Default unnamed events — event.data is string."
      },
      {
        "title": "Custom events",
        "body": "addEventListener('event-name', ...) matches server event: line."
      },
      {
        "title": "JSON parse",
        "body": "Server usually sends JSON in data: field."
      },
      {
        "title": "close()",
        "body": "Clean up on component unmount."
      }
    ],
    "example": "```javascript\nconst es = new EventSource('/api/notifications');\nes.onmessage = (e) => {\n  const note = JSON.parse(e.data);\n  showToast(note.text);\n};\n```",
    "realWorld": "OpenAI streaming chat APIs often use SSE. CI build log streams. Sports live scoreboards.",
    "commonMistakes": "1. **SSE for client-to-server** — use fetch or WebSocket for uploads\n2. **POST with EventSource** — only GET; pass auth via query or cookies\n3. **Forgetting close()** — leaks connections on SPA route change\n4. **CORS** — EventSource needs CORS like fetch",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Server Sent Events.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "EventSource is…",
        "options": [
          "Two-way binary socket",
          "Server-to-client HTTP stream",
          "CSS animation API",
          "IndexedDB"
        ],
        "answer": 1
      },
      {
        "question": "SSE event data is…",
        "options": [
          "Always binary",
          "Text in event.data",
          "DOM node",
          "Promise"
        ],
        "answer": 1
      },
      {
        "question": "EventSource reconnect on error is…",
        "options": [
          "Never",
          "Automatic by browser",
          "Manual only via WebSocket",
          "Disabled by CSS"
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
      "html": "<p id=\"out\">Server Sent Events</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Server Sent Events\nconsole.log(\"Server Sent Events — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "long-polling",
    "title": "Long Polling",
    "track": "javascript",
    "level": "advanced",
    "order": 167,
    "estimatedMinutes": 28,
    "summary": "Long polling simulates push by holding a request open until the server has data, then immediately opening a new one. This lesson explains the pattern used before WebSockets were ubiquitous.",
    "objectives": [
      "Describe short vs long polling",
      "Implement a long-poll loop with async fetch",
      "Compare long polling to WebSocket and SSE",
      "Know when long polling is still used"
    ],
    "whatIs": "### Short polling\n\n```javascript\nsetInterval(async () => {\n  const res = await fetch('/api/messages?since=' + lastId);\n  const msgs = await res.json();\n  msgs.forEach(render);\n}, 3000); // hits server every 3s even if empty\n```\n\n### Long polling\n\nServer **holds** the request until a message arrives (or timeout), then client **immediately** reconnects:\n\n```javascript\nlet lastId = 0;\n\nasync function longPoll() {\n  while (true) {\n    try {\n      const res = await fetch('/api/wait?since=' + lastId);\n      const msgs = await res.json();\n      for (const m of msgs) {\n        render(m);\n        lastId = m.id;\n      }\n    } catch (err) {\n      console.error(err);\n      await new Promise(r => setTimeout(r, 2000)); // backoff\n    }\n  }\n}\nlongPoll();\n```\n\n| Approach | Pros | Cons |\n|----------|------|------|\n| Long poll | Works everywhere HTTP works | Latency, many connections |\n| WebSocket | Efficient, low latency | Infra complexity |\n| SSE | Simple server push | One-way only |",
    "whyUse": "Understand legacy real-time systems. Fallback when WebSockets blocked by corporate proxies.",
    "whenToUse": "**WebSocket/SSE** for new real-time features. **Long polling** legacy support or extreme compatibility needs.",
    "steps": [
      {
        "title": "Short poll problems",
        "body": "Wasted requests, 3s delay max."
      },
      {
        "title": "Hold request",
        "body": "Server waits up to 30s for new data."
      },
      {
        "title": "Immediate reconnect",
        "body": "After response, client loops fetch again."
      },
      {
        "title": "Backoff on error",
        "body": "Don't tight-loop on server failure."
      },
      {
        "title": "Upgrade path",
        "body": "Detect WebSocket support and prefer it."
      }
    ],
    "example": "```javascript\nasync function pollLoop(signal) {\n  let since = 0;\n  while (!signal.aborted) {\n    const res = await fetch('/api/events?since=' + since, { signal });\n    const events = await res.json();\n    events.forEach(e => { since = e.id; handle(e); });\n  }\n}\n```",
    "realWorld": "Old Facebook chat. Environments blocking WebSocket. Some BOSH XMPP bridges.",
    "commonMistakes": "1. **Tight infinite loop on error** — add delay\n2. **No timeout on server** — connections pile up\n3. **Using long poll for new apps** — prefer WS/SSE\n4. **No AbortSignal** — can't cancel on navigation",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Long Polling by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Long Polling example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Long Polling: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Long Polling to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Long polling means…",
        "options": [
          "One request forever",
          "Hold request until data then reconnect",
          "No HTTP",
          "CSS keyframes"
        ],
        "answer": 1
      },
      {
        "question": "Short polling wastes…",
        "options": [
          "Nothing ever",
          "Requests when no new data",
          "All memory",
          "DOM only"
        ],
        "answer": 1
      },
      {
        "question": "Modern replacement for long poll is often…",
        "options": [
          "innerHTML",
          "WebSocket or SSE",
          "Cookies only",
          "RegExp"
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
      "html": "<p id=\"out\">Long Polling</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Long Polling\nconsole.log(\"Long Polling — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "cookies",
    "title": "Cookies: document.cookie",
    "track": "javascript",
    "level": "advanced",
    "order": 168,
    "estimatedMinutes": 32,
    "summary": "Cookies are small strings the browser stores and sends with every matching request — sessions, auth, and preferences. document.cookie is awkward; this lesson teaches reading, writing, and security basics.",
    "objectives": [
      "Read and write cookies via document.cookie",
      "Explain HttpOnly, Secure, SameSite attributes",
      "Contrast cookies with localStorage for auth",
      "Parse cookie strings into key-value pairs"
    ],
    "whatIs": "```javascript\n// Write — note: entire cookie string at once\ndocument.cookie = 'theme=dark; path=/; max-age=604800';\n\n// Read — returns ALL cookies as one semicolon-separated string\nconsole.log(document.cookie); // \"theme=dark; session=abc123\"\n\n// Parse one name\nfunction getCookie(name) {\n  const match = document.cookie.match(\n    new RegExp('(?:^|; )' + name + '=([^;]*)')\n  );\n  return match ? decodeURIComponent(match[1]) : null;\n}\n```\n\n| Attribute | Purpose |\n|-----------|---------|\n| HttpOnly | JS cannot read — set by server only |\n| Secure | HTTPS only |\n| SameSite | CSRF protection (Strict/Lax) |\n| max-age / expires | Lifetime |\n\n**Auth tokens in document.cookie** are visible to any XSS script — production auth uses **HttpOnly** cookies set by server.",
    "whyUse": "Session IDs sent automatically on every request. Server-side auth. Remember-me login.",
    "whenToUse": "**HttpOnly server cookies** for session auth. **document.cookie** for non-sensitive UI prefs only. **localStorage** not sent to server automatically.",
    "steps": [
      {
        "title": "Set cookie",
        "body": "name=value; path=/; max-age=seconds."
      },
      {
        "title": "Read all",
        "body": "document.cookie — no getCookie API built in."
      },
      {
        "title": "Delete",
        "body": "Set max-age=0 or expires in past."
      },
      {
        "title": "HttpOnly",
        "body": "Cannot set from JS — server Set-Cookie header."
      },
      {
        "title": "SameSite",
        "body": "Lax default — cross-site POST won't send cookie."
      }
    ],
    "example": "```javascript\nfunction setCookie(name, value, days) {\n  const maxAge = days * 24 * 60 * 60;\n  document.cookie = name + '=' + encodeURIComponent(value)\n    + '; path=/; max-age=' + maxAge + '; SameSite=Lax';\n}\n```",
    "realWorld": "Login sessions. GDPR cookie banners. Analytics _ga cookie. JWT in HttpOnly cookie pattern.",
    "commonMistakes": "1. **Storing JWT in localStorage** — XSS steals it; HttpOnly cookie safer\n2. **Forgetting path=/** — cookie not visible site-wide\n3. **Thinking JS can read HttpOnly** — it cannot by design\n4. **Huge cookies** — 4KB limit per cookie",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Cookies: document.cookie by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Cookies: document.cookie example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Cookies: document.cookie: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Cookies: document.cookie to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "HttpOnly cookies…",
        "options": [
          "Can be read by document.cookie",
          "Cannot be read by JavaScript",
          "Store images",
          "Replace fetch"
        ],
        "answer": 1
      },
      {
        "question": "Cookies are sent to server…",
        "options": [
          "Never",
          "Automatically on matching requests",
          "Only via POST body",
          "Only in CSS"
        ],
        "answer": 1
      },
      {
        "question": "SameSite=Lax helps prevent…",
        "options": [
          "Syntax errors",
          "Some CSRF cross-site cookie sends",
          "JSON parse",
          "DOM creation"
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
      "html": "<p id=\"out\">Cookies: document.cookie</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Cookies: document.cookie\nconsole.log(\"Cookies: document.cookie — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "localstorage-sessionstorage",
    "title": "localStorage and sessionStorage",
    "track": "javascript",
    "level": "intermediate",
    "order": 169,
    "estimatedMinutes": 36,
    "summary": "localStorage and sessionStorage let you persist simple data in the browser — theme, draft text, lesson progress. This lesson covers API, limits, and JSON patterns.",
    "objectives": [
      "Use setItem, getItem, removeItem, clear",
      "Explain localStorage vs sessionStorage lifetime",
      "Store objects with JSON.stringify / JSON.parse",
      "Handle quota errors and missing keys"
    ],
    "whatIs": "Both are **key-value stores** (strings only):\n\n| | localStorage | sessionStorage |\n|---|--------------|----------------|\n| Lifetime | Until cleared | Tab session |\n| Shared | Same origin, all tabs | One tab |\n| Size | ~5MB per origin | ~5MB per origin |\n\n```javascript\n// Strings\nlocalStorage.setItem('theme', 'dark');\nconsole.log(localStorage.getItem('theme')); // 'dark'\nlocalStorage.removeItem('theme');\n\n// Objects — must serialize\nconst progress = { 'intro-to-javascript': true, 'variables': false };\nlocalStorage.setItem('devlearn-progress', JSON.stringify(progress));\n\nconst saved = localStorage.getItem('devlearn-progress');\nconst parsed = saved ? JSON.parse(saved) : {};\nconsole.log(parsed['intro-to-javascript']); // true\n```\n\n**Same origin** = protocol + host + port. site-a.com cannot read site-b.com storage.",
    "whyUse": "DevLearn saves lesson progress client-side. Shopping carts. UI preferences. Offline draft comments.",
    "whenToUse": "**localStorage** — preferences, progress. **sessionStorage** — multi-step form in one tab. **Never** store passwords or JWT long-term — use httpOnly cookies for auth tokens.",
    "steps": [
      {
        "title": "set/get",
        "body": "Save theme, reload page, read back."
      },
      {
        "title": "JSON pattern",
        "body": "Store object, parse on load, default {} if null."
      },
      {
        "title": "sessionStorage",
        "body": "Set in tab A — not visible in tab B."
      },
      {
        "title": "Iteration",
        "body": "for (let i = 0; i < localStorage.length; i++) { key = localStorage.key(i) }"
      },
      {
        "title": "Security",
        "body": "Any script on page can read storage — XSS steals it."
      }
    ],
    "example": "```javascript\nfunction markLessonComplete(slug) {\n  const key = 'devlearn-progress';\n  const data = JSON.parse(localStorage.getItem(key) || '{}');\n  data[slug] = { completed: true, at: Date.now() };\n  localStorage.setItem(key, JSON.stringify(data));\n}\n\nfunction isLessonComplete(slug) {\n  const data = JSON.parse(localStorage.getItem('devlearn-progress') || '{}');\n  return Boolean(data[slug]?.completed);\n}\n```",
    "realWorld": "DevLearn progress tracking. VS Code web settings. Todo apps before backend. Not for sensitive secrets.",
    "commonMistakes": "1. **Storing objects without JSON.stringify** — \"[object Object]\"\n2. **JSON.parse without try/catch** — corrupt data crashes app\n3. **Storing auth tokens** — vulnerable to XSS; prefer httpOnly cookies\n4. **Expecting cross-tab sessionStorage** — wrong API",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand localStorage and sessionStorage by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the localStorage and sessionStorage example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to localStorage and sessionStorage: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain localStorage and sessionStorage to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "localStorage data survives…",
        "options": [
          "Only until click",
          "Browser close and reopen",
          "Only CSS reload",
          "npm install"
        ],
        "answer": 1
      },
      {
        "question": "sessionStorage is cleared when…",
        "options": [
          "Console opens",
          "Tab closes",
          "CSS changes",
          "fetch runs"
        ],
        "answer": 1
      },
      {
        "question": "Store {a:1} correctly with…",
        "options": [
          "setItem('k', obj)",
          "setItem('k', JSON.stringify(obj))",
          "setItem(obj)",
          "innerHTML"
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
      "html": "<p id=\"out\">localStorage and sessionStorage</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "localStorage.setItem('theme', 'dark');\nconsole.log(localStorage.getItem('theme'));\nsessionStorage.setItem('tab', '1');"
    }
  },
  {
    "slug": "indexeddb",
    "title": "IndexedDB",
    "track": "javascript",
    "level": "advanced",
    "order": 170,
    "estimatedMinutes": 36,
    "summary": "IndexedDB is the browser's structured database for large amounts of data — offline apps, caches, and drafts. This lesson covers opening a database, transactions, and the async IDB API.",
    "objectives": [
      "Open a database with indexedDB.open",
      "Create object stores in onupgradeneeded",
      "Run read/write transactions",
      "Compare IndexedDB to localStorage limits"
    ],
    "whatIs": "**IndexedDB** stores structured records (objects, Blobs) keyed by index — not just strings.\n\n```javascript\nconst request = indexedDB.open('MyAppDB', 1);\n\nrequest.onupgradeneeded = (event) => {\n  const db = event.target.result;\n  if (!db.objectStoreNames.contains('notes')) {\n    db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });\n  }\n};\n\nrequest.onsuccess = (event) => {\n  const db = event.target.result;\n  const tx = db.transaction('notes', 'readwrite');\n  const store = tx.objectStore('notes');\n\n  store.add({ title: 'First note', body: 'Hello IndexedDB' });\n  store.get(1).onsuccess = (e) => console.log(e.target.result);\n};\n```\n\n| | localStorage | IndexedDB |\n|---|--------------|-----------|\n| Data | Strings | Objects, Blobs |\n| Size | ~5MB | Much larger |\n| Queries | Key only | Indexes, cursors |\n| API | Sync | Async events |\n\nModern wrappers: **idb**, **Dexie.js** simplify the verbose API.",
    "whyUse": "Offline-first PWAs. Cache thousands of records. Store images and PDFs client-side.",
    "whenToUse": "**IndexedDB** large structured offline data. **localStorage** small prefs. **Server DB** source of truth for shared data.",
    "steps": [
      {
        "title": "open + version",
        "body": "Version bump triggers onupgradeneeded for schema changes."
      },
      {
        "title": "object store",
        "body": "Like a table — create in upgrade only."
      },
      {
        "title": "transaction",
        "body": "All reads/writes inside db.transaction(store, mode)."
      },
      {
        "title": "add/put/get",
        "body": "add fails on duplicate key; put upserts."
      },
      {
        "title": "Use a library",
        "body": "Dexie wraps IDB in Promises — production standard."
      }
    ],
    "example": "```javascript\n// Conceptual — real apps use Dexie or idb\nfunction saveNote(db, note) {\n  return new Promise((resolve, reject) => {\n    const tx = db.transaction('notes', 'readwrite');\n    const req = tx.objectStore('notes').put(note);\n    req.onsuccess = () => resolve(req.result);\n    req.onerror = () => reject(req.error);\n  });\n}\n```",
    "realWorld": "Google Docs offline mode. Figma local cache. PWAs syncing when back online.",
    "commonMistakes": "1. **Creating stores outside upgrade** — throws error\n2. **Closing db mid-transaction** — data corruption risk\n3. **Assuming sync API** — everything is async callbacks\n4. **No version migration plan** — schema changes need upgrade handler",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand IndexedDB by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the IndexedDB example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to IndexedDB: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain IndexedDB to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "IndexedDB stores…",
        "options": [
          "Only CSS strings",
          "Structured data including objects",
          "Git repos",
          "HTTP headers only"
        ],
        "answer": 1
      },
      {
        "question": "objectStore is created in…",
        "options": [
          "Any click handler",
          "onupgradeneeded",
          "CSS file",
          "fetch catch"
        ],
        "answer": 1
      },
      {
        "question": "IndexedDB API is…",
        "options": [
          "Synchronous like localStorage",
          "Asynchronous",
          "SQL only",
          "Deprecated"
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
      "html": "<p id=\"out\">IndexedDB</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// IndexedDB\nconsole.log(\"IndexedDB — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "bezier-curve",
    "title": "Bezier Curves",
    "track": "javascript",
    "level": "advanced",
    "order": 171,
    "estimatedMinutes": 30,
    "summary": "Bézier curves define smooth motion paths — CSS easing functions and canvas drawing both use them. This lesson builds intuition for control points and cubic curves behind ease-in-out.",
    "objectives": [
      "Explain quadratic vs cubic Bézier curves",
      "Relate CSS cubic-bezier() to control points",
      "Understand P0, P1, P2, P3 anchor and control points",
      "Connect curves to smooth animation feel"
    ],
    "whatIs": "A **Bézier curve** is a smooth path interpolated between points using control points that pull the curve.\n\n### CSS easing\n\n```css\ntransition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n/*                      P1x  P1y  P2x  P2y — control points */\n```\n\n`cubic-bezier(0, 0, 1, 1)` = linear\n`cubic-bezier(0.42, 0, 0.58, 1)` ≈ ease-in-out\n\n### Canvas cubic curve\n\n```javascript\nconst ctx = canvas.getContext('2d');\nctx.beginPath();\nctx.moveTo(50, 200);    // P0 start\nctx.bezierCurveTo(100, 50, 200, 350, 250, 200); // P1, P2 controls, P3 end\nctx.stroke();\n```\n\nThe curve does not pass through P1/P2 — they **magnetically pull** the path.",
    "whyUse": "Natural motion — robots feel mechanical with linear easing. Design tools (Figma) export Bézier handles.",
    "whenToUse": "**cubic-bezier** custom easing. **Canvas/SVG** paths. **Linear** only for progress bars.",
    "steps": [
      {
        "title": "DevTools easing",
        "body": "Chrome Animation inspector — drag Bézier handles."
      },
      {
        "title": "ease presets",
        "body": "ease, ease-in, ease-out map to specific curves."
      },
      {
        "title": "Control points",
        "body": "Y > 1 or < 0 — overshoot bounce effects."
      },
      {
        "title": "quadratic",
        "body": "One control point — simpler arcs."
      },
      {
        "title": "Match feel",
        "body": "UI exit fast start slow end — ease-in."
      }
    ],
    "example": "```javascript\n// Compare linear vs custom easing on same element\nbox.style.transition = 'transform 1s cubic-bezier(0.68, -0.55, 0.27, 1.55)';\nbox.style.transform = 'translateX(200px)'; // slight overshoot bounce\n```",
    "realWorld": "Material Design motion spec. Apple spring animations. Game character path smoothing.",
    "commonMistakes": "1. **linear for everything** — feels robotic\n2. **Extreme control points** — animation overshoots unexpectedly\n3. **Confusing canvas vs CSS** — same math, different APIs\n4. **Ignoring prefers-reduced-motion** — respect accessibility",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Bezier Curves by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Bezier Curves example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Bezier Curves: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Bezier Curves to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "cubic-bezier in CSS controls…",
        "options": [
          "Font size",
          "Animation easing over time",
          "fetch timeout",
          "Cookie expiry"
        ],
        "answer": 1
      },
      {
        "question": "Bézier control points…",
        "options": [
          "Are always on the curve",
          "Pull the curve shape",
          "Are DOM nodes",
          "Are RegExp flags"
        ],
        "answer": 1
      },
      {
        "question": "ctx.bezierCurveTo draws…",
        "options": [
          "A straight line only",
          "A cubic Bézier path",
          "A fetch request",
          "A cookie"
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
      "html": "<p id=\"out\">Bezier Curves</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Bezier Curves\nconsole.log(\"Bezier Curves — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "css-animations-js",
    "title": "CSS Animations with JS",
    "track": "javascript",
    "level": "advanced",
    "order": 172,
    "estimatedMinutes": 30,
    "summary": "CSS handles the frames; JavaScript triggers and controls them. This lesson wires class toggles, animation events, and Web Animations API for declarative motion you control from code.",
    "objectives": [
      "Trigger CSS animations by adding/removing classes",
      "Listen for animationend and transitionend events",
      "Use element.animate() from Web Animations API",
      "Pause, reverse, and cancel animations from JS"
    ],
    "whatIs": "### Class-triggered CSS\n\n```css\n.panel { transform: translateX(0); transition: transform 0.3s ease; }\n.panel.open { transform: translateX(100%); }\n```\n\n```javascript\npanel.classList.add('open');\n\npanel.addEventListener('transitionend', (e) => {\n  if (e.propertyName === 'transform') console.log('Slide done');\n});\n```\n\n### Web Animations API\n\n```javascript\nconst anim = box.animate(\n  [{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }],\n  { duration: 300, easing: 'ease-out', fill: 'forwards' }\n);\n\nanim.pause();\nanim.play();\nanim.reverse();\nanim.cancel();\n\nanim.finished.then(() => console.log('Complete'));\n```\n\n**Prefer CSS for styling** — JS decides when, CSS defines how.",
    "whyUse": "GPU-accelerated transforms and opacity. Cleaner than manual rAF for simple effects.",
    "whenToUse": "**CSS + classList** menus and modals. **element.animate()** programmatic sequences. **rAF** physics and game loops.",
    "steps": [
      {
        "title": "Toggle class",
        "body": "JS adds .visible — CSS @keyframes runs."
      },
      {
        "title": "animationend",
        "body": "Remove class or chain next animation."
      },
      {
        "title": "element.animate",
        "body": "Returns Animation object — control playback."
      },
      {
        "title": "fill forwards",
        "body": "Keep end state after animation finishes."
      },
      {
        "title": "will-change",
        "body": "Hint browser for transform-heavy animations."
      }
    ],
    "example": "```javascript\nasync function flashError(input) {\n  const anim = input.animate(\n    [{ borderColor: 'red' }, { borderColor: 'transparent' }],\n    { duration: 600, iterations: 2 }\n  );\n  await anim.finished;\n}\n```",
    "realWorld": "Toast slide-in. Modal fade. Skeleton loading shimmer. Framer Motion uses similar primitives under the hood.",
    "commonMistakes": "1. **Animating width/height** — janky; use transform\n2. **No transitionend cleanup** — orphaned classes\n3. **Mixing inline style + class** — specificity fights\n4. **Ignoring reduced motion** — check matchMedia preference",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CSS Animations with JS by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the CSS Animations with JS example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CSS Animations with JS: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CSS Animations with JS to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "element.animate() returns…",
        "options": [
          "Cookie",
          "Animation object",
          "Promise only",
          "RegExp"
        ],
        "answer": 1
      },
      {
        "question": "Best performance animates…",
        "options": [
          "width and top",
          "transform and opacity",
          "every property always",
          "innerHTML"
        ],
        "answer": 1
      },
      {
        "question": "transitionend fires when…",
        "options": [
          "fetch completes",
          "CSS transition finishes",
          "WebSocket opens",
          "Cookie expires"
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
      "html": "<p id=\"out\">CSS Animations with JS</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// CSS Animations with JS\nconsole.log(\"CSS Animations with JS — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "javascript-animations",
    "title": "JavaScript Animations",
    "track": "javascript",
    "level": "advanced",
    "order": 173,
    "estimatedMinutes": 34,
    "summary": "requestAnimationFrame syncs your draw loop to the display refresh (~60fps). This lesson builds manual animations — position over time, easing functions, and when to pick rAF over CSS.",
    "objectives": [
      "Use requestAnimationFrame for animation loops",
      "Update properties based on elapsed time",
      "Apply easing functions to progress 0→1",
      "Cancel animations with cancelAnimationFrame"
    ],
    "whatIs": "**requestAnimationFrame** calls your function before the next repaint:\n\n```javascript\nlet start = null;\n\nfunction easeOutQuad(t) {\n  return 1 - (1 - t) * (1 - t);\n}\n\nfunction step(timestamp) {\n  if (!start) start = timestamp;\n  const elapsed = timestamp - start;\n  const duration = 1000; // ms\n  const raw = Math.min(elapsed / duration, 1);\n  const t = easeOutQuad(raw);\n\n  box.style.transform = 'translateX(' + (t * 300) + 'px)';\n\n  if (raw < 1) {\n    requestAnimationFrame(step);\n  }\n}\n\nconst id = requestAnimationFrame(step);\n// cancelAnimationFrame(id) to stop\n```\n\n| Approach | Best for |\n|----------|----------|\n| CSS transitions | Simple state changes |\n| element.animate() | Declarative keyframes |\n| rAF loop | Physics, drag, canvas games |\n\n**Time-based** animation (elapsed/duration) keeps speed consistent across frame rates.",
    "whyUse": "Canvas games, custom charts, scroll-linked effects, drag-and-drop with momentum.",
    "whenToUse": "**rAF** per-frame logic and canvas. **CSS** simple UI transitions. **Never setInterval** for visual animation — rAF pauses in background tabs.",
    "steps": [
      {
        "title": "rAF loop",
        "body": "Function calls itself via requestAnimationFrame until done."
      },
      {
        "title": "Timestamp arg",
        "body": "Use performance time, not Date.now() gaps."
      },
      {
        "title": "Normalize t 0-1",
        "body": "elapsed / duration, clamp with Math.min."
      },
      {
        "title": "Apply easing",
        "body": "Map t through ease function before applying."
      },
      {
        "title": "cancel",
        "body": "Store id — cancel on unmount or user stop."
      }
    ],
    "example": "```javascript\nfunction animateValue(from, to, duration, onFrame) {\n  const t0 = performance.now();\n  function frame(now) {\n    const p = Math.min((now - t0) / duration, 1);\n    onFrame(from + (to - from) * p);\n    if (p < 1) requestAnimationFrame(frame);\n  }\n  requestAnimationFrame(frame);\n}\n\nanimateValue(0, 100, 800, (v) => { counter.textContent = Math.round(v); });\n```",
    "realWorld": "Canvas particle systems. Apple.com scroll animations. Custom chart transitions. Three.js render loop.",
    "commonMistakes": "1. **setInterval(fn, 16)** — not synced to display, wastes battery\n2. **Frame-based not time-based** — speed varies on 120Hz screens\n3. **Animating layout properties** — use transform\n4. **No cancel on unmount** — memory and jank leaks",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand JavaScript Animations by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the JavaScript Animations example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to JavaScript Animations: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain JavaScript Animations to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "requestAnimationFrame syncs to…",
        "options": [
          "Git commits",
          "Display refresh rate",
          "Cookie expiry",
          "SQL queries"
        ],
        "answer": 1
      },
      {
        "question": "Time-based animation uses…",
        "options": [
          "Frame count only",
          "elapsed / duration",
          "random Math",
          "innerHTML length"
        ],
        "answer": 1
      },
      {
        "question": "cancelAnimationFrame stops…",
        "options": [
          "CSS file load",
          "A scheduled rAF callback",
          "All JavaScript",
          "IndexedDB"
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
      "html": "<p id=\"out\">JavaScript Animations</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// JavaScript Animations\nconsole.log(\"JavaScript Animations — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "web-components-intro",
    "title": "Web Components Overview",
    "track": "javascript",
    "level": "advanced",
    "order": 174,
    "estimatedMinutes": 32,
    "summary": "Web Components are native browser building blocks — Custom Elements, Shadow DOM, and HTML templates — for reusable widgets without a framework. This lesson maps the three specs and when they fit.",
    "objectives": [
      "Name the three Web Components standards",
      "Explain encapsulation benefit of Shadow DOM",
      "Compare Web Components to React components",
      "Know framework interop patterns"
    ],
    "whatIs": "### Three pillars\n\n| Spec | What it does |\n|------|--------------|\n| **Custom Elements** | Define new HTML tags (`<my-button>`) |\n| **Shadow DOM** | Encapsulated DOM + styles inside component |\n| **<template>** | Inert HTML cloned into components |\n\n```javascript\n// Minimal custom element (no shadow yet)\nclass HelloBox extends HTMLElement {\n  connectedCallback() {\n    this.textContent = 'Hello from ' + this.tagName;\n  }\n}\ncustomElements.define('hello-box', HelloBox);\n```\n\n```html\n<hello-box></hello-box>\n```\n\n**Shadow DOM** prevents outer CSS from breaking inner layout and inner styles from leaking out.\n\nReact, Vue, and Angular can **consume** custom elements and gradually adopt them — they do not replace frameworks for app architecture.",
    "whyUse": "Design system widgets shared across React and vanilla pages. Embed components in CMS without build step.",
    "whenToUse": "**Web Components** shared library widgets, embeddable widgets. **React** full app UI with rich ecosystem.",
    "steps": [
      {
        "title": "Custom element class",
        "body": "extends HTMLElement, define with customElements.define."
      },
      {
        "title": "Lifecycle",
        "body": "connectedCallback when added to DOM."
      },
      {
        "title": "Shadow root",
        "body": "attachShadow({ mode: 'open' }) — next lessons."
      },
      {
        "title": "Template clone",
        "body": "<template> + cloneNode for markup reuse."
      },
      {
        "title": "Framework use",
        "body": "Import '@company/button' in React like any element."
      }
    ],
    "example": "```html\n<script>\n  class AppFooter extends HTMLElement {\n    connectedCallback() {\n      this.innerHTML = '<footer>© 2026 DevLearn</footer>';\n    }\n  }\n  customElements.define('app-footer', AppFooter);\n</script>\n<app-footer></app-footer>\n```",
    "realWorld": "GitHub include-fragment-element. Salesforce Lightning. Adobe Spectrum Web Components. YouTube player embeds.",
    "commonMistakes": "1. **Replacing entire React app** — Web Components are widgets, not routers\n2. **Skipping Shadow DOM** — styles leak both ways\n3. **Wrong naming** — must contain hyphen: my-widget not mywidget\n4. **SSR without plan** — custom elements need client registration",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build React components for Web Components Overview.\n\n**Part A — Render** — Create component returning JSX with heading + paragraph. Export and render in App.\n\n**Part B — Props** — Pass 2 props. Use them in JSX with `{prop}` syntax.\n\n**Part C — List** — Map array to 3 child elements with unique `key`.\n\n**Done when:** Sandpack renders without key warnings or errors.",
    "quiz": [
      {
        "question": "Custom element names must…",
        "options": [
          "Be one word",
          "Contain a hyphen",
          "Start with number",
          "Match CSS class"
        ],
        "answer": 1
      },
      {
        "question": "Shadow DOM provides…",
        "options": [
          "Git versioning",
          "Style and DOM encapsulation",
          "fetch caching",
          "SQL storage"
        ],
        "answer": 1
      },
      {
        "question": "Web Components work with React…",
        "options": [
          "Never",
          "As custom HTML tags",
          "Only as replacements",
          "Only in Node"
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
      "html": "<p id=\"out\">Web Components Overview</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Web Components Overview\nconsole.log(\"Web Components Overview — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "custom-elements",
    "title": "Custom Elements",
    "track": "javascript",
    "level": "advanced",
    "order": 175,
    "estimatedMinutes": 34,
    "summary": "Custom Elements let you define new HTML tags with JavaScript classes. This lesson covers lifecycle callbacks, attributes, and building a reusable button component.",
    "objectives": [
      "Extend HTMLElement and register with customElements.define",
      "Implement connectedCallback and disconnectedCallback",
      "React to attribute changes with observedAttributes",
      "Use custom events to communicate outward"
    ],
    "whatIs": "```javascript\nclass MyButton extends HTMLElement {\n  static get observedAttributes() {\n    return ['label', 'disabled'];\n  }\n\n  constructor() {\n    super();\n    this.attachShadow({ mode: 'open' });\n    this.shadowRoot.innerHTML = `\n      <style>\n        button { padding: 0.5rem 1rem; cursor: pointer; }\n        button:disabled { opacity: 0.5; }\n      </style>\n      <button><slot></slot></button>\n    `;\n    this._btn = this.shadowRoot.querySelector('button');\n  }\n\n  connectedCallback() {\n    this._btn.addEventListener('click', () => {\n      if (!this.hasAttribute('disabled')) {\n        this.dispatchEvent(new CustomEvent('my-click', { bubbles: true }));\n      }\n    });\n  }\n\n  attributeChangedCallback(name, _old, value) {\n    if (name === 'disabled') {\n      this._btn.disabled = value !== null;\n    }\n  }\n}\n\ncustomElements.define('my-button', MyButton);\n```\n\n```html\n<my-button label=\"Save\">Save</my-button>\n```\n\nLifecycle: **constructor** → **connectedCallback** → **attributeChangedCallback** → **disconnectedCallback**.",
    "whyUse": "Truly reusable tags that work in any HTML page. Framework-agnostic design systems.",
    "whenToUse": "**Custom elements** encapsulate UI widgets. **Attributes** for config. **Custom events** for parent communication.",
    "steps": [
      {
        "title": "define tag",
        "body": "customElements.define('my-btn', Class) — hyphen required."
      },
      {
        "title": "constructor setup",
        "body": "attachShadow, template, query refs — no DOM access before connected."
      },
      {
        "title": "observedAttributes",
        "body": "Static getter lists watched attribute names."
      },
      {
        "title": "attributeChangedCallback",
        "body": "Sync attribute → internal state."
      },
      {
        "title": "CustomEvent",
        "body": "dispatchEvent with bubbles: true for delegation."
      }
    ],
    "example": "```javascript\ndocument.querySelector('my-button').addEventListener('my-click', () => {\n  console.log('Button clicked — handle in parent');\n});\n```",
    "realWorld": "Shoelace, Lit, Ionic components. Micro-frontends sharing UI primitives.",
    "commonMistakes": "1. **DOM work in constructor before connected** — limited in some browsers\n2. **No observedAttributes** — attributeChangedCallback never fires\n3. **Forgetting super()** in constructor\n4. **InnerHTML without shadow** — global CSS breaks component",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Custom Elements.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "connectedCallback runs when…",
        "options": [
          "Class defined",
          "Element added to DOM",
          "CSS loads",
          "fetch resolves"
        ],
        "answer": 1
      },
      {
        "question": "observedAttributes enables…",
        "options": [
          "Cookie storage",
          "attributeChangedCallback",
          "WebSocket",
          "IndexedDB"
        ],
        "answer": 1
      },
      {
        "question": "CustomEvent with bubbles:true…",
        "options": [
          "Stops propagation",
          "Travels up DOM like normal events",
          "Deletes shadow root",
          "Parses JSON"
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
      "html": "<p id=\"out\">Custom Elements</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "class MyBtn extends HTMLElement {\n  connectedCallback() { this.innerHTML = '<button>Custom</button>'; }\n}\ncustomElements.define('my-btn', MyBtn);"
    }
  },
  {
    "slug": "shadow-dom",
    "title": "Shadow DOM",
    "track": "javascript",
    "level": "advanced",
    "order": 176,
    "estimatedMinutes": 34,
    "summary": "Shadow DOM creates a hidden subtree attached to an element — styles and markup inside stay encapsulated. This lesson attaches a shadow root and renders isolated UI.",
    "objectives": [
      "Call attachShadow({ mode: 'open' }) on a custom element",
      "Explain open vs closed shadow root",
      "Render HTML and CSS inside shadowRoot",
      "Understand why global CSS does not pierce shadow boundary"
    ],
    "whatIs": "**Shadow DOM** is a separate DOM tree **inside** an element:\n\n```javascript\nclass UserCard extends HTMLElement {\n  constructor() {\n    super();\n    const shadow = this.attachShadow({ mode: 'open' });\n\n    shadow.innerHTML = `\n      <style>\n        .card { padding: 1rem; border: 1px solid #ccc; border-radius: 8px; }\n        h2 { margin: 0; color: navy; }\n      </style>\n      <div class=\"card\">\n        <h2><slot name=\"title\">Default</slot></h2>\n        <slot></slot>\n      </div>\n    `;\n  }\n}\ncustomElements.define('user-card', UserCard);\n```\n\n```html\n<!-- Global CSS h2 { color: red } does NOT affect shadow h2 -->\n<user-card>\n  <span slot=\"title\">Alice</span>\n  <p>Developer</p>\n</user-card>\n```\n\n| mode | Meaning |\n|------|---------|\n| open | shadowRoot accessible via element.shadowRoot |\n| closed | shadowRoot hidden — rare, harder to debug |\n\n**Light DOM** = your original children. **Shadow DOM** = internal template rendered by component.",
    "whyUse": "Widget libraries ship CSS that cannot be broken by host page styles. Conflicting .button classes solved.",
    "whenToUse": "**Shadow DOM** encapsulated components. **No shadow** quick prototypes only — styles leak.",
    "steps": [
      {
        "title": "attachShadow",
        "body": "Once per element in constructor."
      },
      {
        "title": "innerHTML template",
        "body": "<style> + markup inside shadow."
      },
      {
        "title": "Verify isolation",
        "body": "Global CSS does not change shadow styles."
      },
      {
        "title": "element.shadowRoot",
        "body": "open mode — DevTools shows #shadow-root."
      },
      {
        "title": "Slots next",
        "body": "Project light DOM children into shadow — next lesson."
      }
    ],
    "example": "```javascript\nconst el = document.querySelector('user-card');\nconsole.log(el.shadowRoot); // open mode only\nconsole.log(el.shadowRoot.querySelector('h2').textContent);\n```",
    "realWorld": "Chrome built-in elements (video, input) use shadow DOM. Material Web Components. Every Lit component.",
    "commonMistakes": "1. **attachShadow twice** — throws error\n2. **Expecting global CSS to style inside** — by design it won't\n3. **closed mode for security** — not real security, just obscurity\n4. **Querying shadow children from document** — use shadowRoot.querySelector",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Shadow DOM.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "attachShadow creates…",
        "options": [
          "A fetch request",
          "An encapsulated DOM subtree",
          "A cookie",
          "IndexedDB store"
        ],
        "answer": 1
      },
      {
        "question": "Global page CSS on shadow internals…",
        "options": [
          "Always applies",
          "Does not cross shadow boundary",
          "Deletes shadow",
          "Runs fetch"
        ],
        "answer": 1
      },
      {
        "question": "mode: 'open' means…",
        "options": [
          "No shadow DOM",
          "shadowRoot is accessible",
          "Closed to JavaScript",
          "CSS only"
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
      "html": "<p id=\"out\">Shadow DOM</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Shadow DOM\nconsole.log(\"Shadow DOM — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "template-element",
    "title": "Template Element",
    "track": "javascript",
    "level": "advanced",
    "order": 177,
    "estimatedMinutes": 28,
    "summary": "The HTML template element holds markup that is inert until cloned — scripts don't run, images don't load. Web components clone template content into shadow roots for efficient reuse.",
    "objectives": [
      "Use <template> to store reusable HTML fragments",
      "Clone content with template.content.cloneNode(true)",
      "Explain why template content is inert",
      "Combine template with custom elements"
    ],
    "whatIs": "```html\n<template id=\"card-tpl\">\n  <style>\n    .card { border: 1px solid #ddd; padding: 1rem; }\n  </style>\n  <div class=\"card\">\n    <h3></h3>\n    <p class=\"body\"></p>\n  </div>\n</template>\n```\n\n```javascript\nconst tpl = document.querySelector('#card-tpl');\nconst clone = tpl.content.cloneNode(true);\n\nclone.querySelector('h3').textContent = 'Todo';\nclone.querySelector('.body').textContent = 'Learn templates';\n\ndocument.body.append(clone); // now active in DOM\n```\n\n| Feature | Behavior |\n|---------|----------|\n| In document | Not rendered, not interactive |\n| .content | DocumentFragment with children |\n| cloneNode(true) | Deep copy for each instance |\n\n**One template, many instances** — efficient for lists and web components.",
    "whyUse": "Define markup once. Avoid duplicate innerHTML strings. Standard pattern in Lit (html`` under the hood).",
    "whenToUse": "**template** repeated UI structures. **innerHTML string** one-off simple inserts. **JSX** in React instead of template element.",
    "steps": [
      {
        "title": "Define template",
        "body": "HTML <template id='...'> with full fragment."
      },
      {
        "title": "content property",
        "body": "DocumentFragment — not a normal element child."
      },
      {
        "title": "cloneNode(true)",
        "body": "Deep clone before each insert."
      },
      {
        "title": "Fill slots",
        "body": "Query clone and set text before append."
      },
      {
        "title": "In shadow",
        "body": "append clone to shadowRoot in constructor."
      }
    ],
    "example": "```javascript\nclass TplCard extends HTMLElement {\n  constructor() {\n    super();\n    const root = this.attachShadow({ mode: 'open' });\n    const tpl = document.getElementById('card-tpl');\n    root.append(tpl.content.cloneNode(true));\n  }\n}\n```",
    "realWorld": "Lit render templates. Stencil.js. Native dialog and table row patterns before frameworks.",
    "commonMistakes": "1. **Appending template itself** — append clone of .content\n2. **Expecting template to render** — invisible until cloned\n3. **Shallow clone** — cloneNode(false) misses nested nodes\n4. **IDs duplicated** — change IDs per instance or use classes",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Template Element.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "template content before clone is…",
        "options": [
          "Visible on page",
          "Inert — not rendered",
          "Always focused",
          "A WebSocket"
        ],
        "answer": 1
      },
      {
        "question": "cloneNode(true) means…",
        "options": [
          "Shallow copy",
          "Deep copy including children",
          "Delete template",
          "Parse JSON"
        ],
        "answer": 1
      },
      {
        "question": "template.content returns…",
        "options": [
          "A string",
          "DocumentFragment",
          "Promise",
          "RegExp"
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
      "html": "<p id=\"out\">Template Element</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Template Element\nconsole.log(\"Template Element — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "shadow-dom-slots",
    "title": "Shadow DOM Slots",
    "track": "javascript",
    "level": "advanced",
    "order": 178,
    "estimatedMinutes": 30,
    "summary": "Slots project light DOM children into designated places in shadow markup — like React children but native. Named slots let callers target specific insertion points.",
    "objectives": [
      "Use default <slot> for unmarked children",
      "Use slot name attribute for named slots",
      "Assign light DOM with slot attribute",
      "Style slotted content with ::slotted()"
    ],
    "whatIs": "```javascript\n// Shadow template inside custom element\n`\n  <header><slot name=\"title\">Untitled</slot></header>\n  <main><slot></slot></main>\n  <footer><slot name=\"footer\"></slot></footer>\n`\n```\n\n```html\n<article-card>\n  <h1 slot=\"title\">My Post</h1>\n  <p>Body paragraph goes to default slot.</p>\n  <small slot=\"footer\">© 2026</small>\n</article-card>\n```\n\n| Concept | Role |\n|---------|------|\n| <slot> | Placeholder in shadow |\n| slot=\"name\" on child | Routes element to named slot |\n| Default slot | Children without slot attribute |\n\n```css\n/* Inside shadow stylesheet */\n::slotted(h1) { color: crimson; }\n::slotted(*) { margin: 0.25rem 0; }\n```\n\nSlotted nodes **stay in light DOM** for accessibility — screen readers traverse them.",
    "whyUse": "Flexible components — same shell, different content. Like passing children to <Button> in React.",
    "whenToUse": "**Slots** customizable component interiors. **No slots** fully self-contained widgets.",
    "steps": [
      {
        "title": "Default slot",
        "body": "<slot></slot> catches unslotted children."
      },
      {
        "title": "Named slot",
        "body": "<slot name='icon'> fallback if empty."
      },
      {
        "title": "slot attribute",
        "body": "Child slot='icon' maps to name."
      },
      {
        "title": "::slotted",
        "body": "Limited styling of projected content from shadow CSS."
      },
      {
        "title": "Fallback content",
        "body": "Text inside <slot> shows when nothing projected."
      }
    ],
    "example": "```javascript\n// assignedNodes tells what's in a slot\nconst slot = shadowRoot.querySelector('slot[name=\"title\"]');\nconsole.log(slot.assignedNodes({ flatten: true }));\n```",
    "realWorld": "Design system Card, Modal, Layout components. Web component tabs with slotted panels.",
    "commonMistakes": "1. **slot attribute on wrong element** — must be direct child (mostly)\n2. **Expecting full style isolation on slotted** — ::slotted limited\n3. **Forgetting fallback** — empty slot looks broken\n4. **Confusing slot name with id** — slot attribute not id",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Shadow DOM Slots.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "slot='title' on a child maps to…",
        "options": [
          "Any div",
          "slot name='title' in shadow",
          "document.cookie",
          "fetch URL"
        ],
        "answer": 1
      },
      {
        "question": "Slotted content lives in…",
        "options": [
          "Shadow DOM only",
          "Light DOM but displays in slot",
          "IndexedDB",
          "CSS file"
        ],
        "answer": 1
      },
      {
        "question": "::slotted() is used in…",
        "options": [
          "Global CSS only",
          "Shadow stylesheet",
          "JSON",
          "WebSocket"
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
      "html": "<p id=\"out\">Shadow DOM Slots</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Shadow DOM Slots\nconsole.log(\"Shadow DOM Slots — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "shadow-dom-styling",
    "title": "Shadow DOM Styling",
    "track": "javascript",
    "level": "advanced",
    "order": 179,
    "estimatedMinutes": 30,
    "summary": "Styles inside shadow DOM are scoped by default — selectors don't leak in or out. This lesson covers :host, CSS variables for theming, and ::slotted limitations.",
    "objectives": [
      "Write scoped CSS inside shadow <style>",
      "Use :host and :host() to style the custom element",
      "Expose theme tokens with CSS custom properties",
      "Understand ::slotted styling limits"
    ],
    "whatIs": "### Encapsulation rules\n\n- Shadow **internal** selectors don't affect outside page\n- Outside **global** selectors don't affect shadow (except inherited properties like font-family)\n\n```css\n/* Inside shadow stylesheet */\n:host {\n  display: block;\n  --accent: hotpink;\n}\n\n:host([disabled]) {\n  opacity: 0.5;\n  pointer-events: none;\n}\n\nbutton {\n  background: var(--accent);\n}\n\n::slotted(a) {\n  color: var(--accent);\n}\n```\n\nHost page can theme without piercing shadow:\n\n```css\nmy-button { --accent: #2563eb; }\n```\n\n### ::part() (advanced)\n\nElements with `exportparts` allow styled parts from outside — used in design systems for limited styling hooks.",
    "whyUse": "Ship components that look correct on any page. Let consumers theme via CSS variables without breaking internals.",
    "whenToUse": "**:host** component box model. **CSS variables** theming API. **::slotted** light DOM children appearance.",
    "steps": [
      {
        "title": ":host display",
        "body": "Custom elements default inline — :host { display: block }."
      },
      {
        "title": "Attribute selectors",
        "body": ":host([variant='danger']) for modes."
      },
      {
        "title": "CSS variables",
        "body": "Define --token in :host, use var() inside."
      },
      {
        "title": "Inherited props",
        "body": "font-family, color may inherit from outside."
      },
      {
        "title": "No global leaks",
        "body": "button inside shadow won't style page buttons."
      }
    ],
    "example": "```javascript\n// Shadow CSS\n`\n  :host { --size: 1rem; display: inline-block; }\n  .badge { padding: var(--size); background: #eee; }\n`\n```\n\n```css\n/* Page themes the component */\nstatus-badge { --size: 0.5rem; }\n```",
    "realWorld": "Material Design tokens on web components. Salesforce theming. Cross-framework design systems.",
    "commonMistakes": "1. **Trying to style shadow internals from page** — use variables or parts\n2. **Forgetting :host display** — layout breaks\n3. **::slotted complex selectors** — only simple selectors allowed\n4. **Duplicating all global resets** — inherit what you can",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for Shadow DOM Styling.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": ":host selects…",
        "options": [
          "The shadow root only",
          "The custom element host",
          "document.body",
          "fetch response"
        ],
        "answer": 1
      },
      {
        "question": "Page can theme shadow via…",
        "options": [
          "Breaking encapsulation",
          "CSS custom properties on host",
          "innerHTML only",
          "Cookies"
        ],
        "answer": 1
      },
      {
        "question": "Shadow internal button styles…",
        "options": [
          "Style all page buttons",
          "Only shadow buttons",
          "Delete DOM",
          "Run RegExp"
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
      "html": "<p id=\"out\">Shadow DOM Styling</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "// Shadow DOM Styling\nconsole.log(\"Shadow DOM Styling — practice in DevTools Console (F12)\");"
    }
  },
  {
    "slug": "regexp-patterns-flags",
    "title": "RegExp: Patterns and Flags",
    "track": "javascript",
    "level": "advanced",
    "order": 180,
    "estimatedMinutes": 32,
    "summary": "Regular expressions match patterns in strings — literals /pattern/flags or new RegExp('pattern', 'flags'). This lesson covers syntax, common flags, and when regex beats string methods.",
    "objectives": [
      "Create regex with /pattern/ and new RegExp()",
      "Use flags i, g, m, s and know their effects",
      "Test patterns with .test() and .exec()",
      "Escape special regex characters in patterns"
    ],
    "whatIs": "```javascript\nconst re1 = /hello/i;           // literal — i = case insensitive\nconst re2 = new RegExp('hello', 'i');\n\nconsole.log(re1.test('Hello World')); // true\n\n// Common flags\n// i — ignore case\n// g — global, find all matches (not just first)\n// m — multiline ^ $ match line boundaries\n// s — dotall, . matches newlines\n\nconst digits = /\\d+/g;\nconsole.log('a1b22c'.match(digits)); // ['1', '22']\n\n// Special chars must be escaped in pattern: . * + ? ^ $ { } [ ] \\ | ( )\nconst price = /\\$\\d+\\.\\d{2}/;\nconsole.log(price.test('$19.99')); // true\n```\n\n| Method | Returns |\n|--------|---------|\n| re.test(str) | boolean |\n| re.exec(str) | match array or null |\n| str.match(re) | matches (depends on g flag) |",
    "whyUse": "Validate emails, parse logs, extract IDs, search-replace in editors. Ubiquitous in forms and data cleaning.",
    "whenToUse": "**RegExp** pattern matching. **includes/startsWith** simple substring. **Parser** for complex structured text (HTML, JSON).",
    "steps": [
      {
        "title": "Literal vs constructor",
        "body": "/pat/flags or new RegExp('pat','flags') for dynamic patterns."
      },
      {
        "title": "test()",
        "body": "Quick boolean check — re.test(str)."
      },
      {
        "title": "g flag",
        "body": "Without g, methods stop at first match."
      },
      {
        "title": "Escape backslash",
        "body": "In strings '\\\\d' — in literals /\\d/."
      },
      {
        "title": "Special chars",
        "body": "Escape . * + ? etc. when matching literally."
      }
    ],
    "example": "```javascript\nfunction isValidUsername(name) {\n  return /^[a-z][a-z0-9_]{2,15}$/i.test(name);\n}\nconsole.log(isValidUsername('alice'));  // true\nconsole.log(isValidUsername('2bad'));   // false\n```",
    "realWorld": "Password strength checks. Syntax highlighting. grep and IDE search. Apache log parsing.",
    "commonMistakes": "1. **Forgetting g on replace-all** — only first replaced\n2. **Double-escaping in strings** — \\\\d in string vs \\d in literal\n3. **Regex for HTML parsing** — use DOM parser instead\n4. **Catastrophic backtracking** — avoid nested quantifiers on long input",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RegExp: Patterns and Flags by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RegExp: Patterns and Flags example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RegExp: Patterns and Flags: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RegExp: Patterns and Flags to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Flag i means…",
        "options": [
          "Global all matches",
          "Case insensitive",
          "Multiline only",
          "JSON mode"
        ],
        "answer": 1
      },
      {
        "question": "re.test('Hello') with /hello/i returns…",
        "options": [
          "false",
          "true",
          "null",
          "throws always"
        ],
        "answer": 1
      },
      {
        "question": "Flag g on match means…",
        "options": [
          "One match only",
          "Find all matches",
          "Ignore case",
          "Delete string"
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
      "html": "<p id=\"out\">RegExp: Patterns and Flags</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const re = /hello/i;\nconsole.log(re.test('Hello World'));\nconsole.log('\\d+'.match('abc123'));"
    }
  },
  {
    "slug": "regexp-character-classes",
    "title": "RegExp: Character Classes",
    "track": "javascript",
    "level": "advanced",
    "order": 181,
    "estimatedMinutes": 30,
    "summary": "Character classes match one character from a set — digits, word chars, or custom ranges in brackets. This lesson covers \\d \\w \\s, [abc], and negated [^abc].",
    "objectives": [
      "Use shorthand classes \\d \\w \\s and uppercase negations",
      "Build custom classes with [ ] and ranges",
      "Negate with [^ ]",
      "Match unicode and special cases carefully"
    ],
    "whatIs": "```javascript\n// Shorthand classes\n/\\d/.test('5');    // digit [0-9]\n/\\w/.test('a');    // word [A-Za-z0-9_]\n/\\s/.test(' ');    // whitespace\n\n/\\D/.test('a');    // non-digit\n/\\W/.test('!');    // non-word\n/\\S/.test('x');    // non-whitespace\n\n// Custom class — one char from set\n/[aeiou]/.test('e');     // true\n/[a-z]/.test('M');       // false — lowercase only\n/[A-Za-z0-9]/.test('Z'); // true\n\n// Negated class\n/[^0-9]/.test('a');  // true — not a digit\n/[^aeiou]/.test('b'); // true\n\n// Phone fragment\nconst phone = /\\d{3}-\\d{4}/;\nconsole.log(phone.test('555-1234')); // true\n```\n\n| Pattern | Matches |\n|---------|---------|\n| [abc] | a, b, or c |\n| [a-z] | any lowercase letter |\n| [^abc] | anything except a, b, c |\n| . | any char (except newline without s flag) |",
    "whyUse": "Validate phone, postal code, hex color, alphanumeric IDs — precise single-character rules.",
    "whenToUse": "**Character classes** per-char constraints. **Anchors ^ $** full string validation. **Multiple classes** for format patterns.",
    "steps": [
      {
        "title": "Shorthand",
        "body": "\\d \\w \\s — memorize the big three."
      },
      {
        "title": "Custom brackets",
        "body": "[A-Z] range inside class."
      },
      {
        "title": "Negation",
        "body": "[^...] means NOT in set."
      },
      {
        "title": "Dot literal",
        "body": "Match period as \\. outside or [.] inside class."
      },
      {
        "title": "Combine",
        "body": "/^[a-z]+$/ — full string lowercase letters."
      }
    ],
    "example": "```javascript\nconst hexColor = /^#[0-9A-Fa-f]{6}$/;\nconsole.log(hexColor.test('#FF5733')); // true\nconsole.log(hexColor.test('#GGG'));    // false\n```",
    "realWorld": "Form validators. Credit card BIN patterns. Log level extractors ([ERROR]).",
    "commonMistakes": "1. **[-] range typo** — [-a] puts - first; [a-z] is range\n2. **. means any char** — escape as \\. for literal dot\n3. **\\w is ASCII-centric** — unicode letters may need \\p{L} with u flag\n4. **Class matches ONE char** — use + for sequences",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RegExp: Character Classes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RegExp: Character Classes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RegExp: Character Classes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RegExp: Character Classes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "\\d matches…",
        "options": [
          "Any letter",
          "A digit 0-9",
          "Whitespace only",
          "Start of string"
        ],
        "answer": 1
      },
      {
        "question": "[^abc] means…",
        "options": [
          "Only a b c",
          "Any char except a, b, c",
          "Exactly abc",
          "Global flag"
        ],
        "answer": 1
      },
      {
        "question": "[0-9] matches…",
        "options": [
          "Nine chars",
          "One digit character",
          "Nothing",
          "Word char"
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
      "html": "<p id=\"out\">RegExp: Character Classes</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(/\\d{3}-\\d{4}/.test('555-1234'));"
    }
  },
  {
    "slug": "regexp-quantifiers",
    "title": "RegExp: Quantifiers",
    "track": "javascript",
    "level": "advanced",
    "order": 182,
    "estimatedMinutes": 30,
    "summary": "Quantifiers repeat the previous token — +, *, ?, {n,m}. This lesson controls how many times a pattern element matches and avoids greedy pitfalls.",
    "objectives": [
      "Use + * ? for one-or-more, zero-or-more, optional",
      "Use {n} and {n,m} for exact and bounded counts",
      "Understand greedy vs lazy quantifiers",
      "Combine quantifiers with groups for repetition"
    ],
    "whatIs": "```javascript\n/a+/.test('aaa');      // one or more a\n/a*/.test('');         // zero or more — empty matches!\n/a?/.test('');          // zero or one — optional\n\n/colou?r/.test('color');  // true — u optional\n/colou?r/.test('colour'); // true\n\n/\\d{3}/.test('1234');    // true — 3 digits somewhere\n/^\\d{3}$/.test('1234');  // false — entire string must be 3 digits\n\n/a{2,4}/.test('aaa');     // 2 to 4 a's\n\n// Greedy (default) vs lazy\nconst greedy = /<.*>/;\nconsole.log('<a><b>'.match(greedy)[0]); // '<a><b>' — eats everything\n\nconst lazy = /<.*?>/;\nconsole.log('<a><b>'.match(lazy)[0]); // '<a>' — shortest match\n```\n\n| Quantifier | Meaning |\n|------------|---------|\n| * | 0 or more |\n| + | 1 or more |\n| ? | 0 or 1 |\n| {3} | exactly 3 |\n| {2,5} | 2 to 5 |\n| *? +? ?? | lazy versions |",
    "whyUse": "Optional file extensions, repeated separators, HTML-ish tags (careful), variable-length IDs.",
    "whenToUse": "**Quantifiers** variable length. **No quantifier** exact single char. **Lazy** when shortest match needed.",
    "steps": [
      {
        "title": "Optional ?",
        "body": "colou?r — British and American spelling."
      },
      {
        "title": "Exact {n}",
        "body": "\\d{4} for four-digit year."
      },
      {
        "title": "Range {n,m}",
        "body": "Password length {8,64}."
      },
      {
        "title": "Greedy default",
        "body": ".* goes as far as possible."
      },
      {
        "title": "Lazy *?",
        "body": "Add ? after quantifier for shortest."
      }
    ],
    "example": "```javascript\nconst tag = /<title>.*?<\\/title>/;\nconst html = '<title>Page</title><body>';\nconsole.log(html.match(tag)[0]); // <title>Page</title>\n```",
    "realWorld": "CSV field splitting. URL path segment matching. Stripping optional query params.",
    "commonMistakes": "1. **.* on huge strings** — catastrophic backtracking risk\n2. **Forgetting ^ $** — \\d{4} matches substring not whole\n3. **a+ vs a{1,}** — same meaning, pick readable form\n4. **Lazy when greedy needed** — wrong match boundaries",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RegExp: Quantifiers by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RegExp: Quantifiers example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RegExp: Quantifiers: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RegExp: Quantifiers to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "? quantifier means…",
        "options": [
          "One or more",
          "Zero or one",
          "Exactly two",
          "Global flag"
        ],
        "answer": 1
      },
      {
        "question": "\\d{4} without anchors matches…",
        "options": [
          "Only entire string",
          "Four digits somewhere in string",
          "Nothing ever",
          "Letters only"
        ],
        "answer": 1
      },
      {
        "question": "Lazy .*? matches…",
        "options": [
          "Longest possible",
          "Shortest possible",
          "No characters",
          "Only digits"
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
      "html": "<p id=\"out\">RegExp: Quantifiers</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log(/a+/.test('aaa'));\nconsole.log(/colou?r/.test('color'));"
    }
  },
  {
    "slug": "regexp-capturing-groups",
    "title": "RegExp: Capturing Groups",
    "track": "javascript",
    "level": "advanced",
    "order": 183,
    "estimatedMinutes": 32,
    "summary": "Parentheses create capturing groups — extract parts of a match for replacement and parsing. This lesson covers groups, backreferences, and non-capturing (?:) groups.",
    "objectives": [
      "Create capturing groups with ( )",
      "Access captures from match result indices",
      "Use $1 $2 in replace strings",
      "Use (?: ) for grouping without capture"
    ],
    "whatIs": "```javascript\nconst match = 'John 25'.match(/(\\w+) (\\d+)/);\nconsole.log(match[0]); // 'John 25' — full match\nconsole.log(match[1]); // 'John' — group 1\nconsole.log(match[2]); // '25'   — group 2\n\n// Named groups (modern)\nconst m = '2026-06-05'.match(/(?<year>\\d{4})-(?<month>\\d{2})/);\nconsole.log(m.groups.year);  // 2026\nconsole.log(m.groups.month); // 06\n\n// Replace with captures\n'John 25'.replace(/(\\w+) (\\d+)/, '$2 years: $1');\n// '25 years: John'\n\n// Non-capturing — group for quantifier only\n/(?:https?:\\/\\/)[^\\s]+/.test('https://x.com'); // true\n```\n\n| Syntax | Purpose |\n|--------|---------|\n| (abc) | Capture group 1, 2, … |\n| (?:abc) | Group without capture |\n| (?<name>…) | Named capture |\n| \\1 in pattern | Backreference to group 1 |",
    "whyUse": "Parse dates, names, URLs into parts. Regex replace with reordered segments. Log format extraction.",
    "whenToUse": "**Capturing** extract fields. **(?:)** when you need grouping but not numbered $1. **split** simpler delimiter cuts.",
    "steps": [
      {
        "title": "match indices",
        "body": "match[1] first group, match[2] second."
      },
      {
        "title": "replace $n",
        "body": "'$1' inserts capture in replacement string."
      },
      {
        "title": "Named groups",
        "body": "m.groups.name — readable access."
      },
      {
        "title": "Non-capturing",
        "body": "(?:https?) — don't shift group numbers."
      },
      {
        "title": "Nested groups",
        "body": "Numbered left to right by opening (."
      }
    ],
    "example": "```javascript\nfunction parsePoint(str) {\n  const m = str.match(/^\\((\\d+),\\s*(\\d+)\\)$/);\n  if (!m) return null;\n  return { x: Number(m[1]), y: Number(m[2]) };\n}\nconsole.log(parsePoint('(10, 20)')); // { x: 10, y: 20 }\n```",
    "realWorld": "Date reformatting in spreadsheets. URL router path params. sed-style text transforms.",
    "commonMistakes": "1. **Wrong $ in replace** — '$$1' vs '$1' escaping rules\n2. **Extra captures shift numbers** — use (?:) to avoid\n3. **Undefined groups** — optional groups may be undefined\n4. **match without g** — only first match returned",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RegExp: Capturing Groups by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RegExp: Capturing Groups example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RegExp: Capturing Groups: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RegExp: Capturing Groups to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "match[1] is…",
        "options": [
          "Full match",
          "First capturing group",
          "CSS class",
          "fetch status"
        ],
        "answer": 1
      },
      {
        "question": "(?:abc) is…",
        "options": [
          "Named group",
          "Non-capturing group",
          "Global flag",
          "Character class"
        ],
        "answer": 1
      },
      {
        "question": "replace with $1 inserts…",
        "options": [
          "Literal dollar one",
          "First capture text",
          "Entire string twice",
          "Nothing"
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
      "html": "<p id=\"out\">RegExp: Capturing Groups</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "const match = 'John 25'.match(/(\\w+) (\\d+)/);\nconsole.log(match[1], match[2]);"
    }
  },
  {
    "slug": "regexp-methods",
    "title": "RegExp and String Methods",
    "track": "javascript",
    "level": "advanced",
    "order": 184,
    "estimatedMinutes": 32,
    "summary": "String and RegExp methods work together — match, replace, search, split. This lesson maps which method to use and how the g flag changes return values.",
    "objectives": [
      "Use str.match, replace, search, split with regex",
      "Use re.test, exec, and flags correctly",
      "Choose replace vs replaceAll for global substitution",
      "Handle null returns from match"
    ],
    "whatIs": "```javascript\nconst str = 'a1b2c3';\n\n// String methods\nstr.match(/\\d/g);           // ['1','2','3']\nstr.match(/\\d/);            // ['1', ...] with index — no g\nstr.search(/\\d/);           // 1 — index of first match or -1\nstr.replace(/\\d/g, 'X');    // 'aXbXcX'\nstr.replaceAll('a', 'z');    // string only — or /a/g\nstr.split(/[,\\s]+/);        // split on comma or whitespace\n\n// RegExp methods\n/\\d+/.test(str);            // true\nconst re = /\\d/g;\nre.exec(str);                // { 0:'1', index:1 } — advance with g\nre.exec(str);                // next match '2'\n\n// replace with function\n'John 25'.replace(/(\\w+) (\\d+)/, (_, name, age) => {\n  return name + ' is ' + age;\n});\n```\n\n| Task | Method |\n|------|--------|\n| Boolean check | re.test(str) |\n| First match index | str.search(re) |\n| All matches | str.match(/re/g) or matchAll |\n| Transform | str.replace(re, repl) |\n| Tokenize | str.split(re) |",
    "whyUse": "Data cleaning pipelines, template engines, input masks, code formatters — all string method + regex combos.",
    "whenToUse": "**test** yes/no. **match/matchAll** extract. **replace** transform. **split** parse lists.",
    "steps": [
      {
        "title": "test vs match",
        "body": "test → boolean; match → array or null."
      },
      {
        "title": "g on match",
        "body": "With g: all matches array. Without: details + groups."
      },
      {
        "title": "replaceAll",
        "body": "String replaceAll or replace with /g."
      },
      {
        "title": "replace callback",
        "body": "Function receives captures as args."
      },
      {
        "title": "matchAll iterator",
        "body": "[...str.matchAll(/re/g)] for all with groups."
      }
    ],
    "example": "```javascript\nfunction maskEmail(email) {\n  return email.replace(\n    /^(.{2})(.*)(@.+)$/,\n    (_, start, middle, domain) => start + '*'.repeat(middle.length) + domain\n  );\n}\nconsole.log(maskEmail('alice@example.com'));\n```",
    "realWorld": "IDE find-replace. ESLint auto-fix rules. Markdown parsers. Phone number formatting.",
    "commonMistakes": "1. **match returns null** — always null-check before [0]\n2. **replace without g** — only first occurrence\n3. **Mutating g regex** — exec loop shares lastIndex state\n4. **replace string $ rules** — $$ for literal dollar",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RegExp and String Methods by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RegExp and String Methods example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RegExp and String Methods: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RegExp and String Methods to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "str.search(/x/) returns…",
        "options": [
          "Match array",
          "Index or -1",
          "Boolean",
          "RegExp object"
        ],
        "answer": 1
      },
      {
        "question": "replace without g flag…",
        "options": [
          "Replaces all",
          "Replaces first match only",
          "Throws",
          "Returns null always"
        ],
        "answer": 1
      },
      {
        "question": "str.match(/\\d/g) on 'a1b2' returns…",
        "options": [
          "null",
          "['1','2']",
          "true",
          "1"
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
      "html": "<p id=\"out\">RegExp and String Methods</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": "console.log('a1b2'.replace(/\\d/g, 'X'));\nconsole.log('hi'.search(/i/));"
    }
  }
];
