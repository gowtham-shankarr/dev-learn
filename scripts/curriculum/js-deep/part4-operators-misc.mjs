import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART4_OPERATORS_MISC = {
  "alert-prompt-confirm": deep(
    30,
    "alert, prompt, and confirm are browser-only dialog functions that block the main thread. This lesson teaches when they help in prototypes and why production apps replace them with custom UI.",
    [
      "Call alert, prompt, and confirm and observe blocking behavior",
      "Read return values from prompt and confirm",
      "Explain why modals block JavaScript execution",
      "Choose custom UI over native dialogs in production",
    ],
    {
      whatIs: `### Browser dialog trio

| Function | Purpose | Return value |
|----------|---------|--------------|
| \`alert(msg)\` | Show message, OK only | \`undefined\` |
| \`prompt(msg, default?)\` | Ask for text input | string or \`null\` (Cancel) |
| \`confirm(msg)\` | Yes / No question | \`true\` or \`false\` |

\`\`\`javascript
alert('Saved!'); // blocks until user clicks OK

const name = prompt('Your name?', 'Guest');
if (name === null) {
  console.log('User cancelled');
} else {
  console.log('Hello', name);
}

const ok = confirm('Delete this file?');
if (ok) console.log('Deleted');
\`\`\`

### Mental model: synchronous modal

While the dialog is open, **no other JavaScript runs** on the page — no animations, no fetch callbacks, no timers firing. The browser pauses your script at that line.

\`\`\`javascript
console.log('before');
alert('pause');
console.log('after'); // runs only after OK
\`\`\`

These APIs exist only in browsers — **not in Node.js**.`,
      whyUse: "- Quick debugging during learning\n- Tiny prototypes without building modal components\n- Confirm destructive actions in internal tools",
      whenToUse: "**Learning and demos** — fine. **Production UX** — replace with accessible custom modals (focus trap, keyboard, styling). **Never** for login/password in real apps.",
      steps: [
        { title: "Run alert", body: "alert('Hi') — notice page freezes until dismissed." },
        { title: "Test prompt cancel", body: "const x = prompt('test'); log x when you click Cancel — null." },
        { title: "Test confirm branches", body: "if (confirm('Continue?')) { ... } else { ... }" },
        { title: "Observe blocking", body: "setInterval before alert — timer pauses until dialog closes." },
        { title: "Plan replacement", body: "List what a custom modal needs: overlay, focus, Escape key." },
      ],
      example: `\`\`\`javascript
function greetUser() {
  const name = prompt('Enter your name:');
  if (name === null || name.trim() === '') {
    alert('No name provided.');
    return;
  }
  alert(\`Welcome, \${name}!\`);
}

// greetUser(); // uncomment in browser console
\`\`\``,
      realWorld: "Legacy admin panels still use confirm() for delete. Modern React/Vue apps use design-system modals. alert() appears in tutorial sites and quick debugging.",
      commonMistakes: `1. **Using alert in loops** — user must click OK per iteration
2. **Treating prompt empty string as cancel** — '' is valid; null is cancel
3. **Relying on dialogs in Node** — they don't exist server-side
4. **No accessibility** — screen readers struggle with native dialogs`,
      tryIt: `Write deleteItem(name) that confirm()s, then alert()s success or 'Cancelled'. Test both paths.`,
      quiz: quiz5([
        q("prompt() returns null when…", ["User clicks OK", "User clicks Cancel", "String is empty", "Page loads"], 1),
        q("confirm('Go?') returns…", ["string", "boolean", "undefined", "Promise"], 1),
        q("While alert is open, JS on the page…", ["Runs normally", "Is blocked", "Runs faster", "Only async runs"], 1),
      ]),
    }
  ),

  "assignment-operators": deep(
    32,
    "Assignment operators store values in variables and can combine assignment with math or logic. This lesson covers =, +=, -=, and the difference between assignment and comparison.",
    [
      "Use = and compound assignments +=, -=, *=, /=",
      "Distinguish = (assign) from === (compare)",
      "Understand assignment return value and chaining pitfalls",
      "Apply logical assignment &&=, ||=, ??= when appropriate",
    ],
    {
      whatIs: `### Basic and compound assignment

| Operator | Example | Same as |
|----------|---------|---------|
| \`=\` | \`x = 5\` | assign 5 to x |
| \`+=\` | \`x += 2\` | \`x = x + 2\` |
| \`-=\` | \`x -= 2\` | \`x = x - 2\` |
| \`*=\` | \`x *= 2\` | \`x = x * 2\` |
| \`/=\` | \`x /= 2\` | \`x = x / 2\` |

\`\`\`javascript
let score = 10;
score += 5;   // 15
score *= 2;   // 30
score -= 10;  // 20
\`\`\`

### Assignment returns a value

\`\`\`javascript
let a, b;
a = b = 5; // b = 5 returns 5, assigned to a — both are 5
\`\`\`

### Logical assignment (ES2021)

\`\`\`javascript
let opts = {};
opts.timeout ??= 3000;  // assign only if null/undefined
opts.debug &&= true;      // assign only if opts.debug is truthy
opts.theme ||= 'dark';    // assign only if opts.theme is falsy
\`\`\`

**Critical:** \`=\` assigns. \`===\` compares. \`if (x = 5)\` is assignment inside if — almost always a bug.`,
      whyUse: "Shorter loops and accumulators: total += price. Config defaults with ??=. Feature flags with &&=.",
      whenToUse: "**+= in loops** for sums. **??=** for default config. **Avoid** chained assignment in complex code — hurts readability.",
      steps: [
        { title: "Compound math", body: "let n=1; n+=4; n*=3 — predict 15." },
        { title: "Assignment vs compare", body: "let x=0; if (x===5) vs if (x=5) — see the bug." },
        { title: "Chained assignment", body: "let a,b; a=b=10 — both 10." },
        { title: "??= default", body: "const cfg={}; cfg.retries??=3 — only sets if missing." },
        { title: "Loop accumulator", body: "let sum=0; for (const v of [1,2,3]) sum+=v;" },
      ],
      example: `\`\`\`javascript
let total = 0;
const prices = [9.99, 4.50, 12.00];

for (const price of prices) {
  total += price;
}

total = Math.round(total * 100) / 100;
console.log('Total:', total); // 26.49
\`\`\``,
      realWorld: "Cart totals, game score += points, request counters, config merging in build tools.",
      commonMistakes: `1. **= instead of === in if**
2. **+= on strings** — concatenation: count += '1' becomes string
3. **Overusing chained assignment** — unclear order
4. **??= vs ||= confusion** — ?? only null/undefined; || any falsy`,
      tryIt: `Start count=0. Loop 1..5 with count+=i. Use ??= to set maxRetries=3 only if undefined.`,
      quiz: quiz5([
        q("x += 2 is equivalent to…", ["x = 2", "x = x + 2", "x == x + 2", "x + 2"], 1),
        q("??= assigns when left side is…", ["falsy", "null or undefined", "zero only", "always"], 1),
        q("In if (x = 5), = means…", ["compare", "assign", "strict equal", "not equal"], 1),
      ]),
    }
  ),

  "unary-operators": deep(
    30,
    "Unary operators work on a single operand: +, -, !, typeof, void, and delete. This lesson builds intuition for coercion, negation, and type inspection.",
    [
      "Apply unary +, -, !, typeof, void, and delete",
      "Explain how unary + triggers number coercion",
      "Use typeof for primitive type checks",
      "Recognize delete vs setting undefined",
    ],
    {
      whatIs: `### Common unary operators

| Operator | Name | Example result |
|----------|------|----------------|
| \`+\` | Unary plus (coerce number) | \`+'42'\` → \`42\` |
| \`-\` | Unary minus | \`-5\` → \`-5\` |
| \`!\` | Logical NOT | \`!true\` → \`false\` |
| \`typeof\` | Type string | \`typeof 42\` → \`'number'\` |
| \`void\` | Evaluate, return undefined | \`void 0\` → \`undefined\` |
| \`delete\` | Remove object property | \`delete obj.key\` |

\`\`\`javascript
+'42';        // 42 — string to number
+'';          // 0
+true;        // 1

!0;           // true — falsy → true when negated
!!'hello';    // true — double NOT → boolean

typeof null;  // 'object' — famous historical bug
typeof [];    // 'object'
Array.isArray([]); // true — use for arrays
\`\`\`

### delete mental model

\`\`\`javascript
const user = { name: 'Ada', temp: true };
delete user.temp;
// user.temp is gone from the object — not just undefined
\`\`\`

delete does **not** free variables — only removes properties from objects.`,
      whyUse: "+ for quick coercion. typeof for debugging. !! for boolean conversion. delete for removing optional keys.",
      whenToUse: "**Number() or +** for string-to-number. **typeof** for primitives. **delete** sparingly — prefer omitting keys or nullish patterns.",
      steps: [
        { title: "Unary + coercion", body: "+'10', +'', +true — predict each." },
        { title: "Negation and !", body: "!'' true, !!'hi' true, !0 true." },
        { title: "typeof traps", body: "typeof null, typeof function, typeof Symbol()." },
        { title: "delete property", body: "const o={a:1,b:2}; delete o.b; 'b' in o → false." },
        { title: "void expression", body: "void console.log('x') — logs but expression is undefined." },
      ],
      example: `\`\`\`javascript
function toNumber(value) {
  const n = +value;
  return Number.isNaN(n) ? null : n;
}

console.log(toNumber('42'));  // 42
console.log(toNumber(''));    // 0
console.log(toNumber('abc')); // null
\`\`\``,
      realWorld: "+prefix in form parsers. typeof in logging. delete in dynamic config cleanup. !! in React prop booleans.",
      commonMistakes: `1. **typeof null === 'object'**
2. **delete on const variable** — SyntaxError; delete is for properties
3. **Confusing -x with x-1**
4. **Using delete on array indices** — leaves holes, prefer splice/filter`,
      tryIt: `Given ['10','','3.5','x'], map with + and filter NaN. Use !! to convert optional string to boolean.`,
      quiz: quiz5([
        q("+'5' evaluates to…", ["'5'", "5", "NaN", "true"], 1),
        q("typeof null is…", ["'null'", "'object'", "'undefined'", "'number'"], 1),
        q("!!0 is…", ["true", "false", "0", "null"], 1),
      ]),
    }
  ),

  "bitwise-operators": deep(
    34,
    "Bitwise operators manipulate individual bits in 32-bit integers. This lesson covers &, |, ^, ~, <<, >> and when they matter in real JavaScript — flags, permissions, and performance tricks.",
    [
      "Explain numbers as 32-bit integers in bitwise ops",
      "Use &, |, ^, ~, <<, and >> on integers",
      "Combine flags with OR and test with AND",
      "Know when bitwise tricks help vs hurt readability",
    ],
    {
      whatIs: `### Bitwise operators (32-bit signed integers)

| Operator | Name | Example |
|----------|------|---------|
| \`&\` | AND | \`5 & 1\` → \`1\` |
| \`|\` | OR | \`5 | 1\` → \`5\` |
| \`^\` | XOR | \`5 ^ 1\` → \`4\` |
| \`~\` | NOT | \`~0\` → \`-1\` |
| \`<<\` | Left shift | \`1 << 2\` → \`4\` |
| \`>>\` | Sign-propagating right shift | |
| \`>>>\` | Zero-fill right shift | |

\`\`\`javascript
// Permission flags pattern
const READ   = 1 << 0; // 1
const WRITE  = 1 << 1; // 2
const DELETE = 1 << 2; // 4

let perms = READ | WRITE; // 3

const canWrite = (perms & WRITE) !== 0; // true
perms |= DELETE;  // add flag
perms &= ~WRITE;  // remove WRITE flag
\`\`\`

### Mental model

Each bit is a switch. OR turns switches on. AND checks if a switch is on. XOR toggles.

Non-integers are converted: \`9.7 & 1\` uses \`9\`.

\`\`\`javascript
Math.floor(n) === (n | 0); // fast int floor trick (niche)
\`\`\``,
      whyUse: "Compact flags in games and systems. Hash mixing. Low-level codecs. Understanding how numbers work under the hood.",
      whenToUse: "**Flags/enums** in performance-sensitive code. **Avoid** for business logic that reads clearer with booleans or Sets.",
      steps: [
        { title: "AND check bit", body: "(5 & 1) — 5 is 101, 1 is 001 → 1." },
        { title: "OR combine flags", body: "READ | WRITE — add permissions together." },
        { title: "XOR toggle", body: "x ^ 1 flips last bit — classic trick." },
        { title: "Left shift powers of 2", body: "1 << 3 === 8." },
        { title: "Readable alternative", body: "Rewrite flags as { read: true, write: false } — compare clarity." },
      ],
      example: `\`\`\`javascript
const FLAG_A = 1;
const FLAG_B = 2;
const FLAG_C = 4;

function hasFlag(bits, flag) {
  return (bits & flag) === flag;
}

let state = FLAG_A | FLAG_C;
console.log(hasFlag(state, FLAG_B)); // false
state |= FLAG_B;
console.log(hasFlag(state, FLAG_B)); // true
\`\`\``,
      realWorld: "Canvas pixel manipulation, WebGL, compression, Redis bitfields, old-school React fiber flags (internal).",
      commonMistakes: `1. **Using bitwise on floats expecting decimals**
2. **Unreadable flag soup** — document each bit
3. **Signed shift surprises with >>**
4. **Premature optimization** — boolean objects are fine for most apps`,
      tryIt: `Define 3 flags with <<. Build perms with OR. Test with AND. Remove one flag with &= ~FLAG.`,
      quiz: quiz5([
        q("1 << 3 equals…", ["3", "4", "8", "16"], 2),
        q("(perms & FLAG) !== 0 checks…", ["If flag is set", "String length", "Object type", "Array index"], 0),
        q("Bitwise ops treat numbers as…", ["64-bit floats only", "32-bit integers", "strings", "booleans"], 1),
      ]),
    }
  ),

  "iife": deep(
    30,
    "An Immediately Invoked Function Expression runs as soon as it is defined. This lesson explains the classic pattern for private scope before let/const block scope and modules.",
    [
      "Write an IIFE in both function and arrow forms",
      "Explain why IIFE creates a private scope",
      "Pass arguments into an IIFE for jQuery-style plugins",
      "Compare IIFE to ES modules and block scope today",
    ],
    {
      whatIs: `### IIFE structure

\`\`\`javascript
(function () {
  const secret = 42;
  console.log(secret);
})(); // ← invoking parentheses

// Arrow IIFE
(() => {
  console.log('runs immediately');
})();
\`\`\`

### Mental model: one-time private room

The function runs **once**, right now. Variables inside are **not** global — they die when the function ends (unless closed over by inner functions).

### Classic jQuery pattern

\`\`\`javascript
(function ($) {
  // $ is local alias — safe even if window.jQuery renamed
  $('#app').hide();
})(jQuery);
\`\`\`

### With return value

\`\`\`javascript
const module = (function () {
  let count = 0;
  return {
    inc() { count++; },
    get() { return count; },
  };
})();

module.inc();
console.log(module.get()); // 1 — count is private
\`\`\`

Modern **ES modules** and **let/const** replaced most IIFE use cases, but you'll still see IIFEs in legacy bundles and linters (avoid global pollution).`,
      whyUse: "- Private variables before modules\n- Avoid polluting global namespace\n- Run setup code once at load time",
      whenToUse: "**Legacy scripts** without modules. **Bundle wrappers** (old UMD). **Today:** prefer import/export or block-scoped let.",
      steps: [
        { title: "Basic IIFE", body: "(function(){ const x=1; console.log(x); })();" },
        { title: "Verify privacy", body: "Try console.log(x) outside — ReferenceError." },
        { title: "Pass argument", body: "(function(msg){ console.log(msg); })('hi');" },
        { title: "Return API object", body: "Module pattern with inc/get — only public methods exposed." },
        { title: "Compare to block", body: "{ let y=1; } — y not accessible outside block either." },
      ],
      example: `\`\`\`javascript
const counter = (function (start) {
  let value = start;
  return {
    add(n) { value += n; },
    value() { return value; },
  };
})(10);

counter.add(5);
console.log(counter.value()); // 15
\`\`\``,
      realWorld: "Minified libraries wrapping entire file in (function(){...})();. Old WordPress plugins. Babel helpers occasionally.",
      commonMistakes: `1. **Missing outer parentheses** — function becomes declaration, not expression
2. **Forgetting trailing ()** — function defined but never run
3. **Overusing when modules exist**
4. **Semicolon before IIFE** — needed after previous statement: ;(function...`,
      tryIt: `Create IIFE returning { greet(name) } using private prefix 'Hello, '. Call greet('Ada').`,
      quiz: quiz5([
        q("IIFE means the function…", ["Runs later on click", "Runs immediately", "Never runs", "Exports default"], 1),
        q("Variables inside IIFE are…", ["Always global", "Private to that function", "On window only", "Shared across files"], 1),
        q("Modern alternative to IIFE modules is…", ["var only", "ES modules import/export", "alert()", "goto"], 1),
      ]),
    }
  ),

  "arguments-object": deep(
    32,
    "Inside non-arrow functions, arguments is an array-like object holding all call parameters. This lesson covers legacy patterns, conversion to real arrays, and why rest parameters replaced it.",
    [
      "Access arguments in a regular function",
      "Convert arguments to a real array",
      "Contrast arguments with rest parameters (...args)",
      "Explain why arrow functions have no arguments object",
    ],
    {
      whatIs: `### The arguments object

\`\`\`javascript
function sum() {
  console.log(arguments); // { '0': 1, '1': 2, length: 2 }
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}

sum(1, 2, 3); // 6
\`\`\`

| Feature | arguments | Rest (...args) |
|---------|-----------|----------------|
| Available in | Regular functions | Any function with ... |
| Is real Array? | No (array-like) | Yes |
| Arrow functions | No | Yes (rest only) |
| Named params + extras | Yes | Yes, cleaner |

\`\`\`javascript
// Modern replacement
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

// Convert legacy arguments
function legacy() {
  const args = Array.from(arguments);
  // or [...arguments]
}
\`\`\`

**Arrow functions** do not have their own \`arguments\` — they inherit from enclosing scope if any.`,
      whyUse: "Read old codebases. Understand libraries written pre-ES6. Debug when rest params weren't used.",
      whenToUse: "**Never in new code** — use rest parameters. **Reading** legacy utilities that loop arguments.",
      steps: [
        { title: "Log arguments", body: "function f(a,b){ console.log(arguments); } f(1,2,3)" },
        { title: "Length property", body: "arguments.length — count all passed args." },
        { title: "Array.from", body: "const arr = Array.from(arguments);" },
        { title: "Rest rewrite", body: "function f(a, ...rest) — rest is real array." },
        { title: "Arrow trap", body: "const f = () => arguments — ReferenceError in strict module." },
      ],
      example: `\`\`\`javascript
function maxOf() {
  const nums = Array.from(arguments);
  return Math.max(...nums);
}

console.log(maxOf(3, 9, 1)); // 9

function maxModern(...nums) {
  return Math.max(...nums);
}
\`\`\``,
      realWorld: "jQuery internals, old MDN examples, Stack Overflow answers pre-2015. Linters flag arguments in favor of rest.",
      commonMistakes: `1. **arguments.map** — doesn't exist; convert first
2. **Assuming arguments in arrows**
3. **Mixing named param and arguments inconsistently**
4. **Strict mode + arguments aliasing** — non-simple params don't link to arguments`,
      tryIt: `Write average() using ...nums rest. Compare to Array.from(arguments) version.`,
      quiz: quiz5([
        q("arguments is a…", ["Real Array", "Array-like object", "Promise", "Map"], 1),
        q("Arrow functions and arguments…", ["Always have arguments", "Do not have own arguments", "Require arguments", "Throw on call"], 1),
        q("Modern replacement is…", ["...rest parameters", "var args", "prompt()", "delete"], 0),
      ]),
    }
  ),

  "built-in-functions": deep(
    36,
    "JavaScript ships hundreds of built-in functions on globals, Object, Array, String, Math, and more. This lesson maps the landscape so you know what exists before reinventing it.",
    [
      "Navigate built-ins on Math, Array, String, and Object",
      "Use parseInt, parseFloat, isNaN, and Number methods correctly",
      "Choose Array methods vs manual loops",
      "Reference MDN for any built-in signature",
    ],
    {
      whatIs: `### Categories of built-ins

| Category | Examples | Purpose |
|----------|----------|---------|
| **Math** | abs, floor, random, max | Numbers |
| **Array** | map, filter, reduce, find | Collections |
| **String** | slice, includes, trim, split | Text |
| **Object** | keys, assign, freeze | Objects |
| **Number** | isNaN, isInteger, parseFloat | Validation |
| **JSON** | parse, stringify | Serialization |
| **Global** | parseInt, encodeURI, setTimeout | Utilities |

\`\`\`javascript
Math.max(1, 5, 3);           // 5
[1, 2, 3].includes(2);       // true
'  hello  '.trim();           // 'hello'
Number.isNaN(NaN);             // true — prefer over isNaN
parseInt('42px', 10);          // 42 — always pass radix 10
\`\`\`

### Mental model: standard library

JavaScript is not just syntax — the **runtime library** is your toolbox. Before writing a loop, ask: does Array already have a method?

\`\`\`javascript
const users = [{ id: 1, active: true }, { id: 2, active: false }];
const activeIds = users.filter(u => u.active).map(u => u.id);
\`\`\``,
      whyUse: "Less code, fewer bugs, optimized native implementations. Interview and code-review expectation.",
      whenToUse: "**Always check built-ins first.** Custom utils only when composition is awkward or domain-specific.",
      steps: [
        { title: "Math basics", body: "Math.floor, ceil, round, random — try each." },
        { title: "Array trinity", body: "map transforms, filter selects, reduce accumulates." },
        { title: "String search", body: "includes, startsWith, indexOf — pick by use case." },
        { title: "Number parsing", body: "parseInt('08', 10), Number('3.14'), Number.isFinite." },
        { title: "MDN habit", body: "Pick one unknown method — read MDN page top to bottom." },
      ],
      example: `\`\`\`javascript
const prices = ['19.99', 'free', '5.50', ''];

const numbers = prices
  .map(p => parseFloat(p))
  .filter(n => Number.isFinite(n));

const total = numbers.reduce((sum, n) => sum + n, 0);
console.log(total.toFixed(2));
\`\`\``,
      realWorld: "Every production codebase chains map/filter. Linters suggest Number.isNaN over isNaN. Date, Intl, structuredClone expand the library further.",
      commonMistakes: `1. **parseInt without radix** — octal legacy bugs
2. **isNaN('hello')** — false; use Number.isNaN after coercion
3. **Reimplementing find/filter manually**
4. **Mutating during map** — return new values instead`,
      tryIt: `Given mixed array [1,'2','x',3], return sum of valid numbers using built-ins only.`,
      quiz: quiz5([
        q("Number.isNaN(NaN) is…", ["false", "true", "NaN", "undefined"], 1),
        q("parseInt('42px', 10) is…", ["NaN", "42", "0", "'42px'"], 1),
        q("[1,2,3].reduce((a,b)=>a+b,0) is…", ["6", "3", "[1,2,3]", "0"], 0),
      ]),
    }
  ),

  "js-specials": deep(
    34,
    "JavaScript has unique rules: automatic semicolon insertion, truthy/falsy values, null vs undefined, and the typeof null bug. This lesson collects the specials that trip up every developer once.",
    [
      "List major truthy and falsy values",
      "Explain null vs undefined and when each appears",
      "Describe automatic semicolon insertion (ASI) basics",
      "Recognize special typeof and comparison cases",
    ],
    {
      whatIs: `### Falsy values (only 8)

\`false\`, \`0\`, \`''\`, \`null\`, \`undefined\`, \`NaN\`, \`document.all\` (legacy), \`0n\` (BigInt zero)

**Everything else is truthy** — including \`'0'\`, \`'false'\`, \`[]\`, \`{}\`.

### null vs undefined

| | null | undefined |
|---|------|-----------|
| Meaning | intentional absence | not assigned / missing |
| typeof | 'object' (bug) | 'undefined' |
| Default param | — | missing arg → undefined |

\`\`\`javascript
let x;
console.log(x); // undefined

const user = { name: 'Ada' };
console.log(user.age); // undefined — property missing

const selected = null; // explicitly no selection
\`\`\`

### ASI (Automatic Semicolon Insertion)

\`\`\`javascript
return
  { ok: true }; // returns undefined! ASI after return

// fix:
return { ok: true };
\`\`\`

Line breaks can trigger semicolons in limited cases — **don't rely on ASI**; use explicit semicolons or format with Prettier.`,
      whyUse: "Avoid silent bugs in conditionals and returns. Read minified code behavior. Pass interviews and code review.",
      whenToUse: "**?? and ||** for defaults — know falsy traps. **=== null** when you mean null only. **Prettier** for ASI safety.",
      steps: [
        { title: "Truthy traps", body: "if ('0') and if ([]) — both run body." },
        { title: "null vs undefined", body: "Declare let a; log a. const b=null; compare intent." },
        { title: "Return ASI", body: "See broken return example — format on one line." },
        { title: "typeof specials", body: "typeof null, typeof NaN (number!), typeof undeclared (error in module)." },
        { title: "Default params", body: "function f(x=10) — undefined triggers default, null does not." },
      ],
      example: `\`\`\`javascript
function pickLabel(value) {
  if (value === null) return 'None selected';
  if (value === undefined) return 'Loading…';
  return String(value);
}

console.log(pickLabel(0));        // '0' — 0 is valid
console.log(pickLabel(null));     // 'None selected'
console.log(pickLabel(undefined)); // 'Loading…'
\`\`\``,
      realWorld: "API fields null when cleared, undefined when omitted in JSON. Form values '' vs null. React optional props undefined.",
      commonMistakes: `1. **if (value)** treating 0 and '' as missing
2. **return newline ASI bug**
3. **== null** idioms without understanding
4. **Confusing undefined property with null assignment**`,
      tryIt: `Write isPresent(v) true for 0 and '', false only for null/undefined. Test 5 values.`,
      quiz: quiz5([
        q("Which is falsy?", ["'0'", "[]", "0", "{}"], 2),
        q("typeof null is…", ["'null'", "'object'", "'undefined'", "'number'"], 1),
        q("undefined means…", ["Intentional empty", "Not assigned or missing", "Same as null always", "Error type"], 1),
      ]),
    }
  ),

  "debugging-browser": deep(
    38,
    "Browser DevTools let you pause execution, inspect variables, and trace network calls. This lesson builds a repeatable debugging workflow beyond console.log.",
    [
      "Set breakpoints and step through code in DevTools",
      "Use console methods: log, table, warn, error, trace",
      "Inspect Scope, Call Stack, and Watch expressions",
      "Debug fetch failures in the Network tab",
    ],
    {
      whatIs: `### DevTools debugging workflow

| Tool | Use for |
|------|---------|
| **Sources** | Breakpoints, step over/into, watch |
| **Console** | Log output, run expressions live |
| **Network** | Failed requests, slow APIs, payloads |
| **Elements** | DOM state, event listeners |

\`\`\`javascript
function calculateTotal(items) {
  debugger; // pauses here if DevTools open
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty; // breakpoint on this line
  }
  return total;
}
\`\`\`

### Console beyond log

\`\`\`javascript
console.table([{ id: 1, name: 'Ada' }, { id: 2, name: 'Lin' }]);
console.time('fetch');
// await fetch(...)
console.timeEnd('fetch');
console.trace('How did I get here?');
\`\`\`

### Mental model: time travel at a breakpoint

When paused, the **Call Stack** shows how you arrived. **Scope** shows local variables *right now*. Change a variable in console and resume — see effect.`,
      whyUse: "Find bugs faster than random logs. Understand async and event flows. Required skill for any frontend job.",
      whenToUse: "**Any** bug that reproduces in browser. **Network tab** for 404/CORS/500. **Breakpoints** over logging spam in loops.",
      steps: [
        { title: "Open DevTools", body: "F12 or Cmd+Option+I — dock to bottom or side." },
        { title: "Set breakpoint", body: "Click line number in Sources — reload page." },
        { title: "Step controls", body: "Resume, step over (F10), step into (F11)." },
        { title: "Console table", body: "console.table(arrayOfObjects) for readable data." },
        { title: "Network inspect", body: "Filter Fetch/XHR — click failed request — Preview/Response." },
      ],
      example: `\`\`\`javascript
function processUsers(users) {
  const enriched = users.map((user, index) => {
    if (!user.email) {
      console.warn('Missing email at index', index, user);
      return null;
    }
    return { ...user, domain: user.email.split('@')[1] };
  });
  console.table(enriched.filter(Boolean));
  return enriched;
}
\`\`\``,
      realWorld: "Every React/Vue bug hunt. Stripe checkout failing — Network shows 402. Infinite loop — pause debugger, see call stack.",
      commonMistakes: `1. **console.log objects that mutate later**
2. **Ignoring Network for 'fetch failed'**
3. **Breakpoints in minified code without source maps**
4. **Leaving debugger statements in production commits**`,
      tryIt: `Write buggy function (off-by-one loop). Fix using breakpoint + Scope inspection, not guesswork.`,
      quiz: quiz5([
        q("debugger statement…", ["Deletes code", "Pauses if DevTools open", "Fixes bugs", "Compiles TS"], 1),
        q("Network tab helps debug…", ["CSS colors only", "HTTP requests", "Git history", "npm install"], 1),
        q("console.table is best for…", ["Single number", "Array of objects", "Binary files", "DOM nodes only"], 1),
      ]),
    }
  ),

  "performance-debugging": deep(
    40,
    "Performance debugging finds why pages feel slow — long tasks, layout thrashing, memory leaks. This lesson introduces Performance panel, Lighthouse, and practical measurement habits.",
    [
      "Record a Performance profile and identify long tasks",
      "Use console.time and performance.now for micro-benchmarks",
      "Recognize layout thrashing and excessive re-renders",
      "Apply Lighthouse audits for actionable scores",
    ],
    {
      whatIs: `### Measurement first

| Tool | Measures |
|------|----------|
| **Performance panel** | CPU flame chart, long tasks, frames |
| **Lighthouse** | Load time, CLS, TBT, suggestions |
| **performance.now()** | High-resolution timestamps |
| **Memory panel** | Heap snapshots, detached DOM nodes |

\`\`\`javascript
const t0 = performance.now();
heavyWork();
const t1 = performance.now();
console.log(\`heavyWork took \${(t1 - t0).toFixed(2)} ms\`);
\`\`\`

### Long task mental model

Main thread busy > **50ms** → user feels jank. Scroll, click, paint wait in queue.

\`\`\`javascript
// Bad: read/write layout interleaved
els.forEach(el => {
  const h = el.offsetHeight; // forces layout
  el.style.height = h + 10 + 'px'; // invalidates layout
});

// Better: batch reads, then batch writes
const heights = els.map(el => el.offsetHeight);
els.forEach((el, i) => { el.style.height = heights[i] + 10 + 'px'; });
\`\`\`

### Lighthouse workflow

Run audit → fix highest-impact items (large images, unused JS, render-blocking CSS) → re-run.`,
      whyUse: "Users leave slow sites. Core Web Vitals affect SEO. Expensive loops cost battery on mobile.",
      whenToUse: "**Before** optimizing — profile first. **Lighthouse** on staging. **Performance panel** when scroll stutters.",
      steps: [
        { title: "performance.now", body: "Wrap a loop — log duration." },
        { title: "Record profile", body: "Performance → Record → interact → Stop — find yellow long tasks." },
        { title: "Lighthouse run", body: "Generate report — note LCP and Total Blocking Time." },
        { title: "Layout thrash demo", body: "Compare interleaved read/write vs batched." },
        { title: "Fix one thing", body: "Pick top Lighthouse suggestion — implement — re-score." },
      ],
      example: `\`\`\`javascript
function timeIt(label, fn) {
  const start = performance.now();
  const result = fn();
  const ms = performance.now() - start;
  console.log(\`\${label}: \${ms.toFixed(2)}ms\`);
  return result;
}

timeIt('sort 10k', () => {
  const arr = Array.from({ length: 10000 }, () => Math.random());
  arr.sort((a, b) => a - b);
});
\`\`\``,
      realWorld: "E-commerce cart lag. Dashboard with 10k DOM nodes. React DevTools Profiler + Chrome Performance together.",
      commonMistakes: `1. **Optimizing without measuring**
2. **Micro-optimizing loops while LCP is a 4MB hero image**
3. **console.time in production hot paths**
4. **Ignoring mobile throttling in Lighthouse**`,
      tryIt: `Time two sort strategies on 5k array. Record Performance profile during button click spam — find longest task.`,
      quiz: quiz5([
        q("Long tasks block the…", ["GPU only", "Main thread", "DNS server", "Database"], 1),
        q("performance.now() returns…", ["Seconds since 1970 only", "High-res milliseconds", "FPS count", "Memory bytes"], 1),
        q("Profile BEFORE optimizing because…", ["Guessing is faster", "Data shows real bottleneck", "Lighthouse is decorative", "Logs replace profiling"], 1),
      ]),
    }
  ),

  "coding-style": deep(
    30,
    "Coding style is how teams keep JavaScript readable and consistent. This lesson covers naming, line length, structure, and why linters enforce rules automatically.",
    [
      "Apply consistent naming for variables, functions, and constants",
      "Structure files with clear top-to-bottom flow",
      "Configure ESLint and Prettier for team consistency",
      "Balance brevity with readability",
    ],
    {
      whatIs: `### Style pillars

| Area | Convention (common) |
|------|---------------------|
| Variables | camelCase: \`userName\` |
| Constants | UPPER_SNAKE or camelCase |
| Functions | verb first: \`getUser\`, \`handleClick\` |
| Classes | PascalCase: \`UserService\` |
| Files | kebab-case or camelCase per project |

\`\`\`javascript
// Readable structure
const MAX_RETRIES = 3;

function fetchWithRetry(url, retries = MAX_RETRIES) {
  return attempt(url, retries);
}

async function attempt(url, left) {
  try {
    return await fetch(url);
  } catch (err) {
    if (left <= 1) throw err;
    return attempt(url, left - 1);
  }
}
\`\`\`

### Mental model: code is communication

You write once; teammates read many times. **Vertical rhythm**: imports → constants → main logic → exports.

### Automated style

**Prettier** formats spacing. **ESLint** catches bugs and style rules. Don't debate tabs in PRs — let tools decide.`,
      whyUse: "Faster reviews. Fewer nit comments. Onboarding speed. Fewer bugs from inconsistent patterns.",
      whenToUse: "**Every** team project — commit .eslintrc + .prettierrc day one. **Solo** — still worth it for future you.",
      steps: [
        { title: "Naming pass", body: "Rename vague d, temp, data to domain names." },
        { title: "Function size", body: "If >30 lines, extract named helper." },
        { title: "Early return", body: "Guard clauses at top reduce nesting." },
        { title: "Run Prettier", body: "Format file — observe consistent quotes and width." },
        { title: "ESLint fix", body: "npx eslint --fix src/ — review auto-fixes." },
      ],
      example: `\`\`\`javascript
// Before style pass
function x(a,b){if(a){if(b){return a+b}else{return a}}return 0}

// After
function sumIfBothPresent(first, second) {
  if (!first) return 0;
  if (!second) return first;
  return first + second;
}
\`\`\``,
      realWorld: "Airbnb style guide historically influential. Google JS guide. Every OSS repo has CI lint step.",
      commonMistakes: `1. **Cryptic abbreviations** — ctx ok in scope; xjk no
2. **Inconsistent quote style in one file**
3. **Fighting formatter in PRs**
4. **Clever one-liners** that need comments to explain`,
      tryIt: `Take 15-line nested if function — refactor with early returns and descriptive names. Run Prettier.`,
      quiz: quiz5([
        q("camelCase example is…", ["user_name", "userName", "USERNAME", "user-name"], 1),
        q("Prettier mainly handles…", ["Automatic formatting", "Deploy to prod", "Database migrations", "DNS"], 0),
        q("Functions should often start with…", ["A noun only", "A verb describing action", "A number", "Special char"], 1),
      ]),
    }
  ),

  "comments": deep(
    28,
    "Comments explain why code exists, not what each line does. This lesson teaches JSDoc, TODO markers, and when silence (good naming) beats commentary.",
    [
      "Write comments that explain why, not what",
      "Document public APIs with JSDoc",
      "Use TODO and FIXME responsibly with tickets",
      "Remove obsolete comments during refactors",
    ],
    {
      whatIs: `### Comment types

| Form | Use |
|------|-----|
| \`// line\` | Short note above tricky line |
| \`/* block */\` | Multi-line or section headers |
| \`/** JSDoc */\` | Function types, IDE tooltips |

\`\`\`javascript
// BAD: increments i
i++;

// GOOD: wrap index — canvas is toroidal for game board
i = (i + 1) % width;

/**
 * Fetch user profile by id.
 * @param {string} userId
 * @returns {Promise<{ id: string, name: string }>}
 */
async function getUser(userId) {
  const res = await fetch(\`/api/users/\${userId}\`);
  return res.json();
}
\`\`\`

### Mental model: comments rot

Code changes; comments often don't. **Incorrect comment < no comment.** Prefer renaming \`calculateTaxInclusive\` over commenting a vague \`calc\`.

\`\`\`javascript
// TODO(DEV-123): replace with WebSocket when API ships
const pollInterval = setInterval(fetchStatus, 5000);
\`\`\``,
      whyUse: "Onboarding, IDE hints, legal/license headers, explaining non-obvious business rules.",
      whenToUse: "**Why** something surprising. **JSDoc** on library exports. **Avoid** narrating obvious loops.",
      steps: [
        { title: "Delete noise", body: "Remove comments that repeat the code." },
        { title: "Add why", body: "One business rule comment where code looks wrong intentionally." },
        { title: "JSDoc one function", body: "@param @returns — hover in VS Code." },
        { title: "TODO with ticket", body: "TODO(JIRA-42): ... — searchable." },
        { title: "License header", body: "See if project needs copyright block at file top." },
      ],
      example: `\`\`\`javascript
/**
 * Round to 2 decimal places for currency display.
 * We use this instead of toFixed for negative numbers in legacy reports.
 */
function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}
\`\`\``,
      realWorld: "TypeScript reduces JSDoc need. OpenAPI replaces hand docs for REST. CHANGELOG comments for public libs.",
      commonMistakes: `1. **Commented-out dead code** — delete; git remembers
2. **War story paragraphs** — link to doc instead
3. **Wrong JSDoc types** — misleads IDE
4. **Sarcastic comments in production**`,
      tryIt: `Pick a function — remove useless comments, add JSDoc + one 'why' comment for tricky line.`,
      quiz: quiz5([
        q("Best comments explain…", ["Every variable name", "Why code exists", "How to install npm", "Git history"], 1),
        q("JSDoc helps…", ["IDE tooltips and docs", "Compile to Java", "Replace tests", "Minify code"], 0),
        q("TODO should ideally include…", ["Your lunch order", "Ticket or issue reference", "Random emoji only", "Nothing"], 1),
      ]),
    }
  ),

  "ninja-code": deep(
    30,
    "Ninja code uses clever tricks that impress in golf contests but harm real projects. This lesson shows famous patterns so you recognize and refactor them.",
    [
      "Identify ninja patterns: bitwise hacks, comma operator, implicit coercion",
      "Explain why readability beats cleverness in teams",
      "Refactor ninja one-liners into clear code",
      "Know when a trick is acceptable in perf-critical inner loops",
    ],
    {
      whatIs: `### Famous ninja moves (don't do this at work)

\`\`\`javascript
// Comma operator — runs both, returns last
let x = (console.log('hi'), 42);

// Double tilde — old truncate trick
~~3.7; // 3 — use Math.trunc

// Implicit coercion soup
[] + []; // ''
[] + {}; // '[object Object]'
{} + []; // 0 (statement vs expression!)

// Yoda condition (sometimes in linters)
if (42 === x) { /* prevents accidental = */ }
\`\`\`

### Mental model: clever vs clear

| Ninja | Clear |
|-------|-------|
| \`~~n\` | \`Math.trunc(n)\` |
| \`a & 1\` for odd | \`n % 2 !== 0\` |
| \`!!x\` | \`Boolean(x)\` |
| \`fn.call(null)\` hacks | named params |

\`\`\`javascript
// Ninja
const r=~~(Math.random()*n);

// Professional
const r = Math.floor(Math.random() * n);
\`\`\`

Code golf and interview brain-teasers != maintainable software.`,
      whyUse: "Recognize legacy tricks in old code. Avoid writing new ones. Pass reviews that reject cleverness.",
      whenToUse: "**Never** in team app code by default. **Maybe** documented micro-optimization after profiling proves need.",
      steps: [
        { title: "Comma operator", body: "Run (1,2,3) in console — returns 3." },
        { title: "Coercion weirdness", body: "Try []+{}, {}+[] — understand expression context." },
        { title: "Refactor ~~", body: "Replace with Math.trunc in sample." },
        { title: "Readability test", body: "Show snippet to teammate — can they explain in 10s?" },
        { title: "ESLint no-nested-ternary", body: "Enable opinionated rules that ban ninja." },
      ],
      example: `\`\`\`javascript
// Legacy ninja
function isOdd(n) { return n & 1; }

// Clear replacement
function isOdd(n) {
  return n % 2 !== 0;
}
\`\`\``,
      realWorld: "Minified bundles look like ninja — don't copy style. Old Stack Overflow answers. Code review 'nit: please simplify'.",
      commonMistakes: `1. **Copying minified patterns into source**
2. **Bitwise for odd/even without comment**
3. **Nested ternaries 4 levels deep**
4. **Using tricks to avoid 'looking junior'**`,
      tryIt: `Find or write one clever one-liner — rewrite in 5 clear lines. Add comment if trick must stay.`,
      quiz: quiz5([
        q("Ninja code prioritizes…", ["Cleverness over clarity", "Team readability", "Documentation", "Tests"], 0),
        q("~~3.7 truncates to…", ["3", "4", "3.7", "NaN"], 0),
        q("In production code prefer…", ["Math.floor over obscure tricks", "Comma operator chains", "Implicit coercion", "No names"], 0),
      ]),
    }
  ),

  "automated-testing-mocha": deep(
    40,
    "Automated tests run code expectations without manual clicking. This lesson introduces Mocha, Chai, and the describe/it structure for unit tests in JavaScript.",
    [
      "Write describe/it test blocks with Mocha",
      "Assert with Chai expect and should syntax",
      "Structure tests: arrange, act, assert",
      "Run npm test and interpret pass/fail output",
    ],
    {
      whatIs: `### Test anatomy

\`\`\`javascript
import { expect } from 'chai';
import { add, divide } from './math.js';

describe('math', () => {
  describe('add', () => {
    it('adds two positive numbers', () => {
      expect(add(2, 3)).to.equal(5);
    });

    it('handles zero', () => {
      expect(add(0, 0)).to.equal(0);
    });
  });

  describe('divide', () => {
    it('throws on divide by zero', () => {
      expect(() => divide(1, 0)).to.throw('Division by zero');
    });
  });
});
\`\`\`

### AAA pattern

| Step | Meaning |
|------|---------|
| **Arrange** | Set up inputs |
| **Act** | Call function |
| **Assert** | expect result |

\`\`\`bash
npm test
# Mocha finds test/**/*.test.js
\`\`\`

### Mental model: executable specification

Tests document expected behavior. When refactor breaks behavior, **red test** catches it before users do.`,
      whyUse: "Regression safety. Refactor confidence. Living documentation. CI blocks broken merges.",
      whenToUse: "**Pure functions** first. **API handlers** with mocks. **E2E** (Playwright) for critical user flows — separate layer.",
      steps: [
        { title: "Install stack", body: "npm i -D mocha chai — add test script." },
        { title: "First passing test", body: "expect(true).to.be.true — green baseline." },
        { title: "Test real function", body: "Import sum — expect(sum(1,2)).to.equal(3)." },
        { title: "Failure on purpose", body: "Wrong expected value — read Mocha diff output." },
        { title: "AAA refactor", body: "Separate arrange/act/assert with blank lines." },
      ],
      example: `\`\`\`javascript
// math.js
export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

// math.test.js
import { expect } from 'chai';
import { clamp } from './math.js';

describe('clamp', () => {
  it('keeps value in range', () => {
    expect(clamp(5, 0, 10)).to.equal(5);
    expect(clamp(-1, 0, 10)).to.equal(0);
    expect(clamp(99, 0, 10)).to.equal(10);
  });
});
\`\`\``,
      realWorld: "Jest in React projects (similar API). Vitest for Vite. GitHub Actions runs npm test on every PR.",
      commonMistakes: `1. **Testing implementation details** — test public behavior
2. **No assert** — test always passes vacuously
3. **Flaky async without await**
4. **One giant test file** — group with describe`,
      tryIt: `Write clamp or slugify function + 3 Mocha tests including one edge case.`,
      quiz: quiz5([
        q("describe/it comes from…", ["Mocha test structure", "CSS framework", "HTML5", "Git"], 0),
        q("expect(x).to.equal(5) is…", ["An assertion", "A loop", "A import", "A CSS rule"], 0),
        q("AAA stands for…", ["Arrange Act Assert", "Always Assert All", "Array And Apply", "Async Await API"], 0),
      ]),
    }
  ),

  "polyfills-transpilers": deep(
    42,
    "Polyfills add missing APIs to old browsers; transpilers (Babel) convert modern syntax to older JS. This lesson explains the build pipeline that makes ES2024 code run everywhere.",
    [
      "Define polyfill vs transpilation",
      "Read a typical Babel + core-js setup",
      "Understand browserslist targets",
      "Know what runs at build time vs runtime",
    ],
    {
      whatIs: `### Two compatibility tools

| Tool | Fixes | Example |
|------|-------|---------|
| **Transpiler** | Syntax | \`const\`, arrows, async/await → ES5 |
| **Polyfill** | Missing APIs | \`Promise\`, \`Array.prototype.at\` |

\`\`\`javascript
// You write (modern):
const nums = [1, 2, 3];
const last = nums.at(-1);

// Babel might output (older syntax):
var nums = [1, 2, 3];
var last = nums[nums.length - 1];

// Polyfill adds .at if missing:
if (!Array.prototype.at) {
  Array.prototype.at = function (index) { /* ... */ };
}
\`\`\`

### Build pipeline mental model

\`\`\`text
Source (.tsx, ES2024)
  → Babel (syntax downlevel)
  → Bundler (Vite/Webpack — tree-shake polyfills)
  → Bundle sent to browser
\`\`\`

### browserslist

\`\`\`json
"browserslist": [">0.2%", "not dead"]
\`\`\`

Babel uses this to decide **how much** to transform. **core-js** imports add only needed polyfills.`,
      whyUse: "Ship modern DX while supporting contract-required browsers. Use new syntax without waiting years.",
      whenToUse: "**Always** in apps targeting varied browsers. **Libraries** ship untranspiled ESM + document minimum environment.",
      steps: [
        { title: "Identify syntax vs API", body: "async/await = transpile; structuredClone = polyfill." },
        { title: "Read babel.config", body: "Find @babel/preset-env and core-js usage." },
        { title: "browserslist effect", body: "Change target — observe bundle size difference." },
        { title: "Vite esbuild layer", body: "Dev uses esbuild; production may use Babel for targets." },
        { title: "Check caniuse", body: "Look up one API — decide polyfill need." },
      ],
      example: `\`\`\`javascript
// babel.config.cjs (typical preset-env)
// presets: [['@babel/preset-env', { useBuiltIns: 'usage', corejs: 3 }]]

// Your code — Babel injects only needed polyfills per file:
async function load() {
  const data = await fetch('/api').then(r => r.json());
  return Object.hasOwn(data, 'id') ? data : null;
}
\`\`\``,
      realWorld: "Create React App, Next.js, Vite all transpile. Airbnb supporting older mobile WebViews. npm package 'core-js'.",
      commonMistakes: `1. **Importing entire core-js** — bloats bundle; use preset usage
2. **Transpiling node_modules** unnecessarily
3. **Assuming TypeScript compiles polyfills** — TS strips types only
4. **Shipping different syntax to unsupported browsers without checking**`,
      tryIt: `Look up Array.at and Promise.allSettled on caniuse. List transpile vs polyfill for optional chaining.`,
      quiz: quiz5([
        q("Transpiler converts…", ["Syntax to older syntax", "PNG to JPG", "SQL to HTML", "CSS to SCSS"], 0),
        q("Polyfill provides…", ["Missing runtime API", "Faster CPU", "Git hooks", "CSS variables only"], 0),
        q("browserslist tells tools…", ["Which browsers to support", "Font sizes", "Tab width", "Git branch"], 0),
      ]),
    }
  ),
};
