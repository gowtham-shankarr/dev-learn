import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART10_REGEXP_SHADOW = {
  "shadow-dom": deep(
    34,
    "Shadow DOM creates a hidden subtree attached to an element — styles and markup inside stay encapsulated. This lesson attaches a shadow root and renders isolated UI.",
    [
      "Call attachShadow({ mode: 'open' }) on a custom element",
      "Explain open vs closed shadow root",
      "Render HTML and CSS inside shadowRoot",
      "Understand why global CSS does not pierce shadow boundary",
    ],
    {
      whatIs: `**Shadow DOM** is a separate DOM tree **inside** an element:

\`\`\`javascript
class UserCard extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    shadow.innerHTML = \`
      <style>
        .card { padding: 1rem; border: 1px solid #ccc; border-radius: 8px; }
        h2 { margin: 0; color: navy; }
      </style>
      <div class="card">
        <h2><slot name="title">Default</slot></h2>
        <slot></slot>
      </div>
    \`;
  }
}
customElements.define('user-card', UserCard);
\`\`\`

\`\`\`html
<!-- Global CSS h2 { color: red } does NOT affect shadow h2 -->
<user-card>
  <span slot="title">Alice</span>
  <p>Developer</p>
</user-card>
\`\`\`

| mode | Meaning |
|------|---------|
| open | shadowRoot accessible via element.shadowRoot |
| closed | shadowRoot hidden — rare, harder to debug |

**Light DOM** = your original children. **Shadow DOM** = internal template rendered by component.`,
      whyUse: "Widget libraries ship CSS that cannot be broken by host page styles. Conflicting .button classes solved.",
      whenToUse: "**Shadow DOM** encapsulated components. **No shadow** quick prototypes only — styles leak.",
      steps: [
        { title: "attachShadow", body: "Once per element in constructor." },
        { title: "innerHTML template", body: "<style> + markup inside shadow." },
        { title: "Verify isolation", body: "Global CSS does not change shadow styles." },
        { title: "element.shadowRoot", body: "open mode — DevTools shows #shadow-root." },
        { title: "Slots next", body: "Project light DOM children into shadow — next lesson." },
      ],
      example: `\`\`\`javascript
const el = document.querySelector('user-card');
console.log(el.shadowRoot); // open mode only
console.log(el.shadowRoot.querySelector('h2').textContent);
\`\`\``,
      realWorld: "Chrome built-in elements (video, input) use shadow DOM. Material Web Components. Every Lit component.",
      commonMistakes: `1. **attachShadow twice** — throws error
2. **Expecting global CSS to style inside** — by design it won't
3. **closed mode for security** — not real security, just obscurity
4. **Querying shadow children from document** — use shadowRoot.querySelector`,
      tryIt: `Create a custom element with shadow DOM and internal red heading. Add global h2 { color: blue } — confirm shadow stays red.`,
      quiz: quiz5([
        q("attachShadow creates…", ["A fetch request", "An encapsulated DOM subtree", "A cookie", "IndexedDB store"], 1),
        q("Global page CSS on shadow internals…", ["Always applies", "Does not cross shadow boundary", "Deletes shadow", "Runs fetch"], 1),
        q("mode: 'open' means…", ["No shadow DOM", "shadowRoot is accessible", "Closed to JavaScript", "CSS only"], 1),
      ]),
    }
  ),

  "template-element": deep(
    28,
    "The HTML template element holds markup that is inert until cloned — scripts don't run, images don't load. Web components clone template content into shadow roots for efficient reuse.",
    [
      "Use <template> to store reusable HTML fragments",
      "Clone content with template.content.cloneNode(true)",
      "Explain why template content is inert",
      "Combine template with custom elements",
    ],
    {
      whatIs: `\`\`\`html
<template id="card-tpl">
  <style>
    .card { border: 1px solid #ddd; padding: 1rem; }
  </style>
  <div class="card">
    <h3></h3>
    <p class="body"></p>
  </div>
</template>
\`\`\`

\`\`\`javascript
const tpl = document.querySelector('#card-tpl');
const clone = tpl.content.cloneNode(true);

clone.querySelector('h3').textContent = 'Todo';
clone.querySelector('.body').textContent = 'Learn templates';

document.body.append(clone); // now active in DOM
\`\`\`

| Feature | Behavior |
|---------|----------|
| In document | Not rendered, not interactive |
| .content | DocumentFragment with children |
| cloneNode(true) | Deep copy for each instance |

**One template, many instances** — efficient for lists and web components.`,
      whyUse: "Define markup once. Avoid duplicate innerHTML strings. Standard pattern in Lit (html\`\` under the hood).",
      whenToUse: "**template** repeated UI structures. **innerHTML string** one-off simple inserts. **JSX** in React instead of template element.",
      steps: [
        { title: "Define template", body: "HTML <template id='...'> with full fragment." },
        { title: "content property", body: "DocumentFragment — not a normal element child." },
        { title: "cloneNode(true)", body: "Deep clone before each insert." },
        { title: "Fill slots", body: "Query clone and set text before append." },
        { title: "In shadow", body: "append clone to shadowRoot in constructor." },
      ],
      example: `\`\`\`javascript
class TplCard extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    const tpl = document.getElementById('card-tpl');
    root.append(tpl.content.cloneNode(true));
  }
}
\`\`\``,
      realWorld: "Lit render templates. Stencil.js. Native dialog and table row patterns before frameworks.",
      commonMistakes: `1. **Appending template itself** — append clone of .content
2. **Expecting template to render** — invisible until cloned
3. **Shallow clone** — cloneNode(false) misses nested nodes
4. **IDs duplicated** — change IDs per instance or use classes`,
      tryIt: `Create a template for a list item. Clone it 3 times with different text into a ul.`,
      quiz: quiz5([
        q("template content before clone is…", ["Visible on page", "Inert — not rendered", "Always focused", "A WebSocket"], 1),
        q("cloneNode(true) means…", ["Shallow copy", "Deep copy including children", "Delete template", "Parse JSON"], 1),
        q("template.content returns…", ["A string", "DocumentFragment", "Promise", "RegExp"], 1),
      ]),
    }
  ),

  "shadow-dom-slots": deep(
    30,
    "Slots project light DOM children into designated places in shadow markup — like React children but native. Named slots let callers target specific insertion points.",
    [
      "Use default <slot> for unmarked children",
      "Use slot name attribute for named slots",
      "Assign light DOM with slot attribute",
      "Style slotted content with ::slotted()",
    ],
    {
      whatIs: `\`\`\`javascript
// Shadow template inside custom element
\`
  <header><slot name="title">Untitled</slot></header>
  <main><slot></slot></main>
  <footer><slot name="footer"></slot></footer>
\`
\`\`\`

\`\`\`html
<article-card>
  <h1 slot="title">My Post</h1>
  <p>Body paragraph goes to default slot.</p>
  <small slot="footer">© 2026</small>
</article-card>
\`\`\`

| Concept | Role |
|---------|------|
| <slot> | Placeholder in shadow |
| slot="name" on child | Routes element to named slot |
| Default slot | Children without slot attribute |

\`\`\`css
/* Inside shadow stylesheet */
::slotted(h1) { color: crimson; }
::slotted(*) { margin: 0.25rem 0; }
\`\`\`

Slotted nodes **stay in light DOM** for accessibility — screen readers traverse them.`,
      whyUse: "Flexible components — same shell, different content. Like passing children to <Button> in React.",
      whenToUse: "**Slots** customizable component interiors. **No slots** fully self-contained widgets.",
      steps: [
        { title: "Default slot", body: "<slot></slot> catches unslotted children." },
        { title: "Named slot", body: "<slot name='icon'> fallback if empty." },
        { title: "slot attribute", body: "Child slot='icon' maps to name." },
        { title: "::slotted", body: "Limited styling of projected content from shadow CSS." },
        { title: "Fallback content", body: "Text inside <slot> shows when nothing projected." },
      ],
      example: `\`\`\`javascript
// assignedNodes tells what's in a slot
const slot = shadowRoot.querySelector('slot[name="title"]');
console.log(slot.assignedNodes({ flatten: true }));
\`\`\``,
      realWorld: "Design system Card, Modal, Layout components. Web component tabs with slotted panels.",
      commonMistakes: `1. **slot attribute on wrong element** — must be direct child (mostly)
2. **Expecting full style isolation on slotted** — ::slotted limited
3. **Forgetting fallback** — empty slot looks broken
4. **Confusing slot name with id** — slot attribute not id`,
      tryIt: `Build dialog-box with slots for title and body. Pass different content from three usages in HTML.`,
      quiz: quiz5([
        q("slot='title' on a child maps to…", ["Any div", "slot name='title' in shadow", "document.cookie", "fetch URL"], 1),
        q("Slotted content lives in…", ["Shadow DOM only", "Light DOM but displays in slot", "IndexedDB", "CSS file"], 1),
        q("::slotted() is used in…", ["Global CSS only", "Shadow stylesheet", "JSON", "WebSocket"], 1),
      ]),
    }
  ),

  "shadow-dom-styling": deep(
    30,
    "Styles inside shadow DOM are scoped by default — selectors don't leak in or out. This lesson covers :host, CSS variables for theming, and ::slotted limitations.",
    [
      "Write scoped CSS inside shadow <style>",
      "Use :host and :host() to style the custom element",
      "Expose theme tokens with CSS custom properties",
      "Understand ::slotted styling limits",
    ],
    {
      whatIs: `### Encapsulation rules

- Shadow **internal** selectors don't affect outside page
- Outside **global** selectors don't affect shadow (except inherited properties like font-family)

\`\`\`css
/* Inside shadow stylesheet */
:host {
  display: block;
  --accent: hotpink;
}

:host([disabled]) {
  opacity: 0.5;
  pointer-events: none;
}

button {
  background: var(--accent);
}

::slotted(a) {
  color: var(--accent);
}
\`\`\`

Host page can theme without piercing shadow:

\`\`\`css
my-button { --accent: #2563eb; }
\`\`\`

### ::part() (advanced)

Elements with \`exportparts\` allow styled parts from outside — used in design systems for limited styling hooks.`,
      whyUse: "Ship components that look correct on any page. Let consumers theme via CSS variables without breaking internals.",
      whenToUse: "**:host** component box model. **CSS variables** theming API. **::slotted** light DOM children appearance.",
      steps: [
        { title: ":host display", body: "Custom elements default inline — :host { display: block }." },
        { title: "Attribute selectors", body: ":host([variant='danger']) for modes." },
        { title: "CSS variables", body: "Define --token in :host, use var() inside." },
        { title: "Inherited props", body: "font-family, color may inherit from outside." },
        { title: "No global leaks", body: "button inside shadow won't style page buttons." },
      ],
      example: `\`\`\`javascript
// Shadow CSS
\`
  :host { --size: 1rem; display: inline-block; }
  .badge { padding: var(--size); background: #eee; }
\`
\`\`\`

\`\`\`css
/* Page themes the component */
status-badge { --size: 0.5rem; }
\`\`\``,
      realWorld: "Material Design tokens on web components. Salesforce theming. Cross-framework design systems.",
      commonMistakes: `1. **Trying to style shadow internals from page** — use variables or parts
2. **Forgetting :host display** — layout breaks
3. **::slotted complex selectors** — only simple selectors allowed
4. **Duplicating all global resets** — inherit what you can`,
      tryIt: `Shadow component with :host and --primary-color. Page sets variable to two colors on two instances.`,
      quiz: quiz5([
        q(":host selects…", ["The shadow root only", "The custom element host", "document.body", "fetch response"], 1),
        q("Page can theme shadow via…", ["Breaking encapsulation", "CSS custom properties on host", "innerHTML only", "Cookies"], 1),
        q("Shadow internal button styles…", ["Style all page buttons", "Only shadow buttons", "Delete DOM", "Run RegExp"], 1),
      ]),
    }
  ),

  "regexp-patterns-flags": deep(
    32,
    "Regular expressions match patterns in strings — literals /pattern/flags or new RegExp('pattern', 'flags'). This lesson covers syntax, common flags, and when regex beats string methods.",
    [
      "Create regex with /pattern/ and new RegExp()",
      "Use flags i, g, m, s and know their effects",
      "Test patterns with .test() and .exec()",
      "Escape special regex characters in patterns",
    ],
    {
      whatIs: `\`\`\`javascript
const re1 = /hello/i;           // literal — i = case insensitive
const re2 = new RegExp('hello', 'i');

console.log(re1.test('Hello World')); // true

// Common flags
// i — ignore case
// g — global, find all matches (not just first)
// m — multiline ^ $ match line boundaries
// s — dotall, . matches newlines

const digits = /\\d+/g;
console.log('a1b22c'.match(digits)); // ['1', '22']

// Special chars must be escaped in pattern: . * + ? ^ $ { } [ ] \\ | ( )
const price = /\\$\\d+\\.\\d{2}/;
console.log(price.test('$19.99')); // true
\`\`\`

| Method | Returns |
|--------|---------|
| re.test(str) | boolean |
| re.exec(str) | match array or null |
| str.match(re) | matches (depends on g flag) |`,
      whyUse: "Validate emails, parse logs, extract IDs, search-replace in editors. Ubiquitous in forms and data cleaning.",
      whenToUse: "**RegExp** pattern matching. **includes/startsWith** simple substring. **Parser** for complex structured text (HTML, JSON).",
      steps: [
        { title: "Literal vs constructor", body: "/pat/flags or new RegExp('pat','flags') for dynamic patterns." },
        { title: "test()", body: "Quick boolean check — re.test(str)." },
        { title: "g flag", body: "Without g, methods stop at first match." },
        { title: "Escape backslash", body: "In strings '\\\\d' — in literals /\\d/." },
        { title: "Special chars", body: "Escape . * + ? etc. when matching literally." },
      ],
      example: `\`\`\`javascript
function isValidUsername(name) {
  return /^[a-z][a-z0-9_]{2,15}$/i.test(name);
}
console.log(isValidUsername('alice'));  // true
console.log(isValidUsername('2bad'));   // false
\`\`\``,
      realWorld: "Password strength checks. Syntax highlighting. grep and IDE search. Apache log parsing.",
      commonMistakes: `1. **Forgetting g on replace-all** — only first replaced
2. **Double-escaping in strings** — \\\\d in string vs \\d in literal
3. **Regex for HTML parsing** — use DOM parser instead
4. **Catastrophic backtracking** — avoid nested quantifiers on long input`,
      tryIt: `Write /hello/i and test three strings. Use /\\d+/g on 'a1b22' and log match array.`,
      quiz: quiz5([
        q("Flag i means…", ["Global all matches", "Case insensitive", "Multiline only", "JSON mode"], 1),
        q("re.test('Hello') with /hello/i returns…", ["false", "true", "null", "throws always"], 1),
        q("Flag g on match means…", ["One match only", "Find all matches", "Ignore case", "Delete string"], 1),
      ]),
    }
  ),

  "regexp-character-classes": deep(
    30,
    "Character classes match one character from a set — digits, word chars, or custom ranges in brackets. This lesson covers \\d \\w \\s, [abc], and negated [^abc].",
    [
      "Use shorthand classes \\d \\w \\s and uppercase negations",
      "Build custom classes with [ ] and ranges",
      "Negate with [^ ]",
      "Match unicode and special cases carefully",
    ],
    {
      whatIs: `\`\`\`javascript
// Shorthand classes
/\\d/.test('5');    // digit [0-9]
/\\w/.test('a');    // word [A-Za-z0-9_]
/\\s/.test(' ');    // whitespace

/\\D/.test('a');    // non-digit
/\\W/.test('!');    // non-word
/\\S/.test('x');    // non-whitespace

// Custom class — one char from set
/[aeiou]/.test('e');     // true
/[a-z]/.test('M');       // false — lowercase only
/[A-Za-z0-9]/.test('Z'); // true

// Negated class
/[^0-9]/.test('a');  // true — not a digit
/[^aeiou]/.test('b'); // true

// Phone fragment
const phone = /\\d{3}-\\d{4}/;
console.log(phone.test('555-1234')); // true
\`\`\`

| Pattern | Matches |
|---------|---------|
| [abc] | a, b, or c |
| [a-z] | any lowercase letter |
| [^abc] | anything except a, b, c |
| . | any char (except newline without s flag) |`,
      whyUse: "Validate phone, postal code, hex color, alphanumeric IDs — precise single-character rules.",
      whenToUse: "**Character classes** per-char constraints. **Anchors ^ $** full string validation. **Multiple classes** for format patterns.",
      steps: [
        { title: "Shorthand", body: "\\d \\w \\s — memorize the big three." },
        { title: "Custom brackets", body: "[A-Z] range inside class." },
        { title: "Negation", body: "[^...] means NOT in set." },
        { title: "Dot literal", body: "Match period as \\. outside or [.] inside class." },
        { title: "Combine", body: "/^[a-z]+$/ — full string lowercase letters." },
      ],
      example: `\`\`\`javascript
const hexColor = /^#[0-9A-Fa-f]{6}$/;
console.log(hexColor.test('#FF5733')); // true
console.log(hexColor.test('#GGG'));    // false
\`\`\``,
      realWorld: "Form validators. Credit card BIN patterns. Log level extractors ([ERROR]).",
      commonMistakes: `1. **[-] range typo** — [-a] puts - first; [a-z] is range
2. **. means any char** — escape as \\. for literal dot
3. **\\w is ASCII-centric** — unicode letters may need \\p{L} with u flag
4. **Class matches ONE char** — use + for sequences`,
      tryIt: `Test /^\\d{3}-\\d{4}$/ on '555-1234' and '55-123'. Build [aeiou] tester for five vowel strings.`,
      quiz: quiz5([
        q("\\d matches…", ["Any letter", "A digit 0-9", "Whitespace only", "Start of string"], 1),
        q("[^abc] means…", ["Only a b c", "Any char except a, b, c", "Exactly abc", "Global flag"], 1),
        q("[0-9] matches…", ["Nine chars", "One digit character", "Nothing", "Word char"], 1),
      ]),
    }
  ),

  "regexp-quantifiers": deep(
    30,
    "Quantifiers repeat the previous token — +, *, ?, {n,m}. This lesson controls how many times a pattern element matches and avoids greedy pitfalls.",
    [
      "Use + * ? for one-or-more, zero-or-more, optional",
      "Use {n} and {n,m} for exact and bounded counts",
      "Understand greedy vs lazy quantifiers",
      "Combine quantifiers with groups for repetition",
    ],
    {
      whatIs: `\`\`\`javascript
/a+/.test('aaa');      // one or more a
/a*/.test('');         // zero or more — empty matches!
/a?/.test('');          // zero or one — optional

/colou?r/.test('color');  // true — u optional
/colou?r/.test('colour'); // true

/\\d{3}/.test('1234');    // true — 3 digits somewhere
/^\\d{3}$/.test('1234');  // false — entire string must be 3 digits

/a{2,4}/.test('aaa');     // 2 to 4 a's

// Greedy (default) vs lazy
const greedy = /<.*>/;
console.log('<a><b>'.match(greedy)[0]); // '<a><b>' — eats everything

const lazy = /<.*?>/;
console.log('<a><b>'.match(lazy)[0]); // '<a>' — shortest match
\`\`\`

| Quantifier | Meaning |
|------------|---------|
| * | 0 or more |
| + | 1 or more |
| ? | 0 or 1 |
| {3} | exactly 3 |
| {2,5} | 2 to 5 |
| *? +? ?? | lazy versions |`,
      whyUse: "Optional file extensions, repeated separators, HTML-ish tags (careful), variable-length IDs.",
      whenToUse: "**Quantifiers** variable length. **No quantifier** exact single char. **Lazy** when shortest match needed.",
      steps: [
        { title: "Optional ?", body: "colou?r — British and American spelling." },
        { title: "Exact {n}", body: "\\d{4} for four-digit year." },
        { title: "Range {n,m}", body: "Password length {8,64}." },
        { title: "Greedy default", body: ".* goes as far as possible." },
        { title: "Lazy *?", body: "Add ? after quantifier for shortest." },
      ],
      example: `\`\`\`javascript
const tag = /<title>.*?<\\/title>/;
const html = '<title>Page</title><body>';
console.log(html.match(tag)[0]); // <title>Page</title>
\`\`\``,
      realWorld: "CSV field splitting. URL path segment matching. Stripping optional query params.",
      commonMistakes: `1. **.* on huge strings** — catastrophic backtracking risk
2. **Forgetting ^ $** — \\d{4} matches substring not whole
3. **a+ vs a{1,}** — same meaning, pick readable form
4. **Lazy when greedy needed** — wrong match boundaries`,
      tryIt: `Test /a+/, /a?/, /\\d{2,4}/ on sample strings. Compare greedy vs lazy on '<div></div><div></div>'.`,
      quiz: quiz5([
        q("? quantifier means…", ["One or more", "Zero or one", "Exactly two", "Global flag"], 1),
        q("\\d{4} without anchors matches…", ["Only entire string", "Four digits somewhere in string", "Nothing ever", "Letters only"], 1),
        q("Lazy .*? matches…", ["Longest possible", "Shortest possible", "No characters", "Only digits"], 1),
      ]),
    }
  ),

  "regexp-capturing-groups": deep(
    32,
    "Parentheses create capturing groups — extract parts of a match for replacement and parsing. This lesson covers groups, backreferences, and non-capturing (?:) groups.",
    [
      "Create capturing groups with ( )",
      "Access captures from match result indices",
      "Use $1 $2 in replace strings",
      "Use (?: ) for grouping without capture",
    ],
    {
      whatIs: `\`\`\`javascript
const match = 'John 25'.match(/(\\w+) (\\d+)/);
console.log(match[0]); // 'John 25' — full match
console.log(match[1]); // 'John' — group 1
console.log(match[2]); // '25'   — group 2

// Named groups (modern)
const m = '2026-06-05'.match(/(?<year>\\d{4})-(?<month>\\d{2})/);
console.log(m.groups.year);  // 2026
console.log(m.groups.month); // 06

// Replace with captures
'John 25'.replace(/(\\w+) (\\d+)/, '$2 years: $1');
// '25 years: John'

// Non-capturing — group for quantifier only
/(?:https?:\\/\\/)[^\\s]+/.test('https://x.com'); // true
\`\`\`

| Syntax | Purpose |
|--------|---------|
| (abc) | Capture group 1, 2, … |
| (?:abc) | Group without capture |
| (?<name>…) | Named capture |
| \\1 in pattern | Backreference to group 1 |`,
      whyUse: "Parse dates, names, URLs into parts. Regex replace with reordered segments. Log format extraction.",
      whenToUse: "**Capturing** extract fields. **(?:)** when you need grouping but not numbered $1. **split** simpler delimiter cuts.",
      steps: [
        { title: "match indices", body: "match[1] first group, match[2] second." },
        { title: "replace $n", body: "'$1' inserts capture in replacement string." },
        { title: "Named groups", body: "m.groups.name — readable access." },
        { title: "Non-capturing", body: "(?:https?) — don't shift group numbers." },
        { title: "Nested groups", body: "Numbered left to right by opening (." },
      ],
      example: `\`\`\`javascript
function parsePoint(str) {
  const m = str.match(/^\\((\\d+),\\s*(\\d+)\\)$/);
  if (!m) return null;
  return { x: Number(m[1]), y: Number(m[2]) };
}
console.log(parsePoint('(10, 20)')); // { x: 10, y: 20 }
\`\`\``,
      realWorld: "Date reformatting in spreadsheets. URL router path params. sed-style text transforms.",
      commonMistakes: `1. **Wrong $ in replace** — '$$1' vs '$1' escaping rules
2. **Extra captures shift numbers** — use (?:) to avoid
3. **Undefined groups** — optional groups may be undefined
4. **match without g** — only first match returned`,
      tryIt: `Parse 'Alice 30' with /(\\w+) (\\d+)/. Log both groups. replace to '30: Alice'.`,
      quiz: quiz5([
        q("match[1] is…", ["Full match", "First capturing group", "CSS class", "fetch status"], 1),
        q("(?:abc) is…", ["Named group", "Non-capturing group", "Global flag", "Character class"], 1),
        q("replace with $1 inserts…", ["Literal dollar one", "First capture text", "Entire string twice", "Nothing"], 1),
      ]),
    }
  ),

  "regexp-methods": deep(
    32,
    "String and RegExp methods work together — match, replace, search, split. This lesson maps which method to use and how the g flag changes return values.",
    [
      "Use str.match, replace, search, split with regex",
      "Use re.test, exec, and flags correctly",
      "Choose replace vs replaceAll for global substitution",
      "Handle null returns from match",
    ],
    {
      whatIs: `\`\`\`javascript
const str = 'a1b2c3';

// String methods
str.match(/\\d/g);           // ['1','2','3']
str.match(/\\d/);            // ['1', ...] with index — no g
str.search(/\\d/);           // 1 — index of first match or -1
str.replace(/\\d/g, 'X');    // 'aXbXcX'
str.replaceAll('a', 'z');    // string only — or /a/g
str.split(/[,\\s]+/);        // split on comma or whitespace

// RegExp methods
/\\d+/.test(str);            // true
const re = /\\d/g;
re.exec(str);                // { 0:'1', index:1 } — advance with g
re.exec(str);                // next match '2'

// replace with function
'John 25'.replace(/(\\w+) (\\d+)/, (_, name, age) => {
  return name + ' is ' + age;
});
\`\`\`

| Task | Method |
|------|--------|
| Boolean check | re.test(str) |
| First match index | str.search(re) |
| All matches | str.match(/re/g) or matchAll |
| Transform | str.replace(re, repl) |
| Tokenize | str.split(re) |`,
      whyUse: "Data cleaning pipelines, template engines, input masks, code formatters — all string method + regex combos.",
      whenToUse: "**test** yes/no. **match/matchAll** extract. **replace** transform. **split** parse lists.",
      steps: [
        { title: "test vs match", body: "test → boolean; match → array or null." },
        { title: "g on match", body: "With g: all matches array. Without: details + groups." },
        { title: "replaceAll", body: "String replaceAll or replace with /g." },
        { title: "replace callback", body: "Function receives captures as args." },
        { title: "matchAll iterator", body: "[...str.matchAll(/re/g)] for all with groups." },
      ],
      example: `\`\`\`javascript
function maskEmail(email) {
  return email.replace(
    /^(.{2})(.*)(@.+)$/,
    (_, start, middle, domain) => start + '*'.repeat(middle.length) + domain
  );
}
console.log(maskEmail('alice@example.com'));
\`\`\``,
      realWorld: "IDE find-replace. ESLint auto-fix rules. Markdown parsers. Phone number formatting.",
      commonMistakes: `1. **match returns null** — always null-check before [0]
2. **replace without g** — only first occurrence
3. **Mutating g regex** — exec loop shares lastIndex state
4. **replace string $ rules** — $$ for literal dollar`,
      tryIt: `'a1b2'.replace(/\\d/g, 'X'). Log. split 'a,b, c' on /[,\\s]+/. test /\\d/ on 'hello'.`,
      quiz: quiz5([
        q("str.search(/x/) returns…", ["Match array", "Index or -1", "Boolean", "RegExp object"], 1),
        q("replace without g flag…", ["Replaces all", "Replaces first match only", "Throws", "Returns null always"], 1),
        q("str.match(/\\d/g) on 'a1b2' returns…", ["null", "['1','2']", "true", "1"], 1),
      ]),
    }
  ),
};
