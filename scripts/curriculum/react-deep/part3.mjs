import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const REACT_PART3 = {
  "functional-components": deep(
    40,
    "Modern React is built on function components — plain JavaScript functions that return JSX. This lesson explains why classes were replaced, how to structure components, and the naming rules that keep your codebase readable.",
    [
      "Write a function component that returns JSX",
      "Explain why function components replaced class components",
      "Apply PascalCase naming and single-responsibility structure",
      "Export and import components across files",
    ],
    {
      whatIs: `### Function component mental model

A **function component** is a JavaScript function whose **return value is UI**:

\`\`\`jsx
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

React calls your function on every render. Props come in as the first argument; hooks run at the top; JSX comes out at the bottom.

### Function vs class (historical)

| Era | Style | Status |
|-----|-------|--------|
| React 16 | Class + this.state | Legacy |
| React 16.8+ | Function + hooks | **Standard** |

\`\`\`jsx
// Modern — use this
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
\`\`\`

Hooks gave functions the same power as classes — state, lifecycle, context — with less boilerplate.

### Naming and file structure

| Rule | Example |
|------|---------|
| **PascalCase** component name | \`UserCard\`, not \`userCard\` |
| **One component per file** (common) | \`UserCard.jsx\` |
| **Default export** for page-level | \`export default function App()\` |
| **Named export** for library pieces | \`export function Button()\` |

\`\`\`
components/
  Button.jsx
  Card.jsx
  UserCard.jsx
pages/
  HomePage.jsx
\`\`\``,
      whyUse: "Less code than classes. Hooks compose cleanly. Better TypeScript inference. Matches how React docs and teams write code today.",
      whenToUse: "**Always** for new React code. **Classes** only when maintaining legacy codebases — do not start new features with them.",
      steps: [
        { title: "Minimal component", body: "function Greeting() { return <p>Hi</p> } — run in Live Demo." },
        { title: "Add props", body: "function Greeting({ name }) — destructure in signature." },
        { title: "Extract to file", body: "UserCard.jsx + import in App." },
        { title: "PascalCase check", body: "Lowercase name breaks — React treats it as HTML tag." },
        { title: "Split responsibilities", body: "Header, Main, Footer — three small functions, one page." },
      ],
      example: `\`\`\`jsx
function StatusBadge({ status }) {
  const colors = {
    active: "#22c55e",
    pending: "#eab308",
    inactive: "#94a3b8",
  };

  return (
    <span style={{
      background: colors[status] ?? "#94a3b8",
      color: "#fff",
      padding: "2px 8px",
      borderRadius: 4,
      fontSize: 12,
    }}>
      {status}
    </span>
  );
}

export default function App() {
  return (
    <div>
      <h1>Team</h1>
      <StatusBadge status="active" />
    </div>
  );
}
\`\`\`

**StatusBadge** is presentational — receives data, returns UI. No state needed here.`,
      realWorld: "Every React and Next.js codebase since ~2020. Design systems (MUI, Radix) ship function components exclusively.",
      commonMistakes: `1. **Lowercase component name** — <myCard /> renders as unknown HTML
2. **Giant 400-line function** — split into smaller components
3. **Side effects in render body** — use useEffect or event handlers
4. **Starting new code with classes** — outdated pattern
5. **Anonymous default export everywhere** — harder to debug in DevTools`,
      tryIt: `Create ProfileCard({ name, role }) with h2 + p. Import into App. Add StatusBadge with status="pending".`,
      quiz: quiz5([
        q("Function components return…", ["SQL queries", "JSX describing UI", "CSS files only", "Git commits"], 1),
        q("Component names must be…", ["lowercase", "PascalCase", "SCREAMING_CASE", "camelCase only"], 1),
        q("Modern React state in functions uses…", ["this.setState", "Hooks like useState", "CSS variables only", "HTML forms only"], 1),
      ]),
    }
  ),

  "events-react": deep(
    42,
    "React events are synthetic — wrapped browser events with a consistent API. This lesson teaches onClick handlers, passing arguments, preventing defaults, and why you pass functions instead of calling them.",
    [
      "Attach onClick and onChange handlers in JSX",
      "Pass a function reference, not a function call result",
      "Call preventDefault for form submit and link behavior",
      "Pass extra arguments to handlers with arrow wrappers",
    ],
    {
      whatIs: `### Synthetic events

React wraps native DOM events in **SyntheticEvent** — same API across browsers, pooled for performance.

\`\`\`jsx
<button onClick={handleClick}>Save</button>
<input onChange={handleChange} />
<form onSubmit={handleSubmit}>
\`\`\`

### Pass function, don't call it

\`\`\`jsx
// Wrong — runs immediately on every render
<button onClick={handleClick()}>Bad</button>

// Right — runs on click only
<button onClick={handleClick}>Good</button>
\`\`\`

### Handler with event object

\`\`\`jsx
function handleChange(e) {
  setText(e.target.value);
}

function handleSubmit(e) {
  e.preventDefault(); // stop full page reload
  saveData();
}
\`\`\`

| Event | Common use |
|-------|------------|
| onClick | Buttons, cards |
| onChange | Inputs, selects |
| onSubmit | Forms |
| onKeyDown | Enter to submit, Escape to close |

### Passing extra arguments

\`\`\`jsx
function deleteItem(id) {
  setItems(items => items.filter(i => i.id !== id));
}

<button onClick={() => deleteItem(item.id)}>Delete</button>
\`\`\`

Arrow wrapper creates a zero-arg function React can call on click.`,
      whyUse: "Every interactive UI — clicks, typing, keyboard shortcuts, drag. React's camelCase event names match JSX conventions.",
      whenToUse: "**Event handlers** for user actions. **useEffect** for sync on mount/prop change — not for button clicks.",
      steps: [
        { title: "onClick counter", body: "Button increments count — handler as function reference." },
        { title: "Fix handleClick()", body: "Remove () — see immediate-run bug." },
        { title: "onChange input", body: "e.target.value → setState." },
        { title: "preventDefault", body: "Form onSubmit — page stays, no reload." },
        { title: "Pass id to handler", body: "onClick={() => remove(id)} pattern." },
      ],
      example: `\`\`\`jsx
function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <button type="submit">Go</button>
    </form>
  );
}
\`\`\`

**onSearch** is a callback prop — child handles event, parent owns what search means.`,
      realWorld: "Add to cart, like buttons, search bars, modal close, keyboard shortcuts in editors.",
      commonMistakes: `1. **onClick={fn()}** — calls on render
2. **Forgetting preventDefault** on forms
3. **Inline arrow in hot paths** — minor perf; extract if profiling shows issue
4. **this binding in classes** — irrelevant in function components
5. **Using onClick on disabled elements** — use pointer-events or aria-disabled pattern`,
      tryIt: `Build LikeButton: onClick toggles liked state. Form with onSubmit preventDefault logs input value.`,
      quiz: quiz5([
        q("onClick={handleClick} passes…", ["Function to call on click", "Return value of handleClick", "CSS class", "Promise"], 0),
        q("e.preventDefault() on form submit…", ["Reloads page faster", "Stops default browser submit/reload", "Deletes state", "Runs useEffect"], 1),
        q("To pass item.id to handler use…", ["onClick={deleteItem(id)}", "onClick={() => deleteItem(id)}", "onClick={id}", "id=onClick"], 1),
      ]),
    }
  ),

  "conditional-rendering": deep(
    38,
    "React UIs change based on data — show a login form or dashboard, loading spinner or error. This lesson covers if/else patterns, ternary, logical &&, and early returns for clean readable JSX.",
    [
      "Render different UI with ternary and logical &&",
      "Use early return for loading and error states",
      "Avoid rendering 0 with count && <Component />",
      "Choose between ternary and separate variables for complex branches",
    ],
    {
      whatIs: `### Conditional rendering = JSX branches on data

\`\`\`jsx
{isLoggedIn ? <Dashboard /> : <LoginForm />}
\`\`\`

### Patterns compared

| Pattern | When to use |
|---------|-------------|
| **Ternary** | Two alternatives (A or B) |
| **&&** | Show something or nothing |
| **Early return** | Guard loading/error before main JSX |
| **Variable** | Complex logic before return |

\`\`\`jsx
function UserPanel({ user, isLoading, error }) {
  if (isLoading) return <Spinner />;
  if (error) return <p>Error: {error.message}</p>;
  if (!user) return <p>Not signed in</p>;

  return <h1>Welcome, {user.name}</h1>;
}
\`\`\`

### && trap with 0

\`\`\`jsx
{count && <Badge />}  // count=0 renders "0" on screen!
{count > 0 && <Badge />}  // safe
\`\`\`

### No if statements inside JSX

\`\`\`jsx
// Invalid
{return if (x) <A /> else <B />}

// Valid — ternary or variable
const content = x ? <A /> : <B />;
return <div>{content}</div>;
\`\`\``,
      whyUse: "Real apps constantly branch — auth, permissions, empty states, errors. Clean conditionals keep JSX readable.",
      whenToUse: "**Ternary** inline for small swaps. **Early return** for async states. **&&** for optional badges and messages.",
      steps: [
        { title: "Ternary login", body: "isLoggedIn ? <Home /> : <Login />." },
        { title: "&& badge", body: "isAdmin && <AdminBadge />." },
        { title: "Fix count && 0 bug", body: "Use count > 0 && or Boolean(count)." },
        { title: "Early return loading", body: "if (loading) return <Spinner /> before main tree." },
        { title: "Extract variable", body: "let content = ...; return <div>{content}</div> for 4+ branches." },
      ],
      example: `\`\`\`jsx
function NotificationList({ items }) {
  if (items.length === 0) {
    return <p className="empty">No notifications yet.</p>;
  }

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.urgent && <span className="badge">!</span>}
          {item.text}
        </li>
      ))}
    </ul>
  );
}
\`\`\`

Empty state uses early return. **urgent &&** shows badge only when truthy.`,
      realWorld: "Auth gates, admin-only buttons, cart empty states, paywall overlays, feature flags.",
      commonMistakes: `1. **{count && <X />}** when count can be 0
2. **Nested ternaries** — unreadable; use variables or switch
3. **if inside JSX braces** — syntax error
4. **Forgetting null case** — component returns undefined
5. **Duplicating layout** in every branch — extract shared wrapper`,
      tryIt: `Show "Guest" or username with ternary. Add isPremium && <CrownIcon />. Early return when loading=true.`,
      quiz: quiz5([
        q("Ternary in JSX is for…", ["Two alternatives", "Loops", "Imports", "CSS only"], 0),
        q("{0 && <Badge />} renders…", ["Nothing", "The number 0", "Badge only", "Error always"], 1),
        q("Early return pattern helps with…", ["Loading and error guards", "CSS imports", "Git merge", "npm install"], 0),
      ]),
    }
  ),

  "forms-controlled": deep(
    45,
    "Controlled components tie input values to React state — React is the single source of truth. This lesson teaches value + onChange, handling multiple fields, and why controlled inputs power every professional form.",
    [
      "Bind input value to state and update with onChange",
      "Handle text, checkbox, and select as controlled inputs",
      "Submit forms with preventDefault and read state",
      "Explain controlled vs uncontrolled mental model",
    ],
    {
      whatIs: `### Controlled = React owns the value

\`\`\`jsx
const [email, setEmail] = useState("");

<input
  value={email}
  onChange={e => setEmail(e.target.value)}
/>
\`\`\`

Every keystroke: **onChange** → **setState** → re-render → input shows new value.

### Controlled vs uncontrolled

| Type | Value lives in | API |
|------|----------------|-----|
| **Controlled** | React state | value + onChange |
| **Uncontrolled** | DOM | ref + defaultValue |

\`\`\`jsx
// Controlled checkbox
<input
  type="checkbox"
  checked={agreed}
  onChange={e => setAgreed(e.target.checked)}
/>

// Controlled select
<select value={country} onChange={e => setCountry(e.target.value)}>
  <option value="us">US</option>
  <option value="uk">UK</option>
</select>
\`\`\`

### Multi-field form

\`\`\`jsx
const [form, setForm] = useState({ name: "", email: "" });

function updateField(field, value) {
  setForm(prev => ({ ...prev, [field]: value }));
}
\`\`\`

Immutable spread — never mutate form.name directly.`,
      whyUse: "Validate on every keystroke. Disable submit until valid. Reset form from state. Sync multiple inputs. Standard in React apps.",
      whenToUse: "**Controlled** for most forms. **Uncontrolled + ref** rare — file inputs, integrating non-React libs. **react-hook-form** later for large forms.",
      steps: [
        { title: "Single text input", body: "value={name} onChange={e => setName(e.target.value)}." },
        { title: "Checkbox checked", body: "e.target.checked not .value." },
        { title: "Form submit", body: "onSubmit + preventDefault + console.log state." },
        { title: "Multi-field object", body: "One useState object + spread update." },
        { title: "Controlled vs ref", body: "Try defaultValue without value — DOM owns it, React doesn't sync." },
      ],
      example: `\`\`\`jsx
function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", agreed: false });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.agreed) return;
    console.log("Submit:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        placeholder="Name"
      />
      <input
        type="email"
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
      />
      <label>
        <input
          type="checkbox"
          checked={form.agreed}
          onChange={e => setForm(f => ({ ...f, agreed: e.target.checked }))}
        />
        I agree
      </label>
      <button type="submit" disabled={!form.agreed}>Sign up</button>
    </form>
  );
}
\`\`\``,
      realWorld: "Login, checkout, settings pages, search filters. Every SaaS signup flow.",
      commonMistakes: `1. **value without onChange** — React warning, read-only input
2. **Mutating form object** — form.email = x breaks React
3. **defaultValue + value together** — conflicting
4. **Forgetting checked on checkbox** — use checked not value
5. **Not trimming on submit** — whitespace bugs`,
      tryIt: `Build 2-field form with object state. Disable submit until both filled. Checkbox must be checked.`,
      quiz: quiz5([
        q("Controlled input value lives in…", ["DOM only", "React state", "CSS", "localStorage always"], 1),
        q("Checkbox uses…", ["value + onChange", "checked + onChange", "selected", "href"], 1),
        q("Form submit in React needs…", ["Nothing special", "preventDefault to avoid page reload", "window.reload", "useEffect only"], 1),
      ]),
    }
  ),

  "use-ref": deep(
    42,
    "useRef holds a mutable value that persists across renders without causing re-renders. This lesson covers DOM refs, storing previous values, timers, and when ref beats state.",
    [
      "Create a ref with useRef and attach to DOM via ref prop",
      "Explain why updating ref.current does not re-render",
      "Focus an input on mount with ref.current.focus()",
      "Distinguish useRef from useState use cases",
    ],
    {
      whatIs: `### useRef = a box that survives re-renders

\`\`\`jsx
const inputRef = useRef(null);

<input ref={inputRef} />

// Later:
inputRef.current.focus();
\`\`\`

**ref.current** is mutable — change it anytime. React **does not** re-render when .current changes.

### Ref vs state

| Need | Tool |
|------|------|
| Value shown in UI | **useState** |
| DOM node access | **useRef** |
| Timer id, prev value | **useRef** |
| Skip re-render on update | **useRef** |

\`\`\`jsx
const renderCount = useRef(0);
renderCount.current += 1; // no re-render from this
\`\`\`

### DOM ref pattern

\`\`\`jsx
useEffect(() => {
  inputRef.current?.focus();
}, []);
\`\`\`

**?.** optional chaining — ref may be null before mount.

### Callback refs (advanced)

\`\`\`jsx
<div ref={node => { /* node is DOM element */ }} />
\`\`\`

Rare — use object ref for 99% of cases.`,
      whyUse: "Focus management, scroll into view, measuring element size, integrating jQuery/chart libs, storing interval IDs without extra renders.",
      whenToUse: "**ref** for DOM and non-UI mutable values. **useState** when UI must reflect the value. **Uncontrolled inputs** with defaultValue + ref.",
      steps: [
        { title: "Create inputRef", body: "useRef(null) + ref={inputRef} on input." },
        { title: "Focus on mount", body: "useEffect calls inputRef.current.focus()." },
        { title: "Ref vs state demo", body: "Increment ref counter in click — UI doesn't update until state changes too." },
        { title: "Store timer id", body: "const idRef = useRef(); idRef.current = setInterval(...)." },
        { title: "Read React docs rule", body: "Don't read/write ref.current during render — use effects or handlers." },
      ],
      example: `\`\`\`jsx
function AutoFocusSearch() {
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      value={query}
      onChange={e => setQuery(e.target.value)}
      placeholder="Search..."
    />
  );
}
\`\`\`

Ref for DOM access; state for displayed value — both together is normal.`,
      realWorld: "Modal autofocus, chat scroll-to-bottom, video player controls, integrating D3/Mapbox, measuring layout for tooltips.",
      commonMistakes: `1. **Expecting re-render from ref change** — use state instead
2. **Accessing ref before mount** — null until element exists
3. **Overusing ref for form data** — controlled state is clearer
4. **Reading ref during render** — can be stale or null
5. **Forwarding refs** — need forwardRef for custom input components`,
      tryIt: `Add ref to input, focus on mount. Button onClick scrolls a div into view via divRef.current.scrollIntoView().`,
      quiz: quiz5([
        q("Changing ref.current…", ["Always re-renders", "Does not trigger re-render", "Deletes component", "Runs CSS"], 1),
        q("DOM ref is attached with…", ["id prop", "ref prop", "className", "key"], 1),
        q("Value shown in UI should use…", ["useRef", "useState", "document.title", "CSS only"], 1),
      ]),
    }
  ),

  "lifting-state": deep(
    44,
    "When two components need the same data, move state up to their closest common parent. Lifting state is React's answer to sibling communication without global stores.",
    [
      "Identify when sibling components need shared state",
      "Lift state to the nearest common parent",
      "Pass state down as props and updates via callbacks",
      "Draw a one-way data flow diagram for lifted state",
    ],
    {
      whatIs: `### Problem: siblings can't share state directly

\`\`\`
FilterInput (owns query?)     ResultsList (needs query?)
         \\                    /
          \\                  /
           Common Parent (owns query state)
\`\`\`

### Lift state up

\`\`\`jsx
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

Parent **owns** query. Children receive **props** — one source of truth.

### Data flow after lift

| Direction | Mechanism |
|-----------|-----------|
| Down | props (value, data) |
| Up | callback props (onChange, onSelect) |

\`\`\`jsx
function TemperaturePage() {
  const [celsius, setCelsius] = useState(0);
  const fahrenheit = (celsius * 9) / 5 + 32;

  return (
    <>
      <CelsiusInput value={celsius} onChange={setCelsius} />
      <p>{celsius}°C = {fahrenheit.toFixed(1)}°F</p>
    </>
  );
}
\`\`\`

Derived values (fahrenheit) stay in parent — no duplicate state.`,
      whyUse: "Keeps UI in sync. Single source of truth. Avoids prop drilling hacks and duplicate state bugs.",
      whenToUse: "**Lift** when 2+ siblings need same state. **Keep local** when only one component cares. **Context** when many deep children need it. **Global store** for app-wide client state.",
      steps: [
        { title: "Spot duplicate state", body: "Two inputs that should stay in sync — bug if each has own useState." },
        { title: "Find common parent", body: "Lowest ancestor of both siblings." },
        { title: "Move useState to parent", body: "Delete child state, add props." },
        { title: "Wire callbacks", body: "onChange={setQuery} or inline handler." },
        { title: "Derive don't duplicate", body: "Compute filtered list from query in parent or child via props." },
      ],
      example: `\`\`\`jsx
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const visible = todos.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  return (
    <>
      <TodoForm onAdd={text => setTodos(ts => [...ts, { id: Date.now(), text, done: false }])} />
      <FilterBar filter={filter} onFilter={setFilter} />
      <TodoList items={visible} onToggle={id => setTodos(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t))} />
    </>
  );
}
\`\`\`

todos and filter live in parent — form, filter bar, and list stay synchronized.`,
      realWorld: "Master-detail panels, filters + tables, shopping cart + badge count, theme toggle affecting whole layout.",
      commonMistakes: `1. **Duplicate state in siblings** — sync bugs
2. **Lifting too high too fast** — global for two cousins only
3. **Prop drilling 8 levels** — time for Context
4. **Copying lifted state back into child state** — stale sync
5. **Deriving state with useEffect** — compute during render instead`,
      tryIt: `Parent owns theme ('light'|'dark'). Two child buttons set theme. Third child displays current theme. All sync from one useState.`,
      quiz: quiz5([
        q("Lift state means move it to…", ["Random child", "Closest common parent", "CSS file", "Database only"], 1),
        q("Siblings share data via…", ["Direct state import", "Parent props and callbacks", "Global CSS", "Math.random"], 1),
        q("Derived values like filtered list should…", ["Be separate synced state", "Compute from source state", "Live in localStorage only", "Use Math.random"], 1),
      ]),
    }
  ),
};
