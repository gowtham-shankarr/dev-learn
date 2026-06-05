import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART7_MODULES_ADVANCED = {
  "async-generators": deep(
    36,
    "Async generators combine function* with async/await — yielding Promises and producing async iterators for streaming data and pagination.",
    [
      "Declare async function* and use for await...of",
      "Yield awaited values in async generators",
      "Consume with for await...of and manual next()",
      "Compare async generators to async iteration protocols",
    ],
    {
      whatIs: `### Syntax

\`\`\`javascript
async function* fetchPages(url) {
  let page = 1;
  while (page <= 3) {
    const res = await fetch(\`\${url}?page=\${page}\`);
    yield await res.json();
    page++;
  }
}

for await (const data of fetchPages('/api/items')) {
  console.log(data);
}
\`\`\`

\`async function*\` returns **async iterator** — \`next()\` returns Promise of \`{ value, done }\`.

### Manual consumption

\`\`\`javascript
const gen = fetchPages('/api');
const { value, done } = await gen.next();
\`\`\`

### Use cases

- Paginated API streaming
- Reading file chunks
- Real-time event streams with backpressure patterns`,
      whyUse: "Lazy async sequences. Cleaner than manual pagination loops. Interop with ReadableStream patterns.",
      whenToUse: "**async generator** paginated/streaming data. **async function** single result. **Sync generator** CPU-only lazy sequences.",
      steps: [
        { title: "async function* skeleton", body: "yield await fetch chunk." },
        { title: "for await...of", body: "Iterate async generator." },
        { title: "Pagination loop", body: "while hasMore yield page." },
        { title: "await gen.next()", body: "Manual pull one item." },
        { title: "Error in generator", body: "throw propagates to consumer try/catch." },
      ],
      example: `\`\`\`javascript
async function* rangeAsync(n) {
  for (let i = 0; i < n; i++) {
    await new Promise(r => setTimeout(r, 100));
    yield i;
  }
}
\`\`\``,
      realWorld: "Node.js readline async iteration. GraphQL @defer streaming. Data pipeline ETL chunk processing.",
      commonMistakes: `1. **for...of instead of for await...of** — gets promises not values
2. **Forgetting await inside generator**
3. **Not handling generator return**
4. **Using when simple async loop suffices**`,
      tryIt: `async generator paginate(mockFetch) yielding 3 pages. Consume with for await...of.`,
      quiz: quiz5([
        q("async function* returns…", ["Sync iterator", "Async iterator", "CSS", "DOM node"], 1),
        q("for await...of is for…", ["Sync arrays only", "Async iterables", "CSS classes", "HTML ids"], 1),
        q("yield in async generator often pairs with…", ["await", "eval only", "innerHTML", "CSS"], 0),
      ]),
    }
  ),

  "modules-introduction": deep(
    32,
    "Modules split code into files with explicit imports and exports — scope isolation, dependency graphs, and tree-shaking for modern JavaScript apps.",
    [
      "Explain why modules replace global script tags",
      "Describe module scope — top-level vars not global",
      "Recognize ES modules vs script type=module in browser",
      "Understand static import graph at parse time",
    ],
    {
      whatIs: `### Problem modules solve

\`\`\`html
<script src="a.js"></script>
<script src="b.js"></script>
<!-- globals collide, load order fragile -->
\`\`\`

### ES module file

\`\`\`javascript
// utils.js
export function add(a, b) { return a + b; }

// main.js
import { add } from './utils.js';
console.log(add(2, 3));
\`\`\`

### Key properties

| Feature | Module | Classic script |
|---------|--------|----------------|
| Scope | Module scope | Global (var) |
| Strict mode | Always | Optional |
| defer | Yes (browser) | Blocks unless defer |
| Top-level await | Allowed (ESM) | No |

Browser: \`<script type="module" src="main.js">\`.

Node: \`"type": "module"\` in package.json or \`.mjs\` extension.`,
      whyUse: "Maintainable large codebases. Explicit dependencies. Bundler tree-shaking. No global namespace pollution.",
      whenToUse: "**Always** in modern apps. **import/export** between files. **Bundler** (Vite, webpack) for production optimization.",
      steps: [
        { title: "export function", body: "Named export from module file." },
        { title: "import in main", body: "Relative path with .js extension in browser." },
        { title: "type=module script", body: "Deferred, strict, CORS in browser." },
        { title: "No global leak", body: "Top-level const not on window." },
        { title: "Dependency graph", body: "Imports form DAG — cycles need care." },
      ],
      example: `\`\`\`javascript
// math.js
export const PI = 3.14159;
export function square(x) { return x * x; }

// app.js
import { PI, square } from './math.js';
\`\`\``,
      realWorld: "Every Vite/Next/React project. npm packages as modules. Deno native ESM.",
      commonMistakes: `1. **Forgetting .js extension in browser ESM**
2. **Mixing module and non-module scripts expecting globals**
3. **Circular imports causing undefined exports**
4. **CORS blocking file:// module loads**`,
      tryIt: `Two files: constants.js export API_URL; main.js import and log.`,
      quiz: quiz5([
        q("ES module top-level scope is…", ["Global window", "Module scope — not global", "CSS scope", "SQL"], 1),
        q("Browser loads ESM with…", ["type=module script", "inline CSS", "eval only", "iframe"], 0),
        q("Modules enable…", ["Global pollution", "Explicit imports/exports", "Only one file", "No strict mode"], 1),
      ]),
    }
  ),

  "commonjs-vs-esm": deep(
    34,
    "Node.js historically used CommonJS (require/module.exports); modern JavaScript standard is ESM (import/export). This lesson compares both and interop pain points.",
    [
      "Write CommonJS require and module.exports",
      "Contrast with ESM import and export",
      "Explain __dirname and import.meta.url differences",
      "Know default interop when importing CJS in ESM",
    ],
    {
      whatIs: `### CommonJS (CJS)

\`\`\`javascript
// math.cjs
module.exports = { add: (a, b) => a + b };
const fs = require('fs');
\`\`\`

- **Synchronous** load at require time
- \`module.exports\`, \`exports\`, \`require()\`
- Node default for .js without "type":"module"

### ESM

\`\`\`javascript
// math.mjs
export function add(a, b) { return a + b; }
import fs from 'node:fs';
\`\`\`

- **Static** import/export — analyzable
- Top-level await supported
- Browser native

### Interop

\`\`\`javascript
// ESM importing CJS default
import pkg from 'legacy-package';
// default export may be module.exports whole object
\`\`\`

\`import.meta.url\` replaces \`__filename\` / \`__dirname\` patterns in ESM.`,
      whyUse: "Navigate npm ecosystem. Migrate Node projects. Configure bundlers correctly.",
      whenToUse: "**ESM** new code and browsers. **CJS** legacy Node deps. **Dual package** libraries ship both.",
      steps: [
        { title: "CJS require", body: "const x = require('./x')" },
        { title: "ESM import", body: "import x from './x.js'" },
        { title: "module.exports vs export", body: "Default vs named mapping." },
        { title: "import.meta.url", body: "fileURLToPath for __dirname equivalent." },
        { title: "package.json type", body: '"type":"module" flips .js to ESM.' },
      ],
      example: `\`\`\`javascript
// dirname ESM pattern
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
\`\`\``,
      realWorld: "npm packages migrating to ESM. Next.js server components ESM. Jest mocking CJS vs ESM.",
      commonMistakes: `1. **require in ESM file** — SyntaxError
2. **import without extension in Node ESM**
3. **Default import interop surprises**
4. **Mixing type module and require in same project**`,
      tryIt: `Document differences table: CJS vs ESM for load time, syntax, browser support.`,
      quiz: quiz5([
        q("CommonJS uses…", ["import/export", "require/module.exports", "CSS @import", "HTML only"], 1),
        q("ESM import is resolved…", ["At runtime sync only", "Statically analyzable", "Never in Node", "By CSS"], 1),
        q("import.meta.url replaces in ESM…", ["innerHTML", "__filename patterns", "eval", "GPU"], 1),
      ]),
    }
  ),

  "export-import": deep(
    34,
    "Named exports, default exports, re-exports, and import aliases — the full syntax for wiring modules together cleanly.",
    [
      "Use named export and named import with curly braces",
      "Use default export and default import",
      "Re-export from barrel files",
      "Import namespace as obj with import * as",
    ],
    {
      whatIs: `### Named exports

\`\`\`javascript
export const VERSION = '1.0';
export function log(msg) { console.log(msg); }

import { VERSION, log } from './lib.js';
\`\`\`

### Default export — one per file convention

\`\`\`javascript
export default class App {}
import App from './App.js'; // name your choice
\`\`\`

### Rename on import

\`\`\`javascript
import { log as print } from './lib.js';
\`\`\`

### Re-export barrel

\`\`\`javascript
// index.js
export { Button } from './Button.js';
export { Modal } from './Modal.js';
export * from './utils.js';
\`\`\`

### Namespace import

\`\`\`javascript
import * as utils from './utils.js';
utils.log('hi');
\`\`\`

### Side-effect import

\`\`\`javascript
import './polyfills.js'; // runs module for side effects
\`\`\``,
      whyUse: "Clean public API surfaces. Tree-shaking named exports. Component libraries with barrel imports.",
      whenToUse: "**Named** multiple exports. **Default** single main export (React component). **Barrel** careful — can hurt tree-shake.",
      steps: [
        { title: "Named export/import", body: "Curly braces required." },
        { title: "Default export", body: "No braces on import." },
        { title: "Rename import", body: "as alias syntax." },
        { title: "Barrel re-export", body: "index.js aggregates package." },
        { title: "import * as", body: "Namespace object of exports." },
      ],
      example: `\`\`\`javascript
// user.js
export const role = 'admin';
export default function createUser(name) {
  return { name, role };
}

// app.js
import createUser, { role } from './user.js';
\`\`\``,
      realWorld: "React default export components. lodash-es named imports for tree-shake. Package index.ts barrels.",
      commonMistakes: `1. **Default + named confusion** — defaults need no braces
2. **Barrel circular deps**
3. **import { default as X }** — rare edge syntax
4. **Exporting then importing same binding** — live binding surprises`,
      tryIt: `utils.js with named helpers + default config object. app.js imports both styles.`,
      quiz: quiz5([
        q("Named import syntax…", ["import x from", "import { x } from", "require only", "CSS"], 1),
        q("Default export per file convention…", ["Unlimited defaults", "One default primary export", "No default allowed", "HTML only"], 1),
        q("import * as ns gives…", ["CSS namespace", "Object of all exports", "Promise only", "Global window"], 1),
      ]),
    }
  ),

  "dynamic-imports": deep(
    32,
    "import() returns a Promise — load modules on demand for code splitting, lazy routes, and conditional loading.",
    [
      "Use import('./module.js') for dynamic load",
      "Await dynamic import in async functions",
      "Explain code splitting in bundlers",
      "Load modules conditionally at runtime",
    ],
    {
      whatIs: `### Syntax

\`\`\`javascript
const module = await import('./heavy-chart.js');
module.renderChart(data);
\`\`\`

\`import()\` is a function-like operator returning **Promise<ModuleNamespaceObject>\`.

### Conditional load

\`\`\`javascript
if (featureFlags.newEditor) {
  const { Editor } = await import('./Editor.js');
  mount(Editor);
}
\`\`\`

### vs static import

\`\`\`javascript
import { always } from './core.js';     // load at startup — static
const lazy = await import('./lazy.js'); // load when line runs — dynamic
\`\`\`

Bundlers (Vite/webpack) create **separate chunks** for dynamic imports — smaller initial bundle.`,
      whyUse: "Faster initial page load. Load heavy libs only when needed. Plugin architectures.",
      whenToUse: "**Dynamic** routes, modals, admin-only tools. **Static** critical path code.",
      steps: [
        { title: "await import()", body: "Log module exports after load." },
        { title: "Conditional branch", body: "Load only if flag true." },
        { title: "Catch load error", body: "Network fail — try/catch." },
        { title: "Bundler chunk", body: "Inspect network tab separate file." },
        { title: "React lazy", body: "React.lazy(() => import('./X')) pattern." },
      ],
      example: `\`\`\`javascript
async function loadLocale(lang) {
  const dict = await import(\`./locales/\${lang}.js\`);
  return dict.default;
}
\`\`\``,
      realWorld: "Next.js dynamic(). React Router lazy routes. Admin dashboards loading reports module.",
      commonMistakes: `1. **Using import() where static suffices** — complexity
2. **Wrong path in dynamic template** — bundler needs hints
3. **Not handling load failure**
4. **Assuming sync after import() without await**`,
      tryIt: `Button click triggers await import('./heavy.js') and calls exported init().`,
      quiz: quiz5([
        q("import() returns…", ["Sync object", "Promise", "CSS", "undefined always"], 1),
        q("Dynamic import enables…", ["Code splitting / lazy load", "Global vars only", "No bundler", "CSS only"], 0),
        q("await import() must be in…", ["async context or top-level await module", "Classic script only", "CSS file", "HTML attribute"], 0),
      ]),
    }
  ),

  "proxy-reflect": deep(
    38,
    "Proxy wraps objects to intercept operations — get, set, apply. Reflect provides forwarding methods that match Proxy traps — used in reactive frameworks and validation.",
    [
      "Create Proxy with get/set traps",
      "Use Reflect.get/set inside traps for default behavior",
      "Validate assignments in set trap",
      "Recognize Proxy limitations — no private fields interception same way",
    ],
    {
      whatIs: `### Basic Proxy

\`\`\`javascript
const user = { name: 'Alice', age: 25 };

const proxy = new Proxy(user, {
  get(target, prop, receiver) {
    console.log('read', prop);
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    if (prop === 'age' && typeof value !== 'number') {
      throw new TypeError('age must be number');
    }
    return Reflect.set(target, prop, value, receiver);
  },
});

proxy.name;    // logs read name
proxy.age = 30;
\`\`\`

### Reflect

Mirrors Proxy traps — \`Reflect.get\`, \`Reflect.set\`, \`Reflect.has\`, etc. Return booleans where appropriate.

### Revocable proxy

\`\`\`javascript
const { proxy, revoke } = Proxy.revocable(target, handlers);
revoke(); // proxy now throws
\`\`\`

Vue 3 reactivity uses Proxy on objects.`,
      whyUse: "Validation layers. Logging access. Immutable-style wrappers. Mocking in tests.",
      whenToUse: "**Proxy** meta-programming, reactive state. **Normal objects** default. **Performance** — Proxy has overhead.",
      steps: [
        { title: "get trap log", body: "Intercept property read." },
        { title: "set validation", body: "Reject bad age type." },
        { title: "Reflect forwarding", body: "Always Reflect in traps for correct this." },
        { title: "has / deleteProperty", body: "Optional extra traps." },
        { title: "revocable", body: "Disable proxy after use." },
      ],
      example: `\`\`\`javascript
function createValidated(schema) {
  return new Proxy({}, {
    set(target, key, value) {
      if (schema[key] && typeof value !== schema[key]) {
        throw new TypeError(\`Invalid \${key}\`);
      }
      target[key] = value;
      return true;
    },
  });
}
\`\`\``,
      realWorld: "Vue 3 reactive(). ORM lazy loading traps. Test spies on objects.",
      commonMistakes: `1. **Forgetting return true in set trap**
2. **Not using Reflect — wrong receiver this**
3. **Proxying primitives** — wrap in object first
4. **Assuming Proxy catches everything** — some ops untrappable`,
      tryIt: `Proxy on user rejecting negative age. Log all property reads.`,
      quiz: quiz5([
        q("Proxy intercepts…", ["Object operations like get/set", "CSS only", "GPU only", "HTTP headers only"], 0),
        q("Reflect.get in trap ensures…", ["CSS", "Correct default forwarding", "No return", "eval"], 1),
        q("set trap must return…", ["true/false for success in strict mode", "Always undefined", "Promise", "CSS class"], 0),
      ]),
    }
  ),

  "eval": deep(
    30,
    "eval executes a string as JavaScript code in current scope — powerful and dangerous. This lesson covers direct vs indirect eval, strict mode, and why to avoid it.",
    [
      "Explain what eval(string) does to scope",
      "Distinguish direct eval vs indirect eval scope rules",
      "List security and performance reasons to avoid eval",
      "Name safer alternatives — JSON.parse, Function, parsers",
    ],
    {
      whatIs: `### Direct eval

\`\`\`javascript
const x = 10;
function run() {
  eval('console.log(x)'); // sees local x if in scope
}
\`\`\`

Direct eval (called as \`eval(...)\`) can **read and write** local scope — optimizer killer.

### Indirect eval

\`\`\`javascript
const indirect = eval;
indirect('var hacked = 1'); // runs in global scope, not local
\`\`\`

\`(0, eval)('code')\` same global effect.

### Strict mode

\`\`\`javascript
eval('"use strict"; let a = 1;');
\`\`\`

Creates own lexical scope in strict direct eval.

### Safer alternatives

| Need | Use |
|------|-----|
| Parse JSON | JSON.parse |
| Math expressions | Parser library |
| Template DSL | Sandboxed VM or compiled |`,
      whyUse: "Recognize XSS vectors. Audit legacy code. Interview security question.",
      whenToUse: "**Avoid** in application code. **JSON.parse** for data. **Structured config** files not eval.",
      steps: [
        { title: "eval logs variable", body: "Direct eval sees outer let." },
        { title: "Indirect global", body: "window.eval equivalent scope." },
        { title: "JSON.parse contrast", body: "Data only — not code." },
        { title: "Performance", body: "eval prevents JIT optimization." },
        { title: "Security audit", body: "User string + eval = RCE." },
      ],
      example: `\`\`\`javascript
// NEVER do this with user input:
// eval(userFormula);

const data = JSON.parse('{"ok":true}');
\`\`\``,
      realWorld: "Legacy spreadsheet apps. CSP blocks eval in secure sites. Chrome DevTools snippet not production.",
      commonMistakes: `1. **eval(userInput)** — critical vulnerability
2. **setTimeout(string)** — implicit eval
3. **new Function slightly less scope leak but still risky**
4. **Thinking JSON.parse executes code**`,
      tryIt: `Compare eval('let a=1') scope vs JSON.parse('{"a":1}'). Document why CSP blocks eval.`,
      quiz: quiz5([
        q("eval(userInput) is…", ["Best practice", "Critical security risk", "Required for React", "HTML feature"], 1),
        q("JSON.parse is for…", ["Running code", "Parsing JSON data only", "CSS", "DOM"], 1),
        q("Indirect eval typically runs in…", ["Local function scope", "Global scope", "CSS scope", "Worker only always"], 1),
      ]),
    }
  ),

  "currying": deep(
    32,
    "Currying transforms f(a, b, c) into f(a)(b)(c) — partial application one argument at a time. Common in functional libraries and configurable APIs.",
    [
      "Define currying and partial application",
      "Implement manual curry for two-argument add",
      "Use currying for reusable specialized functions",
      "Compare curry to bind for fixing arguments",
    ],
    {
      whatIs: `### Idea

\`\`\`javascript
function add(a, b) { return a + b; }

function curriedAdd(a) {
  return function(b) {
    return a + b;
  };
}

const add5 = curriedAdd(5);
add5(3); // 8
\`\`\`

Each call with one arg returns function waiting for rest **or** result when enough args collected.

### Generic curry sketch

\`\`\`javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...more) => curried.apply(this, args.concat(more));
  };
}

const mul = curry((a, b, c) => a * b * c);
mul(2)(3)(4); // 24
mul(2, 3)(4); // 24
\`\`\`

### vs bind

\`fn.bind(null, a)\` fixes first arg once. Curry more flexible for multi-arg pipelines.`,
      whyUse: "Specialized functions from general. Functional composition. Event handler factories.",
      whenToUse: "**Curry** configurable libraries (lodash fp). **bind** quick first-arg fix. **Don't** over-curry readable app code.",
      steps: [
        { title: "curriedAdd", body: "add5 = curriedAdd(5)." },
        { title: "Generic curry", body: "mul(2)(3)(4)." },
        { title: "Partial application", body: "Fix locale in formatter." },
        { title: "bind comparison", body: "const logErr = console.error.bind(console)." },
        { title: "Arity fn.length", body: "Curry uses expected param count." },
      ],
      example: `\`\`\`javascript
const format = curry((locale, style, value) =>
  new Intl.NumberFormat(locale, style).format(value)
);
const usd = format('en-US')({ style: 'currency', currency: 'USD' });
usd(99.5);
\`\`\``,
      realWorld: "Ramda/lodash fp. Redux middleware factories. SQL query builders with chained calls.",
      commonMistakes: `1. **Currying everything** — hurts readability
2. **Wrong fn.length** with rest params
3. **Confusing partial apply with curry**
4. **Losing this binding** — use call/apply in curry wrapper`,
      tryIt: `curry multiply(a,b,c). Create double = multiply(2) partial.`,
      quiz: quiz5([
        q("Currying transforms…", ["CSS", "Multi-arg fn to nested unary fns", "HTML to JSON", "Sync to async"], 1),
        q("curriedAdd(5)(3) equals…", ["53 string", "8", "15", "undefined"], 1),
        q("bind vs curry — curry…", ["Only works on DOM", "Collects args stepwise", "Is CSS", "Replaces Promise"], 1),
      ]),
    }
  ),

  "reference-type": deep(
    32,
    "The Reference Type spec mechanism explains why obj.method() gets correct this but (obj.method)() may not — critical for method extraction bugs.",
    [
      "Define Reference Type (base, name, strict)",
      "Explain obj.method() preserves this as obj",
      "Show (obj.method)() losing this in non-strict",
      "Fix with bind, arrow wrapper, or call",
    ],
    {
      whatIs: `### Method call — Reference Type

\`\`\`javascript
const user = {
  name: 'Alice',
  greet() { return this.name; },
};

user.greet(); // 'Alice' — Reference Type sets this = user
\`\`\`

When call is \`obj.method()\`, JS evaluates **Reference** with base \`obj\` and property \`method\` — \`this\` binds to base.

### Lost reference

\`\`\`javascript
const g = user.greet;
g(); // undefined name in strict — this is undefined/global
\`\`\`

Assigning method to variable loses **base** — plain function call.

\`\`\`javascript
(user.greet)(); // still Reference — works!
const { greet } = user;
greet(); // broken — destructuring extracts function only
\`\`\`

### Fixes

\`\`\`javascript
const g = user.greet.bind(user);
g();

// or
user.greet.call(user);
\`\`\``,
      whyUse: "Debug this bugs in callbacks. Understand React class binding. Read spec-deep articles.",
      whenToUse: "**Know** when passing methods as callbacks. **bind** in constructor (legacy React). **Arrow fields** avoid issue.",
      steps: [
        { title: "user.greet() works", body: "this.name correct." },
        { title: "Extract to const g", body: "g() breaks this." },
        { title: "Destructuring break", body: "const { greet } = user." },
        { title: "bind fix", body: "greet.bind(user) stable callback." },
        { title: "Parentheses nuance", body: "(user.greet)() still Reference." },
      ],
      example: `\`\`\`javascript
const button = { label: 'OK', click() { console.log(this.label); } };
setTimeout(button.click.bind(button), 0);
\`\`\``,
      realWorld: "React class this.handleClick = this.handleClick.bind(this). Event emitter off(handler) needing same ref.",
      commonMistakes: `1. **Passing obj.method to setTimeout without bind**
2. **Destructuring methods from props**
3. **Assuming arrow on prototype helps instances**
4. **Optional chaining call obj?.method() still needs bind if extracted**`,
      tryIt: `Demonstrate broken extracted greet and fix with bind. Compare (user.greet)() vs const g = user.greet; g().`,
      quiz: quiz5([
        q("user.greet() has this…", ["Always window", "user object", "undefined always", "CSS"], 1),
        q("const g = user.greet; g() loses this because…", ["Reference base lost", "Strict only bug", "HTML", "JSON"], 0),
        q("bind(user) fixes…", ["CSS color", "Stable this in extracted callback", "Array length", "import"], 1),
      ]),
    }
  ),

  "bigint": deep(
    30,
    "BigInt represents integers beyond Number.MAX_SAFE_INTEGER — append n to literal or use BigInt() for large IDs and crypto math.",
    [
      "Create bigint with 123n or BigInt(string)",
      "Know BigInt cannot mix with Number in arithmetic",
      "Use for integers beyond 2^53 - 1",
      "Convert carefully between BigInt and Number",
    ],
    {
      whatIs: `### Syntax

\`\`\`javascript
const big = 9007199254740991n;
const fromStr = BigInt('90071992547409919999');

console.log(big + 1n); // 9007199254740992n
\`\`\`

### Safe integer limit

\`\`\`javascript
Number.MAX_SAFE_INTEGER; // 9007199254740991
9007199254740992 === 9007199254740993; // true — precision lost!
\`\`\`

BigInt exact for arbitrary integers (memory limits apply).

### No mixing

\`\`\`javascript
1n + 2; // TypeError
1n + BigInt(2); // 3n
\`\`\`

### Comparison OK

\`\`\`javascript
1n == 1;  // true loose
1n === 1; // false — different types
\`\`\`

### JSON

JSON.stringify(1n) throws — need custom replacer.`,
      whyUse: "Twitter/snowflake IDs. Blockchain balances. Factorials permutations.",
      whenToUse: "**BigInt** integers > MAX_SAFE_INTEGER. **Number** floats and most UI math.",
      steps: [
        { title: "Create with n suffix", body: "123456789012345678901234567890n" },
        { title: "MAX_SAFE_INTEGER demo", body: "Number precision loss." },
        { title: "No mix add", body: "TypeError 1n + 1." },
        { title: "BigInt conversion", body: "BigInt(42) → 42n" },
        { title: "JSON limitation", body: "stringify replacer for bigint." },
      ],
      example: `\`\`\`javascript
function factorialBig(n) {
  let result = 1n;
  for (let i = 2n; i <= n; i++) result *= i;
  return result;
}
factorialBig(50n);
\`\`\``,
      realWorld: "Discord snowflake IDs as strings/bigint. Ethereum wei amounts. Postgres bigint columns.",
      commonMistakes: `1. **1n + 1 mixing**
2. **BigInt for decimals** — truncates
3. **JSON.stringify without handler**
4. **Converting huge BigInt to Number** — precision loss`,
      tryIt: `Compute factorial(30n) as BigInt. Show Number losing precision on large int.`,
      quiz: quiz5([
        q("BigInt literal syntax…", ["123b", "123n", "123i", "123big"], 1),
        q("1n + 2 throws…", ["Nothing", "TypeError — no mix", "3n", "CSS"], 1),
        q("BigInt used when…", ["Float currency UI only", "Integers beyond safe Number range", "CSS colors", "DOM"], 1),
      ]),
    }
  ),

  "unicode-strings": deep(
    34,
    "JavaScript strings are UTF-16 — surrogate pairs, grapheme clusters, and normalization affect length, iteration, and slicing emoji correctly.",
    [
      "Explain UTF-16 code units vs Unicode code points",
      "Fix emoji length with [...str] or Intl.Segmenter",
      "Use codePointAt and fromCodePoint for astral chars",
      "Apply normalize() for string comparison",
    ],
    {
      whatIs: `### Length trap

\`\`\`javascript
const smile = '😀';
console.log(smile.length); // 2 — surrogate pair!
\`\`\`

Strings indexed by **UTF-16 code units**, not visual characters.

### Code points

\`\`\`javascript
console.log(smile.codePointAt(0)); // 128512
String.fromCodePoint(0x1F600);     // '😀'
\`\`\`

### Iterate code points

\`\`\`javascript
[...'😀a']; // ['😀', 'a'] — spread by code point
for (const ch of 'a😀b') { /* code points */ }
\`\`\`

### Grapheme clusters

Family emoji + skin tone + ZWJ sequences need **Intl.Segmenter**:

\`\`\`javascript
const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
[...segmenter.segment('👨‍👩‍👧')].length; // user-perceived characters
\`\`\`

### normalize

\`\`\`javascript
'e\\u0301' === 'é'; // false different bytes
'e\\u0301'.normalize() === 'é'.normalize(); // true NFC
\`\`\``,
      whyUse: "Correct text UI. Search/filter international names. Twitter char counts. Collation.",
      whenToUse: "**Segmenter/spread** user-visible length. **normalize** before compare. **Avoid** naive slice for emoji.",
      steps: [
        { title: "emoji length 2", body: "Demonstrate .length surprise." },
        { title: "spread code points", body: "[...str].length user-ish." },
        { title: "fromCodePoint", body: "Build astral char." },
        { title: "normalize NFC", body: "Compare accented strings." },
        { title: "Intl.Segmenter", body: "Grapheme count complex emoji." },
      ],
      example: `\`\`\`javascript
function charCount(str) {
  return [...new Intl.Segmenter().segment(str)].length;
}
\`\`\``,
      realWorld: "Twitter/X character limits. Input maxlength with emoji. Slug generation i18n.",
      commonMistakes: `1. **str.length for maxlength with emoji**
2. **str[i] breaks surrogate pair**
3. **slice(0,5) splits emoji**
4. **Ignoring normalization in password/username compare**`,
      tryIt: `Compare '😀'.length vs [...'😀'].length. normalize two é representations for equality.`,
      quiz: quiz5([
        q("'😀'.length is 2 because…", ["UTF-16 surrogate pair", "Bug", "CSS", "JSON"], 0),
        q("[...'a😀b'].length is…", ["4", "3", "2", "5"], 1),
        q("normalize() helps…", ["GPU", "Canonical string comparison", "fetch", "DOM events"], 1),
      ]),
    }
  ),

  "weakref-finalization": deep(
    32,
    "WeakRef holds weak reference to objects without preventing GC — FinalizationRegistry runs callback after object collected. Advanced memory management APIs.",
    [
      "Create WeakRef and read .deref()",
      "Explain garbage collection interaction",
      "Use FinalizationRegistry for cleanup side effects",
      "Know when weak refs are rarely needed in app code",
    ],
    {
      whatIs: `### WeakRef

\`\`\`javascript
let obj = { data: 'important' };
const ref = new WeakRef(obj);

obj = null; // strong ref gone — obj may be GC'd

const deref = ref.deref();
// undefined if collected, else object
\`\`\`

Does **not** prevent garbage collection of target.

### FinalizationRegistry

\`\`\`javascript
const registry = new FinalizationRegistry((heldValue) => {
  console.log('Cleaned up', heldValue);
});

let resource = { id: 1 };
registry.register(resource, 'cache-key-1');
resource = null;
// Sometime later GC may run callback — not immediate!
\`\`\`

**heldValue** cannot be the object itself — metadata for cleanup.

### WeakMap/WeakSet recap

Weak collections also don't prevent GC of keys — different use case (private metadata).`,
      whyUse: "Cache without memory leaks. Native addon cleanup. Advanced library internals.",
      whenToUse: "**Rarely** in app code — prefer explicit dispose. **WeakMap** for metadata on objects. **WeakRef** large object caches with fallbacks.",
      steps: [
        { title: "WeakRef deref", body: "Strong ref — object alive." },
        { title: "Clear strong ref", body: "deref may become undefined." },
        { title: "FinalizationRegistry register", body: "Metadata on register." },
        { title: "No timing guarantee", body: "GC callback not deterministic." },
        { title: "WeakMap contrast", body: "Keys weakly held — not WeakRef pattern." },
      ],
      example: `\`\`\`javascript
const cache = new Map();
function getCached(key, factory) {
  if (cache.has(key)) return cache.get(key);
  const value = factory();
  cache.set(key, value);
  return value;
}
// WeakRef alternative for large values — advanced
\`\`\``,
      realWorld: "Browser extension internals. Game engine asset caches. Node native module bindings.",
      commonMistakes: `1. **Relying on finalizer timing** — non-deterministic
2. **WeakRef as primary cache without strong fallback**
3. **Registering primitives** — must be object
4. **Overusing in app when Map + delete suffices**`,
      tryIt: `Create WeakRef on object, null strong ref, log deref before/after gc hint (global.gc Node --expose-gc).`,
      quiz: quiz5([
        q("WeakRef.deref() after GC may return…", ["Always object", "undefined if collected", "CSS", "Promise"], 1),
        q("FinalizationRegistry callback runs…", ["Synchronously on null", "After GC — timing not guaranteed", "Never", "On click"], 1),
        q("WeakRef prevents GC…", ["Yes forever", "No — weak reference", "Only in CSS", "Only arrays"], 1),
      ]),
    }
  ),

  "walking-the-dom": deep(
    34,
    "DOM traversal moves between nodes — children, parent, siblings — with treeWalker and recursive walks for scraping and UI automation.",
    [
      "Navigate parentNode, children, nextElementSibling",
      "Distinguish childNodes vs children",
      "Use document.createTreeWalker for filtered walks",
      "Write recursive walk callback on element tree",
    ],
    {
      whatIs: `### Family links

\`\`\`javascript
const el = document.querySelector('.item');

el.parentElement;
el.children;           // HTMLCollection of element children
el.childNodes;         // NodeList incl text nodes
el.nextElementSibling;
el.previousElementSibling;
el.firstElementChild;
el.lastElementChild;
\`\`\`

### childNodes vs children

\`\`\`javascript
<div>Hello <span>world</span></div>
// childNodes: text, span, text...
// children: span only
\`\`\`

### TreeWalker

\`\`\`javascript
const walker = document.createTreeWalker(
  document.body,
  NodeFilter.SHOW_ELEMENT,
  { acceptNode: node => node.matches('a') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }
);

let node;
while ((node = walker.nextNode())) {
  console.log(node.href);
}
\`\`\`

### Recursive walk

\`\`\`javascript
function walk(el, fn) {
  fn(el);
  for (const child of el.children) walk(child, fn);
}
\`\`\``,
      whyUse: "Scrape structured data. Accessibility tree tools. Bulk DOM updates without querySelectorAll('*').",
      whenToUse: "**TreeWalker** filtered deep search. **children loop** simple recursion. **querySelector** when CSS selector enough.",
      steps: [
        { title: "parent and children", body: "Log element family." },
        { title: "childNodes text nodes", body: "See whitespace text siblings." },
        { title: "nextElementSibling", body: "Skip text — element only." },
        { title: "TreeWalker links", body: "Collect all anchors." },
        { title: "Recursive walk", body: "Count elements depth-first." },
      ],
      example: `\`\`\`javascript
function countTags(root, tag) {
  let n = 0;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
  while (walker.nextNode()) {
    if (walker.currentNode.tagName === tag) n++;
  }
  return n;
}
\`\`\``,
      realWorld: "Testing library DOM queries. Browser extensions content scripts. Editor outline views.",
      commonMistakes: `1. **childNodes when meaning elements** — use children
2. **Live HTMLCollection mutation surprises**
3. **Including script/style in walk** — filter
4. **Infinite loop on broken parent links**`,
      tryIt: `Walk ul tree logging only li elements. TreeWalker collect all img without alt.`,
      quiz: quiz5([
        q("children vs childNodes — children has…", ["Only element nodes", "All nodes incl text", "CSS only", "Attributes"], 0),
        q("nextElementSibling skips…", ["Elements only path", "Text nodes between elements", "Nothing", "Parent"], 1),
        q("createTreeWalker useful for…", ["Filtered DOM traversal", "CSS files", "JSON parse", "fetch only"], 0),
      ]),
    }
  ),

  "node-properties": deep(
    32,
    "DOM nodes expose nodeType, nodeName, tagName, and data properties — the type system for distinguishing elements, text, and documents.",
    [
      "Identify nodeType constants ELEMENT_NODE TEXT_NODE",
      "Read tagName nodeName for elements",
      "Use nodeValue for text and comment nodes",
      "Check document documentElement and body",
    ],
    {
      whatIs: `### nodeType

| Constant | Value | Meaning |
|----------|-------|---------|
| ELEMENT_NODE | 1 | Element |
| TEXT_NODE | 3 | Text |
| COMMENT_NODE | 8 | Comment |
| DOCUMENT_NODE | 9 | Document |

\`\`\`javascript
document.body.nodeType;  // 1
document.nodeType;       // 9
\`\`\`

### Names

\`\`\`javascript
const div = document.createElement('div');
div.tagName;   // 'DIV' uppercase HTML
div.nodeName;  // 'DIV'
\`\`\`

XML/SVG may differ case.

### Text node

\`\`\`javascript
const text = document.createTextNode('hi');
text.nodeValue; // 'hi'
text.data;      // same
\`\`\`

### Document structure

\`\`\`javascript
document.documentElement; // <html>
document.head;
document.body;
\`\`\``,
      whyUse: "DOM debugging. Write parsers and sanitizers. Distinguish node kinds in walks.",
      whenToUse: "**nodeType** generic walkers. **tagName** element switches. **textContent** usually easier than text nodes.",
      steps: [
        { title: "Log body nodeType", body: "ELEMENT_NODE = 1." },
        { title: "Create text node", body: "nodeValue content." },
        { title: "tagName uppercase", body: "DIV for html elements." },
        { title: "documentElement", body: "html root element." },
        { title: "Comment node", body: "nodeType 8 walk skip." },
      ],
      example: `\`\`\`javascript
function nodeLabel(node) {
  if (node.nodeType === Node.ELEMENT_NODE) return '<' + node.tagName.toLowerCase() + '>';
  if (node.nodeType === Node.TEXT_NODE) return '#text';
  return String(node.nodeType);
}
\`\`\``,
      realWorld: "Sanitizer walking tree skipping non-elements. SSR hydration matching. Test utils node dumps.",
      commonMistakes: `1. **tagName on text node** — undefined
2. **Assuming lowercase tagName in HTML**
3. **Ignoring whitespace text siblings**
4. **Comparing nodeType without Node constants**`,
      tryIt: `Log nodeType/nodeName for element, text, comment nodes. Traverse childNodes printing labels.`,
      quiz: quiz5([
        q("Element nodeType value is…", ["3", "1", "9", "8"], 1),
        q("HTML element tagName is…", ["lowercase div", "Uppercase DIV", "undefined", "CSS"], 1),
        q("document.documentElement is…", ["body", "html element", "head only", "text node"], 1),
      ]),
    }
  ),

  "attributes-and-properties": deep(
    36,
    "Attributes live in HTML markup; properties live on DOM objects — they often sync but differ for values, checked, and custom data-* attrs.",
    [
      "Distinguish getAttribute vs obj.property",
      "Use dataset for data-* attributes",
      "Explain checked property vs attribute lag",
      "Set attributes with setAttribute and classList",
    ],
    {
      whatIs: `### Attribute vs property

\`\`\`javascript
<input id="age" value="25" type="number">

const input = document.querySelector('#age');
input.getAttribute('value'); // '25' — HTML attribute
input.value;                 // '25' — property (current)
input.value = '30';
input.getAttribute('value'); // still '25' until setAttribute!
\`\`\`

### Boolean attributes

\`\`\`javascript
checkbox.checked = true;  // property drives UI
checkbox.getAttribute('checked'); // may be '' or null — inconsistent
\`\`\`

### data-* and dataset

\`\`\`html
<div data-user-id="42" data-role="admin"></div>
\`\`\`

\`\`\`javascript
div.dataset.userId; // '42' camelCase
div.dataset.role;   // 'admin'
\`\`\`

### class vs className

\`\`\`javascript
el.classList.add('active');
el.className = 'btn primary';
\`\`\`

Prefer **classList** for toggles.`,
      whyUse: "Correct form reading. Framework bindings (React controlled inputs). Custom data on elements.",
      whenToUse: "**property** current state (value, checked). **getAttribute** initial HTML or SVG. **dataset** custom metadata.",
      steps: [
        { title: "value attr vs prop", body: "Change property — attribute stale." },
        { title: "checked checkbox", body: "Property true, attribute may not reflect." },
        { title: "dataset read", body: "data-user-id → dataset.userId." },
        { title: "setAttribute", body: "Update id, aria-* attributes." },
        { title: "classList toggle", body: "el.classList.toggle('open')." },
      ],
      example: `\`\`\`javascript
function readForm(input) {
  return {
    attr: input.getAttribute('value'),
    prop: input.value,
    checked: input.checked,
  };
}
\`\`\``,
      realWorld: "React controlled inputs use value property. Analytics data-track attributes. ARIA attribute accessibility.",
      commonMistakes: `1. **getAttribute('value') on live form** — wrong current value
2. **Setting attribute for checked** — use property
3. **dataset wrong casing** — data-userId invalid HTML
4. **class vs className confusion**`,
      tryIt: `Change input.value and log attribute vs property. Toggle class with classList.`,
      quiz: quiz5([
        q("Current input text reads from…", ["value property", "CSS", "tagName", "nodeType"], 0),
        q("data-user-id maps to dataset…", ["user-id string", "userId", "UserId", "dataUserId"], 1),
        q("checkbox state best read via…", ["checked property", "href attribute", "innerHTML", "eval"], 0),
      ]),
    }
  ),

  "element-size-scrolling": deep(
    36,
    "Element geometry — offsetWidth, clientHeight, getBoundingClientRect, scrollTop — drives layouts, infinite scroll, and sticky UI.",
    [
      "Distinguish offset client scroll dimension families",
      "Use getBoundingClientRect for viewport position",
      "Read and set scrollTop scrollLeft",
      "Handle window scroll vs element scroll",
    ],
    {
      whatIs: `### Three families

| Family | Includes | Excludes |
|--------|----------|----------|
| **offset** | border + padding + content | margin |
| **client** | padding + content | border, scrollbar |
| **scroll** | full scrollable content size | visible viewport only |

\`\`\`javascript
const el = document.querySelector('.box');
el.offsetWidth;
el.clientHeight;
el.scrollHeight;
\`\`\`

### getBoundingClientRect

\`\`\`javascript
const rect = el.getBoundingClientRect();
// top, left, right, bottom relative to viewport
\`\`\`

### Scrolling

\`\`\`javascript
el.scrollTop = 100;
el.scrollBy({ top: 50, behavior: 'smooth' });
window.scrollY; // page scroll
\`\`\`

### Infinite scroll pattern

\`\`\`javascript
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
    loadMore();
  }
});
\`\`\``,
      whyUse: "Sticky headers. Lazy load images. Tooltips positioned to viewport. Virtual lists.",
      whenToUse: "**getBoundingClientRect** position to viewport. **scrollHeight** overflow detection. **IntersectionObserver** often better than scroll listeners.",
      steps: [
        { title: "Log offset client scroll", body: "Same box three numbers." },
        { title: "getBoundingClientRect", body: "top/left on scroll change." },
        { title: "scrollTop set", body: "Scroll inner div content." },
        { title: "window.scrollY", body: "Page vs element scroll." },
        { title: "IntersectionObserver note", body: "Modern alternative for visibility." },
      ],
      example: `\`\`\`javascript
function isNearBottom(threshold = 200) {
  return window.innerHeight + window.scrollY
    >= document.documentElement.scrollHeight - threshold;
}
\`\`\``,
      realWorld: "Infinite feeds Twitter/Reddit. Chat scroll-to-bottom. Canvas games viewport culling.",
      commonMistakes: `1. **offset vs client vs scroll confusion**
2. **getBoundingClientRect without scroll account** — viewport-relative
3. **Scroll listener performance** — throttle or IntersectionObserver
4. **Mixing window and element scroll**`,
      tryIt: `Scrollable div — log scrollTop, scrollHeight, clientHeight. Detect near bottom threshold.`,
      quiz: quiz5([
        q("getBoundingClientRect returns position relative to…", ["Document origin only", "Viewport", "CSS file", "Parent always"], 1),
        q("scrollHeight is…", ["Visible height only", "Full scrollable content height", "Border width", "Margin"], 1),
        q("scrollTop on element sets…", ["CSS color", "Vertical scroll offset", "font-size", "href"], 1),
      ]),
    }
  ),
};
