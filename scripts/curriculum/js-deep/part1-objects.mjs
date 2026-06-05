import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART1_OBJECTS = {
  "objects-basics": deep(
    34,
    "Objects store named properties — the shape of users, products, and API JSON. This lesson teaches creation, access, mutation, and methods.",
    [
      "Create objects with literal syntax",
      "Access properties with dot and bracket notation",
      "Add and update properties dynamically",
      "Define methods as function properties",
    ],
    {
      whatIs: `### Object literal

\`\`\`javascript
const user = {
  name: 'Alice',
  age: 25,
  isAdmin: false,
  greet() {
    return 'Hi, ' + this.name;
  },
};
\`\`\`

**Key-value pairs** — keys are strings (or symbols). Values any type.

### Access

\`\`\`javascript
user.name;        // dot — when key is valid identifier
user['age'];      // bracket — dynamic keys
const field = 'name';
user[field];      // 'Alice'
\`\`\`

### Mutation

\`\`\`javascript
user.email = 'a@test.com';  // add
user.age = 26;              // update
delete user.isAdmin;        // remove (rare)
\`\`\`

Objects are **mutable** — const prevents reassigning variable, not changing properties.`,
      whyUse: "Model entities. JSON APIs are objects. Config, settings, grouped data.",
      whenToUse: "**Object** when named fields. **Map** when keys aren't strings or need order. **Array** when ordered list.",
      steps: [
        { title: "Create and log", body: "const product = { name, price, inStock }." },
        { title: "Dot vs bracket", body: "Dynamic key with bracket notation." },
        { title: "Add property", body: "product.discount = 0.1 after creation." },
        { title: "Method call", body: "user.greet() — shorthand method syntax." },
        { title: "Nested object", body: "user.address = { city: 'London' }." },
      ],
      example: `\`\`\`javascript
const cart = {
  items: [],
  add(item) {
    this.items.push(item);
  },
  total() {
    return this.items.reduce((s, i) => s + i.price, 0);
  },
};
cart.add({ name: 'Book', price: 12 });
console.log(cart.total());
\`\`\``,
      realWorld: "REST JSON responses. React props objects. localStorage JSON.parse → object.",
      commonMistakes: `1. **Dot with invalid keys** — user.favorite-color needs bracket
2. **Mutating shared references** — copy when needed
3. **Comparing objects with ===** — reference only`,
      tryIt: `Build book object: title, author, pages, readingProgress 0-100. Method percentDone() returning progress + '%'.`,
      quiz: quiz5([
        q("user.name uses…", ["Bracket only", "Dot notation", "CSS", "SQL"], 1),
        q("const obj = {}; obj.x = 1 is…", ["Invalid — const", "Valid mutation", "Syntax error", "HTML error"], 1),
        q("JSON from API is usually…", ["Array or object", "CSS file", "Binary only", "undefined"], 0),
      ]),
    }
  ),

  "object-references": deep(
    32,
    "Variables holding objects store references — not copies. This lesson explains shared mutation, shallow copy with spread, and why clone depth matters.",
    [
      "Explain reference vs value for objects",
      "Demonstrate two variables same object",
      "Create shallow copy with spread or Object.assign",
      "Know spread is one level deep only",
    ],
    {
      whatIs: `### Reference semantics

\`\`\`javascript
const a = { x: 1 };
const b = a;   // same reference — same house, two keys
b.x = 2;
console.log(a.x); // 2 — a changed too!
\`\`\`

### Shallow copy

\`\`\`javascript
const copy = { ...a };
copy.x = 99;
console.log(a.x); // 2 — independent top level
\`\`\`

### Nested trap

\`\`\`javascript
const orig = { nested: { count: 1 } };
const shallow = { ...orig };
shallow.nested.count = 99;
console.log(orig.nested.count); // 99 — nested shared!
\`\`\`

**Deep clone** — structuredClone() modern, or library, or manual for nested.`,
      whyUse: "Prevent accidental shared state bugs. React immutability. Redux patterns.",
      whenToUse: "**Spread** top-level clone. **structuredClone** nested safe clone. **JSON parse/stringify** simple data without functions/dates.",
      steps: [
        { title: "Reference demo", body: "a and b same mutation." },
        { title: "Spread copy", body: "Change copy only — top level." },
        { title: "Nested mutation", body: "See shallow fail nested." },
        { title: "structuredClone", body: "structuredClone(orig) — deep in modern browsers." },
        { title: "Array spread", body: "[...arr] same shallow rules." },
      ],
      example: `\`\`\`javascript
const defaults = { theme: 'light', flags: { beta: false } };
const userSettings = { ...defaults, theme: 'dark' };
// userSettings.flags still shares with defaults.flags!
\`\`\``,
      realWorld: "React setState must copy. Form draft copies. Config merge bugs from shallow share.",
      commonMistakes: `1. **Thinking spread is deep clone**
2. **b = a then mutate b** — both change
3. **JSON clone loses Date, undefined, functions**`,
      tryIt: `Demonstrate shallow vs deep: nested object, spread copy, mutate nested — log both.`,
      quiz: quiz5([
        q("const b = a for objects means…", ["Copy values", "Same reference", "New memory always", "CSS link"], 1),
        q("{...obj} creates…", ["Shallow copy", "Deep clone always", "Empty object always", "Error"], 0),
        q("Nested object in shallow copy…", ["Still shared", "Always duplicated deep", "Becomes null", "Becomes array"], 0),
      ]),
    }
  ),

  "arrays": deep(
    36,
    "Arrays are ordered lists — the most used data structure in JavaScript. This lesson covers creation, indexing, length, push/pop, and iteration.",
    [
      "Create arrays and access by index",
      "Use push, pop, shift, unshift",
      "Iterate with for...of and forEach",
      "Understand length and last index",
    ],
    {
      whatIs: `### Array basics

\`\`\`javascript
const fruits = ['apple', 'banana', 'cherry'];
console.log(fruits[0]);    // apple
console.log(fruits.length); // 3
fruits.push('date');       // end
fruits.pop();              // remove end
\`\`\`

| Method | Effect |
|--------|--------|
| push | add end |
| pop | remove end |
| shift | remove start |
| unshift | add start |

**Zero-indexed** — last index is \`length - 1\`.

\`\`\`javascript
const mixed = [1, 'two', true, { x: 1 }];
\`\`\`

Arrays are objects — typeof 'object'.`,
      whyUse: "Lists of users, cart items, search results, tags, timeline posts.",
      whenToUse: "**Array** ordered list. **map/filter/reduce** transforms (next lesson). **Set** unique values only.",
      steps: [
        { title: "Create and index", body: "Access first and last element." },
        { title: "push/pop", body: "Stack behavior at end." },
        { title: "for...of iteration", body: "Log each fruit." },
        { title: "forEach", body: "fruits.forEach((f, i) => console.log(i, f))." },
        { title: "includes", body: "fruits.includes('banana') → true." },
      ],
      example: `\`\`\`javascript
const todos = [];
todos.push({ text: 'Learn JS', done: false });
todos.push({ text: 'Build app', done: false });
todos[0].done = true;
console.log(todos.filter(t => !t.done).length, 'remaining');
\`\`\``,
      realWorld: "React .map() renders lists. API arrays of records. Shopping cart lines.",
      commonMistakes: `1. **Index out of bounds** — undefined not error
2. **Sparse arrays** — holes behave oddly
3. **for...in on arrays**
4. **Mutating while iterating** — skip items`,
      tryIt: `Build todo array — add 3, mark 1 done, log incomplete count.`,
      quiz: quiz5([
        q("First index in array is…", ["1", "0", "-1", "undefined"], 1),
        q("push adds to…", ["Start", "End", "Middle only", "Deletes all"], 1),
        q("typeof [] is…", ["array", "object", "list", "json"], 1),
      ]),
    }
  ),

  "strings": deep(
    34,
    "Strings store text. This lesson covers quotes, template literals, length, indexing, immutability, and essential string methods.",
    [
      "Create strings with quotes and template literals",
      "Interpolate variables with ${}",
      "Use length, includes, slice, toUpperCase",
      "Explain strings are immutable",
    ],
    {
      whatIs: `### String creation

\`\`\`javascript
const single = 'hello';
const double = "world";
const name = 'Alice';
const greeting = \`Hello, \${name}!\`;  // template literal
\`\`\`

**Template literals** — backticks, multiline, \`\${expression}\` interpolation.

### Key methods

\`\`\`javascript
const s = 'Hello';
s.length;              // 5
s.includes('ell');     // true
s.slice(1, 4);         // 'ell'
s.toUpperCase();       // 'HELLO'
s.trim();              // whitespace ends
\`\`\`

**Immutable** — methods return new strings; original unchanged.`,
      whyUse: "UI text, URLs, form validation, template building, API messages.",
      whenToUse: "**Template literals** for interpolation. **slice** substring. **split/join** parse CSV-like.",
      steps: [
        { title: "Template literal", body: "Build sentence with ${variables}." },
        { title: "includes test", body: "Validate email contains '@' (simple check)." },
        { title: "slice", body: "Extract first 3 chars." },
        { title: "Immutability", body: "s.toUpperCase() — s still 'Hello'." },
        { title: "Multiline", body: "Backtick string with line breaks." },
      ],
      example: `\`\`\`javascript
function formatLabel(user) {
  return \`\${user.firstName} \${user.lastName} (\${user.role})\`.trim();
}
\`\`\``,
      realWorld: "React JSX text. URL builders. Slug generation. i18n string templates.",
      commonMistakes: `1. **Single vs double quote** — same in JS
2. **' vs \` for interpolation** — only backticks
3. **Emoji length** — .length may not match visual chars`,
      tryIt: `Template literal profile card: name, role, member since year. Add includes check for '@' in email.`,
      quiz: quiz5([
        q("Interpolation needs…", ["Single quotes", "Backticks", "HTML only", "CSS"], 1),
        q("Strings are immutable means…", ["Cannot change original — methods return new", "Cannot read", "Always empty", "Are numbers"], 0),
        q("'hello'.includes('ell') is…", ["true", "false", "NaN", "null"], 0),
      ]),
    }
  ),

  "numbers": deep(
    32,
    "JavaScript numbers are IEEE 754 doubles. This lesson covers integers, floats, NaN, Infinity, parsing, and the famous 0.1 + 0.2 problem.",
    [
      "Perform arithmetic with numbers",
      "Parse strings with Number and parseInt",
      "Detect NaN with Number.isNaN",
      "Handle floating point rounding in money",
    ],
    {
      whatIs: `### Number type

\`\`\`javascript
const int = 42;
const float = 3.14;
const billion = 1e9;
const negative = -Infinity;
const notANumber = NaN;
\`\`\`

### Parsing

\`\`\`javascript
Number('42');       // 42
parseInt('42px', 10); // 42
parseFloat('3.14em'); // 3.14
\`\`\`

### Floating point gotcha

\`\`\`javascript
0.1 + 0.2; // 0.30000000000000004
(0.1 + 0.2).toFixed(1); // '0.3' string
\`\`\`

**Money:** store cents as integers (1999 = $19.99) or use decimal libraries.

### Special values

\`\`\`javascript
Number.isNaN(NaN);     // true
Number.isFinite(100);  // true
\`\`\``,
      whyUse: "Math, pricing, ratings, timers, coordinates, game physics.",
      whenToUse: "**Number()** clean strings. **parseInt** integers from mixed. **toFixed** display decimals — not for precise math.",
      steps: [
        { title: "0.1 + 0.2", body: "See float surprise — industry-wide JS issue." },
        { title: "Parse inputs", body: "Number vs parseInt on '42px'." },
        { title: "isNaN check", body: "Number.isNaN after bad parse." },
        { title: "toFixed money", body: "Display (19.99).toFixed(2)." },
        { title: "Cents pattern", body: "const cents = 1999; dollars = cents/100." },
      ],
      example: `\`\`\`javascript
function formatCents(cents) {
  return '$' + (cents / 100).toFixed(2);
}
console.log(formatCents(1999));
\`\`\``,
      realWorld: "Stripe amounts in cents. Star ratings as floats. Performance timing with performance.now().",
      commonMistakes: `1. **isNaN('hello')** — coerces; use Number.isNaN
2. **toFixed returns string**
3. **parseInt without radix**
4. **Comparing floats with ===**`,
      tryIt: `parsePrice('$19.99') stripping $ and returning number. Handle invalid → null.`,
      quiz: quiz5([
        q("0.1 + 0.2 === 0.3 is…", ["true", "false", "NaN", "undefined"], 1),
        q("Number.isNaN(NaN) is…", ["true", "false", "error", "null"], 0),
        q("parseInt('42px', 10) is…", ["42", "NaN", "0", "42px"], 0),
      ]),
    }
  ),
};
