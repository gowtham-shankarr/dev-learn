import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const REACT_PART4 = {
  "composition": deep(
    42,
    "React favors composition over inheritance — build complex UIs by nesting small components and using children as flexible slots. This lesson teaches layout patterns, compound components, and when to split instead of adding props.",
    [
      "Compose UI with children and nested components",
      "Build layout wrappers that accept arbitrary content",
      "Prefer composition over boolean prop explosion",
      "Extract presentational pieces from monolithic components",
    ],
    {
      whatIs: `### Composition = building with pieces

Instead of one mega-component with 20 props, **nest** specialized components:

\`\`\`jsx
<Card>
  <Card.Header>Settings</Card.Header>
  <Card.Body><p>Content here</p></Card.Body>
  <Card.Footer><Button>Save</Button></Card.Footer>
</Card>
\`\`\`

### children = the slot pattern

\`\`\`jsx
function Page({ children }) {
  return (
    <div className="page">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

<Page><Dashboard /></Page>
\`\`\`

**children** is whatever you put between opening and closing tags.

### Composition vs inheritance

| Approach | React stance |
|----------|--------------|
| **Inheritance** (extend BaseButton) | Avoid |
| **Composition** (wrap Button in Card) | **Preferred** |

\`\`\`jsx
// Bad — prop explosion
<Dialog showHeader showFooter showClose isWide isDark ... />

// Good — composition
<Dialog>
  <Dialog.Header title="Edit" />
  <Dialog.Body>...</Dialog.Body>
  <Dialog.Footer><Button>OK</Button></Dialog.Footer>
</Dialog>
\`\`\``,
      whyUse: "Flexible APIs. Reuse layout without copying markup. Matches how HTML composes (<ul><li>). Easier to read than config objects.",
      whenToUse: "**children** for layout slots. **Small components** instead of variant enums. **Compound components** for design systems.",
      steps: [
        { title: "Layout with children", body: "Page wraps any main content." },
        { title: "Card + children", body: "Title prop + children for body." },
        { title: "Split monolith", body: "Take 200-line component — extract Header, List, Empty." },
        { title: "Replace boolean props", body: "showIcon={true} → <Icon /> inside children." },
        { title: "Read Radix/shadcn", body: "Notice Dialog + DialogContent pattern — composition everywhere." },
      ],
      example: `\`\`\`jsx
function Panel({ title, children, actions }) {
  return (
    <section className="panel">
      <header>
        <h2>{title}</h2>
        {actions}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  );
}

function App() {
  return (
    <Panel
      title="Notifications"
      actions={<button>Mark all read</button>}
    >
      <ul>
        <li>New comment</li>
        <li>Deploy succeeded</li>
      </ul>
    </Panel>
  );
}
\`\`\`

**actions** is another slot — any React node, not just children.`,
      realWorld: "shadcn/ui, Radix, MUI layout, Next.js app/layout.tsx wrapping pages. Every design system uses composition.",
      commonMistakes: `1. **One giant component** — hard to test and reuse
2. **15 boolean props** — use composition or variants object
3. **Cloning children unnecessarily** — usually just render {children}
4. **Tight coupling** — Panel shouldn't know NotificationList internals
5. **Over-abstracting** — three similar buttons don't need a framework`,
      tryIt: `Build Sidebar({ children }) and Main({ children }). Nest a fake page. Add optional actions slot prop.`,
      quiz: quiz5([
        q("children prop holds…", ["CSS file path", "Content between component tags", "Database id", "useState tuple"], 1),
        q("React prefers…", ["Deep class inheritance", "Composition of components", "Inline styles only", "Global variables"], 1),
        q("Too many boolean props suggests…", ["More composition", "Bigger single file", "Remove TypeScript", "Use SQL"], 0),
      ]),
    }
  ),

  "context-api": deep(
    45,
    "Context passes data through the component tree without prop drilling at every level. This lesson teaches createContext, Provider, useContext, and when Context is the right tool versus overkill.",
    [
      "Create context with createContext and provide value via Provider",
      "Consume context with useContext in any descendant",
      "Identify prop drilling and when Context solves it",
      "Split contexts to avoid unnecessary re-renders",
    ],
    {
      whatIs: `### Prop drilling problem

\`\`\`
App (theme)
  → Layout (pass theme)
    → Sidebar (pass theme)
      → NavLink (finally uses theme)
\`\`\`

**Context** lets descendants read **theme** without middle components knowing.

\`\`\`jsx
const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Layout />
    </ThemeContext.Provider>
  );
}

function NavLink() {
  const { theme } = useContext(ThemeContext);
  return <a className={theme}>Home</a>;
}
\`\`\`

### Provider / Consumer flow

| Piece | Role |
|-------|------|
| createContext | Creates context object + default |
| Provider | Supplies value to subtree |
| useContext | Reads nearest Provider value |

### When NOT to use Context

- Data only 1–2 levels deep — props are fine
- High-frequency updates (every keystroke) — can re-render large trees; consider colocating state or external store
- Server data — TanStack Query, not Context`,
      whyUse: "Theme, locale, auth user, feature flags — app-wide values many components need without threading props.",
      whenToUse: "**Context** for stable or moderately changing global client state. **Props** for direct parent-child. **Zustand/Redux** for complex client state with selectors.",
      steps: [
        { title: "createContext", body: "const AuthContext = createContext(null)." },
        { title: "Wrap Provider", body: "value={{ user, login, logout }} at app root." },
        { title: "useContext in leaf", body: "const { user } = useContext(AuthContext)." },
        { title: "Custom hook wrapper", body: "function useAuth() { return useContext(AuthContext); }" },
        { title: "Split contexts", body: "ThemeContext separate from UserContext — smaller re-render blast radius." },
      ],
      example: `\`\`\`jsx
const LocaleContext = createContext("en");

function LocaleProvider({ children }) {
  const [locale, setLocale] = useState("en");
  const value = useMemo(() => ({ locale, setLocale }), [locale]);
  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

function LanguageSwitcher() {
  const { locale, setLocale } = useContext(LocaleContext);
  return (
    <button onClick={() => setLocale(l => l === "en" ? "fr" : "en")}>
      {locale === "en" ? "FR" : "EN"}
    </button>
  );
}
\`\`\`

**useMemo** on value object prevents new reference every render (optional optimization).`,
      realWorld: "Theme toggles, i18n, auth session, React Router location context, Radix internal context.",
      commonMistakes: `1. **Context for everything** — overkill for local state
2. **One giant context** — all consumers re-render on any change
3. **Missing Provider** — useContext returns default, silent bugs
4. **Putting server cache in Context** — use Query
5. **New object in value every render** — triggers extra re-renders`,
      tryIt: `Create ThemeContext with 'light'|'dark'. Provider at top. Deep nested component reads theme and displays it.`,
      quiz: quiz5([
        q("Context solves…", ["Prop drilling for shared data", "CSS loading", "SQL queries", "Git merges"], 0),
        q("useContext reads from…", ["Nearest Provider above", "Parent props only", "window object", "CSS file"], 0),
        q("Server API cache belongs in…", ["Context always", "TanStack Query or similar", "localStorage only", "JSX comments"], 1),
      ]),
    }
  ),

  "use-reducer": deep(
    46,
    "useReducer manages complex state with a reducer function — like a mini Redux inside one component. This lesson teaches actions, dispatch, immutable updates, and when reducer beats multiple useState calls.",
    [
      "Define state and reducer function for useReducer",
      "Dispatch actions with type and payload",
      "Handle multiple related state transitions in one reducer",
      "Choose useReducer vs useState for a given scenario",
    ],
    {
      whatIs: `### useReducer mental model

\`\`\`jsx
const initialState = { count: 0, step: 1 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + state.step };
    case "set_step":
      return { ...state, step: action.payload };
    default:
      return state;
  }
}

const [state, dispatch] = useReducer(reducer, initialState);
\`\`\`

**dispatch({ type, payload })** → reducer returns **new state** → re-render.

### useReducer vs useState

| Situation | Prefer |
|-----------|--------|
| Single boolean, counter | useState |
| Related fields updated together | useReducer |
| Complex transition logic | useReducer |
| Next state depends on many branches | useReducer |

\`\`\`jsx
dispatch({ type: "add_todo", payload: text });
dispatch({ type: "toggle", payload: id });
dispatch({ type: "clear_done" });
\`\`\`

All todo logic in one reducer — testable pure function.`,
      whyUse: "Predictable state transitions. Easier to log/debug actions. Scales before reaching for Redux. Same pattern as Redux / Zustand reducers.",
      whenToUse: "**useReducer** multi-field forms, wizards, todo apps, game state. **useState** simple toggles. **Redux/Zustand** app-wide with middleware and devtools.",
      steps: [
        { title: "Counter reducer", body: "increment/decrement actions — see switch statement." },
        { title: "Immutable return", body: "Always return new object — never mutate state." },
        { title: "Payload action", body: "dispatch({ type: 'set_name', payload: 'Alice' })." },
        { title: "Combine related state", body: "loading + error + data in one reducer object." },
        { title: "Extract reducer file", body: "todoReducer.js — unit test without React." },
      ],
      example: `\`\`\`jsx
function formReducer(state, action) {
  switch (action.type) {
    case "field":
      return { ...state, [action.field]: action.value, errors: {} };
    case "submit_start":
      return { ...state, submitting: true, error: null };
    case "submit_ok":
      return { ...initialForm, submitting: false };
    case "submit_fail":
      return { ...state, submitting: false, error: action.error };
    default:
      return state;
  }
}
\`\`\`

Form transitions are explicit — no scattered setSubmitting/setError calls.`,
      realWorld: "Complex forms, shopping cart, multi-step checkout, game UIs. Redux uses the same reducer pattern globally.",
      commonMistakes: `1. **Mutating state in reducer** — state.count++ forbidden
2. **useReducer for one boolean** — useState simpler
3. **Missing default case** — return state unchanged
4. **Huge switch** — split reducers or use map of handlers
5. **Dispatching during render** — only in handlers/effects`,
      tryIt: `Build todo reducer: add, toggle, delete actions. Wire buttons to dispatch. Log action type on each click.`,
      quiz: quiz5([
        q("useReducer returns…", ["[state, dispatch]", "[props, setProps]", "Promise", "ref object"], 0),
        q("Reducer must…", ["Mutate state in place", "Return new immutable state", "Call fetch directly", "Modify DOM"], 1),
        q("dispatch sends…", ["CSS classes", "Action object to reducer", "HTML attributes", "Git commands"], 1),
      ]),
    }
  ),

  "custom-hooks": deep(
    44,
    "Custom hooks extract reusable stateful logic into functions starting with use. This lesson teaches extracting fetch logic, form helpers, and media queries — the primary reuse mechanism in modern React.",
    [
      "Write a custom hook named with use prefix",
      "Extract shared useState + useEffect logic into a hook",
      "Return values and functions from custom hooks",
      "Compose hooks inside other hooks following rules of hooks",
    ],
    {
      whatIs: `### Custom hook = reusable stateful logic

Not a new React feature — a **convention**: a function that calls hooks.

\`\`\`jsx
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return width;
}

function Sidebar() {
  const width = useWindowWidth();
  return width < 768 ? <MobileNav /> : <DesktopNav />;
}
\`\`\`

### Naming rule

**Must start with use** — so React (and eslint) know hooks rules apply.

### What to extract

| Good candidate | Bad candidate |
|----------------|---------------|
| useFetch, useLocalStorage | useFormatDate (pure, no hooks) |
| useDebounce | useButton (just JSX — make component) |
| useAuth from Context | |

\`\`\`jsx
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
\`\`\``,
      whyUse: "DRY for logic duplicated across components. Test logic in isolation. Readable components — UI vs behavior separated.",
      whenToUse: "**Custom hook** when 2+ components share same state+effect pattern. **Utility function** for pure transforms. **Component** for reusable UI.",
      steps: [
        { title: "Find duplication", body: "Same useEffect fetch in two components — extract." },
        { title: "Name useSomething", body: "useDocumentTitle(title) — useEffect only." },
        { title: "Return API", body: "Return { data, loading, error } or [value, setValue]." },
        { title: "Use in components", body: "const { data } = useUsers(); — component stays thin." },
        { title: "Compose hooks", body: "useDashboard calls useUser + useStats internally." },
      ],
      example: `\`\`\`jsx
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn(v => !v), []);
  const set = useCallback((v) => setOn(v), []);
  return { on, toggle, set };
}

function DarkModeButton() {
  const { on, toggle } = useToggle(false);
  return (
    <button onClick={toggle}>{on ? "Light" : "Dark"}</button>
  );
}
\`\`\`

**useToggle** reusable anywhere you need boolean flip.`,
      realWorld: "useMediaQuery in every responsive app, useDebounce for search, library hooks (useQuery, useForm). Teams maintain hooks/ folders.",
      commonMistakes: `1. **Not prefixing use** — breaks rules of hooks lint
2. **Hooks inside conditions in custom hook** — same rules as components
3. **Custom hook that only returns JSX** — should be a component
4. **God hook** — split useAuth vs useAuthPermissions
5. **Calling custom hook from regular function** — only React components/hooks`,
      tryIt: `Write useCounter(initial) returning { count, increment, decrement }. Use in two different components.`,
      quiz: quiz5([
        q("Custom hooks must be named…", ["handleSomething", "useSomething", "getSomething", "onSomething"], 1),
        q("Custom hooks can call…", ["Other hooks", "Only console.log", "SQL", "CSS imports only"], 0),
        q("Pure formatting with no hooks should be…", ["A custom hook", "A regular utility function", "A CSS file", "useEffect"], 1),
      ]),
    }
  ),

  "data-fetching": deep(
    46,
    "Fetching data in React means choosing between useEffect+fetch, TanStack Query, and framework loaders. This lesson compares patterns, loading/error UI, and why server state deserves its own mental model.",
    [
      "Implement fetch with useEffect and handle loading/error states",
      "Explain race conditions and cleanup with cancelled flags",
      "Contrast manual fetch vs TanStack Query for server state",
      "Render appropriate UI for loading, error, and success",
    ],
    {
      whatIs: `### Server state ≠ client state

| Client state | Server state |
|--------------|--------------|
| Modal open | User list from API |
| Input text | Product catalog |
| useState | fetch / Query |

### Classic useEffect fetch

\`\`\`jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(\`/api/users/\${userId}\`)
      .then(r => { if (!r.ok) throw new Error("Failed"); return r.json(); })
      .then(data => { if (!cancelled) setUser(data); })
      .catch(e => { if (!cancelled) setError(e); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [userId]);

  if (loading) return <Spinner />;
  if (error) return <p>Error: {error.message}</p>;
  return <h1>{user.name}</h1>;
}
\`\`\`

### Three UI states (always)

1. **Loading** — spinner or skeleton
2. **Error** — message + retry
3. **Success** — data UI

### TanStack Query shorthand

\`\`\`jsx
const { data, isLoading, isError } = useQuery({
  queryKey: ["user", userId],
  queryFn: () => fetchUser(userId),
});
\`\`\`

Cache, dedupe, refetch — built in.`,
      whyUse: "Every real app loads remote data. Correct patterns prevent race bugs, blank screens, and duplicate requests.",
      whenToUse: "**useEffect fetch** learning/small demos. **TanStack Query** production client fetching. **Next.js Server Components** fetch on server for SEO pages.",
      steps: [
        { title: "Three state variables", body: "data, loading, error — always plan UI for each." },
        { title: "userId in deps", body: "Change id — refetch. Missing dep = stale data." },
        { title: "Cancelled flag", body: "Cleanup prevents setState after unmount." },
        { title: "Error handling", body: "if (!res.ok) throw — don't assume JSON success." },
        { title: "Compare Query", body: "Same feature with useQuery — note less boilerplate." },
      ],
      example: `\`\`\`jsx
async function fetchPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

// With Query — production pattern
function PostList() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <button onClick={() => refetch()}>Retry</button>;
  return <ul>{data.slice(0, 5).map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
\`\`\``,
      realWorld: "Dashboards, social feeds, e-commerce product pages, DevLearn lesson content from API.",
      commonMistakes: `1. **fetch in render** — infinite loop
2. **No error UI** — white screen of confusion
3. **Race condition** — slow request overwrites fast one; use abort or id check
4. **Forgetting loading state** — flash of empty content
5. **Caching everything in useState** — reinventing Query poorly`,
      tryIt: `Sketch useEffect fetch for /api/todos with cancelled cleanup. List 3 UI branches. Rewrite queryKey for useQuery version.`,
      quiz: quiz5([
        q("Fetch on userId change needs userId in…", ["CSS", "useEffect dependency array", "JSX className", "package.json"], 1),
        q("cancelled flag in cleanup prevents…", ["Re-renders", "setState on unmounted component", "JSX compile", "CSS load"], 1),
        q("Production server state often uses…", ["TanStack Query or framework data layer", "Math.random", "Inline styles only", "No loading UI"], 0),
      ]),
    }
  ),

  "react-router": deep(
    44,
    "React Router maps URLs to components — enabling multi-page feel in SPAs without full reloads. This lesson covers BrowserRouter, Routes, Link, URL params, and nested routes.",
    [
      "Set up BrowserRouter with Routes and Route elements",
      "Navigate with Link instead of anchor full reloads",
      "Read URL parameters with useParams",
      "Explain client-side routing vs server multi-page apps",
    ],
    {
      whatIs: `### URL → Component mapping

\`\`\`jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

### Client-side routing

| <a href> | <Link to> |
|----------|-----------|
| Full page reload | SPA navigation |
| Server returns HTML | React swaps component |

### URL params

\`\`\`jsx
function UserDetail() {
  const { id } = useParams();
  return <h1>User {id}</h1>;
}
// URL: /users/42 → id = "42"
\`\`\`

### Nested routes

\`\`\`jsx
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />
  <Route path="settings" element={<Settings />} />
</Route>
\`\`\`

**Outlet** in layout renders child route — covered in React Router 6+ layout routes.`,
      whyUse: "Shareable URLs, browser back/forward, bookmarks, code-splitting per route. Expected in every React SPA.",
      whenToUse: "**React Router** Vite/CRA SPAs. **Next.js** file-based routing instead. **React Native** React Navigation.",
      steps: [
        { title: "Wrap BrowserRouter", body: "Top of app — once." },
        { title: "Two routes", body: "Home and About with Link nav." },
        { title: "useParams", body: "/posts/:slug — read slug in component." },
        { title: "404 route", body: "path='*' catch-all NotFound." },
        { title: "Compare Next.js", body: "app/about/page.tsx — file = route, no manual Routes." },
      ],
      example: `\`\`\`jsx
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
  });
  return <h1>{data?.name}</h1>;
}
\`\`\`

Route param drives Query key — refetch when URL changes.`,
      realWorld: "Admin dashboards, e-commerce SPAs, GitHub-style tab URLs. Next.js App Router for SSR + file routes.",
      commonMistakes: `1. **<a href="/">** instead of Link — full reload
2. **Router outside React tree** — hooks break
3. **Forgetting * route** — blank on unknown URLs
4. **useParams without :param in path** — undefined
5. **Mixing Next.js and React Router** — pick one per app`,
      tryIt: `On paper: draw Routes for /, /blog, /blog/:slug, *. List which component each renders.`,
      quiz: quiz5([
        q("Link component avoids…", ["Full page reload", "Rendering JSX", "State updates", "CSS"], 0),
        q("useParams reads…", ["CSS variables", "URL path parameters", "npm version", "useState tuple"], 1),
        q("Next.js apps typically use…", ["Manual Routes only", "File-based routing", "No routing", "SQL routes"], 1),
      ]),
    }
  ),
};
