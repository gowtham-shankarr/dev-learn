import { q } from "./helper.mjs";

const PART_NAMES = {
  1: "Part 1 — The JavaScript Language",
  2: "Part 2 — Browser: Document, Events, Interfaces",
  3: "Part 3 — Additional Articles",
};

/** Map every slug to a content category */
const SLUG_CATEGORY = {
  "intro-to-javascript": "intro", "history-of-javascript": "intro", "javascript-versions": "intro", "how-to-run-javascript": "intro",
  "manuals-and-specs": "intro", "code-editors-js": "intro", "developer-console": "intro",
  "hello-world": "fundamentals", "code-structure": "fundamentals", "use-strict": "fundamentals", "js-specials": "fundamentals",
  "variables": "variables", "variable-naming-rules": "variables", "hoisting": "variables", "variable-scopes": "variables",
  "data-types": "types", "type-conversions": "types", "coercion-vs-conversion": "types", "alert-prompt-confirm": "interaction",
  "operators-maths": "math-operators", "assignment-operators": "math-operators", "unary-operators": "math-operators", "bitwise-operators": "math-operators",
  "comparisons": "comparisons", "equality-object-is": "comparisons", "conditional-if": "conditionals",
  "logical-operators": "logical", "nullish-coalescing": "nullish",
  "loops-while-for": "loops", "do-while-loop": "loops", "break-continue": "loops", "for-of-loop": "loops", "for-in-loop": "loops", "switch-statement": "loops",
  "functions": "functions", "default-parameters": "functions", "function-expressions": "functions", "arrow-functions": "functions",
  "iife": "functions", "arguments-object": "functions", "built-in-functions": "functions", "arrow-functions-revisited": "functions",
  "this-keyword-deep-dive": "objects",
  "debugging-browser": "code-quality", "performance-debugging": "code-quality", "coding-style": "code-quality", "comments": "code-quality", "ninja-code": "code-quality",
  "automated-testing-mocha": "code-quality", "polyfills-transpilers": "code-quality",
  "objects-basics": "objects", "object-references": "objects", "memory-lifecycle": "objects", "garbage-collection": "objects", "object-methods-this": "objects",
  "constructor-new": "objects", "optional-chaining": "objects", "symbol-type": "objects", "object-to-primitive": "objects",
  "object-keys-values": "objects", "methods-of-primitives": "primitives", "numbers": "primitives", "strings": "primitives",
  "arrays": "arrays", "typed-arrays": "arrays", "array-methods": "arrays", "iterables": "arrays", "map-and-set": "collections", "weakmap-weakset": "collections",
  "destructuring": "destructuring", "date-and-time": "date-json", "json-methods": "date-json",
  "recursion": "advanced-functions", "rest-spread": "advanced-functions", "closures-scope": "advanced-functions",
  "var-keyword": "advanced-functions", "global-object": "advanced-functions", "function-object-nfe": "advanced-functions",
  "new-function-syntax": "advanced-functions", "settimeout-setinterval": "advanced-functions",
  "decorators-call-apply": "advanced-functions", "function-binding": "advanced-functions",
  "property-descriptors": "advanced-functions", "getters-setters": "advanced-functions",
  "prototypal-inheritance": "prototypes", "function-prototype": "prototypes", "native-prototypes": "prototypes", "prototype-methods": "prototypes",
  "class-basic-syntax": "classes", "class-inheritance": "classes", "static-properties-methods": "classes",
  "private-protected-properties": "classes", "extending-built-in-classes": "classes", "instanceof": "classes", "mixins": "classes",
  "try-catch": "errors", "custom-errors": "errors",
  "introduction-callbacks": "async", "promise-basics": "async", "promise-chaining": "async", "promise-error-handling": "async",
  "promise-api": "async", "promisification": "async", "microtasks": "async", "async-await": "async",
  "generators": "async", "async-generators": "async",
  "modules-introduction": "modules", "commonjs-vs-esm": "modules", "export-import": "modules", "dynamic-imports": "modules",
  "proxy-reflect": "misc-advanced", "eval": "misc-advanced", "currying": "misc-advanced", "reference-type": "misc-advanced",
  "bigint": "misc-advanced", "unicode-strings": "misc-advanced", "weakref-finalization": "misc-advanced",
  "browser-environment": "dom", "dom-tree": "dom", "walking-the-dom": "dom", "getelement-queryselector": "dom",
  "node-properties": "dom", "attributes-and-properties": "dom", "modifying-document": "dom", "styles-and-classes": "dom",
  "element-size-scrolling": "dom", "window-size-scrolling": "dom", "coordinates": "dom",
  "introduction-browser-events": "events", "bubbling-and-capturing": "events", "event-delegation": "events",
  "browser-default-actions": "events", "custom-events": "events", "mouse-events": "events", "mouseover-mouseout": "events",
  "drag-and-drop": "events", "pointer-events": "events", "keyboard-events": "events", "scrolling-events": "events",
  "form-properties-methods": "forms", "focus-blur": "forms", "change-input-events": "forms", "form-submit": "forms",
  "page-lifecycle-events": "loading", "async-defer-scripts": "loading", "resource-loading": "loading",
  "mutation-observer": "browser-misc", "selection-range": "browser-misc", "event-loop": "browser-misc",
  "popups-window-methods": "security", "cross-window-communication": "security", "clickjacking": "security",
  "arraybuffer": "binary", "textencoder-decoder": "binary", "blob": "binary", "file-filereader": "binary",
  "fetch-api-deep": "network", "formdata": "network", "fetch-download-progress": "network", "fetch-abort": "network",
  "fetch-cross-origin": "network", "url-objects": "network", "xmlhttprequest": "network", "websocket": "network",
  "server-sent-events": "network", "long-polling": "network",
  "cookies": "storage", "localstorage-sessionstorage": "storage", "indexeddb": "storage",
  "bezier-curve": "animation", "css-animations-js": "animation", "javascript-animations": "animation",
  "web-components-intro": "web-components", "custom-elements": "web-components", "shadow-dom": "web-components",
  "template-element": "web-components", "shadow-dom-slots": "web-components", "shadow-dom-styling": "web-components",
  "regexp-patterns-flags": "regexp", "regexp-character-classes": "regexp", "regexp-quantifiers": "regexp",
  "regexp-capturing-groups": "regexp", "regexp-methods": "regexp",
};

/** Slug-specific rich content — highest priority */
const SLUG_CONTENT = {
  "logical-operators": {
    summary: "Master &&, ||, and ! — combine conditions, short-circuit evaluation, and guard clauses in real JavaScript.",
    whatIs: `**Logical operators** work with boolean values (or values that convert to boolean):

| Operator | Name | Returns true when… | Example |
|----------|------|-------------------|---------|
| \`&&\` | AND | Both sides are true | \`true && false\` → \`false\` |
| \`\\|\\|\` | OR | At least one side is true | \`true \\|\\| false\` → \`true\` |
| \`!\` | NOT | Flips true ↔ false | \`!true\` → \`false\` |

**Short-circuit:** \`&&\` stops if the left side is falsy. \`||\` stops if the left side is truthy.`,
    whyUse: "- **Combine conditions** — \`if (loggedIn && hasPermission)\` checks two things at once\n- **Guard clauses** — \`user && user.name\` safely accesses nested data\n- **Conditional rendering** — React uses \`{isAdmin && <AdminPanel />}\`\n- **Default fallbacks** — \`cached || fetchFresh()\` (but prefer \`??\` for null/undefined)",
    whenToUse: "**Use `&&` when** all conditions must pass — login forms, permission checks, validating multiple fields.\n\n**Use `||` when** any one option is acceptable — default values (careful: `0` and `''` are falsy!), fallback config.\n\n**Use `!` when** you need the opposite — \`if (!isLoggedIn) redirect('/login')\`.\n\n**Avoid** chaining many `&&`/`||` without parentheses — readability suffers.",
    steps: [
      { title: "Learn the three operators", body: "&& (AND), || (OR), ! (NOT). Run each console.log in the example and predict output first." },
      { title: "Try short-circuit", body: "Write: `false && console.log('runs?')` — nothing prints because && stopped early." },
      { title: "Combine in an if statement", body: "Write: `if (age >= 18 && hasLicense) console.log('Can drive')` — both must be true." },
      { title: "Use as guard", body: "`const city = user && user.address && user.address.city` — returns undefined safely if user is null." },
      { title: "Practice exercise", body: "Write a function `canVote(age, citizen)` that returns true only if age >= 18 AND citizen is true." },
    ],
    realWorld: "- **React:** `{items.length > 0 && <ItemList items={items} />}` — only render list when items exist\n- **Form validation:** `if (email && password && termsAccepted) enableSubmit()`\n- **API guards:** `if (response && response.data) process(response.data)`",
    commonMistakes: "1. **Using `&&` with numbers** — `0 && doSomething()` never runs (0 is falsy)\n2. **Confusing `||` with `??`** — `0 || 10` gives 10, but `0 ?? 10` gives 0\n3. **Double negation confusion** — `!!value` converts to boolean, but prefer `Boolean(value)` for clarity",
    tryIt: "Write a function `getDiscount(isMember, total)` — members with total > 50 get 10% off. Use `&&` to combine both checks. Test with: non-member + 100, member + 30, member + 100.",
    quiz: [
      q("What does `true && false` return?", ["true", "false", "undefined", "null"], 1),
      q("`false && console.log('hi')` — does 'hi' print?", ["Yes", "No — short-circuit stops at false", "Throws error", "Prints twice"], 1),
      q("Best operator to check TWO conditions both true?", ["||", "&&", "??", "+"], 1),
    ],
  },
  "nullish-coalescing": {
    summary: "Use ?? to provide defaults only for null/undefined — without treating 0 or '' as missing.",
    whatIs: `The **nullish coalescing operator** \`??\` returns the right side only when the left is \`null\` or \`undefined\`.

\`\`\`javascript
let count = 0;
console.log(count ?? 10);  // 0  — keeps zero!
console.log(count || 10);  // 10 — || treats 0 as falsy
\`\`\`

**Nullish values:** only \`null\` and \`undefined\`. Unlike \`||\`, falsy values like \`0\`, \`''\`, \`false\` are kept.`,
    whyUse: "- **Safe defaults** for API responses that may be null\n- **Preserve valid falsy values** — user set volume to 0, empty string name\n- **Cleaner than** `value !== null && value !== undefined ? value : default`",
    whenToUse: "**Use `??` when** setting defaults from possibly-missing config: `const theme = settings.theme ?? 'light'`\n\n**Use `??=`** to assign only if nullish: `user.name ??= 'Guest'`\n\n**Don't use `??`** when you intentionally want falsy fallback — that's `||`\n\n**Chain carefully:** `a ?? b ?? c` — first non-nullish wins",
    steps: [
      { title: "Compare ?? vs ||", body: "Run both lines with `count = 0`. See how || replaces 0 but ?? keeps it." },
      { title: "Default for missing user", body: "`let name = user ?? 'Guest'` — only defaults when user is null/undefined." },
      { title: "With optional chaining", body: "`const city = user?.address?.city ?? 'Unknown'` — safe access + default." },
      { title: "Test edge cases", body: "Try: `'' ?? 'default'`, `false ?? true`, `0 ?? 99` — all keep left side." },
      { title: "Practice", body: "Build `getPort(config)` returning config.port ?? 3000. Test with {}, {port:0}, {port:8080}." },
    ],
    realWorld: "- **React props:** `const limit = props.limit ?? 10`\n- **Environment config:** `const apiUrl = process.env.API_URL ?? 'http://localhost:3000'`\n- **Form state:** preserve empty string inputs without replacing with placeholder",
    commonMistakes: "1. **Mixing ?? and &&/|| without parentheses** — syntax error in JS\n2. **Using ?? when you want falsy check** — use || for that\n3. **Replacing valid 0** with || — classic bug in counters and pagination",
    tryIt: "Create `resolveTheme(prefs)` — return prefs.theme ?? prefs.systemTheme ?? 'light'. Test with null prefs, {theme:null}, {theme:'dark'}.",
    quiz: [
      q("`0 ?? 10` returns?", ["10", "0", "null", "undefined"], 1),
      q("?? triggers default for which values?", ["Only null/undefined", "All falsy values", "Only null", "Only undefined"], 0),
      q("`'' || 'Guest'` vs `'' ?? 'Guest'` — second returns?", ["'Guest'", "'' (empty string)", "null", "undefined"], 1),
    ],
  },
  "variables": {
    summary: "Store data with let (changeable) and const (constant). Never use var in modern JavaScript.",
    whatIs: `**Variables** are named containers for data.

| Keyword | Can reassign? | Scope | Use when |
|---------|--------------|-------|----------|
| \`const\` | No | Block | Default choice — 95% of variables |
| \`let\` | Yes | Block | Value will change (counters, loops) |
| \`var\` | Yes | Function | **Never** — legacy only |

\`\`\`javascript
const MAX_USERS = 100;  // constant — won't change
let score = 0;          // will update
score = score + 10;     // OK with let
\`\`\``,
    whyUse: "- **Reuse values** — store user name once, use everywhere\n- **Track state** — cart total, game score, form input\n- **const prevents bugs** — accidental reassignment caught immediately",
    whenToUse: "**`const`** — functions, DOM elements, config objects, imports\n\n**`let`** — loop counters, toggles, values reassigned in logic\n\n**Naming:** camelCase — `userName`, `isActive`, `totalPrice`",
    steps: [
      { title: "Declare with const", body: "`const siteName = 'DevLearn'` — use const unless you need to reassign." },
      { title: "Reassign with let", body: "`let clicks = 0; clicks++` — let allows updates." },
      { title: "See const error", body: "Try `const x = 1; x = 2` — TypeError! const protects you." },
      { title: "Block scope", body: "Variables inside `{ }` blocks stay inside — no leaking." },
      { title: "Practice", body: "Create variables for a product: const name, let quantity, const price. Calculate total." },
    ],
    realWorld: "Every React component uses `const [state, setState] = useState()`. Every fetch stores `const response = await fetch(url)`.",
    commonMistakes: "1. **Using var** — causes hoisting bugs\n2. **const with objects** — const prevents reassignment, not mutation: `obj.x = 2` still works\n3. **Declaring without assigning** — `let x;` is undefined until set",
    tryIt: "Create a shopping cart: const itemName, let quantity=1, const price=9.99. Add buttons logic to increment quantity and log total.",
    quiz: [
      q("Default choice for modern JS?", ["var", "let", "const", "global"], 2),
      q("Which allows reassignment?", ["const only", "let and var", "const and let", "none"], 1),
      q("`const obj = {}; obj.x = 1` — valid?", ["Yes — object mutation OK", "No — TypeError", "Only in strict mode", "Only with let"], 0),
    ],
  },
  "async-await": {
    summary: "Write asynchronous code that reads top-to-bottom using async functions and await.",
    whatIs: `**async/await** is syntactic sugar over Promises — makes async code look synchronous.

\`\`\`javascript
async function fetchUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  const user = await response.json();
  return user;
}
\`\`\`

- \`async\` before function → always returns a Promise
- \`await\` pauses until Promise resolves
- Use \`try/catch\` for errors`,
    whyUse: "- **Readable** — no `.then()` chains\n- **Error handling** — familiar try/catch instead of `.catch()`\n- **Sequential logic** — fetch user, then fetch their posts, step by step",
    whenToUse: "**Use async/await when** calling APIs, reading files (Node), database queries, any I/O.\n\n**Wrap in try/catch** for every await that can fail.\n\n**Use Promise.all** when tasks are independent and can run in parallel.",
    steps: [
      { title: "Mark function async", body: "`async function getData() { ... }` — returns Promise automatically." },
      { title: "Await a Promise", body: "`const result = await Promise.resolve(42)` — waits for resolution." },
      { title: "Add try/catch", body: "Wrap awaits in try/catch — network errors won't crash your app." },
      { title: "Return value", body: "`return user` inside async function — caller gets Promise<user>." },
      { title: "Practice", body: "Write async function that awaits 500ms delay, then returns 'done'." },
    ],
    realWorld: "Every Next.js Server Component data fetch, every React `useEffect` API call, every Node.js Express route handler uses async/await.",
    commonMistakes: "1. **Forgetting await** — get Promise object instead of data\n2. **await in non-async function** — syntax error\n3. **Sequential when parallel works** — use `Promise.all([a, b])` for speed",
    tryIt: "Write `async function loadProfile(id)` that awaits a fake 300ms delay, returns `{id, name:'User '+id}`. Call it and log result.",
    quiz: [
      q("async function return type?", ["Always a Promise", "The value directly", "undefined", "void"], 0),
      q("await can be used inside?", ["Any function", "Only async functions", "Only arrow functions", "Global scope only"], 1),
      q("Best error handling with await?", [".catch() only", "try/catch", "ignore errors", "console.log only"], 1),
    ],
  },
  "getelement-queryselector": {
    summary: "Select DOM elements with querySelector (first match) and querySelectorAll (all matches) using CSS selectors.",
    whatIs: `**DOM selection methods** find elements on the page:

| Method | Returns | Selector type |
|--------|---------|---------------|
| \`querySelector('.btn')\` | First match or null | Any CSS selector |
| \`querySelectorAll('.btn')\` | NodeList of all matches | Any CSS selector |
| \`getElementById('id')\` | One element or null | ID only |
| \`getElementsByClassName('cls')\` | Live HTMLCollection | Class only |

**Prefer querySelector** — flexible, accepts full CSS: \`'#nav .item.active'\``,
    whyUse: "- **Target elements** before changing text, styles, or event listeners\n- **CSS selectors** you already know from CSS work here\n- **Foundation** of every interactive webpage",
    whenToUse: "**querySelector** — one button, one form, one heading\n\n**querySelectorAll** — all cards, all list items, all checkboxes\n\n**getElementById** — when you have a unique ID and want speed",
    steps: [
      { title: "Select by class", body: "`document.querySelector('.item')` — first element with class 'item'." },
      { title: "Select all", body: "`document.querySelectorAll('.item')` — loop with for...of." },
      { title: "Read content", body: "`.textContent` for text, `.innerHTML` for HTML inside." },
      { title: "Scoped search", body: "`parent.querySelector('.child')` — search inside a container only." },
      { title: "Practice", body: "Select all `.item` elements and log each one's textContent." },
    ],
    realWorld: "Every 'click button → update text' tutorial. React does this internally, but DevTools and vanilla JS still use these daily.",
    commonMistakes: "1. **Forgetting null check** — querySelector returns null if not found\n2. **Using querySelector when you need all** — only gets first match\n3. **Invalid selectors** — `#class` vs `.class` — # is for IDs",
    tryIt: "Add 3 `<p class='item'>` elements. Use querySelectorAll to change all their text to 'Updated!' on button click.",
    quiz: [
      q("querySelector with no match returns?", ["undefined", "null", "empty array", "throws error"], 1),
      q("Select ALL .card elements?", ["querySelector('.card')", "querySelectorAll('.card')", "getElementById('card')", "getElement('card')"], 1),
      q("#header selects by?", ["Class", "ID", "Tag", "Attribute"], 1),
    ],
  },
};

/** Category-level content templates */
const CATEGORY_CONTENT = {
  intro: (title, slug) => ({
    whyUse: "- Understand where JavaScript fits in web development\n- Know the official docs when you're stuck\n- Set up tools that professional developers use",
    whenToUse: "**Read intro topics** before writing code — they save hours of confusion later.\n\nBookmark **MDN** (developer.mozilla.org) and **javascript.info** as references.",
    realWorld: "Senior developers still check MDN daily. Good tooling (VS Code + DevTools) is non-negotiable in any JS job.",
  }),
  fundamentals: (title) => ({
    whyUse: `- **${title}** is where every developer starts — skipping it creates gaps later\n- Builds confidence running code and seeing output\n- Teaches habits (strict mode, structure) used in all production code`,
    whenToUse: "First week of learning. Run every example in DevTools Console before moving to DOM or frameworks.",
  }),
  variables: (title) => SLUG_CONTENT.variables || {},
  logical: (title) => SLUG_CONTENT["logical-operators"] || {},
  nullish: (title) => SLUG_CONTENT["nullish-coalescing"] || {},
  types: (title) => ({
    whatIs: `JavaScript has **dynamic types** — the same variable can hold different types over time. Use \`typeof\` to check: \`'string'\`, \`'number'\`, \`'boolean'\`, \`'object'\`, \`'undefined'\`.`,
    whyUse: "- Know what data you're working with before operating on it\n- Prevent bugs like adding number to string\n- Essential for form validation and API responses",
    whenToUse: "**typeof** before operations on unknown data. **Type conversion** when parsing form input (`Number(input.value)`).",
    steps: [
      { title: "Check types", body: "Use `typeof variable` on string, number, boolean, null, undefined." },
      { title: "Convert intentionally", body: "`Number('42')` → 42, `String(42)` → '42', `Boolean(0)` → false." },
      { title: "Watch coercion", body: "`'5' + 1` → '51' (string!), `'5' - 1` → 4 (number)." },
      { title: "Practice", body: "Parse three form-like values and log their types after conversion." },
    ],
    commonMistakes: "1. **typeof null** returns 'object' (historical bug)\n2. **Implicit coercion** in `+` with strings\n3. **Not validating user input** types",
  }),
  "math-operators": (title) => ({
    whatIs: `**Arithmetic operators:** \`+\` \`-\` \`*\` \`/\` \`%\` (remainder) \`**\` (power). \`+\` also concatenates strings: \`'hello' + ' world'\`.`,
    whyUse: "Calculations, scores, prices, timers, animations — every app computes something.",
    whenToUse: "**Math ops** for numbers. **+** for string concat (or use template literals). **%** for even/odd, wrap-around.",
    steps: [
      { title: "Basic math", body: "Try +, -, *, /, % with two numbers." },
      { title: "Power", body: "`2 ** 10` = 1024 — exponentiation." },
      { title: "String concat trap", body: "`'Score: ' + 5` works, but `5 + '5'` → '55'." },
      { title: "Practice", body: "Calculate cart total: price * quantity + tax." },
    ],
  }),
  comparisons: (title) => ({
    whatIs: `**Comparison operators** return boolean: \`>\` \`<\` \`>=\` \`<=\`. **Equality:** \`==\` (coerces types), \`===\` (strict — always prefer this).`,
    whyUse: "Every if statement, filter, sort, and validation uses comparisons.",
    whenToUse: "**=== always** for equality checks. **> <** for ranges, age checks, sorting.",
    commonMistakes: "1. **== vs ===** — `0 == false` is true, `0 === false` is false\n2. **Comparing objects with ===** — compares reference, not content",
  }),
  conditionals: (title) => ({
    whatIs: `**if / else if / else** runs code based on conditions. **Ternary:** \`condition ? valueA : valueB\` for inline choices.`,
    whyUse: "Apps must make decisions — show/hide, approve/deny, route users, validate forms.",
    whenToUse: "**if/else** for multiple branches. **Ternary** for simple assign: `const label = isAdmin ? 'Admin' : 'User'`.",
    steps: [
      { title: "Basic if", body: "`if (age >= 18) { ... }` — code runs only when true." },
      { title: "else branch", body: "Handle the false case with else." },
      { title: "else if chain", body: "Multiple conditions: if → else if → else if → else." },
      { title: "Ternary", body: "`const status = score >= 60 ? 'Pass' : 'Fail'`" },
      { title: "Practice", body: "Grade calculator: A ≥90, B ≥80, C ≥70, else F." },
    ],
  }),
  loops: (title) => ({
    whatIs: `**for** loop: \`for (let i = 0; i < n; i++)\` — known iterations. **while** — run until condition false. **for...of** — iterate arrays/strings.`,
    whyUse: "Process lists, repeat actions, render multiple items, poll APIs.",
    whenToUse: "**for** when you know count. **while** for unknown iterations. **for...of** for arrays. **switch** for many discrete values.",
  }),
  functions: (title) => ({
    whatIs: `**Functions** are reusable blocks of code. Declare: \`function name() {}\`, expression: \`const fn = function() {}\`, arrow: \`const fn = () => {}\`.`,
    whyUse: "- DRY — write once, call many times\n- Organize code into named pieces\n- Pass data in (parameters), get results out (return)",
    whenToUse: "**Function declaration** for main logic. **Arrow functions** for callbacks, short handlers. **Return** when you need a value back.",
    steps: [
      { title: "Declare a function", body: "`function greet(name) { return 'Hi ' + name; }`" },
      { title: "Call it", body: "`console.log(greet('Alice'))` — pass arguments, get return value." },
      { title: "Arrow syntax", body: "`const add = (a, b) => a + b` — concise for short functions." },
      { title: "Practice", body: "Write `calcArea(width, height)` returning width * height." },
    ],
  }),
  objects: (title) => ({
    whatIs: `**Objects** store key-value pairs: \`{ name: 'Alice', age: 25 }\`. Access: \`obj.name\` or \`obj['name']\`. Methods are functions as properties.`,
    whyUse: "Model real things — users, products, config. JSON APIs return objects.",
    whenToUse: "**Objects** for structured data with named fields. **this** in methods refers to the object.",
    commonMistakes: "1. **Reference vs copy** — `const b = a` shares same object\n2. **Shallow copy** — spread copies one level only",
  }),
  arrays: (title) => ({
    whatIs: `**Arrays** are ordered lists: \`[1, 2, 3]\`. Key methods: \`push\`, \`pop\`, \`map\`, \`filter\`, \`reduce\`, \`find\`, \`forEach\`.`,
    whyUse: "Lists of users, cart items, search results — arrays are the most used data structure.",
    whenToUse: "**map** transform each item. **filter** keep matching. **reduce** sum/aggregate. **find** get first match.",
    steps: [
      { title: "Create and access", body: "`const arr = ['a','b']; arr[0]` → 'a'." },
      { title: "Add/remove", body: "`push()` end, `pop()` remove last." },
      { title: "map", body: "`nums.map(n => n * 2)` — new array, doubled." },
      { title: "filter", body: "`nums.filter(n => n > 2)` — keep only > 2." },
      { title: "Practice", body: "Filter users array to adults, map to names." },
    ],
  }),
  async: (title) => ({
    whatIs: `**Asynchronous JavaScript** handles operations that take time — API calls, timers, file reads — without freezing the page.`,
    whyUse: "Websites must stay responsive while loading data. Async patterns are in every modern app.",
    whenToUse: "**Callbacks** (legacy). **Promises** for chaining. **async/await** for readable code (preferred today).",
    commonMistakes: "1. **Callback hell** — nested callbacks; use Promises\n2. **Unhandled Promise rejections** — always .catch() or try/catch",
  }),
  dom: (title) => ({
    whatIs: `The **DOM** (Document Object Model) is the browser's tree representation of your HTML. JavaScript can read and modify it.`,
    whyUse: "Change page content, react to clicks, build dynamic UIs — all require DOM access.",
    whenToUse: "**querySelector** to find elements. **textContent/innerHTML** to change content. **createElement/append** to add nodes.",
    steps: [
      { title: "Inspect the DOM", body: "Open DevTools → Elements tab. See the HTML tree." },
      { title: "Select an element", body: "`document.querySelector('#id')` or `'.class'`." },
      { title: "Read content", body: "`.textContent` for plain text." },
      { title: "Modify", body: "Change `.textContent` or `.style.color`." },
      { title: "Create new", body: "`document.createElement('div')` then `.append()`." },
    ],
    realWorld: "Vanilla JS widgets, browser extensions, jQuery legacy code, and understanding what React does under the hood.",
  }),
  events: (title) => ({
    whatIs: `**Events** are signals that something happened — click, keypress, scroll, submit. Listen with \`addEventListener('click', handler)\`.`,
    whyUse: "Make pages interactive. Without events, buttons do nothing.",
    whenToUse: "**addEventListener** (preferred over onclick). **preventDefault()** to stop form navigation. **stopPropagation()** to control bubbling.",
    steps: [
      { title: "Attach listener", body: "`btn.addEventListener('click', () => console.log('clicked'))`" },
      { title: "Access event data", body: "Handler receives `(event)` — `event.target` is the element." },
      { title: "Prevent default", body: "`e.preventDefault()` on form submit to handle in JS." },
      { title: "Delegation", body: "One listener on parent handles clicks on many children." },
      { title: "Practice", body: "Button click updates a paragraph's text." },
    ],
  }),
  forms: (title) => ({
    whatIs: `**Forms** collect user input. Access values via \`form.elements.name.value\` or \`input.value\`. Submit fires \`submit\` event.`,
    whyUse: "Login, search, checkout, surveys — every app has forms.",
    whenToUse: "**input event** for live validation. **submit + preventDefault** for JS-handled forms. **FormData** for file uploads.",
  }),
  network: (title) => ({
    whatIs: `**fetch()** loads data from URLs. Returns a Promise. Chain \`.json()\` to parse JSON responses.`,
    whyUse: "Load users, posts, weather, products from APIs — the core of dynamic web apps.",
    whenToUse: "**fetch** for REST APIs. **WebSocket** for real-time chat. **AbortController** to cancel requests.",
    steps: [
      { title: "Basic fetch", body: "`fetch(url).then(r => r.json()).then(data => console.log(data))`" },
      { title: "async version", body: "`const res = await fetch(url); const data = await res.json();`" },
      { title: "Error handling", body: "Check `res.ok` — fetch doesn't throw on 404." },
      { title: "Practice", body: "Fetch a public API and display one field in the DOM." },
    ],
  }),
  storage: (title) => ({
    whatIs: `**localStorage** persists data across browser sessions. **sessionStorage** clears when tab closes. Both store strings only.`,
    whyUse: "Save theme preference, draft content, cart items, progress — without a server.",
    whenToUse: "**localStorage** for user prefs. **sessionStorage** for tab-specific temp data. **JSON.stringify/parse** for objects.",
    commonMistakes: "1. **Storing objects directly** — must JSON.stringify\n2. **localStorage size limit** ~5MB\n3. **Sensitive data** — never store passwords in localStorage",
  }),
  classes: (title) => ({
    whatIs: `**Classes** are syntactic sugar over prototypes: \`class User { constructor(name) { this.name = name; } }\`. Use \`new User('Alice')\` to create instances.`,
    whyUse: "Organize related data + behavior. Foundation for React class components and OOP patterns.",
    whenToUse: "**class** when modeling entities with methods. **extends** for inheritance. **#private** for hidden fields.",
  }),
  regexp: (title) => ({
    whatIs: `**Regular expressions** match text patterns: \`/pattern/flags\`. Methods: \`.test()\`, \`.match()\`, \`.replace()\`.`,
    whyUse: "Validate emails, parse dates, extract data, search-and-replace in strings.",
    whenToUse: "**test()** for yes/no match. **match()** to extract. **replace()** to transform. Flag **i** = case insensitive, **g** = all matches.",
  }),
  errors: (title) => ({
    whatIs: `**try/catch/finally** handles runtime errors gracefully. \`throw new Error('message')\` creates errors.`,
    whyUse: "Prevent one failure from crashing the entire app. Essential for JSON parsing, API calls, user input.",
    whenToUse: "**try/catch** around risky code. **Custom Error classes** for typed error handling. **finally** for cleanup.",
  }),
  modules: (title) => ({
    whatIs: `**ES Modules** split code across files: \`export function fn() {}\` and \`import { fn } from './file.js'\`.`,
    whyUse: "Organize large codebases. Tree-shaking removes unused code. Standard in React, Vue, Node.js.",
    whenToUse: "**Named exports** for utilities. **Default export** for main component. **Dynamic import()** for lazy loading.",
  }),
};

function buildStepsFromCode(title, code) {
  const lines = (code || "").split("\n").filter((l) => {
    const t = l.trim();
    return t && !t.startsWith("//") && !t.startsWith("/*");
  });
  if (lines.length < 2) return null;
  return [
    { title: "Read the code top to bottom", body: `Study each line of the ${title} example. Predict what each line outputs.` },
    { title: "Run in Live Demo", body: "Click Run and open DevTools Console (F12) to see output." },
    ...lines.slice(0, 3).map((line, i) => ({
      title: `Understand line ${i + 1}`,
      body: `Focus on: \`${line.trim().slice(0, 60)}${line.length > 60 ? "…" : ""}\` — what does it do?`,
    })),
    { title: "Modify and experiment", body: "Change one value, add a console.log, break it and fix it." },
  ];
}

function buildQuiz(title, slug, category, code) {
  if (SLUG_CONTENT[slug]?.quiz) return SLUG_CONTENT[slug].quiz;

  const catQuizzes = {
    logical: [q("`true && false` equals?", ["true", "false", "null", "0"], 1)],
    nullish: [q("?? only defaults for?", ["null/undefined", "all falsy", "empty string", "zero"], 0)],
    arrays: [q("Which creates a new transformed array?", ["forEach", "map", "push", "pop"], 1)],
    async: [q("await must be inside?", ["sync function", "async function", "class only", "global"], 1)],
    dom: [q("querySelector returns null when?", ["No match", "Multiple matches", "Always", "On error"], 0)],
    events: [q("addEventListener advantage over onclick?", ["Faster", "Multiple listeners per event", "No advantage", "Works without DOM"], 1)],
  };
  if (catQuizzes[category]) {
    const extra = [
      q(`In ${title}, the best first step is?`, ["Memorize syntax", "Run the example code", "Skip to React", "Read only"], 1),
      q(`${title} is primarily used for?`, ["Styling pages", "Programming logic and behavior", "Database queries", "Server hosting"], 1),
    ];
    return [...catQuizzes[category], ...extra].slice(0, 3);
  }
  return [
    q(`What is the main purpose of ${title}?`, ["CSS styling", "JavaScript programming", "HTML structure", "Git versioning"], 1),
    q(`Best way to learn ${title}?`, ["Read + run code examples", "Memorize without practice", "Skip examples", "Only watch videos"], 0),
    q(`Where is ${title} used?`, ["Real web applications", "Never in practice", "Only in Python", "Only in databases"], 0),
  ];
}

/**
 * Generate topic-specific lesson fields
 */
export function enrichTopic(slug, title, part, code, definition) {
  const category = SLUG_CATEGORY[slug] || "general";
  const partName = PART_NAMES[part];
  const slugSpecific = SLUG_CONTENT[slug] || {};
  const catFn = CATEGORY_CONTENT[category];
  const catContent = typeof catFn === "function" ? catFn(title, slug) : (catFn || {});

  const codeSteps = buildStepsFromCode(title, code);
  const steps = slugSpecific.steps || catContent.steps || codeSteps || [
    { title: `Understand ${title}`, body: definition || `Learn what ${title} does and why it exists in JavaScript.` },
    { title: "Study the code example", body: "Read each line. Predict output before running in Live Demo." },
    { title: "Run and observe", body: "Open DevTools Console (F12). Compare actual output to your prediction." },
    { title: "Change one thing", body: "Modify a value or add console.log — see how behavior changes." },
    { title: "Complete the practice", body: "Do the exercise in the Practice tab to confirm understanding." },
  ];

  return {
    summary: slugSpecific.summary || `${title} — complete tutorial with plain-language explanation, worked examples, practice, and common mistakes. Read the full lesson before moving on.`,
    objectives: slugSpecific.objectives || [
      `Explain what ${title} is and how it works`,
      `Write working code using ${title}`,
      `Know exactly when to use ${title} vs alternatives`,
      `Avoid the most common ${title} mistakes`,
    ],
    whatIs: slugSpecific.whatIs || catContent.whatIs || (definition
      ? `### What is ${title}?\n\n${definition}\n\n**Section:** ${partName}\n\nRead the code example below line by line, then run it in the Live Demo. Predict the output before you click Run — that habit is how you actually learn JavaScript.`
      : `### What is ${title}?\n\n**${title}** is a core concept in ${partName}. It is used in real applications — not just interview trivia.\n\nThis lesson explains what it does, why it exists, when to use it, and what beginners get wrong. Work through the step-by-step section before the quiz.`),
    whyUse: slugSpecific.whyUse || catContent.whyUse || `**${title}** solves real problems in JavaScript applications — not just theory.`,
    whenToUse: slugSpecific.whenToUse || catContent.whenToUse || `**Use ${title} when** the problem matches what this feature was designed for. See the code example and Real-World section for concrete cases.\n\n**Section:** ${partName}`,
    steps,
    realWorld: slugSpecific.realWorld || catContent.realWorld || `**${title}** appears in production apps, npm packages, and every major framework codebase.`,
    commonMistakes: slugSpecific.commonMistakes || catContent.commonMistakes || `1. **Using ${title} without understanding** — run the examples first\n2. **Copy-pasting code** without knowing what each line does\n3. **Skipping edge cases** shown in the example comments`,
    tryIt: slugSpecific.tryIt || `### Practice: ${title}\n\n1. Open the **Live Demo** tab\n2. Run the starter code and read Console output (F12)\n3. ${definition ? `Apply what you learned: ${definition.slice(0, 80)}` : `Modify the example to demonstrate ${title} yourself`}\n4. Break the code intentionally, then fix it`,
    quiz: slugSpecific.quiz || buildQuiz(title, slug, category, code),
    codeExplain: slugSpecific.codeExplain || "Read each line. Run in Live Demo. Check Console (F12) for output.",
  };
}
