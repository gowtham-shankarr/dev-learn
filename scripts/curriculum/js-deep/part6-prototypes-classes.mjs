import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART6_PROTOTYPES_CLASSES = {
  "function-object-nfe": deep(
    34,
    "Functions are first-class objects — they can have properties and be assigned like any value. This lesson covers Function Declaration vs Expression, Named Function Expressions (NFE), and why names matter for debugging and recursion.",
    [
      "Explain that functions are objects with callable behavior",
      "Distinguish Function Declaration from Function Expression",
      "Define Named Function Expression and its use in recursion",
      "Understand hoisting differences between declaration and expression",
    ],
    {
      whatIs: `### Functions are objects

\`\`\`javascript
function sayHi() {
  console.log('Hi');
}
sayHi.test = 1;        // add property
sayHi();               // still callable
\`\`\`

### Function Declaration

\`\`\`javascript
function sum(a, b) {
  return a + b;
}
\`\`\`

Hoisted entirely — callable before its line in the file.

### Function Expression

\`\`\`javascript
const sum = function(a, b) {
  return a + b;
};
\`\`\`

Created when execution reaches the line. \`const sum\` is in TDZ until assigned.

### Named Function Expression (NFE)

\`\`\`javascript
let factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
\`\`\`

\`fact\` is visible **only inside** the function — perfect for recursion without polluting outer scope. In DevTools stack traces, \`fact\` appears instead of anonymous.

**Anonymous** expressions show up as empty or outer variable name in stack traces — harder to debug.`,
      whyUse: "- Functions as callbacks and values\n- NFE for self-referencing without global name\n- Clear stack traces in production debugging",
      whenToUse: "**Declaration** top-level utilities. **Expression** when passing as value or conditional creation. **NFE** recursion inside expressions or IIFEs.",
      steps: [
        { title: "Add property to function", body: "fn.help = 'docs' — functions are objects." },
        { title: "Declaration hoisting", body: "Call greet() before its line — works." },
        { title: "Expression TDZ", body: "const f = function(){} — f not callable before assignment." },
        { title: "NFE recursion", body: "function fact(n) inside expression calls itself." },
        { title: "Compare stack traces", body: "Named vs anonymous in thrown Error stack." },
      ],
      example: `\`\`\`javascript
const createGreeter = function greet(name) {
  return {
    hello() { return greet('Hello, ' + name); },
    log: greet, // internal name not accessible outside
  };
};
\`\`\``,
      realWorld: "Callback registration in event systems. Middleware naming in Express. Library internals use NFE to hide helper names.",
      commonMistakes: `1. **Thinking function expression is hoisted like declaration**
2. **NFE name visible outside** — it's not
3. **Confusing NFE with function declaration inside block**
4. **Arrow functions can't be NFE with separate internal name** — use const recurse = () => recurse() pattern carefully`,
      tryIt: `Write NFE power(base, exp) using recursion. Log function name via fact.name inside NFE.`,
      quiz: quiz5([
        q("Function Declaration is hoisted…", ["No", "Yes — fully", "Only in strict mode", "Only in Node"], 1),
        q("NFE internal name is visible…", ["Globally", "Only inside the function", "In CSS", "Never exists"], 1),
        q("Functions in JS are…", ["Primitives only", "Callable objects", "HTML elements", "CSS classes"], 1),
      ]),
    }
  ),

  "new-function-syntax": deep(
    30,
    "The Function constructor creates functions from strings at runtime — rare but important to recognize. This lesson explains new Function, its scope rules, and security risks.",
    [
      "Create a function with new Function('a', 'b', 'return a + b')",
      "Explain that body runs in global scope, not closure",
      "Recognize security risks of evaluating user strings",
      "Compare to safer alternatives like predefined callbacks",
    ],
    {
      whatIs: `### Syntax

\`\`\`javascript
const sum = new Function('a', 'b', 'return a + b');
console.log(sum(2, 3)); // 5
\`\`\`

Arguments before the last string are **parameter names**. The last argument is the **function body** as a string.

\`\`\`javascript
const sayHi = new Function('alert("Hi")');
\`\`\`

### Scope trap

\`\`\`javascript
const value = 10;
const f = new Function('return value'); // no local value
f(); // ReferenceError or global value — NOT closure over outer value
\`\`\`

\`new Function\` cannot see local variables — only globals. Real functions created with \`function\` or \`() =>\` **do** close over outer scope.

### Historical note

Older pattern before modules. Still appears in template engines and some DSL parsers.`,
      whyUse: "Understand legacy dynamic code. Recognize eval-like patterns. Interview question on scope.",
      whenToUse: "**Almost never** in application code. Prefer normal functions, modules, or safe DSL parsers. **Avoid** with user input.",
      steps: [
        { title: "Create add with new Function", body: "Two params + return statement string." },
        { title: "Closure contrast", body: "Normal function sees outer let; new Function does not." },
        { title: "No params body only", body: "new Function('return 42')()" },
        { title: "Security discussion", body: "User-controlled string = arbitrary code execution." },
        { title: "Find in codebase", body: "grep new Function — should be rare and justified." },
      ],
      example: `\`\`\`javascript
// Dynamic formula — still risky if input is user-controlled
function makeMultiplier(factor) {
  return new Function('n', 'return n * ' + factor);
}
const double = makeMultiplier(2);
console.log(double(5)); // 10
\`\`\``,
      realWorld: "Some spreadsheet formula engines. Legacy templating. Security audits flag new Function with user strings.",
      commonMistakes: `1. **Expecting closure** — locals invisible to new Function
2. **User input in body** — XSS / RCE in Node
3. **Using instead of normal function** — harder to debug and optimize
4. **Confusing with Function.prototype.bind**`,
      tryIt: `Create new Function that returns sum of arguments length. Compare with function declaration accessing outer variable.`,
      quiz: quiz5([
        q("new Function body can access outer let…", ["Yes always", "No — global only", "Only in browser", "Only with async"], 1),
        q("Last argument to new Function is…", ["Parameter name", "Function body string", "CSS", "Import path"], 1),
        q("User-controlled new Function is…", ["Safe", "Security risk", "Required for React", "HTML feature"], 1),
      ]),
    }
  ),

  "settimeout-setinterval": deep(
    32,
    "setTimeout and setInterval schedule callbacks on the macrotask queue. This lesson covers delays, nesting, clearing timers, and why the delay is a minimum — not a guarantee.",
    [
      "Schedule one-shot work with setTimeout(fn, ms)",
      "Repeat work with setInterval and clear with clearInterval",
      "Explain minimum delay vs actual delay under load",
      "Chain setTimeout for reliable intervals vs drift-prone setInterval",
    ],
    {
      whatIs: `### setTimeout — run once later

\`\`\`javascript
const id = setTimeout(() => {
  console.log('2 seconds later');
}, 2000);

clearTimeout(id); // cancel before it fires
\`\`\`

Returns **timer id** for cancellation.

### setInterval — repeat

\`\`\`javascript
const tick = setInterval(() => {
  console.log('tick');
}, 1000);

clearInterval(tick);
\`\`\`

### Delay is minimum

Browsers throttle background tabs. Heavy main thread delays callbacks. \`setTimeout(fn, 0)\` runs after current sync code and microtasks — not instantly.

### Nested setTimeout pattern

\`\`\`javascript
function poll() {
  doWork();
  setTimeout(poll, 1000); // next run after work finishes — no overlap pile-up
}
\`\`\`

\`setInterval\` can queue overlapping calls if work takes longer than interval.`,
      whyUse: "Debounce UI updates. Poll APIs. Animate sequences. Break up long tasks.",
      whenToUse: "**setTimeout** one-shot delay, debounce, chained polling. **setInterval** fixed clock ticks when overlap is OK. **requestAnimationFrame** for visual 60fps.",
      steps: [
        { title: "Basic setTimeout", body: "Log after 1s — note timer id." },
        { title: "clearTimeout", body: "Schedule then cancel — nothing logs." },
        { title: "setInterval + clear", body: "Run 3 ticks then clearInterval." },
        { title: "setTimeout 0 order", body: "After sync and Promise microtasks." },
        { title: "Recursive setTimeout", body: "Prefer over setInterval for async work." },
      ],
      example: `\`\`\`javascript
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
\`\`\``,
      realWorld: "Search autocomplete debounce. Toast auto-dismiss. Game loops. Node.js setInterval for health checks.",
      commonMistakes: `1. **Forgetting clearInterval** — memory leak and ghost timers
2. **setInterval for async API** — overlapping requests
3. **Assuming exact ms delay**
4. **Passing string to setTimeout** — legacy eval behavior; always pass function`,
      tryIt: `Debounce button click logger (300ms). setInterval count to 5 then auto-clear.`,
      quiz: quiz5([
        q("setTimeout delay is…", ["Exact guarantee", "Minimum delay", "Infinite", "Microtask"], 1),
        q("clearInterval needs…", ["HTML id", "Timer id from setInterval", "CSS class", "fetch URL"], 1),
        q("setTimeout(fn, 0) runs…", ["Before sync code", "After sync and microtasks", "Never", "On GPU"], 1),
      ]),
    }
  ),

  "arrow-functions-revisited": deep(
    34,
    "Arrow functions are compact and lexically bind this — but they are not drop-in replacements. This lesson revisits syntax, implicit return, and when not to use arrows.",
    [
      "Write single-line and block arrow functions",
      "Explain lexical this — no own this binding",
      "Know arrows lack arguments object and cannot be constructors",
      "Choose arrow vs function for object methods and callbacks",
    ],
    {
      whatIs: `### Syntax

\`\`\`javascript
const double = n => n * 2;
const sum = (a, b) => a + b;
const log = () => console.log('hi');

const process = (items) => {
  const out = [];
  for (const x of items) out.push(x * 2);
  return out;
};
\`\`\`

### Lexical this

\`\`\`javascript
const user = {
  name: 'Alice',
  greetRegular: function() { return this.name; },
  greetArrow: () => this?.name, // this is outer lexical — often window/undefined
};
\`\`\`

Arrows **don't have their own this** — they inherit from enclosing scope. Great for callbacks inside methods:

\`\`\`javascript
class Timer {
  constructor() { this.seconds = 0; }
  start() {
    setInterval(() => { this.seconds++; }, 1000); // arrow sees class instance this
  }
}
\`\`\`

### Limitations

- No \`new\` — not constructors
- No \`arguments\` — use rest \`...args\`
- No \`prototype\` property
- Should not be used as object literal methods if you need dynamic \`this\``,
      whyUse: "Shorter callbacks. Correct this in class/setTimeout. Functional style map/filter chains.",
      whenToUse: "**Arrow** callbacks, array methods, short expressions. **function** object methods, constructors, when you need arguments or dynamic this.",
      steps: [
        { title: "Implicit return", body: "n => n * 2 — no braces needed." },
        { title: "Object return", body: "() => ({ x: 1 }) — wrap object in parens." },
        { title: "this in setTimeout", body: "Arrow inside method preserves this." },
        { title: "Broken object method", body: "const o = { m: () => this } — this is lexical." },
        { title: "Rest args", body: "(...args) => args.length replaces arguments." },
      ],
      example: `\`\`\`javascript
class DataStore {
  constructor() { this.items = []; }
  onAdd(handler) {
    this.handlers = this.handlers || [];
    this.handlers.push(handler);
  }
  add(item) {
    this.items.push(item);
    this.handlers?.forEach(h => h(item)); // arrow OK — no own this needed
  }
}
\`\`\``,
      realWorld: "React event handlers in class components (legacy). Array transforms. Promise .then callbacks.",
      commonMistakes: `1. **Arrow as object method needing this**
2. **Returning object without parens** — syntax error
3. **Using arrow as constructor**
4. **Overusing arrows in readable code** — long block arrows hurt scanability`,
      tryIt: `Fix broken object with arrow method using regular function. Class with setInterval arrow preserving this.seconds.`,
      quiz: quiz5([
        q("Arrow functions have…", ["Own dynamic this", "Lexical this from outer scope", "No this ever", "HTML this"], 1),
        q("n => ({ value: n }) needs parens because…", ["CSS", "Without them body looks like block", "Strict mode", "async"], 1),
        q("Arrow as constructor with new…", ["Works", "TypeError — not a constructor", "Returns undefined always", "HTML only"], 1),
      ]),
    }
  ),

  "property-descriptors": deep(
    36,
    "Every property has hidden attributes — writable, enumerable, configurable — controlled by property descriptors. This lesson teaches Object.defineProperty, getters of descriptors, and immutability patterns.",
    [
      "Read property descriptors with Object.getOwnPropertyDescriptor",
      "Define properties with Object.defineProperty",
      "Explain writable, enumerable, and configurable flags",
      "Use Object.defineProperties and Object.preventExtensions",
    ],
    {
      whatIs: `### Descriptor shape

\`\`\`javascript
const user = { name: 'Alice' };
const desc = Object.getOwnPropertyDescriptor(user, 'name');
// { value: 'Alice', writable: true, enumerable: true, configurable: true }
\`\`\`

### defineProperty

\`\`\`javascript
const obj = {};
Object.defineProperty(obj, 'id', {
  value: 42,
  writable: false,      // cannot reassign
  enumerable: false,    // hidden from for...in
  configurable: false,  // cannot delete or change descriptor
});
obj.id = 99; // silently fails (or throws in strict mode)
\`\`\`

### Accessor descriptor

Use \`get\` and \`set\` instead of \`value\` — mutually exclusive with value/writable.

### Object control

| API | Effect |
|-----|--------|
| Object.preventExtensions | No new properties |
| Object.seal | No add/delete; can change values if writable |
| Object.freeze | Fully immutable own properties |`,
      whyUse: "Library internals. Define constants on objects. Hide implementation details. Proxy-like behavior without Proxy.",
      whenToUse: "**Descriptors** fine-grained control. **freeze** shallow immutability for config. **Symbols** for hidden enumerable:false keys.",
      steps: [
        { title: "getOwnPropertyDescriptor", body: "Inspect normal vs defined property." },
        { title: "writable: false", body: "Try assignment — see failure mode." },
        { title: "enumerable: false", body: "for...in skips; Object.keys skips." },
        { title: "Object.freeze", body: "Freeze config — nested still mutable." },
        { title: "configurable: false", body: "Cannot delete or redefine." },
      ],
      example: `\`\`\`javascript
const CONFIG = {};
Object.defineProperties(CONFIG, {
  API_URL: { value: 'https://api.example.com', writable: false, enumerable: true },
  _secret: { value: 'key', enumerable: false },
});
\`\`\``,
      realWorld: "Framework decorators. Immutable state patterns before Immer. Testing Object mocking.",
      commonMistakes: `1. **Thinking freeze is deep** — nested objects mutable
2. **Mixing value and get in same descriptor** — TypeError
3. **Forgetting enumerable:false still visible via direct access**
4. **Strict vs sloppy assignment to non-writable**`,
      tryIt: `Define read-only version property on object. Log enumerable vs non-enumerable keys.`,
      quiz: quiz5([
        q("writable: false means…", ["Cannot read", "Cannot change value", "Cannot call", "CSS only"], 1),
        q("enumerable: false property…", ["Skipped by for...in", "Deleted automatically", "Becomes string", "Is Symbol only"], 0),
        q("Object.freeze is…", ["Deep freeze always", "Shallow immutability of own props", "HTML API", "Async only"], 1),
      ]),
    }
  ),

  "getters-setters": deep(
    32,
    "Getters and setters intercept property access — computed properties, validation, and lazy loading without calling functions explicitly.",
    [
      "Define get and set in object literals and classes",
      "Use getters for computed properties",
      "Validate in setters before assigning",
      "Know getters run on every access — cache if expensive",
    ],
    {
      whatIs: `### Object literal

\`\`\`javascript
const user = {
  firstName: 'Alice',
  lastName: 'Smith',
  get fullName() {
    return this.firstName + ' ' + this.lastName;
  },
  set fullName(value) {
    [this.firstName, this.lastName] = value.split(' ');
  },
};

console.log(user.fullName); // Alice Smith — looks like property
user.fullName = 'Bob Jones';
\`\`\`

### Class syntax

\`\`\`javascript
class Rectangle {
  constructor(w, h) { this.width = w; this.height = h; }
  get area() { return this.width * this.height; }
}
\`\`\`

### Descriptor form

\`\`\`javascript
Object.defineProperty(obj, 'id', {
  get() { return this._id; },
  set(v) { if (v < 0) throw new Error('Invalid'); this._id = v; },
});
\`\`\`

**Getter** — no args, runs on read. **Setter** — one arg, runs on assign.`,
      whyUse: "Computed fields. Encapsulation without _prefix convention. Vue/React computed property mental model.",
      whenToUse: "**Getter** derived values (area, fullName). **Setter** validation and side effects. **Avoid** expensive getters without caching.",
      steps: [
        { title: "Computed fullName", body: "get combines first + last." },
        { title: "Setter split", body: "Assign fullName parses string." },
        { title: "Class get area", body: "Read rect.area without ()." },
        { title: "Validation setter", body: "Reject negative age." },
        { title: "Performance note", body: "Heavy getter — cache or method instead." },
      ],
      example: `\`\`\`javascript
class CelsiusStore {
  constructor(c) { this._c = c; }
  get fahrenheit() { return this._c * 9/5 + 32; }
  set fahrenheit(f) { this._c = (f - 32) * 5/9; }
}
\`\`\``,
      realWorld: "DOM element offsetWidth (native getters). MobX/ Vue reactive properties. API client lazy token refresh.",
      commonMistakes: `1. **Infinite recursion** — get x() { return this.x }
2. **Setter without getter** — still works but read undefined
3. **Expensive getter in hot loop**
4. **Confusing getter with method** — no () but runs code`,
      tryIt: `User object with get bmi() from height/weight. Setter on age rejecting negatives.`,
      quiz: quiz5([
        q("Getter is invoked on…", ["Function call obj.get()", "Property read obj.x", "delete only", "import"], 1),
        q("Setter receives…", ["Zero args", "One argument — assigned value", "Callback", "Promise"], 1),
        q("get area() allows…", ["area() syntax required", "rect.area without parentheses", "Only in CSS", "Only static"], 1),
      ]),
    }
  ),

  "prototypal-inheritance": deep(
    38,
    "JavaScript inherits through prototypes — objects delegate to other objects. This lesson builds the mental model behind __proto__, Object.create, and how classes sit on top.",
    [
      "Explain [[Prototype]] chain and property lookup",
      "Create objects with Object.create(proto)",
      "Set prototype with Object.setPrototypeOf vs __proto__",
      "Describe difference between prototype property and [[Prototype]] link",
    ],
    {
      whatIs: `### [[Prototype]] chain

\`\`\`javascript
const animal = { eats: true };
const rabbit = { jumps: true };

Object.setPrototypeOf(rabbit, animal);

console.log(rabbit.eats); // true — found on animal
\`\`\`

Lookup: own property → [[Prototype]] → its prototype → … → null.

### Object.create

\`\`\`javascript
const person = Object.create(null); // no Object.prototype — pure dict
const child = Object.create({ greet() { return 'hi'; } });
child.greet(); // hi — delegated
\`\`\`

### __proto__ vs prototype

| | Meaning |
|---|---------|
| **obj.__proto__** | Link to parent object (getter/setter; legacy) |
| **Func.prototype** | Object used as [[Prototype]] for instances of Func |

\`\`\`javascript
function User(name) { this.name = name; }
User.prototype.sayHi = function() { return 'Hi ' + this.name; };
const u = new User('Ann');
u.sayHi(); // method on User.prototype
\`\`\``,
      whyUse: "Core JS OOP model. Read how classes desugar. Extend built-ins. Understand instanceof.",
      whenToUse: "**Object.create** for clean delegation. **Classes** for readable syntax. **Avoid** mutating Object.prototype.",
      steps: [
        { title: "Delegation demo", body: "Parent has method, child doesn't — still works." },
        { title: "Object.create", body: "Create with explicit proto." },
        { title: "Own vs inherited", body: "rabbit.hasOwnProperty('eats') → false." },
        { title: "Constructor + prototype", body: "new User gets User.prototype as [[Prototype]]." },
        { title: "Chain end", body: "null prototype — stop inheritance." },
      ],
      example: `\`\`\`javascript
const canWalk = { walk() { return 'walking'; } };
const canSwim = { swim() { return 'swimming'; } };

const duck = Object.create(canWalk);
Object.assign(duck, canSwim);
duck.walk(); duck.swim();
\`\`\``,
      realWorld: "All class methods live on prototype. Object.create for pure dictionaries. Library extension patterns.",
      commonMistakes: `1. **Confusing prototype property with [[Prototype]]**
2. **Modifying Object.prototype** — breaks all objects
3. **Deep inheritance chains** — hard to debug
4. **Using __proto__ in production** — prefer Object.getPrototypeOf`,
      tryIt: `Animal → Rabbit chain with eats/jumps. Object.create null dict without toString.`,
      quiz: quiz5([
        q("Property not on object is sought on…", ["CSS file", "[[Prototype]]", "GPU", "import map"], 1),
        q("Object.create(proto) sets…", ["CSS class", "New object's [[Prototype]]", "Array length", "fetch URL"], 1),
        q("User.prototype is used when…", ["Defining CSS", "new User() links instance to it", "Parsing JSON", "HTTP only"], 1),
      ]),
    }
  ),

  "function-prototype": deep(
    34,
    "Every function has a prototype property — but only functions used with new pass it to instances. This lesson clarifies F.prototype vs instance [[Prototype]] and method sharing.",
    [
      "Assign methods to Constructor.prototype",
      "Explain new sets instance [[Prototype]] to Constructor.prototype",
      "Replace vs mutate prototype object",
      "Use constructor property on prototype",
    ],
    {
      whatIs: `### The prototype property

\`\`\`javascript
function Rabbit(name) {
  this.name = name;
}

Rabbit.prototype.jump = function() {
  return this.name + ' jumps';
};

const r = new Rabbit('Fluffy');
r.jump(); // Fluffy jumps
\`\`\`

\`new Rabbit\`:
1. Empty object created
2. \`obj.__proto__ = Rabbit.prototype\` (internal)
3. Constructor runs with this = obj
4. Returns obj

### Shared methods

All instances share **one** jump function on prototype — memory efficient.

\`\`\`javascript
const a = new Rabbit('A');
const b = new Rabbit('B');
console.log(a.jump === b.jump); // true — same function object
\`\`\`

### constructor property

\`\`\`javascript
Rabbit.prototype.constructor === Rabbit; // default until overwritten
\`\`\`

Replacing entire prototype:

\`\`\`javascript
Rabbit.prototype = {
  constructor: Rabbit, // fix constructor or instanceof breaks subtly
  jump() { /* ... */ },
};
\`\`\``,
      whyUse: "Pre-class OOP. Understand class desugaring. Memory-efficient method sharing.",
      whenToUse: "**prototype methods** shared behavior. **Own properties in constructor** per-instance data. **Classes** modern syntax for same model.",
      steps: [
        { title: "Add method on prototype", body: "Not inside constructor — shared." },
        { title: "new links prototype", body: "Instance delegates to Rabbit.prototype." },
        { title: "Same method reference", body: "Two instances — strict equal jump." },
        { title: "Per-instance in constructor", body: "this.name = name in constructor." },
        { title: "Replace prototype object", body: "Reassign prototype — fix constructor." },
      ],
      example: `\`\`\`javascript
function Counter() {
  this.count = 0;
}
Counter.prototype.inc = function() { this.count++; };
Counter.prototype.reset = function() { this.count = 0; };
\`\`\``,
      realWorld: "Legacy JS libraries (pre-ES6). How Babel compiles classes. Performance: methods on prototype not recreated per instance.",
      commonMistakes: `1. **Methods inside constructor** — new function per instance
2. **Forgetting constructor after prototype replace**
3. **Arrow on prototype** — no dynamic this issues rare but no own this
4. **Confusing F.prototype with instance proto**`,
      tryIt: `Constructor Car with prototype start/stop. Verify two instances share start method.`,
      quiz: quiz5([
        q("Methods on Constructor.prototype are…", ["Per-instance copies", "Shared by all instances", "CSS only", "Deleted on new"], 1),
        q("new F() sets instance [[Prototype]] to…", ["F itself", "F.prototype", "Object", "null always"], 1),
        q("this.name in constructor creates…", ["Prototype method", "Own property per instance", "Global var", "CSS"], 1),
      ]),
    }
  ),

  "native-prototypes": deep(
    32,
    "Built-in types — Array, String, Function — have prototypes too. This lesson explains String.prototype, why primitives access methods, and the danger of modifying native prototypes.",
    [
      "Locate Array.prototype and String.prototype",
      "Explain boxing — temporary object wraps primitives for method access",
      "Use Object.getPrototypeOf on arrays and functions",
      "State why changing native prototypes is forbidden in teams",
    ],
    {
      whatIs: `### Native prototypes

\`\`\`javascript
const arr = [1, 2, 3];
console.log(arr.__proto__ === Array.prototype); // true

const s = 'hello';
s.toUpperCase(); // HELLO — via String.prototype
\`\`\`

Primitives don't have methods — engine briefly boxes:

\`\`\`javascript
// conceptual
const tmp = new String('hello');
tmp.toUpperCase();
// tmp discarded
\`\`\`

### Prototype chain to Object

\`\`\`javascript
const proto = Object.getPrototypeOf(Array.prototype);
console.log(proto === Object.prototype); // true
\`\`\`

### Don't patch natives

\`\`\`javascript
Array.prototype.myMethod = function() { /* ... */ }; // BAD in libraries
\`\`\`

Collides with other libraries, for...in pollution, future spec conflicts.`,
      whyUse: "Understand how .map, .slice work. Read spec and MDN. Polyfill history.",
      whenToUse: "**Read** native prototypes to learn APIs. **Extend** via wrapper functions or subclasses (Array subclass tricky). **Never** modify Object.prototype/Array.prototype in app code.",
      steps: [
        { title: "Array.prototype chain", body: "arr → Array.prototype → Object.prototype → null." },
        { title: "String method on primitive", body: "'hi'.slice(0,1) — boxing." },
        { title: "Function is object", body: "fn.__proto__ === Function.prototype." },
        { title: "Object.getPrototypeOf", body: "Preferred over __proto__." },
        { title: "Polyfill discussion", body: "Feature detect + add only if missing — namespaced." },
      ],
      example: `\`\`\`javascript
function last(arr) {
  return arr[arr.length - 1];
}
// Prefer utility over Array.prototype.last = ...
\`\`\``,
      realWorld: "MDN documents native methods. Babel polyfills core-js. Security: don't trust for...in on arrays if prototype polluted.",
      commonMistakes: `1. **Patching Array.prototype**
2. **Assuming primitive has own method**
3. **for...in on arrays** — lists enumerable keys including bad patches
4. **Subclassing Array** — broken length in some engines historically`,
      tryIt: `Trace prototype chain for [].slice. Explain 'a'.toUpperCase without mutating string.`,
      quiz: quiz5([
        q("'hello'.slice uses…", ["String.prototype via boxing", "Global slice", "CSS", "JSON"], 0),
        q("Modifying Array.prototype in app code is…", ["Best practice", "Risky — collisions", "Required", "HTML only"], 1),
        q("Array.prototype's parent is typically…", ["null", "Object.prototype", "Function only", "CSS"], 1),
      ]),
    }
  ),

  "prototype-methods": deep(
    34,
    "Object has powerful static methods for working with prototypes — getPrototypeOf, setPrototypeOf, isPrototypeOf, hasOwn. This lesson teaches safe introspection without __proto__.",
    [
      "Use Object.getPrototypeOf and Object.setPrototypeOf",
      "Check inheritance with obj instanceof Constructor",
      "Distinguish hasOwnProperty from inherited properties",
      "Iterate own keys with Object.keys vs for...in",
    ],
    {
      whatIs: `### Introspection

\`\`\`javascript
const animal = { eats: true };
const rabbit = Object.create(animal);
rabbit.jumps = true;

Object.getPrototypeOf(rabbit) === animal; // true
animal.isPrototypeOf(rabbit);           // true

rabbit.hasOwnProperty('jumps'); // true
rabbit.hasOwnProperty('eats');  // false — inherited
\`\`\`

### Object.keys vs for...in

\`\`\`javascript
Object.keys(rabbit);     // ['jumps'] — own enumerable
for (const k in rabbit) { /* jumps, eats if enumerable on chain */ }
\`\`\`

### setPrototypeOf — slow, use sparingly

\`\`\`javascript
const obj = {};
Object.setPrototypeOf(obj, animal);
\`\`\`

Prefer \`Object.create\` at creation time over mutating later.

### instanceof

\`\`\`javascript
[] instanceof Array;  // true
[] instanceof Object; // true — Array.prototype chain reaches Object
\`\`\``,
      whyUse: "Debug inheritance. Safe object iteration. Library type checks.",
      whenToUse: "**hasOwnProperty** filter inherited. **getPrototypeOf** debugging. **instanceof** type checks — know symbol.hasInstance override.",
      steps: [
        { title: "getPrototypeOf chain", body: "Walk until null." },
        { title: "hasOwn vs in", body: "'eats' in rabbit true; hasOwn false." },
        { title: "Object.keys own only", body: "Compare for...in output." },
        { title: "setPrototypeOf", body: "Mutate proto — performance note." },
        { title: "instanceof dual true", body: "[] instanceof Array and Object." },
      ],
      example: `\`\`\`javascript
function ownKeys(obj) {
  return Object.keys(obj).filter(k => obj.hasOwnProperty(k));
}
\`\`\``,
      realWorld: "Utility libraries checking plain objects. Serialization skipping inherited. Testing mock inheritance.",
      commonMistakes: `1. **for...in without hasOwn check on objects**
2. **obj.hasOwnProperty(key)** — use Object.hasOwn(obj, key) ES2022
3. **Frequent setPrototypeOf** — V8 deoptimizes
4. **instanceof across iframes** — false negatives`,
      tryIt: `Build walkPrototypes(obj) logging each level until null. Filter for...in to own keys only.`,
      quiz: quiz5([
        q("hasOwnProperty('eats') on rabbit with animal proto…", ["true if inherited", "false — not own", "always true", "CSS error"], 1),
        q("Object.keys returns…", ["Own enumerable string keys", "All inherited", "Symbols only", "CSS"], 0),
        q("Object.getPrototypeOf preferred over…", ["Object.create", "__proto__ in new code", "JSON.parse", "fetch"], 1),
      ]),
    }
  ),

  "class-inheritance": deep(
    36,
    "Class extends builds prototype chains with super for parent methods. This lesson covers extends, constructor super() requirement, and method override.",
    [
      "Extend a parent class with extends",
      "Call super() in child constructor before using this",
      "Override methods and call super.method()",
      "Understand extends sets up prototype chain like manual linking",
    ],
    {
      whatIs: `### Basic inheritance

\`\`\`javascript
class Animal {
  constructor(name) { this.name = name; }
  move() { return this.name + ' moves'; }
}

class Rabbit extends Animal {
  constructor(name, jumpsHigh) {
    super(name); // MUST before this in derived class
    this.jumpsHigh = jumpsHigh;
  }
  move() {
    return super.move() + ' by jumping';
  }
}

const r = new Rabbit('Fluffy', true);
\`\`\`

\`extends\`:
- Sets Rabbit.prototype [[Prototype]] to Animal.prototype
- Sets Rabbit itself [[Prototype]] to Animal (static inheritance)

### super in methods

\`super.move()\` calls parent prototype method with correct \`this\`.

### Without constructor in child

Default child constructor calls \`super(...args)\` automatically.`,
      whyUse: "Reuse and specialize behavior. Domain models. UI component hierarchies. TypeScript extends.",
      whenToUse: "**extends** is-a relationship. **Composition** has-a often simpler. **Mixins** for partial behavior (later lesson).",
      steps: [
        { title: "Parent Animal", body: "constructor + move." },
        { title: "Child extends", body: "super(name) first line." },
        { title: "Override move", body: "super.move() + extra." },
        { title: "instanceof chain", body: "r instanceof Rabbit && Animal." },
        { title: "Compare desugared prototypes", body: "Same as manual Object.setPrototypeOf." },
      ],
      example: `\`\`\`javascript
class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}
\`\`\``,
      realWorld: "Custom Error classes. React class components extend Component. ORM model hierarchies.",
      commonMistakes: `1. **Using this before super()** — ReferenceError in derived constructor
2. **Forgetting super() in child constructor** when child has constructor
3. **Arrow methods and super** — super only in methods with [[HomeObject]]
4. **Deep inheritance towers** — prefer composition`,
      tryIt: `Shape → Rectangle with area override calling super.description if parent has it.`,
      quiz: quiz5([
        q("In derived class constructor super() must run…", ["After this.name =", "Before using this", "Never", "Only static"], 1),
        q("super.move() calls…", ["Global move", "Parent class method with current this", "CSS", "JSON"], 1),
        q("extends sets up…", ["CSS import", "Prototype chain like manual linking", "HTTP only", "No prototypes"], 1),
      ]),
    }
  ),

  "static-properties-methods": deep(
    32,
    "Static members belong to the class itself — not instances. This lesson covers static methods, static fields, and when factory patterns use static.",
    [
      "Define static methods and properties on a class",
      "Call static members as ClassName.method()",
      "Explain static inheritance with extends",
      "Use static for factories and utility tied to type",
    ],
    {
      whatIs: `### Static syntax

\`\`\`javascript
class User {
  static role = 'user';
  static createGuest() {
    return new User('guest');
  }
  constructor(name) { this.name = name; }
}

console.log(User.role);        // 'user'
const g = User.createGuest();  // factory
\`\`\`

Statics live on **constructor function** — \`User\`, not \`User.prototype\`.

### Inheritance

\`\`\`javascript
class Admin extends User {
  static role = 'admin';
}
Admin.createGuest(); // inherited static unless shadowed
\`\`\`

### vs instance method

\`\`\`javascript
user.createGuest(); // TypeError — not on instance
\`\`\`

Use static when operation relates to **class as a whole** — parsing, factories, counters.`,
      whyUse: "Factory methods. Type-level utilities. Constants scoped to class.",
      whenToUse: "**static** factories, fromJSON, counters. **Instance** anything needing this.name per object.",
      steps: [
        { title: "static field", body: "ClassName.prop — not on instance." },
        { title: "static factory", body: "User.fromId(id) returns new User." },
        { title: "Call on class", body: "Not on instance — TypeError demo." },
        { title: "Inherited static", body: "Child sees parent static unless overridden." },
        { title: "Private static", body: "static #secret for class-only." },
      ],
      example: `\`\`\`javascript
class Temperature {
  static fromCelsius(c) { return new Temperature(c, 'C'); }
  static fromFahrenheit(f) { return new Temperature((f-32)*5/9, 'C'); }
  constructor(value, unit) { this.value = value; this.unit = unit; }
}
\`\`\``,
      realWorld: "React.createElement historically. Promise.resolve. Date.now. ORM Model.findAll.",
      commonMistakes: `1. **Calling static on instance**
2. **Using static for state that should be per-instance**
3. **Expecting this in static** — this is class constructor
4. **Confusing with prototype methods**`,
      tryIt: `class IdGenerator with static next() incrementing counter. Color.fromHex('#ff0000') factory.`,
      quiz: quiz5([
        q("Static method is called as…", ["instance.method()", "Class.method()", "import only", "CSS"], 1),
        q("Static properties live on…", ["Each instance", "Constructor/class object", "prototype only", "window"], 1),
        q("Factory method pattern often uses…", ["static create()", "constructor only", "CSS", "delete"], 0),
      ]),
    }
  ),

  "private-protected-properties": deep(
    34,
    "ES2022 private fields (#name) enforce true encapsulation. Protected is a TypeScript convention — this lesson covers # private, weak _ convention, and tradeoffs.",
    [
      "Declare private fields with # syntax inside class",
      "Access #fields only inside class body",
      "Compare # private to _underscore convention",
      "Know protected exists in TypeScript not native JS",
    ],
    {
      whatIs: `### Private fields (#)

\`\`\`javascript
class BankAccount {
  #balance = 0;
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }
  getBalance() { return this.#balance; }
}

const acc = new BankAccount();
acc.#balance; // SyntaxError — outside access illegal
\`\`\`

\`#\` names are **hard private** — enforced by engine, not convention.

### Weak convention

\`\`\`javascript
class User {
  constructor() { this._password = 'secret'; } // still accessible!
}
\`\`\`

Underscore means "please don't touch" — not enforced.

### TypeScript protected

\`\`\`typescript
class Base { protected id = 1; }
class Child extends Base { log() { console.log(this.id); } }
\`\`\`

Compiles away — runtime has no protected.

### Private methods

\`\`\`javascript
class Worker {
  #compute() { return 42; }
  run() { return this.#compute(); }
}
\`\`\``,
      whyUse: "True encapsulation in libraries. Prevent external tampering. Clear public API surface.",
      whenToUse: "**# private** internal state helpers. **Public methods** API. **_ convention** quick team agreement without #.",
      steps: [
        { title: "Declare #balance", body: "Only methods inside class access." },
        { title: "Outside SyntaxError", body: "acc.#balance fails parse/access." },
        { title: "_ vs #", body: "Underscore still readable from outside." },
        { title: "Private method", body: "#validate() called from public method." },
        { title: "TS protected note", body: "Compile-time only — know if using TS." },
      ],
      example: `\`\`\`javascript
class Counter {
  #value = 0;
  inc() { this.#value++; }
  get value() { return this.#value; }
}
\`\`\``,
      realWorld: "Modern npm packages use # for internals. React doesn't use # in user code. TS protected in Angular/Nest services.",
      commonMistakes: `1. **# in object literal** — only classes
2. **Private name must be declared in class body**
3. **Subclass accessing parent #field** — not allowed
4. **Thinking _ is private** — it's not`,
      tryIt: `Stack class with #items array, push/pop public, no external #items access.`,
      quiz: quiz5([
        q("# private field outside class…", ["Works fine", "SyntaxError / illegal access", "Returns undefined only", "CSS"], 1),
        q("_underscore convention is…", ["Engine enforced", "Team convention only", "HTML attribute", "SQL"], 1),
        q("protected in TypeScript at runtime…", ["Enforced by JS engine", "Not enforced — compile-time", "Same as #", "HTTP"], 1),
      ]),
    }
  ),

  "extending-built-in-classes": deep(
    34,
    "You can extend Array, Error, and other natives — but built-ins have quirks. This lesson covers extending Error, Array subclass issues, and tagged template use cases.",
    [
      "Extend native Error with custom properties",
      "Understand why Array subclassing needed species/slice care",
      "Use super in extended native constructors",
      "Recognize when composition beats extending Array",
    ],
    {
      whatIs: `### Extending Error — recommended pattern

\`\`\`javascript
class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}
\`\`\`

Set \`name\` for correct stack traces. Some engines need \`Error.captureStackTrace\` in Node.

### Extending Array

\`\`\`javascript
class PowerArray extends Array {
  isEmpty() { return this.length === 0; }
}

const arr = new PowerArray(1, 2);
console.log(arr.isEmpty()); // false
console.log(arr instanceof PowerArray); // true
\`\`\`

Methods like \`filter\` return plain Array unless you override \`static get [Symbol.species]() { return PowerArray; }\`.

### Built-in internals

Native constructors do extra setup — always call \`super(...)\` with correct args.`,
      whyUse: "Custom errors with metadata. Specialized collections. Framework hooks on Error types.",
      whenToUse: "**Extend Error** for typed failures. **Extend Array** rarely — often wrap instead. **Extend Map/Set** similar species caveats.",
      steps: [
        { title: "HttpError extends Error", body: "super(message), this.status." },
        { title: "Catch typed error", body: "if (e instanceof HttpError) handle status." },
        { title: "PowerArray isEmpty", body: "Custom method on array subclass." },
        { title: "Symbol.species", body: "filter returns subclass when overridden." },
        { title: "Composition alt", body: "class List { constructor() { this.items = []; } }" },
      ],
      example: `\`\`\`javascript
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}
\`\`\``,
      realWorld: "Node.js SystemError patterns. GraphQL error extensions. Rare Array subclass in data libs.",
      commonMistakes: `1. **Forgetting to set name on custom Error**
2. **Array subclass map/filter losing type**
3. **Not calling super in native extend**
4. **Extending Date** — especially painful; avoid`,
      tryIt: `ValidationError with field property. Catch and branch on instanceof.`,
      quiz: quiz5([
        q("Custom Error should call…", ["super(message)", "JSON.parse", "eval", "import"], 0),
        q("Array subclass filter may return plain Array unless…", ["CSS changed", "Symbol.species configured", "strict off", "async"], 1),
        q("HttpError status property typical use…", ["CSS color", "HTTP status code on error", "Array index", "GPU"], 1),
      ]),
    }
  ),

  "instanceof": deep(
    30,
    "instanceof checks whether an object's prototype chain includes a constructor's prototype. This lesson explains the mechanism, cross-realm limits, and Symbol.hasInstance.",
    [
      "Explain how obj instanceof Constructor works",
      "Demonstrate chain checks for subclasses",
      "Recognize iframe/realm false negatives",
      "Override with static Symbol.hasInstance",
    ],
    {
      whatIs: `### Mechanism

\`\`\`javascript
function Rabbit() {}
const r = new Rabbit();
r instanceof Rabbit; // true — Rabbit.prototype in chain

[] instanceof Array;  // true
[] instanceof Object; // true
\`\`\`

Roughly: \`Constructor.prototype\` appears somewhere in \`obj\`'s [[Prototype]] chain.

### Primitives

\`\`\`javascript
'hello' instanceof String; // false — primitive not object
new String('hello') instanceof String; // true — avoid wrapper objects
\`\`\`

### Cross-realm

Arrays from another iframe have different Array constructor — \`instanceof Array\` may be **false**. Use \`Array.isArray(arr)\` instead.

### Custom behavior

\`\`\`javascript
class Even {
  static [Symbol.hasInstance](num) {
    return typeof num === 'number' && num % 2 === 0;
  }
}
10 instanceof Even; // true
\`\`\``,
      whyUse: "Type branching in error handling. Polymorphic APIs. Understanding class checks.",
      whenToUse: "**instanceof** custom classes. **Array.isArray** for arrays. **typeof** primitives. **Duck typing** for cross-realm.",
      steps: [
        { title: "Basic instanceof", body: "new Rabbit instanceof Rabbit." },
        { title: "Subclass chain", body: "child instanceof Parent too." },
        { title: "Primitive false", body: "5 instanceof Number — false." },
        { title: "Array.isArray", body: "Prefer over instanceof for arrays." },
        { title: "Symbol.hasInstance", body: "Custom instanceof logic." },
      ],
      example: `\`\`\`javascript
function handleError(err) {
  if (err instanceof TypeError) return 'type';
  if (err instanceof HttpError) return 'http ' + err.status;
  return 'unknown';
}
\`\`\``,
      realWorld: "Express error middleware type checks. DOM Node checks in browsers. Library export type guards.",
      commonMistakes: `1. **instanceof for arrays cross-frame**
2. **Wrapper objects new String**
3. **Null prototype objects instanceof Object** — can be false
4. **Relying on instanceof for plain object** — use Object.prototype.toString or duck check`,
      tryIt: `Custom class with Symbol.hasInstance for positive numbers. Compare [] instanceof Array vs Array.isArray.`,
      quiz: quiz5([
        q("instanceof checks…", ["CSS class", "Prototype chain includes Constructor.prototype", "typeof only", "JSON schema"], 1),
        q("[] instanceof Array in same realm…", ["false always", "true", "SyntaxError", "null"], 1),
        q("Cross-iframe array check prefer…", ["instanceof only", "Array.isArray", "eval", "innerHTML"], 1),
      ]),
    }
  ),

  "mixins": deep(
    32,
    "Mixins copy methods from multiple sources onto a class — JavaScript has no multiple inheritance, but Object.assign and helper functions simulate shared behavior.",
    [
      "Define mixin as object of methods applied to class prototype",
      "Use Object.assign on prototype for method copy",
      "Compare mixins to composition and multiple inheritance",
      "Apply mixin pattern without name collisions",
    ],
    {
      whatIs: `### Simple mixin

\`\`\`javascript
const canEat = {
  eat(food) { return this.name + ' eats ' + food; },
};

const canWalk = {
  walk() { return this.name + ' walks'; },
};

class User {
  constructor(name) { this.name = name; }
}

Object.assign(User.prototype, canEat, canWalk);

const u = new User('Ann');
u.eat('apple'); u.walk();
\`\`\`

### Mixin function pattern

\`\`\`javascript
const eventMixin = (Base) => class extends Base {
  on(type, handler) { /* ... */ }
  emit(type, data) { /* ... */ }
};
\`\`\`

Higher-order class pattern — related to decorators.

### Collisions

Later mixin overwrites same-named method — order matters.`,
      whyUse: "Share cross-cutting behavior (logging, events). Avoid deep inheritance trees.",
      whenToUse: "**Mixin** several orthogonal behaviors. **extends** clear is-a. **Composition** delegate to helper objects often clearest.",
      steps: [
        { title: "Object.assign prototype", body: "Copy methods onto class." },
        { title: "Method collision", body: "Two mixins same name — last wins." },
        { title: "Composition alt", body: "this.logger = createLogger()." },
        { title: "Functional mixin", body: "Higher-order class extends Base." },
        { title: "Bound this", body: "Mixin methods use instance this correctly." },
      ],
      example: `\`\`\`javascript
const timestampMixin = {
  touched() { this.updatedAt = Date.now(); },
};
Object.assign(Document.prototype, timestampMixin);
\`\`\``,
      realWorld: "Backbone.extend mixins. Ruby-style concerns in Rails-inspired JS. Cross-cutting analytics on models.",
      commonMistakes: `1. **Method name collisions silent overwrite**
2. **Mixin needing constructor state** — must init in class
3. **Over-mixin instead of composition**
4. **Copying getters wrong** — use Object.getOwnPropertyDescriptors`,
      tryIt: `Apply canLog and canSave mixins to class Model. Demonstrate collision with two log methods.`,
      quiz: quiz5([
        q("Mixin typically copies methods to…", ["CSS file", "Class prototype", "Global window only", "JSON"], 1),
        q("JS multiple class inheritance…", ["extends A, B native", "Not native — mixins simulate", "HTML only", "Automatic"], 1),
        q("Method collision in mixins…", ["Ignored", "Later mixin often wins", "Throws always", "Deletes class"], 1),
      ]),
    }
  ),

  "custom-errors": deep(
    32,
    "Custom Error subclasses carry domain context — status codes, field names, error codes — while preserving stack traces and catch semantics.",
    [
      "Extend Error with custom name and properties",
      "Throw and catch typed custom errors",
      "Preserve stack with super(message) and this.name",
      "Aggregate errors with AggregateError (ES2021)",
    ],
    {
      whatIs: `### Custom error class

\`\`\`javascript
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

throw new ValidationError('email', 'Invalid format');
\`\`\`

**name** appears in stack and logs. **message** human-readable.

### Catching by type

\`\`\`javascript
try {
  validate(user);
} catch (err) {
  if (err instanceof ValidationError) {
    showFieldError(err.field, err.message);
  } else throw err;
}
\`\`\`

### AggregateError

\`\`\`javascript
throw new AggregateError(
  [new Error('a'), new Error('b')],
  'Multiple failures'
);
\`\`\`

Promise.any rejection uses AggregateError.`,
      whyUse: "API error handling. User-facing field errors. Monitoring categorization.",
      whenToUse: "**Custom Error** domain failures. **Generic Error** internal unexpected. **Re-throw** after logging what you can't handle.",
      steps: [
        { title: "ValidationError class", body: "field + message + name." },
        { title: "throw and catch", body: "instanceof branch UI." },
        { title: "Stack trace", body: "console.log(err.stack) includes name." },
        { title: "Wrap lower error", body: "cause property ES2022: new Error('wrap', { cause: err })." },
        { title: "AggregateError", body: "Bundle multiple validation failures." },
      ],
      example: `\`\`\`javascript
class NotFoundError extends Error {
  constructor(resource, id) {
    super(\`\${resource} \${id} not found\`);
    this.name = 'NotFoundError';
    this.status = 404;
  }
}
\`\`\``,
      realWorld: "HTTP 4xx/5xx mapping in APIs. Zod/Yup validation wrappers. Node.js SystemError codes.",
      commonMistakes: `1. **Forgetting this.name**
2. **Throwing strings** — lose stack
3. **Catching all and swallowing**
4. **Too many error types** — hard to maintain`,
      tryIt: `NotFoundError with status 404. Catch and map to HTTP response object.`,
      quiz: quiz5([
        q("Custom Error should set…", ["this.name for identification", "Only CSS", "innerHTML", "eval"], 0),
        q("throw 'string' vs throw new Error…", ["Same stack", "Error has stack trace", "Error illegal", "String better"], 1),
        q("err instanceof ValidationError useful for…", ["CSS color", "Branching handler logic", "GPU", "JSON only"], 1),
      ]),
    }
  ),

  "promise-error-handling": deep(
    34,
    "Promise errors flow through .catch and reject — or become unhandled rejections. This lesson covers rejection propagation, try/catch with async/await, and finally.",
    [
      "Reject promises and handle with .catch",
      "Propagate errors through .then chains",
      "Use try/catch with async/await",
      "Understand unhandledrejection and always handle errors",
    ],
    {
      whatIs: `### Rejection paths

\`\`\`javascript
Promise.reject(new Error('fail'))
  .catch(err => console.error(err.message));

Promise.resolve()
  .then(() => { throw new Error('oops'); })
  .catch(err => console.error(err.message));
\`\`\`

Throw inside .then → rejected promise.

### Chain propagation

\`\`\`javascript
fetch('/api')
  .then(r => r.json())
  .then(data => process(data)) // throw here
  .catch(err => showToast(err.message)); // one catch for chain
\`\`\`

### async/await

\`\`\`javascript
async function load() {
  try {
    const res = await fetch('/api');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}
\`\`\`

### finally

\`\`\`javascript
promise
  .then(handle)
  .catch(handleErr)
  .finally(() => hideSpinner()); // always
\`\`\`

Unhandled rejection: no .catch — browser/Node logs error.`,
      whyUse: "Reliable async error UX. Prevent silent failures. Spinner cleanup in finally.",
      whenToUse: "**.catch** end of chain. **try/catch** async functions. **finally** cleanup regardless. **Don't** empty catch.",
      steps: [
        { title: "Promise.reject catch", body: "Log error message." },
        { title: "throw in then", body: "Caught by following catch." },
        { title: "async try/catch", body: "await fetch with !res.ok throw." },
        { title: "finally spinner", body: "Hide loading in finally." },
        { title: "Unhandled demo", body: "Missing catch — console rejection." },
      ],
      example: `\`\`\`javascript
async function safeJson(res) {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(\`HTTP \${res.status}: \${body}\`);
  }
  return res.json();
}
\`\`\``,
      realWorld: "fetch error handling in SPAs. Express async wrapper. Global unhandledrejection listener in production.",
      commonMistakes: `1. **Forgetting catch on chain**
2. **catch returns undefined — next then runs**
3. **Mixing throw and reject incorrectly**
4. **Empty catch hiding production bugs**`,
      tryIt: `fetch wrapper throwing on !ok. async loadUser with try/catch/finally hiding spinner.`,
      quiz: quiz5([
        q("throw inside .then makes promise…", ["Fulfilled", "Rejected", "Pending forever", "CSS"], 1),
        q("finally runs…", ["Only on success", "On success and failure", "Never", "Before try"], 1),
        q("Unhandled rejection means…", ["No .catch handler attached", "Success", "Strict mode", "HTML parsed"], 0),
      ]),
    }
  ),

  "promise-api": deep(
    36,
    "Static Promise methods orchestrate multiple async operations — Promise.all, allSettled, race, any. This lesson teaches when each combinator fits.",
    [
      "Run parallel tasks with Promise.all",
      "Use Promise.allSettled for partial failure tolerance",
      "Understand Promise.race and Promise.any semantics",
      "Know Promise.resolve and Promise.reject shortcuts",
    ],
    {
      whatIs: `### Promise.all — all or nothing

\`\`\`javascript
const [user, posts] = await Promise.all([
  fetchUser(),
  fetchPosts(),
]);
// One rejection → entire all rejects
\`\`\`

### Promise.allSettled — never rejects

\`\`\`javascript
const results = await Promise.allSettled([
  fetch('/a'), fetch('/b'),
]);
// [{ status: 'fulfilled', value }, { status: 'rejected', reason }]
\`\`\`

### Promise.race — first settled wins

\`\`\`javascript
const winner = await Promise.race([
  fetch('/fast'),
  timeout(5000),
]);
\`\`\`

First fulfill **or** reject ends race.

### Promise.any — first success

\`\`\`javascript
await Promise.any([tryMirror1(), tryMirror2()]);
// Rejects AggregateError if all fail
\`\`\`

### Shortcuts

\`\`\`javascript
Promise.resolve(42);
Promise.reject(new Error('nope'));
\`\`\``,
      whyUse: "Parallel API calls. Timeout patterns. Batch uploads with partial success reporting.",
      whenToUse: "**all** dependent parallel success. **allSettled** report cards. **race** timeout. **any** redundant mirrors.",
      steps: [
        { title: "Promise.all parallel", body: "Two delays — total time max not sum." },
        { title: "all rejects on one fail", body: "See entire rejection." },
        { title: "allSettled inspect", body: "Map status fulfilled/rejected." },
        { title: "race with timeout", body: "Slow fetch loses to timer." },
        { title: "any first success", body: "One resolving enough." },
      ],
      example: `\`\`\`javascript
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, rej) =>
      setTimeout(() => rej(new Error('Timeout')), ms)
    ),
  ]);
}
\`\`\``,
      realWorld: "Dashboard loading N widgets. CDN mirror fallback. Batch user import rows with allSettled.",
      commonMistakes: `1. **Promise.all when partial OK needed** — use allSettled
2. **race for first success only** — use any
3. **Not handling AggregateError from any**
4. **Sequential await in loop** — slow; batch with all`,
      tryIt: `Promise.allSettled on 3 fetches (one fails). withTimeout helper on slow promise.`,
      quiz: quiz5([
        q("Promise.all on one rejection…", ["Ignores it", "Rejects entire all", "Returns null", "Retries"], 1),
        q("Promise.allSettled…", ["Never rejects with all results", "Same as all", "CSS only", "Sync only"], 0),
        q("Promise.race ends when…", ["All complete", "First settle fulfill or reject", "Never", "Microtask only"], 1),
      ]),
    }
  ),

  "promisification": deep(
    32,
    "Promisification wraps callback-style APIs in Promises — the bridge from Node callbacks to async/await. This lesson builds a generic promisify and discusses official util.promisify.",
    [
      "Wrap callback API in new Promise",
      "Implement promisify(fn) for error-first callbacks",
      "Use Node util.promisify for fs.readFile etc.",
      "Preserve this binding when promisifying methods",
    ],
    {
      whatIs: `### Manual wrap

\`\`\`javascript
function readFilePromise(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}
\`\`\`

### Generic promisify

\`\`\`javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

const readFile = promisify(fs.readFile);
\`\`\`

Error-first callback: \`(err, result) =>\`.

### Node built-in

\`\`\`javascript
const { promisify } = require('util');
const readFile = promisify(fs.readFile);
await readFile('file.txt', 'utf8');
\`\`\`

Modern Node often ships \`fs.promises\` directly.`,
      whyUse: "async/await legacy Node code. Consistent error handling. Library modernization.",
      whenToUse: "**promisify** error-first callbacks. **Native Promise API** when available (fs.promises). **Don't** promisify non-error-first APIs blindly.",
      steps: [
        { title: "Manual Promise wrap", body: "readFile callback → resolve/reject." },
        { title: "Generic promisify", body: "Append callback automatically." },
        { title: "await result", body: "const data = await readFile(path)." },
        { title: "this binding", body: "fn.call(this, ...) for methods." },
        { title: "fs.promises", body: "Prefer built-in promise API when exists." },
      ],
      example: `\`\`\`javascript
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
// promisify style for callback: (cb) => cb(null, done)
\`\`\``,
      realWorld: "Migrating Express callbacks to async handlers. Bluebird promisify history. Node fs/pipeline promisified.",
      commonMistakes: `1. **Wrong callback convention** — not error-first
2. **Double callback invocation** — unpredictable Promise
3. **Losing this on methods**
4. **Promisifying already-promise API**`,
      tryIt: `promisify simulated loadData(err, data). Await success and catch error paths.`,
      quiz: quiz5([
        q("Node promisify expects callback…", ["(result only)", "(err, result) error-first", "(err only)", "No callback"], 1),
        q("Promisify wraps…", ["CSS", "Callback API in Promise", "HTML", "GPU"], 1),
        q("Modern Node fs often provides…", ["fs.promises direct", "Only callbacks", "No async", "eval"], 0),
      ]),
    }
  ),

  "microtasks": deep(
    36,
    "Microtasks — Promise callbacks, queueMicrotask, MutationObserver — run before the next macrotask. This lesson goes deeper than the event loop intro on scheduling and starvation.",
    [
      "Define microtasks vs macrotasks (tasks)",
      "Schedule with queueMicrotask and Promise.resolve().then",
      "Predict interleaving with setTimeout and await",
      "Recognize microtask starvation risks",
    ],
    {
      whatIs: `### Microtask queue

Sources:
- \`Promise.then/catch/finally\`
- \`queueMicrotask(fn)\`
- \`await\` (continuations are microtasks)
- \`MutationObserver\` callbacks

\`\`\`javascript
console.log('sync');

queueMicrotask(() => console.log('micro'));

setTimeout(() => console.log('macro'), 0);

Promise.resolve().then(() => console.log('promise'));

console.log('sync end');
// sync, sync end, micro, promise, macro
\`\`\`

### Event loop rule

After current sync stack empties:
1. **Drain microtask queue completely** (new microtasks from microtasks run too)
2. **One macrotask** (setTimeout, I/O, click)
3. Repeat — render may occur between macrotasks

### await

\`\`\`javascript
async function f() {
  console.log(1);
  await null;
  console.log(2); // microtask continuation
}
f();
console.log(3);
// 1, 3, 2
\`\`\`

### Starvation

Infinite \`queueMicrotask\` loop blocks setTimeout and UI updates.`,
      whyUse: "Predict async ordering. Debug subtle bugs. Understand React 18 batching context.",
      whenToUse: "**queueMicrotask** defer after current sync before paint. **setTimeout** yield to browser between chunks. **Never** infinite microtask chains.",
      steps: [
        { title: "Order experiment", body: "sync → micro → macro." },
        { title: "await continuation", body: "Code after await is microtask." },
        { title: "Nested Promise.then", body: "All microtasks before next timeout." },
        { title: "queueMicrotask", body: "Explicit micro scheduling." },
        { title: "Starvation warning", body: "Recursive queueMicrotask blocks UI." },
      ],
      example: `\`\`\`javascript
async function batch() {
  const a = await Promise.resolve(1);
  const b = await Promise.resolve(2);
  return a + b; // each await yields microtasks
}
\`\`\``,
      realWorld: "Vue/nextTick microtask. Promise polyfill queue. Performance: chunk work across macrotasks.",
      commonMistakes: `1. **Thinking await is sync after resolve**
2. **Microtask infinite loop**
3. **Assuming setTimeout(0) before Promise**
4. **Confusing requestAnimationFrame with microtasks** — rAF before paint, different queue`,
      tryIt: `Write 8-line script mixing log, await, Promise, setTimeout — predict then verify order.`,
      quiz: quiz5([
        q("Microtasks run before next macrotask…", ["False", "True — drain micro queue first", "Random", "Never"], 1),
        q("Code after await runs as…", ["Sync immediately", "Microtask continuation", "Macrotask only", "CSS"], 1),
        q("queueMicrotask schedules…", ["setTimeout", "Microtask", "Script tag", "GPU render only"], 1),
      ]),
    }
  ),

  "generators": deep(
    38,
    "Generators are pausable functions with yield — they produce iterators for lazy sequences and custom iteration protocols.",
    [
      "Declare function* generator and call with next()",
      "Yield values and receive next(arg) back",
      "Use for...of to iterate generators",
      "Build lazy infinite sequences with generators",
    ],
    {
      whatIs: `### Syntax

\`\`\`javascript
function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const gen = idGenerator();
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: false }
\`\`\`

Generators return **iterators** — objects with \`next()\` returning \`{ value, done }\`.

### yield receives input

\`\`\`javascript
function* dialog() {
  const name = yield 'What is your name?';
  yield 'Hello, ' + name;
}
const g = dialog();
g.next();           // { value: 'What is your name?', done: false }
g.next('Alice');    // passes 'Alice' into yield
\`\`\`

### for...of

\`\`\`javascript
function* range(n) {
  for (let i = 0; i < n; i++) yield i;
}
for (const x of range(3)) console.log(x); // 0,1,2
\`\`\`

### return and throw

\`gen.return(val)\` finishes. \`gen.throw(err)\` injects error at yield.`,
      whyUse: "Lazy sequences. Custom iterators without boilerplate. Coroutine-style before async/await.",
      whenToUse: "**Generators** infinite/lazy data, custom iteration. **async/await** most async today. **Iterators** protocol interop.",
      steps: [
        { title: "Basic yield", body: "next() twice — values and done:false." },
        { title: "yield receives", body: "next(arg) passes into yield." },
        { title: "for...of range", body: "Iterate generator." },
        { title: "Infinite id", body: "while true yield — lazy not infinite loop sync." },
        { title: "Compare async", body: "async replaces most coroutine use cases." },
      ],
      example: `\`\`\`javascript
function* fibonacci() {
  let a = 0, b = 1;
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}
\`\`\``,
      realWorld: "Redux-saga uses generators. Python-style iterators in data pipelines. ID generators in games.",
      commonMistakes: `1. **Calling generator without ()** — function* idGenerator vs idGenerator()
2. **Forgetting done:true ends iteration**
3. **Using generators for simple async** — use async/await
4. **Not closing infinite generators** — memory if holding references`,
      tryIt: `range(start, end) generator. Pass value into yield in Q&A style generator.`,
      quiz: quiz5([
        q("Generator function syntax is…", ["function*", "async function only", "class*", "CSS"], 0),
        q("gen.next() returns…", ["{ value, done }", "Promise only", "Array", "CSS rule"], 0),
        q("yield in generator…", ["Pauses and produces value", "Ends program", "CSS only", "Deletes object"], 0),
      ]),
    }
  ),
};
