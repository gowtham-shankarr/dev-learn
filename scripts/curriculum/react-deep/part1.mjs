import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** React flagship lessons — upgraded to full teaching depth */
export const REACT_DEEP = {
  "what-is-react": deep(
    35,
    "React is a library for building user interfaces from reusable components. This lesson explains components, state, the virtual DOM, and where React fits versus full frameworks — so you know what you are learning and why.",
    [
      "Define component, state, and props in your own words",
      "Explain what happens when state changes in a React app",
      "Contrast React (library) with Angular (framework)",
      "Identify React in real products you use daily",
    ],
    {
      whatIs: `### What React is

**React** is a **JavaScript library** for the **view layer** — what users see and interact with. It is **not** a full framework: routing, forms, and global data are separate libraries you choose.

\`\`\`
React app = Components + State + Hooks + Ecosystem (Router, Query, etc.)
\`\`\`

### Component mental model

\`\`\`jsx
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

A **component** is a function (or class) that returns **JSX** describing UI. You compose small pieces into pages:

\`\`\`
App → Header → Nav → Main → Footer → Card → Button
\`\`\`

### State drives UI

When **state** changes (user typed, API returned data), React **re-renders** components whose output depends on that state — updating the DOM efficiently via the **virtual DOM** (diffing algorithm).

### Virtual DOM (one sentence)

React keeps a lightweight copy of the UI tree in memory, compares after state change, updates only what changed in the real browser DOM.`,
      whyUse: `- **Reuse** — one Button component, 100 places\n- **Ecosystem** — Next.js, React Native, huge npm library choice\n- **Jobs** — most frontend listings mention React\n- **Community** — tutorials, patterns, DevTools`,
      whenToUse: "**SPAs** dashboards, social feeds, admin panels. **Next.js** for SEO + React. **React Native** mobile. **Not** for static brochure site with zero interactivity (plain HTML may suffice).",
      steps: [
        { title: "Read minimal component", body: "function App() { return <h1>Hi</h1> } — UI is a function of data." },
        { title: "Trace component tree", body: "Sketch App > Header > Logo on paper." },
        { title: "State change story", body: "Click button → setState → React re-runs component → DOM updates." },
        { title: "Library vs framework", body: "React = UI only. Angular = routing+forms+HTTP built-in." },
        { title: "Edit Live Demo", body: "Change heading text — see hot reload." },
      ],
      example: `\`\`\`jsx
function App() {
  const title = "DevLearn";
  return (
    <div>
      <h1>{title}</h1>
      <p>React builds UI from reusable components.</p>
    </div>
  );
}
\`\`\`

**{title}** embeds JavaScript in JSX. Component name **App** must be capitalized.`,
      realWorld: "Facebook/Meta (Instagram, WhatsApp Web), Netflix UI, Airbnb, Discord, this DevLearn app (Next.js + React).",
      commonMistakes: `1. **Calling React a framework** — imprecise in interviews
2. **Learning React before JavaScript** — hooks are JS closures + arrays
3. **Class components in new code** — use functions + hooks
4. **One giant component** — split early
5. **Expecting React to fetch data alone** — you add fetch, Query, etc.`,
      tryIt: `In Live Demo: add a second paragraph with your name in JSX. Add a variable year = 2026 and display it in a span.`,
      quiz: quiz5([
        q("React is primarily a…", ["Database", "UI library", "CSS preprocessor", "Operating system"], 1),
        q("When state changes React…", ["Reloads entire page from server", "Re-renders affected UI", "Deletes all CSS", "Runs SQL"], 1),
        q("UI in React is built from…", ["SQL tables", "Components", "Git branches", "Docker layers"], 1),
      ]),
    }
  ),

  "use-state": deep(
    45,
    "useState is the hook that adds memory to function components. This lesson explains state, re-renders, updater functions, and the rules of hooks — the foundation of every interactive React app.",
    [
      "Declare state with const [value, setValue] = useState(initial)",
      "Explain why setState triggers a re-render",
      "Use functional updates setCount(c => c + 1) correctly",
      "List rules of hooks (top level, React functions only)",
    ],
    {
      whatIs: `### useState adds memory

Function components reset local variables every render:

\`\`\`jsx
let count = 0; // WRONG — resets every render
\`\`\`

**useState** persists value between renders:

\`\`\`jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicks: {count}
    </button>
  );
}
\`\`\`

| Piece | Role |
|-------|------|
| count | Current state value |
| setCount | Function to update state |
| useState(0) | Initial value on first render |

### Re-render flow

1. User clicks
2. setCount called with new value
3. React schedules re-render of Counter
4. Counter runs again — count is new value
5. JSX reflects update

### Functional update

\`\`\`jsx
setCount(c => c + 1); // safe when new state depends on old
\`\`\`

Use when updating based on previous state in same event batch.`,
      whyUse: "Forms, toggles, counters, modals, selected tab — any UI that changes over time.",
      whenToUse: "**useState** local component UI state. **Lift state** when siblings need same data. **Context/Query** for global or server state.",
      steps: [
        { title: "Run counter demo", body: "Click — count increments. Read code top to bottom." },
        { title: "Break without useState", body: "let count = 0 in component — always shows 0. Understand why." },
        { title: "Functional update", body: "setCount(c => c + 1) — use in rapid clicks." },
        { title: "Multiple useState", body: "Separate name and age state — don't stuff one object unless related." },
        { title: "Rules of hooks", body: "Only top of component — never inside if/for." },
      ],
      example: `\`\`\`jsx
function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  function handleClick() {
    setLiked(true);
    setCount(c => c + 1);
  }

  return (
    <button onClick={handleClick}>
      {liked ? "❤️" : "🤍"} {count}
    </button>
  );
}
\`\`\``,
      realWorld: "Every form field, modal open state, theme toggle, shopping cart count.",
      commonMistakes: `1. **Mutating state directly** — count++ without setCount
2. **Stale closure** — reading old count in async without functional update
3. **Hooks in conditions** — violates rules of hooks
4. **One giant state object** — hard to update immutably
5. **useState for server data** — use TanStack Query instead`,
      tryIt: `Build toggle dark mode button: useState(false), show Sun/Moon text, switch on click.`,
      quiz: quiz5([
        q("useState returns…", ["Single number", "Array [value, setter]", "Promise", "CSS object"], 1),
        q("setCount(c => c + 1) is called…", ["Functional update", "Syntax error", "CSS", "useEffect"], 0),
        q("Hooks must be called…", ["Inside if blocks", "Top level of component", "In CSS", "In HTML"], 1),
      ]),
    }
  ),

  "use-effect": deep(
    48,
    "useEffect runs side effects after render — API calls, subscriptions, timers, DOM sync. This lesson teaches dependency arrays, cleanup, and the mental model that prevents infinite fetch loops.",
    [
      "Explain what a side effect is in React",
      "Write useEffect with empty deps for mount-only",
      "Control re-runs with dependency array",
      "Return cleanup function from useEffect",
    ],
    {
      whatIs: `### Side effects = outside pure render

**Render** should compute JSX from props/state — **pure**.

**Side effects** touch the outside world:
- fetch API
- setInterval
- document.title
- WebSocket subscribe

\`\`\`jsx
useEffect(() => {
  document.title = "Count: " + count;
}, [count]);
\`\`\`

Runs **after** paint when count changes.

### Dependency array

| Deps | When effect runs |
|------|------------------|
| omitted | Every render (rare, dangerous) |
| \`[]\` | Once on mount |
| \`[a, b]\` | When a or b changes |

### Cleanup

\`\`\`jsx
useEffect(() => {
  const id = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(id); // cleanup on unmount or before re-run
}, []);
\`\`\`

Prevents memory leaks and duplicate timers.`,
      whyUse: "Sync with APIs, analytics, subscriptions, non-React libraries.",
      whenToUse: "**useEffect** browser APIs, sync document, subscribe. **Event handlers** for user clicks. **TanStack Query** for server data (preferred over raw fetch in useEffect).",
      steps: [
        { title: "Document title effect", body: "Update title when count changes — see browser tab." },
        { title: "Empty deps mount", body: "console.log mount once with []." },
        { title: "Missing dep bug", body: "Effect uses count but deps [] — stale count. Fix deps." },
        { title: "Cleanup timer", body: "setInterval + return clearInterval." },
        { title: "Fetch pattern", body: "async function inside useEffect — or use Query for production." },
      ],
      example: `\`\`\`jsx
useEffect(() => {
  let cancelled = false;

  async function load() {
    const res = await fetch("/api/user");
    const data = await res.json();
    if (!cancelled) setUser(data);
  }
  load();

  return () => { cancelled = true; };
}, []);
\`\`\`

**cancelled flag** prevents setState on unmounted component.`,
      realWorld: "Analytics page views, WebSocket chat, syncing localStorage, third-party chart libraries.",
      commonMistakes: `1. **Infinite loop** — setState in effect without deps control
2. **Missing dependencies** — eslint exhaustive-deps warnings
3. **useEffect(async () => {})** — invalid — use inner async fn
4. **useEffect for everything** — event handlers first
5. **No cleanup on subscriptions**`,
      tryIt: `useEffect sets document.title to page name on mount. Add cleanup that logs unmount. Change deps to re-run when a prop changes.`,
      quiz: quiz5([
        q("useEffect runs after…", ["Component render/paint", "HTML parse only", "Git commit", "CSS load only"], 0),
        q("Empty dependency [] means effect runs…", ["Every render", "Once on mount", "Never", "On CSS change"], 1),
        q("Cleanup function prevents…", ["Re-renders", "Leaks from timers/subscriptions", "JSX", "Props"], 1),
      ]),
    }
  ),

  "props-vs-state": deep(
    38,
    "Props flow down from parent; state lives inside a component. Confusing the two causes the hardest React bugs — this lesson makes the distinction permanent.",
    [
      "Define props as read-only inputs from parent",
      "Define state as internal mutable data via setState",
      "Explain one-way data flow parent → child",
      "Decide whether data should be props or state",
    ],
    {
      whatIs: `### Props — passed in, read-only

\`\`\`jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}
// Parent: <Greeting name="Alice" />
\`\`\`

Child **cannot** change props. Props are **configuration from parent**.

### State — owned inside, updated with setter

\`\`\`jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

### One-way data flow

\`\`\`
Parent state → props to Child → Child displays
Child wants to change parent data → call callback prop from parent
\`\`\`

\`\`\`jsx
function Parent() {
  const [text, setText] = useState("");
  return <Child value={text} onChange={setText} />;
}
\`\`\`

### Decision guide

| Question | Use |
|----------|-----|
| Parent owns data, child displays? | props |
| Only this component needs it? | state |
| Many components need it? | lift state or Context |`,
      whyUse: "Predictable data flow. Easier debugging. Matches React design philosophy.",
      whenToUse: "**Props** configuration and callbacks. **State** interaction local to component. **Lift state** when siblings must share.",
      steps: [
        { title: "Props read-only", body: "Try name = 'Bob' inside Greeting — anti-pattern; use state if child owns it." },
        { title: "State local", body: "Counter owns count — parent doesn't know unless lifted." },
        { title: "Callback prop", body: "onClick passed from parent — child notifies up." },
        { title: "Lift state sketch", body: "Two siblings need same filter — move filter state to parent." },
        { title: "Quiz yourself", body: "Modal open: state in parent or child? (depends who opens it)" },
      ],
      example: `\`\`\`jsx
function SearchPage() {
  const [query, setQuery] = useState("");
  return (
    <>
      <SearchInput value={query} onChange={setQuery} />
      <ResultsList query={query} />
    </>
  );
}
\`\`\`

query is **state** in parent, passed as **props** to children.`,
      realWorld: "Form containers own state, presentational inputs receive value/onChange. Design systems pass variant props.",
      commonMistakes: `1. **Mutating props**
2. **Copying props into state unnecessarily** — sync bugs
3. **Everything in global state** — overkill
4. **Prop drilling** without Context when deep tree`,
      tryIt: `Parent holds color state. Child button receives color + onToggle callback. Sibling displays color text — all sync.`,
      quiz: quiz5([
        q("Props are…", ["Read-only from parent", "Always global", "CSS classes only", "Database rows"], 0),
        q("State is updated via…", ["Direct mutation", "Setter from useState", "HTML attribute", "Git"], 1),
        q("Data flows…", ["Child to parent only", "Down via props, up via callbacks", "Random", "CSS only"], 1),
      ]),
    }
  ),
};
