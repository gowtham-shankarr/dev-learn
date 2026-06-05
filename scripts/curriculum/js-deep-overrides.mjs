import { q } from "./helper.mjs";
import {
  PART1_DEEP,
  PART2_DEEP,
  PART3_DEEP,
  PART4_DEEP,
  PART5_DEEP,
  PART6_DEEP,
  PART7_DEEP,
  PART8_DEEP,
  PART9_DEEP,
  PART10_DEEP,
} from "./js-deep/index.mjs";

/**
 * Hand-authored deep lessons — javascript.info depth.
 * When a slug exists here, it fully replaces thin template content.
 * Phase 2: PART1_DEEP (33 fundamentals) + premium hand-crafted lessons below.
 */
const PREMIUM_DEEP = {
  "intro-to-javascript": {
    estimatedMinutes: 28,
    summary:
      "JavaScript is the programming language that makes websites interactive. This lesson explains what it is, where it runs, and how it fits with HTML and CSS — so you know exactly what you are learning and why.",
    objectives: [
      "Explain what JavaScript does in a web page (in your own words)",
      "Name the three places JavaScript runs: browser, Node.js, and embedded tools",
      "Describe how HTML, CSS, and JavaScript work together",
      "Run your first line of JavaScript in the browser console",
    ],
    whatIs: `**JavaScript** is a programming language. Unlike HTML (structure) or CSS (appearance), JavaScript adds **behavior** — logic, decisions, animations, and communication with servers.

### The simplest mental model

Imagine a web page as a person:

| Layer | Technology | What it does |
|-------|------------|--------------|
| Skeleton | HTML | Headings, paragraphs, buttons, forms |
| Appearance | CSS | Colors, fonts, layout, spacing |
| Brain | JavaScript | React to clicks, validate forms, fetch data, update the page |

Without JavaScript, a button on a page is just a visual element. **With JavaScript**, clicking it can add items to a cart, play a video, or send a message.

### Where JavaScript runs

1. **In the browser** — Chrome, Firefox, Safari each include a JavaScript engine (Chrome uses V8). Every interactive website you use runs JS in the browser.
2. **On servers with Node.js** — The same language powers backends, CLIs, and build tools (Vite, Next.js).
3. **Inside apps** — VS Code extensions, Figma plugins, React Native mobile apps.

You are learning the **browser + language fundamentals** first. That foundation applies everywhere else later.

### What JavaScript looks like

\`\`\`javascript
// This is a comment — the computer ignores it
console.log('Hello from JavaScript');

let clicks = 0;
clicks = clicks + 1;
console.log('Button was clicked', clicks, 'times');
\`\`\`

- \`console.log()\` prints to the Developer Console (F12)
- \`let clicks = 0\` creates a variable (a named box for data)
- \`clicks = clicks + 1\` updates the value — this is **programming logic**`,
    whyUse: `Every modern website and web app depends on JavaScript:

- **Google Docs** — typing, collaboration, autosave
- **Netflix** — video player controls, recommendations
- **Your bank** — login validation, balance display after API call
- **This DevLearn app** — lesson navigation, progress saved in localStorage

**Why learn it before React?** React is JavaScript with extra structure. If you skip JS fundamentals, React feels like magic spells instead of understandable code. Senior developers debug React by reading plain JavaScript underneath.

**Job market:** JavaScript is the most-used language on GitHub. Frontend, full-stack, and many mobile roles require it.`,
    whenToUse: `You write JavaScript whenever the page needs to **do something**:

| Situation | Example |
|-----------|---------|
| User clicks a button | Toggle dark mode, open modal |
| User submits a form | Validate email, show errors |
| Page loads | Fetch user profile from API |
| Timer / animation | Countdown, image carousel |
| Game or quiz | Score tracking, random questions |

You do **not** use JavaScript for document structure (that's HTML) or visual styling alone (that's CSS) — though JS can change both dynamically.

**When NOT to rely on JS alone:** Critical content (article text, product info for SEO) should exist in HTML first. JS can enhance it, but shouldn't be the only way users access information.`,
    steps: [
      {
        title: "Open any website and press F12",
        body: `This opens **Developer Tools**. Click the **Console** tab.

You are looking at a live JavaScript environment. Type:

\`\`\`javascript
2 + 2
\`\`\`

Press Enter. You see \`4\`. **You just ran JavaScript.** No file needed.`,
      },
      {
        title: "Understand the three layers on one page",
        body: `On the same site, go to the **Elements** tab. You see HTML — tags like \`<div>\`, \`<button>\`.

Switch to **Sources** or **Network** later when you learn more. For now, remember:

- Elements tab = HTML structure
- Console tab = run JavaScript
- Styles panel (inside Elements) = CSS

All three work together on every professional site.`,
      },
      {
        title: "Run the lesson example line by line",
        body: `Copy this into the Console:

\`\`\`javascript
console.log('Hello from JavaScript');
let clicks = 0;
clicks = clicks + 1;
console.log('Clicks:', clicks);
\`\`\`

**Predict before you run:** What will the second \`console.log\` print? (Answer: \`Clicks: 1\`)

If your guess was wrong, that's normal — re-read the \`clicks = clicks + 1\` line until it clicks.`,
      },
      {
        title: "Connect to HTML (preview of what's next)",
        body: `JavaScript can change the page:

\`\`\`javascript
document.body.style.backgroundColor = 'lightblue';
\`\`\`

Run that in Console on any site. The background changes. **\`document\`** is the browser's representation of the page — you'll learn DOM in depth later.

Don't worry about memorizing this yet. The point: JS controls the live page.`,
      },
      {
        title: "Set your learning expectation",
        body: `JavaScript has ~200 topics in this course. You will not memorize all syntax.

**What "learned" means:**
- You can read unfamiliar JS and guess what it does
- You can write small scripts without copy-pasting blindly
- You know where to look in this course when stuck

Read slowly. Run every example. One lesson per sitting is fine.`,
      },
    ],
    example: `### Example 1 — Output to the console

\`\`\`javascript
console.log('JavaScript powers the web!');
\`\`\`

**Line 1:** \`console.log(...)\` calls the **log function** on the **console object**. Whatever you put inside the parentheses gets printed. Strings use quotes.

---

### Example 2 — Variables and updates

\`\`\`javascript
let score = 0;
score = score + 10;
console.log(score); // 10
\`\`\`

| Line | What happens |
|------|----------------|
| \`let score = 0\` | Create variable \`score\`, store number 0 |
| \`score = score + 10\` | Read current score (0), add 10, store 10 back |
| \`console.log(score)\` | Print 10 |

---

### Example 3 — Changing the page (from Live Demo)

\`\`\`javascript
document.getElementById('greeting').textContent = 'Hello, world!';
\`\`\`

This finds an HTML element with \`id="greeting"\` and sets its text. HTML provides the element; JavaScript provides the action.`,
    realWorld: `| Product | JavaScript's role |
|---------|-------------------|
| **Gmail** | Compose, send, search mail without full page reload |
| **Spotify Web** | Play/pause, queue, volume — all JS talking to APIs |
| **Amazon** | Add to cart, filters, infinite product scroll |
| **DevLearn** | Track lesson progress in localStorage, tab switching |

**Node.js angle:** The same language builds the tools you will use — \`npm run dev\` runs JavaScript. Learning JS once unlocks frontend and tooling.`,
    commonMistakes: `1. **Confusing Java with JavaScript** — Completely unrelated languages. Similar name, different history.

2. **Trying to learn React first** — You will copy code without understanding. HTML → CSS → JavaScript → TypeScript → React is the correct order.

3. **Only reading, never running** — JavaScript is learned by typing and breaking things in Console and Live Demo.

4. **Expecting to understand closures/async on day one** — Those come after variables, functions, and types. Trust the course order.

5. **Ignoring errors** — Red text in Console is your teacher. Read the message; it usually says exactly what's wrong.`,
    tryIt: `### Practice (about 15 minutes)

**Part A — Console**
1. Open this site's Console (F12)
2. Print your name: \`console.log('Your Name')\`
3. Create \`let year = 2026\` and log it
4. Change year to 2027 and log again

**Part B — Predict output** (write answers before running)
\`\`\`javascript
let a = 5;
let b = 3;
console.log(a + b);
console.log(a - b);
\`\`\`

**Part C — Reflection** (say out loud or write one sentence each)
- What does HTML do on a page?
- What does CSS do?
- What does JavaScript add?

**Done when:** You can answer Part C without peeking.`,
    quiz: [
      q("JavaScript's main job on a web page is…", ["Structure and headings", "Colors and fonts", "Behavior and interactivity", "Database storage only"], 2),
      q("The best place to quickly try JavaScript on any site is…", ["The Elements tab", "The Console tab (F12)", "View Page Source", "The Network tab"], 1),
      q("Learning order in this course puts JavaScript…", ["Before HTML", "After HTML and CSS", "After React only", "Skipped entirely"], 1),
      q("let count = 0; count = count + 1; — count is now…", ["0", "1", "undefined", "null"], 1),
      q("React without JavaScript fundamentals feels confusing because…", ["React is not JavaScript", "React is built on JavaScript — you need the base first", "React replaces JavaScript", "Browsers don't run JavaScript"], 1),
    ],
  },

  "variables": {
    estimatedMinutes: 32,
    summary:
      "Variables are named boxes that store data your program uses. This lesson teaches let, const, and why var is dead — with examples, scope rules, and the mistakes that cause real bugs in production apps.",
    objectives: [
      "Declare variables with const (default) and let (when value changes)",
      "Explain block scope and why var causes bugs",
      "Predict what happens when you reassign const vs let",
      "Name variables clearly using camelCase conventions",
    ],
    whatIs: `A **variable** is a named container for a value. Instead of typing \`42\` everywhere, you write \`let age = 42\` and use \`age\` by name.

### The two keywords you actually use

\`\`\`javascript
const siteName = 'DevLearn';  // cannot reassign
let score = 0;                // can reassign
score = 10;                   // OK
\`\`\`

| Keyword | Reassign? | Scope | When to use |
|---------|-----------|-------|-------------|
| \`const\` | No | Block \`{ }\` | **Default** — 90%+ of declarations |
| \`let\` | Yes | Block \`{ }\` | Counters, loops, values that change |
| \`var\` | Yes | Function | **Never in new code** — legacy only |

### Block scope (critical concept)

\`\`\`javascript
if (true) {
  let inside = 'I live in the block';
  const alsoInside = 42;
}
// console.log(inside); // ERROR — doesn't exist here
\`\`\`

Variables declared inside \`{ }\` stay inside. This prevents accidental name collisions — a feature, not a bug.

### const does NOT freeze objects

\`\`\`javascript
const user = { name: 'Alice' };
user.name = 'Bob';   // OK — mutating the object
// user = {};        // ERROR — cannot replace the whole reference
\`\`\`

\`const\` means the **binding** (the variable name) cannot point to a new value. Object properties can still change unless you use \`Object.freeze()\`.`,
    whyUse: `- **Readability** — \`totalPrice\` tells a story; \`749.99\` scattered in code does not
- **Reuse** — declare once, use in ten places; change in one place
- **State** — games, forms, and carts need values that update over time
- **Safety** — \`const\` catches accidental reassignment bugs at development time`,
    whenToUse: `**Use \`const\` when:**
- Importing modules
- DOM element references: \`const btn = document.querySelector('.btn')\`
- Configuration objects
- Functions that won't be reassigned

**Use \`let\` when:**
- Loop counters: \`for (let i = 0; ...)\`
- Accumulators: \`let total = 0\`
- Values reassigned in if/else logic

**Naming rules:**
- \`camelCase\` for variables: \`userName\`, \`isLoggedIn\`
- \`UPPER_SNAKE\` for true constants: \`const MAX_RETRIES = 3\`
- Start with letter, \`_\`, or \`$\` — not a digit
- No reserved words: \`let let = 1\` is invalid`,
    steps: [
      {
        title: "Declare with const first",
        body: `\`\`\`javascript
const productName = 'Keyboard';
const price = 49.99;
console.log(productName, price);
\`\`\`

Try reassigning: \`productName = 'Mouse'\` — you get **TypeError: Assignment to constant variable**.

That error is protecting you from a mistake.`,
      },
      {
        title: "Use let when the value must change",
        body: `\`\`\`javascript
let quantity = 1;
quantity = quantity + 1;
quantity += 2;  // same as quantity = quantity + 2
console.log(quantity); // 4
\`\`\`

Shopping carts, click counters, and game scores almost always use \`let\`.`,
      },
      {
        title: "See block scope in action",
        body: `\`\`\`javascript
let outer = 'outside';
if (true) {
  let inner = 'inside block';
  console.log(outer); // works
  console.log(inner); // works
}
console.log(outer); // works
// console.log(inner); // ReferenceError
\`\`\`

Run it. Uncomment the last line and read the error. **inner** only exists inside the \`if\` block.`,
      },
      {
        title: "Understand why var is dangerous",
        body: `\`\`\`javascript
if (true) {
  var leaked = 'I escape the block';
}
console.log(leaked); // works — var ignores block scope!
\`\`\`

Legacy code and old tutorials use \`var\`. Modern JavaScript uses \`let\`/\`const\`. If you see \`var\` in a job codebase, know it's older style.`,
      },
      {
        title: "Build a mini cart total",
        body: `\`\`\`javascript
const itemName = 'Notebook';
const unitPrice = 12.5;
let quantity = 2;
let total = unitPrice * quantity;
quantity = 3;
total = unitPrice * quantity;
console.log(itemName, 'total:', total); // 37.5
\`\`\`

**Practice:** Change quantity to 5 and predict total before running.`,
      },
    ],
    example: `### Full example — order summary

\`\`\`javascript
const TAX_RATE = 0.2;
const item = 'Monitor';
const price = 200;
let quantity = 1;

let subtotal = price * quantity;
let tax = subtotal * TAX_RATE;
let total = subtotal + tax;

console.log(item, 'x', quantity);
console.log('Subtotal:', subtotal);
console.log('Tax:', tax);
console.log('Total:', total);

quantity = 2;
subtotal = price * quantity;
tax = subtotal * TAX_RATE;
total = subtotal + tax;
console.log('Updated total:', total);
\`\`\`

**Walkthrough:**
- \`TAX_RATE\` in UPPER_SNAKE — won't change during the script
- \`quantity\` uses \`let\` because we update it
- Each recalculation overwrites \`subtotal\`, \`tax\`, \`total\` — all \`let\``,
    realWorld: `- **React:** \`const [count, setCount] = useState(0)\` — state variable pattern everywhere
- **API responses:** \`const data = await response.json()\` — one fetch result, many reads
- **Config:** \`const API_URL = process.env.NEXT_PUBLIC_API_URL\` in Next.js apps
- **Bugs from var:** Old codebases have loop-closure bugs with \`var\` in \`for\` loops — reason interviews ask about let vs var`,
    commonMistakes: `1. **Defaulting to let everywhere** — use \`const\` unless you need reassignment. Linters (ESLint) enforce this.

2. **Thinking const makes objects immutable** — \`obj.x = 1\` still works. Use immutability patterns later (spread, Immer).

3. **Using variables before declaration** — \`let\`/\`const\` have temporal dead zone; accessing before line throws ReferenceError.

4. **Vague names** — \`let x = 10\` vs \`let retryCount = 10\`. Code is read more than written.

5. **Reusing one let for unrelated things** — \`let temp\` used for user, then price, then date. Use specific names.`,
    tryIt: `### Practice exercise

Build a **loyalty points** calculator:

1. \`const\` for \`pointsPerDollar = 1\`
2. \`let\` for \`purchaseAmount\` starting at 50
3. \`let\` for \`points\` = purchaseAmount * pointsPerDollar
4. Log points
5. Set purchaseAmount to 120, recalculate points, log again

**Bonus:** Add \`const memberName = 'You'\` and log \`\${memberName} earned \${points} points\``,
    quiz: [
      q("Modern default for variables that won't be reassigned?", ["var", "let", "const", "global"], 2),
      q("let x = 1; { let x = 2; } — how many different x variables?", ["One — var behavior", "Two — block scope creates inner x", "Zero", "Syntax error"], 1),
      q("const arr = [1]; arr.push(2); — result?", ["TypeError", "[1, 2] — mutation allowed", "undefined", "[2]"], 1),
      q("Best name for a boolean 'is user logged in'?", ["logged", "isLoggedIn", "x", "BOOLEAN"], 1),
      q("var inside an if block is accessible outside because…", ["var is function-scoped, not block-scoped", "JavaScript has no scope", "const forces it", "Browsers ignore blocks"], 0),
    ],
  },

  "closures-scope": {
    estimatedMinutes: 45,
    summary:
      "A closure is when a function remembers variables from the place it was created — even after that outer function finished. This lesson builds the idea step by step with counters, privacy, and the patterns used in React hooks and event handlers.",
    objectives: [
      "Define closure in plain language without jargon",
      "Build a makeCounter function and explain why it works",
      "Explain how closures enable private variables",
      "Recognize closures in real code (callbacks, hooks, debounce)",
    ],
    whatIs: `### Start with scope

When a function runs, it can access:
1. Its **own** variables
2. Variables from **outer** functions that still exist in memory
3. **Global** variables

A **closure** happens when an **inner function** keeps access to outer variables **after** the outer function has returned.

### The classic example

\`\`\`javascript
function makeCounter() {
  let count = 0;  // outer variable — "enclosed" by inner function

  return function () {
    count = count + 1;
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
\`\`\`

**What happened:**
1. \`makeCounter\` runs, creates \`count = 0\`, returns an inner function
2. \`makeCounter\` finishes — but \`count\` is **not garbage collected** because the returned function still references it
3. Each \`counter()\` call increments the **same** \`count\`

That persistent link — inner function + outer variables — is the **closure**.

### Analogy: backpack

The inner function carries a **backpack** with variables from where it was born. It takes that backpack everywhere it goes, even after leaving the building.`,
    whyUse: `Closures are not academic — they power:

- **Private state** — hide \`count\` from the rest of the program
- **Factory functions** — \`makeCounter\`, \`createLogger\`, \`buildValidator\`
- **Event handlers** — button click remembers which item was clicked
- **React hooks** — \`useState\` closure holds state between renders
- **Debounce/throttle** — timer IDs stored in closure scope
- **Callbacks** — async code remembers request context

If you use JavaScript professionally, you use closures daily whether you name them or not.`,
    whenToUse: `**Use closure patterns when:**

| Need | Closure approach |
|------|------------------|
| Hide implementation details | Outer function returns API, keeps secrets inside |
| Each call needs its own state | \`makeCounter()\` vs \`makeCounter()\` — two independent counts |
| Loop + event listeners | IIFE or \`let\` + closure to capture correct index |
| Partial application | \`const add5 = add(5)\` remembers 5 |

**Watch out in loops (historical bug):**

\`\`\`javascript
// Wrong with var — all handlers log 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Fix: use let (block scope) or IIFE closure
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
\`\`\``,
    steps: [
      {
        title: "Nested function reads outer variable",
        body: `\`\`\`javascript
function outer() {
  let message = 'Hello';
  function inner() {
    console.log(message);
  }
  inner();
}
outer(); // Hello
\`\`\`

\`inner\` looks "up" the scope chain. This is **lexical scope** — where code is written determines what it can see.`,
      },
      {
        title: "Inner function outlives outer",
        body: `\`\`\`javascript
function outer() {
  let message = 'Hello';
  return function () {
    console.log(message);
  };
}
const fn = outer();
fn(); // Hello — outer() finished, message still alive
\`\`\`

**This is the closure moment.** \`fn\` closed over \`message\`.`,
      },
      {
        title: "Build makeCounter yourself",
        body: `Type the counter example from scratch — don't paste.

After it works, call \`const counter2 = makeCounter()\` and verify \`counter\` and \`counter2\` are independent (each returns 1 on first call).`,
      },
      {
        title: "Private variable pattern",
        body: `\`\`\`javascript
function createBankAccount(initial) {
  let balance = initial;

  return {
    deposit(amount) { balance += amount; },
    getBalance() { return balance; },
  };
}

const account = createBankAccount(100);
account.deposit(50);
console.log(account.getBalance()); // 150
// balance is NOT accessible from outside
\`\`\`

No \`balance\` property on the returned object — only methods can touch it. **Encapsulation** via closure.`,
      },
      {
        title: "Spot closure in a click handler",
        body: `\`\`\`javascript
function attachLogger(label) {
  return function () {
    console.log(label, 'clicked');
  };
}
document.querySelector('button').addEventListener('click', attachLogger('Submit'));
\`\`\`

The handler function remembers \`label\` from when \`attachLogger\` was called.`,
      },
    ],
    example: `### Example — multiplier factory

\`\`\`javascript
function multiply(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
\`\`\`

\`double\` closes over \`factor = 2\`. \`triple\` closes over \`factor = 3\`. Same structure, different backpacks.

---

### Example — debounce (simplified)

\`\`\`javascript
function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
\`\`\`

\`timeoutId\` lives in closure — each debounced function has its own timer state.`,
    realWorld: `- **React useState:** State variable lives in closure tied to component instance
- **lodash debounce/throttle:** Closure holds timer IDs
- **Module pattern (pre-ES modules):** IIFE returned public API, private vars inside
- **Interview question:** "Explain closures" — expect makeCounter-level answer`,
    commonMistakes: `1. **Thinking closure copies values at creation only for primitives in loops** — study the var vs let loop example until clear

2. **Memory leaks** — closures holding large objects or DOM nodes when no longer needed

3. **Defining closure without knowing it** — "My callback doesn't work" often means wrong variable captured

4. **Overusing closures for simple cases** — sometimes plain object or class is clearer`,
    tryIt: `### Practice

1. Write \`makeCounter(start)\` accepting optional start value (default 0)
2. Write \`createGreeter(greeting)\` returning \`function(name) { return greeting + ', ' + name }\`
3. Create \`const sayHi = createGreeter('Hi')\` and call \`sayHi('Alice')\`

**Challenge:** Write \`once(fn)\` that runs \`fn\` only the first time it's called, then ignores later calls. (Hint: closure + boolean flag.)`,
    quiz: [
      q("A closure is…", ["A type of loop", "A function remembering outer scope variables", "A CSS class", "A database connection"], 1),
      q("makeCounter() called twice gives…", ["Same counter shared", "Two independent counters", "Syntax error", "undefined"], 1),
      q("Why does let fix the var + setTimeout loop bug?", ["let is faster", "let creates new binding per iteration", "let removes closures", "let disables setTimeout"], 1),
      q("createBankAccount hides balance using…", ["private keyword", "Closure — balance only in outer scope", "localStorage", "CSS"], 1),
      q("React useState state persists between renders because…", ["Global variables", "Closure holds state for that component instance", "Magic", "HTML attributes"], 1),
    ],
  },

  "hello-world": {
    estimatedMinutes: 25,
    summary:
      "Your first real JavaScript program: output text to the console and update the page. This lesson explains every line so you understand what 'running code' actually means.",
    objectives: [
      "Write console.log to print messages",
      "Connect JavaScript to an HTML element by id",
      "Predict what each line does before running it",
      "Use the Live Demo and DevTools Console together",
    ],
    whatIs: `**Hello, World** is the traditional first program in any language. In JavaScript, it proves three things work:

1. Your **JavaScript engine** runs code
2. **console.log** can display output for debugging
3. JavaScript can **read and change** the HTML page (the DOM)

\`\`\`javascript
console.log('Hello, world!');
document.getElementById('greeting').textContent = 'Hello, world!';
\`\`\`

- Line 1: prints to the **Console** tab (F12) — developers use this to debug
- Line 2: finds an HTML element with \`id="greeting"\` and sets its visible text

HTML provides the placeholder (\`<h1 id="greeting"></h1>\`). JavaScript fills it in. This is how every dynamic website works at the lowest level.`,
    whyUse: `- **Confirms your setup** — if Hello World works, browser + editor + script loading work
- **Teaches the two outputs** — Console (for you) vs page (for users)
- **Foundation for DOM lessons** — getElementById returns an element object you can modify`,
    whenToUse: `**console.log** — while learning and debugging; remove or replace with proper logging in production.

**textContent** — when you want to show plain text to users (safe — no HTML injection).

**Every** interactive feature eventually does something like: select element → change property → react to event.`,
    steps: [
      { title: "Run console.log only", body: "In Live Demo or Console, run:\n\n```javascript\nconsole.log('Hello, world!');\n```\n\nOpen F12 → Console tab. You should see the text. If not, check for typos — quotes must match." },
      { title: "Find the HTML element", body: "The page has `<h1 id='greeting'></h1>`. The `id` is unique — like a name tag. `document.getElementById('greeting')` returns that element." },
      { title: "Set textContent", body: "`element.textContent = 'Hello, world!'` replaces visible text. Run the full script — heading on page AND console message appear." },
      { title: "Change the message yourself", body: "Edit the string to your name. Run again. **You wrote a program that changes a webpage.**" },
      { title: "Break it on purpose", body: "Change `'greeting'` to `'wrongId'`. `getElementById` returns `null`. Setting `.textContent` on null throws error. Read the error — it teaches debugging." },
    ],
    example: `### HTML + JS together

\`\`\`html
<h1 id="greeting"></h1>
\`\`\`

\`\`\`javascript
console.log('Script started');
const heading = document.getElementById('greeting');
heading.textContent = 'Hello, world!';
console.log('Heading updated');
\`\`\`

| Line | Explanation |
|------|-------------|
| \`const heading = ...\` | Store element reference — don't query DOM repeatedly |
| \`heading.textContent = ...\` | Set plain text inside the heading |
| Second console.log | Confirms script finished without error |`,
    realWorld: "Every React app ultimately does `document` operations under the hood. Vue, Angular, Svelte too. Hello World is the thinnest layer over what frameworks automate.",
    commonMistakes: `1. **Forgetting quotes** — \`console.log(Hello)\` looks for variable Hello, not string
2. **Wrong id** — typo in getElementById returns null
3. **Script runs before HTML** — put \`<script>\` at end of body or use defer (covered later)
4. **Using innerHTML with user input** — security risk; prefer textContent for plain text`,
    tryIt: `1. Change the greeting to "Hello, [your name]!"
2. Add \`console.log(heading.textContent)\` after setting text — verify it matches
3. Add a second element \`<p id="sub"></p>\` in HTML and set its text from JS`,
    quiz: [
      q("console.log output appears in…", ["Elements tab", "Console tab", "Network tab", "CSS panel"], 1),
      q("document.getElementById('greeting') returns…", ["A CSS file", "The element with that id", "All paragraphs", "undefined always"], 1),
      q("textContent is preferred over innerHTML when…", ["You need HTML tags from users", "You only set plain text safely", "You want faster CSS", "You delete the page"], 1),
      q("const heading = getElementById(...) then heading.textContent = 'Hi' — this…", ["Changes CSS color only", "Updates visible text in the element", "Sends email", "Runs SQL"], 1),
    ],
  },

  "functions": {
    estimatedMinutes: 38,
    summary:
      "Functions are reusable blocks of code you name once and call many times. This lesson covers declarations, parameters, return values, and the mental model you need before arrow functions and callbacks.",
    objectives: [
      "Declare a function and call it with arguments",
      "Explain parameters vs arguments and return values",
      "Write functions that solve small real problems (tax, greet, format)",
      "Know when to return vs console.log inside a function",
    ],
    whatIs: `A **function** is a recipe you label with a name. You write it once; you **call** (invoke) it whenever needed.

\`\`\`javascript
function greet(name) {
  return 'Hello, ' + name + '!';
}

const message = greet('Alice');
console.log(message); // Hello, Alice!
\`\`\`

| Term | Meaning |
|------|---------|
| **Parameter** | \`name\` — placeholder in the definition |
| **Argument** | \`'Alice'\` — actual value passed when calling |
| **return** | Sends value back to caller; function **stops** at return |
| **Call / invoke** | \`greet('Alice')\` — run the function |

Without \`return\`, a function gives back \`undefined\`.

\`\`\`javascript
function broken() {
  console.log('I print but return nothing');
}
const x = broken(); // undefined
\`\`\`

**console.log** is for debugging. **return** is how functions produce results other code uses.`,
    whyUse: `- **DRY** — Don't Repeat Yourself; one function, many calls
- **Organize** — split 200 lines into named pieces
- **Test** — test \`calcTax(100)\` in isolation
- **Callbacks** — functions passed to other functions (buttons, arrays, promises)`,
    whenToUse: `**Function declaration** — main named logic:
\`\`\`javascript
function calculateTotal(price, qty) { return price * qty; }
\`\`\`

**When to create a function:**
- Same logic appears twice
- Logic has a clear name ("validateEmail", "formatDate")
- You need to pass behavior as data (event handlers)

**Small functions are good** — one job per function makes debugging easier.`,
    steps: [
      { title: "Write and call greet", body: "```javascript\nfunction greet(name) {\n  return 'Hello, ' + name;\n}\nconsole.log(greet('Bob'));\n```\nPredict output before Run." },
      { title: "Multiple parameters", body: "```javascript\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3)); // 5\n```\nOrder matters: first arg → first parameter." },
      { title: "return vs console.log", body: "```javascript\nfunction double(n) { return n * 2; }\nconst result = double(4);\nconsole.log(result); // 8\n```\nCaller uses return value. Don't only log inside unless debugging." },
      { title: "Early return pattern", body: "```javascript\nfunction isAdult(age) {\n  if (age < 18) return false;\n  return true;\n}\n```\nExit early — avoids deep nesting." },
      { title: "Real mini-problem", body: "Write `function calcTax(price, rate)` returning tax amount. Call with price 100, rate 0.2 → 20." },
    ],
    example: `### Order receipt function

\`\`\`javascript
function formatMoney(amount) {
  return '$' + amount.toFixed(2);
}

function calcOrderTotal(price, quantity, taxRate) {
  const subtotal = price * quantity;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  return {
    subtotal: formatMoney(subtotal),
    tax: formatMoney(tax),
    total: formatMoney(total),
  };
}

const receipt = calcOrderTotal(19.99, 2, 0.08);
console.log(receipt.total);
\`\`\`

**Composition:** \`calcOrderTotal\` calls \`formatMoney\` — functions building on functions.`,
    realWorld: "React components are functions. \`array.map(item => ...)\` takes a function per item. \`addEventListener('click', handleClick)\` passes a function. Functions are the unit of behavior in JavaScript.",
    commonMistakes: `1. **Forgetting return** — function runs but caller gets undefined
2. **Logging instead of returning** — can't use result in calculations
3. **Side effects everywhere** — function changes global variables unpredictably
4. **Giant 200-line functions** — split into smaller named functions`,
    tryIt: `Write:
1. \`celsiusToFahrenheit(c)\` — formula: c * 9/5 + 32
2. \`isValidPassword(pw)\` — return true if length >= 8
3. Call both and log results for test inputs`,
    quiz: [
      q("Function parameter is…", ["Value passed when calling", "Placeholder in function definition", "Always a number", "A CSS selector"], 1),
      q("Function without return statement returns…", ["0", "null", "undefined", "true"], 2),
      q("greet('Alice') — 'Alice' is the…", ["Parameter", "Argument", "Return type", "Module"], 1),
      q("Why use functions?", ["To avoid repeating logic", "To replace HTML", "To style pages", "To disable JavaScript"], 0),
      q("return inside function…", ["Continues to next line always", "Stops function and sends value to caller", "Deletes the function", "Opens Console"], 1),
    ],
  },

  "async-await": {
    estimatedMinutes: 42,
    summary:
      "async/await lets you write asynchronous code (API calls, timers) in a straight top-to-bottom style. This lesson explains Promises underneath, error handling, and the mistakes that cause silent failures in production apps.",
    objectives: [
      "Explain what async/await is syntactic sugar for",
      "Write an async function that fetches and parses JSON",
      "Handle errors with try/catch around await",
      "Know when to use Promise.all for parallel requests",
    ],
    whatIs: `### The problem async solves

Some operations **take time**: network requests, reading files, waiting 1 second. JavaScript does **not** freeze the browser while waiting — it continues running other code. When the slow operation finishes, your code needs to **resume**.

**Synchronous (blocking) — bad for web:**
\`\`\`javascript
// This does NOT exist in real browser JS:
const data = fetchFromServer(); // imagine browser frozen until done
\`\`\`

**Asynchronous — how the web works:**
\`\`\`javascript
fetch('/api/user').then(response => response.json()).then(data => console.log(data));
// Code below runs BEFORE fetch finishes
\`\`\`

### Promises — the foundation

A **Promise** is an object representing a value that will exist **later** (or an error).

States: **pending** → **fulfilled** (success) or **rejected** (error)

### async/await — readable Promises

\`\`\`javascript
async function loadUser() {
  const response = await fetch('/api/user');
  const user = await response.json();
  return user;
}
\`\`\`

| Piece | Meaning |
|-------|---------|
| \`async\` | This function always returns a Promise |
| \`await\` | Pause here until Promise settles; get the value |
| \`try/catch\` | Handle rejections like normal errors |

**Under the hood:** \`await\` is \`.then()\` with cleaner syntax. You must understand Promises to debug async bugs.`,
    whyUse: `- **Readable** — no pyramid of \`.then().then().then()\`
- **Familiar errors** — try/catch instead of only \`.catch()\`
- **Sequential logic** — fetch user, then fetch their posts using user.id
- **Industry standard** — every modern codebase uses async/await at the top level`,
    whenToUse: `**Use async/await for:**
- REST API calls (\`fetch\`)
- Database queries (Node.js)
- File reads (Node.js)
- Any function returning a Promise

**Sequential (one after another):**
\`\`\`javascript
const user = await fetchUser();
const posts = await fetchPosts(user.id);
\`\`\`

**Parallel (independent tasks — faster):**
\`\`\`javascript
const [user, settings] = await Promise.all([fetchUser(), fetchSettings()]);
\`\`\`

**Don't await in a loop when parallel works** — 10 sequential awaits = 10× slower than Promise.all.`,
    steps: [
      {
        title: "See async always returns a Promise",
        body: `\`\`\`javascript
async function getValue() {
  return 42;
}
const result = getValue();
console.log(result); // Promise { <fulfilled>: 42 }

getValue().then(v => console.log(v)); // 42
\`\`\`

Even \`return 42\` becomes Promise.resolve(42).`,
      },
      {
        title: "Await a resolved Promise",
        body: `\`\`\`javascript
async function demo() {
  const value = await Promise.resolve('done');
  console.log(value); // done
}
demo();
\`\`\`

\`await\` unwraps the Promise. Code after \`await\` waits.`,
      },
      {
        title: "Simulate delay like a real API",
        body: `\`\`\`javascript
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function load() {
  console.log('Loading...');
  await wait(1000);
  console.log('Done!');
}
load();
\`\`\`

Watch Console — 1 second gap. This is the same pattern as \`fetch\`, just faster to practice.`,
      },
      {
        title: "Error handling with try/catch",
        body: `\`\`\`javascript
async function risky() {
  try {
    const res = await fetch('https://invalid.example.nowhere');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.error('Failed:', err.message);
    return null;
  }
}
\`\`\`

**Critical:** \`fetch\` does NOT throw on 404 — check \`res.ok\`. Network failure does throw.`,
      },
      {
        title: "Parallel with Promise.all",
        body: `\`\`\`javascript
async function loadDashboard() {
  const [users, stats] = await Promise.all([
    fetch('/api/users').then(r => r.json()),
    fetch('/api/stats').then(r => r.json()),
  ]);
  return { users, stats };
}
\`\`\`

Both requests start at once. Total time ≈ slowest request, not sum of both.`,
      },
    ],
    example: `### Full pattern — fetch with loading states (conceptual)

\`\`\`javascript
async function fetchPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
    if (!response.ok) {
      throw new Error('Server returned ' + response.status);
    }
    const posts = await response.json();
    return posts;
  } catch (error) {
    console.error('Could not load posts:', error);
    return [];
  }
}

fetchPosts().then(posts => {
  console.log('Got', posts.length, 'posts');
  console.log(posts[0].title);
});
\`\`\`

**Line by line:**
1. \`fetch\` returns Promise<Response>
2. \`await\` pauses until response headers arrive
3. \`response.ok\` is false for 4xx/5xx — we throw manually
4. \`response.json()\` returns another Promise — await again
5. Return data to caller; caller can \`.then\` or \`await\``,
    realWorld: `- **Next.js Server Components:** \`async function Page() { const data = await db.query() }\`
- **React useEffect:** often wraps async IIFE because useEffect callback can't be async directly
- **Express routes:** \`app.get('/', async (req, res) => { ... })\`
- **Every mobile/web app login flow:** await auth API, then redirect`,
    commonMistakes: `1. **Forgetting await** — \`const data = fetch(url)\` gives Promise, not data. Bug: \`data.json is not a function\`

2. **async function without await** — unnecessary async; still returns Promise

3. **await inside non-async function** — SyntaxError. Mark function \`async\` or use \`.then()\`

4. **Sequential awaits in loop** — \`for (const id of ids) { await fetch(id) }\` is slow; batch with Promise.all when safe

5. **Unhandled rejection** — missing try/catch; app shows blank screen with error only in Console

6. **useEffect(async () => {})** — invalid; use inner async function instead`,
    tryIt: `### Practice

1. Write \`wait(ms)\` returning a Promise
2. Write \`async function countdown()\` that logs 3, 2, 1, Go! with 500ms between each (use await wait(500))
3. Write \`async function safeFetch(url)\` that returns null on any error

**Bonus:** Fetch \`https://jsonplaceholder.typicode.com/users/1\` in Live Demo (if network allowed) and log \`user.name\``,
    quiz: [
      q("async function return type is always…", ["number", "Promise", "undefined", "string"], 1),
      q("await can only be used inside…", ["sync function", "async function or top-level module", "CSS", "HTML"], 1),
      q("fetch('/api') on 404 response…", ["Throws automatically", "Returns response with ok: false — you must check", "Returns null", "Crashes browser"], 1),
      q("Two independent API calls — fastest approach?", ["Two sequential awaits", "Promise.all with both", "setTimeout", "while loop"], 1),
      q("Missing await on fetch(url) means…", ["Instant data", "You hold a Promise object, not parsed data", "Syntax error", "CSS fails"], 1),
    ],
  },
};

/** Hand-authored deep lessons (premium + phased batches) */
export const HAND_DEEP = {
  ...PART1_DEEP,
  ...PART2_DEEP,
  ...PART3_DEEP,
  ...PART4_DEEP,
  ...PART5_DEEP,
  ...PART6_DEEP,
  ...PART7_DEEP,
  ...PART8_DEEP,
  ...PART9_DEEP,
  ...PART10_DEEP,
  ...PREMIUM_DEEP,
};

/** @deprecated Use HAND_DEEP via applyAllDeepOverrides at export */
export const JS_DEEP_OVERRIDES = HAND_DEEP;

/** Merge hand deep override into lesson build data */
export function getDeepOverride(slug) {
  return HAND_DEEP[slug] ?? null;
}
