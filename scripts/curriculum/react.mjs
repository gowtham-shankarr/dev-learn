import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { REACT_DEEP } from "./react-deep/index.mjs";
import { REACT_GENERATED } from "./deep-content/generated/react.mjs";

const sp = (code) => ({
  playground: "sandpack-react",
  sandpackTemplate: "react",
  sandpackFiles: { "/App.js": code },
});

const wrap = (body) =>
  `export default function App() {\n  return (\n    <div style={{ padding: "2rem", fontFamily: "system-ui" }}>\n${body}\n    </div>\n  );\n}`;

/** Aligned with https://roadmap.sh/react */
export const _reactLessons = [
  L("what-is-react", "What is React?", "react", "base", 1, 22, {
    summary: "React is a JavaScript library for building user interfaces with reusable components — not a full framework.",
    objectives: ["Explain what React is", "Understand component-based UI", "Compare React to Angular/Vue", "See a minimal React component"],
    whatIs: `**React** is a **UI library** for building interfaces with **components**. Per [roadmap.sh/react](https://roadmap.sh/react), React handles the view layer — you bring routing, forms, and data tools from its ecosystem.

\`\`\`
React app = Components + State + Hooks + Ecosystem (Router, Query, etc.)
\`\`\`

React uses a **virtual DOM** to efficiently update the browser when state changes.`,
    whyUse: "- **Component reuse** — build once, use everywhere\n- **Huge ecosystem** — Next.js, React Router, TanStack Query\n- **Job market** — most frontend roles list React\n- **Facebook/Meta** — powers Instagram, WhatsApp Web",
    whenToUse: "SPAs, dashboards, mobile (React Native), content sites (Next.js). Pair with TypeScript for large apps.",
    steps: [
      { title: "Component = function", body: "Returns JSX describing UI" },
      { title: "State drives UI", body: "When state changes, React re-renders" },
      { title: "Tree structure", body: "App → Header → Nav → Links" },
      { title: "Ecosystem", body: "Router, forms, state — you choose libraries" },
      { title: "Try Live Demo", body: "Edit the component below" },
    ],
    example: `\`\`\`jsx
export default function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>UI built from components.</p>
    </div>
  );
}
\`\`\``,
    realWorld: "Netflix, Airbnb, Discord, and this DevLearn app (Next.js + React).",
    commonMistakes: "1. **Calling React a framework** — it's a library\n2. **Learning React before JS** — learn JavaScript first\n3. **Class components in 2026** — use function components + hooks",
    tryIt: "Change the heading text in the Live Demo.",
    quiz: [q("React is primarily a…", ["Database", "UI library", "CSS preprocessor", "Server"], 1), q("React UI is built from…", ["SQL tables", "Components", "Git branches", "Docker"], 1), q("When state changes, React…", ["Deletes the page", "Re-renders affected UI", "Reloads server", "Runs CSS"], 1)],
    ...sp(wrap(`      <h1>Hello React!</h1>\n      <p>React builds UI with reusable components.</p>`)),
  }),

  L("jsx", "JSX", "react", "base", 2, 24, {
    summary: "JSX lets you write HTML-like syntax in JavaScript — it compiles to React.createElement calls.",
    objectives: ["Write valid JSX", "Embed JavaScript expressions in {}", "Use className and htmlFor", "Return single parent elements"],
    whatIs: `**JSX** = JavaScript XML syntax extension.

\`\`\`jsx
const name = "Alice";
const element = <h1>Hello, {name}!</h1>;
\`\`\`

Rules:
- One parent element (or Fragment \`<></>\`)
- \`className\` not \`class\`
- \`htmlFor\` not \`for\`
- Self-close: \`<img />\`, \`<br />\``,
    whyUse: "JSX keeps UI and logic together. More readable than React.createElement(). Standard in every React codebase.",
    whenToUse: "Every React component return value. Use {} for any JavaScript expression.",
    steps: [
      { title: "Expressions in {}", body: "<p>{2 + 2}</p> renders 4" },
      { title: "className", body: '<div className="card">' },
      { title: "Fragment", body: "<><h1>A</h1><p>B</p></>" },
      { title: "Babel compiles", body: "JSX → createElement at build time" },
      { title: "Style objects", body: 'style={{ color: "red", padding: "1rem" }}' },
    ],
    example: `\`\`\`jsx
const user = { name: "Bob", age: 25 };
return (
  <>
    <h1 className="title">Hello, {user.name}!</h1>
    <p>Age: {user.age}</p>
  </>
);
\`\`\``,
    realWorld: "Every .tsx/.jsx file in React projects. Next.js, Vite, and Create React App all compile JSX.",
    commonMistakes: "1. **class instead of className** 2. **Multiple root elements** 3. **if statements in JSX** — use ternary or &&",
    tryIt: "Add a variable and display it in JSX. Use className on a div.",
    quiz: [q("JSX class attribute is…", ["class", "className", "css", "style"], 1), q("{name} in JSX means…", ["HTML comment", "JavaScript expression", "CSS", "String literal only"], 1), q("Multiple siblings need…", ["Separate files", "Fragment or parent wrapper", "SQL", "npm"], 1)],
    ...sp(`const user = { name: "Bob", score: 95 };\nexport default function App() {\n  return (\n    <div style={{ padding: "2rem", fontFamily: "system-ui" }}>\n      <h1 className="title">Hello, {user.name}!</h1>\n      <p>Score: <strong>{user.score}</strong></p>\n    </div>\n  );\n}`),
  }),

  L("functional-components", "Functional Components", "react", "base", 3, 22, {
    summary: "Modern React uses function components — plain functions that return JSX. Class components are legacy.",
    objectives: ["Create function components", "Compose components together", "Export and import components", "Know why functions replaced classes"],
    whatIs: `\`\`\`jsx
function Welcome({ name }) {
  return <h2>Welcome, {name}!</h2>;
}

export default function App() {
  return <Welcome name="Developer" />;
}
\`\`\`

roadmap.sh focuses on **functional components** + **hooks** — not class lifecycle methods.`,
    whyUse: "Simpler syntax, better with hooks, easier to test, smaller bundles. Industry standard since React 16.8.",
    whenToUse: "Always for new code. One component per file is common convention.",
    steps: [
      { title: "Define function", body: "function Card() { return <div>...</div>; }" },
      { title: "Arrow alternative", body: "const Card = () => <div>...</div>;" },
      { title: "Compose", body: "<App><Header /><Main /></App>" },
      { title: "PascalCase names", body: "Card not card — React distinguishes components" },
      { title: "Export", body: "export default Card or named exports" },
    ],
    example: `\`\`\`jsx
function Badge({ label }) {
  return <span style={{ background: "#2563eb", color: "#fff", padding: "4px 8px", borderRadius: 4 }}>{label}</span>;
}
\`\`\``,
    realWorld: "100% of modern React codebases use function components. Class components only in legacy code.",
    commonMistakes: "1. **Lowercase component names** — React treats as HTML tag\n2. **Huge components** — split into smaller pieces\n3. **Side effects in render** — use useEffect instead",
    tryIt: "Create a Badge component and use it twice in App.",
    quiz: [q("Component names must be…", ["lowercase", "PascalCase", "UPPERCASE", "snake_case"], 1), q("Function components return…", ["JSON", "JSX", "SQL", "CSS file"], 1), q("Modern React prefers…", ["Class components", "Function components", "jQuery", "PHP"], 1)],
    ...sp(`function Badge({ label }) {\n  return <span style={{ background: "#2563eb", color: "#fff", padding: "4px 8px", borderRadius: 4 }}>{label}</span>;\n}\nexport default function App() {\n  return (\n    <div style={{ padding: "2rem", fontFamily: "system-ui", display: "flex", gap: "0.5rem" }}>\n      <Badge label="React" />\n      <Badge label="Hooks" />\n    </div>\n  );\n}`),
  }),

  L("components-props", "Components & Props", "react", "base", 4, 26, {
    summary: "Props pass data from parent to child — read-only inputs that make components reusable.",
    objectives: ["Pass props to child components", "Destructure props", "Set default prop values", "Understand one-way data flow"],
    whatIs: `**Props** (properties) = arguments to components.

\`\`\`jsx
function Greeting({ name, role }) {
  return <h2>Hello, {name}! ({role})</h2>;
}
<Greeting name="Alice" role="Developer" />
\`\`\`

Props flow **down** only — children cannot mutate parent props.`,
    whyUse: "Same component, different data — <Avatar name='Alice' /> and <Avatar name='Bob' />. Core reusability pattern.",
    whenToUse: "Any time a component needs external data — labels, user info, config, callbacks.",
    steps: [
      { title: "Pass attributes", body: '<User name="Alice" age={25} />' },
      { title: "Destructure", body: "function User({ name, age })" },
      { title: "Children prop", body: "<Card>content here</Card> → props.children" },
      { title: "Spread props", body: "<Input {...field} />" },
      { title: "Read-only", body: "Never modify props — use state instead" },
    ],
    example: `\`\`\`jsx
function Greeting({ name, role }) {
  return <h2>Hello, {name}! Role: {role}</h2>;
}
\`\`\``,
    realWorld: "Button components accept variant, size, onClick props. Design systems are prop-driven APIs.",
    commonMistakes: "1. **Mutating props** 2. **Prop drilling too deep** — use Context\n3. **Passing too many props** — consider composition",
    tryIt: "Add a third prop (city) to Greeting and display it.",
    quiz: [q("Props flow…", ["Child to parent", "Parent to child", "Sideways only", "From database"], 1), q("Props are…", ["Mutable by child", "Read-only", "CSS only", "Global variables"], 1), q("<Card>text</Card> passes text as…", ["props.text", "props.children", "props.class", "state"], 1)],
    ...sp(`function Greeting({ name, role }) {\n  return <h2>Hello, {name}! Role: {role}</h2>;\n}\nexport default function App() {\n  return <div style={{ padding: "2rem" }}><Greeting name="Developer" role="Student" /></div>;\n}`),
  }),

  L("props-vs-state", "Props vs State", "react", "base", 5, 20, {
    summary: "Props are external inputs; state is internal data that changes over time and triggers re-renders.",
    objectives: ["Distinguish props from state", "Know when to lift state up", "Avoid duplicating state", "Follow single source of truth"],
    whatIs: `| | Props | State |
|--|-------|-------|
| Source | Parent | Component itself |
| Mutable | No (read-only) | Yes (via setState) |
| Changes | Parent re-renders | setState/useState |
| Use for | Configuration | Interactive UI |`,
    whyUse: "Confusing props and state causes bugs — stale UI, infinite loops, duplicated data.",
    whenToUse: "Props: data you receive. State: counters, form input, toggles, fetched data (often).",
    steps: [
      { title: "Props from parent", body: "name, isOpen, onClose" },
      { title: "State internal", body: "const [count, setCount] = useState(0)" },
      { title: "Don't mirror props in state", body: "Unless transforming once on mount" },
      { title: "Lift shared state", body: "Move to common parent" },
      { title: "Derive don't duplicate", body: "fullName = first + last, don't store both" },
    ],
    example: `\`\`\`jsx
// Props: label from parent. State: clicked count internal.
function Button({ label }) {
  const [clicks, setClicks] = useState(0);
  return <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;
}
\`\`\``,
    realWorld: "Form fields: value in state, onChange updates state. Theme: context or state, not props from every parent.",
    commonMistakes: "1. **useState(prop)** on every prop change 2. **State for static data** 3. **Props for everything** — missing interactivity",
    tryIt: "Button receives label prop but tracks clicks in local state.",
    quiz: [q("State is updated with…", ["props.name = x", "setState / setter from useState", "CSS", "HTML"], 1), q("Props come from…", ["Child", "Parent", "localStorage only", "CSS"], 1), q("Shared sibling state should…", ["Stay in each child", "Lift to common parent", "Go in CSS", "Use SQL"], 1)],
    ...sp(`import { useState } from "react";\nfunction Button({ label }) {\n  const [clicks, setClicks] = useState(0);\n  return <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;\n}\nexport default function App() {\n  return <div style={{ padding: "2rem" }}><Button label="Click me" /></div>;\n}`),
  }),

  L("use-state", "useState Hook", "react", "base", 6, 28, {
    summary: "useState adds reactive state to function components — call the setter to update UI.",
    objectives: ["Use useState for primitive and object state", "Update state with setter function", "Understand re-render on state change", "Avoid direct mutation"],
    whatIs: `\`\`\`jsx
import { useState } from "react";

const [count, setCount] = useState(0);
setCount(count + 1);
setCount(prev => prev + 1); // safer for rapid updates
\`\`\`

Calling \`setCount\` schedules a re-render with the new value.`,
    whyUse: "Core hook for all interactive UI — toggles, forms, counters, modals, tabs.",
    whenToUse: "Any local component data that changes and affects the render.",
    steps: [
      { title: "Import useState", body: 'import { useState } from "react"' },
      { title: "Declare", body: "const [value, setValue] = useState(initial)" },
      { title: "Update", body: "setValue(newValue) or functional update" },
      { title: "Objects", body: "setUser({ ...user, name: 'Bob' })" },
      { title: "Never mutate", body: "user.name = 'x' won't re-render" },
    ],
    example: `\`\`\`jsx
const [count, setCount] = useState(0);
<button onClick={() => setCount(c => c + 1)}>+1</button>
\`\`\``,
    realWorld: "Every interactive React component uses useState or a state library built on similar patterns.",
    commonMistakes: "1. **Mutating state objects** 2. **Stale closures** — use functional updates 3. **Too much in one state** — split or useReducer",
    tryIt: "Add a Reset button that sets count to 0.",
    quiz: [q("useState returns…", ["One value", "Array [value, setter]", "Promise", "DOM node"], 1), q("setCount(c => c + 1) is…", ["Invalid", "Functional update", "CSS", "Mutation"], 1), q("Direct state mutation…", ["Triggers re-render", "Does not trigger re-render", "Deletes component", "Runs CSS"], 1)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: "2rem" }}>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n      <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Reset</button>\n    </div>\n  );\n}`),
  }),

  L("events-react", "Events in React", "react", "base", 7, 22, {
    summary: "React events use camelCase (onClick) and pass functions — SyntheticEvent wraps native events.",
    objectives: ["Handle onClick, onChange, onSubmit", "Pass event handlers as functions", "Prevent default form behavior", "Pass arguments to handlers"],
    whatIs: `\`\`\`jsx
<button onClick={() => setOpen(true)}>Open</button>
<input onChange={(e) => setText(e.target.value)} />
<form onSubmit={(e) => { e.preventDefault(); save(); }}>
\`\`\`

Don't call the function in JSX: \`onClick={handleClick()}\` runs immediately — use \`onClick={handleClick}\`.`,
    whyUse: "User interaction drives state updates. React normalizes events across browsers.",
    whenToUse: "Clicks, typing, form submit, keyboard, mouse enter/leave.",
    steps: [
      { title: "onClick", body: "onClick={handler} not onClick={handler()}" },
      { title: "onChange", body: "e.target.value for inputs" },
      { title: "onSubmit", body: "e.preventDefault() to stop page reload" },
      { title: "Inline arrow", body: "() => doSomething(id)" },
      { title: "SyntheticEvent", body: "React's cross-browser event wrapper" },
    ],
    example: `\`\`\`jsx
function handleClick() { alert("Clicked!"); }
<button onClick={handleClick}>Click</button>
\`\`\``,
    realWorld: "Every button, form, and keyboard shortcut in React apps uses synthetic events.",
    commonMistakes: "1. **onClick={fn()}** — calls on render 2. **Forgetting preventDefault** on forms 3. **Not extracting handlers** from hot paths",
    tryIt: "Add onChange to update a live text preview.",
    quiz: [q("React click handler is…", ["onclick", "onClick", "OnClick", "click"], 1), q("onClick={save()} is wrong because…", ["Typo", "Calls save on every render", "Needs CSS", "Needs SQL"], 1), q("Form submit needs…", ["e.preventDefault() to avoid reload", "Nothing", "SQL", "iframe"], 0)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [text, setText] = useState("");\n  return (\n    <div style={{ padding: "2rem" }}>\n      <input value={text} onChange={e => setText(e.target.value)} placeholder="Type here" />\n      <p>Preview: {text}</p>\n    </div>\n  );\n}`),
  }),

  L("conditional-rendering", "Conditional Rendering", "react", "base", 8, 22, {
    summary: "Show different UI based on state — &&, ternary, or early return.",
    objectives: ["Use ternary in JSX", "Use && for show/hide", "Return null to render nothing", "Avoid nested ternary soup"],
    whatIs: `\`\`\`jsx
{isLoggedIn ? <Dashboard /> : <Login />}
{error && <p className="error">{error}</p>}
if (!user) return null;
\`\`\``,
    whyUse: "Apps constantly branch — logged in/out, loading/error, empty lists, mobile/desktop.",
    whenToUse: "Auth gates, modals, error messages, loading spinners, feature flags.",
    steps: [
      { title: "Ternary", body: "condition ? <A /> : <B />" },
      { title: "&&", body: "show && <Component /> — falsy hides" },
      { title: "Early return", body: "if (loading) return <Spinner />;" },
      { title: "Variable", body: "let content; if (x) content = ..." },
      { title: "Extract component", body: "Avoid 5-level nested ternaries" },
    ],
    example: `\`\`\`jsx
{loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}
{items.length === 0 && <p>No items yet.</p>}
\`\`\``,
    realWorld: "GitHub shows login button or avatar. Netflix shows loading skeleton then content.",
    commonMistakes: "1. **{count && <X />}** when count is 0 — renders '0' 2. **Huge inline ternaries** 3. **if in JSX** — use ternary/&&",
    tryIt: "Toggle between 'Login' and 'Welcome' views with a button.",
    quiz: [q("condition ? A : B is…", ["Loop", "Ternary", "Hook", "Import"], 1), q("{error && <Msg />} hides when error is…", ["truthy", "falsy", "string only", "number only"], 1), q("return null means…", ["Crash", "Render nothing", "Render zero", "CSS error"], 1)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [loggedIn, setLoggedIn] = useState(false);\n  return (\n    <div style={{ padding: "2rem" }}>\n      {loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}\n      <button onClick={() => setLoggedIn(!loggedIn)}>{loggedIn ? "Logout" : "Login"}</button>\n    </div>\n  );\n}`),
  }),

  L("lists-keys", "Lists & Keys", "react", "base", 9, 24, {
    summary: "Render arrays with map() — each item needs a stable unique key for efficient reconciliation.",
    objectives: ["Render lists with map()", "Assign unique key props", "Know why index keys are risky", "Filter and sort before map"],
    whatIs: `\`\`\`jsx
const skills = ["HTML", "CSS", "React"];
<ul>
  {skills.map(skill => <li key={skill}>{skill}</li>)}
</ul>
\`\`\`

**key** helps React identify which items changed, added, or removed.`,
    whyUse: "Without keys, React re-renders entire lists inefficiently and state in list items gets mixed up.",
    whenToUse: "Any dynamic list — todos, messages, table rows, nav items.",
    steps: [
      { title: "map to JSX", body: "items.map(item => <Row key={item.id} />)" },
      { title: "Unique key", body: "id from database — not random per render" },
      { title: "Avoid index key", body: "If list reorders, bugs appear" },
      { title: "key on outer element", body: "First element in map return" },
      { title: "Filter first", body: "items.filter(...).map(...)" },
    ],
    example: `\`\`\`jsx
{todos.map(todo => (
  <li key={todo.id}>{todo.text}</li>
))}
\`\`\``,
    realWorld: "Twitter feed, shopping cart, admin tables — all keyed lists.",
    commonMistakes: "1. **key={index}** on reorderable lists 2. **Missing key** — console warning 3. **key={Math.random()}** — worst practice",
    tryIt: "Map an array of 5 skills to li elements with keys.",
    quiz: [q("Lists in React use…", ["for loop in JSX", "map()", "SQL", "CSS only"], 1), q("key should be…", ["Random each render", "Stable unique per item", "Always 0", "Omitted"], 1), q("key={index} is risky when…", ["List never changes", "List reorders", "List is empty", "List is static text"], 1)],
    ...sp(`const skills = ["HTML", "CSS", "JavaScript", "React", "TypeScript"];\nexport default function App() {\n  return (\n    <ul style={{ padding: "2rem", fontFamily: "system-ui" }}>\n      {skills.map(skill => <li key={skill}>{skill}</li>)}\n    </ul>\n  );\n}`),
  }),

  L("forms-controlled", "Forms & Controlled Inputs", "react", "base", 10, 26, {
    summary: "Controlled inputs — React state is the single source of truth for form field values.",
    objectives: ["Build controlled text inputs", "Handle checkbox and select", "Submit forms in React", "Compare controlled vs uncontrolled"],
    whatIs: `\`\`\`jsx
const [email, setEmail] = useState("");
<input value={email} onChange={e => setEmail(e.target.value)} />
\`\`\`

**Controlled** = React state drives value. **Uncontrolled** = DOM holds value (use ref).`,
    whyUse: "Validate on every keystroke, disable submit until valid, reset form from state, single source of truth.",
    whenToUse: "Most React forms. Use React Hook Form for large forms (roadmap.sh lists it).",
    steps: [
      { title: "value + onChange", body: "State synced with input" },
      { title: "textarea", body: "Same pattern as input" },
      { title: "checkbox", body: "checked={bool} onChange" },
      { title: "onSubmit", body: "e.preventDefault(); handle data" },
      { title: "Reset", body: "setEmail('') clears field" },
    ],
    example: `\`\`\`jsx
const [name, setName] = useState("");
<form onSubmit={e => { e.preventDefault(); alert(name); }}>
  <input value={name} onChange={e => setName(e.target.value)} />
</form>
\`\`\``,
    realWorld: "Login forms, search bars, settings pages. react-hook-form on roadmap.sh for scale.",
    commonMistakes: "1. **value without onChange** — read-only input 2. **Uncontrolled + controlled mix** 3. **Not preventing submit default**",
    tryIt: "Build email + password form with controlled inputs.",
    quiz: [q("Controlled input has…", ["No value", "value tied to state", "Only CSS", "ref only"], 1), q("Missing onChange with value causes…", ["Faster typing", "Read-only field", "SQL error", "Auto submit"], 1), q("Form submit in React needs…", ["preventDefault", "page reload", "SQL", "iframe"], 0)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [email, setEmail] = useState("");\n  const [pass, setPass] = useState("");\n  return (\n    <form style={{ padding: "2rem" }} onSubmit={e => { e.preventDefault(); alert("Submitted: " + email); }}>\n      <div><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" /></div>\n      <div><input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" /></div>\n      <button type="submit">Login</button>\n    </form>\n  );\n}`),
  }),

  L("use-effect", "useEffect Hook", "react", "intermediate", 11, 30, {
    summary: "useEffect runs side effects after render — fetch data, subscriptions, DOM sync, timers.",
    objectives: ["Use useEffect with dependencies", "Clean up subscriptions on unmount", "Avoid infinite effect loops", "Separate concerns into multiple effects"],
    whatIs: `\`\`\`jsx
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]); // runs when count changes

useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // cleanup
}, []);
\`\`\``,
    whyUse: "Components shouldn't fetch, subscribe, or touch DOM during render — useEffect handles side effects safely.",
    whenToUse: "API fetch on mount, event listeners, timers, syncing document title, analytics.",
    steps: [
      { title: "Import", body: 'import { useEffect } from "react"' },
      { title: "Dependency array", body: "[] = mount only, [x] = when x changes" },
      { title: "Cleanup", body: "return () => cleanup fn" },
      { title: "No object deps", body: "Primitives in deps — objects cause loops" },
      { title: "Async pattern", body: "useEffect(() => { fetch().then(...) }, [])" },
    ],
    example: `\`\`\`jsx
useEffect(() => {
  document.title = "Count: " + count;
}, [count]);
\`\`\``,
    realWorld: "Data fetching, WebSocket connections, IntersectionObserver, React Router scroll restoration.",
    commonMistakes: "1. **Missing deps** — stale data 2. **[] with stale closure** 3. **async useEffect callback** — use inner async fn",
    tryIt: "Sync document.title with a counter in useEffect.",
    quiz: [q("useEffect runs after…", ["Build compiles", "Render/paint", "Git push", "CSS loads"], 1), q("[] dependency means…", ["Every render", "Mount only", "Never", "On unmount only"], 1), q("Cleanup prevents…", ["Re-renders", "Memory leaks from subscriptions", "JSX", "Props"], 1)],
    ...sp(`import { useState, useEffect } from "react";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  useEffect(() => { document.title = "Count: " + count; }, [count]);\n  return (\n    <div style={{ padding: "2rem" }}>\n      <p>Count: {count} (check browser tab title)</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n    </div>\n  );\n}`),
  }),

  L("use-ref", "useRef Hook", "react", "intermediate", 12, 22, {
    summary: "useRef holds mutable values that persist across renders without triggering re-renders — DOM refs and timers.",
    objectives: ["Access DOM elements with ref", "Store mutable values without re-render", "Understand ref vs state", "Use forwardRef basics"],
    whatIs: `\`\`\`jsx
const inputRef = useRef(null);
inputRef.current.focus();

const renderCount = useRef(0);
renderCount.current += 1; // no re-render
\`\`\`

**ref.current** is mutable. Changing it does NOT re-render.`,
    whyUse: "Focus inputs, measure DOM, store interval IDs, keep previous values. Escape hatch from React data flow.",
    whenToUse: "DOM focus, scroll, integrating non-React libraries, storing timer/interval IDs.",
    steps: [
      { title: "Create ref", body: "const ref = useRef(null)" },
      { title: "Attach", body: "<input ref={ref} />" },
      { title: "Access DOM", body: "ref.current.focus()" },
      { title: "Mutable box", body: "ref.current = value without re-render" },
      { title: "Not for UI state", body: "Use useState if UI should update" },
    ],
    example: `\`\`\`jsx
const inputRef = useRef(null);
<button onClick={() => inputRef.current.focus()}>Focus</button>
<input ref={inputRef} />
\`\`\``,
    realWorld: "Auto-focus search boxes, chart libraries needing DOM node, avoiding stale closure in intervals.",
    commonMistakes: "1. **useRef for display data** — use state 2. **Reading ref during render** — .current may be null 3. **Confusing with document.getElementById**",
    tryIt: "Add Focus button that focuses the input via ref.",
    quiz: [q("Changing ref.current…", ["Re-renders", "Does not re-render", "Deletes component", "Runs CSS"], 1), q("ref on input gives…", ["CSS class", "DOM node access", "SQL", "Props"], 1), q("useRef(null) initial value…", ["undefined always", ".current starts as null", "Is state", "Is prop"], 1)],
    ...sp(`import { useRef } from "react";\nexport default function App() {\n  const inputRef = useRef(null);\n  return (\n    <div style={{ padding: "2rem" }}>\n      <input ref={inputRef} placeholder="Click Focus" />\n      <button onClick={() => inputRef.current?.focus()} style={{ marginLeft: 8 }}>Focus</button>\n    </div>\n  );\n}`),
  }),

  L("lifting-state", "Lifting State Up", "react", "intermediate", 13, 24, {
    summary: "When siblings need shared data, move state to their closest common parent and pass via props.",
    objectives: ["Identify when to lift state", "Share state between siblings", "Pass callbacks down", "Maintain single source of truth"],
    whatIs: `\`\`\`
        App (temperature, setTemperature)
       /    \\
  CelsiusInput  FahrenheitDisplay
\`\`\`

Parent owns state. Children receive value + onChange props.`,
    whyUse: "Sibling components can't pass props to each other — only to children. Lifting solves shared UI state.",
    whenToUse: "Two inputs synced, filter + list, theme toggle affecting multiple children.",
    steps: [
      { title: "Find common parent", body: "Lowest ancestor of both siblings" },
      { title: "Move state up", body: "useState in parent" },
      { title: "Pass value down", body: "props to children" },
      { title: "Pass setter down", body: "onChange callbacks" },
      { title: "Consider Context", body: "If drilling too deep" },
    ],
    example: `\`\`\`jsx
function Parent() {
  const [text, setText] = useState("");
  return <><Input value={text} onChange={setText} /><Preview text={text} /></>;
}
\`\`\``,
    realWorld: "Shopping cart count in header + sidebar, search query in input + results list.",
    commonMistakes: "1. **Duplicating state in siblings** 2. **Lifting too high** — colocate when possible 3. **Prop drilling 10 levels** — use Context",
    tryIt: "Input and preview components sharing parent state.",
    quiz: [q("Lift state to…", ["Random child", "Common parent", "CSS file", "Database"], 1), q("Siblings share data via…", ["Direct props to each other", "Parent state + props", "CSS", "SQL"], 1), q("Single source of truth means…", ["Many copies of state", "One state location", "No state", "Global CSS"], 1)],
    ...sp(`import { useState } from "react";\nfunction Input({ value, onChange }) {\n  return <input value={value} onChange={e => onChange(e.target.value)} placeholder="Type..." />;\n}\nfunction Preview({ text }) { return <p>Preview: {text}</p>; }\nexport default function App() {\n  const [text, setText] = useState("");\n  return <div style={{ padding: "2rem" }}><Input value={text} onChange={setText} /><Preview text={text} /></div>;\n}`),
  }),

  L("composition", "Composition Patterns", "react", "intermediate", 14, 22, {
    summary: "Compose UI with children, slots, and small components — prefer composition over inheritance.",
    objectives: ["Use children prop for flexible wrappers", "Build layout components", "Compose specialized components", "Avoid prop explosion"],
    whatIs: `\`\`\`jsx
function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
<Card title="Skills"><ul><li>React</li></ul></Card>
\`\`\``,
    whyUse: "React favors composition (nest components) over class inheritance. children prop = flexible slot.",
    whenToUse: "Layout wrappers, modals, tabs, design system Card/Button with arbitrary content.",
    steps: [
      { title: "children prop", body: "Everything between tags" },
      { title: "Layout components", body: "<Page><Sidebar /><Main /></Page>" },
      { title: "Specialization", body: "Small focused components composed together" },
      { title: "Render props optional", body: "Function as child for flexibility" },
      { title: "Avoid god components", body: "Split by responsibility" },
    ],
    example: `\`\`\`jsx
function Layout({ children }) {
  return <main style={{ padding: 20 }}>{children}</main>;
}
\`\`\``,
    realWorld: "Radix/shadcn Slot pattern. Page layouts in Next.js app router.",
    commonMistakes: "1. **One 500-line component** 2. **20 boolean props** — use composition 3. **Ignoring children** — less flexible API",
    tryIt: "Build Card with title prop and arbitrary children content.",
    quiz: [q("children prop is…", ["CSS class", "Content between component tags", "State hook", "Router"], 1), q("React prefers…", ["Inheritance", "Composition", "SQL", "Tables for layout"], 1), q("Card with children allows…", ["Only text", "Any nested JSX", "CSS only", "No customization"], 1)],
    ...sp(`function Card({ title, children }) {\n  return (\n    <div style={{ border: "1px solid #e2e8f0", borderRadius: 8, padding: 16, maxWidth: 320 }}>\n      <h3 style={{ marginTop: 0 }}>{title}</h3>\n      {children}\n    </div>\n  );\n}\nexport default function App() {\n  return (\n    <div style={{ padding: "2rem" }}>\n      <Card title="Skills"><ul><li>React</li><li>TypeScript</li></ul></Card>\n    </div>\n  );\n}`),
  }),

  L("context-api", "Context API", "react", "intermediate", 15, 26, {
    summary: "Context shares data across the tree without prop drilling — theme, auth, locale.",
    objectives: ["Create Context with createContext", "Provide value with Provider", "Consume with useContext", "Know when NOT to use Context"],
    whatIs: `\`\`\`jsx
const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}
function Toolbar() {
  const theme = useContext(ThemeContext);
  return <p>Theme: {theme}</p>;
}
\`\`\``,
    whyUse: "Avoid passing theme/user through 8 intermediate components. roadmap.sh lists Context as core React skill.",
    whenToUse: "Theme, auth user, i18n, feature flags. NOT for all state — causes re-renders on any consumer.",
    steps: [
      { title: "createContext", body: "const Ctx = createContext(default)" },
      { title: "Provider", body: "<Ctx.Provider value={x}>" },
      { title: "useContext", body: "const x = useContext(Ctx)" },
      { title: "Custom hook", body: "function useTheme() { return useContext(ThemeContext); }" },
      { title: "Split contexts", body: "Theme vs User — smaller re-render scope" },
    ],
    example: `\`\`\`jsx
const ThemeContext = createContext("light");
const theme = useContext(ThemeContext);
\`\`\``,
    realWorld: "next-themes, auth providers, React Router location context.",
    commonMistakes: "1. **Context for everything** — use local state or Zustand 2. **Big value object** — split contexts 3. **Default without Provider**",
    tryIt: "Toggle theme in Provider and read in nested child.",
    quiz: [q("useContext reads from…", ["CSS", "Nearest Provider above", "Child components", "npm"], 1), q("Context solves…", ["Slow CSS", "Prop drilling", "SQL queries", "HTML validation"], 1), q("Provider wraps…", ["Only one component", "Subtree that needs the value", "Only CSS", "Git"], 1)],
    ...sp(`import { createContext, useContext, useState } from "react";\nconst ThemeContext = createContext("light");\nfunction ThemedText() {\n  const theme = useContext(ThemeContext);\n  return <p style={{ color: theme === "dark" ? "#fff" : "#000", background: theme === "dark" ? "#1e293b" : "#f8fafc", padding: 16, borderRadius: 8 }}>Theme: {theme}</p>;\n}\nexport default function App() {\n  const [theme, setTheme] = useState("light");\n  return (\n    <ThemeContext.Provider value={theme}>\n      <div style={{ padding: "2rem" }}>\n        <ThemedText />\n        <button onClick={() => setTheme(t => t === "light" ? "dark" : "light")}>Toggle</button>\n      </div>\n    </ThemeContext.Provider>\n  );\n}`),
  }),

  L("use-reducer", "useReducer Hook", "react", "intermediate", 16, 26, {
    summary: "useReducer manages complex state with actions and a reducer — like Redux locally.",
    objectives: ["Write a reducer function", "Dispatch actions", "Compare useReducer vs useState", "Model complex form or wizard state"],
    whatIs: `\`\`\`jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "reset": return { count: 0 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "increment" });
\`\`\``,
    whyUse: "Multiple sub-values, complex update logic, next state depends on previous — cleaner than many useStates.",
    whenToUse: "Wizards, shopping carts, reducers with 5+ related fields. Redux uses same pattern globally.",
    steps: [
      { title: "Define reducer", body: "(state, action) => newState" },
      { title: "useReducer", body: "const [state, dispatch] = useReducer(reducer, init)" },
      { title: "Dispatch actions", body: 'dispatch({ type: "add", item })' },
      { title: "Immutable updates", body: "Return new state object" },
      { title: "useState when simpler", body: "Don't over-engineer counters" },
    ],
    example: `\`\`\`jsx
dispatch({ type: "increment" });
\`\`\``,
    realWorld: "Redux Toolkit, useReducer for complex modals, game state.",
    commonMistakes: "1. **Mutating state in reducer** 2. **useReducer for one boolean** 3. **Side effects in reducer** — keep pure",
    tryIt: "Build counter with increment and reset actions.",
    quiz: [q("Reducer must be…", ["Async with fetch", "Pure function", "CSS", "Class method only"], 1), q("dispatch sends…", ["CSS", "Actions", "HTML", "Git commits"], 1), q("useReducer vs useState…", ["Always useReducer", "useReducer for complex state", "Never useReducer", "Same always"], 1)],
    ...sp(`import { useReducer } from "react";\nfunction reducer(state, action) {\n  switch (action.type) {\n    case "inc": return { count: state.count + 1 };\n    case "reset": return { count: 0 };\n    default: return state;\n  }\n}\nexport default function App() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return (\n    <div style={{ padding: "2rem" }}>\n      <p>Count: {state.count}</p>\n      <button onClick={() => dispatch({ type: "inc" })}>+1</button>\n      <button onClick={() => dispatch({ type: "reset" })} style={{ marginLeft: 8 }}>Reset</button>\n    </div>\n  );\n}`),
  }),

  L("use-memo-use-callback", "useMemo & useCallback", "react", "advanced", 17, 26, {
    summary: "Memoize expensive calculations and stable function references — optimize re-renders carefully.",
    objectives: ["Use useMemo for expensive computations", "Use useCallback for stable callbacks", "Know when memoization helps vs hurts", "Pair with React.memo"],
    whatIs: `\`\`\`jsx
const sorted = useMemo(() => items.sort(compare), [items]);
const handleClick = useCallback(() => save(id), [id]);
\`\`\`

**useMemo** caches a value. **useCallback** caches a function reference.`,
    whyUse: "Prevent expensive recalc every render. Stable callbacks for memoized child components.",
    whenToUse: "Large list sorting/filtering, passing callbacks to React.memo children. NOT by default everywhere.",
    steps: [
      { title: "useMemo", body: "Cache derived data" },
      { title: "Deps array", body: "Recalc when deps change" },
      { title: "useCallback", body: "Same function reference between renders" },
      { title: "React.memo", body: "Skip child re-render if props equal" },
      { title: "Profile first", body: "Don't premature optimize" },
    ],
    example: `\`\`\`jsx
const total = useMemo(() => items.reduce((s, i) => s + i.price, 0), [items]);
\`\`\``,
    realWorld: "Data tables with 1000 rows, virtualized lists, chart libraries.",
    commonMistakes: "1. **Memoizing everything** — overhead > benefit 2. **Wrong deps** 3. **useCallback without memo child** — pointless",
    tryIt: "useMemo to compute sum of numbers array.",
    quiz: [q("useMemo caches…", ["DOM node", "Computed value", "CSS file", "Git repo"], 1), q("useCallback returns…", ["New function every render", "Stable function reference", "State", "Context"], 1), q("Memoize when…", ["Always", "Measured performance need", "Never", "Only CSS"], 1)],
    ...sp(`import { useMemo, useState } from "react";\nexport default function App() {\n  const [nums] = useState([10, 20, 30, 40]);\n  const total = useMemo(() => nums.reduce((a, b) => a + b, 0), [nums]);\n  return <div style={{ padding: "2rem" }}><p>Numbers: {nums.join(", ")}</p><p>Sum (memoized): {total}</p></div>;\n}`),
  }),

  L("custom-hooks", "Custom Hooks", "react", "intermediate", 18, 26, {
    summary: "Extract reusable stateful logic into custom hooks — functions starting with use.",
    objectives: ["Create custom hooks", "Share logic between components", "Follow rules of hooks", "Build useLocalStorage, useFetch patterns"],
    whatIs: `\`\`\`jsx
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const inc = () => setCount(c => c + 1);
  const reset = () => setCount(initial);
  return { count, inc, reset };
}
// Usage: const { count, inc } = useCounter(10);
\`\`\`

Custom hooks **share logic**, not state — each call gets own state.`,
    whyUse: "DRY for repeated patterns — fetch, form, window size, debounce. roadmap.sh lists creating custom hooks.",
    whenToUse: "Same useState+useEffect pattern in 3+ components. Extract to useThing().",
    steps: [
      { title: "Name with use", body: "useFetch, useToggle — required convention" },
      { title: "Call hooks inside", body: "Only at top level of custom hook" },
      { title: "Return API", body: "Values + functions object or array" },
      { title: "Compose hooks", body: "useAuth can call useFetch" },
      { title: "Test hooks", body: "@testing-library/react renderHook" },
    ],
    example: `\`\`\`jsx
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return { on, toggle: () => setOn(o => !o) };
}
\`\`\``,
    realWorld: "useMediaQuery, useDebounce, TanStack Query's useQuery is essentially a custom hook.",
    commonMistakes: "1. **Not prefixing use** 2. **Conditional hook calls** 3. **Sharing state between components** — each call is isolated",
    tryIt: "Use a useToggle hook to show/hide content.",
    quiz: [q("Custom hooks must start with…", ["get", "use", "on", "handle"], 1), q("Two useCounter() calls have…", ["Shared state", "Separate state", "No state", "CSS state"], 1), q("Hooks rules apply…", ["Only in App", "Inside custom hooks too", "Never", "CSS only"], 1)],
    ...sp(`import { useState } from "react";\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return { on, toggle: () => setOn(o => !o) };\n}\nexport default function App() {\n  const { on, toggle } = useToggle();\n  return (\n    <div style={{ padding: "2rem" }}>\n      <button onClick={toggle}>{on ? "Hide" : "Show"}</button>\n      {on && <p>Secret content revealed!</p>}\n    </div>\n  );\n}`),
  }),

  L("data-fetching", "Data Fetching with fetch", "react", "intermediate", 19, 28, {
    summary: "Load server data in useEffect with fetch — loading, error, and data states.",
    objectives: ["Fetch JSON in useEffect", "Handle loading and error UI", "Abort requests on unmount", "Know limitations vs TanStack Query"],
    whatIs: `\`\`\`jsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch("https://api.example.com/users")
    .then(r => r.json())
    .then(setData)
    .catch(console.error)
    .finally(() => setLoading(false));
}, []);
\`\`\``,
    whyUse: "Most apps display remote data. roadmap.sh lists API calls — fetch is the browser primitive.",
    whenToUse: "Simple one-off loads. For caching, retries, deduping — use TanStack Query or SWR.",
    steps: [
      { title: "Three states", body: "loading, error, data" },
      { title: "useEffect fetch", body: "On mount or when id changes" },
      { title: "Conditional UI", body: "if (loading) return <Spinner />" },
      { title: "AbortController", body: "Cancel on unmount" },
      { title: "Upgrade path", body: "TanStack Query for production" },
    ],
    example: `\`\`\`jsx
if (loading) return <p>Loading...</p>;
if (error) return <p>Error!</p>;
return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
\`\`\``,
    realWorld: "User profiles, product lists, dashboards. TanStack Query wraps this pattern at scale.",
    commonMistakes: "1. **No loading state** 2. **Fetch in render** 3. **Race conditions** — use abort or ignore stale",
    tryIt: "Simulate fetch with setTimeout and show loading then data.",
    quiz: [q("Fetch belongs in…", ["Render body", "useEffect", "CSS", "import only"], 1), q("Loading state shows…", ["Final data always", "Spinner while waiting", "Error only", "CSS"], 1), q("TanStack Query adds…", ["HTML tags", "Caching and retries", "SQL", "Git"], 1)],
    ...sp(`import { useState, useEffect } from "react";\nexport default function App() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    const t = setTimeout(() => {\n      setUsers([{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }]);\n      setLoading(false);\n    }, 800);\n    return () => clearTimeout(t);\n  }, []);\n  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;\n  return <ul style={{ padding: "2rem" }}>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n}`),
  }),

  L("tanstack-query", "TanStack Query (React Query)", "react", "intermediate", 20, 28, {
    summary: "Server state library — caching, background refetch, loading/error states, mutations.",
    objectives: ["Understand server vs client state", "Know useQuery and useMutation concepts", "Compare to raw fetch", "See roadmap.sh ecosystem fit"],
    whatIs: `**TanStack Query** manages **server state**:

\`\`\`jsx
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("/api/users").then(r => r.json()),
});
\`\`\`

Caches by queryKey, refetches on window focus, dedupes requests.`,
    whyUse: "Eliminates boilerplate fetch+useEffect+loading in every component. Industry standard on roadmap.sh.",
    whenToUse: "Any app with API data — dashboards, CRUD apps, infinite scroll feeds.",
    steps: [
      { title: "QueryClientProvider", body: "Wrap app root" },
      { title: "useQuery", body: "queryKey + queryFn" },
      { title: "isLoading/isError", body: "Built-in status flags" },
      { title: "useMutation", body: "POST/PUT with invalidateQueries" },
      { title: "Devtools", body: "React Query Devtools panel" },
    ],
    example: `\`\`\`jsx
const { data, isLoading } = useQuery({
  queryKey: ["todos"],
  queryFn: fetchTodos,
});
\`\`\``,
    realWorld: "Used at Netflix, Walmart, and most modern React SaaS apps for API layer.",
    commonMistakes: "1. **Storing server data in useState** — duplicate source 2. **Wrong queryKey** — cache bugs 3. **No error boundary**",
    tryIt: "Read the useQuery pattern — implement similar 3-state UI with simulated cache concept.",
    quiz: [q("TanStack Query manages…", ["CSS", "Server/async state", "HTML structure", "Git"], 1), q("queryKey is for…", ["CSS class", "Cache identity", "SQL primary key only", "Routing"], 1), q("vs raw fetch, Query adds…", ["Nothing", "Caching and refetching", "HTML", "Tables"], 1)],
    ...sp(`import { useState, useEffect } from "react";\nexport default function App() {\n  const [status, setStatus] = useState("loading");\n  const [data, setData] = useState(null);\n  useEffect(() => {\n    const t = setTimeout(() => { setData(["Todo 1", "Todo 2"]); setStatus("success"); }, 500);\n    return () => clearTimeout(t);\n  }, []);\n  if (status === "loading") return <p style={{ padding: "2rem" }}>useQuery: loading...</p>;\n  return <ul style={{ padding: "2rem" }}>{data.map((t, i) => <li key={i}>{t}</li>)}</ul>;\n}`),
  }),

  L("react-router", "React Router", "react", "intermediate", 21, 28, {
    summary: "Client-side routing — multiple pages without full reload, URL params, nested routes.",
    objectives: ["Understand SPA routing", "Use Link and Routes concepts", "Read URL parameters", "Know Next.js as alternative"],
    whatIs: `\`\`\`jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/users/:id" element={<UserProfile />} />
  </Routes>
</BrowserRouter>
\`\`\`

roadmap.sh lists React Router and TanStack Router.`,
    whyUse: "Multi-page feel in SPAs. Back button works. Shareable URLs.",
    whenToUse: "CRA/Vite SPAs. Next.js has file-based routing built-in.",
    steps: [
      { title: "BrowserRouter", body: "Wrap app" },
      { title: "Route paths", body: "path + element" },
      { title: "Link", body: '<Link to="/about"> — no full reload' },
      { title: "useParams", body: "Read :id from URL" },
      { title: "Nested routes", body: "Layout + outlet pattern" },
    ],
    example: `\`\`\`jsx
<Link to="/dashboard">Dashboard</Link>
const { id } = useParams();
\`\`\``,
    realWorld: "Most Vite+React SPAs. This DevLearn uses Next.js App Router instead.",
    commonMistakes: "1. **<a href> for internal** — full page reload 2. **Missing catch-all 404** 3. **Router outside React tree**",
    tryIt: "Study route table — Home vs About components switching by path.",
    quiz: [q("SPA routing avoids…", ["JavaScript", "Full page reload", "Components", "State"], 1), q("Link component…", ["Reloads page", "Client navigation", "Fetches SQL", "Runs CSS"], 1), q("Next.js routing is…", ["File-based in app/", "CSS only", "SQL", "None"], 0)],
    ...sp(`import { useState } from "react";\nfunction Home() { return <h2>Home Page</h2>; }\nfunction About() { return <h2>About Page</h2>; }\nexport default function App() {\n  const [page, setPage] = useState("home");\n  return (\n    <div style={{ padding: "2rem" }}>\n      <nav style={{ marginBottom: 16 }}>\n        <button onClick={() => setPage("home")} style={{ marginRight: 8 }}>Home</button>\n        <button onClick={() => setPage("about")}>About</button>\n      </nav>\n      {page === "home" ? <Home /> : <About />}\n      <p style={{ color: "#64748b", fontSize: 14 }}>Simulates React Router — real apps use &lt;Routes&gt; + &lt;Link&gt;</p>\n    </div>\n  );\n}`),
  }),

  L("error-boundaries", "Error Boundaries", "react", "advanced", 22, 22, {
    summary: "Catch JavaScript errors in child tree and show fallback UI — class component or react-error-boundary.",
    objectives: ["Understand what error boundaries catch", "Show fallback on component crash", "Know they don't catch event handler errors", "Use in production apps"],
    whatIs: `Error boundaries catch render errors in children:

\`\`\`jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <h2>Something went wrong.</h2>;
    return this.props.children;
  }
}
\`\`\`

Use \`react-error-boundary\` package in modern apps.`,
    whyUse: "One broken widget shouldn't white-screen the entire app. Isolate failures.",
    whenToUse: "Wrap route sections, third-party widgets, experimental features.",
    steps: [
      { title: "Catch render errors", body: "Not event handlers or async" },
      { title: "Fallback UI", body: "Friendly message + retry" },
      { title: "Log errors", body: "componentDidCatch → Sentry" },
      { title: "Granular boundaries", body: "Per route or widget" },
      { title: "react-error-boundary", body: "Simpler API than class" },
    ],
    example: `\`\`\`jsx
<ErrorBoundary fallback={<p>Error!</p>}>
  <RiskyComponent />
</ErrorBoundary>
\`\`\``,
    realWorld: "Sentry + error boundaries on every production React app.",
    commonMistakes: "1. **Expecting to catch onClick errors** 2. **One boundary at root only** — no isolation 3. **No error logging**",
    tryIt: "Conceptual: Buggy component wrapped — show how fallback would appear.",
    quiz: [q("Error boundaries catch…", ["Event handler errors", "Render errors in children", "CSS errors", "Network always"], 1), q("Fallback UI shows when…", ["Loading", "Child throws in render", "Hover", "Route change"], 1), q("Modern shortcut library…", ["react-error-boundary", "react-css", "react-sql", "react-git"], 0)],
    ...sp(`import { useState } from "react";\nfunction Buggy({ crash }) { if (crash) throw new Error("Render crash!"); return <p>All good</p>; }\nexport default function App() {\n  const [crash, setCrash] = useState(false);\n  return (\n    <div style={{ padding: "2rem" }}>\n      <button onClick={() => setCrash(true)}>Trigger error</button>\n      <p style={{ color: "#64748b" }}>Real apps wrap Buggy in ErrorBoundary with fallback UI</p>\n      {!crash && <Buggy crash={false} />}\n      {crash && <p style={{ color: "#ef4444" }}>ErrorBoundary would show: Something went wrong</p>}\n    </div>\n  );\n}`),
  }),

  L("portals", "Portals", "react", "advanced", 23, 20, {
    summary: "ReactDOM.createPortal renders children into a different DOM node — modals, tooltips, toasts.",
    objectives: ["Understand why portals exist", "Render modals outside parent overflow", "Use createPortal API", "Maintain React event bubbling"],
    whatIs: `\`\`\`jsx
import { createPortal } from "react-dom";

createPortal(
  <Modal>Content</Modal>,
  document.getElementById("modal-root")
);
\`\`\`

Modal HTML lives in \`#modal-root\` but stays in React tree for events.`,
    whyUse: "Parent with overflow:hidden clips modals. Portals escape to document.body.",
    whenToUse: "Modals, dropdowns, tooltips, toast notifications.",
    steps: [
      { title: "createPortal", body: "ReactDOM.createPortal(child, domNode)" },
      { title: "modal-root div", body: "In index.html" },
      { title: "Event bubbling", body: "Still bubbles through React tree" },
      { title: "Focus trap", body: "Libraries handle a11y" },
      { title: "Radix/Dialog", body: "Uses portals internally" },
    ],
    example: `\`\`\`jsx
return createPortal(<div className="modal">Hi</div>, document.body);
\`\`\``,
    realWorld: "Every modal library — Radix Dialog, Headless UI, Material UI Modal.",
    commonMistakes: "1. **Modal inside overflow:hidden** without portal 2. **Forgetting focus trap** 3. **Portal to wrong node**",
    tryIt: "Read portal pattern — modal overlay concept in demo.",
    quiz: [q("Portals render DOM…", ["Only in parent", "Into specified DOM node", "In CSS file", "In SQL"], 1), q("Portals help modals escape…", ["JavaScript", "Parent overflow clipping", "Git", "TypeScript"], 1), q("createPortal from…", ["react-dom", "react-router", "css", "html"], 0)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div style={{ padding: "2rem", position: "relative", overflow: "hidden", height: 120 }}>\n      <button onClick={() => setOpen(true)}>Open Modal</button>\n      <p style={{ fontSize: 12, color: "#64748b" }}>Portal renders modal on document.body — outside overflow:hidden</p>\n      {open && (\n        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>\n          <div style={{ background: "#fff", padding: 24, borderRadius: 8 }}>\n            <p>Modal (portal pattern)</p>\n            <button onClick={() => setOpen(false)}>Close</button>\n          </div>\n        </div>\n      )}\n    </div>\n  );\n}`),
  }),

  L("suspense", "Suspense & Lazy Loading", "react", "advanced", 24, 24, {
    summary: "React.lazy + Suspense code-split components — show fallback while chunks load.",
    objectives: ["Lazy load components with React.lazy", "Wrap with Suspense fallback", "Code-split routes", "Understand streaming with Next.js"],
    whatIs: `\`\`\`jsx
const Dashboard = React.lazy(() => import("./Dashboard"));

<Suspense fallback={<p>Loading...</p>}>
  <Dashboard />
</Suspense>
\`\`\`

roadmap.sh lists Suspense for async UI boundaries.`,
    whyUse: "Smaller initial bundle — load heavy components on demand. Better LCP on large apps.",
    whenToUse: "Route-level splits, heavy charts/editors, below-fold widgets.",
    steps: [
      { title: "React.lazy", body: "Dynamic import()" },
      { title: "Suspense wrapper", body: "fallback while loading" },
      { title: "Route splitting", body: "lazy per page" },
      { title: "Error boundary pair", body: "Catch chunk load failure" },
      { title: "Next.js", body: "Automatic splitting per route" },
    ],
    example: `\`\`\`jsx
const LazyChart = lazy(() => import("./Chart"));
<Suspense fallback={<Spinner />}><LazyChart /></Suspense>
\`\`\``,
    realWorld: "Admin dashboards, map libraries, rich text editors loaded on demand.",
    commonMistakes: "1. **Lazy without Suspense** — throws 2. **Lazy everything** — too many chunks 3. **No loading UX**",
    tryIt: "Simulate lazy load delay with state + Loading fallback.",
    quiz: [q("React.lazy uses…", ["require()", "dynamic import()", "CSS", "SQL"], 1), q("Suspense fallback shows…", ["Error always", "While lazy component loads", "Never", "On hover"], 1), q("Code splitting reduces…", ["HTML tags", "Initial JS bundle size", "Git size", "CSS specificity"], 1)],
    ...sp(`import { useState, useEffect } from "react";\nfunction HeavyComponent() { return <h2>Heavy component loaded!</h2>; }\nexport default function App() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { const t = setTimeout(() => setReady(true), 1000); return () => clearTimeout(t); }, []);\n  if (!ready) return <p style={{ padding: "2rem" }}>Suspense fallback: Loading chunk...</p>;\n  return <div style={{ padding: "2rem" }}><HeavyComponent /></div>;\n}`),
  }),

  L("state-management", "State Management (Zustand & Redux)", "react", "advanced", 25, 28, {
    summary: "Global client state — when Context isn't enough. Zustand for simplicity, Redux Toolkit for large apps.",
    objectives: ["Distinguish client vs server state", "Know Zustand basics", "Understand Redux Toolkit role", "Avoid over-using global state"],
    whatIs: `**Client state**: UI toggles, cart, auth session
**Server state**: API data → TanStack Query

\`\`\`jsx
// Zustand — minimal global store
const useStore = create(set => ({
  count: 0,
  inc: () => set(s => ({ count: s.count + 1 })),
}));
\`\`\`

roadmap.sh: Zustand, Redux, Jotai, MobX.`,
    whyUse: "Prop drilling 15 levels for cart count hurts. Global store with selectors scales better.",
    whenToUse: "Cart, auth, UI preferences across many routes. Keep local state local when possible.",
    steps: [
      { title: "Client vs server", body: "Query for API, Zustand for UI" },
      { title: "Zustand create", body: "Simple hook-based store" },
      { title: "Redux Toolkit", body: "Slices, configureStore — enterprise" },
      { title: "Selectors", body: "Subscribe to slice only" },
      { title: "Don't globalize everything", body: "Colocate state first" },
    ],
    example: `\`\`\`jsx
const count = useStore(s => s.count);
useStore.getState().inc();
\`\`\``,
    realWorld: "Zustand in startups, Redux in large legacy enterprise React apps.",
    commonMistakes: "1. **Redux for all state** 2. **Duplicating server data in Redux** 3. **Context for high-frequency updates**",
    tryIt: "Conceptual global counter store pattern in comments.",
    quiz: [q("Server API data fits best in…", ["useState only", "TanStack Query", "CSS", "HTML"], 1), q("Zustand is…", ["CSS framework", "Lightweight state store", "Database", "Router"], 1), q("Global state when…", ["Always", "Many distant components need same client state", "Never", "CSS only"], 1)],
    ...sp(`import { useState } from "react";\n// Zustand-style pattern simulated with React state at App level\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: "2rem" }}>\n      <p>Global count: {count}</p>\n      <Child onInc={() => setCount(c => c + 1)} count={count} />\n      <p style={{ fontSize: 12, color: "#64748b" }}>Zustand: create(store) — shared without prop drilling</p>\n    </div>\n  );\n}\nfunction Child({ count, onInc }) { return <button onClick={onInc}>Inc from child ({count})</button>; }`),
  }),

  L("react-hook-form", "React Hook Form", "react", "advanced", 26, 26, {
    summary: "Performant forms with minimal re-renders — register inputs, Zod validation, less boilerplate.",
    objectives: ["Know why React Hook Form exists", "Compare to controlled useState forms", "Integrate Zod validation", "See roadmap.sh forms ecosystem"],
    whatIs: `\`\`\`jsx
const { register, handleSubmit } = useForm();

<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register("email", { required: true })} />
</form>
\`\`\`

Uncontrolled by default — fewer re-renders per keystroke. Pairs with **Zod** resolver.`,
    whyUse: "Large forms with 20 fields choke on controlled useState. RHF + Zod is industry standard.",
    whenToUse: "Multi-field forms, validation schemas, admin panels. Simple 2-field login can stay controlled.",
    steps: [
      { title: "useForm hook", body: "register, handleSubmit, errors" },
      { title: "register spread", body: "{...register('name')}" },
      { title: "Zod resolver", body: "zodResolver(schema)" },
      { title: "Error display", body: "errors.email.message" },
      { title: "vs Formik", body: "RHF more performant — roadmap lists both" },
    ],
    example: `\`\`\`jsx
<input {...register("email", { required: "Email required" })} />
{errors.email && <span>{errors.email.message}</span>}
\`\`\``,
    realWorld: "shadcn form components built on React Hook Form + Zod.",
    commonMistakes: "1. **Mixing controlled value with register** 2. **No schema validation** 3. **RHF for single checkbox** — overkill",
    tryIt: "Compare controlled form lesson — RHF reduces re-renders via uncontrolled inputs.",
    quiz: [q("React Hook Form reduces…", ["HTML tags", "Re-renders on typing", "CSS", "Routing"], 1), q("Zod provides…", ["CSS", "Schema validation", "Routing", "Images"], 1), q("register() returns…", ["CSS class", "Input props to spread", "SQL", "Route"], 1)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [email, setEmail] = useState("");\n  const [err, setErr] = useState("");\n  const submit = e => {\n    e.preventDefault();\n    setErr(email.includes("@") ? "" : "Valid email required");\n  };\n  return (\n    <form style={{ padding: "2rem" }} onSubmit={submit}>\n      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email@example.com" />\n      {err && <p style={{ color: "#ef4444" }}>{err}</p>}\n      <button type="submit">Submit</button>\n      <p style={{ fontSize: 12, color: "#64748b" }}>RHF: register() + Zod — less re-renders than controlled</p>\n    </form>\n  );\n}`),
  }),

  L("typescript-react", "TypeScript with React", "react", "advanced", 27, 26, {
    summary: "Type props, events, hooks, and components — React.FC alternatives and generic components.",
    objectives: ["Type component props with interface", "Type event handlers", "Type useState and useRef", "Use ComponentProps utility types"],
    whatIs: `\`\`\`tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "ghost";
}

function Button({ label, onClick, variant = "primary" }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}
\`\`\`

roadmap.sh lists TypeScript as React ecosystem skill.`,
    whyUse: "Catch prop typos at compile time. Better IDE autocomplete. Expected in professional React jobs.",
    whenToUse: "All production React apps. .tsx for components with types.",
    steps: [
      { title: "Props interface", body: "interface Props { ... }" },
      { title: "Optional props", body: "variant?: string" },
      { title: "Children", body: "children: React.ReactNode" },
      { title: "Events", body: "React.ChangeEvent<HTMLInputElement>" },
      { title: "Generics", body: "function List<T>({ items }: { items: T[] })" },
    ],
    example: `\`\`\`tsx
type User = { id: number; name: string };
function UserCard({ user }: { user: User }) {
  return <p>{user.name}</p>;
}
\`\`\``,
    realWorld: "This DevLearn app is TypeScript + React. Most Next.js templates default to TS.",
    commonMistakes: "1. **any everywhere** 2. **React.FC deprecated pattern** 3. **Not typing event handlers**",
    tryIt: "Add typed props comment — name: string, age: number.",
    quiz: [q("Props typed with…", ["interface or type", "CSS only", "SQL", "HTML"], 0), q("React.ReactNode is…", ["CSS value", "Renderable children type", "Hook", "Router"], 1), q("TS catches prop errors at…", ["Runtime only", "Compile time", "Git push", "Deploy only"], 1)],
    ...sp(`function Greeting({ name, role }) {\n  return <p>Hello {name}, role: {role}</p>;\n}\nexport default function App() {\n  return (\n    <div style={{ padding: "2rem" }}>\n      <Greeting name="Alice" role="Developer" />\n      <p style={{ fontSize: 12, color: "#64748b" }}>// TS: interface Props &#123; name: string; role: string &#125;</p>\n    </div>\n  );\n}`),
  }),

  L("vite-react", "Vite + React Setup", "react", "intermediate", 28, 24, {
    summary: "Scaffold modern React apps with Vite — fast HMR, ESM, alternative to Create React App.",
    objectives: ["Create project with npm create vite", "Understand project structure", "Run dev and build commands", "Compare Vite vs Next.js"],
    whatIs: `\`\`\`bash
npm create vite@latest my-app -- --template react-ts
cd my-app && npm install && npm run dev
\`\`\`

**Vite** = dev server + bundler. **main.tsx** mounts **App.tsx**. roadmap.sh lists Vite and CLI tools.`,
    whyUse: "Instant HMR, faster than webpack CRA. Standard for SPAs. Next.js when you need SSR/routing.",
    whenToUse: "Vite: dashboards, tools, SPAs with React Router. Next.js: marketing sites, full-stack, this app.",
    steps: [
      { title: "npm create vite", body: "Choose React + TypeScript" },
      { title: "src/main.tsx", body: "createRoot render App" },
      { title: "npm run dev", body: "localhost:5173" },
      { title: "npm run build", body: "dist/ production output" },
      { title: "Add Router", body: "npm i react-router-dom" },
    ],
    example: `\`\`\`tsx
// main.tsx
createRoot(document.getElementById("root")!).render(<App />);
\`\`\``,
    realWorld: "Most new React SPAs in 2026 use Vite. CRA is deprecated.",
    commonMistakes: "1. **Vite for SSR needs** — use Next.js 2. **Wrong template** 3. **Not using TypeScript template**",
    tryIt: "Memorize: create vite → dev → build.",
    quiz: [q("Vite dev server default port often…", ["3000", "5173", "4200", "8080"], 1), q("createRoot is from…", ["react-dom/client", "react-router", "css", "html"], 0), q("SSR apps prefer…", ["Vite only", "Next.js", "Plain HTML", "SQL"], 1)],
    ...sp(wrap(`      <h1>Vite + React</h1>\n      <p>npm create vite@latest → npm run dev → npm run build</p>`)),
  }),

  L("css-in-react", "Styling React (CSS Modules, Tailwind)", "react", "intermediate", 29, 24, {
    summary: "Style components — CSS modules, Tailwind, CSS-in-JS. roadmap.sh lists writing CSS in React.",
    objectives: ["Import CSS modules", "Use Tailwind classes in JSX", "Know CSS-in-JS options", "Pick approach for project"],
    whatIs: `| Approach | How |
|----------|-----|
| **Global CSS** | import './App.css' |
| **CSS Modules** | import styles from './Card.module.css' |
| **Tailwind** | className="flex p-4 bg-blue-500" |
| **CSS-in-JS** | styled-components, Emotion |`,
    whyUse: "Scoped styles prevent leaks. Tailwind speeds UI work — this DevLearn app uses it.",
    whenToUse: "Modules: component-scoped. Tailwind: rapid UI. CSS-in-JS: dynamic theme (less popular 2026).",
    steps: [
      { title: "className", body: "Not class — JSX attribute" },
      { title: "CSS modules", body: "styles.card — hashed class names" },
      { title: "Tailwind", body: "Utility classes in className" },
      { title: "shadcn/ui", body: "Copy Tailwind components" },
      { title: "Avoid inline for all", body: "style={{}} for one-offs only" },
    ],
    example: `\`\`\`jsx
import styles from "./Button.module.css";
<button className={styles.primary}>Save</button>
<button className="px-4 py-2 bg-blue-500 text-white rounded">Tailwind</button>
\`\`\``,
    realWorld: "shadcn + Tailwind dominates new React projects. CSS modules in older codebases.",
    commonMistakes: "1. **class not className** 2. **Global CSS pollution** 3. **Huge inline style objects**",
    tryIt: "Style button with inline style object — compare to Tailwind approach in notes.",
    quiz: [q("CSS Modules scope…", ["Globally always", "To component file", "SQL", "Router"], 1), q("Tailwind uses…", ["SQL", "Utility classes", "Tables for layout", "Only inline"], 1), q("This DevLearn uses…", ["Only inline CSS", "Tailwind CSS", "No styling", "Flash"], 1)],
    ...sp(`export default function App() {\n  const btn = { padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };\n  return (\n    <div style={{ padding: "2rem", fontFamily: "system-ui" }}>\n      <button style={btn}>Inline styles</button>\n      <p style={{ marginTop: 16, fontSize: 14, color: "#64748b" }}>Production: Tailwind className="px-4 py-2 bg-blue-500 ..."</p>\n    </div>\n  );\n}`),
  }),

  L("testing-react", "Testing React (Vitest & RTL)", "react", "advanced", 30, 28, {
    summary: "Test components with React Testing Library — user-centric queries, Vitest/Jest runner.",
    objectives: ["Write render and screen queries", "Simulate user events", "Test behavior not implementation", "Use Vitest as modern runner"],
    whatIs: `\`\`\`jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("increments count", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: /increment/i }));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
\`\`\`

roadmap.sh: Jest, Vitest, React Testing Library, Playwright.`,
    whyUse: "Confidence to refactor. Catch regressions. RTL tests what users see — not internal state.",
    whenToUse: "Unit/integration for components. Playwright/Cypress for E2E.",
    steps: [
      { title: "render component", body: "render(<App />)" },
      { title: "getByRole", body: "Preferred accessible queries" },
      { title: "userEvent", body: "Realistic clicks/typing" },
      { title: "expect assertions", body: "toBeInTheDocument()" },
      { title: "Vitest", body: "Vite-native test runner" },
    ],
    example: `\`\`\`jsx
expect(screen.getByText("Hello")).toBeInTheDocument();
\`\`\``,
    realWorld: "CI pipelines run RTL tests on every PR. Playwright for critical user flows.",
    commonMistakes: "1. **Testing implementation** — state internals 2. **getByTestId only** — prefer roles 3. **No async waitFor**",
    tryIt: "Read test example — what would you assert for the counter button?",
    quiz: [q("RTL encourages testing…", ["Private state", "What user sees", "CSS files", "Git"], 1), q("getByRole uses…", ["SQL", "Accessibility role", "npm only", "HTML comments"], 1), q("Vitest pairs well with…", ["Vite projects", "PHP", "Angular only", "Email HTML"], 0)],
    ...sp(`import { useState } from "react";\nexport default function App() {\n  const [n, setN] = useState(0);\n  return (\n    <div style={{ padding: "2rem" }}>\n      <p>Count: {n}</p>\n      <button onClick={() => setN(n + 1)} aria-label="Increment">+1</button>\n      <pre style={{ fontSize: 12, color: "#64748b" }}>{'test("increments", () => {\\n  click(screen.getByRole("button", { name: /increment/i }));\\n  expect(screen.getByText("Count: 1"));\\n});'}</pre>\n    </div>\n  );\n}`),
  }),

  L("nextjs-intro", "Next.js App Router", "react", "advanced", 31, 30, {
    summary: "Full-stack React framework — file-based routing, SSR, API routes, Server Components.",
    objectives: ["Understand Next.js vs Vite SPA", "Use app/ directory routing", "Know Server vs Client Components", "See how DevLearn is built"],
    whatIs: `\`\`\`
app/
  page.tsx        → /
  learn/
    [track]/
      page.tsx    → /learn/:track
\`\`\`

**"use client"** for hooks/interactivity. Server Components default — no JS shipped for static parts.`,
    whyUse: "SEO, performance, API routes, deploy to Vercel in one command. This learning platform uses Next.js 16.",
    whenToUse: "Marketing sites, dashboards with SSR, full-stack apps. Vite when pure SPA is fine.",
    steps: [
      { title: "npx create-next-app", body: "TypeScript + Tailwind + App Router" },
      { title: "File routing", body: "page.tsx = route" },
      { title: "Client components", body: '"use client" for useState' },
      { title: "fetch in Server Components", body: "Async server components" },
      { title: "npm run build", body: "Static + server output" },
    ],
    example: `\`\`\`tsx
// app/page.tsx — Server Component
export default function Home() {
  return <h1>Welcome</h1>;
}
\`\`\``,
    realWorld: "Vercel, Hulu, Notion, this DevLearn app — Next.js + React.",
    commonMistakes: "1. **useState in Server Component** — add use client 2. **Pages router on new projects** — use App Router 3. **Over-clientifying** — keep Server Components when possible",
    tryIt: "You are using a Next.js app right now — explore /learn routes.",
    quiz: [q("App Router uses…", ["pages/ folder only", "app/ directory", "CSS files", "SQL"], 1), q("use client directive…", ["Removes CSS", "Enables hooks in component", "Deletes JS", "HTML only"], 1), q("DevLearn is built with…", ["Angular only", "Next.js + React", "jQuery", "PHP"], 1)],
    ...sp(wrap(`      <h1>Next.js App Router</h1>\n      <p>app/page.tsx → routes. "use client" for hooks. This app uses Next.js!</p>`)),
  }),

  L("react-ecosystem", "React Ecosystem Overview", "react", "advanced", 32, 24, {
    summary: "Map the React landscape — UI libraries, animation, mobile, and when to reach for each tool.",
    objectives: ["Survey roadmap.sh React ecosystem", "Know UI libraries (shadcn, MUI, Radix)", "Understand React Native path", "Choose tools deliberately"],
    whatIs: `roadmap.sh React ecosystem highlights:

| Category | Tools |
|----------|-------|
| **UI** | shadcn/ui, Radix, MUI, Chakra |
| **Data** | TanStack Query, SWR, Axios |
| **Forms** | React Hook Form, Formik, Zod |
| **State** | Zustand, Redux, Jotai |
| **Routing** | React Router, TanStack Router |
| **Test** | Vitest, RTL, Playwright |
| **Mobile** | React Native |
| **Animation** | Framer Motion |`,
    whyUse: "React is intentionally unopinionated — knowing the ecosystem prevents analysis paralysis and wrong choices.",
    whenToUse: "Pick one per category. Don't install everything. Match team and project scale.",
    steps: [
      { title: "Start minimal", body: "React + Vite/Next + Tailwind" },
      { title: "Add Query", body: "When API data grows" },
      { title: "Add RHF+Zod", body: "Complex forms" },
      { title: "UI library", body: "shadcn for Tailwind projects" },
      { title: "Learn on demand", body: "Don't learn all 80 nodes at once" },
    ],
    example: `\`\`\`
Starter stack: Next.js + TypeScript + Tailwind + shadcn + TanStack Query + Zod
\`\`\``,
    realWorld: "Job postings list React + TypeScript + one state/data library. Mobile roles add React Native.",
    commonMistakes: "1. **Tutorial hell — new library weekly** 2. **Redux on day 1** 3. **Ignoring TypeScript**",
    tryIt: "List 3 tools you'd add to a new SaaS dashboard and why.",
    quiz: [q("shadcn/ui builds on…", ["Angular", "Radix + Tailwind", "SQL", "PHP"], 1), q("React Native targets…", ["Desktop only", "iOS and Android", "CSS", "Email"], 1), q("Best learning path…", ["All 80 tools first", "Core React then add tools as needed", "Skip hooks", "CSS only"], 1)],
    ...sp(wrap(`      <h1>React Ecosystem</h1>\n      <ul>\n        <li>UI: shadcn / Radix</li>\n        <li>Data: TanStack Query</li>\n        <li>Forms: RHF + Zod</li>\n        <li>Deploy: Vercel + Next.js</li>\n      </ul>`)),
  }),

];

export const reactLessons = applyAllDeepOverrides(_reactLessons, REACT_GENERATED, REACT_DEEP);
