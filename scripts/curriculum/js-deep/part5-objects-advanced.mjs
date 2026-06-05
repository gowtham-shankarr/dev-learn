import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART5_OBJECTS_ADVANCED = {
  "memory-lifecycle": deep(
    36,
    "Every value in JavaScript lives in memory with a lifecycle: allocate, use, release. This lesson explains the stack, heap, references, and why mutating shared objects surprises beginners.",
    [
      "Distinguish stack (primitives) from heap (objects)",
      "Trace reference assignment vs copy",
      "Explain when two variables point to the same object",
      "Recognize memory implications of closures and globals",
    ],
    {
      whatIs: `### Memory mental model

| Storage | Holds | Example |
|---------|-------|---------|
| **Stack** | Primitives, references (pointers) | \`let n = 5\` |
| **Heap** | Objects, arrays, functions | \`{ name: 'Ada' }\` |

\`\`\`javascript
let a = { count: 1 };
let b = a;        // b references SAME object
b.count = 2;
console.log(a.count); // 2 — not a copy!

const copy = { ...a }; // shallow copy — new object
copy.count = 99;
console.log(a.count); // still 2
\`\`\`

### Lifecycle stages

1. **Allocate** — value created
2. **Use** — read/write through variables
3. **Release** — garbage collector frees unreachable heap (next lesson)

\`\`\`javascript
function makeUser() {
  const user = { id: 1 }; // allocated in heap
  return user;            // reference escapes — stays alive
}
\`\`\`

Primitives are **copied by value**. Objects are **copied by reference** (the reference is copied, not the object).`,
      whyUse: "Debug shared-state bugs. Understand React immutability. Reason about performance and leaks.",
      whenToUse: "**Always** when passing objects to functions or storing in state. **Clone** when you need independent copies.",
      steps: [
        { title: "Reference demo", body: "const a={x:1}; const b=a; b.x=2; log a.x." },
        { title: "Primitive copy", body: "let m=1; let n=m; n=2; m still 1." },
        { title: "Shallow spread", body: "{...obj} — top-level new, nested still shared." },
        { title: "Function param", body: "function f(o){ o.z=1 } — mutates caller's object." },
        { title: "Draw boxes", body: "Sketch stack variables pointing to heap objects." },
      ],
      example: `\`\`\`javascript
const original = { settings: { theme: 'dark' } };
const shallow = { ...original };

shallow.settings.theme = 'light';
console.log(original.settings.theme); // 'light' — nested shared!

const deepClone = structuredClone(original);
deepClone.settings.theme = 'dark';
console.log(original.settings.theme); // 'light' — independent
\`\`\``,
      realWorld: "Redux/Zustand immutability. Config objects passed by reference. structuredClone in modern browsers.",
      commonMistakes: `1. **Thinking spread is deep clone**
2. **Mutating shared default objects** — const DEFAULT = {} reused
3. **Assuming reassign param breaks caller ref** — only reassigns local binding
4. **Global object accumulation** — never released`,
      tryIt: `Create nested object, shallow copy, mutate nested — observe original. Fix with structuredClone.`,
      quiz: quiz5([
        q("Object assignment copies…", ["The whole object", "The reference", "Nothing", "Stack frame"], 1),
        q("Primitives are passed…", ["By reference", "By value", "By pointer only in C", "Never"], 1),
        q("{...obj} creates…", ["Shallow copy", "Deep clone", "Immutable frozen object", "New primitive"], 0),
      ]),
    }
  ),

  "garbage-collection": deep(
    38,
    "JavaScript automatically frees memory when objects become unreachable. This lesson covers reachability, mark-and-sweep, and common leak patterns in browsers.",
    [
      "Define reachability as the GC criterion",
      "Explain mark-and-sweep at a high level",
      "Identify closure and DOM reference leaks",
      "Use WeakRef/WeakMap concepts for cache patterns",
    ],
    {
      whatIs: `### Reachability rule

Memory is kept while an object is **reachable** from roots (global, current call stack, closures).

\`\`\`javascript
let user = { name: 'Ada' };
user = null; // object { name: 'Ada' } becomes unreachable → eligible for GC
\`\`\`

### Mark-and-sweep (simplified)

1. Start from roots, mark all reachable objects
2. Sweep unmarked objects — free heap

Runs automatically; you **cannot** force immediate free in standard JS (\`global.gc()\` only in special Node flags).

### Leak patterns

\`\`\`javascript
// Accidental global
function leak() {
  forgotten = new Array(1e6); // no let — becomes window property
}

// Detached DOM
const cache = [];
function onClick() {
  const el = document.getElementById('big');
  cache.push(el); // keeps DOM subtree alive after removal
}

// Closure holding large data
function setup() {
  const huge = new Array(1e6).fill('x');
  return () => console.log(huge.length); // huge stays while handler lives
}
\`\`\``,
      whyUse: "Fix memory growth in SPAs. Understand why event listeners need cleanup. Pass senior interviews.",
      whenToUse: "**Profile** when tab RAM climbs. **removeEventListener** / **AbortController** on teardown. **WeakMap** for object-keyed caches.",
      steps: [
        { title: "Null assignment", body: "Drop last reference — object collectible." },
        { title: "Closure leak demo", body: "Handler references large array — note memory in DevTools." },
        { title: "DOM leak", body: "Remove node but keep reference in array — still in heap." },
        { title: "Memory snapshot", body: "DevTools Memory → Take snapshot → search constructor." },
        { title: "Fix with cleanup", body: "abortController.abort() or weak references." },
      ],
      example: `\`\`\`javascript
const listeners = new Map();

function subscribe(el, handler) {
  const controller = new AbortController();
  el.addEventListener('click', handler, { signal: controller.signal });
  listeners.set(el, controller);
}

function unsubscribe(el) {
  listeners.get(el)?.abort();
  listeners.delete(el);
}
\`\`\``,
      realWorld: "React useEffect cleanup. Mapbox/Three.js dispose patterns. Node long-running servers and closure caches.",
      commonMistakes: `1. **Never removing listeners**
2. **Global arrays as caches without eviction**
3. **Expecting delete to run destructors immediately**
4. **Circular references** — modern GC handles them if unreachable from root`,
      tryIt: `Create closure returning function that holds 1MB array. Clear reference — take heap snapshot before/after.`,
      quiz: quiz5([
        q("GC frees objects that are…", ["Unreachable", "Empty", "Frozen", "Exported"], 0),
        q("Detached DOM leak means…", ["Node removed but still referenced in JS", "CSS missing", "Slow network", "Strict mode"], 0),
        q("user = null on last reference makes object…", ["Immediately deleted always", "Eligible for collection", "Copied", "Frozen"], 1),
      ]),
    }
  ),

  "object-methods-this": deep(
    34,
    "Methods are functions stored as object properties. this inside a method refers to the object before the dot — unless the function is detached. This lesson builds the binding mental model.",
    [
      "Define object methods and call them with dot notation",
      "Predict this when method is called obj.method()",
      "Explain this loss when assigning method to a variable",
      "Use arrow functions for callbacks that need lexical this",
    ],
    {
      whatIs: `### Method syntax

\`\`\`javascript
const user = {
  name: 'Ada',
  greet() {
    return \`Hi, I'm \${this.name}\`;
  },
};

user.greet(); // "Hi, I'm Ada" — this === user
\`\`\`

### this binding rule (call-time)

**this is determined by how the function is called**, not where it is written.

\`\`\`javascript
const greet = user.greet;
greet(); // this is undefined (strict) or global — name lost!

const admin = { name: 'Root', greet: user.greet };
admin.greet(); // "Hi, I'm Root" — this === admin
\`\`\`

### Arrow methods caveat

Arrow functions in object literals **don't have own this** — inherit from enclosing scope (often wrong for methods).

\`\`\`javascript
const bad = {
  name: 'X',
  greet: () => this.name, // this is NOT bad
};
\`\`\``,
      whyUse: "OOP-style objects. Class methods. Event handlers. Understanding React class components (legacy).",
      whenToUse: "**Regular function** for object methods. **Arrow** for nested callbacks inside methods. **bind** when passing method (next lessons).",
      steps: [
        { title: "Dot call", body: "obj.method() — this is obj." },
        { title: "Detached call", body: "const f = obj.method; f() — this lost." },
        { title: "Borrowed method", body: "otherObj.method = obj.method; otherObj.method()." },
        { title: "Nested arrow", body: "Inside method, arrow uses method's this." },
        { title: "Log this", body: "console.log(this) at start of method in strict mode." },
      ],
      example: `\`\`\`javascript
const counter = {
  value: 0,
  inc() {
    this.value++;
    return this;
  },
  reset() {
    this.value = 0;
    return this;
  },
};

counter.inc().inc();
console.log(counter.value); // 2
\`\`\``,
      realWorld: "DOM handlers: button.addEventListener('click', obj.handle) loses this — use bind or arrow wrapper.",
      commonMistakes: `1. **Arrow as object method**
2. **Callback without bind** — setTimeout(obj.tick, 100)
3. **Assuming this is always the object**
4. **Nested function (non-arrow) inside method** — this not method object`,
      tryIt: `Create calculator object with add(n) chaining via return this. Break this by detaching add — fix with bind.`,
      quiz: quiz5([
        q("In obj.method(), this is usually…", ["obj", "global only", "undefined always", "method name"], 0),
        q("const f = obj.m; f() loses this because…", ["Syntax error", "Detached call — no object before dot", "Arrow rule", "typeof"], 1),
        q("Object method should typically use…", ["Arrow function property", "Regular function shorthand", "class only", "eval"], 1),
      ]),
    }
  ),

  "constructor-new": deep(
    36,
    "Constructor functions with new create objects with shared prototype methods. This lesson explains new's four steps and how class syntax is sugar on top.",
    [
      "Call a constructor with new and inspect the result",
      "List what new does internally (four steps)",
      "Add methods on prototype vs constructor",
      "Compare constructor pattern to ES class",
    ],
    {
      whatIs: `### Constructor + new

\`\`\`javascript
function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return \`Hello, \${this.name}\`;
};

const ada = new User('Ada');
ada.greet(); // Hello, Ada
\`\`\`

### What new does

| Step | Action |
|------|--------|
| 1 | Create empty object |
| 2 | Link \`[[Prototype]]\` to \`Constructor.prototype\` |
| 3 | Call function with \`this\` = new object |
| 4 | Return object (unless function returns object) |

\`\`\`javascript
// Class is sugar
class User {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return \`Hello, \${this.name}\`;
  }
}
\`\`\`

**Always** use new with constructors — otherwise \`this\` may be global/window in sloppy mode.

\`\`\`javascript
function User(name) {
  if (!new.target) {
    throw new Error('User must be called with new');
  }
  this.name = name;
}
\`\`\``,
      whyUse: "Understand how class works under hood. Read older JS. Shared methods save memory vs per-instance functions.",
      whenToUse: "**class** in modern code. **Constructor functions** in legacy libs. **Factory functions** when simpler without new.",
      steps: [
        { title: "new instance", body: "const u = new User('Lin'); inspect u.__proto__ or Object.getPrototypeOf." },
        { title: "Prototype method", body: "User.prototype.say — shared by all instances." },
        { title: "Without new", body: "User('x') in sloppy mode — pollutes global." },
        { title: "Class equivalent", body: "Rewrite as class — same behavior." },
        { title: "instanceof", body: "ada instanceof User — prototype chain check." },
      ],
      example: `\`\`\`javascript
function Point(x, y) {
  this.x = x;
  this.y = y;
}

Point.prototype.distance = function (other) {
  const dx = this.x - other.x;
  const dy = this.y - other.y;
  return Math.hypot(dx, dy);
};

const a = new Point(0, 0);
const b = new Point(3, 4);
console.log(a.distance(b)); // 5
\`\`\``,
      realWorld: "Date, Error, custom DOM errors. Libraries pre-ES6. instanceof checks in APIs.",
      commonMistakes: `1. **Forgetting new**
2. **Methods inside constructor** — duplicates per instance
3. **Returning primitive from constructor** — ignored, still get this
4. **Arrow as prototype method** — wrong this if ever detached`,
      tryIt: `Build Rectangle(w,h) with area() on prototype. Add instanceof guard with new.target.`,
      quiz: quiz5([
        q("new creates…", ["A primitive", "A new object linked to prototype", "A Promise", "A CSS class"], 1),
        q("Methods on prototype are…", ["Shared by instances", "Copied per instance", "Only static", "Deleted on new"], 0),
        q("class in JS is…", ["Syntactic sugar over prototypes", "A new runtime", "Only in TypeScript", "Deprecated"], 0),
      ]),
    }
  ),

  "optional-chaining": deep(
    30,
    "Optional chaining ?. safely reads nested properties when intermediate values might be null or undefined. This lesson covers ?., ?.[], and optional calls ?.()",
    [
      "Use ?. for safe property access",
      "Apply ?.[index] and ?.(method) forms",
      "Combine with nullish coalescing ?? for defaults",
      "Avoid over-chaining where early validation is clearer",
    ],
    {
      whatIs: `### Optional chaining operators

| Syntax | Stops if |
|--------|----------|
| \`obj?.prop\` | obj is null/undefined |
| \`obj?.[expr]\` | obj is null/undefined |
| \`fn?.()\` | fn is null/undefined |

\`\`\`javascript
const user = {
  name: 'Ada',
  address: { city: 'London' },
};

console.log(user.address?.zip);     // undefined — no throw
console.log(user.contact?.email);   // undefined

const key = 'city';
console.log(user.address?.[key]);   // 'London'

const maybeFn = null;
maybeFn?.(); // undefined — doesn't call
\`\`\`

### With nullish coalescing

\`\`\`javascript
const zip = user.address?.zip ?? 'N/A';
\`\`\`

**Short-circuit:** if left of ?. is null/undefined, entire chain returns undefined — no further access attempted.

\`\`\`javascript
// Before optional chaining
const zip = user && user.address && user.address.zip;
\`\`\``,
      whyUse: "API responses with partial data. Deep config. Fewer try/catch for missing paths.",
      whenToUse: "**Nested optional data** from fetch/GraphQL. **Not** for required fields — validate upfront instead.",
      steps: [
        { title: "Safe nested", body: "user.profile?.avatar?.url — missing middle → undefined." },
        { title: "Bracket form", body: "data?.[dynamicKey]" },
        { title: "Optional call", body: "callback?.(result)" },
        { title: "With ??", body: "value?.count ?? 0" },
        { title: "Compare old style", body: "Rewrite && chain as ?. — same behavior, shorter." },
      ],
      example: `\`\`\`javascript
function displayUser(response) {
  const name = response?.data?.user?.name ?? 'Anonymous';
  const role = response?.data?.user?.roles?.[0] ?? 'guest';
  return \`\${name} (\${role})\`;
}

console.log(displayUser({})); // Anonymous (guest)
\`\`\``,
      realWorld: "Every TypeScript strict template. JSON API mapping. React optional props user?.settings?.theme.",
      commonMistakes: `1. **?. on required root** — validate response first
2. **Confusing undefined result with 'missing property'**
3. **Optional chain on number 0 or ''** — only stops on null/undefined
4. **Left-hand assignment user?.x = 1** — syntax error`,
      tryIt: `Given partial API mock, extract city with ?. and default 'Unknown'. Optional-call a maybe callback.`,
      quiz: quiz5([
        q("obj?.prop returns undefined when obj is…", ["null or undefined", "zero", "empty string", "false"], 0),
        q("?? provides…", ["Default for null/undefined", "Bitwise OR", "Strict equal", "Type check"], 0),
        q("fn?.() means…", ["Always call fn", "Call only if fn exists", "Delete fn", "Bind fn"], 1),
      ]),
    }
  ),

  "symbol-type": deep(
    34,
    "Symbol is a primitive type for unique identifiers. This lesson covers Symbol(), well-known symbols, and using symbols as hidden object keys.",
    [
      "Create symbols with Symbol() and Symbol.for()",
      "Use symbols as unique property keys",
      "List well-known symbols like Symbol.iterator",
      "Explain why symbols don't appear in for..in",
    ],
    {
      whatIs: `### Symbol uniqueness

\`\`\`javascript
const id1 = Symbol('id');
const id2 = Symbol('id');
console.log(id1 === id2); // false — every Symbol() is unique

const globalId = Symbol.for('app.id');
const same = Symbol.for('app.id');
console.log(globalId === same); // true — registry
\`\`\`

### As property key

\`\`\`javascript
const SECRET = Symbol('secret');
const user = { name: 'Ada', [SECRET]: 'token123' };

console.log(user[SECRET]); // token123
console.log(Object.keys(user)); // ['name'] — symbol hidden
console.log(Object.getOwnPropertySymbols(user)); // [SECRET]
\`\`\`

### Well-known symbols

| Symbol | Purpose |
|--------|---------|
| \`Symbol.iterator\` | makes object iterable |
| \`Symbol.toStringTag\` | Object.prototype.toString label |
| \`Symbol.toPrimitive\` | conversion hooks |

\`\`\`javascript
const arr = [1, 2];
const iter = arr[Symbol.iterator]();
iter.next(); // { value: 1, done: false }
\`\`\``,
      whyUse: "Avoid key collisions in meta-data. Library internals. Custom iteration behavior.",
      whenToUse: "**Framework internals** and meta. **Rare** in app code — strings/Map usually enough.",
      steps: [
        { title: "Create two Symbol('x')", body: "Compare with === — false." },
        { title: "Symbol property", body: "obj[sym] = 1 — hidden from Object.keys." },
        { title: "Symbol.for registry", body: "Global registry across files/realms." },
        { title: "Symbol.iterator", body: "Inspect array's iterator with [Symbol.iterator]." },
        { title: "typeof", body: "typeof Symbol() === 'symbol'" },
      ],
      example: `\`\`\`javascript
const META = Symbol('meta');

function attachMeta(target, data) {
  target[META] = data;
  return target;
}

function readMeta(target) {
  return target[META];
}

const config = attachMeta({ theme: 'dark' }, { version: 2 });
console.log(readMeta(config)); // { version: 2 }
\`\`\``,
      realWorld: "React internal fiber types (historically). Redux Toolkit internals. Custom iterable objects.",
      commonMistakes: `1. **Expecting Symbol('a') === Symbol('a')**
2. **JSON.stringify drops symbol keys**
3. **Using symbol without documenting for team**
4. **Confusing Symbol.for with Symbol**`,
      tryIt: `Create object with public name and symbol-keyed id. Enumerate keys vs getOwnPropertySymbols.`,
      quiz: quiz5([
        q("Symbol('x') === Symbol('x') is…", ["true", "false", "null", "error"], 1),
        q("Symbol keys are skipped by…", ["Object.keys", "Object.getOwnPropertySymbols", "Reflect.ownKeys only", "None"], 0),
        q("Symbol.iterator enables…", ["for..of iteration", "JSON parse", "CSS", "fetch"], 0),
      ]),
    }
  ),

  "object-to-primitive": deep(
    36,
    "When objects meet operators or string context, JavaScript converts them via ToPrimitive using valueOf and toString. This lesson demystifies coercion hooks.",
    [
      "Explain ToPrimitive hint: string, number, default",
      "Implement toString and valueOf on objects",
      "Use Symbol.toPrimitive for full control",
      "Predict [] + {} style coercion results",
    ],
    {
      whatIs: `### Conversion hooks

\`\`\`javascript
const item = {
  value: 42,
  valueOf() { return this.value; },
  toString() { return \`item(\${this.value})\`; },
};

console.log(item + 8);    // 50 — hint number → valueOf
console.log(String(item)); // 'item(42)' — hint string → toString
\`\`\`

### Symbol.toPrimitive (preferred)

\`\`\`javascript
const money = {
  amount: 9.99,
  currency: 'USD',
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this.amount;
    return \`\${this.amount} \${this.currency}\`;
  },
};

console.log(+money);        // 9.99
console.log(\`Price: \${money}\`); // Price: 9.99 USD
\`\`\`

### Order of attempts (simplified)

| Hint | Try first |
|------|-----------|
| string | toString → valueOf |
| number | valueOf → toString |
| default | number path |

\`\`\`javascript
[] + []; // '' — arrays toString to ''
{} + []; // 0 in expression context — complex ASI
\`\`\``,
      whyUse: "Custom numeric types. Date-like objects. Debugging weird + concatenation. Library design.",
      whenToUse: "**Rare** in app code. **Implement** when object participates in math or template strings intentionally.",
      steps: [
        { title: "valueOf math", body: "Object with valueOf — add to number." },
        { title: "toString concat", body: "Object with toString — template string." },
        { title: "Symbol.toPrimitive", body: "Single hook for all hints." },
        { title: "Array + array", body: "[]+[] → '' in console." },
        { title: "Avoid coercion", body: "Prefer explicit .amount in production code." },
      ],
      example: `\`\`\`javascript
class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this.celsius;
    return \`\${this.celsius}°C\`;
  }
}

const t = new Temperature(25);
console.log(t + 5);           // 30
console.log(\`Room: \${t}\`);     // Room: 25°C
\`\`\``,
      realWorld: "Date object valueOf returns timestamp. String(obj) for logging. Avoid relying on coercion in business logic.",
      commonMistakes: `1. **Returning non-primitive from toPrimitive** — throws
2. **Infinite recursion** — hook calls String(this) again
3. **Relying on + for object concat**
4. **One hook returning wrong type for hint**`,
      tryIt: `Create Box(n) with Symbol.toPrimitive returning n for number and 'Box(n)' for string.`,
      quiz: quiz5([
        q("Symbol.toPrimitive controls…", ["Object coercion", "CSS only", "GC", "Imports"], 0),
        q("hint 'number' tries…", ["valueOf first typically", "JSON.stringify", "delete", "parseInt only"], 0),
        q("[] + [] equals…", ["0", "''", "[]", "NaN"], 1),
      ]),
    }
  ),

  "methods-of-primitives": deep(
    30,
    "Primitives temporarily wrap in object wrappers to access methods like 'hello'.toUpperCase(). This lesson explains autoboxing and why primitives stay primitive.",
    [
      "Call methods on string, number, and boolean primitives",
      "Describe temporary wrapper object creation",
      "Explain why typeof 'hi' is still string after method call",
      "Avoid new String() wrapper objects",
    ],
    {
      whatIs: `### Autoboxing

\`\`\`javascript
const s = 'hello';
s.toUpperCase(); // 'HELLO' — s is still a string primitive

// Engine briefly: new String(s).toUpperCase() — wrapper discarded
\`\`\`

| Primitive | Wrapper | Example method |
|-----------|---------|----------------|
| string | String | slice, toUpperCase |
| number | Number | toFixed, toString |
| boolean | Boolean | valueOf |

\`\`\`javascript
(42).toFixed(2);     // '42.00' — parentheses required for literal
true.toString();     // SyntaxError on literal — use (true).toString()
\`\`\`

### Never use new String/Number/Boolean

\`\`\`javascript
const bad = new String('hi');
typeof bad; // 'object' — breaks === with primitives
bad === 'hi'; // false
\`\`\`

### Mental model

Methods live on **wrapper prototypes** (\`String.prototype\`). Engine boxes primitive → calls method → throws away box.`,
      whyUse: "Use string/array methods daily. Understand typeof surprises with wrappers. Read spec discussions.",
      whenToUse: "**Primitive methods** freely. **Never** new String(). **Symbol/BigInt** also box similarly.",
      steps: [
        { title: "String methods", body: "'  hi  '.trim().toUpperCase()" },
        { title: "Number literal", body: "(3.14159).toFixed(2)" },
        { title: "typeof after", body: "const x='a'; x.toUpperCase(); typeof x === 'string'" },
        { title: "new String trap", body: "Compare new String('a') === 'a'" },
        { title: "null/undefined", body: "null.toString() — TypeError, no boxing" },
      ],
      example: `\`\`\`javascript
function formatPrice(amount) {
  return \`$\${amount.toFixed(2)}\`;
}

function slugify(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

console.log(slugify('  Hello World!  ')); // hello-world
\`\`\``,
      realWorld: "Every string transform pipeline. Currency formatting. Parsing with Number('42').",
      commonMistakes: `1. **new String() in code**
2. **3.toString() syntax** — use (3).toString()
3. **Expecting to add properties to primitives** — silently lost or ignored
4. **Calling methods on null/undefined**`,
      tryIt: `Chain 3 string methods on '  Dev-Learn  ' to produce 'dev-learn'. Format 19.9 as currency string.`,
      quiz: quiz5([
        q("Primitives get methods via…", ["Autoboxing", "Changing to object permanently", "eval", "import"], 0),
        q("new String('a') typeof is…", ["string", "object", "symbol", "number"], 1),
        q("(42).toFixed(1) is…", ["42", "'42.0'", "object", "undefined"], 1),
      ]),
    }
  ),

  "typed-arrays": deep(
    36,
    "Typed arrays are fixed-length binary buffers for raw bytes — essential for WebGL, audio, files, and WASM. This lesson covers ArrayBuffer, views, and Uint8Array.",
    [
      "Create ArrayBuffer and typed views like Uint8Array",
      "Explain shared buffer, different interpretations",
      "Convert between buffers and regular arrays",
      "Know when typed arrays beat normal arrays",
    ],
    {
      whatIs: `### Buffer + views

\`\`\`javascript
const buffer = new ArrayBuffer(8); // 8 bytes raw
const view = new Uint8Array(buffer);

view[0] = 255;
view[1] = 1;
console.log(view.length); // 8
\`\`\`

| Type | Bytes per element | Use |
|------|-------------------|-----|
| Uint8Array | 1 | bytes, files |
| Int16Array | 2 | audio samples |
| Float32Array | 4 | graphics coords |
| Float64Array | 8 | high precision |

\`\`\`javascript
const floats = new Float32Array([1.5, 2.5, 3.5]);
const doubled = floats.map(x => x * 2); // returns regular Array!

// Multiple views same buffer
const buf = new ArrayBuffer(4);
const u8 = new Uint8Array(buf);
const u16 = new Uint16Array(buf);
u16[0] = 256;
console.log(u8[0], u8[1]); // 0 1 — little-endian
\`\`\``,
      whyUse: "Performance, binary protocols, canvas ImageData, fetch ArrayBuffer, WebCrypto.",
      whenToUse: "**Binary data** and interop with C/WASM. **Normal arrays** for general app logic.",
      steps: [
        { title: "Allocate buffer", body: "new ArrayBuffer(16) — raw, no index access." },
        { title: "Uint8Array view", body: "Fill bytes 0-255." },
        { title: "Shared buffer two views", body: "Write u16, read u8 bytes." },
        { title: "From array", body: "new Int16Array([1,2,3])" },
        { title: "Blob/file", body: "fetch → arrayBuffer → Uint8Array." },
      ],
      example: `\`\`\`javascript
function sumBytes(buffer) {
  const bytes = new Uint8Array(buffer);
  let total = 0;
  for (const b of bytes) total += b;
  return total;
}

const buf = new Uint8Array([10, 20, 30]).buffer;
console.log(sumBytes(buf)); // 60
\`\`\``,
      realWorld: "PNG decoding, Web Audio PCM, socket.io binary, TensorFlow.js tensors.",
      commonMistakes: `1. **Treating ArrayBuffer like array** — need view
2. **Endianness surprises**
3. **map returns regular Array not typed**
4. **Huge allocations without pooling in games**`,
      tryIt: `Create 4-byte buffer, write 0x0102 via Uint16Array, log individual bytes with Uint8Array.`,
      quiz: quiz5([
        q("Uint8Array elements are…", ["0-255 integers", "strings", "objects", "booleans only"], 0),
        q("ArrayBuffer stores…", ["Raw bytes", "JSON", "DOM nodes", "CSS"], 0),
        q("Multiple typed views on one buffer…", ["Share same memory", "Are always copies", "Cannot exist", "Only in Node"], 0),
      ]),
    }
  ),

  "iterables": deep(
    32,
    "Iterable objects implement Symbol.iterator so for..of, spread, and destructuring can consume them. This lesson builds custom iteration and connects to generators.",
    [
      "Identify built-in iterables: Array, String, Map, Set",
      "Use for..of and spread on iterables",
      "Implement custom iterable with Symbol.iterator",
      "Return iterator with next() yielding { value, done }",
    ],
    {
      whatIs: `### Iterable protocol

Object with \`[Symbol.iterator]()\` returning iterator.

Iterator has \`next()\` returning \`{ value, done }\`.

\`\`\`javascript
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        if (current <= last) {
          return { value: current++, done: false };
        }
        return { done: true };
      },
    };
  },
};

for (const n of range) console.log(n); // 1, 2, 3
console.log([...range]); // [1, 2, 3]
\`\`\`

### Built-in iterables

| Iterable | Notes |
|----------|-------|
| Array | values in order |
| String | Unicode code units |
| Map | [key, value] pairs |
| Set | values |
| NodeList | DOM collection |

\`\`\`javascript
const [a, b] = 'hi'; // destructuring uses iterator
\`\`\``,
      whyUse: "Custom collections. Lazy sequences. Library APIs that work with for..of. Generator foundation.",
      whenToUse: "**Custom data structures** users will loop. **Generators** for simpler iterables (advanced).",
      steps: [
        { title: "for..of array", body: "for (const x of [1,2,3])" },
        { title: "String iterate", body: "for (const ch of 'hi')" },
        { title: "Manual iterator", body: "const it = arr[Symbol.iterator](); it.next() twice." },
        { title: "Custom range", body: "Implement object above — spread into array." },
        { title: "Map pairs", body: "for (const [k,v] of map)" },
      ],
      example: `\`\`\`javascript
class Queue {
  #items = [];
  enqueue(item) { this.#items.push(item); }
  [Symbol.iterator]() {
    return this.#items[Symbol.iterator]();
  }
}

const q = new Queue();
q.enqueue('a');
q.enqueue('b');
console.log([...q]); // ['a', 'b']
\`\`\``,
      realWorld: "Fetch streams async iteration. React children helpers. lodash lazy chains (legacy).",
      commonMistakes: `1. **for..in on arrays** — keys not values
2. **Iterable vs Array** — spread works on both but APIs differ
3. **Iterator not returning { done: true }** — infinite loop
4. **Mutating during iteration** — skipped/shifted elements`,
      tryIt: `Build iterable evens(upTo) yielding 2,4,6… Use for..of and [...evens(10)].`,
      quiz: quiz5([
        q("Symbol.iterator makes object…", ["Iterable", "Promise", "Frozen", "JSON"], 0),
        q("next() returns…", ["value and done", "Only value", "Promise", "Array"], 0),
        q("for..of works on…", ["Iterables", "Plain objects by default", "null", "Functions only"], 0),
      ]),
    }
  ),

  "map-and-set": deep(
    34,
    "Map stores key-value pairs with any key type; Set stores unique values. This lesson compares them to Object and Array for collections and deduplication.",
    [
      "Create Map and Set with basic operations",
      "Iterate Map entries and Set values",
      "Choose Map over Object for non-string keys",
      "Deduplicate arrays with Set",
    ],
    {
      whatIs: `### Map

\`\`\`javascript
const map = new Map();
map.set('name', 'Ada');
map.set(42, 'answer');
map.set({ id: 1 }, 'obj key');

console.log(map.get('name')); // Ada
console.log(map.size);        // 3
map.delete(42);
\`\`\`

### Set

\`\`\`javascript
const set = new Set([1, 2, 2, 3]);
console.log(set.size); // 3
set.add(4);
set.has(2); // true

const unique = [...new Set([1, 1, 2])]; // [1, 2]
\`\`\`

### Map vs Object

| | Map | Object |
|---|-----|--------|
| Keys | Any type | string/Symbol |
| Size | .size | manual count |
| Order | insertion | mostly insertion |
| Default keys | none | prototype chain |
| JSON | no | yes |

\`\`\`javascript
for (const [key, value] of map) {
  console.log(key, value);
}
\`\`\``,
      whyUse: "Cache by object id. Frequency counts. Unique tags. Avoid prototype pollution on dictionaries.",
      whenToUse: "**Map** for dynamic keys and frequent add/delete. **Set** for uniqueness. **Object** for fixed-shape records and JSON.",
      steps: [
        { title: "Map set/get", body: "Use object and number as keys." },
        { title: "Map iteration", body: "map.keys(), map.values(), map.entries()." },
        { title: "Set dedupe", body: "[...new Set(arr)]" },
        { title: "Object.fromEntries", body: "Map → object when need JSON." },
        { title: "Frequency map", body: "Count words with Map." },
      ],
      example: `\`\`\`javascript
function wordCount(text) {
  const counts = new Map();
  for (const word of text.toLowerCase().split(/\\s+/)) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

console.log(wordCount('hi hi bye'));
// Map { 'hi' => 2, 'bye' => 1 }
\`\`\``,
      realWorld: "React state normalization by id. Analytics unique visitors Set. LRU caches with Map insertion order.",
      commonMistakes: `1. **Using object as map** — keys become '[object Object]'
2. **Forgetting Set compares like ===** — NaN unique each add (use Map)
3. **Mutating Set while iterating**
4. **JSON.stringify(Map)** — {} empty`,
      tryIt: `Deduplicate email array with Set. Build Map userId → name from pairs array.`,
      quiz: quiz5([
        q("Map keys can be…", ["Any type including objects", "Only strings", "Only numbers", "Only symbols"], 0),
        q("new Set([1,1,2]).size is…", ["1", "2", "3", "0"], 1),
        q("Prefer Map over Object when…", ["Keys are objects or dynamic", "Sending JSON only", "Need prototype", "No iteration"], 0),
      ]),
    }
  ),

  "weakmap-weakset": deep(
    32,
    "WeakMap and WeakSet hold object keys weakly — entries disappear when the key object is garbage-collected. This lesson covers private metadata and cache patterns.",
    [
      "Create WeakMap and WeakSet with object keys only",
      "Explain weak references and GC interaction",
      "Use WeakMap for private data attached to objects",
      "Know WeakMap is not iterable",
    ],
    {
      whatIs: `### WeakMap

\`\`\`javascript
const wm = new WeakMap();
let obj = { id: 1 };

wm.set(obj, { secret: 'token' });
console.log(wm.get(obj).secret); // token

obj = null; // { id: 1 } unreachable — WeakMap entry may be collected
\`\`\`

| | Map | WeakMap |
|---|-----|---------|
| Keys | any | objects only |
| Iterable | yes | **no** |
| size | yes | **no** |
| GC | strong refs | weak keys |

### WeakSet

\`\`\`javascript
const visited = new WeakSet();
let node = { tag: 'div' };
visited.add(node);
visited.has(node); // true
\`\`\`

### Private data pattern

\`\`\`javascript
const privateData = new WeakMap();

class Account {
  constructor(balance) {
    privateData.set(this, { balance });
  }
  getBalance() {
    return privateData.get(this).balance;
  }
}
\`\`\``,
      whyUse: "Avoid memory leaks in caches keyed by DOM nodes. Hide implementation details. Library metadata.",
      whenToUse: "**DOM/node metadata** without leak. **Private fields** — prefer #field in modern classes. **Not** for general dictionaries.",
      steps: [
        { title: "WeakMap set/get", body: "Key must be object — primitive throws." },
        { title: "No iteration", body: "Try wm.keys() — undefined, not supported." },
        { title: "GC thought experiment", body: "Drop last ref to key — entry collectible." },
        { title: "WeakSet membership", body: "Track processed objects without leak." },
        { title: "Compare # private field", body: "Modern class #x replaces many WeakMap patterns." },
      ],
      example: `\`\`\`javascript
const cache = new WeakMap();

function expensiveRender(element) {
  if (cache.has(element)) return cache.get(element);
  const result = { html: '<div>...</div>', ts: Date.now() };
  cache.set(element, result);
  return result;
}
\`\`\``,
      realWorld: "Polyfills attaching meta to DOM. Metabook keeping private state. Vue 2 reactivity (historical internals).",
      commonMistakes: `1. **Primitive keys in WeakMap**
2. **Expecting to list all entries**
3. **Using WeakMap as general cache with string keys**
4. **Assuming immediate GC after null** — timing is engine-dependent`,
      tryIt: `Attach metadata to 2 objects via WeakMap. Null one reference — explain when entry goes away.`,
      quiz: quiz5([
        q("WeakMap keys must be…", ["Objects", "Strings", "Numbers", "Any primitive"], 0),
        q("WeakMap is not…", ["Iterable", "A constructor", "Usable with objects", "In ES6"], 0),
        q("Weak references allow GC when…", ["Key object unreachable", "Map is empty", "JSON.stringify called", "setTimeout fires"], 0),
      ]),
    }
  ),

  "object-keys-values": deep(
    30,
    "Object.keys, values, entries, and static methods like assign and freeze inspect and manipulate objects. This lesson maps the Object toolkit.",
    [
      "Use Object.keys, values, entries, and fromEntries",
      "Copy and merge with Object.assign",
      "Freeze and seal objects for immutability",
      "Check properties with hasOwn and in operator",
    ],
    {
      whatIs: `### Enumeration and conversion

\`\`\`javascript
const user = { id: 1, name: 'Ada', role: 'admin' };

Object.keys(user);    // ['id', 'name', 'role']
Object.values(user);  // [1, 'Ada', 'admin']
Object.entries(user); // [['id',1], ['name','Ada'], ...]

const clone = Object.fromEntries(Object.entries(user));
\`\`\`

### assign and defineProperty

\`\`\`javascript
const defaults = { theme: 'light', lang: 'en' };
const config = Object.assign({}, defaults, { theme: 'dark' });
\`\`\`

### Immutability helpers

| Method | Effect |
|--------|--------|
| \`Object.freeze(obj)\` | no add/change/delete |
| \`Object.seal(obj)\` | no add/delete, can change |
| \`Object.preventExtensions(obj)\` | no new properties |

\`\`\`javascript
const frozen = Object.freeze({ x: 1 });
frozen.x = 2; // fails silently or throws in strict
\`\`\`

### Own vs inherited

\`\`\`javascript
'toString' in {};        // true — inherited
Object.hasOwn({}, 'toString'); // false
\`\`\``,
      whyUse: "Transform objects for APIs. Immutable config. Loop keys safely. Merge options objects.",
      whenToUse: "**entries** for Map conversion. **assign** shallow merge. **freeze** dev constants — deep immutability needs libraries.",
      steps: [
        { title: "keys/values/entries", body: "Same object — three views." },
        { title: "fromEntries", body: "Reverse entries to object." },
        { title: "assign merge", body: "Merge two option objects." },
        { title: "hasOwn", body: "Distinguish own vs inherited prop." },
        { title: "freeze demo", body: "Try mutate frozen — observe failure." },
      ],
      example: `\`\`\`javascript
function pick(obj, keys) {
  return Object.fromEntries(
    keys.filter(k => Object.hasOwn(obj, k)).map(k => [k, obj[k]])
  );
}

const user = { id: 1, name: 'Ada', password: 'secret' };
console.log(pick(user, ['id', 'name']));
\`\`\``,
      realWorld: "Form field whitelist before API POST. Env config merge. Immutable Redux state patterns (freeze in dev).",
      commonMistakes: `1. **for..in without hasOwn** — lists inherited keys
2. **Thinking freeze is deep**
3. **Object.assign mutates first argument**
4. **keys only strings/symbols** — skips non-enumerable`,
      tryIt: `Given options object, merge defaults with assign. pick() only id and email. entries → Map.`,
      quiz: quiz5([
        q("Object.entries returns…", ["Key-value pairs array", "Only keys", "Only values", "Map object"], 0),
        q("Object.freeze prevents…", ["All JS execution", "Mutating that object", "Network", "Parsing JSON"], 1),
        q("Object.hasOwn(obj,'x') checks…", ["Own property only", "Prototype chain", "Array length", "Symbol.iterator"], 0),
      ]),
    }
  ),

  "date-and-time": deep(
    36,
    "The Date object represents moments in time — with quirks. This lesson covers creation, timestamps, parsing, and modern Intl alternatives.",
    [
      "Create Date from components, strings, and timestamps",
      "Use getTime and Date.now for numeric comparison",
      "Format with toISOString and Intl.DateTimeFormat",
      "Avoid parsing ambiguous date strings",
    ],
    {
      whatIs: `### Creating dates

\`\`\`javascript
const now = new Date();
const specific = new Date(2026, 5, 5); // month 0-indexed: June 5, 2026 local
const fromMs = new Date(1_700_000_000_000);
const fromIso = new Date('2026-06-05T12:00:00.000Z');
\`\`\`

### Comparison mental model

Compare **timestamps** (numbers), not Date objects with ===.

\`\`\`javascript
const a = new Date('2026-01-01');
const b = new Date('2026-01-01');
a === b; // false — different objects
a.getTime() === b.getTime(); // true
\`\`\`

### Formatting

\`\`\`javascript
now.toISOString(); // UTC: 2026-06-05T...
new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
}).format(now);
\`\`\`

| Pitfall | Fix |
|---------|-----|
| Month 0-indexed | January is 0 |
| Parsing '01/02/2026' | ambiguous US/EU — use ISO |
| Mutating Date | methods like setMonth mutate in place |`,
      whyUse: "Timestamps, scheduling, expiry, age calculation, locale-aware display.",
      whenToUse: "**Date.now()** for performance. **ISO strings** for APIs. **Intl** for user-facing format. **Temporal** (stage 3) future improvement.",
      steps: [
        { title: "Date.now", body: "Log timestamp — number of ms since epoch." },
        { title: "ISO parse", body: "new Date('2026-06-05T00:00:00Z')" },
        { title: "Compare getTime", body: "Sort array of dates by getTime()." },
        { title: "Intl format", body: "Format for de-DE locale." },
        { title: "UTC vs local", body: "getHours vs getUTCHours on same Date." },
      ],
      example: `\`\`\`javascript
function isExpired(isoDate, ttlMs) {
  const created = new Date(isoDate).getTime();
  return Date.now() - created > ttlMs;
}

function formatRelative(isoDate, locale = 'en') {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const diffDays = Math.round((new Date(isoDate) - Date.now()) / 86400000);
  return rtf.format(diffDays, 'day');
}
\`\`\``,
      realWorld: "JWT exp. Session cookies. 'Posted 2 hours ago' UI. Cron schedulers. Analytics event timestamps.",
      commonMistakes: `1. **Month off-by-one**
2. **=== two Date objects**
3. **Parsing locale date strings**
4. **Ignoring timezone in displays**`,
      tryIt: `Parse ISO string, check if older than 7 days. Format with Intl for your locale.`,
      quiz: quiz5([
        q("Date month argument is…", ["1-indexed", "0-indexed", "Named only", "Ignored"], 1),
        q("Compare dates reliably with…", ["=== on Date objects", "getTime() numbers", "toString", "typeof"], 1),
        q("ISO 8601 strings are…", ["Ambiguous local", "Good for API storage", "CSS format", "Binary"], 1),
      ]),
    }
  ),

  "json-methods": deep(
    30,
    "JSON.stringify and JSON.parse convert between JavaScript values and JSON text. This lesson covers the format limits, revivers, replacers, and API payloads.",
    [
      "Serialize objects with JSON.stringify",
      "Parse JSON strings with JSON.parse safely",
      "List values JSON cannot represent",
      "Use replacer and reviver for custom transforms",
    ],
    {
      whatIs: `### Basic round trip

\`\`\`javascript
const user = { id: 1, name: 'Ada', active: true, tags: ['js'] };
const json = JSON.stringify(user);
// '{"id":1,"name":"Ada","active":true,"tags":["js"]}'

const back = JSON.parse(json);
back.name; // 'Ada'
\`\`\`

### JSON supports

| Type | In JSON? |
|------|----------|
| object, array | yes |
| string, number, boolean, null | yes |
| undefined, function, Symbol | **no** — omitted or null |
| Date | becomes string if you convert |
| Infinity, NaN | **invalid JSON** |

\`\`\`javascript
JSON.stringify({ a: 1, b: undefined, c: () => {} });
// '{"a":1}' — b and c dropped

JSON.stringify({ x: 1 }, null, 2); // pretty print indent 2
\`\`\`

### Reviver / replacer

\`\`\`javascript
const text = '{"created":"2026-06-05T00:00:00.000Z"}';
const data = JSON.parse(text, (key, value) => {
  if (key === 'created') return new Date(value);
  return value;
});
\`\`\``,
      whyUse: "REST APIs, localStorage, config files, logging. Universal data interchange format.",
      whenToUse: "**API bodies** and storage. **Not** for functions, circular structures (without custom handling), or binary.",
      steps: [
        { title: "stringify object", body: "Log JSON string — note double quotes." },
        { title: "parse back", body: "typeof JSON.parse('{\\\"a\\\":1}')" },
        { title: "Lost values", body: "stringify { fn: () => {}, u: undefined }." },
        { title: "Pretty print", body: "JSON.stringify(obj, null, 2) for debugging." },
        { title: "try/catch parse", body: "Invalid JSON throws SyntaxError." },
      ],
      example: `\`\`\`javascript
function safeParse(json, fallback = null) {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

function toApiPayload(obj) {
  return JSON.stringify(obj, (key, value) => {
    if (value instanceof Date) return value.toISOString();
    return value;
  });
}
\`\`\``,
      realWorld: "fetch body/response.json(). localStorage.setItem. package.json. Webhook payloads.",
      commonMistakes: `1. **Circular reference stringify** — throws
2. **Trusting parsed JSON without validation**
3. **Assuming undefined round-trips**
4. **Large number precision loss** — BigInt needs custom serializer`,
      tryIt: `Stringify user object with Date field using replacer to ISO. safeParse invalid JSON with fallback.`,
      quiz: quiz5([
        q("JSON.stringify drops…", ["undefined function properties", "strings", "numbers", "booleans"], 0),
        q("JSON.parse on invalid JSON…", ["Returns null", "Throws SyntaxError", "Returns undefined silently", "Fixes automatically"], 1),
        q("JSON keys must be…", ["Double-quoted strings", "Single-quoted", "Unquoted", "Symbols"], 0),
      ]),
    }
  ),

  "recursion": deep(
    34,
    "Recursion is when a function calls itself to solve smaller subproblems. This lesson covers base cases, call stacks, and when iteration is clearer.",
    [
      "Write recursive functions with base and recursive cases",
      "Trace call stack depth for small inputs",
      "Convert simple recursion to loops",
      "Recognize stack overflow risks",
    ],
    {
      whatIs: `### Structure

Every recursion needs:

1. **Base case** — stop condition
2. **Recursive step** — smaller problem

\`\`\`javascript
function factorial(n) {
  if (n <= 1) return 1;           // base
  return n * factorial(n - 1);      // recursive
}

factorial(5); // 120
\`\`\`

### Call stack mental model

\`\`\`text
factorial(3)
  → 3 * factorial(2)
        → 2 * factorial(1)
              → 1  (base)
        → 2 * 1 = 2
  → 3 * 2 = 6
\`\`\`

\`\`\`javascript
function sumArray(arr, i = 0) {
  if (i >= arr.length) return 0;
  return arr[i] + sumArray(arr, i + 1);
}
\`\`\`

Deep recursion (> ~10k) can **stack overflow**. Trees and DOM traversal often use recursion naturally.`,
      whyUse: "Tree/graph traversal. Nested comments. Divide-and-conquer algorithms. Expresses problem structure.",
      whenToUse: "**Nested structures** (JSON tree, filesystem). **Simple math** — iteration often fine. **Tail calls** not optimized reliably in JS.",
      steps: [
        { title: "factorial trace", body: "Log n at entry — see unwind order." },
        { title: "Missing base case", body: "See RangeError stack overflow." },
        { title: "sum recursive", body: "sumArray([1,2,3]) → 6." },
        { title: "Loop rewrite", body: "factorial with for loop — compare." },
        { title: "Tree walk", body: "Recursive print nested object keys." },
      ],
      example: `\`\`\`javascript
function flatten(obj, prefix = '', out = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? \`\${prefix}.\${key}\` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      flatten(value, path, out);
    } else {
      out[path] = value;
    }
  }
  return out;
}

flatten({ a: { b: 1 }, c: 2 }); // { 'a.b': 1, c: 2 }
\`\`\``,
      realWorld: "ESLint AST walkers. File system trees. React recursive components (Comment threads). JSON schema validation.",
      commonMistakes: `1. **No base case**
2. **Not progressing toward base** — infinite recursion
3. **Deep recursion on large data** — use iterative or trampoline
4. **Recursion where simple loop clearer**`,
      tryIt: `Write recursive countdown(n) and recursive sum nested numbers in array (depth unknown).`,
      quiz: quiz5([
        q("Base case…", ["Stops recursion", "Starts loop", "Parses JSON", "Creates class"], 0),
        q("Stack overflow means…", ["Too many nested calls", "Out of RAM always", "Syntax error", "JSON invalid"], 0),
        q("factorial(0) typically returns…", ["0", "1", "undefined", "NaN"], 1),
      ]),
    }
  ),

  "var-keyword": deep(
    30,
    "var is function-scoped and hoisted with undefined initialization. This lesson explains legacy behavior and why let/const replaced var in modern code.",
    [
      "Describe var hoisting and function scope",
      "Contrast var with let and const block scope",
      "Explain var in loops creating shared binding",
      "Know when reading legacy var code",
    ],
    {
      whatIs: `### var behavior

\`\`\`javascript
console.log(x); // undefined — hoisted declaration
var x = 5;

function demo() {
  var y = 1;
  if (true) {
    var y = 2; // same function-scoped y
  }
  console.log(y); // 2
}
\`\`\`

### vs let/const

| | var | let/const |
|---|-----|-----------|
| Scope | function | block |
| Hoist | yes (undefined) | TDZ until line |
| Redeclare | allowed in scope | SyntaxError |
| Loop closure | one shared var | per-iteration let |

\`\`\`javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0); // 3, 3, 3
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0); // 0, 1, 2
}
\`\`\`

**Global var** becomes property on global object (window in browser). **let** does not.`,
      whyUse: "Read old tutorials, WordPress snippets, legacy bundles. Understand interview hoisting questions.",
      whenToUse: "**Never in new code** — use let/const. **Reading** pre-ES6 codebases only.",
      steps: [
        { title: "Hoist log", body: "console.log(v); var v=1; — undefined not error." },
        { title: "Block leak", body: "if(true){ var a=1 } console.log(a) — works." },
        { title: "Loop var trap", body: "setTimeout in var loop — all print final i." },
        { title: "let fix", body: "Same loop with let — per iteration." },
        { title: "eslint no-var", body: "Enable rule — migrate to let/const." },
      ],
      example: `\`\`\`javascript
// Legacy pattern — immediately replace in new code
var users = [];
function addUser(name) {
  var entry = { name: name };
  users.push(entry);
  return entry;
}

// Modern equivalent
const usersModern = [];
function addUserModern(name) {
  const entry = { name };
  usersModern.push(entry);
  return entry;
}
\`\`\``,
      realWorld: "Old jQuery plugins. var in minified ES5. Stack Overflow answers before 2015.",
      commonMistakes: `1. **var in new projects**
2. **Assuming block scope**
3. **Loop + async + var**
4. **Redeclaring let in same block** — confused with var allowance`,
      tryIt: `Demonstrate var hoisting and loop setTimeout bug. Fix with let. Rewrite function using only const/let.`,
      quiz: quiz5([
        q("var is scoped to…", ["Block", "Function", "Module only", "Loop only"], 1),
        q("Hoisted var before assignment is…", ["ReferenceError", "undefined", "null", "0"], 1),
        q("Modern code should use…", ["let/const instead of var", "var only", "goto", "with statement"], 0),
      ]),
    }
  ),

  "global-object": deep(
    32,
    "The global object (window in browsers, globalThis everywhere) is the root namespace. This lesson explains globals, pollution risks, and globalThis for cross-environment code.",
    [
      "Identify global object in browser and Node",
      "Use globalThis for portable global access",
      "Explain why polluting globals is dangerous",
      "Use modules to avoid accidental globals",
    ],
    {
      whatIs: `### Environments

| Environment | Global object |
|-------------|---------------|
| Browser | \`window\` (also \`globalThis\`) |
| Node.js | \`global\` (\`globalThis\`) |
| Web Worker | \`self\` (\`globalThis\`) |

\`\`\`javascript
console.log(globalThis === window); // true in browser

// Accidental global in sloppy mode
function oops() {
  leaked = 42; // becomes window.leaked
}
\`\`\`

### var on global

\`\`\`javascript
var legacy = 1;
console.log(window.legacy); // 1 in browser

let modern = 1;
console.log(window.modern); // undefined — not global property
\`\`\`

### Mental model: one shared backpack

Globals are **one shared namespace** — libraries can collide on names like jQuery ($), lodash (_), or app. Modules give each file **own scope** — exports explicit.`,
      whyUse: "Understand script tag pollution. Configure polyfills. Read legacy IIFE patterns. isomorphic packages.",
      whenToUse: "**globalThis** for tiny cross-platform checks. **Avoid** adding custom globals. **Modules** for app code.",
      steps: [
        { title: "Log globalThis", body: "Browser vs Node — same name, different object." },
        { title: "var on window", body: "var x=1; 'x' in window." },
        { title: "let not on window", body: "let y=1; window.y undefined." },
        { title: "Strict assignment", body: "Strict mode accidental global throws." },
        { title: "Module scope", body: "top-level const not global — verify in module file." },
      ],
      example: `\`\`\`javascript
// Portable global check
const root = globalThis;

function getConfig() {
  return root.__APP_CONFIG__ ?? { api: '/api' };
}

// Prefer explicit export over global __APP_CONFIG__
\`\`\``,
      realWorld: "Analytics attaching window.gtag. Node global.process. UMD bundles choosing root. ESLint no-implicit-globals.",
      commonMistakes: `1. **Implicit global assignment**
2. **Naming collisions between scripts**
3. **Assuming let creates window prop**
4. **Relying on window in Node tests without mock**`,
      tryIt: `In module, define const — verify not on globalThis. Compare var behavior in script vs module.`,
      quiz: quiz5([
        q("globalThis works in…", ["Browser and Node", "Browser only", "Node only", "CSS only"], 0),
        q("let at top level in module…", ["Is global property", "Is module-scoped", "Is syntax error", "Is var"], 1),
        q("Accidental globals often come from…", ["Missing let/const on assignment", "Using const", "import", "strict ==="], 0),
      ]),
    }
  ),

  "decorators-call-apply": deep(
    38,
    "call, apply, and bind explicitly set this and arguments. Decorators (stage proposal) wrap functions with extra behavior. This lesson covers explicit invocation and wrapper patterns.",
    [
      "Invoke functions with call and apply setting this",
      "Create bound functions with bind",
      "Write manual function decorators (wrappers)",
      "Understand decorator proposal status and Babel",
    ],
    {
      whatIs: `### call / apply / bind

\`\`\`javascript
function greet(greeting, punct) {
  return \`\${greeting}, \${this.name}\${punct}\`;
}

const user = { name: 'Ada' };

greet.call(user, 'Hello', '!');     // Hello, Ada!
greet.apply(user, ['Hi', '.']);     // Hi, Ada.

const bound = greet.bind(user, 'Hey');
bound('?'); // Hey, Ada?
\`\`\`

| Method | Args | Invokes now? |
|--------|------|--------------|
| call | comma-separated | yes |
| apply | array | yes |
| bind | partial args | returns new function |

### Decorator pattern (manual)

\`\`\`javascript
function logCalls(fn) {
  return function (...args) {
    console.log('calling', fn.name, args);
    return fn.apply(this, args);
  };
}

const add = logCalls((a, b) => a + b);
add(2, 3); // logs + returns 5
\`\`\`

### TC39 class decorators (proposal)

\`\`\`javascript
// @logged — syntax sugar over wrapper (requires transpiler)
// class User { @logged save() {} }
\`\`\`

Check current stage — decorators may need Babel plugin.`,
      whyUse: "Borrow methods. Partial application. AOP logging, timing, auth guards. Framework internals.",
      whenToUse: "**bind** for callbacks losing this. **apply** for spread args array. **Decorators** when team tooling supports proposal.",
      steps: [
        { title: "call borrow", body: "[].slice.call(arguments) — array-like to array." },
        { title: "apply Math.max", body: "Math.max.apply(null, [1,5,3])" },
        { title: "bind partial", body: "const logError = console.error.bind(console)" },
        { title: "Wrapper decorator", body: "logCalls around slow function — measure time." },
        { title: "Preserve this", body: "Wrapper uses fn.apply(this, args)." },
      ],
      example: `\`\`\`javascript
function timed(fn) {
  return function (...args) {
    const start = performance.now();
    const result = fn.apply(this, args);
    console.log(\`\${fn.name || 'fn'}: \${(performance.now() - start).toFixed(2)}ms\`);
    return result;
  };
}

const slow = timed((n) => {
  let s = 0;
  for (let i = 0; i < n; i++) s += i;
  return s;
});

slow(1e6);
\`\`\``,
      realWorld: "setTimeout(fn.bind(obj)). Function.prototype.bind polyfills. Angular @Component historical decorators. Express middleware as decorators.",
      commonMistakes: `1. **Arrow with bind expecting dynamic this**
2. **Forgetting new bound functions can't be construct easily**
3. **Decorator losing return value**
4. **Using proposal syntax without build support**`,
      tryIt: `Borrow Array.prototype.slice for arguments-like object. Wrap fetch with timed() decorator.`,
      quiz: quiz5([
        q("fn.apply(this, args) passes args as…", ["Array", "Single string only", "Promise", "Map"], 0),
        q("bind returns…", ["New function with fixed this", "Immediate result", "Object copy", "undefined always"], 0),
        q("Manual decorator wraps…", ["Function to add behavior", "CSS file", "DOM node only", "JSON schema"], 0),
      ]),
    }
  ),

  "function-binding": deep(
    40,
    "Function binding determines what this refers to when a function runs. This lesson unifies call-site rules, bind, arrows, and class fields for predictable this.",
    [
      "Apply the four this binding rules: default, implicit, explicit, new",
      "Fix lost this with bind or arrow wrappers",
      "Use class field arrows for React-style handlers",
      "Debug this surprises in callbacks and timers",
    ],
    {
      whatIs: `### Four binding rules (priority high → low)

| Rule | How | this is |
|------|-----|---------|
| **new** | new Fn() | new object |
| **explicit** | call/apply/bind | first arg |
| **implicit** | obj.method() | obj |
| **default** | plain call | undefined (strict) / global |

\`\`\`javascript
const button = {
  label: 'Save',
  click() {
    console.log(this.label);
  },
};

button.click(); // Save — implicit

const fn = button.click;
fn(); // undefined label — default binding

const bound = button.click.bind(button);
document.getElementById('btn').addEventListener('click', bound);
\`\`\`

### Arrow functions — lexical this

\`\`\`javascript
class Panel {
  label = 'Panel';
  handle = () => {
    console.log(this.label); // Panel — no bind needed
  };
}
\`\`\`

Arrows don't have own this — inherit from enclosing scope at **creation** time.`,
      whyUse: "Event handlers. Class methods passed as callbacks. setTimeout/setInterval. Library callbacks expecting specific this.",
      whenToUse: "**bind** once in constructor or class field. **Arrow field** in React class components. **Arrow wrapper** inside method for nested callbacks.",
      steps: [
        { title: "Implicit loss", body: "const f = obj.m; f() — break and fix." },
        { title: "bind fix", body: "addEventListener('click', obj.m.bind(obj))" },
        { title: "call explicit", body: "method.call(otherObj)" },
        { title: "Arrow class field", body: "handle = () => this — stable this." },
        { title: "Rule priority", body: "bind beats implicit? bound function ignores obj.method call." },
      ],
      example: `\`\`\`javascript
function createCounter() {
  return {
    value: 0,
    inc() { this.value++; },
    // safe callback without bind at call site
    onTick: null,
    start(intervalMs) {
      this.onTick = () => {
        this.inc();
        console.log(this.value);
      };
      setInterval(this.onTick, intervalMs);
    },
  };
}

const c = createCounter();
c.start(1000);
\`\`\``,
      realWorld: "Every DOM listener with class methods. D3/Vue method callbacks. Node EventEmitter with this context.",
      commonMistakes: `1. **Passing obj.method without bind**
2. **Arrow as prototype method expecting dynamic this**
3. **Re-binding already bound function unnecessarily**
4. **this in nested non-arrow function inside method**`,
      tryIt: `Create object with method used as setTimeout callback — fix with bind and with arrow wrapper. Compare.`,
      quiz: quiz5([
        q("obj.method() uses…", ["Implicit binding", "Default binding", "new binding", "No this"], 0),
        q("Arrow functions get this from…", ["Call site", "Lexical enclosing scope", "global always", "prototype"], 1),
        q("bind creates function with…", ["Permanent this (mostly)", "New this each call", "No this", "Async only"], 0),
      ]),
    }
  ),
};
