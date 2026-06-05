import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART1_FUNDAMENTALS = {
  "code-structure": deep(
    24,
    "JavaScript programs are lines of statements, comments, and blocks. This lesson teaches how code is organized, semicolons, and comments — the grammar before vocabulary.",
    [
      "Write single-line and multi-line comments",
      "Identify statements vs expressions at a basic level",
      "Know when semicolons matter (ASI)",
      "Read code top-to-bottom as execution order",
    ],
    {
      whatIs: `### How a script is built

\`\`\`javascript
// Single-line comment — ignored by engine

/*
  Multi-line comment
  Good for longer notes
*/

console.log('Statement 1');
console.log('Statement 2');
\`\`\`

**Statement** — complete instruction ending (usually) with semicolon. Executes top to bottom.

**Comment** — for humans; browser skips it. Explain **why**, not what obvious code does.

### Semicolons

JavaScript has **Automatic Semicolon Insertion (ASI)** — engine adds semicolons where it thinks lines end. Still, use semicolons while learning to avoid surprises.

\`\`\`javascript
const a = 1
const b = 2  // usually fine
return
  3          // ASI bug: return; then 3 alone — returns undefined!
\`\`\`

### Case sensitivity

\`name\` and \`Name\` are different variables. \`console.log\` not \`Console.log\`.`,
      whyUse: "- Comments document intent for future you and teammates\n- Structure prevents ASI bugs in returns and loops\n- Reading structure helps debug 'why did line 2 run before line 1?'",
      whenToUse: "**Comments** — non-obvious business rules, workarounds, TODO with ticket number.\n**Avoid** — commenting `i++ // increment i` (noise).",
      steps: [
        { title: "Add comments to sample code", body: "Explain WHY a tax rate is 0.2, not what multiplication does." },
        { title: "Run statements in order", body: "Swap two console.log lines — order of output changes. Execution is sequential." },
        { title: "Test semicolon on returns", body: "Never put line break between `return` and value — keep on same line or use parentheses." },
        { title: "Use strict formatting", body: "One statement per line while learning. Prettier enforces this later." },
        { title: "Practice readability", body: "Blank lines between logical sections — like paragraphs in an essay." },
      ],
      example: `\`\`\`javascript
// Order total calculation
const price = 19.99;
const quantity = 2;

// Apply bulk discount above 1 item
const discount = quantity > 1 ? 0.1 : 0;
const subtotal = price * quantity;
const total = subtotal * (1 - discount);

console.log('Total:', total.toFixed(2));
\`\`\`

Comments mark **sections**. Statements run in order. \`toFixed(2)\` formats money — method on number.`,
      realWorld: "ESLint enforces comment rules in teams. Prettier formats structure. Code review rejects unclear 'ninja' formatting.",
      commonMistakes: `1. **Over-commenting obvious code**
2. **return newline bug** — returns undefined accidentally
3. **Inconsistent indentation** — use 2 spaces (Prettier default)
4. **Mixing tabs and spaces** — pick one`,
      tryIt: `Write 5-line script: 2 variables, 1 calculation, 1 log. Add 2 comments explaining business logic. Run in Live Demo.`,
      quiz: quiz5([
        q("Comments are for…", ["Slowing the CPU", "Human readers — engine ignores them", "Replacing variables", "HTML only"], 1),
        q("JavaScript executes statements…", ["Random order", "Top to bottom", "Bottom to top", "Only on Tuesday"], 1),
        q("return on one line then value on next can cause…", ["Faster code", "ASI returning undefined", "HTML error", "CSS leak"], 1),
      ]),
    }
  ),

  "use-strict": deep(
    26,
    "'use strict' enables modern JavaScript rules that catch silent mistakes. This lesson explains what strict mode blocks and why modules and build tools enable it by default.",
    [
      "Enable strict mode with 'use strict'",
      "List mistakes strict mode turns into errors",
      "Explain why undeclared variables fail in strict mode",
      "Know that modules and bundlers use strict by default",
    ],
    {
      whatIs: `### What strict mode does

Add at top of file or function:

\`\`\`javascript
'use strict';

x = 10; // ReferenceError — x was never declared
\`\`\`

**Without strict mode (sloppy mode)** in old scripts, assigning to undeclared variable creates **global** variable — silent bug.

**With strict mode:**
- Undeclared assignment → **ReferenceError**
- Duplicate parameter names → **SyntaxError**
- \`delete\` plain variable → error
- \`with\` statement forbidden
- \`this\` in plain function → \`undefined\` (not global object)

### Modern default

ES **modules** (\`import\`/\`export\`) are strict automatically. Vite, Next.js, Webpack bundles are strict. You should write strict-compatible code always.`,
      whyUse: "- Catch typos in variable names immediately\n- Prevent accidental global pollution\n- Match behavior of all modern tooling\n- Required knowledge for interviews",
      whenToUse: "**Always** in new code. **Legacy** scripts without strict — migrate when touching file. **Never** disable strict to 'fix' errors — fix the code.",
      steps: [
        { title: "Enable strict in Live Demo", body: "First line: `'use strict';` — already in starter code." },
        { title: "Try undeclared assignment", body: "Uncomment `x = 10` — ReferenceError in strict. Good." },
        { title: "Declare properly", body: "`let x = 10` — works. Strict forces good habits." },
        { title: "Understand modules", body: "When you learn `import`, file is strict without the string." },
        { title: "Interview note", body: "Say: 'I write strict-mode-compatible JS — let/const, no undeclared globals.'" },
      ],
      example: `\`\`\`javascript
'use strict';

let name = 'Alice';
// mistypedName = 'Bob'; // ReferenceError in strict

function duplicate(a, a) { // SyntaxError in strict
  return a;
}
\`\`\`

Second error: duplicate parameter name \`a\` — illegal in strict.`,
      realWorld: "Every npm package targets strict mode. `'use strict'` at top of IIFE legacy bundles. TypeScript compiles to strict JS.",
      commonMistakes: `1. **Disabling strict to silence errors**
2. **Forgetting let/const** — strict exposes the bug
3. **Assuming strict fixes all bugs** — logic errors still happen
4. **Using with statement** — forbidden and obsolete`,
      tryIt: `1. Run strict file with undeclared assignment — read error\n2. Fix with let\n3. Write one sentence: why globals are dangerous`,
      quiz: quiz5([
        q("'use strict' makes undeclared assignment…", ["Create global silently", "Throw ReferenceError", "Run faster", "Style CSS"], 1),
        q("ES modules are strict…", ["Never", "Automatically", "Only on Sundays", "Only in Node"], 1),
        q("Strict mode helps catch…", ["Typos in variable names", "Monitor brightness", "WiFi speed", "HTML tags"], 0),
      ]),
    }
  ),

  "variable-naming-rules": deep(
    24,
    "Good names make code readable; bad names make debugging painful. This lesson covers camelCase, constants, valid characters, and reserved words.",
    [
      "Name variables with camelCase",
      "Use UPPER_SNAKE for true constants",
      "Avoid reserved words and invalid starts (numbers)",
      "Choose names that describe purpose not type",
    ],
    {
      whatIs: `### Valid names

\`\`\`javascript
const userName = 'Alice';    // camelCase — standard
const MAX_RETRIES = 3;       // UPPER_SNAKE — module-level constants
const _internal = 1;         // leading _ — "private by convention"
const $el = document.body;   // $ — common in DOM libraries

// Invalid:
// const 2fast = true;       // starts with digit
// const user-name = 'x';    // hyphen not allowed
// const let = 5;            // reserved word
\`\`\`

### Naming principles

| Bad | Good | Why |
|-----|------|-----|
| \`x\` | \`retryCount\` | Describes role |
| \`data\` | \`userProfile\` | Specific |
| \`arr\` | \`activeUsers\` | Domain language |
| \`strName\` | \`name\` | Hungarian notation outdated |

**Boolean** names often start with \`is\`, \`has\`, \`can\`: \`isLoggedIn\`, \`hasPermission\`.`,
      whyUse: "- Code read 10× more than written\n- Reviews focus on logic when names are clear\n- Search/replace safer with unique meaningful names",
      whenToUse: "**camelCase** variables and functions. **PascalCase** classes/React components. **UPPER_SNAKE** true constants. **kebab-case** only in CSS/HTML filenames.",
      steps: [
        { title: "Rename bad variables", body: "Change `let x = 10` to `let itemCount = 10` in a sample script." },
        { title: "Boolean naming", body: "`const isActive = true` — reads like English in if statements." },
        { title: "Trigger invalid name errors", body: "Try `let class = 1` — reserved. Try `let 1a = 1` — syntax error." },
        { title: "Constants", body: "`const API_BASE_URL = 'https://api.example.com'` — never reassigns." },
        { title: "Review your practice code", body: "Every variable name should answer 'what does this hold?'" },
      ],
      example: `\`\`\`javascript
const MAX_CART_ITEMS = 50;
let cartItemCount = 0;
const isCartFull = cartItemCount >= MAX_CART_ITEMS;

if (isCartFull) {
  console.warn('Cannot add more items');
}
\`\`\`

Names tell the story without reading logic.`,
      realWorld: "Airbnb and Google style guides enforce naming. ESLint has naming-convention rules. React: `UserCard` component, `isLoading` state.",
      commonMistakes: `1. **Single letter except loop i,j,k**
2. **Abbreviations nobody knows** — usrCnt style names
3. **Reserved words** — class, let, return as names
4. **Misleading names** — users holding a single object`,
      tryIt: `Refactor: \`let n = 'Alice'; let a = 25; let c = 'London'\` → meaningful camelCase names. Log a sentence using all three.`,
      quiz: quiz5([
        q("Standard variable casing in JS?", ["snake_case", "camelCase", "ALLCAPS", "kebab-case"], 1),
        q("const 2bad = 1 is…", ["Valid", "Invalid — starts with number", "Required", "CSS"], 1),
        q("Boolean often named like…", ["isLoggedIn", "loggedInString", "LOGGED", "x"], 0),
      ]),
    }
  ),

  "hoisting": deep(
    32,
    "Hoisting means declarations are processed before execution — but let/const behave differently from var. This lesson clears up the #1 interview confusion with predictable examples.",
    [
      "Explain hoisting for var, let, const, and function declarations",
      "Define temporal dead zone for let/const",
      "Predict output of hoisting quiz snippets",
      "Explain why let/const replaced var for daily use",
    ],
    {
      whatIs: `### JavaScript reads code in two phases

1. **Creation phase** — registers declarations
2. **Execution phase** — runs line by line

**Hoisting** — behavior where \`var\` and \`function\` declarations are moved to top of their scope during creation (conceptually).

### var — hoisted, initialized undefined

\`\`\`javascript
console.log(x); // undefined (not error!)
var x = 5;
\`\`\`

### let / const — hoisted but in TDZ

\`\`\`javascript
// console.log(y); // ReferenceError — Temporal Dead Zone
let y = 10;
\`\`\`

**TDZ:** from scope start until declaration line — access throws.

### function declaration — hoisted fully

\`\`\`javascript
hello(); // works!
function hello() { console.log('hi'); }
\`\`\`

### function expression — not hoisted like declaration

\`\`\`javascript
// greet(); // TypeError or ReferenceError
const greet = function() { console.log('hi'); };
\`\`\``,
      whyUse: "- Explain bizarre var behavior in legacy code\n- Ace interview hoisting questions\n- Understand why TDZ makes let/const safer",
      whenToUse: "**Debugging** 'why is this undefined not error?' **Interviews.** **Never** rely on hoisting — declare before use in your own code.",
      steps: [
        { title: "var undefined before assign", body: "Run `console.log(x); var x = 5` — predict undefined, not 5." },
        { title: "let TDZ", body: "Uncomment access before `let y` — ReferenceError. Compare to var." },
        { title: "Function declaration", body: "Call `hello()` before function declaration — works." },
        { title: "Function expression", body: "Try calling before `const fn = function...` — fails." },
        { title: "Rule for your code", body: "Declare all let/const at top of scope. Don't depend on hoisting." },
      ],
      example: `\`\`\`javascript
console.log(typeof fnDecl); // 'function'
console.log(typeof fnExpr); // 'undefined' (var-like) or TDZ error with let

function fnDecl() { return 1; }
var fnExpr = function() { return 2; };
\`\`\`

Draw on paper: creation phase registers names, execution runs assignments.`,
      realWorld: "Legacy codebases have var hoisting bugs. Bundlers don't change hoisting semantics. Interviews love TDZ questions.",
      commonMistakes: `1. **Thinking let isn't hoisted** — it is, but TDZ blocks access
2. **Using var to 'fix' TDZ** — wrong direction
3. **Hoisting function expressions** — they behave like variables
4. **var in loops + setTimeout** — classic closure/hoisting interview trap`,
      tryIt: `Predict output then run:\n\`\`\`javascript\nconsole.log(a); var a = 1;\nconsole.log(b); let b = 2;\n\`\`\`\nWrite actual output. Explain each line.`,
      quiz: quiz5([
        q("console.log(x); var x = 5; prints…", ["5", "undefined", "ReferenceError", "null"], 1),
        q("TDZ applies to…", ["var", "let and const", "function declarations", "HTML"], 1),
        q("Function declaration before call…", ["Works — fully hoisted", "Always fails", "Only in strict", "Only in Node"], 0),
      ]),
    }
  ),

  "variable-scopes": deep(
    30,
    "Scope determines where a variable name is visible. This lesson teaches block scope, function scope, global scope, and why var leaks cause real bugs.",
    [
      "Distinguish block, function, and global scope",
      "Demonstrate var leaking out of blocks",
      "Use let/const for loop variables safely",
      "Avoid accidental global variables",
    ],
    {
      whatIs: `### Scope levels

\`\`\`javascript
const global = 'I am global'; // script/module scope

function outer() {
  const fnScoped = 'function scope';
  if (true) {
    const blockScoped = 'block scope';
    var leaks = 'var ignores block';
  }
  // console.log(blockScoped); // ReferenceError
  console.log(leaks); // works — var leaked to function scope
}
\`\`\`

| Keyword | Scope boundary |
|---------|----------------|
| \`let\`/\`const\` | Nearest \`{ }\` block |
| \`var\` | Nearest function (or global) |
| Parameter names | Inside function only |

### Global pollution

Assigning without declaration in sloppy mode: \`oops = 1\` → global. Strict mode prevents this.

### Nested scopes — inner sees outer

Inner function can read outer variables (closure foundation). Outer cannot see inner-only variables.`,
      whyUse: "- Prevent name collisions in large files\n- Loop variables don't leak into outer scope with let\n- Understand closure and module patterns later",
      whenToUse: "**let/const** everywhere in new code. **Minimize globals** — one source of truth. **IIFE/modules** to hide implementation details.",
      steps: [
        { title: "Block scope demo", body: "Declare `let inner` inside if block — access outside fails." },
        { title: "var leak demo", body: "Same with `var` — accessible outside block inside function." },
        { title: "Loop scope", body: "`for (let i = 0; i < 3; i++)` — each iteration has own `i` binding." },
        { title: "Nested function access", body: "Inner function logs outer variable — works." },
        { title: "Draw scope diagram", body: "Boxes inside boxes on paper — global > function > block." },
      ],
      example: `\`\`\`javascript
function createCounters() {
  const counters = [];
  for (let i = 0; i < 3; i++) {
    counters.push(() => i);
  }
  return counters;
}
const c = createCounters();
console.log(c[0](), c[1](), c[2]()); // 0, 1, 2 — let per iteration
\`\`\`

With \`var i\`, all functions would return 3.`,
      realWorld: "ES modules have module scope — not global. React component variables are function-scoped per render. Linters flag globals.",
      commonMistakes: `1. **var in for loops with callbacks**
2. **Global variables for shared state** — use modules/state management
3. **Shadowing outer names** — inner let name hides outer name — confusing
4. **Assuming if-block creates function scope** — only block for let/const`,
      tryIt: `Write nested blocks with 3 variables. Log which are accessible at each level. Document results in comments.`,
      quiz: quiz5([
        q("let inside { } block is accessible…", ["Only inside block", "Everywhere globally", "Only in CSS", "Never"], 0),
        q("var inside if block leaks to…", ["Outer function scope", "Nowhere", "Only block", "HTML"], 0),
        q("for (let i=0...) creates…", ["One shared i for all iterations", "New i binding each iteration", "No i variable", "Global i only"], 1),
      ]),
    }
  ),

  "data-types": deep(
    34,
    "JavaScript values have types: string, number, boolean, null, undefined, object, symbol, bigint. This lesson teaches typeof, primitives vs objects, and the mental model for dynamic typing.",
    [
      "List the 8 JavaScript types",
      "Use typeof on different values",
      "Explain null's typeof quirk",
      "Distinguish primitive values from objects",
    ],
    {
      whatIs: `### Primitive types (7 + bigint)

| Type | Example | typeof |
|------|---------|--------|
| string | \`'hello'\` | 'string' |
| number | \`42\`, \`3.14\` | 'number' |
| boolean | \`true\`, \`false\` | 'boolean' |
| undefined | \`undefined\` | 'undefined' |
| null | \`null\` | **'object'** (historic bug) |
| symbol | \`Symbol('id')\` | 'symbol' |
| bigint | \`9007199254740991n\` | 'bigint' |

**Objects** — arrays, functions, dates, plain \`{}\` — typeof returns \`'object'\` (functions → \`'function'\`).

### Dynamic typing

\`\`\`javascript
let value = 42;       // number
value = 'forty-two';  // now string — same variable!
\`\`\`

Type is on the **value**, not locked on variable name.

### Primitives vs references

Primitives copy by value. Objects copy **reference** (same house, two keys).`,
      whyUse: "- typeof checks before operations\n- Prevents 'why is 5 + \"5\" = \"55\"?'\n- Foundation for TypeScript later",
      whenToUse: "**typeof** debugging unknown API data. **null** intentional absence. **undefined** not assigned yet.",
      steps: [
        { title: "typeof tour", body: "Run typeof on string, number, boolean, undefined, null, {}, [], function." },
        { title: "Note null quirk", body: "`typeof null === 'object'` — memorize for interviews; use `x === null` to check." },
        { title: "Dynamic reassignment", body: "Same let variable holds number then string — legal in JS." },
        { title: "Array is object", body: "`typeof []` → 'object'. Use `Array.isArray([])` for arrays." },
        { title: "Practice typeof", body: "Function `describe(value)` returning typeof result — test 5 inputs." },
      ],
      example: `\`\`\`javascript
let str = 'text';
let num = 42;
let bool = true;
let nothing = null;
let notDefined = undefined;

console.log(typeof str);        // string
console.log(typeof num);        // number
console.log(typeof bool);       // boolean
console.log(typeof nothing);    // object (quirk!)
console.log(typeof notDefined); // undefined
console.log(typeof [1,2]);      // object
console.log(typeof function(){}); // function
\`\`\``,
      realWorld: "API JSON has string numbers — typeof before math. React props types mirror these. TypeScript adds static types on top.",
      commonMistakes: `1. **typeof null** surprise
2. **typeof array** not 'array'
3. **Confusing undefined and null** — undefined = missing, null = intentional empty
4. **NaN is number** — typeof NaN === 'number'`,
      tryIt: `Create array of 6 values (one per type). Loop and log each value + typeof. Which surprised you?`,
      quiz: quiz5([
        q("typeof null returns…", ["null", "object", "undefined", "number"], 1),
        q("JavaScript variables are…", ["Statically typed", "Dynamically typed", "Untyped binary", "CSS only"], 1),
        q("typeof [] is…", ["array", "object", "string", "list"], 1),
      ]),
    }
  ),

  "type-conversions": deep(
    30,
    "Explicit conversion turns values from one type to another using Number(), String(), Boolean(). This lesson teaches when and how to convert safely for forms and APIs.",
    [
      "Convert string to number with Number() and parseInt()",
      "Convert number to string with String() and template literals",
      "Convert to boolean with Boolean() or !!",
      "Handle failed conversions (NaN)",
    ],
    {
      whatIs: `### Explicit conversion — you choose

\`\`\`javascript
Number('42');      // 42
Number('42px');    // NaN
parseInt('42px');  // 42 — parses until invalid char
String(42);        // '42'
Boolean(0);        // false
Boolean('hi');     // true
\`\`\`

### Common patterns

\`\`\`javascript
const input = '19.99';
const price = Number(input);
if (Number.isNaN(price)) {
  console.error('Invalid price');
}
\`\`\`

**Template literals** also convert: \`\`${42}\`\` → \`'42'\`.

### Boolean conversion rules

Falsy: \`0\`, \`''\`, \`null\`, \`undefined\`, \`NaN\`, \`false\`
Everything else → truthy`,
      whyUse: "- Form inputs are strings — math needs numbers\n- Display numbers in UI needs strings\n- Validation pipelines convert + check",
      whenToUse: "**Number()** clean numeric strings. **parseInt** integers from mixed strings (specify radix 10). **Boolean()** explicit predicate.",
      steps: [
        { title: "String to number", body: "Number('42'), Number(''), Number('abc') — note NaN." },
        { title: "parseInt vs Number", body: "parseInt('42px', 10) vs Number('42px')." },
        { title: "Number to string", body: "String(100) and template `${100}`." },
        { title: "To boolean", body: "Boolean(0), Boolean('0') — 0 false, '0' true!" },
        { title: "Validate input", body: "Wrap Number in Number.isNaN check before calculate." },
      ],
      example: `\`\`\`javascript
function parseAge(input) {
  const age = Number(input);
  if (Number.isNaN(age)) return null;
  return age;
}

console.log(parseAge('25'));   // 25
console.log(parseAge(''));     // 0 — watch out!
console.log(parseAge('kid'));  // null
\`\`\`

Empty string → 0 with Number('') — validate empty separately.`,
      realWorld: "Checkout forms: quantity string → number. Query params are strings. JSON numbers stay numbers; form fields don't.",
      commonMistakes: `1. **Number('') is 0** not NaN
2. **parseInt without radix** — use 10
3. **+'42' unary plus** — works but Number() clearer
4. **Truthy '0'** — string zero is true in if()`,
      tryIt: `Write parsePrice(str) returning null for invalid, number otherwise. Test: '9.99', 'free', '', '10px'.`,
      quiz: quiz5([
        q("Number('42px') is…", ["42", "NaN", "42px", "undefined"], 1),
        q("parseInt('42px', 10) is…", ["42", "NaN", "0", "42px"], 0),
        q("Boolean('') is…", ["true", "false", "null", "NaN"], 1),
      ]),
    }
  ),

  "coercion-vs-conversion": deep(
    30,
    "Coercion is when JavaScript silently converts types; conversion is when you do it explicitly. This lesson explains why '5' + 1 is '51' and how to avoid bugs.",
    [
      "Define implicit coercion vs explicit conversion",
      "Predict results of mixed string/number operations",
      "Use === to avoid coercion surprises",
      "Know common coercion traps in if and +",
    ],
    {
      whatIs: `### Implicit coercion — JS converts for you

\`\`\`javascript
console.log('5' + 1);   // '51' — number 1 → string, concat
console.log('5' - 1);   // 4 — string '5' → number, subtract
console.log('5' * '2'); // 10 — both → numbers
\`\`\`

**Rule thumb:** \`+\` with string often means string concat. Other math operators convert to number.

### Explicit conversion — you control

\`\`\`javascript
Number('5') + 1;  // 6
String(5) + 1;    // '51'
\`\`\`

### == vs ===

\`\`\`javascript
0 == false;   // true — coercion
0 === false;  // false — strict, no coercion
\`\`\`

**Always prefer ===** unless you have a specific reason for ==.`,
      whyUse: "- Debug 'impossible' math results\n- Write predictable comparisons\n- Read legacy code safely",
      whenToUse: "**===** for equality. **Explicit Number()** before math on user input. **Avoid** == in new code.",
      steps: [
        { title: "+ with string", body: "'5' + 1 and 1 + '5' — predict '51'." },
        { title: "- with string", body: "'5' - 1 → 4 — coercion to number." },
        { title: "== vs ===", body: "Run 0 == false and 0 === false side by side." },
        { title: "if ('0')", body: "Non-empty string is truthy — '0' enters if block!" },
        { title: "Fix with explicit Number", body: "Number(input) + 1 for form math." },
      ],
      example: `\`\`\`javascript
const input = '10';
console.log(input + 5);        // '105' — concat trap
console.log(Number(input) + 5); // 15 — correct math
\`\`\``,
      realWorld: "Form bugs: price strings concatenating. API query params always strings. TypeScript catches many at compile time.",
      commonMistakes: `1. **+ for addition on strings**
2. **== true** checks — use === or Boolean()
3. **Array + array** — coerces to string
4. **null + 1** — null → 0 in math`,
      tryIt: `Predict then run: '3' + 2, '3' - 2, '3' == 3, '3' === 3. Write rule for each result.`,
      quiz: quiz5([
        q("'5' + 1 equals…", ["6", "'51'", "51", "NaN"], 1),
        q("'5' - 1 equals…", ["4", "'4'", "51", "NaN"], 0),
        q("Avoid coercion surprises with…", ["=== strict equality", "== only", "CSS", "var"], 0),
      ]),
    }
  ),

  "operators-maths": deep(
    28,
    "Arithmetic operators perform math; % gives remainder; ** raises powers. This lesson covers operator precedence and the string concatenation trap with +.",
    [
      "Use + - * / % ** correctly",
      "Explain modulo use cases (even/odd, wrap)",
      "Remember + also concatenates strings",
      "Apply operator precedence with parentheses",
    ],
    {
      whatIs: `### Arithmetic operators

\`\`\`javascript
let a = 10, b = 3;
console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.333...
console.log(a % b);  // 1 remainder
console.log(2 ** 10); // 1024 — exponentiation
\`\`\`

### Modulo (%) uses

- Even/odd: \`n % 2 === 0\`
- Wrap index in circle: \`(index + 1) % length\`
- Clock arithmetic

### Precedence

\`*\` and \`/\` before \`+\` and \`-\`. Use **parentheses** when unsure.

\`\`\`javascript
2 + 3 * 4;    // 14 not 20
(2 + 3) * 4;  // 20
\`\`\`

### + dual personality

If either operand is string, + often concatenates.`,
      whyUse: "Games scores, pricing, layouts, timers — all need math. % powers pagination and carousel logic.",
      whenToUse: "**/** for division (watch floating point). **%** for cycles. **\*\*** for powers — Math.pow alternative.",
      steps: [
        { title: "Basic ops", body: "Compute 10 and 3 for all five operators." },
        { title: "Modulo even/odd", body: "`n % 2 === 0` for even check." },
        { title: "Exponent", body: "2 ** 10 vs 10 ** 2 — different!" },
        { title: "Precedence", body: "Add parentheses to make intent obvious in complex formulas." },
        { title: "Cart calc", body: "price * quantity * (1 - discount) — real formula." },
      ],
      example: `\`\`\`javascript
const price = 9.99;
const qty = 3;
const taxRate = 0.08;
const subtotal = price * qty;
const tax = subtotal * taxRate;
const total = subtotal + tax;
console.log(total.toFixed(2));
\`\`\``,
      realWorld: "E-commerce totals, game damage formulas, CSS-in-JS calc, animation easing all use these operators.",
      commonMistakes: `1. **0.1 + 0.2 !== 0.3** — floating point; use toFixed or cents-as-integers
2. **+ with strings**
3. **Forgetting parentheses**
4. **% with negatives** — sign follows divisor in JS`,
      tryIt: `Write function finalPrice(price, qty, discountPercent) returning total with 2 decimal places.`,
      quiz: quiz5([
        q("10 % 3 equals…", ["3", "1", "0", "3.33"], 1),
        q("2 ** 5 equals…", ["10", "32", "25", "64"], 1),
        q("2 + 3 * 4 equals…", ["20", "14", "24", "12"], 1),
      ]),
    }
  ),
};
