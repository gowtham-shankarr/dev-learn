import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART3_DOM = {
  "dom-tree": deep(
    32,
    "The DOM is the browser's live tree of your HTML — JavaScript can read and change every node. This lesson teaches document, nodes, and traversal so interactive pages finally make sense.",
    [
      "Explain DOM as a tree of nodes built from HTML",
      "Use document and document.body as entry points",
      "Distinguish element nodes from text nodes",
      "Traverse children with .children and parentElement",
    ],
    {
      whatIs: `When the browser loads HTML, it builds the **DOM** (Document Object Model) — a tree of **nodes** in memory.

\`\`\`html
<div id="root">
  <p>Hello</p>
</div>
\`\`\`

Tree:
\`\`\`
document
 └── html
      └── body
           └── div#root
                └── p
                     └── "Hello" (text node)
\`\`\`

\`\`\`javascript
console.log(document);           // entire document
console.log(document.body);      // <body>
console.log(document.getElementById('root'));
console.log(document.body.children); // HTMLCollection of child elements
\`\`\`

**document** is the root. **Elements** are tags. **Text nodes** hold text inside elements.`,
      whyUse: "Every button click, form update, and React render ultimately manipulates the DOM (React batches updates for you).",
      whenToUse: "Vanilla JS widgets, browser extensions, understanding what frameworks abstract away.",
      steps: [
        { title: "Inspect Elements tab", body: "F12 → Elements — live DOM tree. Edit HTML — page updates instantly." },
        { title: "Log document.body.children", body: "See HTMLCollection of top-level body children." },
        { title: "parentElement chain", body: "el.parentElement walks up the tree." },
        { title: "childNodes vs children", body: "children = elements only; childNodes includes text/comment nodes." },
        { title: "Connect to React", body: "React creates virtual tree, commits minimal real DOM changes." },
      ],
      example: `\`\`\`javascript
const root = document.getElementById('root');
console.log(root.tagName);        // DIV
console.log(root.children.length); // 1 (the p)
console.log(root.firstElementChild.textContent); // Hello
\`\`\``,
      realWorld: "Chrome DevTools Elements panel. WordPress themes. Every document.querySelector call starts from this tree.",
      commonMistakes: `1. **Confusing DOM with HTML source** — DOM changes after JS runs
2. **childNodes[0] when you want first element** — use firstElementChild
3. **Assuming IDs exist** — always null-check`,
      tryIt: `Log tagName of #root, count its children, log parentElement of the inner paragraph.`,
      quiz: quiz5([
        q("DOM is…", ["CSS file", "In-memory tree of page nodes", "SQL database", "Git repo"], 1),
        q("document.body is…", ["The body element node", "A CSS class", "JSON", "npm package"], 0),
        q(".children returns…", ["Only element child nodes", "Only text", "CSS rules", "Promises"], 0),
      ]),
    }
  ),

  "getelement-queryselector": deep(
    36,
    "querySelector and querySelectorAll are how JavaScript finds elements on the page using CSS selectors. This lesson makes selection second nature before events and fetch.",
    [
      "Select first match with querySelector",
      "Select all matches with querySelectorAll",
      "Use getElementById when ID is known",
      "Scope queries with element.querySelector",
    ],
    {
      whatIs: `| Method | Returns | Selector |
|--------|---------|----------|
| querySelector('.btn') | First match or null | Any CSS selector |
| querySelectorAll('.btn') | NodeList of all | Any CSS selector |
| getElementById('id') | One element or null | ID only |

\`\`\`javascript
const first = document.querySelector('.item');
const all = document.querySelectorAll('.item');
all.forEach(el => console.log(el.textContent));

// Scoped — search inside container only
const nav = document.querySelector('nav');
const link = nav.querySelector('a.active');
\`\`\`

**Prefer querySelector** — you already know CSS selectors from the CSS track.`,
      whyUse: "Target elements before changing text, styles, or attaching event listeners. Foundation of all interactive pages.",
      whenToUse: "**querySelector** one element. **querySelectorAll** lists, tables, all buttons. **getElementById** when you have unique ID.",
      steps: [
        { title: "Select by class", body: "document.querySelector('.item') — first match only." },
        { title: "Select all", body: "querySelectorAll — loop with for...of." },
        { title: "Read textContent", body: "Plain text inside element." },
        { title: "Null check", body: "if (!el) return; — selector typos return null." },
        { title: "Complex selector", body: "#nav .item.active — full CSS power." },
      ],
      example: `\`\`\`javascript
const items = document.querySelectorAll('.item');
let total = 0;
for (const el of items) {
  total += Number(el.dataset.price || 0);
}
console.log('Total:', total);
\`\`\``,
      realWorld: "Every click-to-update tutorial. React uses refs for similar targeting under the hood.",
      commonMistakes: `1. **querySelector when you need all**
2. **#class vs .class** — # is ID, . is class
3. **No null check** — crashes on missing element
4. **Stale NodeList** — usually live for querySelectorAll on static DOM`,
      tryIt: `Select all .item elements, change each textContent to 'Updated!'. Add one item in HTML and re-run.`,
      quiz: quiz5([
        q("querySelector no match returns…", ["undefined", "null", "[]", "throws"], 1),
        q("Select ALL .card elements…", ["querySelector", "querySelectorAll", "getElementById", "typeof"], 1),
        q("#header selects element with…", ["class header", "id header", "tag header", "attribute only"], 1),
      ]),
    }
  ),

  "modifying-document": deep(
    34,
    "createElement, append, remove, and textContent let you build and change pages dynamically. This lesson is how todo lists and feeds work before React.",
    [
      "Create elements with createElement",
      "Append with append or appendChild",
      "Set textContent vs innerHTML safely",
      "Remove nodes from the tree",
    ],
    {
      whatIs: `\`\`\`javascript
const container = document.getElementById('container');

const div = document.createElement('div');
div.textContent = 'Created dynamically!';
div.classList.add('card');

container.append(div); // modern — can append multiple

// Remove
div.remove();
\`\`\`

| API | Purpose |
|-----|---------|
| createElement(tag) | New element node |
| append / prepend | Add children |
| remove() | Delete from tree |
| textContent | Safe plain text |
| innerHTML | Parse HTML string — XSS risk with user input |`,
      whyUse: "Dynamic lists, notifications, modals, infinite scroll placeholders — UI that changes without full page reload.",
      whenToUse: "**textContent** for user text. **createElement** for structure. **innerHTML** only with trusted HTML.",
      steps: [
        { title: "Create and append", body: "Empty container → add div with text." },
        { title: "Build list", body: "Loop array, create li, append to ul." },
        { title: "clear container", body: "container.textContent = '' removes all children." },
        { title: "insertAdjacentHTML", body: "Alternative for trusted HTML snippets." },
        { title: "DocumentFragment", body: "Batch many inserts — one reflow (performance)." },
      ],
      example: `\`\`\`javascript
const ul = document.createElement('ul');
['HTML', 'CSS', 'JS'].forEach(skill => {
  const li = document.createElement('li');
  li.textContent = skill;
  ul.append(li);
});
document.body.append(ul);
\`\`\``,
      realWorld: "Chat message append. Notification toasts. Legacy jQuery .append(). React virtual DOM does this in batches.",
      commonMistakes: `1. **innerHTML with user input** — XSS vulnerability
2. **appendChild in loop without fragment** — slow reflows
3. **Forgetting to attach to document** — created but invisible`,
      tryIt: `Build ul with 3 todos from array. Add button that appends new li on click.`,
      quiz: quiz5([
        q("Safest way to set plain user text…", ["innerHTML", "textContent", "eval", "document.write"], 1),
        q("createElement('div') returns…", ["string", "new element node", "CSS rule", "Promise"], 1),
        q("element.remove()…", ["Hides with CSS", "Removes from DOM tree", "Deletes JS variable only", "Reloads page"], 1),
      ]),
    }
  ),

  "introduction-browser-events": deep(
    38,
    "Events are how the browser tells JavaScript that something happened — clicks, keys, form submit. This lesson teaches addEventListener, the event object, and the handler pattern.",
    [
      "Attach handlers with addEventListener",
      "Access event.target and event.type",
      "Explain why addEventListener beats onclick property",
      "Remove listeners when no longer needed",
    ],
    {
      whatIs: `### User action → event → handler

\`\`\`javascript
const btn = document.querySelector('#btn');
const out = document.querySelector('#out');

btn.addEventListener('click', (event) => {
  out.textContent = 'Clicked!';
  console.log(event.type, event.target);
});
\`\`\`

**event object** carries context:
- event.type — 'click', 'keydown', etc.
- event.target — element that triggered event
- event.preventDefault() — stop default browser action
- event.stopPropagation() — stop bubbling (next lesson)

### addEventListener vs onclick

\`\`\`javascript
btn.onclick = () => {}; // one handler only, overwrites
btn.addEventListener('click', fn); // multiple listeners OK
\`\`\``,
      whyUse: "Buttons, forms, keyboard shortcuts, drag-drop — all events. React onClick wraps this pattern.",
      whenToUse: "**addEventListener** always in vanilla JS. **passive: true** for scroll performance. **once: true** for one-shot handlers.",
      steps: [
        { title: "Click handler", body: "Button updates paragraph text." },
        { title: "event.target", body: "Log which element was clicked." },
        { title: "Multiple listeners", body: "Two addEventListener on same button — both run." },
        { title: "keydown on input", body: "Log event.key on each key press." },
        { title: "removeEventListener", body: "Must pass same function reference to remove." },
      ],
      example: `\`\`\`javascript
function handleClick(e) {
  console.log('Clicked', e.currentTarget.id);
}
document.querySelector('#btn').addEventListener('click', handleClick);
\`\`\`

**currentTarget** — element listener is attached to. **target** — deepest clicked element.`,
      realWorld: "Every interactive site. Analytics click tracking. React synthetic events normalize cross-browser behavior.",
      commonMistakes: `1. **Anonymous function in removeEventListener** — won't remove
2. **Forgetting preventDefault on forms** — full page reload
3. **Attaching before DOM ready** — element null`,
      tryIt: `Button toggles text between On/Off. Input logs keys below. Use named function for click so you can remove it.`,
      quiz: quiz5([
        q("addEventListener advantage over onclick…", ["Faster CSS", "Multiple handlers per event", "No JS needed", "Replaces HTML"], 1),
        q("event.target is…", ["CSS file", "Element that triggered event", "Always document", "JSON"], 1),
        q("preventDefault stops…", ["All JavaScript", "Browser default action", "CSS loading", "Git push"], 1),
      ]),
    }
  ),

  "event-delegation": deep(
    36,
    "Event delegation attaches one listener on a parent to handle events on many children — essential for dynamic lists and performance.",
    [
      "Attach single listener on parent container",
      "Use event.target to identify clicked child",
      "Explain why delegation works with bubbling",
      "Handle dynamically added list items without new listeners",
    ],
    {
      whatIs: `Instead of 100 buttons = 100 listeners:

\`\`\`javascript
const menu = document.querySelector('#menu');

menu.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li || !menu.contains(li)) return;
  console.log('Clicked:', li.textContent);
});
\`\`\`

**Flow:**
1. User clicks li
2. Event bubbles up to menu
3. One handler checks event.target
4. Works for li elements added **later** — no re-bind

**closest(selector)** — finds nearest ancestor (or self) matching selector.`,
      whyUse: "Performance (fewer listeners). Dynamic lists (todos, tables). React event delegation at root similar idea.",
      whenToUse: "**Lists** with many items. **Tables** row clicks. **Dynamic** content from API.",
      steps: [
        { title: "Menu click demo", body: "One listener on ul, log which li clicked." },
        { title: "Add li dynamically", body: "New items work without new listeners." },
        { title: "Filter with closest", body: "Ignore clicks on padding outside li." },
        { title: "Button in row", body: "Check e.target.matches('button.delete')" },
        { title: "Compare 100 listeners", body: "Understand memory and setup cost." },
      ],
      example: `\`\`\`javascript
document.querySelector('#todo-list').addEventListener('click', (e) => {
  if (e.target.matches('button.complete')) {
    e.target.closest('li').classList.toggle('done');
  }
});
\`\`\``,
      realWorld: "Todo apps, data tables, nested menus, infinite scroll lists.",
      commonMistakes: `1. **Not checking target** — handler runs for wrong clicks
2. **Forgetting closest** — clicks on child span miss li handler
3. **stopPropagation too early** — breaks delegation`,
      tryIt: `ul with 3 items. One listener marks clicked li with line-through. Add 4th item via button — still works.`,
      quiz: quiz5([
        q("Delegation attaches listener to…", ["Every child", "Parent container", "CSS file", "window only"], 1),
        q("Works for dynamically added children because…", ["Events bubble to parent", "CSS animates", "Git", "SQL"], 0),
        q("closest('li') finds…", ["Nearest li ancestor or self", "All li on page", "CSS only", "First script tag"], 0),
      ]),
    }
  ),

  "form-submit": deep(
    34,
    "Form submit events let you validate and send data in JavaScript without reloading the page. This lesson covers preventDefault, FormData, and reading field values.",
    [
      "Intercept submit with addEventListener",
      "Call preventDefault to stop page reload",
      "Read input values from the form",
      "Build object payload for API or validation",
    ],
    {
      whatIs: `\`\`\`javascript
const form = document.querySelector('#signup');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // don't navigate away

  const email = form.elements.email.value;
  const password = form.elements.password.value;

  if (!email.includes('@')) {
    alert('Invalid email');
    return;
  }

  console.log({ email, password: '***' });
  // await fetch('/api/signup', { method: 'POST', body: JSON.stringify(...) })
});
\`\`\`

**Without preventDefault** — browser GET/POST navigates, page reloads.

**FormData** for multipart/file uploads:
\`\`\`javascript
const data = new FormData(form);
data.get('email');
\`\`\``,
      whyUse: "Login, signup, search, checkout — every app form. SPA pattern before React controlled forms.",
      whenToUse: "**submit event** on form element (not button click only — Enter key submits too).",
      steps: [
        { title: "Basic preventDefault", body: "Submit logs values — page stays." },
        { title: "Validation", body: "Block submit if fields empty." },
        { title: "elements API", body: "form.elements.name — named inputs." },
        { title: "FormData", body: "new FormData(form) for file inputs later." },
        { title: "Connect fetch", body: "POST JSON after validation passes." },
      ],
      example: `\`\`\`javascript
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const q = e.target.elements.q.value.trim();
  if (!q) return;
  const res = await fetch('/api/search?q=' + encodeURIComponent(q));
  const data = await res.json();
  renderResults(data);
});
\`\`\``,
      realWorld: "Google search could work this way. Every React form calls preventDefault in onSubmit.",
      commonMistakes: `1. **Listen on button only** — misses Enter key submit
2. **No preventDefault** — full reload loses SPA state
3. **Sending password to console.log** in production
4. **Forgetting trim() on text**`,
      tryIt: `Form with email + password. Validate email contains @. Show success message in page without reload.`,
      quiz: quiz5([
        q("preventDefault on submit stops…", ["JavaScript", "Browser form navigation/reload", "CSS", "fetch"], 1),
        q("Enter key in text input…", ["Does nothing", "Submits form", "Deletes form", "Opens CSS"], 1),
        q("form.elements.email.value reads…", ["CSS color", "Named input value", "Git config", "HTTP header"], 1),
      ]),
    }
  ),

  "fetch-api-deep": deep(
    42,
    "fetch is the modern browser API for HTTP requests. This lesson covers GET/POST, JSON, error handling, and the patterns every React data layer builds on.",
    [
      "Make GET request with fetch and parse JSON",
      "Check res.ok before treating response as success",
      "Handle errors with try/catch",
      "Send POST with JSON body and headers",
    ],
    {
      whatIs: `\`\`\`javascript
async function loadTodos() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');

    if (!res.ok) {
      throw new Error('HTTP ' + res.status);
    }

    const todo = await res.json();
    console.log(todo.title);
    return todo;
  } catch (err) {
    console.error('Fetch failed:', err.message);
    return null;
  }
}
\`\`\`

### Critical facts

1. **fetch only rejects on network failure** — 404/500 return resolved Response with ok: false
2. **await res.json()** — second async step for body
3. **POST** needs method + headers + body

\`\`\`javascript
await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice' }),
});
\`\`\``,
      whyUse: "Load users, posts, weather, products. Replace XMLHttpRequest. Foundation of TanStack Query queryFn.",
      whenToUse: "**fetch** REST JSON APIs. **credentials: 'include'** for cookies. **AbortController** to cancel (advanced lesson).",
      steps: [
        { title: "GET + json", body: "Fetch public API in Live Demo, log one field." },
        { title: "Check res.ok", body: "Fetch bad URL path — handle 404." },
        { title: "try/catch", body: "Network offline — catch error." },
        { title: "POST shape", body: "method, headers, JSON.stringify body." },
        { title: "Render to DOM", body: "fetch → json → createElement list items." },
      ],
      example: `\`\`\`javascript
async function renderUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!res.ok) throw new Error('Failed');
  const users = await res.json();
  const list = document.querySelector('#list');
  list.innerHTML = users.slice(0, 5).map(u =>
    '<li>' + u.name + '</li>'
  ).join('');
}
\`\`\``,
      realWorld: "Every SPA data load. GitHub API. Weather apps. Supabase/Firebase client SDKs wrap similar HTTP.",
      commonMistakes: `1. **No res.ok check** — treat 500 as success
2. **Forgetting await on json()**
3. **CORS errors** — server config, not fetch bug
4. **No loading/error UI** — user sees blank forever`,
      tryIt: `Fetch users API, show loading text, then render 3 names in ul. Catch errors and show message.`,
      quiz: quiz5([
        q("fetch on 404…", ["Throws automatically", "Resolves with ok: false", "Returns null", "Crashes tab"], 1),
        q("await res.json() returns…", ["Response object", "Parsed JavaScript object", "CSS", "string only always"], 1),
        q("POST JSON needs header…", ["Content-Type: application/json", "Content-Type: text/css", "No headers", "Authorization only always"], 0),
      ]),
    }
  ),

  "browser-environment": deep(
    30,
    "JavaScript in the browser is more than the language — you get window, document, timers, storage, and fetch. This lesson maps the browser APIs you will use every day.",
    [
      "Name the three layers: JS language, DOM, Browser Object Model",
      "Use window as the global object in browsers",
      "Open DevTools and inspect document, location, navigator",
      "Explain why browser APIs are not in Node.js by default",
    ],
    {
      whatIs: `### Two worlds: language vs host

**ECMAScript** = the JavaScript language (variables, functions, Promises).

**Browser host** = extra objects the browser injects:

| API | Purpose |
|-----|---------|
| window | Global object, tabs, dialogs |
| document | DOM tree of the page |
| location | Current URL, navigation |
| navigator | Browser info, geolocation |
| localStorage | Persist key-value data |
| fetch | HTTP requests |

\`\`\`javascript
console.log(typeof window);       // 'object' (browser)
console.log(document.title);      // <title> text
console.log(location.href);       // full URL
console.log(navigator.language);  // e.g. 'en-US'
\`\`\`

**Node.js** gives different globals: \`process\`, \`fs\`, no \`document\`. Same language, different host.`,
      whyUse: "You cannot build interactive pages without knowing what the browser provides beyond vanilla JS syntax.",
      whenToUse: "**document** for DOM. **window** for viewport size and scroll. **localStorage** for client persistence. **fetch** for APIs.",
      steps: [
        { title: "Inspect globals", body: "In console: `window`, `document`, `location` — explore properties." },
        { title: "DOM vs BOM", body: "document = page tree. location/history/screen = browser chrome around page." },
        { title: "Specs", body: "DOM → WHATWG. fetch → Fetch standard. Not all browsers ship features same day — check caniuse." },
        { title: "Node contrast", body: "Same `const`/`async` syntax; no `document` in Node unless you use jsdom." },
        { title: "DevTools", body: "Elements tab = live DOM. Console = run JS against current page." },
      ],
      example: `\`\`\`javascript
// Page metadata
document.title = 'DevLearn — Browser APIs';

// Viewport
console.log(window.innerWidth, window.innerHeight);

// Navigate (usually avoid — prefer links or router)
// location.href = '/learn/javascript';
\`\`\``,
      realWorld: "Every frontend app runs inside this environment. React still renders to document. Next.js hydrates DOM on client.",
      commonMistakes: `1. **Assuming Node globals in browser** — no require/fs in browser without bundler
2. **Using window in SSR** — crashes on server; guard with typeof window !== 'undefined'
3. **Treating all APIs as standard JS** — fetch/localStorage are host features`,
      tryIt: `Log document.title, window.innerWidth, and navigator.userAgent. Change document.title from console.`,
      quiz: quiz5([
        q("document represents…", ["CSS file", "DOM tree of the page", "Git repo", "npm package"], 1),
        q("window in browser is…", ["Only CSS", "Global object + browser APIs", "SQL database", "TypeScript compiler"], 1),
        q("fetch exists because…", ["ECMAScript 1", "Browser host provides HTTP API", "HTML only", "CSS spec"], 1),
      ]),
    }
  ),

  "bubbling-and-capturing": deep(
    34,
    "Events travel through the DOM in two phases — capturing down and bubbling up. Understanding this unlocks delegation, nested menus, and stopping unwanted handlers.",
    [
      "Describe bubbling: inner element → ancestors → document",
      "Use stopPropagation to limit event travel",
      "Attach listener in capture phase with third argument true",
      "Predict order when parent and child both listen",
    ],
    {
      whatIs: `Click on inner div inside outer div:

\`\`\`
CAPTURE (rare): document → … → outer → inner
TARGET: inner
BUBBLE (default): inner → outer → … → document
\`\`\`

\`\`\`javascript
const outer = document.querySelector('#outer');
const inner = document.querySelector('#inner');

outer.addEventListener('click', () => console.log('outer bubble'));
inner.addEventListener('click', () => console.log('inner bubble'));
// Click inner → logs: inner bubble, then outer bubble

inner.addEventListener('click', (e) => {
  e.stopPropagation(); // outer never hears it
});
\`\`\`

**Capture phase** — third param \`true\`:

\`\`\`javascript
outer.addEventListener('click', () => console.log('outer capture'), true);
// Runs before inner bubble handler
\`\`\``,
      whyUse: "Event delegation relies on bubbling. Modals and dropdowns need stopPropagation. Debugging 'why did parent fire?' requires this model.",
      whenToUse: "**Bubble (default)** for delegation on parent. **stopPropagation** when inner click should not close outer menu. **Capture** for intercepting early (rare).",
      steps: [
        { title: "Nested click", body: "Log order: inner then outer on click." },
        { title: "stopPropagation", body: "Inner stops — outer silent." },
        { title: "stopImmediatePropagation", body: "Blocks other listeners on same element too." },
        { title: "Capture listener", body: "outer with true — fires before inner." },
        { title: "Delegation link", body: "Parent receives bubbled clicks from any child li." },
      ],
      example: `\`\`\`javascript
document.querySelector('#menu').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  console.log('Menu action:', btn.dataset.action);
});
\`\`\`

Clicks bubble from button up to #menu — one listener handles all buttons.`,
      realWorld: "React event system historically pooled and delegated to document. Analytics tracks bubbled clicks. Nested accordions stop propagation.",
      commonMistakes: `1. **stopPropagation everywhere** — breaks delegation unintentionally
2. **Forgetting capture exists** — confused when handler order seems wrong
3. **Assuming only one phase** — both exist; bubble is default`,
      tryIt: `Three nested divs. Log capture + bubble order. Add stopPropagation on middle div and observe.`,
      quiz: quiz5([
        q("Default addEventListener phase is…", ["Capture only", "Bubble", "No travel", "CSS"], 1),
        q("stopPropagation prevents…", ["CSS load", "Event reaching parent listeners", "JSON parse", "All JS on page"], 1),
        q("Event delegation uses…", ["Bubbling to parent", "No events", "Only capture", "innerHTML only"], 0),
      ]),
    }
  ),

  "browser-default-actions": deep(
    28,
    "Browsers do things automatically — follow links, submit forms, open context menus. preventDefault lets your JavaScript take control while keeping accessible HTML.",
    [
      "List common default actions: link navigation, form submit, right-click menu",
      "Call event.preventDefault() in handler",
      "Know when NOT to prevent (accessibility, middle-click)",
      "Combine preventDefault with your own UI update",
    ],
    {
      whatIs: `### Browser acts unless you stop it

| Element / event | Default action |
|-----------------|----------------|
| <a href> click | Navigate to URL |
| <form> submit | Send data + reload/navigate |
| Checkbox click | Toggle checked |
| Right-click | Context menu |

\`\`\`javascript
document.querySelector('#link').addEventListener('click', (e) => {
  e.preventDefault();
  console.log('SPA route instead of full navigation');
});

document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  console.log(Object.fromEntries(data));
});
\`\`\`

**preventDefault** does not stop propagation — parent listeners still run unless you stopPropagation too.`,
      whyUse: "SPAs handle routing without reload. AJAX forms. Custom file upload UI. Validate before submit.",
      whenToUse: "**Forms** — almost always preventDefault + fetch. **Links** — prevent when using client router. **Don't prevent** middle-click or Ctrl+click if you want new tab.",
      steps: [
        { title: "Link prevent", body: "Click link — page stays, log message." },
        { title: "Form prevent", body: "Submit — no reload, read input values." },
        { title: "return false", body: "Old onclick return false — avoid; use preventDefault explicitly." },
        { title: "Checkbox", body: "Usually let default run; prevent only for custom toggle UI." },
        { title: "Keyboard", body: "preventDefault on Space in custom button role." },
      ],
      example: `\`\`\`javascript
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  if (!email.includes('@')) {
    showError('Invalid email');
    return;
  }
  await saveEmail(email);
});
\`\`\``,
      realWorld: "Gmail send without reload. GitHub PR comment submit. DevLearn lesson progress saved without navigation.",
      commonMistakes: `1. **No preventDefault on submit** — full page refresh loses SPA state
2. **Blocking all link clicks** — breaks open-in-new-tab
3. **preventDefault without alternative** — user clicks nothing happens`,
      tryIt: `Form with email input. preventDefault, validate @, show result in page. Link that preventDefault and updates hash instead.`,
      quiz: quiz5([
        q("preventDefault on form submit stops…", ["JavaScript execution", "Browser navigation/reload", "CSS", "localStorage"], 1),
        q("Default action of <a href> click is…", ["Delete DOM", "Navigate to href", "Open DevTools", "Run npm"], 1),
        q("preventDefault vs stopPropagation…", ["Same thing", "Default action vs event bubbling", "Both stop CSS", "Neither exists"], 1),
      ]),
    }
  ),

  "styles-and-classes": deep(
    32,
    "JavaScript can toggle CSS classes and inline styles to change appearance — the right way is usually classList, not fighting CSS with style strings.",
    [
      "Use classList.add/remove/toggle/contains",
      "Prefer CSS classes over inline style for maintainability",
      "Read computed styles with getComputedStyle when needed",
      "Set CSS custom properties via style.setProperty",
    ],
    {
      whatIs: `### classList — the standard pattern

HTML:
\`\`\`html
<p id="msg" class="text">Hello</p>
\`\`\`

CSS:
\`\`\`css
.text { color: #333; }
.highlight { background: #fef08a; font-weight: bold; }
\`\`\`

JS:
\`\`\`javascript
const msg = document.querySelector('#msg');

msg.classList.add('highlight');     // add class
msg.classList.remove('highlight');    // remove
msg.classList.toggle('highlight');    // on/off
msg.classList.contains('highlight');  // true/false
\`\`\`

### Inline styles — use sparingly

\`\`\`javascript
msg.style.color = 'red';
msg.style.setProperty('--theme', 'dark'); // CSS variables
\`\`\`

**getComputedStyle(el)** — final resolved styles after CSS cascade.`,
      whyUse: "Dark mode toggles, error states, open/closed menus, animations triggered by JS.",
      whenToUse: "**classList** for state (`.is-open`, `.error`). **style** for dynamic values (progress bar width %). **CSS files** hold actual rules.",
      steps: [
        { title: "toggle class", body: "Button toggles highlight on paragraph." },
        { title: "Multiple classes", body: "add/remove without wiping others — unlike className =" },
        { title: "data attribute", body: "el.dataset.state = 'open' for CSS [data-state=open] selectors." },
        { title: "getComputedStyle", body: "Read actual color after CSS applied." },
        { title: "Avoid", body: "el.style = '...' wipes all inline styles." },
      ],
      example: `\`\`\`javascript
btn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme',
    document.body.classList.contains('dark-theme') ? 'dark' : 'light'
  );
});
\`\`\``,
      realWorld: "Theme switchers. Toast notifications. Accordion open state. React className={isOpen ? 'open' : ''} same idea.",
      commonMistakes: `1. **className += ' foo'** — duplicates classes, hard to remove
2. **Inline everything** — unmaintainable vs CSS file
3. **Toggling display in JS** — prefer class .hidden { display: none }`,
      tryIt: `Button toggles dark-theme class on body. Persist choice in localStorage. Reload — theme restored.`,
      quiz: quiz5([
        q("classList.toggle does…", ["Deletes element", "Adds or removes class", "Loads CSS file", "Runs fetch"], 1),
        q("Best practice for error state styling…", ["100 inline styles", "CSS class .error + classList.add", "alert()", "innerHTML style tag each time"], 1),
        q("getComputedStyle returns…", ["HTML source", "Final styles after CSS cascade", "JavaScript functions", "npm version"], 1),
      ]),
    }
  ),

  "localstorage-sessionstorage": deep(
    36,
    "localStorage and sessionStorage let you persist simple data in the browser — theme, draft text, lesson progress. This lesson covers API, limits, and JSON patterns.",
    [
      "Use setItem, getItem, removeItem, clear",
      "Explain localStorage vs sessionStorage lifetime",
      "Store objects with JSON.stringify / JSON.parse",
      "Handle quota errors and missing keys",
    ],
    {
      whatIs: `Both are **key-value stores** (strings only):

| | localStorage | sessionStorage |
|---|--------------|----------------|
| Lifetime | Until cleared | Tab session |
| Shared | Same origin, all tabs | One tab |
| Size | ~5MB per origin | ~5MB per origin |

\`\`\`javascript
// Strings
localStorage.setItem('theme', 'dark');
console.log(localStorage.getItem('theme')); // 'dark'
localStorage.removeItem('theme');

// Objects — must serialize
const progress = { 'intro-to-javascript': true, 'variables': false };
localStorage.setItem('devlearn-progress', JSON.stringify(progress));

const saved = localStorage.getItem('devlearn-progress');
const parsed = saved ? JSON.parse(saved) : {};
console.log(parsed['intro-to-javascript']); // true
\`\`\`

**Same origin** = protocol + host + port. site-a.com cannot read site-b.com storage.`,
      whyUse: "DevLearn saves lesson progress client-side. Shopping carts. UI preferences. Offline draft comments.",
      whenToUse: "**localStorage** — preferences, progress. **sessionStorage** — multi-step form in one tab. **Never** store passwords or JWT long-term — use httpOnly cookies for auth tokens.",
      steps: [
        { title: "set/get", body: "Save theme, reload page, read back." },
        { title: "JSON pattern", body: "Store object, parse on load, default {} if null." },
        { title: "sessionStorage", body: "Set in tab A — not visible in tab B." },
        { title: "Iteration", body: "for (let i = 0; i < localStorage.length; i++) { key = localStorage.key(i) }" },
        { title: "Security", body: "Any script on page can read storage — XSS steals it." },
      ],
      example: `\`\`\`javascript
function markLessonComplete(slug) {
  const key = 'devlearn-progress';
  const data = JSON.parse(localStorage.getItem(key) || '{}');
  data[slug] = { completed: true, at: Date.now() };
  localStorage.setItem(key, JSON.stringify(data));
}

function isLessonComplete(slug) {
  const data = JSON.parse(localStorage.getItem('devlearn-progress') || '{}');
  return Boolean(data[slug]?.completed);
}
\`\`\``,
      realWorld: "DevLearn progress tracking. VS Code web settings. Todo apps before backend. Not for sensitive secrets.",
      commonMistakes: `1. **Storing objects without JSON.stringify** — "[object Object]"
2. **JSON.parse without try/catch** — corrupt data crashes app
3. **Storing auth tokens** — vulnerable to XSS; prefer httpOnly cookies
4. **Expecting cross-tab sessionStorage** — wrong API`,
      tryIt: `Build mini progress tracker: button marks 3 fake lessons complete, list shows status, survives reload.`,
      quiz: quiz5([
        q("localStorage data survives…", ["Only until click", "Browser close and reopen", "Only CSS reload", "npm install"], 1),
        q("sessionStorage is cleared when…", ["Console opens", "Tab closes", "CSS changes", "fetch runs"], 1),
        q("Store {a:1} correctly with…", ["setItem('k', obj)", "setItem('k', JSON.stringify(obj))", "setItem(obj)", "innerHTML"], 1),
      ]),
    }
  ),
};
