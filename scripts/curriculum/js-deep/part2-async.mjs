import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART2_ASYNC = {
  "introduction-callbacks": deep(
    32,
    "Before Promises, JavaScript used callbacks for async work. This lesson explains the pattern, callback hell, and why Promises and async/await replaced it — so you can read any legacy code.",
    [
      "Define a callback and pass it to a function",
      "Explain error-first callback convention (err, data)",
      "Recognize callback hell and why it hurts maintainability",
      "Connect callbacks to how setTimeout and event handlers work",
    ],
    {
      whatIs: `A **callback** is a function you pass to another function, to be called **later** when work finishes.

\`\`\`javascript
function loadData(callback) {
  setTimeout(() => {
    callback(null, { id: 1, name: 'Post' });
  }, 500);
}

loadData((err, data) => {
  if (err) console.error(err);
  else console.log(data);
});
\`\`\`

### Error-first convention (Node.js style)

First argument is **error** (or null), second is **result**. Callers must check err first.

### Callback hell

\`\`\`javascript
getUser(id, (err, user) => {
  getPosts(user.id, (err, posts) => {
    getComments(posts[0].id, (err, comments) => {
      // nested pyramid — hard to read and debug
    });
  });
});
\`\`\`

Callbacks are not evil — they're fundamental. **Uncontrolled nesting** is the problem Promises solved.`,
      whyUse: "- Still used: event listeners, array methods, setTimeout\n- Node.js legacy APIs use callbacks\n- Understanding callbacks = understanding async roots",
      whenToUse: "**Callbacks today:** event handlers, simple one-shot async. **Prefer Promises/async** for chained async logic and error handling.",
      steps: [
        { title: "Pass function as argument", body: "function execute(fn) { fn(); } — fn is a callback." },
        { title: "Async callback", body: "setTimeout(() => console.log('later'), 500) — callback runs after delay." },
        { title: "Error-first pattern", body: "callback(null, data) success; callback(err) failure." },
        { title: "Read nested example", body: "Draw pyramid — each indent is waiting on previous." },
        { title: "Motivation for Promises", body: "Same logic with .then() reads flat — next lessons." },
      ],
      example: `\`\`\`javascript
function fetchSimulated(url, callback) {
  setTimeout(() => {
    if (!url) callback(new Error('Missing URL'));
    else callback(null, { url, ok: true });
  }, 300);
}

fetchSimulated('/api/user', (err, res) => {
  if (err) return console.error(err.message);
  console.log('Success:', res);
});
\`\`\``,
      realWorld: "fs.readFile (Node), onclick handlers, jQuery.ajax (legacy). Modern code wraps these in Promises.",
      commonMistakes: `1. **Callback hell** — refactor to async/await
2. **Forgetting err check** — silent failures
3. **Callback called twice** — bugs and double charges
4. **Sync callback assumption** — order surprises with async`,
      tryIt: `Write loadUser(id, callback) simulating 200ms delay. Call with id 1 and log result. Call with null id — log error.`,
      quiz: quiz5([
        q("Callback is…", ["A CSS class", "Function passed to run later", "Database table", "HTML tag"], 1),
        q("Node error-first callback first arg is…", ["Data", "Error or null", "URL", "CSS"], 1),
        q("Callback hell refers to…", ["Fast code", "Deep nested callbacks", "Strict mode", "Loops"], 1),
      ]),
    }
  ),

  "promise-basics": deep(
    38,
    "A Promise represents a value that will exist in the future — or an error. This lesson builds the mental model from scratch so async/await and fetch make sense.",
    [
      "Create a Promise with resolve and reject",
      "Consume with .then() and .catch()",
      "Explain pending, fulfilled, and rejected states",
      "Chain .then() to transform results",
    ],
    {
      whatIs: `### Promise states

| State | Meaning |
|-------|---------|
| **pending** | Still working |
| **fulfilled** | Success — got value |
| **rejected** | Failed — got error |

\`\`\`javascript
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve('done!'), 500);
});

p.then(result => console.log(result));
\`\`\`

**Executor** runs immediately. \`resolve(value)\` fulfills; \`reject(error)\` rejects.

\`\`\`javascript
fetch('/api/user')  // returns Promise<Response>
  .then(res => res.json())
  .then(user => console.log(user))
  .catch(err => console.error(err));
\`\`\`

Once settled (fulfilled or rejected), a Promise **cannot change state**.`,
      whyUse: "- Flatten callback pyramids\n- Unified error path with .catch\n- fetch, async/await built on Promises",
      whenToUse: "**Every** modern async API. Wrap old callbacks with new Promise(). **async/await** is syntax on top — learn Promises first.",
      steps: [
        { title: "Create resolving Promise", body: "new Promise(r => r(42)).then(console.log)" },
        { title: "Create rejecting Promise", body: "new Promise((_, rej) => rej(new Error('fail'))).catch(...)" },
        { title: "Delay with Promise", body: "Wrap setTimeout in Promise for practice." },
        { title: "Chain transforms", body: ".then(n => n * 2).then(console.log)" },
        { title: "Always .catch", body: "Unhandled rejection = console error in modern browsers." },
      ],
      example: `\`\`\`javascript
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

wait(500)
  .then(() => 'ready')
  .then(msg => console.log(msg))
  .catch(err => console.error(err));
\`\`\``,
      realWorld: "Every fetch call. Prisma, Supabase clients. AWS SDK v3. Browser APIs increasingly Promise-based.",
      commonMistakes: `1. **Forgetting return in .then** — breaks chain
2. **Nested .then instead of return** — pyramid again
3. **No .catch** — unhandled rejection
4. **Mixing callbacks + Promises** without discipline`,
      tryIt: `1. wait(ms) helper 2. wait(300).then(() => 7) 3. Chain to square result 4. Add .catch`,
      quiz: quiz5([
        q("Promise starts in…", ["fulfilled", "pending", "rejected", "closed"], 1),
        q(".catch handles…", ["Only syntax errors", "Rejected promises", "CSS", "HTML"], 1),
        q("fetch() returns…", ["Object", "Promise", "string", "undefined"], 1),
      ]),
    }
  ),

  "promise-chaining": deep(
    34,
    "Promise chaining runs async steps in order, passing each result to the next .then(). This lesson teaches return rules and how to avoid breaking the chain.",
    [
      "Chain multiple .then() handlers in sequence",
      "Return values from .then to pass to next step",
      "Return Promises from .then to flatten async steps",
      "Handle errors at the end with one .catch()",
    ],
    {
      whatIs: `\`\`\`javascript
Promise.resolve(1)
  .then(n => n + 1)      // 2
  .then(n => n * 2)      // 4
  .then(n => {
    console.log(n);      // 4
    return n + 10;       // MUST return to continue chain
  })
  .then(n => console.log('final', n)); // 14
\`\`\`

### Golden rule

**Return** the next value (or Promise) from .then. If you don't return, next .then gets undefined.

\`\`\`javascript
// Broken:
.then(data => { doSomething(data); }) // implicit undefined

// Fixed:
.then(data => { doSomething(data); return data; })
\`\`\`

Returning a Promise from .then **flattens** — next .then waits for it.`,
      whyUse: "Sequential API calls: auth → profile → settings. Data pipelines without nested callbacks.",
      whenToUse: "**Chain** when steps depend on previous results. **Promise.all** when independent parallel tasks.",
      steps: [
        { title: "Three-step math chain", body: "1 → +1 → *2 — predict 4." },
        { title: "Broken chain demo", body: "Forget return — see undefined in next .then." },
        { title: "Return Promise in .then", body: "wait(100).then(() => fetchData()) — nested async flattened." },
        { title: "Single .catch at end", body: "Any step rejection jumps to catch." },
        { title: "Refactor to async/await", body: "Same logic with await reads linear — compare readability." },
      ],
      example: `\`\`\`javascript
function getUserId() {
  return Promise.resolve(42);
}
function getPosts(userId) {
  return Promise.resolve([{ id: 1, title: 'Hi' }]);
}

getUserId()
  .then(id => getPosts(id))
  .then(posts => posts[0].title)
  .then(title => console.log(title))
  .catch(err => console.error(err));
\`\`\``,
      realWorld: "OAuth flows, multi-step checkout, ETL scripts in Node.",
      commonMistakes: `1. **Not returning** in .then
2. **Nested .then inside .then** — use return instead
3. **catch in wrong place** — swallows errors unexpectedly
4. **Sequential when parallel possible**`,
      tryIt: `Chain: start 10 → subtract 3 → multiply 2 → log. Add intentional throw in step 2 — verify .catch runs.`,
      quiz: quiz5([
        q("If .then doesn't return, next .then gets…", ["Same value", "undefined", "Error always", "null"], 1),
        q("Returning Promise from .then…", ["Breaks chain", "Flattens — next waits", "Deletes Promise", "Runs CSS"], 1),
        q(".catch at end catches rejection from…", ["Any prior .then", "Only last .then", "Never", "HTML only"], 0),
      ]),
    }
  ),

  "this-keyword-deep-dive": deep(
    42,
    "this is not defined by where a function is written — it is defined by HOW the function is called. This lesson covers the rules that explain React class bugs and interview questions.",
    [
      "List the four ways this gets its value",
      "Predict this in method vs standalone vs arrow calls",
      "Use call, apply, bind to set this explicitly",
      "Explain why arrow functions don't have their own this",
    ],
    {
      whatIs: `### this binding rules (simplified)

| Call style | this is |
|------------|---------|
| \`obj.method()\` | obj |
| Plain \`fn()\` | undefined (strict) or global |
| \`new Fn()\` | new empty object |
| \`fn.call(ctx)\` | ctx |
| Arrow function | **lexical** — this from outer scope |

\`\`\`javascript
const user = {
  name: 'Alice',
  greet() { return 'Hi, ' + this.name; }
};
user.greet(); // Hi, Alice — method call

const fn = user.greet;
fn(); // undefined name — lost this

const bound = user.greet.bind(user);
bound(); // Hi, Alice
\`\`\`

**Arrow functions** capture this from surrounding function — cannot be rebound with call/bind.`,
      whyUse: "Event handlers lose this without bind. Class methods in React 16. Object-oriented patterns. Interview staple.",
      whenToUse: "**Regular methods** on objects. **Arrow** for callbacks needing outer this (React hooks). **bind** when passing methods as callbacks.",
      steps: [
        { title: "Method call", body: "user.greet() — this === user." },
        { title: "Detached method", body: "const g = user.greet; g() — broken this." },
        { title: "call/apply", body: "greet.call({ name: 'Bob' })" },
        { title: "bind", body: "const safe = user.greet.bind(user)" },
        { title: "Arrow in object", body: "arrow: () => this — NOT user, outer scope!" },
      ],
      example: `\`\`\`javascript
const counter = {
  count: 0,
  inc() { this.count++; return this.count; },
  incArrow: () => { /* this is NOT counter */ }
};
console.log(counter.inc());
const broken = counter.inc;
// console.log(broken()); // NaN or error in strict
\`\`\``,
      realWorld: "React class components needed bind on handlers. DOM addEventListener with class methods. jQuery plugins.",
      commonMistakes: `1. **Arrow as object method** when you need dynamic this
2. **Callback loses this** — use bind or arrow wrapper
3. **this in modules** — undefined at top level strict
4. **Confusing this with scope**`,
      tryIt: `Create timer object with seconds and tick() method. Pass tick to setInterval — fix with bind so seconds increment.`,
      quiz: quiz5([
        q("user.greet() — this is…", ["user object", "global always", "undefined always", "greet function"], 0),
        q("Arrow function this is…", ["Call site", "Lexical outer this", "Always window", "null always"], 1),
        q("bind() does…", ["Deletes function", "Permanently sets this", "Styles CSS", "Parses JSON"], 1),
      ]),
    }
  ),

  "array-methods": deep(
    40,
    "map, filter, and reduce transform arrays without manual for-loops. This lesson teaches each method with line-by-line examples — the foundation of React lists and data processing.",
    [
      "Use map to transform every element into a new array",
      "Use filter to keep elements matching a condition",
      "Use reduce to aggregate to a single value",
      "Choose map/filter/reduce vs for-loop appropriately",
    ],
    {
      whatIs: `### The big three

\`\`\`javascript
const nums = [1, 2, 3, 4];

const doubled = nums.map(n => n * 2);        // [2,4,6,8]
const evens = nums.filter(n => n % 2 === 0); // [2,4]
const sum = nums.reduce((acc, n) => acc + n, 0); // 10
\`\`\`

| Method | Returns | Callback args |
|--------|---------|---------------|
| map | New array same length | (item, index, array) |
| filter | New array subset | (item, index, array) |
| reduce | Single accumulated value | (acc, item, index, array) |

**Immutable style** — original nums unchanged (map/filter return new arrays).`,
      whyUse: "React renders lists with .map. Data pipelines. Readable declarative code vs imperative loops.",
      whenToUse: "**map** transform UI list. **filter** search/sort subset. **reduce** sum, group, flatten. **find/some/every** for single check.",
      steps: [
        { title: "map prices", body: "Double each price in products array." },
        { title: "filter adults", body: "users.filter(u => u.age >= 18)" },
        { title: "reduce total", body: "cart.reduce((sum, item) => sum + item.price, 0)" },
        { title: "Chain", body: "users.filter(adult).map(u => u.name)" },
        { title: "Compare for-loop", body: "Rewrite map version as for — see verbosity." },
      ],
      example: `\`\`\`javascript
const orders = [
  { id: 1, total: 50, status: 'paid' },
  { id: 2, total: 120, status: 'pending' },
  { id: 3, total: 30, status: 'paid' },
];

const paidTotal = orders
  .filter(o => o.status === 'paid')
  .map(o => o.total)
  .reduce((sum, t) => sum + t, 0);

console.log(paidTotal); // 80
\`\`\``,
      realWorld: "React: items.map(item => <Card key={item.id} />). Analytics dashboards. CSV processing.",
      commonMistakes: `1. **map without return** in {} body — undefined array
2. **mutating in map** — use map for new data
3. **reduce without initial value** — bugs on empty array
4. **forEach when map needed** — forEach returns undefined`,
      tryIt: `Given 5 product objects: filter inStock, map to name+price label, reduce to inventory value.`,
      quiz: quiz5([
        q("map returns…", ["Same mutated array", "New array same length", "Single number", "undefined"], 1),
        q("reduce needs initial value when…", ["Never", "Safer always — especially sum/empty", "Only strings", "CSS"], 1),
        q("filter keeps elements where callback…", ["Returns truthy", "Returns 0", "Throws", "Is async only"], 0),
      ]),
    }
  ),

  "destructuring": deep(
    36,
    "Destructuring unpacks values from arrays and properties from objects into variables. This lesson covers defaults, rest, nested destructuring, and function parameters.",
    [
      "Destructure arrays with const [a, b] = arr",
      "Destructure objects with const { name } = user",
      "Use defaults and rest in destructuring",
      "Destructure function parameters",
    ],
    {
      whatIs: `### Array destructuring

\`\`\`javascript
const [first, second, ...rest] = [10, 20, 30, 40];
// first 10, second 20, rest [30,40]
\`\`\`

### Object destructuring

\`\`\`javascript
const user = { name: 'Alice', age: 25, city: 'London' };
const { name, age } = user;
const { country = 'UK' } = user; // default
\`\`\`

### Function params

\`\`\`javascript
function greet({ name, greeting = 'Hello' }) {
  return greeting + ', ' + name;
}
\`\`\`

### Rename while destructuring

\`\`\`javascript
const { name: userName } = user;
\`\`\``,
      whyUse: "Clean API response handling. React props: function Card({ title, children }). Swap variables.",
      whenToUse: "**Object destructuring** for options objects, props, API JSON. **Array** for coordinates, useState tuple.",
      steps: [
        { title: "Array basics", body: "const [x,y] = [1,2]" },
        { title: "Object basics", body: "const {name, age} = user" },
        { title: "Defaults", body: "{ role = 'guest' } when missing" },
        { title: "Rest", body: "const {id, ...fields} = user — fields has rest" },
        { title: "useState preview", body: "const [count, setCount] = useState(0) — array destructure" },
      ],
      example: `\`\`\`javascript
function printUser({ name, age, role = 'user' }) {
  console.log(name, age, role);
}
printUser({ name: 'Bob', age: 30 });
\`\`\``,
      realWorld: "Every React component with props. Express req destructuring. Config objects in Vite/Next.",
      commonMistakes: `1. **Destructuring null** — error; optional chaining first
2. **Wrong property name** — undefined silently
3. **Deep destructure on missing path** — crash
4. **Over-destructuring** — hurts readability`,
      tryIt: `API response object — destructure data.user.name with defaults. Swap a and b with array destructure trick.`,
      quiz: quiz5([
        q("const {x} = {x:1} sets x to…", ["1", "undefined", "object", "error"], 0),
        q("const [a,...rest] = [1,2,3] rest is…", ["[2,3]", "[1,2,3]", "3", "undefined"], 0),
        q("useState returns array destructure for…", ["count and setter", "CSS only", "fetch", "HTML"], 0),
      ]),
    }
  ),

  "class-basic-syntax": deep(
    36,
    "Classes are syntactic sugar over prototypes for defining object blueprints. This lesson teaches constructor, methods, and new — before inheritance and TypeScript classes.",
    [
      "Define a class with constructor and methods",
      "Create instances with new",
      "Explain class fields vs constructor assignment",
      "Compare class syntax to constructor functions",
    ],
    {
      whatIs: `\`\`\`javascript
class User {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return 'Hi, ' + this.name;
  }
}

const u = new User('Alice');
console.log(u.greet());
\`\`\`

**new** does:
1. Creates empty object
2. Sets prototype link
3. Runs constructor with this = new object
4. Returns object (unless constructor returns object)

Modern **class fields**:

\`\`\`javascript
class Counter {
  count = 0;
  inc() { this.count++; }
}
\`\`\``,
      whyUse: "Organize OOP-style code. React class components (legacy). Models with behavior. TypeScript classes build on this.",
      whenToUse: "**class** multiple instances same shape. **Plain objects** one-off data. **Functions** stateless utilities.",
      steps: [
        { title: "Write User class", body: "constructor + greet method." },
        { title: "new instance", body: "const u = new User('Bob')" },
        { title: "Multiple instances", body: "u1 and u2 independent." },
        { title: "Class field", body: "count = 0 at class level." },
        { title: "typeof check", body: "typeof User === 'function' — classes are functions!" },
      ],
      example: `\`\`\`javascript
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  discount(percent) {
    return this.price * (1 - percent);
  }
}
const p = new Product('Book', 20);
console.log(p.discount(0.1));
\`\`\``,
      realWorld: "Game entities, SDK clients, Error subclasses. TS/React OOP patterns.",
      commonMistakes: `1. **Calling class without new** — TypeError
2. **Arrow methods expecting this in callbacks** — bind or regular method
3. **Forgetting new** with constructor
4. **Class is not hoisted like function declarations** — TDZ until defined`,
      tryIt: `Class BankAccount with private balance pattern using #field or _balance, deposit, getBalance.`,
      quiz: quiz5([
        q("new User() creates…", ["Class definition", "Instance object", "CSS rule", "Module"], 1),
        q("Methods in class use…", ["this for instance", "No this ever", "Only global", "HTML"], 0),
        q("Class in JS is primarily…", ["Database", "Syntactic sugar over prototypes", "CSS", "HTTP"], 1),
      ]),
    }
  ),

  "try-catch": deep(
    32,
    "try/catch/finally handles runtime errors without crashing your app. Essential for JSON parsing, user input, and network code.",
    [
      "Wrap risky code in try/catch",
      "Read error.message and error stack",
      "Use finally for cleanup",
      "Re-throw errors when caller should handle",
    ],
    {
      whatIs: `\`\`\`javascript
try {
  const data = JSON.parse('invalid json');
} catch (err) {
  console.error('Parse failed:', err.message);
} finally {
  console.log('Cleanup always runs');
}
\`\`\`

**try** — run code that might throw
**catch** — receives Error object if throw happens
**finally** — runs whether or not error occurred

\`\`\`javascript
throw new Error('Something went wrong');
\`\`\`

Only **catch** errors you can handle. Otherwise re-throw or let bubble.`,
      whyUse: "Graceful degradation. User-friendly messages. Prevent white screen of death.",
      whenToUse: "**try/catch** JSON.parse, fetch+parse, user file read. **async** use try/catch with await. **Don't** wrap everything — only fragile ops.",
      steps: [
        { title: "JSON parse fail", body: "Invalid JSON — catch SyntaxError." },
        { title: "Log err.message", body: "User-safe message vs full stack in dev." },
        { title: "finally demo", body: "Runs after success and failure." },
        { title: "Custom throw", body: "throw new Error('Invalid email')" },
        { title: "async try/catch", body: "try { await fetch() } catch (e) { ... }" },
      ],
      example: `\`\`\`javascript
function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}
\`\`\``,
      realWorld: "API error boundaries. Form validation. Node middleware error handlers.",
      commonMistakes: `1. **Empty catch** — swallow errors silently
2. **try around huge blocks** — catch can't tell what failed
3. **catching non-Errors** — throw Error objects
4. **Using try/catch for flow control**`,
      tryIt: `safeDivide(a,b) — catch division by zero, return null. Test 10/0 and 10/2.`,
      quiz: quiz5([
        q("finally runs…", ["Only on error", "Always", "Never", "Only on success"], 1),
        q("JSON.parse invalid string throws…", ["Nothing", "Error caught by try/catch", "CSS error", "HTTP 404"], 1),
        q("err.message typically contains…", ["Human-readable error description", "CSS", "HTML tag", "WiFi password"], 0),
      ]),
    }
  ),

  "rest-spread": deep(
    34,
    "Rest collects remaining items into an array; spread expands arrays and objects. This lesson covers function params, array copy, and object merge.",
    [
      "Use rest params function sum(...nums)",
      "Spread arrays for copy and concat",
      "Spread objects for shallow merge",
      "Distinguish rest vs spread by position",
    ],
    {
      whatIs: `### Rest — collect

\`\`\`javascript
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3); // 6
\`\`\`

### Spread — expand

\`\`\`javascript
const arr = [1, 2];
const more = [...arr, 3, 4]; // [1,2,3,4]

const defaults = { theme: 'light' };
const user = { ...defaults, name: 'Alice', theme: 'dark' };
\`\`\`

**Same ... syntax** — rest in parameter/ destructuring position collects; spread in value position expands.`,
      whyUse: "Flexible function args. Immutable updates in React. Clone arrays/objects shallowly.",
      whenToUse: "**Rest** unknown arg count. **Spread** copy, merge, pass array as individual args Math.max(...nums).",
      steps: [
        { title: "sum(...nums)", body: "Pass any count of numbers." },
        { title: "Array spread copy", body: "const copy = [...arr]" },
        { title: "Object merge", body: "Later keys override in spread merge." },
        { title: "Math.max spread", body: "Math.max(...[3,9,1])" },
        { title: "React setState preview", body: "setUser({ ...user, name: 'New' })" },
      ],
      example: `\`\`\`javascript
function createConfig(base, overrides) {
  return { ...base, ...overrides, updatedAt: Date.now() };
}
\`\`\``,
      realWorld: "React state updates. Redux reducers. Function wrappers. ESLint spread preferred over Object.assign.",
      commonMistakes: `1. **Shallow copy nested objects**
2. **Rest must be last param**
3. **Spread in wrong position**
4. **Mutating after spread thinking it's deep clone**`,
      tryIt: `mergeDefaults(user, { theme: 'dark' }). Clone array, add item with spread without mutating original.`,
      quiz: quiz5([
        q("...nums in function param collects…", ["Spread", "Rest arguments array", "CSS", "Error"], 1),
        q("[...arr, 3] …", ["Mutates arr", "New array with 3 appended", "Deletes arr", "Returns number"], 1),
        q("{...a, ...b} merge…", ["Deep clone", "Shallow — top-level keys", "Only arrays", "SQL"], 1),
      ]),
    }
  ),

  "event-loop": deep(
    45,
    "The event loop is how JavaScript runs async code on a single thread. This lesson explains call stack, task queue, microtasks, and why Promise.then runs before setTimeout(0).",
    [
      "Explain call stack vs task queue",
      "Predict order of console.log, Promise, setTimeout",
      "Define microtasks vs macrotasks",
      "Explain why blocking the main thread freezes UI",
    ],
    {
      whatIs: `### Single-threaded async

JavaScript has **one call stack** — one thing executes at a time. Async work waits in **queues**; the **event loop** moves tasks when stack is empty.

\`\`\`javascript
console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');
// Output: 1, 4, 3, 2
\`\`\`

**Why?**
1. Sync: 1, 4
2. **Microtasks** (Promise .then) run before next macrotask
3. **Macrotask** (setTimeout) runs after

### Main thread = UI thread (browser)

Long sync loop blocks clicks and paint — **never block** the event loop.`,
      whyUse: "Debug 'why did this log first?' Interview essential. Understand UI jank. Reason about React batching and fetch timing.",
      whenToUse: "**Interview prep.** **Debugging** async order bugs. **Performance** — chunk heavy work with setTimeout or requestIdleCallback.",
      steps: [
        { title: "Run classic 1-4-3-2", body: "Predict before run — microtask beats setTimeout." },
        { title: "Nested Promises", body: "Promise inside .then — still microtask queue." },
        { title: "setTimeout 0 vs Promise", body: "0ms timeout is NOT immediate — after microtasks." },
        { title: "Blocking demo", body: "while loop 3s — page frozen. Never in production." },
        { title: "Draw diagram", body: "Stack | Microtask queue | Macrotask queue | Event loop arrow." },
      ],
      example: `\`\`\`javascript
console.log('start');

setTimeout(() => console.log('timeout'), 0);

Promise.resolve()
  .then(() => console.log('promise 1'))
  .then(() => console.log('promise 2'));

console.log('end');
// start, end, promise 1, promise 2, timeout
\`\`\``,
      realWorld: "React 18 automatic batching. requestAnimationFrame before paint. Node.js event loop phases.",
      commonMistakes: `1. **Thinking setTimeout(0) is instant**
2. **Blocking main thread** with sync work
3. **Infinite microtask chain** — starves macrotasks
4. **Assuming parallel threads** for every async`,
      tryIt: `Write prediction on paper for 6-line script mixing log, Promise, setTimeout. Run — fix mental model if wrong.`,
      quiz: quiz5([
        q("Promise .then runs before setTimeout(0) because…", ["Microtasks before macrotasks", "Promises faster CPU", "CSS", "HTML"], 0),
        q("Output 1,4,3,2 pattern means…", ["Sync first, then microtasks, then macrotasks", "Random order", "Reverse only", "CSS order"], 0),
        q("Long sync loop on main thread…", ["Improves UX", "Freezes browser UI", "Runs on GPU", "Only affects Node"], 1),
      ]),
    }
  ),
};
