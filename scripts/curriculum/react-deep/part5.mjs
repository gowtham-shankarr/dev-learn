import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const REACT_PART5 = {
  "use-memo-use-callback": deep(
    46,
    "useMemo and useCallback are performance hooks that cache values and functions between renders. This lesson explains referential equality, when optimization helps, and why premature memoization hurts more than it helps.",
    [
      "Explain what useMemo and useCallback cache across renders",
      "Identify referential equality problems with object/function props",
      "Apply React.memo with stable callback props",
      "Follow the rule: measure first, memoize when needed",
    ],
    {
      whatIs: `### Re-render refreshes everything

Every parent re-render **recreates** inline objects and functions:

\`\`\`jsx
function Parent() {
  const [count, setCount] = useState(0);
  const config = { theme: "dark" }; // NEW object every render
  const onSave = () => save();       // NEW function every render
  return <Child config={config} onSave={onSave} />;
}
\`\`\`

Child receiving new references may re-render even if data is logically the same.

### useMemo — cache a computed value

\`\`\`jsx
const sorted = useMemo(
  () => items.slice().sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);
\`\`\`

Recomputes only when **items** changes.

### useCallback — cache a function

\`\`\`jsx
const onSave = useCallback(() => {
  save(data);
}, [data]);
\`\`\`

Returns **same function reference** until deps change.

### React.memo — skip child re-render

\`\`\`jsx
const Child = React.memo(function Child({ onSave }) {
  return <button onClick={onSave}>Save</button>;
});
\`\`\`

Works when props are **shallow equal** — stable onSave from useCallback helps.

| Hook | Caches |
|------|--------|
| useMemo | Value (object, array, number) |
| useCallback | Function reference |`,
      whyUse: "Expensive sorts/filters, preventing child re-renders in large lists, stable deps for useEffect, integrating with memoized third-party components.",
      whenToUse: "**After profiling** shows problem. **Large lists** with memoized rows. **Default:** skip — React is fast enough for most apps.",
      steps: [
        { title: "See new function each render", body: "Log typeof onSave identity in child — changes every parent render." },
        { title: "Wrap with useCallback", body: "Stable reference when deps unchanged." },
        { title: "Expensive useMemo", body: "Sort 10k items — memoize sorted result." },
        { title: "React.memo child", body: "Child skips render when props equal." },
        { title: "Don't over-memo", body: "Remove memos — app still works? Keep it simple." },
      ],
      example: `\`\`\`jsx
const TodoRow = React.memo(function TodoRow({ todo, onToggle }) {
  return (
    <li>
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
      {todo.text}
    </li>
  );
});

function TodoList({ todos }) {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    if (filter === "all") return todos;
    return todos.filter(t => filter === "done" ? t.done : !t.done);
  }, [todos, filter]);

  const onToggle = useCallback((id) => {
    // dispatch or setTodos...
  }, []);

  return visible.map(t => <TodoRow key={t.id} todo={t} onToggle={onToggle} />);
}
\`\`\``,
      realWorld: "Virtualized tables (react-window), chart libraries, heavy dashboards. Most CRUD apps never need these hooks.",
      commonMistakes: `1. **Memoizing everything** — complexity + memory cost
2. **Wrong deps** — stale callbacks
3. **useMemo for cheap math** — overhead > savings
4. **React.memo without stable props** — useless
5. **Optimizing before measuring** — React DevTools Profiler first`,
      tryIt: `Wrap expensive filter in useMemo with console.time. Add useCallback to handler passed to memoized child. Profile with/without.`,
      quiz: quiz5([
        q("useMemo caches…", ["A computed value", "DOM nodes", "npm packages", "Git branches"], 0),
        q("useCallback caches…", ["Function reference", "CSS file", "Router path", "SQL query"], 0),
        q("Memoization should start after…", ["Reading package.json", "Profiling shows real perf issue", "First line of code", "Deleting all state"], 1),
      ]),
    }
  ),

  "error-boundaries": deep(
    42,
    "Error boundaries catch JavaScript errors in child components and show fallback UI instead of crashing the whole app. This lesson covers class-based boundaries, what they cannot catch, and modern alternatives.",
    [
      "Explain what error boundaries catch and what they miss",
      "Implement getDerivedStateFromError and componentDidCatch",
      "Wrap risky subtrees with an error boundary component",
      "Combine boundaries with logging and retry UI",
    ],
    {
      whatIs: `### Without boundary: one error kills the tree

\`\`\`
UserProfile throws → white screen entire app
\`\`\`

**Error boundary** catches render errors in **children**, shows fallback:

\`\`\`jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
    // send to Sentry
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong. <button onClick={() => this.setState({ hasError: false })}>Retry</button></h2>;
    }
    return this.props.children;
  }
}

<ErrorBoundary><RiskyWidget /></ErrorBoundary>
\`\`\`

### What boundaries catch / miss

| Catches | Does NOT catch |
|---------|----------------|
| Render errors in children | Event handler errors |
| Lifecycle errors | Async/setTimeout errors |
| Constructors of children | Server-side errors |

\`\`\`jsx
// NOT caught by boundary — use try/catch in handler
button onClick={() => { throw new Error("click"); }}
\`\`\`

### No hook yet

As of React 19, **error boundaries still require class components** — or libraries like react-error-boundary.`,
      whyUse: "Isolated failures — broken chart doesn't crash checkout. Better UX than blank page. Hook for error reporting.",
      whenToUse: "**Wrap** third-party widgets, lazy routes, experimental features. **try/catch** in event handlers and async. **Route error.tsx** in Next.js App Router.",
      steps: [
        { title: "Trigger child error", body: "Component throws if bad prop — see crash." },
        { title: "Wrap ErrorBoundary", body: "Fallback UI appears, rest of app works." },
        { title: "componentDidCatch log", body: "Log to console — imagine Sentry here." },
        { title: "Handler error", body: "Throw in onClick — boundary doesn't catch; try/catch does." },
        { title: "Next.js error.tsx", body: "File-based boundary per route segment." },
      ],
      example: `\`\`\`jsx
function BuggyChart({ data }) {
  if (!data?.length) throw new Error("No chart data");
  return <Chart data={data} />;
}

function Dashboard() {
  return (
    <div>
      <Header />
      <ErrorBoundary>
        <BuggyChart data={null} />
      </ErrorBoundary>
      <Footer />
    </div>
  );
}
\`\`\`

Header and Footer still render when chart fails.`,
      realWorld: "Sentry + error boundaries in production SPAs. Next.js error.tsx and global-error.tsx. react-error-boundary package widely used.",
      commonMistakes: `1. **Expecting boundary to catch onClick errors**
2. **Single boundary at root only** — granular boundaries better UX
3. **No retry/recovery UI** — dead end for user
4. **Not logging componentDidCatch**
5. **Trying useErrorBoundary without library** — no built-in hook`,
      tryIt: `Sketch ErrorBoundary class with fallback + retry button. List 2 errors it catches and 2 it doesn't.`,
      quiz: quiz5([
        q("Error boundaries catch errors in…", ["Child render/lifecycle", "Event handlers always", "CSS files", "setTimeout always"], 0),
        q("Event handler errors need…", ["Only error boundary", "try/catch in handler", "CSS", "Portal"], 1),
        q("React error boundaries currently use…", ["Class components", "useErrorBoundary built-in", "CSS only", "SQL"], 0),
      ]),
    }
  ),

  "portals": deep(
    38,
    "Portals render React children into a different DOM node — typically document.body — while keeping the same React tree. This lesson explains modals, tooltips, and escaping overflow:hidden parents.",
    [
      "Create a portal with createPortal(child, domNode)",
      "Explain why modals use portals for z-index and overflow",
      "Keep event bubbling through React tree with portals",
      "Mount portal target safely in useEffect",
    ],
    {
      whatIs: `### Portal = JSX elsewhere in DOM

\`\`\`jsx
import { createPortal } from "react-dom";

function Modal({ open, onClose, children }) {
  if (!open) return null;

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
  );
}
\`\`\`

React tree: Modal is child of App. **DOM tree:** overlay is direct child of **body**.

### Why not render inline?

\`\`\`jsx
<div style={{ overflow: "hidden" }}>
  <Modal />  // clipped by parent!
</div>
\`\`\`

Portals escape **overflow**, **z-index stacking**, **transform** traps.

### Events still bubble in React

Click in portal modal still bubbles to React ancestors of **Modal component** — not DOM ancestors. onClick on App wrapper can still listen.

| Use case | Portal target |
|----------|---------------|
| Modal, drawer | document.body |
| Tooltip | body or container |
| Toast stack | dedicated #toast-root |`,
      whyUse: "Modals, dropdowns, tooltips, toasts — UI that must sit on top without CSS hacks. Accessibility focus traps pair with portals.",
      whenToUse: "**Portal** overlay UI. **Inline** when no stacking context issues. Libraries (Radix Dialog) handle portals internally.",
      steps: [
        { title: "createPortal basics", body: "Render div into document.body." },
        { title: "overflow trap demo", body: "Parent overflow:hidden — inline modal clipped, portal fine." },
        { title: "stopPropagation", body: "Click modal content doesn't close — overlay click closes." },
        { title: "SSR safety", body: "typeof document !== 'undefined' before createPortal in SSR." },
        { title: "Dedicated root", body: "<div id='modal-root'> in index.html — cleaner than body." },
      ],
      example: `\`\`\`jsx
function App() {
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ overflow: "hidden", height: 100 }}>
      <button onClick={() => setOpen(true)}>Open</button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <h2>Settings</h2>
        <p>Portal renders above everything.</p>
      </Modal>
    </div>
  );
}
\`\`\``,
      realWorld: "Every modal/dialog library. Toast notifications (sonner, react-hot-toast). Date picker popovers.",
      commonMistakes: `1. **Portal without SSR guard** — document undefined on server
2. **Forgetting focus trap** — accessibility suffer
3. **Assuming DOM parent = React parent** for events — React tree wins
4. **Multiple modals z-index wars** — use stacking context strategy
5. **Not cleaning up body scroll lock**`,
      tryIt: `Build Modal with createPortal to body. Open inside overflow:hidden div — verify full visibility.`,
      quiz: quiz5([
        q("createPortal renders into…", ["A different DOM node", "A new React app", "CSS file", "SQL table"], 0),
        q("Portals help modals escape…", ["overflow:hidden parents", "useState rules", "npm install", "TypeScript"], 0),
        q("React event bubbling with portals follows…", ["DOM parent chain only", "React component tree", "CSS cascade", "Git history"], 1),
      ]),
    }
  ),

  "suspense": deep(
    44,
    "Suspense lets components wait for something before rendering — showing a fallback UI. This lesson covers lazy loading, React 18 concurrent features, and pairing Suspense with data fetching frameworks.",
    [
      "Wrap lazy components with Suspense and a fallback",
      "Load route chunks with React.lazy and dynamic import",
      "Explain fallback UI while children suspend",
      "Distinguish Suspense for code vs data (framework-specific)",
    ],
    {
      whatIs: `### Suspense = "not ready yet, show this"

\`\`\`jsx
import { Suspense, lazy } from "react";

const SettingsPage = lazy(() => import("./SettingsPage"));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <SettingsPage />
    </Suspense>
  );
}
\`\`\`

While **SettingsPage** chunk downloads, user sees **fallback**.

### React.lazy — code splitting

\`\`\`jsx
const Chart = lazy(() => import("./HeavyChart"));
\`\`\`

Bundler creates separate JS file — loaded on demand.

### Mental model

\`\`\`
User navigates → lazy import starts → Suspense shows fallback
→ chunk arrives → child renders real UI
\`\`\`

### Data Suspense (React 18+ / frameworks)

Next.js and Relay can **suspend** on data — same Suspense boundary shows fallback until server data ready. Pattern varies by framework.

| Suspense for | Tool |
|--------------|------|
| Code | React.lazy |
| Data | use() hook, Next.js streaming, Relay |`,
      whyUse: "Smaller initial bundle. Faster first paint. Coordinated loading UI instead of flash of empty content.",
      whenToUse: "**lazy + Suspense** heavy routes and charts. **Nested Suspense** granular fallbacks. **Next.js loading.tsx** file convention for routes.",
      steps: [
        { title: "React.lazy import", body: "Dynamic import() returns promise — lazy wraps it." },
        { title: "Suspense fallback", body: "Spinner while chunk loads — throttle network in DevTools to see." },
        { title: "Route-level split", body: "Each page lazy — main bundle shrinks." },
        { title: "Nested boundaries", body: "Outer page skeleton, inner chart skeleton." },
        { title: "Error + Suspense", body: "Lazy reject needs ErrorBoundary sibling." },
      ],
      example: `\`\`\`jsx
const AdminPanel = lazy(() => import("./AdminPanel"));

function Router() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
\`\`\`

ErrorBoundary catches lazy load failure (network error).`,
      realWorld: "Next.js loading.js, React.lazy dashboards, Remix deferred loaders. Heavy editors loaded on demand.",
      commonMistakes: `1. **lazy without Suspense** — React throws
2. **Default export required** for lazy target module
3. **One giant Suspense at root** — long generic loading
4. **Suspense around everything** — over-splitting hurts UX
5. **Expecting Suspense with raw useEffect fetch** — need Suspense-enabled data source`,
      tryIt: `lazy(() => import fake chunk. Wrap Suspense with fallback. Describe what user sees during 3G throttle.`,
      quiz: quiz5([
        q("Suspense fallback shows while…", ["Children are not ready to render", "CSS loads only", "Git pushes", "npm installs"], 0),
        q("React.lazy is for…", ["Code splitting / dynamic import", "CSS modules", "SQL", "useReducer"], 0),
        q("lazy() requires component to…", ["Default export", "Be a class only", "Use CSS", "Avoid JSX"], 0),
      ]),
    }
  ),

  "react-hook-form": deep(
    44,
    "React Hook Form minimizes re-renders by using uncontrolled inputs with refs and a register API. This lesson covers register, handleSubmit, validation, and when to pick RHF over hand-rolled controlled forms.",
    [
      "Set up useForm with register and handleSubmit",
      "Validate fields with built-in rules or schema resolvers",
      "Display field errors from formState.errors",
      "Compare RHF performance model to all-controlled forms",
    ],
    {
      whatIs: `### Controlled forms re-render every keystroke

Large forms with many **useState** fields — expensive.

**React Hook Form** registers inputs via **ref** — less re-render noise.

\`\`\`jsx
import { useForm } from "react-hook-form";

function SignupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email", { required: "Email required", pattern: { value: /\\S+@\\S+/, message: "Invalid email" } })} />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register("password", { minLength: { value: 8, message: "Min 8 chars" } })} />
      {errors.password && <span>{errors.password.message}</span>}

      <button type="submit">Sign up</button>
    </form>
  );
}
\`\`\`

**register** spreads name, ref, onChange, onBlur onto input.

### handleSubmit

Only calls **onSubmit** if validation passes — runs validators first.

### Zod resolver (common add-on)

\`\`\`jsx
import { zodResolver } from "@hookform/resolvers/zod";
useForm({ resolver: zodResolver(schema) });
\`\`\`

Schema validation in one place — TypeScript inference with Zod.`,
      whyUse: "Fast large forms. Less boilerplate than manual controlled state. Great DX with Zod. Industry standard for React forms.",
      whenToUse: "**RHF** multi-field forms, registration, settings. **Controlled useState** tiny 1–2 field demos. **Server Actions** forms in Next.js may use RHF or native.",
      steps: [
        { title: "register one field", body: "{...register('name', { required: true })}" },
        { title: "handleSubmit", body: "Prevents default + validates + onSubmit(data)." },
        { title: "Show errors", body: "errors.name?.message under input." },
        { title: "watch() selective", body: "Subscribe to one field when needed." },
        { title: "Zod resolver sketch", body: "Single schema object — same rules front + back." },
      ],
      example: `\`\`\`jsx
const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
  defaultValues: { title: "", body: "" },
});

async function onSubmit(data) {
  await api.createPost(data);
}

<button disabled={isSubmitting}>Save</button>
\`\`\`

**isSubmitting** built in — no manual loading state for submit.`,
      realWorld: "SaaS admin forms, checkout, content editors, DevLearn-style multi-step wizards with @hookform/resolvers.",
      commonMistakes: `1. **Mixing controlled value + register** — conflicts
2. **Not spreading register** — missing ref connection
3. **Validation only on submit** — configure mode: 'onChange' if needed
4. **Ignoring isSubmitting** — double submit bugs
5. **RHF for single checkbox** — useState fine`,
      tryIt: `Build 3-field form with register + required rules. Display errors on submit. Add isSubmitting disabled button.`,
      quiz: quiz5([
        q("register() connects input via…", ["ref and native registration", "CSS only", "SQL", "useReducer only"], 0),
        q("handleSubmit runs onSubmit only when…", ["Validation passes", "Page reloads", "CSS loads", "Random chance"], 0),
        q("RHF reduces re-renders by…", ["Uncontrolled ref-based inputs", "Removing all inputs", "Using CSS only", "Avoiding forms"], 0),
      ]),
    }
  ),

  "typescript-react": deep(
    48,
    "TypeScript adds static types to React components, props, events, and hooks. This lesson teaches typing function components, generic props, event handlers, and common patterns in .tsx codebases.",
    [
      "Type component props with interface or type alias",
      "Type event handlers with React.ChangeEvent and React.MouseEvent",
      "Type useState and useRef with explicit generics",
      "Use children typing and component prop patterns safely",
    ],
    {
      whatIs: `### Typed function component

\`\`\`tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
\`\`\`

**?** = optional prop. **= false** default in destructuring.

### Event types

\`\`\`tsx
function SearchInput() {
  const [q, setQ] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQ(e.target.value);
  };

  return <input value={q} onChange={handleChange} />;
}
\`\`\`

| Event | Type |
|-------|------|
| input change | ChangeEvent<HTMLInputElement> |
| button click | MouseEvent<HTMLButtonElement> |
| form submit | FormEvent<HTMLFormElement> |

### Typed state and ref

\`\`\`tsx
const [user, setUser] = useState<User | null>(null);
const inputRef = useRef<HTMLInputElement>(null);
\`\`\`

### children

\`\`\`tsx
type CardProps = {
  title: string;
  children: React.ReactNode;
};
\`\`\`

**ReactNode** accepts JSX, string, number, null, fragments.`,
      whyUse: "Catch prop typos before runtime. Better IDE autocomplete. Self-documenting components. Expected in professional React/Next teams.",
      whenToUse: "**.tsx** for all new React projects. **Prop types** if stuck on JS. **Generics** for reusable list/table components.",
      steps: [
        { title: "Props interface", body: "Define UserCardProps — apply to function args." },
        { title: "Event typing", body: "ChangeEvent<HTMLInputElement> on onChange." },
        { title: "useState generic", body: "useState<Todo[]>([]) — empty array inference fix." },
        { title: "Optional vs required", body: "? and default values — compile errors on missing required." },
        { title: "Extend HTML attrs", body: "ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>" },
      ],
      example: `\`\`\`tsx
type Todo = { id: string; text: string; done: boolean };

type TodoListProps = {
  items: Todo[];
  onToggle: (id: string) => void;
};

function TodoList({ items, onToggle }: TodoListProps) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <input
            type="checkbox"
            checked={item.done}
            onChange={() => onToggle(item.id)}
          />
          {item.text}
        </li>
      ))}
    </ul>
  );
}
\`\`\`

**onToggle: (id: string) => void** documents callback contract.`,
      realWorld: "Every Next.js TypeScript app. Design systems ship .tsx with exported prop types. Zod infers types for forms.",
      commonMistakes: `1. **any everywhere** — defeats TypeScript
2. **Wrong event type** — HTMLSelectElement vs HTMLInputElement
3. **useState([]) without generic** — infers never[]
4. **children: JSX.Element** too narrow — use ReactNode
5. **Forgetting ref null** — useRef<HTMLInputElement>(null) + optional chaining`,
      tryIt: `Convert a JS component to TSX: add Props type, type useState<string>, type onChange event.`,
      quiz: quiz5([
        q("Component props are commonly typed with…", ["interface or type", "CSS class", "SQL schema", "Git config"], 0),
        q("Input onChange event type is…", ["ChangeEvent<HTMLInputElement>", "MouseEvent only", "Promise<void>", "any only"], 0),
        q("children should often be typed as…", ["React.ReactNode", "number only", "void", "CSSProperties only"], 0),
      ]),
    }
  ),
};
