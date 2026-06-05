import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART1_FLOW = {
  "comparisons": deep(
    28,
    "Comparison operators return true or false for branching. This lesson covers > < >= <= and sets up the critical difference between == and ===.",
    [
      "Use comparison operators to return booleans",
      "Understand type coercion in comparisons",
      "Prefer === for equality (covered next lesson)",
      "Chain comparisons in if statements",
    ],
    {
      whatIs: `### Comparison operators

| Operator | Meaning |
|----------|---------|
| \`>\` | greater than |
| \`<\` | less than |
| \`>=\` | greater or equal |
| \`<=\` | less or equal |
| \`==\` | loose equality (coercion) |
| \`===\` | strict equality (no coercion) |

\`\`\`javascript
console.log(2 > 1);        // true
console.log('2' > 1);      // true — '2' coerced to number
console.log('10' > '9');   // false! — string comparison, lexicographic
\`\`\`

**String comparison** compares character by character — '10' < '9' because '1' < '9'.

### Comparisons return boolean

\`\`\`javascript
const canVote = age >= 18; // boolean stored in variable
\`\`\``,
      whyUse: "Every if statement, filter, sort, and validation uses comparisons.",
      whenToUse: "**Numbers** — numeric compare. **Strings** — alphabetical sort (be careful). **Dates** — compare timestamps as numbers.",
      steps: [
        { title: "Numeric compares", body: "Test 5 > 3, 5 >= 5, 5 < 10." },
        { title: "String number trap", body: "'10' > '9' — false. Number('10') > Number('9') — true." },
        { title: "Store result", body: "`const adult = age >= 18` — boolean variable." },
        { title: "Use in if", body: "Combine with && for ranges: age >= 18 && age < 65." },
        { title: "Avoid == for now", body: "Use === — next lesson deep dive." },
      ],
      example: `\`\`\`javascript
const score = 85;
const passed = score >= 60;
const excellent = score >= 90;
console.log('Passed:', passed, 'Excellent:', excellent);
\`\`\``,
      realWorld: "Form validation: age >= 18, password.length >= 8. E-commerce: stock > 0. Leaderboards: score comparisons.",
      commonMistakes: `1. **String number lexical compare**
2. **Comparing objects with >** — NaN, use specific fields
3. **== when === needed**
4. **Floating point equality** — use epsilon or integer cents`,
      tryIt: `Write isTeen(age) returning true for 13-19 inclusive. Test 12, 15, 20.`,
      quiz: quiz5([
        q("'10' > '9' as strings is…", ["true", "false", "NaN", "undefined"], 1),
        q("score >= 60 returns…", ["number", "boolean", "string", "object"], 1),
        q("2 > 1 evaluates to…", ["true", "false", "1", "0"], 0),
      ]),
    }
  ),

  "equality-object-is": deep(
    32,
    "=== compares value and type without coercion. == coerces types and causes bugs. Object.is handles NaN and -0 edge cases. This lesson ends equality confusion permanently.",
    [
      "Use === and !== for all normal equality checks",
      "Explain why 0 == false but 0 === false",
      "Use Object.is for NaN and -0/+0 cases",
      "Compare object references vs deep equality",
    ],
    {
      whatIs: `### Strict equality ===

\`\`\`javascript
0 === false;      // false — different types
'5' === 5;        // false
5 === 5;          // true
null === undefined; // false
\`\`\`

No type conversion — types and values must match.

### Loose equality == (avoid)

\`\`\`javascript
0 == false;   // true — false → 0
'' == false;  // true
null == undefined; // true — special rule
\`\`\`

### Object.is — edge cases

\`\`\`javascript
NaN === NaN;              // false
Object.is(NaN, NaN);      // true
Object.is(-0, +0);        // false
\`\`\`

### Objects compare by reference

\`\`\`javascript
{a:1} === {a:1}; // false — different objects in memory
\`\`\``,
      whyUse: "=== prevents silent coercion bugs. Object.is for spec-perfect NaN checks. Reference equality explains React re-renders.",
      whenToUse: "**=== always** for primitives. **Object.is** rarely — NaN checks. **Deep equality** — lodash isEqual or JSON.stringify hack for simple objects.",
      steps: [
        { title: "=== pairs", body: "Run 0===false, '5'===5, 5===5 — predict each." },
        { title: "== trap", body: "0==false, ''==false — see coercion." },
        { title: "Object.is NaN", body: "Object.is(NaN, NaN) true." },
        { title: "Object reference", body: "const a={}; const b=a; a===b true. const c={}; a===c false." },
        { title: "Rule", body: "Lint rule eqeqeq: always ===." },
      ],
      example: `\`\`\`javascript
function isEmptyArray(arr) {
  return Array.isArray(arr) && arr.length === 0;
}
console.log(isEmptyArray([]));  // true
console.log(isEmptyArray([1])); // false
\`\`\``,
      realWorld: "React.memo shallow compare. API id === selectedId. Password confirm field === password field.",
      commonMistakes: `1. **== with false** — 0, '', null coerced
2. **Comparing object contents with ===**
3. **NaN checks with ===** — use Number.isNaN(x)
4. **== null checking both null and undefined** — idiomatic but learn explicitly first`,
      tryIt: `Predict then verify 5 pairs: [], 0==false, null===undefined, Object.is(NaN,NaN), {}==={}.`,
      quiz: quiz5([
        q("0 === false is…", ["true", "false", "null", "NaN"], 1),
        q("0 == false is…", ["true", "false", "undefined", "error"], 0),
        q("Object.is(NaN, NaN) is…", ["true", "false", "NaN", "null"], 0),
      ]),
    }
  ),

  "conditional-if": deep(
    30,
    "if/else runs code only when conditions are true. Ternary operator picks between two values. This lesson teaches branching for validation, routing, and game logic.",
    [
      "Write if, else if, and else chains",
      "Use ternary for simple value selection",
      "Combine conditions with && and ||",
      "Avoid deeply nested if without early return",
    ],
    {
      whatIs: `### if / else

\`\`\`javascript
let age = 20;
if (age >= 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}
\`\`\`

### else if chain

\`\`\`javascript
if (score >= 90) grade = 'A';
else if (score >= 80) grade = 'B';
else if (score >= 70) grade = 'C';
else grade = 'F';
\`\`\`

### Ternary operator

\`\`\`javascript
const label = age >= 18 ? 'Adult' : 'Minor';
\`\`\`

Expression form — use for **assignments**, not multi-line logic.

### Truthy/falsy in if

\`\`\`javascript
if (user) { /* runs if user not null/undefined */ }
\`\`\``,
      whyUse: "Apps must decide — show error, allow checkout, route admin vs user.",
      whenToUse: "**if/else** multiple branches. **Ternary** simple pick. **Early return** in functions to flatten nesting.",
      steps: [
        { title: "Basic if/else", body: "Age check — change age variable, re-run." },
        { title: "else if grades", body: "Implement grade calculator for 4 thresholds." },
        { title: "Ternary", body: "const status = loggedIn ? 'Hi' : 'Login';" },
        { title: "Combine conditions", body: "if (age >= 18 && hasId) allowEntry();" },
        { title: "Early return", body: "function process(user) { if (!user) return; ... }" },
      ],
      example: `\`\`\`javascript
function getShippingCost(total, isMember) {
  if (total >= 50) return 0;
  if (isMember) return 2.99;
  return 5.99;
}
\`\`\``,
      realWorld: "Permission gates, form validation messages, A/B feature flags, pricing tiers.",
      commonMistakes: `1. **= instead of === in condition**
2. **Nested ternaries** — unreadable
3. **if (x = 5)** assignment bug
4. **Not handling else** — missing edge case`,
      tryIt: `Write getTicketPrice(age): child <12 $5, teen <18 $8, adult $12. Test 3 ages.`,
      quiz: quiz5([
        q("Ternary age >= 18 ? 'A' : 'M' means…", ["Loop", "Pick A or M based on condition", "Define function", "Import module"], 1),
        q("else if runs when…", ["Always", "Previous if/else if false and its condition true", "Never", "Only on error"], 1),
        q("if (!user) return; is…", ["Early return guard", "Syntax error", "CSS", "Loop"], 0),
      ]),
    }
  ),

  "logical-operators": deep(
    32,
    "&&, ||, and ! combine boolean logic. Short-circuit evaluation skips unnecessary work. This lesson covers guard clauses and React-style conditional patterns.",
    [
      "Evaluate &&, ||, ! with truth tables",
      "Explain short-circuit behavior",
      "Use && for guard clauses safely",
      "Distinguish || from ?? for defaults",
    ],
    {
      whatIs: `### Logical operators

| Operator | Name | True when |
|----------|------|-----------|
| \`&&\` | AND | Both sides true |
| \`\\|\\|\` | OR | At least one true |
| \`!\` | NOT | Flips boolean |

\`\`\`javascript
console.log(true && false);  // false
console.log(true || false);  // true
console.log(!true);          // false
\`\`\`

### Short-circuit

\`\`\`javascript
false && console.log('skipped'); // doesn't log
true || console.log('skipped');  // doesn't log
\`\`\`

### Guard pattern

\`\`\`javascript
const city = user && user.address && user.address.city;
\`\`\`

Stops at first falsy — avoids error on null user.`,
      whyUse: "Combine validation checks. Conditional rendering. Default values (careful with || vs ??).",
      whenToUse: "**&&** all conditions required. **||** fallback (not for 0/'' defaults — use ??). **!** invert.",
      steps: [
        { title: "Truth tables", body: "Log all four && and || combos." },
        { title: "Short-circuit demo", body: "false && expensive() — expensive never runs." },
        { title: "Guard chain", body: "user && user.name on null user — undefined not error." },
        { title: "if with &&", body: "loggedIn && isAdmin && showPanel()." },
        { title: "|| vs ??", body: "0 || 10 → 10. 0 ?? 10 → 0." },
      ],
      example: `\`\`\`javascript
function canCheckout(cart, user) {
  return cart.length > 0 && user && user.paymentValid;
}
\`\`\``,
      realWorld: "React: {error && <ErrorBanner />}. Form: enable submit when all fields valid.",
      commonMistakes: `1. **0 && fn()** — 0 is falsy
2. **|| for 0 default** — use ??
3. **Long chains without parens**
4. **Confusing & bitwise with &&**`,
      tryIt: `Write canDrive(age, hasLicense) with &&. Test (20,true), (20,false), (15,true).`,
      quiz: quiz5([
        q("true && false equals…", ["true", "false", "null", "undefined"], 1),
        q("false && console.log('x') prints…", ["x", "nothing — short-circuit", "false", "error"], 1),
        q("0 || 10 vs 0 ?? 10 — second gives…", ["10", "0", "null", "undefined"], 1),
      ]),
    }
  ),

  "nullish-coalescing": deep(
    28,
    "?? returns the right side only when left is null or undefined — keeping valid 0 and empty strings. Essential for API defaults and React props.",
    [
      "Use ?? for null/undefined defaults",
      "Contrast ?? with || using 0 and ''",
      "Combine ?? with optional chaining",
      "Avoid mixing ?? and && without parentheses",
    ],
    {
      whatIs: `\`\`\`javascript
let count = 0;
console.log(count ?? 10);  // 0
console.log(count || 10);  // 10 — || treats 0 as falsy

let user;
console.log(user ?? 'Guest'); // Guest
\`\`\`

**Nullish** = only \`null\` and \`undefined\`.

\`\`\`javascript
const city = user?.address?.city ?? 'Unknown';
\`\`\``,
      whyUse: "API fields missing vs zero. Volume slider at 0. Empty string name field.",
      whenToUse: "**??** for config defaults. **??=** assign if nullish. **Not** when you want any falsy to trigger default.",
      steps: [
        { title: "?? vs || with 0", body: "Run both — see difference." },
        { title: "undefined user", body: "user ?? 'Guest'" },
        { title: "With ?.", body: "Chain optional access then ?? default." },
        { title: "'' and false", body: "'' ?? 'x' → ''. false ?? true → false." },
        { title: "getPort helper", body: "config.port ?? 3000" },
      ],
      example: `\`\`\`javascript
function resolveTheme(prefs) {
  return prefs?.theme ?? prefs?.systemTheme ?? 'light';
}
\`\`\``,
      realWorld: "React props: limit ?? 10. env vars: process.env.PORT ?? 3000.",
      commonMistakes: `1. **Mixing ?? and || without ()** — SyntaxError
2. **Using || when 0 valid**
3. **Replacing all || with ??** — different semantics`,
      tryIt: `resolveTheme tests: null, {theme:'dark'}, {theme:null, systemTheme:'dark'}, {}.`,
      quiz: quiz5([
        q("0 ?? 10 returns…", ["10", "0", "null", "false"], 1),
        q("?? triggers for…", ["null/undefined only", "all falsy", "only null", "only 0"], 0),
        q("'' ?? 'Guest' returns…", ["'Guest'", "''", "null", "undefined"], 1),
      ]),
    }
  ),

  "loops-while-for": deep(
    32,
    "for and while repeat code. for fits known counts; while fits unknown iterations. This lesson builds iteration habits before array methods.",
    [
      "Write for loop with init, condition, increment",
      "Write while loop with manual increment",
      "Choose for vs while appropriately",
      "Avoid infinite loops",
    ],
    {
      whatIs: `### for loop

\`\`\`javascript
for (let i = 0; i < 3; i++) {
  console.log('for:', i);
}
\`\`\`

1. \`let i = 0\` — start
2. \`i < 3\` — condition (checked before each iteration)
3. \`i++\` — increment after each iteration

### while loop

\`\`\`javascript
let n = 0;
while (n < 3) {
  console.log('while:', n);
  n++;
}
\`\`\`

Condition checked **before** each run — may run **zero** times.

### Infinite loop danger

\`\`\`javascript
while (true) { } // never stops — crash tab
\`\`\`

Always ensure condition becomes false.`,
      whyUse: "Process lists, repeat actions, polling, rendering rows.",
      whenToUse: "**for** known iterations. **while** read until done, game loops, stream processing.",
      steps: [
        { title: "for 0 to 2", body: "Predict output 0,1,2 before run." },
        { title: "while equivalent", body: "Rewrite same with while." },
        { title: "Sum loop", body: "let sum=0; for i 1..5 sum+=i → 15." },
        { title: "Use let not var", body: "for (let i...) — block scoped i." },
        { title: "Spot infinite", body: "Find missing increment bug in sample while." },
      ],
      example: `\`\`\`javascript
let total = 0;
for (let price of [9.99, 4.50, 2.00]) {
  total += price;
}
console.log(total.toFixed(2));
\`\`\`
(for...of preview — arrays lesson expands)`,
      realWorld: "Pagination loops, retry with backoff, animation frames, batch processing.",
      commonMistakes: `1. **Infinite while** — forgot increment
2. **var i in loops** — closure bugs
3. **off-by-one** — < vs <= confusion
4. **for everything** — map/filter often clearer`,
      tryIt: `Print multiplication table: 5 x 1 = 5 through 5 x 10 = 50 using for loop.`,
      quiz: quiz5([
        q("for (let i=0; i<3; i++) runs body…", ["3 times", "2 times", "forever", "0 times"], 0),
        q("while checks condition…", ["After each iteration only", "Before each iteration", "Never", "Once at end"], 1),
        q("Infinite loop risk when…", ["Condition never becomes false", "Using let", "Using console.log", "Using const"], 0),
      ]),
    }
  ),

  "do-while-loop": deep(
    24,
    "do...while runs the body at least once, then checks condition. Useful for menus and input validation that must run once.",
    [
      "Write do...while with correct semicolon syntax",
      "Explain difference from while",
      "Identify when at-least-once is required",
      "Avoid infinite do...while",
    ],
    {
      whatIs: `\`\`\`javascript
let i = 0;
do {
  console.log('do-while:', i);
  i++;
} while (i < 3);
\`\`\`

Body runs **first**, condition checked **after**. Runs **at least once** even if condition starts false.

\`\`\`javascript
let x = 10;
do { console.log(x); } while (x < 5); // logs 10 once
\`\`\``,
      whyUse: "Prompt at least once. Retry menu. Dice roll until six.",
      whenToUse: "**do...while** rare in web UI — more in CLI/games. **while/for** more common daily.",
      steps: [
        { title: "Run standard do-while", body: "0,1,2 output." },
        { title: "False from start", body: "Condition false initially — still one run." },
        { title: "Compare while", body: "Same with while — zero runs if false start." },
        { title: "Menu pattern", body: "Pseudo: show menu, get choice, while not quit." },
        { title: "Semicolon", body: "while (cond); — semicolon required after while line." },
      ],
      example: `\`\`\`javascript
let input;
do {
  input = Math.floor(Math.random() * 6) + 1;
  console.log('Rolled:', input);
} while (input !== 6);
console.log('Got a 6!');
\`\`\``,
      realWorld: "CLI tools, game loops, validation retry. Less common in React event-driven UI.",
      commonMistakes: `1. **Forgetting while semicolon**
2. **Using when while enough**
3. **Infinite do...while**`,
      tryIt: `do...while logs numbers 1,2,3 using counter starting at 1.`,
      quiz: quiz5([
        q("do...while runs body minimum…", ["0 times", "1 time", "10 times", "Never"], 1),
        q("Condition checked…", ["Before body", "After body", "Never", "Only at compile"], 1),
        q("do {} while (false) runs body…", ["once", "never", "twice", "forever"], 0),
      ]),
    }
  ),

  "break-continue": deep(
    26,
    "break exits a loop early; continue skips to next iteration. This lesson uses them for search and filter patterns inside loops.",
    [
      "Use break to stop loop when item found",
      "Use continue to skip current iteration",
      "Know break only exits innermost loop",
      "Prefer array methods when clearer",
    ],
    {
      whatIs: `\`\`\`javascript
for (let i = 0; i < 5; i++) {
  if (i === 2) continue; // skip printing 2
  if (i === 4) break;    // stop before 4
  console.log(i);
}
// 0, 1, 3
\`\`\`

**continue** — jump to next iteration.
**break** — exit loop entirely.

**Labels** — rare: \`outer: for(...) { break outer; }\``,
      whyUse: "Search with early exit. Skip invalid items. Game break on win.",
      whenToUse: "**break** found it / error. **continue** skip invalid. **for...of + break** search array.",
      steps: [
        { title: "continue demo", body: "Skip evens: if (i%2===0) continue." },
        { title: "break demo", body: "Search array for 'target' — break when found." },
        { title: "Nested loops", body: "break only exits inner — know limitation." },
        { title: "vs find()", body: "arr.find(x => x.id===5) — often cleaner." },
        { title: "Practice search", body: "Find first number > 100 in list." },
      ],
      example: `\`\`\`javascript
const ids = [3, 7, 12, 45];
let found = null;
for (const id of ids) {
  if (id > 10) { found = id; break; }
}
console.log(found); // 12
\`\`\``,
      realWorld: "Parsing until delimiter. Retry max 3 attempts then break. Skip disabled users in batch job.",
      commonMistakes: `1. **break in forEach** — doesn't break loop! use for...of
2. **continue in if/else confusion**
3. **Overusing when .find/.filter work**`,
      tryIt: `Loop 1-20: continue on multiples of 3, break at 17. Log others.`,
      quiz: quiz5([
        q("continue in a loop…", ["Exits loop", "Skips to next iteration", "Restarts program", "Throws error"], 1),
        q("break in nested loop exits…", ["All loops", "Innermost loop only", "Browser", "Function"], 1),
        q("arr.forEach + break…", ["Works", "Does not break forEach — use for...of", "Deletes array", "CSS error"], 1),
      ]),
    }
  ),

  "for-of-loop": deep(
    28,
    "for...of iterates values of iterables — arrays, strings, maps. Cleaner than index loops when you don't need the index.",
    [
      "Loop array elements with for...of",
      "Loop string characters",
      "Choose for...of vs classic for",
      "Know for...of doesn't loop plain object keys",
    ],
    {
      whatIs: `\`\`\`javascript
const fruits = ['apple', 'banana', 'cherry'];
for (const fruit of fruits) {
  console.log(fruit);
}

for (const char of 'hi') {
  console.log(char); // h, i
}
\`\`\`

Gets **values** directly — no \`fruits[i]\` index syntax.

**Iterable** — arrays, strings, Map, Set, NodeList.

**Not for plain objects** — use \`for...in\` or \`Object.keys\`.`,
      whyUse: "Readable loops. Works with any iterable. const element per iteration.",
      whenToUse: "**for...of** when index unnecessary. **entries()** when need index: \`for (const [i, v] of arr.entries())\`.",
      steps: [
        { title: "Array for...of", body: "Log each fruit." },
        { title: "String chars", body: "Count vowels in string with for...of." },
        { title: "Sum array", body: "let sum=0; for (const n of nums) sum+=n;" },
        { title: "vs for...in on array", body: "for...in gives indices as strings — avoid on arrays." },
        { title: "entries()", body: "for (const [i, val] of arr.entries()) when index needed." },
      ],
      example: `\`\`\`javascript
const prices = [9.99, 4.50, 2.00];
let total = 0;
for (const p of prices) total += p;
console.log(total.toFixed(2));
\`\`\``,
      realWorld: "DOM NodeList iteration. Processing API array results. Unicode-safe string iteration.",
      commonMistakes: `1. **for...of on plain {}** — not iterable
2. **for...in on arrays** — indices not values
3. **Reassigning const fruit** — use let if reassigning loop var`,
      tryIt: `for...of over ['JS','HTML','CSS'] — log uppercase each.`,
      quiz: quiz5([
        q("for...of on array gives…", ["Indices", "Values", "Keys only", "CSS"], 1),
        q("for...of on plain {a:1}…", ["Works", "Not iterable — error or avoid", "Always empty", "Returns keys"], 1),
        q("Iterate string characters use…", ["for...of", "for...in only", "switch", "typeof"], 0),
      ]),
    }
  ),

  "for-in-loop": deep(
    26,
    "for...in loops enumerable keys of objects. Use for plain objects; prefer for...of for arrays.",
    [
      "Loop object keys with for...in",
      "Access values with obj[key]",
      "Avoid for...in on arrays",
      "Know inherited keys can appear (hasOwnProperty)",
    ],
    {
      whatIs: `\`\`\`javascript
const user = { name: 'Alice', age: 25, city: 'London' };
for (const key in user) {
  console.log(key, user[key]);
}
\`\`\`

**key** is string — property name.

**Arrays:** for...in gives index strings "0","1" — use for...of instead.

**Inherited properties:** for...in may include prototype chain — use \`Object.hasOwn(user, key)\` filter.`,
      whyUse: "Iterate unknown object shape. Debug log object. Build from config keys.",
      whenToUse: "**for...in** plain objects. **Object.entries** modern alternative. **Not** arrays.",
      steps: [
        { title: "Object loop", body: "Log key + value pairs." },
        { title: "Object.entries compare", body: "for (const [k,v] of Object.entries(user))" },
        { title: "Array anti-pattern", body: "for...in on [10,20] — indices weird." },
        { title: "hasOwn filter", body: "Skip inherited with Object.hasOwn." },
        { title: "Summarize object", body: "Count numeric values in mixed object." },
      ],
      example: `\`\`\`javascript
const scores = { math: 90, english: 85 };
let sum = 0, count = 0;
for (const subject in scores) {
  if (Object.hasOwn(scores, subject)) {
    sum += scores[subject];
    count++;
  }
}
console.log('Average:', sum / count);
\`\`\``,
      realWorld: "Config normalization. Form field mapping. JSON object iteration.",
      commonMistakes: `1. **for...in on arrays**
2. **Order not guaranteed** for all keys historically
3. **Forgetting hasOwn** on polluted prototypes`,
      tryIt: `Object with 3 products and prices — for...in total value.`,
      quiz: quiz5([
        q("for...in on object gives…", ["Values", "Keys/property names", "Array buffer", "CSS"], 1),
        q("for...in on arrays is…", ["Recommended", "Usually wrong — use for...of", "Required", "Faster always"], 1),
        q("user[key] accesses…", ["CSS class", "Value for that key", "Prototype only", "typeof"], 1),
      ]),
    }
  ),

  "switch-statement": deep(
    28,
    "switch compares one value against many cases. Cleaner than long if/else chains for discrete options like menu days or HTTP status codes.",
    [
      "Write switch with case and break",
      "Use default for fallback",
      "Understand fall-through without break",
      "Know when switch vs object lookup",
    ],
    {
      whatIs: `\`\`\`javascript
const day = 3;
switch (day) {
  case 1: console.log('Mon'); break;
  case 2: console.log('Tue'); break;
  case 3: console.log('Wed'); break;
  default: console.log('Other');
}
\`\`\`

**break** stops matching — without it, execution **falls through** to next case.

\`\`\`javascript
switch (status) {
  case 200:
  case 201:
    console.log('Success');
    break;
  case 404:
    console.log('Not found');
    break;
}
\`\`\`

**Strict equality** — \`===\` under the hood.`,
      whyUse: "Menu actions, status codes, role permissions, calculator operators.",
      whenToUse: "**switch** many discrete values same variable. **Object map** very large sets. **if/else** ranges.",
      steps: [
        { title: "Basic switch", body: "Day number → weekday name." },
        { title: "default case", body: "Handle unknown input." },
        { title: "Fall-through intentional", body: "Group case 200 and 201." },
        { title: "Missing break bug", body: "Remove break — see double logs." },
        { title: "Refactor to object", body: "const days = {1:'Mon',...}; days[d];" },
      ],
      example: `\`\`\`javascript
function httpMessage(code) {
  switch (code) {
    case 200: return 'OK';
    case 404: return 'Not Found';
    case 500: return 'Server Error';
    default: return 'Unknown';
  }
}
\`\`\``,
      realWorld: "Redux reducers, API routers, game state machines, keyboard shortcuts.",
      commonMistakes: `1. **Forgetting break**
2. **switch on floating point**
3. **Huge switch** — object lookup or map cleaner`,
      tryIt: `switch on grade A/B/C/D/F from score ranges — or switch operator + - * /.`,
      quiz: quiz5([
        q("break in switch…", ["Ends case execution", "Deletes variable", "Loops forever", "Imports module"], 0),
        q("default runs when…", ["Always first", "No case matches", "Only on error", "Never"], 1),
        q("switch uses…", ["== loose", "=== strict comparison", "No comparison", "CSS match"], 1),
      ]),
    }
  ),

  "default-parameters": deep(
    26,
    "Default parameters fill in missing arguments. They make functions safer and APIs cleaner without manual undefined checks.",
    [
      "Define default values in parameter list",
      "Know defaults trigger for undefined only",
      "Combine defaults with destructuring later",
      "Avoid mutable object defaults",
    ],
    {
      whatIs: `\`\`\`javascript
function greet(name = 'Guest', greeting = 'Hello') {
  return \`\${greeting}, \${name}!\`;
}
console.log(greet());
console.log(greet('Alice', 'Hi'));
\`\`\`

Missing args → \`undefined\` → default used.

\`\`\`javascript
function log(msg, level = 'info') { ... }
log('hi');           // level info
log('err', 'error'); // level error
\`\`\`

**Only undefined triggers default** — \`greet(null)\` won't use 'Guest' for null.`,
      whyUse: "Optional config. Backward compatible API additions. Less boilerplate.",
      whenToUse: "**Defaults** for optional params. **Required params first**, optional with defaults after.",
      steps: [
        { title: "Call with zero args", body: "See Guest appear." },
        { title: "Pass undefined explicitly", body: "greet(undefined) — still default." },
        { title: "Pass null", body: "null not replaced — know difference." },
        { title: "Default expression", body: "function fn(x = getDefault()) — getDefault runs if x undefined." },
        { title: "Mutable default trap", body: "function bad(arr=[]) — shared array! Use arr = arr ?? [] inside." },
      ],
      example: `\`\`\`javascript
function createUser(name, role = 'user', active = true) {
  return { name, role, active };
}
\`\`\``,
      realWorld: "React component default props pattern (legacy). API wrappers with optional timeout=5000.",
      commonMistakes: `1. **Mutable default object/array**
2. **Defaults before required params** — syntax error
3. **Expecting null to trigger default**`,
      tryIt: `formatMoney(amount, currency='USD', decimals=2) — test missing args.`,
      quiz: quiz5([
        q("function f(x=5) f() returns…", ["undefined", "5", "null", "error"], 1),
        q("Default triggers when arg is…", ["undefined", "null", "0", "''"], 0),
        q("function f(a=[], b) is invalid because…", ["Optional before required? — actually b required after default a is OK in JS", "Defaults illegal", "Arrays illegal", "CSS"], 0),
      ]),
    }
  ),

  "function-expressions": deep(
    28,
    "Function expressions assign functions to variables. They are not hoisted like declarations — important for callbacks and conditional loading.",
    [
      "Write const fn = function() {} expression",
      "Contrast with function declaration hoisting",
      "Use expressions as callbacks",
      "Name function expressions for stack traces",
    ],
    {
      whatIs: `### Declaration

\`\`\`javascript
function add(a, b) { return a + b; }
\`\`\`

Hoisted — call before line.

### Expression

\`\`\`javascript
const sayHi = function(name) {
  return 'Hi, ' + name;
};
\`\`\`

Not hoisted — \`sayHi\` in TDZ until line runs.

### Named expression

\`\`\`javascript
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
\`\`\`

\`fact\` visible inside for recursion.`,
      whyUse: "Pass as values. Conditional assignment. Matches const/let style.",
      whenToUse: "**Expression** callbacks, object methods as values. **Declaration** top-level helpers.",
      steps: [
        { title: "Write expression", body: "const double = function(n) { return n*2; }" },
        { title: "Hoisting test", body: "Try call before const — error." },
        { title: "Pass to function", body: "[1,2,3].map(function(n){ return n*2; })" },
        { title: "Named recursion", body: "factorial named expression." },
        { title: "Arrow preview", body: "const add = (a,b) => a+b — shorter expression." },
      ],
      example: `\`\`\`javascript
const operations = {
  add: function(a, b) { return a + b; },
  sub: function(a, b) { return a - b; },
};
\`\`\``,
      realWorld: "Event listeners. Array methods. Module pattern before ES modules.",
      commonMistakes: `1. **Call before assignment**
2. **Anonymous stack traces** — name helpful
3. **Mixing declaration order**`,
      tryIt: `const apply — takes fn and x, returns fn(x). Test with square function.`,
      quiz: quiz5([
        q("Function expression hoisting…", ["Fully hoisted", "Not hoisted like declaration", "Only in Node", "CSS"], 1),
        q("const f = function(){} — f is…", ["A variable holding a function", "A CSS rule", "HTML tag", "Database"], 0),
        q("Named function expression helps…", ["Recursion inside itself", "CSS color", "WiFi", "HTML parse"], 0),
      ]),
    }
  ),

  "arrow-functions": deep(
    32,
    "Arrow functions are concise function syntax with lexical this. Essential for callbacks, array methods, and React — but not for object methods needing dynamic this.",
    [
      "Write arrow functions with 0, 1, and 2+ parameters",
      "Use implicit return for one-expression bodies",
      "Explain arrow functions have no own this",
      "Choose arrow vs regular function appropriately",
    ],
    {
      whatIs: `\`\`\`javascript
const add = (a, b) => a + b;
const square = x => x * x;
const greet = () => 'Hello!';
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
\`\`\`

| Syntax | When |
|--------|------|
| \`() => expr\` | No params |
| \`x => expr\` | One param (parens optional) |
| \`(a,b) => expr\` | Multiple params |
| \`() => { statements }\` | Block body — need explicit return |

### No own \`this\`

Arrow inherits \`this\` from surrounding scope — critical for React class issues and event handlers (covered in this-keyword lesson).`,
      whyUse: "Shorter callbacks. Readable map/filter. React event handlers in functional components.",
      whenToUse: "**Arrow** callbacks, short transforms. **Regular** object methods, constructors, when you need \`arguments\` object.",
      steps: [
        { title: "One-liners", body: "add, square, greet — implicit return." },
        { title: "Block body", body: "(x) => { const y = x*2; return y; }" },
        { title: "map callback", body: "Double array with arrow in map." },
        { title: "vs function", body: "Object method — regular function for dynamic this." },
        { title: "Return object", body: "() => ({a:1}) — parens around object." },
      ],
      example: `\`\`\`javascript
const users = [{name:'Alice'}, {name:'Bob'}];
const names = users.map(u => u.name);
const hasAlice = users.some(u => u.name === 'Alice');
\`\`\``,
      realWorld: "Every React onClick={() => ...}. Every .filter in data processing. Express middleware.",
      commonMistakes: `1. **Arrow as object method** — wrong this
2. **Implicit return object without ()**
3. **Arrow constructor** — SyntaxError
4. **Overusing for readability** — long logic → named function`,
      tryIt: `Arrow functions: isEven, filter evens from array, reduce sum.`,
      quiz: quiz5([
        q("x => x * 2 returns…", ["Implicit return x*2", "undefined always", "Syntax error", "CSS"], 0),
        q("Arrow functions have own this?", ["Yes", "No — lexical this", "Only in Node", "Only in CSS"], 1),
        q("Return object from arrow…", ["() => {a:1}", "() => ({a:1})", "() => a:1", "() => [a:1]"], 1),
      ]),
    }
  ),
};
