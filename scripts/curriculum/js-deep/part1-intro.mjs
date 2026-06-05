import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART1_INTRO = {
  "history-of-javascript": deep(
    24,
    "JavaScript went from a 10-day browser experiment to the language powering the web, servers, and apps. This lesson gives you the timeline so modern features and quirks make sense.",
    [
      "Name who created JavaScript and why it was built",
      "Identify major ECMAScript milestones (ES5, ES2015, yearly releases)",
      "Explain why JavaScript and Java are unrelated",
      "Connect history to why old patterns (var) still appear in codebases",
    ],
    {
      whatIs: `### 1995 — born in a hurry

**Brendan Eich** created JavaScript in about **10 days** at Netscape. The browser needed a language for **interactive pages** — things like form validation and animations without full page reloads.

Original name: **LiveScript** → renamed **JavaScript** for marketing (similar name to Java, but **completely different languages**).

### Evolution timeline

| Year | Milestone | What changed |
|------|-----------|--------------|
| 1997 | ECMAScript standard (ES1) | Official spec — "ECMAScript" = spec name, "JavaScript" = implementation |
| 2009 | ES5 | JSON, strict mode, better object tools |
| 2015 | ES2015 (ES6) | \`let\`/\`const\`, classes, modules, arrow functions — **modern JS starts here** |
| 2016+ | Yearly releases | ES2017, ES2018… optional chaining, async improvements |

### Why history matters to you

- **var** exists because ES5 had no \`let\`/\`const\`
- **Babel** exists because teams need new syntax on older browsers
- Interviewers ask "ES6 features" — they mean ES2015+

JavaScript won because it was the **only language built into browsers**. That is still true today.`,
      whyUse: "- Understand why JS has both old and new syntax side by side\n- Read job posts mentioning ES6+ with confidence\n- Know TC39 evolves the language yearly — you keep learning",
      whenToUse: "Reference this when you see `var` in legacy code, when choosing build tools, or when someone asks 'why is JavaScript called JavaScript?'",
      steps: [
        { title: "Memorize the origin story", body: "Netscape, 1995, Brendan Eich, interactive web pages. Ten days — explains some quirks." },
        { title: "Mark ES2015 on your mental timeline", body: "ES2015 = ES6 = `let`, `const`, arrow functions, classes, modules. **Your course teaches modern JS built on this.**" },
        { title: "Learn the naming", body: "**ECMAScript** = specification document. **JavaScript** = what Chrome/V8 actually runs. **TypeScript** compiles to JavaScript." },
        { title: "Run the timeline code", body: "Open Live Demo — comments walk through releases. Add `console.log('I am learning modern ES2015+ JS')`." },
        { title: "Connect to today", body: "Next.js, React, Node — all JavaScript. The 1995 browser language now runs everywhere." },
      ],
      example: `\`\`\`javascript
// Timeline in comments — run in Console
console.log('ECMAScript = the spec, JavaScript = the language');
console.log('ES2015 brought: let, const, arrow functions, classes');
\`\`\`

**Takeaway:** When docs say "ES2015 feature" — they mean modern JavaScript you should use today.`,
      realWorld: "VS Code, Slack desktop, and Figma plugins use JavaScript/TypeScript. Banks still maintain ES5-era files while new code uses ES2020+.",
      commonMistakes: `1. **Thinking JavaScript = Java** — Different languages, different design
2. **Ignoring ES2015** — "I'll learn old JS first" slows you down
3. **Assuming browsers support everything** — check caniuse.com for new APIs
4. **Believing JS is 'just for buttons'** — servers, ML tooling, mobile apps use it`,
      tryIt: `Write 3 sentences in your notes: (1) who created JS, (2) what ES2015 added, (3) one place JS runs besides the browser.`,
      quiz: quiz5([
        q("JavaScript was created primarily for…", ["Database queries", "Interactive web pages in browsers", "Operating systems", "CSS styling"], 1),
        q("ES2015 is also commonly called…", ["ES1", "ES6", "Python 3", "HTML5"], 1),
        q("JavaScript and Java are…", ["The same language", "Unrelated languages despite similar names", "Both CSS preprocessors", "Both databases"], 1),
      ]),
    }
  ),

  "javascript-versions": deep(
    26,
    "ECMAScript versions add features to JavaScript every year. This lesson explains how versioning works, what ES2015/ES2020 mean, and how to know if a feature works in your target browser.",
    [
      "Define ECMAScript vs JavaScript vs engine (V8)",
      "Read version labels like ES2015 and ES2022",
      "Use caniuse.com mindset for feature support",
      "Explain what Babel/transpilers do at a high level",
    ],
    {
      whatIs: `### Three names you will see

| Name | What it is |
|------|------------|
| **ECMAScript** | Official specification (TC39 committee writes it) |
| **JavaScript** | Implementation in Chrome (V8), Firefox (SpiderMonkey), Safari (JavaScriptCore) |
| **ES20XX** | Edition year — ES2015, ES2020, ES2024 |

After ES2015, releases are **yearly** instead of rare huge updates.

### Important feature waves

**ES2015 (ES6):** \`let\`/\`const\`, arrow functions, classes, modules, template literals, destructuring

**ES2020:** Optional chaining \`obj?.prop\`, nullish coalescing \`??\`

**ES2022:** Top-level await, class fields, \`Array.at()\`

### Browser support reality

Engines implement spec at different speeds. **caniuse.com** shows support tables.

**Transpilers (Babel)** rewrite new syntax → older syntax so more browsers run your code.

\`\`\`javascript
// You write (ES2020):
const city = user?.address?.city ?? 'Unknown';

// Older browser might need Babel output with && checks
\`\`\``,
      whyUse: "- Avoid using features that break in your users' browsers\n- Understand job requirements: 'ES6+' = modern JavaScript\n- Know why build tools exist in every professional project",
      whenToUse: "**Check compatibility** before using brand-new APIs. **Default to modern syntax** in learning and greenfield projects — DevLearn targets current browsers.",
      steps: [
        { title: "Read ES2015 feature list", body: "Arrow functions, let/const, modules — you'll learn each in this track." },
        { title: "Try optional chaining preview", body: "`const x = {}?.missing?.deep` — no error, returns undefined. (Full lesson later.)" },
        { title: "Visit caniuse.com", body: "Search 'arrow functions' — see green = supported. Habit for real projects." },
        { title: "Understand Babel in one sentence", body: "Babel converts **your** modern code into **older** syntax for wider support." },
        { title: "Run version demo", body: "Live Demo logs which features you're learning. Add a comment with today's year release you'd look up." },
      ],
      example: `\`\`\`javascript
// ES2015 — template literals
const name = 'Alice';
console.log(\`Hello, \${name}\`);

// ES2020 — nullish coalescing
const count = 0;
console.log(count ?? 10); // 0 kept

// ES2022 — Array.at (negative index)
const arr = [10, 20, 30];
console.log(arr.at(-1)); // 30
\`\`\`

Run each block. Note which features fail in very old browsers — that's why tools exist.`,
      realWorld: "Create React App and Vite use Babel/esbuild. Next.js targets modern browsers by default. Enterprise apps may support IE11 legacy — rare now.",
      commonMistakes: `1. **Chasing every new feature** — master fundamentals first
2. **Assuming Node version = browser version** — check both
3. **Skipping package.json "engines"** — Node projects declare minimum version
4. **Using stage-3 proposals in production** without team agreement`,
      tryIt: `Pick 3 features from this lesson. For each, write: what it does in one sentence. Look one up on caniuse.com.`,
      quiz: quiz5([
        q("ES2015 is the same as…", ["ES1", "ES6", "CSS3", "HTML4"], 1),
        q("caniuse.com shows…", ["Git commits", "Browser feature support", "npm downloads", "Salary data"], 1),
        q("Babel primarily…", ["Styles CSS", "Transpiles modern JS to older syntax", "Replaces HTML", "Runs SQL"], 1),
      ]),
    }
  ),

  "how-to-run-javascript": deep(
    28,
    "You can run JavaScript in the browser console, inside HTML script tags, in Node.js, and in online playgrounds. This lesson shows every path so you never wonder 'where does this code execute?'",
    [
      "Run code in Chrome DevTools Console",
      "Embed script in HTML and see page + console output",
      "Explain when to use browser vs Node.js",
      "Use DevLearn Live Demo as your practice environment",
    ],
    {
      whatIs: `### Four ways to run JavaScript

| Method | Where | Best for |
|--------|-------|----------|
| **Console (F12)** | Any website | Quick experiments, debugging |
| **\`<script>\` in HTML** | .html file | Learning, small pages |
| **Node.js** | Terminal: \`node file.js\` | Servers, scripts, tooling |
| **Online IDE** | CodePen, Sandpack | Sharing snippets |

### Browser path

\`\`\`html
<script>
  console.log('Runs when page loads');
</script>
\`\`\`

Or external file:
\`\`\`html
<script src="app.js"></script>
\`\`\`

### Node.js path

\`\`\`bash
node app.js
\`\`\`

Same language — different APIs. Browser has \`document\`; Node has \`fs\` for files.

### DevLearn Live Demo

Combines HTML + JS panel — same as real development, with instant Run.`,
      whyUse: "- **Console** — fastest feedback loop while learning\n- **HTML script** — see JS change the page\n- **Node** — backend career path uses same language\n- Multiple environments = professional flexibility",
      whenToUse: "**Console** — one-liners, testing syntax.\n**HTML file** — DOM lessons, small UI.\n**Node** — APIs, file processing, CLIs.\n**DevLearn** — structured lessons with starter code.",
      steps: [
        { title: "Console: 2 + 2", body: "F12 → Console → type `2 + 2` → Enter. Result: 4." },
        { title: "Console: multi-line", body: "Shift+Enter for new line. Paste a 3-line script with `let x = 1; console.log(x);`" },
        { title: "Live Demo: page output", body: "Run starter code. See Console message AND page text update from `document.getElementById`." },
        { title: "Understand Node (conceptual)", body: "Install Node from nodejs.org. `node -e \"console.log('hi')\"` runs JS in terminal — no browser." },
        { title: "Pick your default", body: "For this course: **Live Demo first**, Console second, VS Code project when building apps." },
      ],
      example: `\`\`\`javascript
// Runs in browser Console OR Live Demo OR Node
console.log('This runs in browser or Node');

// Browser-only (needs document):
// document.body.style.background = 'lightyellow';
\`\`\`

**Rule:** If code uses \`document\` or \`window\`, it needs a browser. Pure \`console.log\` and math work in Node too.`,
      realWorld: "Developers keep Console open all day. CI pipelines run `node test.js`. Next.js runs JS on server and client.",
      commonMistakes: `1. **Pasting unknown code in Console on banking sites** — security risk; use blank tab or DevLearn
2. **Script in \`<head>\` before HTML exists** — DOM elements not found; use defer or script at end
3. **Expecting document in Node** — ReferenceError
4. **Not opening Console** — miss errors; page looks broken with no clue`,
      tryIt: `1. Console: log your name\n2. Live Demo: change the logged message\n3. Write one sentence: when you'd use Node vs browser`,
      quiz: quiz5([
        q("Fastest way to try one line of JS on a webpage?", ["Reinstall Windows", "DevTools Console", "Print PDF", "Edit CSS only"], 1),
        q("document.getElementById requires…", ["Node.js only", "A browser environment", "SQL database", "Git"], 1),
        q("node file.js runs JavaScript in…", ["The terminal without browser UI", "Microsoft Word", "Figma", "CSS file"], 0),
      ]),
    }
  ),

  "manuals-and-specs": deep(
    22,
    "When you're stuck, official docs beat random tutorials. This lesson teaches you to use MDN and the ECMAScript spec mindset — so you can verify answers yourself after this course.",
    [
      "Use MDN as your primary JavaScript reference",
      "Know what the ECMAScript spec is for",
      "Read a MDN page structure: syntax, examples, browser compatibility",
      "Avoid outdated blog posts for syntax questions",
    ],
    {
      whatIs: `### MDN Web Docs — your daily reference

**URL:** developer.mozilla.org

MDN is maintained by Mozilla + community. For each JavaScript feature you get:

- **Syntax** — how to write it
- **Parameters / return values**
- **Examples** — runnable patterns
- **Browser compatibility** — support tables

**Example:** Search "Array map MDN" → official \`map\` documentation.

### ECMAScript specification

**URL:** tc39.es/ecma262/

The **legal definition** of the language — dense, for implementers and language lawyers. You rarely read it as a beginner; you use MDN which translates it.

### javascript.info

Another excellent tutorial reference — deep explanations. **DevLearn aims to be your first pass**; MDN is verification when you need exact syntax.

### How to read MDN efficiently

1. Skim **Description**
2. Copy **Example** into Console
3. Check **Compatibility** if feature is new
4. Ignore SEO spam sites on Google`,
      whyUse: "- **Correct syntax** — MDN is updated with language changes\n- **Interview prep** — 'I'd check MDN' shows professionalism\n- **Long career** — you cannot memorize every method; you learn to look up fast",
      whenToUse: "**MDN:** 'What does `slice` vs `splice` do?'\n**Spec:** settling edge-case debates, library authors\n**DevLearn:** first-time learning with guided path\n**Stack Overflow:** specific error messages (verify answers against MDN)",
      steps: [
        { title: "Open MDN Array.prototype.map", body: "Note sections: Description, Syntax, Examples, Specifications, Browser compatibility." },
        { title: "Run MDN's example in Console", body: "Copy their `map` example. Modify it. MDN examples are tested." },
        { title: "Bookmark MDN JavaScript guide", body: "MDN JavaScript Guide — table of contents for entire language." },
        { title: "Know spec exists", body: "If MDN links 'ECMAScript spec' — that's the source of truth." },
        { title: "Practice lookup", body: "Look up `parseInt` on MDN. Find one gotcha (hint: radix parameter)." },
      ],
      example: `When you see unknown code:

\`\`\`javascript
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
\`\`\`

**Lookup path:** MDN → Array → map → read "creates new array with callback result."

**DevLearn teaches concepts; MDN confirms details.**`,
      realWorld: "Senior devs have MDN open daily. ESLint rules link to MDN. TypeScript docs reference ECMAScript behavior.",
      commonMistakes: `1. **Random tutorial sites** — outdated \`var\` examples, wrong APIs
2. **ChatGPT without verification** — hallucinated methods; always test
3. **Reading spec as beginner** — use MDN first
4. **Not checking compatibility** — shipping code that fails Safari`,
      tryIt: `Look up **String.includes** on MDN. Write: (1) what it returns, (2) one example, (3) one related method from the same page.`,
      quiz: quiz5([
        q("Primary beginner-friendly JS reference?", ["MDN Web Docs", "Random forum from 2009", "CSS tricks only", "Excel help"], 0),
        q("ECMAScript spec is mainly for…", ["Replacing MDN for day one", "Precise language definition", "HTML layout", "Git commands"], 1),
        q("Before using a new API in production you should check…", ["Browser compatibility", "Font color only", "Twitter trends", "Monitor size"], 0),
      ]),
    }
  ),

  "code-editors-js": deep(
    24,
    "VS Code is the industry-standard editor for JavaScript. This lesson sets up your environment: extensions, formatting, and habits that professional teams use from day one.",
    [
      "Install VS Code and essential extensions (ESLint, Prettier)",
      "Explain what IntelliSense/autocomplete gives you",
      "Format code consistently on save",
      "Open integrated terminal for Node and npm commands",
    ],
    {
      whatIs: `### VS Code — free, dominant, extensible

**Download:** code.visualstudio.com

Why teams use it:
- **IntelliSense** — autocomplete for JS/TS, parameter hints
- **Integrated terminal** — run \`node\`, \`npm\` inside editor
- **Extensions** — ESLint, Prettier, GitLens, Live Server
- **Debugger** — breakpoints in JS files

### Essential extensions for JavaScript

| Extension | Purpose |
|-----------|---------|
| **ESLint** | Finds bugs and bad patterns |
| **Prettier** | Auto-formats code style |
| **Live Server** | Local HTML preview with reload |

### Settings that matter

\`\`\`json
"editor.formatOnSave": true
"editor.defaultFormatter": "esbenp.prettier-vscode"
\`\`\`

Consistent formatting = readable team code.

### File workflow

\`\`\`
my-project/
  index.html
  app.js
  package.json  (later, for Node/npm)
\`\`\`

Open folder in VS Code — not just single files — for full project support.`,
      whyUse: "- Catch typos before run time with ESLint\n- Save time with autocomplete on object methods\n- Match what employers expect on day one\n- Debug with breakpoints instead of only console.log",
      whenToUse: "**VS Code** for all real projects. **DevLearn Live Demo** for in-lesson snippets. **Console** for one-liners. Move to VS Code when building multi-file apps.",
      steps: [
        { title: "Install VS Code", body: "Download, open, complete first-run setup." },
        { title: "Install ESLint + Prettier", body: "Extensions panel → search → Install → Reload if prompted." },
        { title: "Create practice folder", body: "`learn-js/index.html` + `app.js`. Open **folder** in VS Code." },
        { title: "Enable format on save", body: "Settings → format on save → Prettier as default formatter." },
        { title: "Open terminal in VS Code", body: "View → Terminal. Run `node -v` to verify Node if installed." },
      ],
      example: `Minimal \`app.js\` in VS Code:

\`\`\`javascript
const greeting = 'Hello from VS Code';
console.log(greeting);
\`\`\`

Right-click → Run (with Code Runner extension) OR terminal: \`node app.js\`

**IntelliSense:** type \`console.\` and see \`log\`, \`warn\`, \`error\` suggestions.`,
      realWorld: "Stack Overflow 2024 surveys: VS Code tops editor usage. React docs assume VS Code. Bootcamps standardize on it.",
      commonMistakes: `1. **Not opening project folder** — extensions and npm break
2. **Ignoring red squiggles** — ESLint warnings often mean real bugs
3. **Inconsistent formatting** — fights in code review; use Prettier
4. **Only using online editors** — miss debugger and Git integration`,
      tryIt: `Set up VS Code with Prettier. Create \`app.js\` with 3 console.log lines. Format document (Shift+Alt+F). Screenshot or note one IntelliSense suggestion you saw.`,
      quiz: quiz5([
        q("Industry-standard free editor for JS?", ["VS Code", "Notepad only", "Photoshop", "Figma"], 0),
        q("ESLint helps by…", ["Finding code problems and bad patterns", "Editing video", "Sending email", "Compiling to Python"], 0),
        q("Prettier primarily…", ["Formats code style automatically", "Runs SQL", "Deploys to AWS", "Draws wireframes"], 0),
      ]),
    }
  ),

  "developer-console": deep(
    30,
    "The browser Developer Console is your X-ray machine for JavaScript. This lesson teaches console.log, error reading, console.table, and debugging habits you'll use every working day.",
    [
      "Open DevTools and use the Console tab confidently",
      "Use console.log, warn, error, and table appropriately",
      "Read red error messages and locate line numbers",
      "Clear console and filter messages during debugging",
    ],
    {
      whatIs: `### Opening DevTools

- **F12** or **Ctrl+Shift+I** (Windows/Linux)
- **Cmd+Option+I** (Mac)
- Right-click page → **Inspect** → **Console** tab

The Console is a **REPL** — Read-Eval-Print Loop. Type JavaScript, press Enter, see result immediately.

### Core console methods

| Method | When to use |
|--------|-------------|
| \`console.log()\` | General output, debugging values |
| \`console.warn()\` | Something suspicious but not fatal |
| \`console.error()\` | Problems, failed operations |
| \`console.table()\` | Arrays of objects — spreadsheet view |
| \`console.time()\` / \`timeEnd()\` | Measure how long code takes |

### Reading errors

\`\`\`
Uncaught ReferenceError: foo is not defined
    at app.js:12
\`\`\`

- **Error type** — ReferenceError = variable doesn't exist
- **Message** — what went wrong
- **Stack trace** — file and **line number** — click to jump in Sources tab

**Yellow warnings** — often deprecated APIs. **Red** — script stopped at that point.`,
      whyUse: "- See output without changing HTML\n- Catch errors during development\n- Inspect variables at runtime\n- Faster than `alert()` debugging",
      whenToUse: "**Always** during development. **Remove or replace** verbose logs before production (or use proper logging libraries). Keep error logging in production.",
      steps: [
        { title: "log, warn, error", body: "Run all three in Console. See color differences — helps scan output." },
        { title: "Log objects and arrays", body: "`console.log({name:'Alice', age:25})` — expand object in Console UI." },
        { title: "console.table", body: "`console.table([{a:1},{a:2}])` — compare to plain log." },
        { title: "Trigger and read an error", body: "`console.log(undefinedVariable)` — read ReferenceError. Note line number." },
        { title: "Clear and filter", body: "Clear button (🚫) or `clear()`. Filter box: type 'error' to hide logs." },
      ],
      example: `\`\`\`javascript
const users = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob', role: 'user' },
];

console.log('All users:', users);
console.table(users);
console.warn('Deprecated API used');
console.error('Failed to load config');

console.time('loop');
for (let i = 0; i < 1000; i++) {}
console.timeEnd('loop');
\`\`\`

Run in Live Demo with F12 open. Compare log vs table for the users array.`,
      realWorld: "Every frontend developer keeps Console open. React DevTools complements it. Sentry captures production errors users see in Console during dev.",
      commonMistakes: `1. **Leaving 50 console.logs** — 'log pollution'; hard to find signal
2. **Ignoring errors** — page half-works with silent failures
3. **Logging sensitive data** — passwords, tokens in production logs
4. **Only using alert()** — blocks UI, unprofessional`,
      tryIt: `1. Log an array of 3 products with name + price using console.table\n2. Intentionally cause ReferenceError — paste error message in notes\n3. Use console.time/timeEnd around a loop of 10000 iterations`,
      quiz: quiz5([
        q("ReferenceError usually means…", ["CSS broken", "Variable doesn't exist", "Internet down", "HTML invalid"], 1),
        q("console.table is best for…", ["Arrays of objects", "Playing video", "Sending HTTP", "Styling buttons"], 0),
        q("Red error in Console means…", ["Success", "Script hit an uncaught error", "Page loaded", "CSS applied"], 1),
      ]),
    }
  ),
};
