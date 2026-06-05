import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const REACT_PART2 = {
  "jsx": deep(
    38,
    "JSX lets you write UI that looks like HTML inside JavaScript. This lesson covers expressions, rules, fragments, and what Babel compiles — so every component you read makes sense.",
    [
      "Write JSX with one parent element or Fragment",
      "Embed JavaScript expressions in curly braces",
      "Use className, htmlFor, and self-closing tags correctly",
      "Explain what JSX compiles to under the hood",
    ],
    {
      whatIs: `**JSX** is a syntax extension — not HTML, not a separate language. It compiles to \`React.createElement\` calls.

\`\`\`jsx
const name = "Alice";
const element = <h1 className="title">Hello, {name}!</h1>;
\`\`\`

### Rules you must know

| HTML/JS | JSX |
|---------|-----|
| class | **className** |
| for | **htmlFor** |
| onclick | **onClick** (camelCase events) |
| <img> | **<img />** self-close |

### One parent rule

\`\`\`jsx
// Wrong — two roots
return (
  <h1>Title</h1>
  <p>Text</p>
);

// Right — Fragment
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
);
\`\`\`

### Expressions only in {}

\`\`\`jsx
<p>{2 + 2}</p>           // 4
<p>{user.name}</p>       // variable
<p>{isAdmin ? "Yes" : "No"}</p>  // ternary OK
// { if (x) {} }         // statements NOT allowed — use ternary
\`\`\``,
      whyUse: "Keeps UI and logic in one file. Readable components. Industry standard — every React/Next file uses JSX.",
      whenToUse: "Every component return value. .tsx files in TypeScript projects.",
      steps: [
        { title: "Expression in braces", body: "Render {2 + 2} and {user.name} in Live Demo." },
        { title: "className", body: "Replace class — linter catches mistakes." },
        { title: "Fragment", body: "<></> wraps siblings without extra DOM div." },
        { title: "Style object", body: 'style={{ color: "red", padding: "1rem" }} — double braces.' },
        { title: "Compile mental model", body: "<h1>Hi</h1> → React.createElement('h1', null, 'Hi')" },
      ],
      example: `\`\`\`jsx
const user = { name: "Bob", score: 95, active: true };

export default function App() {
  return (
    <div className="card">
      <h1>Hello, {user.name}!</h1>
      <p>Score: <strong>{user.score}</strong></p>
      {user.active && <span className="badge">Active</span>}
    </div>
  );
}
\`\`\``,
      realWorld: "Every .jsx/.tsx file. Next.js pages. Storybook stories.",
      commonMistakes: `1. **class instead of className**
2. **Multiple root elements** without Fragment
3. **if statement inside JSX** — use ternary or &&
4. **style="color:red"** — must be object in JSX
5. **{count && <X />}** when count is 0 — renders 0`,
      tryIt: `Add variable role = "Developer". Show in paragraph. Add className on wrapper div. Use fragment with h1 + p.`,
      quiz: quiz5([
        q("JSX class attribute is…", ["class", "className", "css", "style"], 1),
        q("{name} in JSX means…", ["HTML comment", "JavaScript expression", "String literal only", "CSS"], 1),
        q("Multiple siblings need…", ["Separate files", "Fragment or parent wrapper", "SQL", "npm install"], 1),
      ]),
    }
  ),

  "components-props": deep(
    40,
    "Props pass data from parent to child — like function arguments for components. This lesson teaches destructuring, children, callbacks, and one-way data flow.",
    [
      "Pass props from parent to child component",
      "Destructure props in function signature",
      "Use children prop for nested content",
      "Pass callback props to communicate up to parent",
    ],
    {
      whatIs: `**Props** = inputs to a component. Read-only — child must not mutate them.

\`\`\`jsx
function Greeting({ name, role }) {
  return <h2>Hello, {name}! ({role})</h2>;
}

<Greeting name="Alice" role="Developer" />
\`\`\`

### Data flows down

\`\`\`
Parent (owns state)
  ↓ props
Child (displays / calls callback)
\`\`\`

\`\`\`jsx
function SearchPage() {
  const [query, setQuery] = useState("");
  return (
    <>
      <SearchInput value={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}
\`\`\`

### children prop

\`\`\`jsx
function Card({ children, title }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

<Card title="Info"><p>Nested content</p></Card>
\`\`\``,
      whyUse: "Reuse components with different data. Same Button, different labels and onClick. Core React pattern.",
      whenToUse: "**Props** for config, data, callbacks. **State** when only component owns changing value.",
      steps: [
        { title: "Pass name and age", body: '<User name="Alice" age={25} />' },
        { title: "Destructure", body: "function User({ name, age })" },
        { title: "children", body: "Wrap content between tags — props.children." },
        { title: "Callback prop", body: "onClick={() => parentHandler(id)}" },
        { title: "Spread props", body: "<Input {...field} /> with react-hook-form later." },
      ],
      example: `\`\`\`jsx
function Avatar({ name, size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: "#3b82f6", color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      {name[0]}
    </div>
  );
}
\`\`\`

**size = 40** — default parameter for optional prop.`,
      realWorld: "Design systems: Button variant, size, disabled props. Layout components with children.",
      commonMistakes: `1. **Mutating props** — never props.x = y
2. **Prop drilling** — pass through many layers without Context
3. **Spreading unknown props** — can pass invalid DOM attrs
4. **Missing key in lists** — separate lesson`,
      tryIt: `Build Badge({ label, color }) and use twice with different props. Card with title prop and children paragraph.`,
      quiz: quiz5([
        q("Props flow…", ["Up to parent", "Down from parent to child", "Sideways only", "From CSS"], 1),
        q("children prop is…", ["CSS class", "Content between component tags", "useState", "fetch"], 1),
        q("Child should treat props as…", ["Mutable", "Read-only", "Deleted after render", "SQL"], 1),
      ]),
    }
  ),

  "lists-keys": deep(
    38,
    "React lists are built with map(). Each item needs a stable unique key so React can update efficiently without mixing up state.",
    [
      "Render arrays with array.map() to JSX",
      "Assign key prop on the outermost element in map",
      "Explain why index keys break on reorder",
      "Filter or sort data before mapping",
    ],
    {
      whatIs: `\`\`\`jsx
const todos = [
  { id: "a1", text: "Learn JSX" },
  { id: "b2", text: "Learn useState" },
];

<ul>
  {todos.map(todo => (
    <li key={todo.id}>{todo.text}</li>
  ))}
</ul>
\`\`\`

### Why keys matter

React compares old and new lists. **key** identifies which item is which across re-renders.

| key source | When OK |
|------------|---------|
| **item.id** from DB | Always best |
| **Stable UUID** | Good |
| **index** | Only static lists that never reorder |
| **Math.random()** | Never — remounts every render |

### Wrong: index on dynamic list

Reorder todos → checkbox state attaches to wrong row.`,
      whyUse: "Feeds, tables, nav, cart lines — any dynamic list. Performance and correct UI state.",
      whenToUse: "**map** in JSX return. **key** on top element returned from map callback.",
      steps: [
        { title: "map skills array", body: "string[] → li elements." },
        { title: "Object list with id", body: "key={todo.id} not key={index}." },
        { title: "Filter then map", body: "todos.filter(t => !t.done).map(...)" },
        { title: "Extract row component", body: "<TodoRow key={id} todo={todo} />" },
        { title: "Console warning", body: "Remove key — read React warning in dev." },
      ],
      example: `\`\`\`jsx
function TodoList({ items }) {
  return (
    <ul>
      {items.map(item => (
        <TodoItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
\`\`\``,
      realWorld: "Twitter timeline, admin tables, e-commerce cart, sidebar nav.",
      commonMistakes: `1. **key={index}** on sortable/deletable lists
2. **key on wrong element** — must be outermost in map return
3. **key={Math.random()}**
4. **map in render without key**`,
      tryIt: `Map 5 skills to li with skill name as key. Add button to reverse array — see why id keys matter if you used index with checkboxes.`,
      quiz: quiz5([
        q("React lists typically use…", ["for loop in JSX directly", "map()", "SQL", "CSS grid only"], 1),
        q("Best key for database items…", ["index", "Stable unique id", "Math.random()", "Omit key"], 1),
        q("key={index} risky when…", ["List never changes", "List reorders or deletes items", "Empty list", "Static text"], 1),
      ]),
    }
  ),

  "tanstack-query": deep(
    48,
    "TanStack Query (React Query) manages server state — caching, loading, errors, refetch. This lesson explains why it replaces fetch+useState in every professional React app.",
    [
      "Distinguish server state from client UI state",
      "Describe useQuery with queryKey and queryFn",
      "Handle isLoading, isError, and data states in UI",
      "Explain cache invalidation concept with mutations",
    ],
    {
      whatIs: `### Two kinds of state

| Type | Examples | Tool |
|------|----------|------|
| **Client/UI** | modal open, input text | useState, Zustand |
| **Server** | users, posts, profile | TanStack Query |

\`\`\`jsx
const { data, isLoading, isError, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("/api/users").then(r => r.json()),
});
\`\`\`

**queryKey** — cache identity. Same key = same cached data.
**queryFn** — async function returning data.

### What Query adds over raw fetch

- **Cache** — second mount instant from cache
- **Background refetch** — stale data updates quietly
- **Deduping** — two components, one request
- **isLoading / isError** — built-in status
- **invalidateQueries** — refresh after mutation

\`\`\`jsx
const mutation = useMutation({
  mutationFn: (newTodo) => postTodo(newTodo),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
});
\`\`\``,
      whyUse: "Eliminates duplicate fetch+useEffect in every file. Industry standard for API-heavy apps.",
      whenToUse: "**Any** REST/GraphQL server data. **Not** for local UI toggles. **Next.js** may use Server Components + Query on client islands.",
      steps: [
        { title: "Identify server state", body: "Users from API = server. Modal open = client." },
        { title: "useQuery shape", body: "queryKey array + queryFn async." },
        { title: "Three UI states", body: "loading spinner, error message, data list." },
        { title: "queryKey rules", body: "['users'] vs ['users', userId] — include variables." },
        { title: "Mutation + invalidate", body: "After POST, invalidate list query — refetch fresh." },
      ],
      example: `\`\`\`jsx
function UserList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("/api/users");
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;
  return (
    <ul>
      {data.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}
\`\`\``,
      realWorld: "Netflix, Walmart, most SaaS dashboards. Pairs with Next.js App Router on client components.",
      commonMistakes: `1. **Server data in useState** — duplicate source of truth
2. **Wrong queryKey** — stale wrong cache
3. **fetch in render** — infinite loop
4. **No error UI** — blank screen
5. **Query for local toggle** — overkill`,
      tryIt: `On paper: design queryKey + queryFn for /api/todos. List 3 UI states. When to call invalidateQueries after add todo.`,
      quiz: quiz5([
        q("TanStack Query manages…", ["CSS", "Server/async state", "HTML structure", "Git branches"], 1),
        q("queryKey is used for…", ["CSS class", "Cache identity", "SQL primary key only", "Routing path"], 1),
        q("After POST mutation, refresh list with…", ["Delete cache manually only", "invalidateQueries", "window.reload", "CSS"], 1),
      ]),
    }
  ),
};
