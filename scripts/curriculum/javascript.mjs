import { js } from "./javascript-builder.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { JAVASCRIPT_GENERATED } from "./deep-content/generated/javascript.mjs";
import { HAND_DEEP } from "./js-deep-overrides.mjs";

/** Aligned with https://javascript.info/ + https://roadmap.sh/javascript */
const TOPICS = [
  // ═══ PART 1: THE JAVASCRIPT LANGUAGE ═══
  // Introduction (roadmap.sh: Intro to JavaScript)
  ["intro-to-javascript", "An Introduction to JavaScript", "base", 1, { definition: "JavaScript is the programming language of the web. It runs in browsers and on servers (Node.js).", code: "console.log('JavaScript powers the web!');\n// JS can change HTML, handle clicks, fetch data, and more" }],
  ["history-of-javascript", "History of JavaScript", "base", 1, { definition: "Created by Brendan Eich in 1995 for Netscape. Evolved from ES1 to ES2024+ via TC39 committee.", code: "// 1995: LiveScript → JavaScript\n// 2009: ES5 — JSON, strict mode\n// 2015: ES6/ES2015 — let, const, classes, modules\n// 2016+: yearly ES releases\nconsole.log('ECMAScript = the spec, JavaScript = the language');" }],
  ["javascript-versions", "JavaScript Versions (ECMAScript)", "base", 1, { definition: "ECMAScript is the official spec. Browsers implement it. Check caniuse.com for feature support.", code: "// ES2015 = ES6 (classes, arrow functions, modules)\n// ES2020 (optional chaining ?., nullish ??)\n// ES2022 (top-level await, class fields)\nconsole.log('Use Babel or modern browsers for new syntax');" }],
  ["how-to-run-javascript", "How to Run JavaScript", "base", 1, { definition: "Browser: <script> tag or DevTools Console. Node.js: node file.js. Online: Sandpack, CodePen.", code: "// 1. Browser Console (F12)\n// 2. HTML: <script>console.log('hi')</script>\n// 3. Node.js: node app.js\nconsole.log('This runs in browser or Node');" }],
  ["manuals-and-specs", "Manuals and Specifications", "base", 1, { definition: "MDN Web Docs and ECMAScript specs are the official references.", code: "// MDN: developer.mozilla.org\n// Spec: tc39.es/ecma262/\nconsole.log('Always check MDN when unsure');" }],
  ["code-editors-js", "Code Editors for JavaScript", "base", 1, { definition: "VS Code is the standard editor. Use ESLint, Prettier, and Live Server extensions." }],
  ["developer-console", "Developer Console", "base", 1, { definition: "F12 opens DevTools Console. Run JS, see errors, debug everything.", code: "console.log('Hello from Console');\nconsole.warn('Warning');\nconsole.error('Error example');" }],

  // Fundamentals
  ["hello-world", "Hello, World!", "base", 1, { code: "console.log('Hello, world!');", html: "<h1 id='greeting'></h1>", js: "document.getElementById('greeting').textContent = 'Hello, world!';" }],
  ["code-structure", "Code Structure", "base", 1, { code: "// Single-line comment\n/* Multi-line\n   comment */\nconsole.log('Statements end with semicolons');" }],
  ["use-strict", "The Modern Mode: use strict", "base", 1, { code: "'use strict';\n// Prevents common mistakes\n// x = 10; // ERROR in strict mode without declaration\nlet x = 10;" }],
  ["variables", "Variables: let, const, var", "base", 1, { code: "let age = 25;\nconst name = 'Alice';\n// var is old — avoid it\nage = 26;\nconsole.log(name, age);" }],
  ["variable-naming-rules", "Rules for Naming Variables", "base", 1, { definition: "camelCase for variables/functions. UPPER_SNAKE for constants. No reserved words. Start with letter, _, or $.", code: "const MAX_RETRIES = 3;   // constant\nlet userName = 'Alice';    // camelCase\nlet _private = 1;          // underscore OK\n// let 2bad = 1;           // ERROR: can't start with number\nconsole.log(userName, MAX_RETRIES);" }],
  ["hoisting", "Hoisting", "base", 1, { definition: "var and function declarations are hoisted to top of scope. let/const are in temporal dead zone until declared.", code: "console.log(x); // undefined (var hoisted)\nvar x = 5;\n// console.log(y); // ReferenceError — let not hoisted like var\nlet y = 10;\nhello(); // works — function hoisted\nfunction hello() { console.log('hoisted!'); }" }],
  ["variable-scopes", "Variable Scopes", "base", 1, { definition: "Block scope (let/const): inside { }. Function scope (var): entire function. Global: window/globalThis.", code: "let global = 'global';\nif (true) {\n  let block = 'block scope';\n  var fnScoped = 'function scope leaks';\n}\n// console.log(block); // ERROR\nconsole.log(fnScoped); // works — var leaks\nconsole.log(global);" }],
  ["data-types", "Data Types", "base", 1, { code: "let str = 'text';\nlet num = 42;\nlet bool = true;\nlet nothing = null;\nlet notDefined = undefined;\nconsole.log(typeof str, typeof num);" }],
  ["alert-prompt-confirm", "Interaction: alert, prompt, confirm", "base", 1, { code: "// alert('Hello!');\n// const name = prompt('Your name?');\n// const ok = confirm('Continue?');\nconsole.log('Uncomment in browser to try alert/prompt/confirm');" }],
  ["type-conversions", "Type Conversions", "base", 1, { code: "console.log(Number('42'));    // 42\nconsole.log(String(42));    // '42'\nconsole.log(Boolean(0));    // false\nconsole.log(Boolean('hi')); // true" }],
  ["coercion-vs-conversion", "Type Coercion vs Conversion", "base", 1, { definition: "Conversion = you explicitly change type. Coercion = JS auto-converts (e.g. '5' + 1 → '51').", code: "// Implicit coercion\nconsole.log('5' + 1);      // '51' string\nconsole.log('5' - 1);      // 4 number\n// Explicit conversion\nconsole.log(Number('42')); // 42\nconsole.log(String(42));   // '42'" }],
  ["operators-maths", "Basic Operators & Maths", "base", 1, { code: "let a = 10, b = 3;\nconsole.log(a + b, a - b, a * b, a / b, a % b);\nconsole.log(2 ** 10); // 1024" }],
  ["assignment-operators", "Assignment Operators", "base", 1, { code: "let x = 10;\nx += 5;  // 15\nx -= 3;  // 12\nx *= 2;  // 24\nx /= 4;  // 6\nx %= 5;  // 1\nconsole.log(x);\n// Also: &&= ||= ??= (logical assignment)" }],
  ["unary-operators", "Unary Operators", "base", 1, { code: "let n = 5;\nconsole.log(+n);    // 5 (unary plus)\nconsole.log(-n);    // -5\nconsole.log(++n);   // 6 (pre-increment)\nconsole.log(n++);   // 6 (post-increment, then n=7)\nconsole.log(typeof n); // 'number'\nconsole.log(!true);  // false" }],
  ["bitwise-operators", "Bitwise Operators", "intermediate", 1, { code: "console.log(5 & 1);   // 1 (AND)\nconsole.log(5 | 1);   // 5 (OR)\nconsole.log(5 ^ 1);   // 4 (XOR)\nconsole.log(~5);      // -6 (NOT)\nconsole.log(5 << 1);  // 10 (left shift)\nconsole.log(5 >> 1);  // 2 (right shift)" }],
  ["comparisons", "Comparisons", "base", 1, { code: "console.log(2 > 1);       // true\nconsole.log('2' > 1);     // true (type coercion)\nconsole.log(0 == false);  // true\nconsole.log(0 === false); // false (strict)" }],
  ["equality-object-is", "Equality: ===, ==, and Object.is", "base", 1, { definition: "=== strict (no coercion). == loose (coerces). Object.is like === but treats NaN and -0/+0 specially.", code: "console.log(0 === false);     // false\nconsole.log(0 == false);      // true\nconsole.log(NaN === NaN);     // false\nconsole.log(Object.is(NaN, NaN)); // true\nconsole.log(Object.is(-0, +0));   // false" }],
  ["conditional-if", "Conditional Branching: if", "base", 1, { code: "let age = 20;\nif (age >= 18) {\n  console.log('Adult');\n} else {\n  console.log('Minor');\n}\n// Ternary: const s = age >= 18 ? 'Adult' : 'Minor';" }],
  ["logical-operators", "Logical Operators", "base", 1, { code: "console.log(true && false);  // false\nconsole.log(true || false);  // true\nconsole.log(!true);          // false\nif (5 > 3 && 2 < 4) console.log('Both true');" }],
  ["nullish-coalescing", "Nullish Coalescing ??", "base", 1, { code: "let user;\nlet name = user ?? 'Guest';\nconsole.log(name); // Guest\nlet count = 0;\nconsole.log(count ?? 10); // 0 (not null/undefined)" }],
  ["loops-while-for", "Loops: while and for", "base", 1, { code: "for (let i = 0; i < 3; i++) console.log('for:', i);\nlet n = 0;\nwhile (n < 3) { console.log('while:', n); n++; }" }],
  ["do-while-loop", "do...while Loop", "base", 1, { code: "let i = 0;\ndo {\n  console.log('do-while:', i);\n  i++;\n} while (i < 3);\n// Runs at least once even if condition is false" }],
  ["break-continue", "break and continue", "base", 1, { code: "for (let i = 0; i < 5; i++) {\n  if (i === 2) continue; // skip 2\n  if (i === 4) break;    // stop at 4\n  console.log(i);\n}\n// Output: 0, 1, 3" }],
  ["for-of-loop", "for...of Loop", "base", 1, { code: "const fruits = ['apple', 'banana', 'cherry'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n// Works with any iterable (arrays, strings, maps)" }],
  ["for-in-loop", "for...in Loop", "intermediate", 1, { code: "const user = { name: 'Alice', age: 25, city: 'London' };\nfor (const key in user) {\n  console.log(key, user[key]);\n}\n// for...in loops object keys (use for...of for arrays)" }],
  ["switch-statement", "The switch Statement", "base", 1, { code: "const day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;\n  case 3: console.log('Wed'); break;\n  default: console.log('Other');\n}" }],
  ["functions", "Functions", "base", 1, { code: "function greet(name) {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet('World'));" }],
  ["default-parameters", "Default Parameters", "base", 1, { code: "function greet(name = 'Guest', greeting = 'Hello') {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());\nconsole.log(greet('Alice', 'Hi'));" }],
  ["function-expressions", "Function Expressions", "base", 1, { code: "const sayHi = function(name) {\n  return `Hi, ${name}`;\n};\nconsole.log(sayHi('Bob'));" }],
  ["arrow-functions", "Arrow Functions Basics", "base", 1, { code: "const add = (a, b) => a + b;\nconst square = x => x * x;\nconst greet = () => 'Hello!';\nconsole.log(add(2, 3), square(4), greet());" }],
  ["iife", "IIFE (Immediately Invoked Function Expression)", "intermediate", 1, { code: "(function() {\n  const secret = 'private';\n  console.log('IIFE runs immediately');\n})();\n// Creates private scope before modules existed" }],
  ["arguments-object", "The arguments Object", "intermediate", 1, { code: "function sum() {\n  let total = 0;\n  for (let i = 0; i < arguments.length; i++) {\n    total += arguments[i];\n  }\n  return total;\n}\nconsole.log(sum(1, 2, 3, 4)); // 10\n// Prefer rest params: function sum(...nums)" }],
  ["built-in-functions", "JavaScript Built-in Functions", "intermediate", 1, { code: "console.log(parseInt('42px'));     // 42\nconsole.log(parseFloat('3.14'));   // 3.14\nconsole.log(isNaN('hello'));       // true\nconsole.log(isFinite(100));        // true\nconsole.log(encodeURI('hello world'));\nconsole.log(decodeURI('hello%20world'));" }],
  ["js-specials", "JavaScript Specials", "base", 1, { definition: "Semicolons, case sensitivity, Unicode in strings, #comment in newer JS." }],

  // Code Quality
  ["debugging-browser", "Debugging in the Browser", "intermediate", 1, { code: "let x = 10;\ndebugger; // Pauses here in DevTools\nconsole.log(x * 2);\nconsole.table([{a:1},{a:2}]);" }],
  ["performance-debugging", "Performance Issues & Profiling", "intermediate", 1, { definition: "Use DevTools Performance tab. Avoid layout thrashing, excessive DOM updates, memory leaks.", code: "console.time('loop');\nfor (let i = 0; i < 1e6; i++) {}\nconsole.timeEnd('loop');\n// Performance tab: record, find slow functions" }],
  ["coding-style", "Coding Style", "intermediate", 1, { definition: "Use camelCase, 2-space indent, meaningful names, small functions." }],
  ["comments", "Comments", "intermediate", 1, { code: "// Good: explains WHY\nlet tax = price * 0.2; // 20% VAT\n/* API response handler */" }],
  ["ninja-code", "Ninja Code (Anti-patterns)", "intermediate", 1, { definition: "Clever code is bad code. Write readable code others can maintain." }],
  ["automated-testing-mocha", "Automated Testing with Mocha", "intermediate", 1, { definition: "Tests verify code works. Mocha + Chai are popular testing libraries." }],
  ["polyfills-transpilers", "Polyfills and Transpilers", "intermediate", 1, { definition: "Babel transpiles modern JS to older syntax. Polyfills add missing features." }],

  // Objects
  ["objects-basics", "Objects: The Basics", "base", 1, { code: "const user = { name: 'Alice', age: 25 };\nconsole.log(user.name);\nuser.email = 'a@test.com';\nconsole.log(user);" }],
  ["object-references", "Object References and Copying", "intermediate", 1, { code: "const a = { x: 1 };\nconst b = a; // same reference\nb.x = 2;\nconsole.log(a.x); // 2\nconst copy = { ...a }; // shallow copy" }],
  ["memory-lifecycle", "Memory Lifecycle", "intermediate", 1, { definition: "Allocate → Use → Release. JS auto-manages via garbage collector. Avoid global variables and detached DOM nodes.", code: "// 1. Allocate: let obj = { data: [] }\n// 2. Use: obj.data.push(1)\n// 3. Release: obj = null (GC collects when unreachable)\nlet cache = new Map();\ncache.set('key', { big: new Array(1000) });\ncache.delete('key'); // allow GC" }],
  ["garbage-collection", "Garbage Collection", "intermediate", 1, { definition: "JS automatically frees memory when objects are no longer referenced." }],
  ["this-keyword-deep-dive", "The this Keyword", "intermediate", 1, { definition: "this depends on HOW a function is called: method, standalone, constructor, event handler, arrow (inherits), call/apply/bind.", code: "const user = { name: 'Alice', greet() { return this.name; } };\nconsole.log(user.greet()); // 'Alice' — method call\nconst fn = user.greet;\n// console.log(fn()); // undefined — lost context\nconsole.log(user.greet.call({ name: 'Bob' })); // 'Bob'" }],
  ["object-methods-this", "Object Methods and this", "intermediate", 1, { code: "const user = {\n  name: 'Alice',\n  greet() { return `Hi, ${this.name}`; }\n};\nconsole.log(user.greet());" }],
  ["constructor-new", "Constructor and new Operator", "intermediate", 1, { code: "function User(name) {\n  this.name = name;\n}\nconst u = new User('Bob');\nconsole.log(u.name);" }],
  ["optional-chaining", "Optional Chaining ?.", "intermediate", 1, { code: "const user = { address: { city: 'London' } };\nconsole.log(user?.address?.city);\nconsole.log(user?.phone?.number); // undefined, no error" }],
  ["symbol-type", "Symbol Type", "intermediate", 1, { code: "const id = Symbol('id');\nconst user = { [id]: 123, name: 'Alice' };\nconsole.log(user[id]);" }],
  ["object-to-primitive", "Object to Primitive Conversion", "advanced", 1, { definition: "Objects convert to strings/numbers via valueOf() and toString()." }],

  // Data types deep
  ["methods-of-primitives", "Methods of Primitives", "intermediate", 1, { code: "let str = 'hello';\nconsole.log(str.toUpperCase());\nconsole.log((123).toFixed(2));" }],
  ["numbers", "Numbers", "intermediate", 1, { code: "console.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(1));\nconsole.log(Number('42'), parseInt('42px'));" }],
  ["strings", "Strings", "intermediate", 1, { code: "const s = 'Hello';\nconsole.log(s.length, s[0], s.includes('ell'));\nconsole.log(`Template ${s}!`);" }],
  ["arrays", "Arrays", "intermediate", 1, { code: "const fruits = ['apple', 'banana'];\nfruits.push('cherry');\nconsole.log(fruits[0], fruits.length);" }],
  ["typed-arrays", "Typed Arrays", "advanced", 1, { code: "const bytes = new Uint8Array([0, 255, 128]);\nconsole.log(bytes[0], bytes.length);\nconst buffer = new ArrayBuffer(8);\nconst view = new Int32Array(buffer);\nview[0] = 42;\nconsole.log(view[0]);" }],
  ["array-methods", "Array Methods", "intermediate", 1, { code: "const nums = [1, 2, 3, 4];\nconsole.log(nums.map(n => n * 2));\nconsole.log(nums.filter(n => n > 2));\nconsole.log(nums.reduce((s, n) => s + n, 0));" }],
  ["iterables", "Iterables", "intermediate", 1, { code: "const range = {\n  from: 1, to: 3,\n  *[Symbol.iterator]() {\n    for (let i = this.from; i <= this.to; i++) yield i;\n  }\n};\nfor (const n of range) console.log(n);" }],
  ["map-and-set", "Map and Set", "intermediate", 1, { code: "const map = new Map([['a', 1], ['b', 2]]);\nconst set = new Set([1, 2, 2, 3]);\nconsole.log(map.get('a'), set.size);" }],
  ["weakmap-weakset", "WeakMap and WeakSet", "advanced", 1, { definition: "Weak collections allow garbage collection of keys. Used for caching/metadata." }],
  ["object-keys-values", "Object.keys, values, entries", "intermediate", 1, { code: "const obj = { a: 1, b: 2 };\nconsole.log(Object.keys(obj));\nconsole.log(Object.values(obj));\nconsole.log(Object.entries(obj));" }],
  ["destructuring", "Destructuring Assignment", "intermediate", 1, { code: "const [a, b] = [1, 2];\nconst { name, age } = { name: 'Alice', age: 25 };\nconsole.log(a, b, name, age);" }],
  ["date-and-time", "Date and Time", "intermediate", 1, { code: "const now = new Date();\nconsole.log(now.toISOString());\nconsole.log(now.getFullYear(), now.getMonth() + 1);" }],
  ["json-methods", "JSON Methods", "intermediate", 1, { code: "const obj = { name: 'Alice', age: 25 };\nconst json = JSON.stringify(obj);\nconsole.log(json);\nconsole.log(JSON.parse(json));" }],

  // Advanced functions
  ["recursion", "Recursion and Stack", "intermediate", 1, { code: "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));" }],
  ["rest-spread", "Rest Parameters and Spread", "intermediate", 1, { code: "function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }\nconsole.log(sum(1, 2, 3));\nconst arr = [1, 2];\nconsole.log([...arr, 3, 4]);" }],
  ["closures-scope", "Variable Scope and Closures", "intermediate", 1, { code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst counter = makeCounter();\nconsole.log(counter(), counter(), counter());" }],
  ["var-keyword", "The Old var", "intermediate", 1, { definition: "var has function scope and hoisting issues. Always use let/const instead." }],
  ["global-object", "Global Object", "advanced", 1, { code: "console.log(typeof window !== 'undefined' ? 'browser' : 'node');" }],
  ["function-object-nfe", "Function Object and NFE", "advanced", 1, { definition: "Functions are objects with properties like name and length." }],
  ["new-function-syntax", "The new Function Syntax", "advanced", 1, { definition: "new Function('a', 'b', 'return a+b') — rarely used, avoid in production." }],
  ["settimeout-setinterval", "setTimeout and setInterval", "intermediate", 1, { code: "console.log('Start');\nsetTimeout(() => console.log('After 1s'), 1000);\nlet count = 0;\nconst id = setInterval(() => {\n  console.log('tick', ++count);\n  if (count >= 3) clearInterval(id);\n}, 500);" }],
  ["decorators-call-apply", "call, apply, and bind", "advanced", 1, { code: "function greet(greeting) { return `${greeting}, ${this.name}`; }\nconst user = { name: 'Alice' };\nconsole.log(greet.call(user, 'Hello'));\nconst bound = greet.bind(user, 'Hi');\nconsole.log(bound());" }],
  ["function-binding", "Function Binding", "advanced", 1, { definition: "bind() permanently sets this context — essential for event handlers." }],
  ["arrow-functions-revisited", "Arrow Functions Revisited", "intermediate", 1, { code: "const obj = {\n  name: 'Alice',\n  regular() { return this.name; },\n  arrow: () => 'arrow has no own this'\n};\nconsole.log(obj.regular());" }],

  // Object properties
  ["property-descriptors", "Property Flags and Descriptors", "advanced", 1, { code: "const obj = {};\nObject.defineProperty(obj, 'x', { value: 42, writable: false });\nconsole.log(Object.getOwnPropertyDescriptor(obj, 'x'));" }],
  ["getters-setters", "Property Getters and Setters", "advanced", 1, { code: "const user = {\n  _name: '',\n  get name() { return this._name; },\n  set name(v) { this._name = v.trim(); }\n};\nuser.name = '  Alice  ';\nconsole.log(user.name);" }],

  // Prototypes
  ["prototypal-inheritance", "Prototypal Inheritance", "advanced", 1, { code: "const animal = { eats: true };\nconst rabbit = { jumps: true };\nObject.setPrototypeOf(rabbit, animal);\nconsole.log(rabbit.eats);" }],
  ["function-prototype", "F.prototype", "advanced", 1, { definition: "Functions have a prototype property used when called with new." }],
  ["native-prototypes", "Native Prototypes", "advanced", 1, { definition: "Array, String, Object have prototype chains. Don't modify them." }],
  ["prototype-methods", "Prototype Methods", "advanced", 1, { definition: "Modern way to set prototypes: Object.getPrototypeOf / Object.setPrototypeOf." }],

  // Classes
  ["class-basic-syntax", "Class Basic Syntax", "intermediate", 1, { code: "class User {\n  constructor(name) { this.name = name; }\n  greet() { return `Hi, ${this.name}`; }\n}\nconst u = new User('Alice');\nconsole.log(u.greet());" }],
  ["class-inheritance", "Class Inheritance", "intermediate", 1, { code: "class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  bark() { return `${this.name} says woof!`; }\n}\nconsole.log(new Dog('Rex').bark());" }],
  ["static-properties-methods", "Static Properties and Methods", "advanced", 1, { code: "class MathHelper {\n  static PI = 3.14159;\n  static square(n) { return n * n; }\n}\nconsole.log(MathHelper.PI, MathHelper.square(4));" }],
  ["private-protected-properties", "Private and Protected Properties", "advanced", 1, { code: "class Account {\n  #balance = 0;\n  deposit(amount) { this.#balance += amount; }\n  getBalance() { return this.#balance; }\n}\nconst a = new Account();\na.deposit(100);\nconsole.log(a.getBalance());" }],
  ["extending-built-in-classes", "Extending Built-in Classes", "advanced", 1, { definition: "You can extend Array, Error, etc. for custom typed collections." }],
  ["instanceof", "Class Checking: instanceof", "intermediate", 1, { code: "class User {}\nconst u = new User();\nconsole.log(u instanceof User);\nconsole.log(u instanceof Object);" }],
  ["mixins", "Mixins", "advanced", 1, { definition: "Mixins copy methods from multiple sources into one class." }],

  // Error handling
  ["try-catch", "Error Handling: try...catch", "intermediate", 1, { code: "try {\n  const data = JSON.parse('invalid json');\n} catch (err) {\n  console.error('Caught:', err.message);\n} finally {\n  console.log('Always runs');\n}" }],
  ["custom-errors", "Custom Errors", "advanced", 1, { code: "class ValidationError extends Error {\n  constructor(msg) { super(msg); this.name = 'ValidationError'; }\n}\nthrow new ValidationError('Invalid email');" }],

  // Promises & async
  ["introduction-callbacks", "Introduction: Callbacks", "intermediate", 1, { code: "function loadData(callback) {\n  setTimeout(() => callback(null, { id: 1 }), 500);\n}\nloadData((err, data) => console.log(data));" }],
  ["promise-basics", "Promise Basics", "intermediate", 1, { code: "const p = new Promise((resolve) => {\n  setTimeout(() => resolve('done!'), 500);\n});\np.then(result => console.log(result));" }],
  ["promise-chaining", "Promise Chaining", "intermediate", 1, { code: "Promise.resolve(1)\n  .then(n => n + 1)\n  .then(n => n * 2)\n  .then(console.log);" }],
  ["promise-error-handling", "Error Handling with Promises", "intermediate", 1, { code: "Promise.reject(new Error('fail'))\n  .catch(err => console.error('Caught:', err.message));" }],
  ["promise-api", "Promise API", "intermediate", 1, { code: "const p1 = Promise.resolve(1);\nconst p2 = Promise.resolve(2);\nPromise.all([p1, p2]).then(console.log);" }],
  ["promisification", "Promisification", "advanced", 1, { definition: "Wrapping callback-based APIs in Promises for async/await usage." }],
  ["microtasks", "Microtasks", "advanced", 1, { definition: "Promise callbacks are microtasks — run before setTimeout (macrotasks)." }],
  ["async-await", "Async/Await", "intermediate", 1, { code: "async function fetchData() {\n  const data = await Promise.resolve({ users: [] });\n  return data;\n}\nfetchData().then(console.log);" }],

  // Generators & Modules
  ["generators", "Generators", "advanced", 1, { code: "function* gen() {\n  yield 1;\n  yield 2;\n  yield 3;\n}\nfor (const v of gen()) console.log(v);" }],
  ["async-generators", "Async Iteration and Generators", "advanced", 1, { definition: "async function* yields promises. Used for streaming data." }],
  ["modules-introduction", "Modules Introduction", "intermediate", 1, { definition: "ES modules split code into files. import/export replace global scripts." }],
  ["commonjs-vs-esm", "CommonJS vs ES Modules", "intermediate", 1, { definition: "CommonJS: require/module.exports (Node legacy). ESM: import/export (modern standard, browsers + Node).", code: "// ESM (modern):\n// export const add = (a,b) => a+b;\n// import { add } from './math.js';\n// CommonJS (Node legacy):\n// const fs = require('fs');\n// module.exports = { add };\nconsole.log('Use ESM for new projects');" }],
  ["export-import", "Export and Import", "intermediate", 1, { code: "// export function add(a, b) { return a + b; }\n// import { add } from './math.js';\nconsole.log('Modules use export/import across files');" }],
  ["dynamic-imports", "Dynamic Imports", "advanced", 1, { code: "// const module = await import('./heavy.js');\nconsole.log('import() loads modules on demand — great for code splitting');" }],

  // Misc Part 1
  ["proxy-reflect", "Proxy and Reflect", "advanced", 1, { definition: "Proxy intercepts object operations. Used in reactive frameworks." }],
  ["eval", "Eval: Running Code Strings", "advanced", 1, { definition: "eval() runs strings as code. Avoid — security risk." }],
  ["currying", "Currying", "advanced", 1, { code: "const add = a => b => a + b;\nconst add5 = add(5);\nconsole.log(add5(3));" }],
  ["reference-type", "Reference Type", "advanced", 1, { definition: "obj.method() — the dot operator returns a reference, not the value." }],
  ["bigint", "BigInt", "advanced", 1, { code: "const big = 9007199254740991n;\nconsole.log(big + 1n);" }],
  ["unicode-strings", "Unicode and Strings", "advanced", 1, { code: "const emoji = '😀';\nconsole.log(emoji.length, [...emoji].length);" }],
  ["weakref-finalization", "WeakRef and FinalizationRegistry", "advanced", 1, { definition: "Advanced memory management. Rarely needed in app development." }],

  // ═══ PART 2: BROWSER ═══
  ["browser-environment", "Browser Environment and Specs", "intermediate", 2, { definition: "Window, DOM, BOM — browser provides APIs beyond JavaScript language." }],
  ["dom-tree", "DOM Tree", "intermediate", 2, { html: "<div id='root'><p>Hello</p></div>", js: "console.log(document.getElementById('root'));\nconsole.log(document.body.children);" }],
  ["walking-the-dom", "Walking the DOM", "intermediate", 2, { html: "<ul id='list'><li>A</li><li>B</li></ul>", js: "const list = document.getElementById('list');\nfor (const child of list.children) console.log(child.textContent);" }],
  ["getelement-queryselector", "getElement* and querySelector*", "intermediate", 2, { html: "<p class='item'>One</p><p class='item'>Two</p>", js: "console.log(document.querySelector('.item').textContent);\nconsole.log(document.querySelectorAll('.item').length);" }],
  ["node-properties", "Node Properties: type, tag, contents", "intermediate", 2, { html: "<div id='box'>Text <b>bold</b></div>", js: "const el = document.getElementById('box');\nconsole.log(el.tagName, el.innerHTML, el.textContent);" }],
  ["attributes-and-properties", "Attributes and Properties", "intermediate", 2, { html: "<input id='inp' type='text' value='hello'>", js: "const inp = document.getElementById('inp');\nconsole.log(inp.type, inp.value);\ninp.value = 'changed';" }],
  ["modifying-document", "Modifying the Document", "intermediate", 2, { html: "<div id='container'></div>", js: "const div = document.createElement('div');\ndiv.textContent = 'Created!';\ndocument.getElementById('container').append(div);" }],
  ["styles-and-classes", "Styles and Classes", "intermediate", 2, { html: "<p id='p'>Styled text</p>", css: ".highlight { color: red; font-weight: bold; }", js: "const p = document.getElementById('p');\np.classList.add('highlight');" }],
  ["element-size-scrolling", "Element Size and Scrolling", "intermediate", 2, { definition: "offsetWidth, clientHeight, scrollTop — measure and scroll elements." }],
  ["window-size-scrolling", "Window Sizes and Scrolling", "intermediate", 2, { js: "console.log(window.innerWidth, window.innerHeight);\nwindow.scrollTo(0, 0);" }],
  ["coordinates", "Coordinates", "advanced", 2, { definition: "getBoundingClientRect() for element position relative to viewport." }],

  // Events
  ["introduction-browser-events", "Introduction to Browser Events", "intermediate", 2, { html: "<button id='btn'>Click</button><p id='out'></p>", js: "document.getElementById('btn').onclick = () => {\n  document.getElementById('out').textContent = 'Clicked!';\n};" }],
  ["bubbling-and-capturing", "Bubbling and Capturing", "intermediate", 2, { html: "<div id='outer' style='padding:20px;background:#eee'><div id='inner' style='padding:20px;background:#ccc'>Click me</div></div>", js: "document.getElementById('outer').addEventListener('click', () => console.log('outer'));\ndocument.getElementById('inner').addEventListener('click', (e) => { e.stopPropagation(); console.log('inner'); });" }],
  ["event-delegation", "Event Delegation", "intermediate", 2, { html: "<ul id='menu'><li>Home</li><li>About</li><li>Contact</li></ul>", js: "document.getElementById('menu').addEventListener('click', (e) => {\n  if (e.target.tagName === 'LI') console.log('Clicked:', e.target.textContent);\n});" }],
  ["browser-default-actions", "Browser Default Actions", "intermediate", 2, { html: "<a id='link' href='https://example.com'>Link</a>", js: "document.getElementById('link').addEventListener('click', (e) => {\n  e.preventDefault();\n  console.log('Default prevented');\n});" }],
  ["custom-events", "Dispatching Custom Events", "advanced", 2, { js: "const event = new CustomEvent('my-event', { detail: { msg: 'hello' } });\ndocument.addEventListener('my-event', (e) => console.log(e.detail));\ndocument.dispatchEvent(event);" }],

  // UI Events
  ["mouse-events", "Mouse Events", "intermediate", 2, { html: "<div id='box' style='width:100px;height:100px;background:#3b82f6'></div>", js: "document.getElementById('box').addEventListener('click', (e) => console.log('click', e.clientX, e.clientY));" }],
  ["mouseover-mouseout", "Mouseover and Mouseout", "intermediate", 2, { html: "<button id='btn'>Hover me</button>", css: "#btn:hover { background: #2563eb; }", js: "document.getElementById('btn').addEventListener('mouseenter', () => console.log('enter'));" }],
  ["drag-and-drop", "Drag and Drop", "advanced", 2, { definition: "dragstart, dragover, drop events for drag-and-drop UI." }],
  ["pointer-events", "Pointer Events", "intermediate", 2, { definition: "Unified mouse + touch events via pointerdown, pointermove, pointerup." }],
  ["keyboard-events", "Keyboard: keydown and keyup", "intermediate", 2, { html: "<input id='inp' placeholder='Type here'>", js: "document.getElementById('inp').addEventListener('keydown', (e) => console.log('Key:', e.key));" }],
  ["scrolling-events", "Scrolling", "intermediate", 2, { js: "window.addEventListener('scroll', () => console.log('scrollY:', window.scrollY));" }],

  // Forms
  ["form-properties-methods", "Form Properties and Methods", "intermediate", 2, { html: "<form id='f'><input name='email' value='test@test.com'></form>", js: "const f = document.getElementById('f');\nconsole.log(f.elements.email.value);" }],
  ["focus-blur", "Focusing: focus and blur", "intermediate", 2, { html: "<input id='inp'>", js: "const inp = document.getElementById('inp');\ninp.addEventListener('focus', () => console.log('focused'));\ninp.addEventListener('blur', () => console.log('blurred'));" }],
  ["change-input-events", "Events: change, input, paste", "intermediate", 2, { html: "<input id='inp' type='text'>", js: "document.getElementById('inp').addEventListener('input', (e) => console.log('value:', e.target.value));" }],
  ["form-submit", "Form Submit Event", "intermediate", 2, { html: "<form id='f'><input name='q'><button>Go</button></form><p id='out'></p>", js: "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('out').textContent = 'Submitted: ' + e.target.q.value;\n});" }],

  // Loading
  ["page-lifecycle-events", "Page Lifecycle Events", "intermediate", 2, { js: "document.addEventListener('DOMContentLoaded', () => console.log('DOM ready'));\nwindow.addEventListener('load', () => console.log('All loaded'));" }],
  ["async-defer-scripts", "Scripts: async and defer", "intermediate", 2, { definition: "async loads in parallel and runs immediately. defer waits for HTML parse." }],
  ["resource-loading", "Resource Loading: onload and onerror", "intermediate", 2, { definition: "Track when images, scripts, and other resources finish or fail loading." }],

  // Browser misc
  ["mutation-observer", "Mutation Observer", "advanced", 2, { definition: "Watch DOM changes — used in frameworks and editor plugins." }],
  ["selection-range", "Selection and Range", "advanced", 2, { definition: "Work with text selection in inputs and contenteditable." }],
  ["event-loop", "Event Loop: Microtasks and Macrotasks", "advanced", 2, { code: "console.log('1');\nsetTimeout(() => console.log('4'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('2');\n// Order: 1, 2, 3, 4" }],

  // ═══ PART 3: ADDITIONAL ═══
  ["popups-window-methods", "Popups and Window Methods", "advanced", 3, { definition: "window.open(), window.close() — use sparingly, often blocked." }],
  ["cross-window-communication", "Cross-window Communication", "advanced", 3, { definition: "postMessage API for safe iframe/window communication." }],
  ["clickjacking", "The Clickjacking Attack", "advanced", 3, { definition: "Security topic — iframes can trick users. Use X-Frame-Options header." }],
  ["arraybuffer", "ArrayBuffer and Binary Arrays", "advanced", 3, { definition: "Raw binary data — used for files, images, WebGL." }],
  ["textencoder-decoder", "TextDecoder and TextEncoder", "advanced", 3, { code: "const enc = new TextEncoder();\nconst bytes = enc.encode('Hello');\nconsole.log(bytes);" }],
  ["blob", "Blob", "advanced", 3, { definition: "Binary Large Object — represents file-like data in memory." }],
  ["file-filereader", "File and FileReader", "advanced", 3, { definition: "Read files from <input type='file'> in the browser." }],
  ["fetch-api-deep", "Fetch API", "intermediate", 3, { code: "fetch('https://jsonplaceholder.typicode.com/todos/1')\n  .then(r => r.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));" }],
  ["formdata", "FormData", "intermediate", 3, { definition: "Send form data including files via fetch." }],
  ["fetch-download-progress", "Fetch: Download Progress", "advanced", 3, { definition: "Track download progress with ReadableStream." }],
  ["fetch-abort", "Fetch: Abort", "advanced", 3, { code: "const controller = new AbortController();\n// fetch(url, { signal: controller.signal });\ncontroller.abort();" }],
  ["fetch-cross-origin", "Fetch: Cross-Origin Requests", "advanced", 3, { definition: "CORS — browser security for cross-domain API calls." }],
  ["url-objects", "URL Objects", "intermediate", 3, { code: "const url = new URL('https://example.com/path?q=1');\nconsole.log(url.hostname, url.searchParams.get('q'));" }],
  ["xmlhttprequest", "XMLHttpRequest", "advanced", 3, { definition: "Older API before fetch. Still seen in legacy code." }],
  ["websocket", "WebSocket", "advanced", 3, { definition: "Real-time two-way communication — chat apps, live updates." }],
  ["server-sent-events", "Server Sent Events", "advanced", 3, { definition: "One-way server-to-client streaming via EventSource." }],
  ["long-polling", "Long Polling", "advanced", 3, { definition: "Technique for real-time before WebSockets were common." }],
  ["cookies", "Cookies: document.cookie", "advanced", 3, { definition: "Small data stored by browser. Sent with every request. Used for sessions." }],
  ["localstorage-sessionstorage", "localStorage and sessionStorage", "intermediate", 3, { code: "localStorage.setItem('theme', 'dark');\nconsole.log(localStorage.getItem('theme'));\nsessionStorage.setItem('tab', '1');" }],
  ["indexeddb", "IndexedDB", "advanced", 3, { definition: "Browser database for large structured data — offline apps." }],
  ["bezier-curve", "Bezier Curves", "advanced", 3, { definition: "Math behind smooth CSS animations and canvas paths." }],
  ["css-animations-js", "CSS Animations with JS", "advanced", 3, { definition: "Trigger and control CSS animations from JavaScript." }],
  ["javascript-animations", "JavaScript Animations", "advanced", 3, { definition: "requestAnimationFrame for smooth 60fps animations." }],
  ["web-components-intro", "Web Components Overview", "advanced", 3, { definition: "Custom elements, Shadow DOM, templates — native reusable components." }],
  ["custom-elements", "Custom Elements", "advanced", 3, { code: "class MyBtn extends HTMLElement {\n  connectedCallback() { this.innerHTML = '<button>Custom</button>'; }\n}\ncustomElements.define('my-btn', MyBtn);" }],
  ["shadow-dom", "Shadow DOM", "advanced", 3, { definition: "Encapsulated DOM and styles inside web components." }],
  ["template-element", "Template Element", "advanced", 3, { definition: "<template> holds HTML fragments cloned via JavaScript." }],
  ["shadow-dom-slots", "Shadow DOM Slots", "advanced", 3, { definition: "Slots project external content into shadow DOM." }],
  ["shadow-dom-styling", "Shadow DOM Styling", "advanced", 3, { definition: "Styles inside shadow DOM don't leak out or in." }],
  ["regexp-patterns-flags", "RegExp: Patterns and Flags", "advanced", 3, { code: "const re = /hello/i;\nconsole.log(re.test('Hello World'));\nconsole.log('\\d+'.match('abc123'));" }],
  ["regexp-character-classes", "RegExp: Character Classes", "advanced", 3, { code: "console.log(/\\d{3}-\\d{4}/.test('555-1234'));" }],
  ["regexp-quantifiers", "RegExp: Quantifiers", "advanced", 3, { code: "console.log(/a+/.test('aaa'));\nconsole.log(/colou?r/.test('color'));" }],
  ["regexp-capturing-groups", "RegExp: Capturing Groups", "advanced", 3, { code: "const match = 'John 25'.match(/(\\w+) (\\d+)/);\nconsole.log(match[1], match[2]);" }],
  ["regexp-methods", "RegExp and String Methods", "advanced", 3, { code: "console.log('a1b2'.replace(/\\d/g, 'X'));\nconsole.log('hi'.search(/i/));" }],
];

let order = 0;
export const _javascriptLessons = TOPICS.map(([slug, title, level, part, extra]) => {
  order++;
  return js(slug, title, order, level, part, extra.mins || (level === "base" ? 18 : level === "intermediate" ? 22 : 20), extra);
});

export const javascriptLessons = applyAllDeepOverrides(_javascriptLessons, JAVASCRIPT_GENERATED, HAND_DEEP);
