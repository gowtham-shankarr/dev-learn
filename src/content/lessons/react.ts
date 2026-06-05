import type { Lesson } from "@/lib/types";

export const reactLessons: Lesson[] = [
  {
    "slug": "what-is-react",
    "title": "What is React?",
    "track": "react",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 35,
    "summary": "React is a library for building user interfaces from reusable components. This lesson explains components, state, the virtual DOM, and where React fits versus full frameworks — so you know what you are learning and why.",
    "objectives": [
      "Define component, state, and props in your own words",
      "Explain what happens when state changes in a React app",
      "Contrast React (library) with Angular (framework)",
      "Identify React in real products you use daily"
    ],
    "whatIs": "### What React is\n\n**React** is a **JavaScript library** for the **view layer** — what users see and interact with. It is **not** a full framework: routing, forms, and global data are separate libraries you choose.\n\n```\nReact app = Components + State + Hooks + Ecosystem (Router, Query, etc.)\n```\n\n### Component mental model\n\n```jsx\nfunction Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n```\n\nA **component** is a function (or class) that returns **JSX** describing UI. You compose small pieces into pages:\n\n```\nApp → Header → Nav → Main → Footer → Card → Button\n```\n\n### State drives UI\n\nWhen **state** changes (user typed, API returned data), React **re-renders** components whose output depends on that state — updating the DOM efficiently via the **virtual DOM** (diffing algorithm).\n\n### Virtual DOM (one sentence)\n\nReact keeps a lightweight copy of the UI tree in memory, compares after state change, updates only what changed in the real browser DOM.",
    "whyUse": "- **Reuse** — one Button component, 100 places\n- **Ecosystem** — Next.js, React Native, huge npm library choice\n- **Jobs** — most frontend listings mention React\n- **Community** — tutorials, patterns, DevTools",
    "whenToUse": "**SPAs** dashboards, social feeds, admin panels. **Next.js** for SEO + React. **React Native** mobile. **Not** for static brochure site with zero interactivity (plain HTML may suffice).",
    "steps": [
      {
        "title": "Read minimal component",
        "body": "function App() { return <h1>Hi</h1> } — UI is a function of data."
      },
      {
        "title": "Trace component tree",
        "body": "Sketch App > Header > Logo on paper."
      },
      {
        "title": "State change story",
        "body": "Click button → setState → React re-runs component → DOM updates."
      },
      {
        "title": "Library vs framework",
        "body": "React = UI only. Angular = routing+forms+HTTP built-in."
      },
      {
        "title": "Edit Live Demo",
        "body": "Change heading text — see hot reload."
      }
    ],
    "example": "```jsx\nfunction App() {\n  const title = \"DevLearn\";\n  return (\n    <div>\n      <h1>{title}</h1>\n      <p>React builds UI from reusable components.</p>\n    </div>\n  );\n}\n```\n\n**{title}** embeds JavaScript in JSX. Component name **App** must be capitalized.",
    "realWorld": "Facebook/Meta (Instagram, WhatsApp Web), Netflix UI, Airbnb, Discord, this DevLearn app (Next.js + React).",
    "commonMistakes": "1. **Calling React a framework** — imprecise in interviews\n2. **Learning React before JavaScript** — hooks are JS closures + arrays\n3. **Class components in new code** — use functions + hooks\n4. **One giant component** — split early\n5. **Expecting React to fetch data alone** — you add fetch, Query, etc.",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand What is React? by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the What is React? example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to What is React?: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain What is React? to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "React is primarily a…",
        "options": [
          "Database",
          "UI library",
          "CSS preprocessor",
          "Operating system"
        ],
        "answer": 1
      },
      {
        "question": "When state changes React…",
        "options": [
          "Reloads entire page from server",
          "Re-renders affected UI",
          "Deletes all CSS",
          "Runs SQL"
        ],
        "answer": 1
      },
      {
        "question": "UI in React is built from…",
        "options": [
          "SQL tables",
          "Components",
          "Git branches",
          "Docker layers"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "export default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>Hello React!</h1>\n      <p>React builds UI with reusable components.</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "jsx",
    "title": "JSX",
    "track": "react",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 38,
    "summary": "JSX lets you write UI that looks like HTML inside JavaScript. This lesson covers expressions, rules, fragments, and what Babel compiles — so every component you read makes sense.",
    "objectives": [
      "Write JSX with one parent element or Fragment",
      "Embed JavaScript expressions in curly braces",
      "Use className, htmlFor, and self-closing tags correctly",
      "Explain what JSX compiles to under the hood"
    ],
    "whatIs": "**JSX** is a syntax extension — not HTML, not a separate language. It compiles to `React.createElement` calls.\n\n```jsx\nconst name = \"Alice\";\nconst element = <h1 className=\"title\">Hello, {name}!</h1>;\n```\n\n### Rules you must know\n\n| HTML/JS | JSX |\n|---------|-----|\n| class | **className** |\n| for | **htmlFor** |\n| onclick | **onClick** (camelCase events) |\n| <img> | **<img />** self-close |\n\n### One parent rule\n\n```jsx\n// Wrong — two roots\nreturn (\n  <h1>Title</h1>\n  <p>Text</p>\n);\n\n// Right — Fragment\nreturn (\n  <>\n    <h1>Title</h1>\n    <p>Text</p>\n  </>\n);\n```\n\n### Expressions only in {}\n\n```jsx\n<p>{2 + 2}</p>           // 4\n<p>{user.name}</p>       // variable\n<p>{isAdmin ? \"Yes\" : \"No\"}</p>  // ternary OK\n// { if (x) {} }         // statements NOT allowed — use ternary\n```",
    "whyUse": "**JSX** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for JSX when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Expression in braces",
        "body": "Render {2 + 2} and {user.name} in Live Demo."
      },
      {
        "title": "className",
        "body": "Replace class — linter catches mistakes."
      },
      {
        "title": "Fragment",
        "body": "<></> wraps siblings without extra DOM div."
      },
      {
        "title": "Style object",
        "body": "style={{ color: \"red\", padding: \"1rem\" }} — double braces."
      },
      {
        "title": "Compile mental model",
        "body": "<h1>Hi</h1> → React.createElement('h1', null, 'Hi')"
      }
    ],
    "example": "```jsx\nconst user = { name: \"Bob\", score: 95, active: true };\n\nexport default function App() {\n  return (\n    <div className=\"card\">\n      <h1>Hello, {user.name}!</h1>\n      <p>Score: <strong>{user.score}</strong></p>\n      {user.active && <span className=\"badge\">Active</span>}\n    </div>\n  );\n}\n```",
    "realWorld": "Every .tsx/.jsx file in React projects. Next.js, Vite, and Create React App all compile JSX.",
    "commonMistakes": "1. **class instead of className**\n2. **Multiple root elements** without Fragment\n3. **if statement inside JSX** — use ternary or &&\n4. **style=\"color:red\"** — must be object in JSX\n5. **{count && <X />}** when count is 0 — renders 0",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build React components for JSX.\n\n**Part A — Render** — Create component returning JSX with heading + paragraph. Export and render in App.\n\n**Part B — Props** — Pass 2 props. Use them in JSX with `{prop}` syntax.\n\n**Part C — List** — Map array to 3 child elements with unique `key`.\n\n**Done when:** Sandpack renders without key warnings or errors.",
    "quiz": [
      {
        "question": "JSX class attribute is…",
        "options": [
          "class",
          "className",
          "css",
          "style"
        ],
        "answer": 1
      },
      {
        "question": "{name} in JSX means…",
        "options": [
          "HTML comment",
          "JavaScript expression",
          "String literal only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Multiple siblings need…",
        "options": [
          "Separate files",
          "Fragment or parent wrapper",
          "SQL",
          "npm install"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "const user = { name: \"Bob\", score: 95 };\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1 className=\"title\">Hello, {user.name}!</h1>\n      <p>Score: <strong>{user.score}</strong></p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "functional-components",
    "title": "Functional Components",
    "track": "react",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 40,
    "summary": "Modern React is built on function components — plain JavaScript functions that return JSX. This lesson explains why classes were replaced, how to structure components, and the naming rules that keep your codebase readable.",
    "objectives": [
      "Write a function component that returns JSX",
      "Explain why function components replaced class components",
      "Apply PascalCase naming and single-responsibility structure",
      "Export and import components across files"
    ],
    "whatIs": "### Function component mental model\n\nA **function component** is a JavaScript function whose **return value is UI**:\n\n```jsx\nfunction Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n```\n\nReact calls your function on every render. Props come in as the first argument; hooks run at the top; JSX comes out at the bottom.\n\n### Function vs class (historical)\n\n| Era | Style | Status |\n|-----|-------|--------|\n| React 16 | Class + this.state | Legacy |\n| React 16.8+ | Function + hooks | **Standard** |\n\n```jsx\n// Modern — use this\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\n}\n```\n\nHooks gave functions the same power as classes — state, lifecycle, context — with less boilerplate.\n\n### Naming and file structure\n\n| Rule | Example |\n|------|---------|\n| **PascalCase** component name | `UserCard`, not `userCard` |\n| **One component per file** (common) | `UserCard.jsx` |\n| **Default export** for page-level | `export default function App()` |\n| **Named export** for library pieces | `export function Button()` |\n\n```\ncomponents/\n  Button.jsx\n  Card.jsx\n  UserCard.jsx\npages/\n  HomePage.jsx\n```",
    "whyUse": "**Functional Components** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Functional Components when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Minimal component",
        "body": "function Greeting() { return <p>Hi</p> } — run in Live Demo."
      },
      {
        "title": "Add props",
        "body": "function Greeting({ name }) — destructure in signature."
      },
      {
        "title": "Extract to file",
        "body": "UserCard.jsx + import in App."
      },
      {
        "title": "PascalCase check",
        "body": "Lowercase name breaks — React treats it as HTML tag."
      },
      {
        "title": "Split responsibilities",
        "body": "Header, Main, Footer — three small functions, one page."
      }
    ],
    "example": "```jsx\nfunction StatusBadge({ status }) {\n  const colors = {\n    active: \"#22c55e\",\n    pending: \"#eab308\",\n    inactive: \"#94a3b8\",\n  };\n\n  return (\n    <span style={{\n      background: colors[status] ?? \"#94a3b8\",\n      color: \"#fff\",\n      padding: \"2px 8px\",\n      borderRadius: 4,\n      fontSize: 12,\n    }}>\n      {status}\n    </span>\n  );\n}\n\nexport default function App() {\n  return (\n    <div>\n      <h1>Team</h1>\n      <StatusBadge status=\"active\" />\n    </div>\n  );\n}\n```\n\n**StatusBadge** is presentational — receives data, returns UI. No state needed here.",
    "realWorld": "Every React and Next.js codebase since ~2020. Design systems (MUI, Radix) ship function components exclusively.",
    "commonMistakes": "1. **Lowercase component name** — <myCard /> renders as unknown HTML\n2. **Giant 400-line function** — split into smaller components\n3. **Side effects in render body** — use useEffect or event handlers\n4. **Starting new code with classes** — outdated pattern\n5. **Anonymous default export everywhere** — harder to debug in DevTools",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Functional Components.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Function components return…",
        "options": [
          "SQL queries",
          "JSX describing UI",
          "CSS files only",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "Component names must be…",
        "options": [
          "lowercase",
          "PascalCase",
          "SCREAMING_CASE",
          "camelCase only"
        ],
        "answer": 1
      },
      {
        "question": "Modern React state in functions uses…",
        "options": [
          "this.setState",
          "Hooks like useState",
          "CSS variables only",
          "HTML forms only"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "function Badge({ label }) {\n  return <span style={{ background: \"#2563eb\", color: \"#fff\", padding: \"4px 8px\", borderRadius: 4 }}>{label}</span>;\n}\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\", display: \"flex\", gap: \"0.5rem\" }}>\n      <Badge label=\"React\" />\n      <Badge label=\"Hooks\" />\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "components-props",
    "title": "Components & Props",
    "track": "react",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 40,
    "summary": "Props pass data from parent to child — like function arguments for components. This lesson teaches destructuring, children, callbacks, and one-way data flow.",
    "objectives": [
      "Pass props from parent to child component",
      "Destructure props in function signature",
      "Use children prop for nested content",
      "Pass callback props to communicate up to parent"
    ],
    "whatIs": "**Props** = inputs to a component. Read-only — child must not mutate them.\n\n```jsx\nfunction Greeting({ name, role }) {\n  return <h2>Hello, {name}! ({role})</h2>;\n}\n\n<Greeting name=\"Alice\" role=\"Developer\" />\n```\n\n### Data flows down\n\n```\nParent (owns state)\n  ↓ props\nChild (displays / calls callback)\n```\n\n```jsx\nfunction SearchPage() {\n  const [query, setQuery] = useState(\"\");\n  return (\n    <>\n      <SearchInput value={query} onChange={setQuery} />\n      <Results query={query} />\n    </>\n  );\n}\n```\n\n### children prop\n\n```jsx\nfunction Card({ children, title }) {\n  return (\n    <div className=\"card\">\n      <h3>{title}</h3>\n      {children}\n    </div>\n  );\n}\n\n<Card title=\"Info\"><p>Nested content</p></Card>\n```",
    "whyUse": "**Components & Props** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Components & Props when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Pass name and age",
        "body": "<User name=\"Alice\" age={25} />"
      },
      {
        "title": "Destructure",
        "body": "function User({ name, age })"
      },
      {
        "title": "children",
        "body": "Wrap content between tags — props.children."
      },
      {
        "title": "Callback prop",
        "body": "onClick={() => parentHandler(id)}"
      },
      {
        "title": "Spread props",
        "body": "<Input {...field} /> with react-hook-form later."
      }
    ],
    "example": "```jsx\nfunction Avatar({ name, size = 40 }) {\n  return (\n    <div style={{\n      width: size, height: size, borderRadius: \"50%\",\n      background: \"#3b82f6\", color: \"#fff\",\n      display: \"flex\", alignItems: \"center\", justifyContent: \"center\"\n    }}>\n      {name[0]}\n    </div>\n  );\n}\n```\n\n**size = 40** — default parameter for optional prop.",
    "realWorld": "Button components accept variant, size, onClick props. Design systems are prop-driven APIs.",
    "commonMistakes": "1. **Mutating props** — never props.x = y\n2. **Prop drilling** — pass through many layers without Context\n3. **Spreading unknown props** — can pass invalid DOM attrs\n4. **Missing key in lists** — separate lesson",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build React components for Components & Props.\n\n**Part A — Render** — Create component returning JSX with heading + paragraph. Export and render in App.\n\n**Part B — Props** — Pass 2 props. Use them in JSX with `{prop}` syntax.\n\n**Part C — List** — Map array to 3 child elements with unique `key`.\n\n**Done when:** Sandpack renders without key warnings or errors.",
    "quiz": [
      {
        "question": "Props flow…",
        "options": [
          "Up to parent",
          "Down from parent to child",
          "Sideways only",
          "From CSS"
        ],
        "answer": 1
      },
      {
        "question": "children prop is…",
        "options": [
          "CSS class",
          "Content between component tags",
          "useState",
          "fetch"
        ],
        "answer": 1
      },
      {
        "question": "Child should treat props as…",
        "options": [
          "Mutable",
          "Read-only",
          "Deleted after render",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "function Greeting({ name, role }) {\n  return <h2>Hello, {name}! Role: {role}</h2>;\n}\nexport default function App() {\n  return <div style={{ padding: \"2rem\" }}><Greeting name=\"Developer\" role=\"Student\" /></div>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "props-vs-state",
    "title": "Props vs State",
    "track": "react",
    "level": "base",
    "order": 5,
    "estimatedMinutes": 38,
    "summary": "Props flow down from parent; state lives inside a component. Confusing the two causes the hardest React bugs — this lesson makes the distinction permanent.",
    "objectives": [
      "Define props as read-only inputs from parent",
      "Define state as internal mutable data via setState",
      "Explain one-way data flow parent → child",
      "Decide whether data should be props or state"
    ],
    "whatIs": "### Props — passed in, read-only\n\n```jsx\nfunction Greeting({ name }) {\n  return <h1>Hello, {name}</h1>;\n}\n// Parent: <Greeting name=\"Alice\" />\n```\n\nChild **cannot** change props. Props are **configuration from parent**.\n\n### State — owned inside, updated with setter\n\n```jsx\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```\n\n### One-way data flow\n\n```\nParent state → props to Child → Child displays\nChild wants to change parent data → call callback prop from parent\n```\n\n```jsx\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <Child value={text} onChange={setText} />;\n}\n```\n\n### Decision guide\n\n| Question | Use |\n|----------|-----|\n| Parent owns data, child displays? | props |\n| Only this component needs it? | state |\n| Many components need it? | lift state or Context |",
    "whyUse": "**Props vs State** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Props vs State when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Props read-only",
        "body": "Try name = 'Bob' inside Greeting — anti-pattern; use state if child owns it."
      },
      {
        "title": "State local",
        "body": "Counter owns count — parent doesn't know unless lifted."
      },
      {
        "title": "Callback prop",
        "body": "onClick passed from parent — child notifies up."
      },
      {
        "title": "Lift state sketch",
        "body": "Two siblings need same filter — move filter state to parent."
      },
      {
        "title": "Quiz yourself",
        "body": "Modal open: state in parent or child? (depends who opens it)"
      }
    ],
    "example": "```jsx\nfunction SearchPage() {\n  const [query, setQuery] = useState(\"\");\n  return (\n    <>\n      <SearchInput value={query} onChange={setQuery} />\n      <ResultsList query={query} />\n    </>\n  );\n}\n```\n\nquery is **state** in parent, passed as **props** to children.",
    "realWorld": "Form containers own state, presentational inputs receive value/onChange. Design systems pass variant props.",
    "commonMistakes": "1. **Mutating props**\n2. **Copying props into state unnecessarily** — sync bugs\n3. **Everything in global state** — overkill\n4. **Prop drilling** without Context when deep tree",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Props vs State by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Props vs State example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Props vs State: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Props vs State to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Props are…",
        "options": [
          "Read-only from parent",
          "Always global",
          "CSS classes only",
          "Database rows"
        ],
        "answer": 0
      },
      {
        "question": "State is updated via…",
        "options": [
          "Direct mutation",
          "Setter from useState",
          "HTML attribute",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Data flows…",
        "options": [
          "Child to parent only",
          "Down via props, up via callbacks",
          "Random",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nfunction Button({ label }) {\n  const [clicks, setClicks] = useState(0);\n  return <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;\n}\nexport default function App() {\n  return <div style={{ padding: \"2rem\" }}><Button label=\"Click me\" /></div>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "use-state",
    "title": "useState Hook",
    "track": "react",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 45,
    "summary": "useState is the hook that adds memory to function components. This lesson explains state, re-renders, updater functions, and the rules of hooks — the foundation of every interactive React app.",
    "objectives": [
      "Declare state with const [value, setValue] = useState(initial)",
      "Explain why setState triggers a re-render",
      "Use functional updates setCount(c => c + 1) correctly",
      "List rules of hooks (top level, React functions only)"
    ],
    "whatIs": "### useState adds memory\n\nFunction components reset local variables every render:\n\n```jsx\nlet count = 0; // WRONG — resets every render\n```\n\n**useState** persists value between renders:\n\n```jsx\nimport { useState } from \"react\";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicks: {count}\n    </button>\n  );\n}\n```\n\n| Piece | Role |\n|-------|------|\n| count | Current state value |\n| setCount | Function to update state |\n| useState(0) | Initial value on first render |\n\n### Re-render flow\n\n1. User clicks\n2. setCount called with new value\n3. React schedules re-render of Counter\n4. Counter runs again — count is new value\n5. JSX reflects update\n\n### Functional update\n\n```jsx\nsetCount(c => c + 1); // safe when new state depends on old\n```\n\nUse when updating based on previous state in same event batch.",
    "whyUse": "**useState Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useState Hook when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Run counter demo",
        "body": "Click — count increments. Read code top to bottom."
      },
      {
        "title": "Break without useState",
        "body": "let count = 0 in component — always shows 0. Understand why."
      },
      {
        "title": "Functional update",
        "body": "setCount(c => c + 1) — use in rapid clicks."
      },
      {
        "title": "Multiple useState",
        "body": "Separate name and age state — don't stuff one object unless related."
      },
      {
        "title": "Rules of hooks",
        "body": "Only top of component — never inside if/for."
      }
    ],
    "example": "```jsx\nfunction LikeButton() {\n  const [liked, setLiked] = useState(false);\n  const [count, setCount] = useState(0);\n\n  function handleClick() {\n    setLiked(true);\n    setCount(c => c + 1);\n  }\n\n  return (\n    <button onClick={handleClick}>\n      {liked ? \"❤️\" : \"🤍\"} {count}\n    </button>\n  );\n}\n```",
    "realWorld": "Every interactive React component uses useState or a state library built on similar patterns.",
    "commonMistakes": "1. **Mutating state directly** — count++ without setCount\n2. **Stale closure** — reading old count in async without functional update\n3. **Hooks in conditions** — violates rules of hooks\n4. **One giant state object** — hard to update immutably\n5. **useState for server data** — use TanStack Query instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manage UI state with useState in React.\n\n**Part A — Counter** — In Sandpack: `const [n, setN] = useState(0)`. Two buttons increment/decrement. Display n.\n\n**Part B — Object state** — Store `{name, clicks}` in one useState. Update clicks without losing name.\n\n**Part C — Debug** — Console.log state inside event handler. Click fast — note each log value.\n\n**Done when:** Counter never goes below 0; object state updates correctly.",
    "quiz": [
      {
        "question": "useState returns…",
        "options": [
          "Single number",
          "Array [value, setter]",
          "Promise",
          "CSS object"
        ],
        "answer": 1
      },
      {
        "question": "setCount(c => c + 1) is called…",
        "options": [
          "Functional update",
          "Syntax error",
          "CSS",
          "useEffect"
        ],
        "answer": 0
      },
      {
        "question": "Hooks must be called…",
        "options": [
          "Inside if blocks",
          "Top level of component",
          "In CSS",
          "In HTML"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n      <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Reset</button>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "events-react",
    "title": "Events in React",
    "track": "react",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 42,
    "summary": "React events are synthetic — wrapped browser events with a consistent API. This lesson teaches onClick handlers, passing arguments, preventing defaults, and why you pass functions instead of calling them.",
    "objectives": [
      "Attach onClick and onChange handlers in JSX",
      "Pass a function reference, not a function call result",
      "Call preventDefault for form submit and link behavior",
      "Pass extra arguments to handlers with arrow wrappers"
    ],
    "whatIs": "### Synthetic events\n\nReact wraps native DOM events in **SyntheticEvent** — same API across browsers, pooled for performance.\n\n```jsx\n<button onClick={handleClick}>Save</button>\n<input onChange={handleChange} />\n<form onSubmit={handleSubmit}>\n```\n\n### Pass function, don't call it\n\n```jsx\n// Wrong — runs immediately on every render\n<button onClick={handleClick()}>Bad</button>\n\n// Right — runs on click only\n<button onClick={handleClick}>Good</button>\n```\n\n### Handler with event object\n\n```jsx\nfunction handleChange(e) {\n  setText(e.target.value);\n}\n\nfunction handleSubmit(e) {\n  e.preventDefault(); // stop full page reload\n  saveData();\n}\n```\n\n| Event | Common use |\n|-------|------------|\n| onClick | Buttons, cards |\n| onChange | Inputs, selects |\n| onSubmit | Forms |\n| onKeyDown | Enter to submit, Escape to close |\n\n### Passing extra arguments\n\n```jsx\nfunction deleteItem(id) {\n  setItems(items => items.filter(i => i.id !== id));\n}\n\n<button onClick={() => deleteItem(item.id)}>Delete</button>\n```\n\nArrow wrapper creates a zero-arg function React can call on click.",
    "whyUse": "**Events in React** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Events in React when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "onClick counter",
        "body": "Button increments count — handler as function reference."
      },
      {
        "title": "Fix handleClick()",
        "body": "Remove () — see immediate-run bug."
      },
      {
        "title": "onChange input",
        "body": "e.target.value → setState."
      },
      {
        "title": "preventDefault",
        "body": "Form onSubmit — page stays, no reload."
      },
      {
        "title": "Pass id to handler",
        "body": "onClick={() => remove(id)} pattern."
      }
    ],
    "example": "```jsx\nfunction SearchBar({ onSearch }) {\n  const [query, setQuery] = useState(\"\");\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    onSearch(query.trim());\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        value={query}\n        onChange={e => setQuery(e.target.value)}\n        placeholder=\"Search...\"\n      />\n      <button type=\"submit\">Go</button>\n    </form>\n  );\n}\n```\n\n**onSearch** is a callback prop — child handles event, parent owns what search means.",
    "realWorld": "Add to cart, like buttons, search bars, modal close, keyboard shortcuts in editors.",
    "commonMistakes": "1. **onClick={fn()}** — calls on render\n2. **Forgetting preventDefault** on forms\n3. **Inline arrow in hot paths** — minor perf; extract if profiling shows issue\n4. **this binding in classes** — irrelevant in function components\n5. **Using onClick on disabled elements** — use pointer-events or aria-disabled pattern",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Events in React.\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "onClick={handleClick} passes…",
        "options": [
          "Function to call on click",
          "Return value of handleClick",
          "CSS class",
          "Promise"
        ],
        "answer": 0
      },
      {
        "question": "e.preventDefault() on form submit…",
        "options": [
          "Reloads page faster",
          "Stops default browser submit/reload",
          "Deletes state",
          "Runs useEffect"
        ],
        "answer": 1
      },
      {
        "question": "To pass item.id to handler use…",
        "options": [
          "onClick={deleteItem(id)}",
          "onClick={() => deleteItem(id)}",
          "onClick={id}",
          "id=onClick"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [text, setText] = useState(\"\");\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <input value={text} onChange={e => setText(e.target.value)} placeholder=\"Type here\" />\n      <p>Preview: {text}</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "conditional-rendering",
    "title": "Conditional Rendering",
    "track": "react",
    "level": "base",
    "order": 8,
    "estimatedMinutes": 38,
    "summary": "React UIs change based on data — show a login form or dashboard, loading spinner or error. This lesson covers if/else patterns, ternary, logical &&, and early returns for clean readable JSX.",
    "objectives": [
      "Render different UI with ternary and logical &&",
      "Use early return for loading and error states",
      "Avoid rendering 0 with count && <Component />",
      "Choose between ternary and separate variables for complex branches"
    ],
    "whatIs": "### Conditional rendering = JSX branches on data\n\n```jsx\n{isLoggedIn ? <Dashboard /> : <LoginForm />}\n```\n\n### Patterns compared\n\n| Pattern | When to use |\n|---------|-------------|\n| **Ternary** | Two alternatives (A or B) |\n| **&&** | Show something or nothing |\n| **Early return** | Guard loading/error before main JSX |\n| **Variable** | Complex logic before return |\n\n```jsx\nfunction UserPanel({ user, isLoading, error }) {\n  if (isLoading) return <Spinner />;\n  if (error) return <p>Error: {error.message}</p>;\n  if (!user) return <p>Not signed in</p>;\n\n  return <h1>Welcome, {user.name}</h1>;\n}\n```\n\n### && trap with 0\n\n```jsx\n{count && <Badge />}  // count=0 renders \"0\" on screen!\n{count > 0 && <Badge />}  // safe\n```\n\n### No if statements inside JSX\n\n```jsx\n// Invalid\n{return if (x) <A /> else <B />}\n\n// Valid — ternary or variable\nconst content = x ? <A /> : <B />;\nreturn <div>{content}</div>;\n```",
    "whyUse": "**Conditional Rendering** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Conditional Rendering when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Ternary login",
        "body": "isLoggedIn ? <Home /> : <Login />."
      },
      {
        "title": "&& badge",
        "body": "isAdmin && <AdminBadge />."
      },
      {
        "title": "Fix count && 0 bug",
        "body": "Use count > 0 && or Boolean(count)."
      },
      {
        "title": "Early return loading",
        "body": "if (loading) return <Spinner /> before main tree."
      },
      {
        "title": "Extract variable",
        "body": "let content = ...; return <div>{content}</div> for 4+ branches."
      }
    ],
    "example": "```jsx\nfunction NotificationList({ items }) {\n  if (items.length === 0) {\n    return <p className=\"empty\">No notifications yet.</p>;\n  }\n\n  return (\n    <ul>\n      {items.map(item => (\n        <li key={item.id}>\n          {item.urgent && <span className=\"badge\">!</span>}\n          {item.text}\n        </li>\n      ))}\n    </ul>\n  );\n}\n```\n\nEmpty state uses early return. **urgent &&** shows badge only when truthy.",
    "realWorld": "Auth gates, admin-only buttons, cart empty states, paywall overlays, feature flags.",
    "commonMistakes": "1. **{count && <X />}** when count can be 0\n2. **Nested ternaries** — unreadable; use variables or switch\n3. **if inside JSX braces** — syntax error\n4. **Forgetting null case** — component returns undefined\n5. **Duplicating layout** in every branch — extract shared wrapper",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Conditional Rendering by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Conditional Rendering example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Conditional Rendering: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Conditional Rendering to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Ternary in JSX is for…",
        "options": [
          "Two alternatives",
          "Loops",
          "Imports",
          "CSS only"
        ],
        "answer": 0
      },
      {
        "question": "{0 && <Badge />} renders…",
        "options": [
          "Nothing",
          "The number 0",
          "Badge only",
          "Error always"
        ],
        "answer": 1
      },
      {
        "question": "Early return pattern helps with…",
        "options": [
          "Loading and error guards",
          "CSS imports",
          "Git merge",
          "npm install"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [loggedIn, setLoggedIn] = useState(false);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      {loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}\n      <button onClick={() => setLoggedIn(!loggedIn)}>{loggedIn ? \"Logout\" : \"Login\"}</button>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "lists-keys",
    "title": "Lists & Keys",
    "track": "react",
    "level": "base",
    "order": 9,
    "estimatedMinutes": 38,
    "summary": "React lists are built with map(). Each item needs a stable unique key so React can update efficiently without mixing up state.",
    "objectives": [
      "Render arrays with array.map() to JSX",
      "Assign key prop on the outermost element in map",
      "Explain why index keys break on reorder",
      "Filter or sort data before mapping"
    ],
    "whatIs": "```jsx\nconst todos = [\n  { id: \"a1\", text: \"Learn JSX\" },\n  { id: \"b2\", text: \"Learn useState\" },\n];\n\n<ul>\n  {todos.map(todo => (\n    <li key={todo.id}>{todo.text}</li>\n  ))}\n</ul>\n```\n\n### Why keys matter\n\nReact compares old and new lists. **key** identifies which item is which across re-renders.\n\n| key source | When OK |\n|------------|---------|\n| **item.id** from DB | Always best |\n| **Stable UUID** | Good |\n| **index** | Only static lists that never reorder |\n| **Math.random()** | Never — remounts every render |\n\n### Wrong: index on dynamic list\n\nReorder todos → checkbox state attaches to wrong row.",
    "whyUse": "**Lists & Keys** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Lists & Keys when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "map skills array",
        "body": "string[] → li elements."
      },
      {
        "title": "Object list with id",
        "body": "key={todo.id} not key={index}."
      },
      {
        "title": "Filter then map",
        "body": "todos.filter(t => !t.done).map(...)"
      },
      {
        "title": "Extract row component",
        "body": "<TodoRow key={id} todo={todo} />"
      },
      {
        "title": "Console warning",
        "body": "Remove key — read React warning in dev."
      }
    ],
    "example": "```jsx\nfunction TodoList({ items }) {\n  return (\n    <ul>\n      {items.map(item => (\n        <TodoItem key={item.id} item={item} />\n      ))}\n    </ul>\n  );\n}\n```",
    "realWorld": "Twitter timeline, admin tables, e-commerce cart, sidebar nav.",
    "commonMistakes": "1. **key={index}** on sortable/deletable lists\n2. **key on wrong element** — must be outermost in map return\n3. **key={Math.random()}**\n4. **map in render without key**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Lists & Keys by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Lists & Keys example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Lists & Keys: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Lists & Keys to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "React lists typically use…",
        "options": [
          "for loop in JSX directly",
          "map()",
          "SQL",
          "CSS grid only"
        ],
        "answer": 1
      },
      {
        "question": "Best key for database items…",
        "options": [
          "index",
          "Stable unique id",
          "Math.random()",
          "Omit key"
        ],
        "answer": 1
      },
      {
        "question": "key={index} risky when…",
        "options": [
          "List never changes",
          "List reorders or deletes items",
          "Empty list",
          "Static text"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "const skills = [\"HTML\", \"CSS\", \"JavaScript\", \"React\", \"TypeScript\"];\nexport default function App() {\n  return (\n    <ul style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      {skills.map(skill => <li key={skill}>{skill}</li>)}\n    </ul>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "forms-controlled",
    "title": "Forms & Controlled Inputs",
    "track": "react",
    "level": "base",
    "order": 10,
    "estimatedMinutes": 45,
    "summary": "Controlled components tie input values to React state — React is the single source of truth. This lesson teaches value + onChange, handling multiple fields, and why controlled inputs power every professional form.",
    "objectives": [
      "Bind input value to state and update with onChange",
      "Handle text, checkbox, and select as controlled inputs",
      "Submit forms with preventDefault and read state",
      "Explain controlled vs uncontrolled mental model"
    ],
    "whatIs": "### Controlled = React owns the value\n\n```jsx\nconst [email, setEmail] = useState(\"\");\n\n<input\n  value={email}\n  onChange={e => setEmail(e.target.value)}\n/>\n```\n\nEvery keystroke: **onChange** → **setState** → re-render → input shows new value.\n\n### Controlled vs uncontrolled\n\n| Type | Value lives in | API |\n|------|----------------|-----|\n| **Controlled** | React state | value + onChange |\n| **Uncontrolled** | DOM | ref + defaultValue |\n\n```jsx\n// Controlled checkbox\n<input\n  type=\"checkbox\"\n  checked={agreed}\n  onChange={e => setAgreed(e.target.checked)}\n/>\n\n// Controlled select\n<select value={country} onChange={e => setCountry(e.target.value)}>\n  <option value=\"us\">US</option>\n  <option value=\"uk\">UK</option>\n</select>\n```\n\n### Multi-field form\n\n```jsx\nconst [form, setForm] = useState({ name: \"\", email: \"\" });\n\nfunction updateField(field, value) {\n  setForm(prev => ({ ...prev, [field]: value }));\n}\n```\n\nImmutable spread — never mutate form.name directly.",
    "whyUse": "**Forms & Controlled Inputs** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Forms & Controlled Inputs when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Single text input",
        "body": "value={name} onChange={e => setName(e.target.value)}."
      },
      {
        "title": "Checkbox checked",
        "body": "e.target.checked not .value."
      },
      {
        "title": "Form submit",
        "body": "onSubmit + preventDefault + console.log state."
      },
      {
        "title": "Multi-field object",
        "body": "One useState object + spread update."
      },
      {
        "title": "Controlled vs ref",
        "body": "Try defaultValue without value — DOM owns it, React doesn't sync."
      }
    ],
    "example": "```jsx\nfunction SignupForm() {\n  const [form, setForm] = useState({ name: \"\", email: \"\", agreed: false });\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    if (!form.agreed) return;\n    console.log(\"Submit:\", form);\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        value={form.name}\n        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}\n        placeholder=\"Name\"\n      />\n      <input\n        type=\"email\"\n        value={form.email}\n        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}\n      />\n      <label>\n        <input\n          type=\"checkbox\"\n          checked={form.agreed}\n          onChange={e => setForm(f => ({ ...f, agreed: e.target.checked }))}\n        />\n        I agree\n      </label>\n      <button type=\"submit\" disabled={!form.agreed}>Sign up</button>\n    </form>\n  );\n}\n```",
    "realWorld": "Login forms, search bars, settings pages. react-hook-form on roadmap.sh for scale.",
    "commonMistakes": "1. **value without onChange** — React warning, read-only input\n2. **Mutating form object** — form.email = x breaks React\n3. **defaultValue + value together** — conflicting\n4. **Forgetting checked on checkbox** — use checked not value\n5. **Not trimming on submit** — whitespace bugs",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Forms & Controlled Inputs.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "Controlled input value lives in…",
        "options": [
          "DOM only",
          "React state",
          "CSS",
          "localStorage always"
        ],
        "answer": 1
      },
      {
        "question": "Checkbox uses…",
        "options": [
          "value + onChange",
          "checked + onChange",
          "selected",
          "href"
        ],
        "answer": 1
      },
      {
        "question": "Form submit in React needs…",
        "options": [
          "Nothing special",
          "preventDefault to avoid page reload",
          "window.reload",
          "useEffect only"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [email, setEmail] = useState(\"\");\n  const [pass, setPass] = useState(\"\");\n  return (\n    <form style={{ padding: \"2rem\" }} onSubmit={e => { e.preventDefault(); alert(\"Submitted: \" + email); }}>\n      <div><input type=\"email\" value={email} onChange={e => setEmail(e.target.value)} placeholder=\"Email\" /></div>\n      <div><input type=\"password\" value={pass} onChange={e => setPass(e.target.value)} placeholder=\"Password\" /></div>\n      <button type=\"submit\">Login</button>\n    </form>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "use-effect",
    "title": "useEffect Hook",
    "track": "react",
    "level": "intermediate",
    "order": 11,
    "estimatedMinutes": 48,
    "summary": "useEffect runs side effects after render — API calls, subscriptions, timers, DOM sync. This lesson teaches dependency arrays, cleanup, and the mental model that prevents infinite fetch loops.",
    "objectives": [
      "Explain what a side effect is in React",
      "Write useEffect with empty deps for mount-only",
      "Control re-runs with dependency array",
      "Return cleanup function from useEffect"
    ],
    "whatIs": "### Side effects = outside pure render\n\n**Render** should compute JSX from props/state — **pure**.\n\n**Side effects** touch the outside world:\n- fetch API\n- setInterval\n- document.title\n- WebSocket subscribe\n\n```jsx\nuseEffect(() => {\n  document.title = \"Count: \" + count;\n}, [count]);\n```\n\nRuns **after** paint when count changes.\n\n### Dependency array\n\n| Deps | When effect runs |\n|------|------------------|\n| omitted | Every render (rare, dangerous) |\n| `[]` | Once on mount |\n| `[a, b]` | When a or b changes |\n\n### Cleanup\n\n```jsx\nuseEffect(() => {\n  const id = setInterval(() => console.log(\"tick\"), 1000);\n  return () => clearInterval(id); // cleanup on unmount or before re-run\n}, []);\n```\n\nPrevents memory leaks and duplicate timers.",
    "whyUse": "**useEffect Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**useEffect** browser APIs, sync document, subscribe. **Event handlers** for user clicks. **TanStack Query** for server data (preferred over raw fetch in useEffect).",
    "steps": [
      {
        "title": "Document title effect",
        "body": "Update title when count changes — see browser tab."
      },
      {
        "title": "Empty deps mount",
        "body": "console.log mount once with []."
      },
      {
        "title": "Missing dep bug",
        "body": "Effect uses count but deps [] — stale count. Fix deps."
      },
      {
        "title": "Cleanup timer",
        "body": "setInterval + return clearInterval."
      },
      {
        "title": "Fetch pattern",
        "body": "async function inside useEffect — or use Query for production."
      }
    ],
    "example": "```jsx\nuseEffect(() => {\n  let cancelled = false;\n\n  async function load() {\n    const res = await fetch(\"/api/user\");\n    const data = await res.json();\n    if (!cancelled) setUser(data);\n  }\n  load();\n\n  return () => { cancelled = true; };\n}, []);\n```\n\n**cancelled flag** prevents setState on unmounted component.",
    "realWorld": "Data fetching, WebSocket connections, IntersectionObserver, React Router scroll restoration.",
    "commonMistakes": "1. **Infinite loop** — setState in effect without deps control\n2. **Missing dependencies** — eslint exhaustive-deps warnings\n3. **useEffect(async () => {})** — invalid — use inner async fn\n4. **useEffect for everything** — event handlers first\n5. **No cleanup on subscriptions**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Use React hooks for useEffect Hook.\n\n**Part A — State** — useState with button toggling boolean or counter.\n\n**Part B — Effect** — useEffect logging mount. Optional: cleanup on unmount.\n\n**Part C — Refactor** — Extract custom hook `useToggle()` and use in component.\n\n**Done when:** UI reacts to state; effect runs on mount.",
    "quiz": [
      {
        "question": "useEffect runs after…",
        "options": [
          "Component render/paint",
          "HTML parse only",
          "Git commit",
          "CSS load only"
        ],
        "answer": 0
      },
      {
        "question": "Empty dependency [] means effect runs…",
        "options": [
          "Every render",
          "Once on mount",
          "Never",
          "On CSS change"
        ],
        "answer": 1
      },
      {
        "question": "Cleanup function prevents…",
        "options": [
          "Re-renders",
          "Leaks from timers/subscriptions",
          "JSX",
          "Props"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState, useEffect } from \"react\";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  useEffect(() => { document.title = \"Count: \" + count; }, [count]);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {count} (check browser tab title)</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "use-ref",
    "title": "useRef Hook",
    "track": "react",
    "level": "intermediate",
    "order": 12,
    "estimatedMinutes": 42,
    "summary": "useRef holds a mutable value that persists across renders without causing re-renders. This lesson covers DOM refs, storing previous values, timers, and when ref beats state.",
    "objectives": [
      "Create a ref with useRef and attach to DOM via ref prop",
      "Explain why updating ref.current does not re-render",
      "Focus an input on mount with ref.current.focus()",
      "Distinguish useRef from useState use cases"
    ],
    "whatIs": "### useRef = a box that survives re-renders\n\n```jsx\nconst inputRef = useRef(null);\n\n<input ref={inputRef} />\n\n// Later:\ninputRef.current.focus();\n```\n\n**ref.current** is mutable — change it anytime. React **does not** re-render when .current changes.\n\n### Ref vs state\n\n| Need | Tool |\n|------|------|\n| Value shown in UI | **useState** |\n| DOM node access | **useRef** |\n| Timer id, prev value | **useRef** |\n| Skip re-render on update | **useRef** |\n\n```jsx\nconst renderCount = useRef(0);\nrenderCount.current += 1; // no re-render from this\n```\n\n### DOM ref pattern\n\n```jsx\nuseEffect(() => {\n  inputRef.current?.focus();\n}, []);\n```\n\n**?.** optional chaining — ref may be null before mount.\n\n### Callback refs (advanced)\n\n```jsx\n<div ref={node => { /* node is DOM element */ }} />\n```\n\nRare — use object ref for 99% of cases.",
    "whyUse": "**useRef Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useRef Hook when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Create inputRef",
        "body": "useRef(null) + ref={inputRef} on input."
      },
      {
        "title": "Focus on mount",
        "body": "useEffect calls inputRef.current.focus()."
      },
      {
        "title": "Ref vs state demo",
        "body": "Increment ref counter in click — UI doesn't update until state changes too."
      },
      {
        "title": "Store timer id",
        "body": "const idRef = useRef(); idRef.current = setInterval(...)."
      },
      {
        "title": "Read React docs rule",
        "body": "Don't read/write ref.current during render — use effects or handlers."
      }
    ],
    "example": "```jsx\nfunction AutoFocusSearch() {\n  const inputRef = useRef(null);\n  const [query, setQuery] = useState(\"\");\n\n  useEffect(() => {\n    inputRef.current?.focus();\n  }, []);\n\n  return (\n    <input\n      ref={inputRef}\n      value={query}\n      onChange={e => setQuery(e.target.value)}\n      placeholder=\"Search...\"\n    />\n  );\n}\n```\n\nRef for DOM access; state for displayed value — both together is normal.",
    "realWorld": "Modal autofocus, chat scroll-to-bottom, video player controls, integrating D3/Mapbox, measuring layout for tooltips.",
    "commonMistakes": "1. **Expecting re-render from ref change** — use state instead\n2. **Accessing ref before mount** — null until element exists\n3. **Overusing ref for form data** — controlled state is clearer\n4. **Reading ref during render** — can be stale or null\n5. **Forwarding refs** — need forwardRef for custom input components",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Use React hooks for useRef Hook.\n\n**Part A — State** — useState with button toggling boolean or counter.\n\n**Part B — Effect** — useEffect logging mount. Optional: cleanup on unmount.\n\n**Part C — Refactor** — Extract custom hook `useToggle()` and use in component.\n\n**Done when:** UI reacts to state; effect runs on mount.",
    "quiz": [
      {
        "question": "Changing ref.current…",
        "options": [
          "Always re-renders",
          "Does not trigger re-render",
          "Deletes component",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": "DOM ref is attached with…",
        "options": [
          "id prop",
          "ref prop",
          "className",
          "key"
        ],
        "answer": 1
      },
      {
        "question": "Value shown in UI should use…",
        "options": [
          "useRef",
          "useState",
          "document.title",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useRef } from \"react\";\nexport default function App() {\n  const inputRef = useRef(null);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <input ref={inputRef} placeholder=\"Click Focus\" />\n      <button onClick={() => inputRef.current?.focus()} style={{ marginLeft: 8 }}>Focus</button>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "lifting-state",
    "title": "Lifting State Up",
    "track": "react",
    "level": "intermediate",
    "order": 13,
    "estimatedMinutes": 44,
    "summary": "When two components need the same data, move state up to their closest common parent. Lifting state is React's answer to sibling communication without global stores.",
    "objectives": [
      "Identify when sibling components need shared state",
      "Lift state to the nearest common parent",
      "Pass state down as props and updates via callbacks",
      "Draw a one-way data flow diagram for lifted state"
    ],
    "whatIs": "### Problem: siblings can't share state directly\n\n```\nFilterInput (owns query?)     ResultsList (needs query?)\n         \\                    /\n          \\                  /\n           Common Parent (owns query state)\n```\n\n### Lift state up\n\n```jsx\nfunction SearchPage() {\n  const [query, setQuery] = useState(\"\");\n\n  return (\n    <>\n      <SearchInput value={query} onChange={setQuery} />\n      <ResultsList query={query} />\n    </>\n  );\n}\n```\n\nParent **owns** query. Children receive **props** — one source of truth.\n\n### Data flow after lift\n\n| Direction | Mechanism |\n|-----------|-----------|\n| Down | props (value, data) |\n| Up | callback props (onChange, onSelect) |\n\n```jsx\nfunction TemperaturePage() {\n  const [celsius, setCelsius] = useState(0);\n  const fahrenheit = (celsius * 9) / 5 + 32;\n\n  return (\n    <>\n      <CelsiusInput value={celsius} onChange={setCelsius} />\n      <p>{celsius}°C = {fahrenheit.toFixed(1)}°F</p>\n    </>\n  );\n}\n```\n\nDerived values (fahrenheit) stay in parent — no duplicate state.",
    "whyUse": "**Lifting State Up** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Lift** when 2+ siblings need same state. **Keep local** when only one component cares. **Context** when many deep children need it. **Global store** for app-wide client state.",
    "steps": [
      {
        "title": "Spot duplicate state",
        "body": "Two inputs that should stay in sync — bug if each has own useState."
      },
      {
        "title": "Find common parent",
        "body": "Lowest ancestor of both siblings."
      },
      {
        "title": "Move useState to parent",
        "body": "Delete child state, add props."
      },
      {
        "title": "Wire callbacks",
        "body": "onChange={setQuery} or inline handler."
      },
      {
        "title": "Derive don't duplicate",
        "body": "Compute filtered list from query in parent or child via props."
      }
    ],
    "example": "```jsx\nfunction TodoApp() {\n  const [todos, setTodos] = useState([]);\n  const [filter, setFilter] = useState(\"all\");\n\n  const visible = todos.filter(t => {\n    if (filter === \"active\") return !t.done;\n    if (filter === \"done\") return t.done;\n    return true;\n  });\n\n  return (\n    <>\n      <TodoForm onAdd={text => setTodos(ts => [...ts, { id: Date.now(), text, done: false }])} />\n      <FilterBar filter={filter} onFilter={setFilter} />\n      <TodoList items={visible} onToggle={id => setTodos(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t))} />\n    </>\n  );\n}\n```\n\ntodos and filter live in parent — form, filter bar, and list stay synchronized.",
    "realWorld": "Master-detail panels, filters + tables, shopping cart + badge count, theme toggle affecting whole layout.",
    "commonMistakes": "1. **Duplicate state in siblings** — sync bugs\n2. **Lifting too high too fast** — global for two cousins only\n3. **Prop drilling 8 levels** — time for Context\n4. **Copying lifted state back into child state** — stale sync\n5. **Deriving state with useEffect** — compute during render instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Lifting State Up by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Lifting State Up example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Lifting State Up: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Lifting State Up to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Lift state means move it to…",
        "options": [
          "Random child",
          "Closest common parent",
          "CSS file",
          "Database only"
        ],
        "answer": 1
      },
      {
        "question": "Siblings share data via…",
        "options": [
          "Direct state import",
          "Parent props and callbacks",
          "Global CSS",
          "Math.random"
        ],
        "answer": 1
      },
      {
        "question": "Derived values like filtered list should…",
        "options": [
          "Be separate synced state",
          "Compute from source state",
          "Live in localStorage only",
          "Use Math.random"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nfunction Input({ value, onChange }) {\n  return <input value={value} onChange={e => onChange(e.target.value)} placeholder=\"Type...\" />;\n}\nfunction Preview({ text }) { return <p>Preview: {text}</p>; }\nexport default function App() {\n  const [text, setText] = useState(\"\");\n  return <div style={{ padding: \"2rem\" }}><Input value={text} onChange={setText} /><Preview text={text} /></div>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "composition",
    "title": "Composition Patterns",
    "track": "react",
    "level": "intermediate",
    "order": 14,
    "estimatedMinutes": 42,
    "summary": "React favors composition over inheritance — build complex UIs by nesting small components and using children as flexible slots. This lesson teaches layout patterns, compound components, and when to split instead of adding props.",
    "objectives": [
      "Compose UI with children and nested components",
      "Build layout wrappers that accept arbitrary content",
      "Prefer composition over boolean prop explosion",
      "Extract presentational pieces from monolithic components"
    ],
    "whatIs": "### Composition = building with pieces\n\nInstead of one mega-component with 20 props, **nest** specialized components:\n\n```jsx\n<Card>\n  <Card.Header>Settings</Card.Header>\n  <Card.Body><p>Content here</p></Card.Body>\n  <Card.Footer><Button>Save</Button></Card.Footer>\n</Card>\n```\n\n### children = the slot pattern\n\n```jsx\nfunction Page({ children }) {\n  return (\n    <div className=\"page\">\n      <Header />\n      <main>{children}</main>\n      <Footer />\n    </div>\n  );\n}\n\n<Page><Dashboard /></Page>\n```\n\n**children** is whatever you put between opening and closing tags.\n\n### Composition vs inheritance\n\n| Approach | React stance |\n|----------|--------------|\n| **Inheritance** (extend BaseButton) | Avoid |\n| **Composition** (wrap Button in Card) | **Preferred** |\n\n```jsx\n// Bad — prop explosion\n<Dialog showHeader showFooter showClose isWide isDark ... />\n\n// Good — composition\n<Dialog>\n  <Dialog.Header title=\"Edit\" />\n  <Dialog.Body>...</Dialog.Body>\n  <Dialog.Footer><Button>OK</Button></Dialog.Footer>\n</Dialog>\n```",
    "whyUse": "**Composition Patterns** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Composition Patterns when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Layout with children",
        "body": "Page wraps any main content."
      },
      {
        "title": "Card + children",
        "body": "Title prop + children for body."
      },
      {
        "title": "Split monolith",
        "body": "Take 200-line component — extract Header, List, Empty."
      },
      {
        "title": "Replace boolean props",
        "body": "showIcon={true} → <Icon /> inside children."
      },
      {
        "title": "Read Radix/shadcn",
        "body": "Notice Dialog + DialogContent pattern — composition everywhere."
      }
    ],
    "example": "```jsx\nfunction Panel({ title, children, actions }) {\n  return (\n    <section className=\"panel\">\n      <header>\n        <h2>{title}</h2>\n        {actions}\n      </header>\n      <div className=\"panel-body\">{children}</div>\n    </section>\n  );\n}\n\nfunction App() {\n  return (\n    <Panel\n      title=\"Notifications\"\n      actions={<button>Mark all read</button>}\n    >\n      <ul>\n        <li>New comment</li>\n        <li>Deploy succeeded</li>\n      </ul>\n    </Panel>\n  );\n}\n```\n\n**actions** is another slot — any React node, not just children.",
    "realWorld": "shadcn/ui, Radix, MUI layout, Next.js app/layout.tsx wrapping pages. Every design system uses composition.",
    "commonMistakes": "1. **One giant component** — hard to test and reuse\n2. **15 boolean props** — use composition or variants object\n3. **Cloning children unnecessarily** — usually just render {children}\n4. **Tight coupling** — Panel shouldn't know NotificationList internals\n5. **Over-abstracting** — three similar buttons don't need a framework",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply layout CSS for Composition Patterns.\n\n**Part A — Structure** — Add HTML with header, main, footer. Style with flex or grid in Live Demo.\n\n**Part B — Spacing** — Adjust margin/padding/gap until layout matches a sketch you draw.\n\n**Part C — Responsive** — Resize preview. Add one media query fixing mobile breakage.\n\n**Done when:** Layout works at desktop and mobile widths.",
    "quiz": [
      {
        "question": "children prop holds…",
        "options": [
          "CSS file path",
          "Content between component tags",
          "Database id",
          "useState tuple"
        ],
        "answer": 1
      },
      {
        "question": "React prefers…",
        "options": [
          "Deep class inheritance",
          "Composition of components",
          "Inline styles only",
          "Global variables"
        ],
        "answer": 1
      },
      {
        "question": "Too many boolean props suggests…",
        "options": [
          "More composition",
          "Bigger single file",
          "Remove TypeScript",
          "Use SQL"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "function Card({ title, children }) {\n  return (\n    <div style={{ border: \"1px solid #e2e8f0\", borderRadius: 8, padding: 16, maxWidth: 320 }}>\n      <h3 style={{ marginTop: 0 }}>{title}</h3>\n      {children}\n    </div>\n  );\n}\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <Card title=\"Skills\"><ul><li>React</li><li>TypeScript</li></ul></Card>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "context-api",
    "title": "Context API",
    "track": "react",
    "level": "intermediate",
    "order": 15,
    "estimatedMinutes": 45,
    "summary": "Context passes data through the component tree without prop drilling at every level. This lesson teaches createContext, Provider, useContext, and when Context is the right tool versus overkill.",
    "objectives": [
      "Create context with createContext and provide value via Provider",
      "Consume context with useContext in any descendant",
      "Identify prop drilling and when Context solves it",
      "Split contexts to avoid unnecessary re-renders"
    ],
    "whatIs": "### Prop drilling problem\n\n```\nApp (theme)\n  → Layout (pass theme)\n    → Sidebar (pass theme)\n      → NavLink (finally uses theme)\n```\n\n**Context** lets descendants read **theme** without middle components knowing.\n\n```jsx\nconst ThemeContext = createContext(\"light\");\n\nfunction App() {\n  const [theme, setTheme] = useState(\"light\");\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      <Layout />\n    </ThemeContext.Provider>\n  );\n}\n\nfunction NavLink() {\n  const { theme } = useContext(ThemeContext);\n  return <a className={theme}>Home</a>;\n}\n```\n\n### Provider / Consumer flow\n\n| Piece | Role |\n|-------|------|\n| createContext | Creates context object + default |\n| Provider | Supplies value to subtree |\n| useContext | Reads nearest Provider value |\n\n### When NOT to use Context\n\n- Data only 1–2 levels deep — props are fine\n- High-frequency updates (every keystroke) — can re-render large trees; consider colocating state or external store\n- Server data — TanStack Query, not Context",
    "whyUse": "**Context API** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Context** for stable or moderately changing global client state. **Props** for direct parent-child. **Zustand/Redux** for complex client state with selectors.",
    "steps": [
      {
        "title": "createContext",
        "body": "const AuthContext = createContext(null)."
      },
      {
        "title": "Wrap Provider",
        "body": "value={{ user, login, logout }} at app root."
      },
      {
        "title": "useContext in leaf",
        "body": "const { user } = useContext(AuthContext)."
      },
      {
        "title": "Custom hook wrapper",
        "body": "function useAuth() { return useContext(AuthContext); }"
      },
      {
        "title": "Split contexts",
        "body": "ThemeContext separate from UserContext — smaller re-render blast radius."
      }
    ],
    "example": "```jsx\nconst LocaleContext = createContext(\"en\");\n\nfunction LocaleProvider({ children }) {\n  const [locale, setLocale] = useState(\"en\");\n  const value = useMemo(() => ({ locale, setLocale }), [locale]);\n  return (\n    <LocaleContext.Provider value={value}>\n      {children}\n    </LocaleContext.Provider>\n  );\n}\n\nfunction LanguageSwitcher() {\n  const { locale, setLocale } = useContext(LocaleContext);\n  return (\n    <button onClick={() => setLocale(l => l === \"en\" ? \"fr\" : \"en\")}>\n      {locale === \"en\" ? \"FR\" : \"EN\"}\n    </button>\n  );\n}\n```\n\n**useMemo** on value object prevents new reference every render (optional optimization).",
    "realWorld": "Theme toggles, i18n, auth session, React Router location context, Radix internal context.",
    "commonMistakes": "1. **Context for everything** — overkill for local state\n2. **One giant context** — all consumers re-render on any change\n3. **Missing Provider** — useContext returns default, silent bugs\n4. **Putting server cache in Context** — use Query\n5. **New object in value every render** — triggers extra re-renders",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Context API by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Context API example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Context API: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Context API to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Context solves…",
        "options": [
          "Prop drilling for shared data",
          "CSS loading",
          "SQL queries",
          "Git merges"
        ],
        "answer": 0
      },
      {
        "question": "useContext reads from…",
        "options": [
          "Nearest Provider above",
          "Parent props only",
          "window object",
          "CSS file"
        ],
        "answer": 0
      },
      {
        "question": "Server API cache belongs in…",
        "options": [
          "Context always",
          "TanStack Query or similar",
          "localStorage only",
          "JSX comments"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { createContext, useContext, useState } from \"react\";\nconst ThemeContext = createContext(\"light\");\nfunction ThemedText() {\n  const theme = useContext(ThemeContext);\n  return <p style={{ color: theme === \"dark\" ? \"#fff\" : \"#000\", background: theme === \"dark\" ? \"#1e293b\" : \"#f8fafc\", padding: 16, borderRadius: 8 }}>Theme: {theme}</p>;\n}\nexport default function App() {\n  const [theme, setTheme] = useState(\"light\");\n  return (\n    <ThemeContext.Provider value={theme}>\n      <div style={{ padding: \"2rem\" }}>\n        <ThemedText />\n        <button onClick={() => setTheme(t => t === \"light\" ? \"dark\" : \"light\")}>Toggle</button>\n      </div>\n    </ThemeContext.Provider>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "use-reducer",
    "title": "useReducer Hook",
    "track": "react",
    "level": "intermediate",
    "order": 16,
    "estimatedMinutes": 46,
    "summary": "useReducer manages complex state with a reducer function — like a mini Redux inside one component. This lesson teaches actions, dispatch, immutable updates, and when reducer beats multiple useState calls.",
    "objectives": [
      "Define state and reducer function for useReducer",
      "Dispatch actions with type and payload",
      "Handle multiple related state transitions in one reducer",
      "Choose useReducer vs useState for a given scenario"
    ],
    "whatIs": "### useReducer mental model\n\n```jsx\nconst initialState = { count: 0, step: 1 };\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case \"increment\":\n      return { ...state, count: state.count + state.step };\n    case \"set_step\":\n      return { ...state, step: action.payload };\n    default:\n      return state;\n  }\n}\n\nconst [state, dispatch] = useReducer(reducer, initialState);\n```\n\n**dispatch({ type, payload })** → reducer returns **new state** → re-render.\n\n### useReducer vs useState\n\n| Situation | Prefer |\n|-----------|--------|\n| Single boolean, counter | useState |\n| Related fields updated together | useReducer |\n| Complex transition logic | useReducer |\n| Next state depends on many branches | useReducer |\n\n```jsx\ndispatch({ type: \"add_todo\", payload: text });\ndispatch({ type: \"toggle\", payload: id });\ndispatch({ type: \"clear_done\" });\n```\n\nAll todo logic in one reducer — testable pure function.",
    "whyUse": "**useReducer Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**useReducer** multi-field forms, wizards, todo apps, game state. **useState** simple toggles. **Redux/Zustand** app-wide with middleware and devtools.",
    "steps": [
      {
        "title": "Counter reducer",
        "body": "increment/decrement actions — see switch statement."
      },
      {
        "title": "Immutable return",
        "body": "Always return new object — never mutate state."
      },
      {
        "title": "Payload action",
        "body": "dispatch({ type: 'set_name', payload: 'Alice' })."
      },
      {
        "title": "Combine related state",
        "body": "loading + error + data in one reducer object."
      },
      {
        "title": "Extract reducer file",
        "body": "todoReducer.js — unit test without React."
      }
    ],
    "example": "```jsx\nfunction formReducer(state, action) {\n  switch (action.type) {\n    case \"field\":\n      return { ...state, [action.field]: action.value, errors: {} };\n    case \"submit_start\":\n      return { ...state, submitting: true, error: null };\n    case \"submit_ok\":\n      return { ...initialForm, submitting: false };\n    case \"submit_fail\":\n      return { ...state, submitting: false, error: action.error };\n    default:\n      return state;\n  }\n}\n```\n\nForm transitions are explicit — no scattered setSubmitting/setError calls.",
    "realWorld": "Complex forms, shopping cart, multi-step checkout, game UIs. Redux uses the same reducer pattern globally.",
    "commonMistakes": "1. **Mutating state in reducer** — state.count++ forbidden\n2. **useReducer for one boolean** — useState simpler\n3. **Missing default case** — return state unchanged\n4. **Huge switch** — split reducers or use map of handlers\n5. **Dispatching during render** — only in handlers/effects",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for useReducer Hook.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "useReducer returns…",
        "options": [
          "[state, dispatch]",
          "[props, setProps]",
          "Promise",
          "ref object"
        ],
        "answer": 0
      },
      {
        "question": "Reducer must…",
        "options": [
          "Mutate state in place",
          "Return new immutable state",
          "Call fetch directly",
          "Modify DOM"
        ],
        "answer": 1
      },
      {
        "question": "dispatch sends…",
        "options": [
          "CSS classes",
          "Action object to reducer",
          "HTML attributes",
          "Git commands"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useReducer } from \"react\";\nfunction reducer(state, action) {\n  switch (action.type) {\n    case \"inc\": return { count: state.count + 1 };\n    case \"reset\": return { count: 0 };\n    default: return state;\n  }\n}\nexport default function App() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {state.count}</p>\n      <button onClick={() => dispatch({ type: \"inc\" })}>+1</button>\n      <button onClick={() => dispatch({ type: \"reset\" })} style={{ marginLeft: 8 }}>Reset</button>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "use-memo-use-callback",
    "title": "useMemo & useCallback",
    "track": "react",
    "level": "advanced",
    "order": 17,
    "estimatedMinutes": 46,
    "summary": "useMemo and useCallback are performance hooks that cache values and functions between renders. This lesson explains referential equality, when optimization helps, and why premature memoization hurts more than it helps.",
    "objectives": [
      "Explain what useMemo and useCallback cache across renders",
      "Identify referential equality problems with object/function props",
      "Apply React.memo with stable callback props",
      "Follow the rule: measure first, memoize when needed"
    ],
    "whatIs": "### Re-render refreshes everything\n\nEvery parent re-render **recreates** inline objects and functions:\n\n```jsx\nfunction Parent() {\n  const [count, setCount] = useState(0);\n  const config = { theme: \"dark\" }; // NEW object every render\n  const onSave = () => save();       // NEW function every render\n  return <Child config={config} onSave={onSave} />;\n}\n```\n\nChild receiving new references may re-render even if data is logically the same.\n\n### useMemo — cache a computed value\n\n```jsx\nconst sorted = useMemo(\n  () => items.slice().sort((a, b) => a.name.localeCompare(b.name)),\n  [items]\n);\n```\n\nRecomputes only when **items** changes.\n\n### useCallback — cache a function\n\n```jsx\nconst onSave = useCallback(() => {\n  save(data);\n}, [data]);\n```\n\nReturns **same function reference** until deps change.\n\n### React.memo — skip child re-render\n\n```jsx\nconst Child = React.memo(function Child({ onSave }) {\n  return <button onClick={onSave}>Save</button>;\n});\n```\n\nWorks when props are **shallow equal** — stable onSave from useCallback helps.\n\n| Hook | Caches |\n|------|--------|\n| useMemo | Value (object, array, number) |\n| useCallback | Function reference |",
    "whyUse": "**useMemo & useCallback** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useMemo & useCallback when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "See new function each render",
        "body": "Log typeof onSave identity in child — changes every parent render."
      },
      {
        "title": "Wrap with useCallback",
        "body": "Stable reference when deps unchanged."
      },
      {
        "title": "Expensive useMemo",
        "body": "Sort 10k items — memoize sorted result."
      },
      {
        "title": "React.memo child",
        "body": "Child skips render when props equal."
      },
      {
        "title": "Don't over-memo",
        "body": "Remove memos — app still works? Keep it simple."
      }
    ],
    "example": "```jsx\nconst TodoRow = React.memo(function TodoRow({ todo, onToggle }) {\n  return (\n    <li>\n      <input type=\"checkbox\" checked={todo.done} onChange={() => onToggle(todo.id)} />\n      {todo.text}\n    </li>\n  );\n});\n\nfunction TodoList({ todos }) {\n  const [filter, setFilter] = useState(\"all\");\n\n  const visible = useMemo(() => {\n    if (filter === \"all\") return todos;\n    return todos.filter(t => filter === \"done\" ? t.done : !t.done);\n  }, [todos, filter]);\n\n  const onToggle = useCallback((id) => {\n    // dispatch or setTodos...\n  }, []);\n\n  return visible.map(t => <TodoRow key={t.id} todo={t} onToggle={onToggle} />);\n}\n```",
    "realWorld": "Virtualized tables (react-window), chart libraries, heavy dashboards. Most CRUD apps never need these hooks.",
    "commonMistakes": "1. **Memoizing everything** — complexity + memory cost\n2. **Wrong deps** — stale callbacks\n3. **useMemo for cheap math** — overhead > savings\n4. **React.memo without stable props** — useless\n5. **Optimizing before measuring** — React DevTools Profiler first",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate useMemo & useCallback.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "useMemo caches…",
        "options": [
          "A computed value",
          "DOM nodes",
          "npm packages",
          "Git branches"
        ],
        "answer": 0
      },
      {
        "question": "useCallback caches…",
        "options": [
          "Function reference",
          "CSS file",
          "Router path",
          "SQL query"
        ],
        "answer": 0
      },
      {
        "question": "Memoization should start after…",
        "options": [
          "Reading package.json",
          "Profiling shows real perf issue",
          "First line of code",
          "Deleting all state"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useMemo, useState } from \"react\";\nexport default function App() {\n  const [nums] = useState([10, 20, 30, 40]);\n  const total = useMemo(() => nums.reduce((a, b) => a + b, 0), [nums]);\n  return <div style={{ padding: \"2rem\" }}><p>Numbers: {nums.join(\", \")}</p><p>Sum (memoized): {total}</p></div>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "custom-hooks",
    "title": "Custom Hooks",
    "track": "react",
    "level": "intermediate",
    "order": 18,
    "estimatedMinutes": 44,
    "summary": "Custom hooks extract reusable stateful logic into functions starting with use. This lesson teaches extracting fetch logic, form helpers, and media queries — the primary reuse mechanism in modern React.",
    "objectives": [
      "Write a custom hook named with use prefix",
      "Extract shared useState + useEffect logic into a hook",
      "Return values and functions from custom hooks",
      "Compose hooks inside other hooks following rules of hooks"
    ],
    "whatIs": "### Custom hook = reusable stateful logic\n\nNot a new React feature — a **convention**: a function that calls hooks.\n\n```jsx\nfunction useWindowWidth() {\n  const [width, setWidth] = useState(window.innerWidth);\n\n  useEffect(() => {\n    const onResize = () => setWidth(window.innerWidth);\n    window.addEventListener(\"resize\", onResize);\n    return () => window.removeEventListener(\"resize\", onResize);\n  }, []);\n\n  return width;\n}\n\nfunction Sidebar() {\n  const width = useWindowWidth();\n  return width < 768 ? <MobileNav /> : <DesktopNav />;\n}\n```\n\n### Naming rule\n\n**Must start with use** — so React (and eslint) know hooks rules apply.\n\n### What to extract\n\n| Good candidate | Bad candidate |\n|----------------|---------------|\n| useFetch, useLocalStorage | useFormatDate (pure, no hooks) |\n| useDebounce | useButton (just JSX — make component) |\n| useAuth from Context | |\n\n```jsx\nfunction useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    const stored = localStorage.getItem(key);\n    return stored ? JSON.parse(stored) : initial;\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}\n```",
    "whyUse": "**Custom Hooks** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Custom Hooks when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Find duplication",
        "body": "Same useEffect fetch in two components — extract."
      },
      {
        "title": "Name useSomething",
        "body": "useDocumentTitle(title) — useEffect only."
      },
      {
        "title": "Return API",
        "body": "Return { data, loading, error } or [value, setValue]."
      },
      {
        "title": "Use in components",
        "body": "const { data } = useUsers(); — component stays thin."
      },
      {
        "title": "Compose hooks",
        "body": "useDashboard calls useUser + useStats internally."
      }
    ],
    "example": "```jsx\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  const toggle = useCallback(() => setOn(v => !v), []);\n  const set = useCallback((v) => setOn(v), []);\n  return { on, toggle, set };\n}\n\nfunction DarkModeButton() {\n  const { on, toggle } = useToggle(false);\n  return (\n    <button onClick={toggle}>{on ? \"Light\" : \"Dark\"}</button>\n  );\n}\n```\n\n**useToggle** reusable anywhere you need boolean flip.",
    "realWorld": "useMediaQuery in every responsive app, useDebounce for search, library hooks (useQuery, useForm). Teams maintain hooks/ folders.",
    "commonMistakes": "1. **Not prefixing use** — breaks rules of hooks lint\n2. **Hooks inside conditions in custom hook** — same rules as components\n3. **Custom hook that only returns JSX** — should be a component\n4. **God hook** — split useAuth vs useAuthPermissions\n5. **Calling custom hook from regular function** — only React components/hooks",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Use React hooks for Custom Hooks.\n\n**Part A — State** — useState with button toggling boolean or counter.\n\n**Part B — Effect** — useEffect logging mount. Optional: cleanup on unmount.\n\n**Part C — Refactor** — Extract custom hook `useToggle()` and use in component.\n\n**Done when:** UI reacts to state; effect runs on mount.",
    "quiz": [
      {
        "question": "Custom hooks must be named…",
        "options": [
          "handleSomething",
          "useSomething",
          "getSomething",
          "onSomething"
        ],
        "answer": 1
      },
      {
        "question": "Custom hooks can call…",
        "options": [
          "Other hooks",
          "Only console.log",
          "SQL",
          "CSS imports only"
        ],
        "answer": 0
      },
      {
        "question": "Pure formatting with no hooks should be…",
        "options": [
          "A custom hook",
          "A regular utility function",
          "A CSS file",
          "useEffect"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return { on, toggle: () => setOn(o => !o) };\n}\nexport default function App() {\n  const { on, toggle } = useToggle();\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <button onClick={toggle}>{on ? \"Hide\" : \"Show\"}</button>\n      {on && <p>Secret content revealed!</p>}\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "data-fetching",
    "title": "Data Fetching with fetch",
    "track": "react",
    "level": "intermediate",
    "order": 19,
    "estimatedMinutes": 46,
    "summary": "Fetching data in React means choosing between useEffect+fetch, TanStack Query, and framework loaders. This lesson compares patterns, loading/error UI, and why server state deserves its own mental model.",
    "objectives": [
      "Implement fetch with useEffect and handle loading/error states",
      "Explain race conditions and cleanup with cancelled flags",
      "Contrast manual fetch vs TanStack Query for server state",
      "Render appropriate UI for loading, error, and success"
    ],
    "whatIs": "### Server state ≠ client state\n\n| Client state | Server state |\n|--------------|--------------|\n| Modal open | User list from API |\n| Input text | Product catalog |\n| useState | fetch / Query |\n\n### Classic useEffect fetch\n\n```jsx\nfunction UserProfile({ userId }) {\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    let cancelled = false;\n    setLoading(true);\n\n    fetch(`/api/users/${userId}`)\n      .then(r => { if (!r.ok) throw new Error(\"Failed\"); return r.json(); })\n      .then(data => { if (!cancelled) setUser(data); })\n      .catch(e => { if (!cancelled) setError(e); })\n      .finally(() => { if (!cancelled) setLoading(false); });\n\n    return () => { cancelled = true; };\n  }, [userId]);\n\n  if (loading) return <Spinner />;\n  if (error) return <p>Error: {error.message}</p>;\n  return <h1>{user.name}</h1>;\n}\n```\n\n### Three UI states (always)\n\n1. **Loading** — spinner or skeleton\n2. **Error** — message + retry\n3. **Success** — data UI\n\n### TanStack Query shorthand\n\n```jsx\nconst { data, isLoading, isError } = useQuery({\n  queryKey: [\"user\", userId],\n  queryFn: () => fetchUser(userId),\n});\n```\n\nCache, dedupe, refetch — built in.",
    "whyUse": "**Data Fetching with fetch** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Data Fetching with fetch when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Three state variables",
        "body": "data, loading, error — always plan UI for each."
      },
      {
        "title": "userId in deps",
        "body": "Change id — refetch. Missing dep = stale data."
      },
      {
        "title": "Cancelled flag",
        "body": "Cleanup prevents setState after unmount."
      },
      {
        "title": "Error handling",
        "body": "if (!res.ok) throw — don't assume JSON success."
      },
      {
        "title": "Compare Query",
        "body": "Same feature with useQuery — note less boilerplate."
      }
    ],
    "example": "```jsx\nasync function fetchPosts() {\n  const res = await fetch(\"https://jsonplaceholder.typicode.com/posts\");\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\n\n// With Query — production pattern\nfunction PostList() {\n  const { data, isLoading, isError, refetch } = useQuery({\n    queryKey: [\"posts\"],\n    queryFn: fetchPosts,\n  });\n\n  if (isLoading) return <p>Loading posts...</p>;\n  if (isError) return <button onClick={() => refetch()}>Retry</button>;\n  return <ul>{data.slice(0, 5).map(p => <li key={p.id}>{p.title}</li>)}</ul>;\n}\n```",
    "realWorld": "Dashboards, social feeds, e-commerce product pages, DevLearn lesson content from API.",
    "commonMistakes": "1. **fetch in render** — infinite loop\n2. **No error UI** — white screen of confusion\n3. **Race condition** — slow request overwrites fast one; use abort or id check\n4. **Forgetting loading state** — flash of empty content\n5. **Caching everything in useState** — reinventing Query poorly",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Data Fetching with fetch by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Data Fetching with fetch example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Data Fetching with fetch: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Data Fetching with fetch to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Fetch on userId change needs userId in…",
        "options": [
          "CSS",
          "useEffect dependency array",
          "JSX className",
          "package.json"
        ],
        "answer": 1
      },
      {
        "question": "cancelled flag in cleanup prevents…",
        "options": [
          "Re-renders",
          "setState on unmounted component",
          "JSX compile",
          "CSS load"
        ],
        "answer": 1
      },
      {
        "question": "Production server state often uses…",
        "options": [
          "TanStack Query or framework data layer",
          "Math.random",
          "Inline styles only",
          "No loading UI"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState, useEffect } from \"react\";\nexport default function App() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    const t = setTimeout(() => {\n      setUsers([{ id: 1, name: \"Alice\" }, { id: 2, name: \"Bob\" }]);\n      setLoading(false);\n    }, 800);\n    return () => clearTimeout(t);\n  }, []);\n  if (loading) return <p style={{ padding: \"2rem\" }}>Loading...</p>;\n  return <ul style={{ padding: \"2rem\" }}>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "tanstack-query",
    "title": "TanStack Query (React Query)",
    "track": "react",
    "level": "intermediate",
    "order": 20,
    "estimatedMinutes": 48,
    "summary": "TanStack Query (React Query) manages server state — caching, loading, errors, refetch. This lesson explains why it replaces fetch+useState in every professional React app.",
    "objectives": [
      "Distinguish server state from client UI state",
      "Describe useQuery with queryKey and queryFn",
      "Handle isLoading, isError, and data states in UI",
      "Explain cache invalidation concept with mutations"
    ],
    "whatIs": "### Two kinds of state\n\n| Type | Examples | Tool |\n|------|----------|------|\n| **Client/UI** | modal open, input text | useState, Zustand |\n| **Server** | users, posts, profile | TanStack Query |\n\n```jsx\nconst { data, isLoading, isError, error } = useQuery({\n  queryKey: [\"users\"],\n  queryFn: () => fetch(\"/api/users\").then(r => r.json()),\n});\n```\n\n**queryKey** — cache identity. Same key = same cached data.\n**queryFn** — async function returning data.\n\n### What Query adds over raw fetch\n\n- **Cache** — second mount instant from cache\n- **Background refetch** — stale data updates quietly\n- **Deduping** — two components, one request\n- **isLoading / isError** — built-in status\n- **invalidateQueries** — refresh after mutation\n\n```jsx\nconst mutation = useMutation({\n  mutationFn: (newTodo) => postTodo(newTodo),\n  onSuccess: () => queryClient.invalidateQueries({ queryKey: [\"todos\"] }),\n});\n```",
    "whyUse": "**TanStack Query (React Query)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TanStack Query (React Query) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Identify server state",
        "body": "Users from API = server. Modal open = client."
      },
      {
        "title": "useQuery shape",
        "body": "queryKey array + queryFn async."
      },
      {
        "title": "Three UI states",
        "body": "loading spinner, error message, data list."
      },
      {
        "title": "queryKey rules",
        "body": "['users'] vs ['users', userId] — include variables."
      },
      {
        "title": "Mutation + invalidate",
        "body": "After POST, invalidate list query — refetch fresh."
      }
    ],
    "example": "```jsx\nfunction UserList() {\n  const { data, isLoading, isError } = useQuery({\n    queryKey: [\"users\"],\n    queryFn: async () => {\n      const res = await fetch(\"/api/users\");\n      if (!res.ok) throw new Error(\"Failed\");\n      return res.json();\n    },\n  });\n\n  if (isLoading) return <p>Loading...</p>;\n  if (isError) return <p>Something went wrong</p>;\n  return (\n    <ul>\n      {data.map(u => <li key={u.id}>{u.name}</li>)}\n    </ul>\n  );\n}\n```",
    "realWorld": "Netflix, Walmart, most SaaS dashboards. Pairs with Next.js App Router on client components.",
    "commonMistakes": "1. **Server data in useState** — duplicate source of truth\n2. **Wrong queryKey** — stale wrong cache\n3. **fetch in render** — infinite loop\n4. **No error UI** — blank screen\n5. **Query for local toggle** — overkill",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand TanStack Query (React Query) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the TanStack Query (React Query) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to TanStack Query (React Query): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain TanStack Query (React Query) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "TanStack Query manages…",
        "options": [
          "CSS",
          "Server/async state",
          "HTML structure",
          "Git branches"
        ],
        "answer": 1
      },
      {
        "question": "queryKey is used for…",
        "options": [
          "CSS class",
          "Cache identity",
          "SQL primary key only",
          "Routing path"
        ],
        "answer": 1
      },
      {
        "question": "After POST mutation, refresh list with…",
        "options": [
          "Delete cache manually only",
          "invalidateQueries",
          "window.reload",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState, useEffect } from \"react\";\nexport default function App() {\n  const [status, setStatus] = useState(\"loading\");\n  const [data, setData] = useState(null);\n  useEffect(() => {\n    const t = setTimeout(() => { setData([\"Todo 1\", \"Todo 2\"]); setStatus(\"success\"); }, 500);\n    return () => clearTimeout(t);\n  }, []);\n  if (status === \"loading\") return <p style={{ padding: \"2rem\" }}>useQuery: loading...</p>;\n  return <ul style={{ padding: \"2rem\" }}>{data.map((t, i) => <li key={i}>{t}</li>)}</ul>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "react-router",
    "title": "React Router",
    "track": "react",
    "level": "intermediate",
    "order": 21,
    "estimatedMinutes": 44,
    "summary": "React Router maps URLs to components — enabling multi-page feel in SPAs without full reloads. This lesson covers BrowserRouter, Routes, Link, URL params, and nested routes.",
    "objectives": [
      "Set up BrowserRouter with Routes and Route elements",
      "Navigate with Link instead of anchor full reloads",
      "Read URL parameters with useParams",
      "Explain client-side routing vs server multi-page apps"
    ],
    "whatIs": "### URL → Component mapping\n\n```jsx\nimport { BrowserRouter, Routes, Route, Link } from \"react-router-dom\";\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to=\"/\">Home</Link>\n        <Link to=\"/about\">About</Link>\n      </nav>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/about\" element={<About />} />\n        <Route path=\"/users/:id\" element={<UserDetail />} />\n        <Route path=\"*\" element={<NotFound />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n```\n\n### Client-side routing\n\n| <a href> | <Link to> |\n|----------|-----------|\n| Full page reload | SPA navigation |\n| Server returns HTML | React swaps component |\n\n### URL params\n\n```jsx\nfunction UserDetail() {\n  const { id } = useParams();\n  return <h1>User {id}</h1>;\n}\n// URL: /users/42 → id = \"42\"\n```\n\n### Nested routes\n\n```jsx\n<Route path=\"/dashboard\" element={<DashboardLayout />}>\n  <Route index element={<Overview />} />\n  <Route path=\"settings\" element={<Settings />} />\n</Route>\n```\n\n**Outlet** in layout renders child route — covered in React Router 6+ layout routes.",
    "whyUse": "**React Router** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for React Router when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Wrap BrowserRouter",
        "body": "Top of app — once."
      },
      {
        "title": "Two routes",
        "body": "Home and About with Link nav."
      },
      {
        "title": "useParams",
        "body": "/posts/:slug — read slug in component."
      },
      {
        "title": "404 route",
        "body": "path='*' catch-all NotFound."
      },
      {
        "title": "Compare Next.js",
        "body": "app/about/page.tsx — file = route, no manual Routes."
      }
    ],
    "example": "```jsx\nfunction App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path=\"/\" element={<Layout />}>\n          <Route index element={<HomePage />} />\n          <Route path=\"products\" element={<ProductList />} />\n          <Route path=\"products/:id\" element={<ProductDetail />} />\n        </Route>\n      </Routes>\n    </BrowserRouter>\n  );\n}\n\nfunction ProductDetail() {\n  const { id } = useParams();\n  const { data } = useQuery({\n    queryKey: [\"product\", id],\n    queryFn: () => fetchProduct(id),\n  });\n  return <h1>{data?.name}</h1>;\n}\n```\n\nRoute param drives Query key — refetch when URL changes.",
    "realWorld": "Admin dashboards, e-commerce SPAs, GitHub-style tab URLs. Next.js App Router for SSR + file routes.",
    "commonMistakes": "1. **<a href=\"/\">** instead of Link — full reload\n2. **Router outside React tree** — hooks break\n3. **Forgetting * route** — blank on unknown URLs\n4. **useParams without :param in path** — undefined\n5. **Mixing Next.js and React Router** — pick one per app",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand React Router by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the React Router example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to React Router: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain React Router to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Link component avoids…",
        "options": [
          "Full page reload",
          "Rendering JSX",
          "State updates",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "useParams reads…",
        "options": [
          "CSS variables",
          "URL path parameters",
          "npm version",
          "useState tuple"
        ],
        "answer": 1
      },
      {
        "question": "Next.js apps typically use…",
        "options": [
          "Manual Routes only",
          "File-based routing",
          "No routing",
          "SQL routes"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nfunction Home() { return <h2>Home Page</h2>; }\nfunction About() { return <h2>About Page</h2>; }\nexport default function App() {\n  const [page, setPage] = useState(\"home\");\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <nav style={{ marginBottom: 16 }}>\n        <button onClick={() => setPage(\"home\")} style={{ marginRight: 8 }}>Home</button>\n        <button onClick={() => setPage(\"about\")}>About</button>\n      </nav>\n      {page === \"home\" ? <Home /> : <About />}\n      <p style={{ color: \"#64748b\", fontSize: 14 }}>Simulates React Router — real apps use &lt;Routes&gt; + &lt;Link&gt;</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "error-boundaries",
    "title": "Error Boundaries",
    "track": "react",
    "level": "advanced",
    "order": 22,
    "estimatedMinutes": 42,
    "summary": "Error boundaries catch JavaScript errors in child components and show fallback UI instead of crashing the whole app. This lesson covers class-based boundaries, what they cannot catch, and modern alternatives.",
    "objectives": [
      "Explain what error boundaries catch and what they miss",
      "Implement getDerivedStateFromError and componentDidCatch",
      "Wrap risky subtrees with an error boundary component",
      "Combine boundaries with logging and retry UI"
    ],
    "whatIs": "### Without boundary: one error kills the tree\n\n```\nUserProfile throws → white screen entire app\n```\n\n**Error boundary** catches render errors in **children**, shows fallback:\n\n```jsx\nclass ErrorBoundary extends React.Component {\n  state = { hasError: false };\n\n  static getDerivedStateFromError(error) {\n    return { hasError: true };\n  }\n\n  componentDidCatch(error, info) {\n    console.error(error, info.componentStack);\n    // send to Sentry\n  }\n\n  render() {\n    if (this.state.hasError) {\n      return <h2>Something went wrong. <button onClick={() => this.setState({ hasError: false })}>Retry</button></h2>;\n    }\n    return this.props.children;\n  }\n}\n\n<ErrorBoundary><RiskyWidget /></ErrorBoundary>\n```\n\n### What boundaries catch / miss\n\n| Catches | Does NOT catch |\n|---------|----------------|\n| Render errors in children | Event handler errors |\n| Lifecycle errors | Async/setTimeout errors |\n| Constructors of children | Server-side errors |\n\n```jsx\n// NOT caught by boundary — use try/catch in handler\nbutton onClick={() => { throw new Error(\"click\"); }}\n```\n\n### No hook yet\n\nAs of React 19, **error boundaries still require class components** — or libraries like react-error-boundary.",
    "whyUse": "**Error Boundaries** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Wrap** third-party widgets, lazy routes, experimental features. **try/catch** in event handlers and async. **Route error.tsx** in Next.js App Router.",
    "steps": [
      {
        "title": "Trigger child error",
        "body": "Component throws if bad prop — see crash."
      },
      {
        "title": "Wrap ErrorBoundary",
        "body": "Fallback UI appears, rest of app works."
      },
      {
        "title": "componentDidCatch log",
        "body": "Log to console — imagine Sentry here."
      },
      {
        "title": "Handler error",
        "body": "Throw in onClick — boundary doesn't catch; try/catch does."
      },
      {
        "title": "Next.js error.tsx",
        "body": "File-based boundary per route segment."
      }
    ],
    "example": "```jsx\nfunction BuggyChart({ data }) {\n  if (!data?.length) throw new Error(\"No chart data\");\n  return <Chart data={data} />;\n}\n\nfunction Dashboard() {\n  return (\n    <div>\n      <Header />\n      <ErrorBoundary>\n        <BuggyChart data={null} />\n      </ErrorBoundary>\n      <Footer />\n    </div>\n  );\n}\n```\n\nHeader and Footer still render when chart fails.",
    "realWorld": "Sentry + error boundaries in production SPAs. Next.js error.tsx and global-error.tsx. react-error-boundary package widely used.",
    "commonMistakes": "1. **Expecting boundary to catch onClick errors**\n2. **Single boundary at root only** — granular boundaries better UX\n3. **No retry/recovery UI** — dead end for user\n4. **Not logging componentDidCatch**\n5. **Trying useErrorBoundary without library** — no built-in hook",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Error Boundaries by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Error Boundaries example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Error Boundaries: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Error Boundaries to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Error boundaries catch errors in…",
        "options": [
          "Child render/lifecycle",
          "Event handlers always",
          "CSS files",
          "setTimeout always"
        ],
        "answer": 0
      },
      {
        "question": "Event handler errors need…",
        "options": [
          "Only error boundary",
          "try/catch in handler",
          "CSS",
          "Portal"
        ],
        "answer": 1
      },
      {
        "question": "React error boundaries currently use…",
        "options": [
          "Class components",
          "useErrorBoundary built-in",
          "CSS only",
          "SQL"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nfunction Buggy({ crash }) { if (crash) throw new Error(\"Render crash!\"); return <p>All good</p>; }\nexport default function App() {\n  const [crash, setCrash] = useState(false);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <button onClick={() => setCrash(true)}>Trigger error</button>\n      <p style={{ color: \"#64748b\" }}>Real apps wrap Buggy in ErrorBoundary with fallback UI</p>\n      {!crash && <Buggy crash={false} />}\n      {crash && <p style={{ color: \"#ef4444\" }}>ErrorBoundary would show: Something went wrong</p>}\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "portals",
    "title": "Portals",
    "track": "react",
    "level": "advanced",
    "order": 23,
    "estimatedMinutes": 38,
    "summary": "Portals render React children into a different DOM node — typically document.body — while keeping the same React tree. This lesson explains modals, tooltips, and escaping overflow:hidden parents.",
    "objectives": [
      "Create a portal with createPortal(child, domNode)",
      "Explain why modals use portals for z-index and overflow",
      "Keep event bubbling through React tree with portals",
      "Mount portal target safely in useEffect"
    ],
    "whatIs": "### Portal = JSX elsewhere in DOM\n\n```jsx\nimport { createPortal } from \"react-dom\";\n\nfunction Modal({ open, onClose, children }) {\n  if (!open) return null;\n\n  return createPortal(\n    <div className=\"overlay\" onClick={onClose}>\n      <div className=\"modal\" onClick={e => e.stopPropagation()}>\n        {children}\n      </div>\n    </div>,\n    document.body\n  );\n}\n```\n\nReact tree: Modal is child of App. **DOM tree:** overlay is direct child of **body**.\n\n### Why not render inline?\n\n```jsx\n<div style={{ overflow: \"hidden\" }}>\n  <Modal />  // clipped by parent!\n</div>\n```\n\nPortals escape **overflow**, **z-index stacking**, **transform** traps.\n\n### Events still bubble in React\n\nClick in portal modal still bubbles to React ancestors of **Modal component** — not DOM ancestors. onClick on App wrapper can still listen.\n\n| Use case | Portal target |\n|----------|---------------|\n| Modal, drawer | document.body |\n| Tooltip | body or container |\n| Toast stack | dedicated #toast-root |",
    "whyUse": "**Portals** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Portals when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "createPortal basics",
        "body": "Render div into document.body."
      },
      {
        "title": "overflow trap demo",
        "body": "Parent overflow:hidden — inline modal clipped, portal fine."
      },
      {
        "title": "stopPropagation",
        "body": "Click modal content doesn't close — overlay click closes."
      },
      {
        "title": "SSR safety",
        "body": "typeof document !== 'undefined' before createPortal in SSR."
      },
      {
        "title": "Dedicated root",
        "body": "<div id='modal-root'> in index.html — cleaner than body."
      }
    ],
    "example": "```jsx\nfunction App() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div className=\"card\" style={{ overflow: \"hidden\", height: 100 }}>\n      <button onClick={() => setOpen(true)}>Open</button>\n      <Modal open={open} onClose={() => setOpen(false)}>\n        <h2>Settings</h2>\n        <p>Portal renders above everything.</p>\n      </Modal>\n    </div>\n  );\n}\n```",
    "realWorld": "Every modal/dialog library. Toast notifications (sonner, react-hot-toast). Date picker popovers.",
    "commonMistakes": "1. **Portal without SSR guard** — document undefined on server\n2. **Forgetting focus trap** — accessibility suffer\n3. **Assuming DOM parent = React parent** for events — React tree wins\n4. **Multiple modals z-index wars** — use stacking context strategy\n5. **Not cleaning up body scroll lock**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Portals by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Portals example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Portals: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Portals to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "createPortal renders into…",
        "options": [
          "A different DOM node",
          "A new React app",
          "CSS file",
          "SQL table"
        ],
        "answer": 0
      },
      {
        "question": "Portals help modals escape…",
        "options": [
          "overflow:hidden parents",
          "useState rules",
          "npm install",
          "TypeScript"
        ],
        "answer": 0
      },
      {
        "question": "React event bubbling with portals follows…",
        "options": [
          "DOM parent chain only",
          "React component tree",
          "CSS cascade",
          "Git history"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div style={{ padding: \"2rem\", position: \"relative\", overflow: \"hidden\", height: 120 }}>\n      <button onClick={() => setOpen(true)}>Open Modal</button>\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>Portal renders modal on document.body — outside overflow:hidden</p>\n      {open && (\n        <div style={{ position: \"fixed\", inset: 0, background: \"rgba(0,0,0,0.5)\", display: \"flex\", alignItems: \"center\", justifyContent: \"center\" }}>\n          <div style={{ background: \"#fff\", padding: 24, borderRadius: 8 }}>\n            <p>Modal (portal pattern)</p>\n            <button onClick={() => setOpen(false)}>Close</button>\n          </div>\n        </div>\n      )}\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "suspense",
    "title": "Suspense & Lazy Loading",
    "track": "react",
    "level": "advanced",
    "order": 24,
    "estimatedMinutes": 44,
    "summary": "Suspense lets components wait for something before rendering — showing a fallback UI. This lesson covers lazy loading, React 18 concurrent features, and pairing Suspense with data fetching frameworks.",
    "objectives": [
      "Wrap lazy components with Suspense and a fallback",
      "Load route chunks with React.lazy and dynamic import",
      "Explain fallback UI while children suspend",
      "Distinguish Suspense for code vs data (framework-specific)"
    ],
    "whatIs": "### Suspense = \"not ready yet, show this\"\n\n```jsx\nimport { Suspense, lazy } from \"react\";\n\nconst SettingsPage = lazy(() => import(\"./SettingsPage\"));\n\nfunction App() {\n  return (\n    <Suspense fallback={<p>Loading page...</p>}>\n      <SettingsPage />\n    </Suspense>\n  );\n}\n```\n\nWhile **SettingsPage** chunk downloads, user sees **fallback**.\n\n### React.lazy — code splitting\n\n```jsx\nconst Chart = lazy(() => import(\"./HeavyChart\"));\n```\n\nBundler creates separate JS file — loaded on demand.\n\n### Mental model\n\n```\nUser navigates → lazy import starts → Suspense shows fallback\n→ chunk arrives → child renders real UI\n```\n\n### Data Suspense (React 18+ / frameworks)\n\nNext.js and Relay can **suspend** on data — same Suspense boundary shows fallback until server data ready. Pattern varies by framework.\n\n| Suspense for | Tool |\n|--------------|------|\n| Code | React.lazy |\n| Data | use() hook, Next.js streaming, Relay |",
    "whyUse": "**Suspense & Lazy Loading** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Suspense & Lazy Loading when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "React.lazy import",
        "body": "Dynamic import() returns promise — lazy wraps it."
      },
      {
        "title": "Suspense fallback",
        "body": "Spinner while chunk loads — throttle network in DevTools to see."
      },
      {
        "title": "Route-level split",
        "body": "Each page lazy — main bundle shrinks."
      },
      {
        "title": "Nested boundaries",
        "body": "Outer page skeleton, inner chart skeleton."
      },
      {
        "title": "Error + Suspense",
        "body": "Lazy reject needs ErrorBoundary sibling."
      }
    ],
    "example": "```jsx\nconst AdminPanel = lazy(() => import(\"./AdminPanel\"));\n\nfunction Router() {\n  return (\n    <ErrorBoundary>\n      <Suspense fallback={<PageSkeleton />}>\n        <Routes>\n          <Route path=\"/admin\" element={<AdminPanel />} />\n        </Routes>\n      </Suspense>\n    </ErrorBoundary>\n  );\n}\n```\n\nErrorBoundary catches lazy load failure (network error).",
    "realWorld": "Next.js loading.js, React.lazy dashboards, Remix deferred loaders. Heavy editors loaded on demand.",
    "commonMistakes": "1. **lazy without Suspense** — React throws\n2. **Default export required** for lazy target module\n3. **One giant Suspense at root** — long generic loading\n4. **Suspense around everything** — over-splitting hurts UX\n5. **Expecting Suspense with raw useEffect fetch** — need Suspense-enabled data source",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Suspense & Lazy Loading by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Suspense & Lazy Loading example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Suspense & Lazy Loading: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Suspense & Lazy Loading to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Suspense fallback shows while…",
        "options": [
          "Children are not ready to render",
          "CSS loads only",
          "Git pushes",
          "npm installs"
        ],
        "answer": 0
      },
      {
        "question": "React.lazy is for…",
        "options": [
          "Code splitting / dynamic import",
          "CSS modules",
          "SQL",
          "useReducer"
        ],
        "answer": 0
      },
      {
        "question": "lazy() requires component to…",
        "options": [
          "Default export",
          "Be a class only",
          "Use CSS",
          "Avoid JSX"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState, useEffect } from \"react\";\nfunction HeavyComponent() { return <h2>Heavy component loaded!</h2>; }\nexport default function App() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { const t = setTimeout(() => setReady(true), 1000); return () => clearTimeout(t); }, []);\n  if (!ready) return <p style={{ padding: \"2rem\" }}>Suspense fallback: Loading chunk...</p>;\n  return <div style={{ padding: \"2rem\" }}><HeavyComponent /></div>;\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "state-management",
    "title": "State Management (Zustand & Redux)",
    "track": "react",
    "level": "advanced",
    "order": 25,
    "estimatedMinutes": 48,
    "summary": "Beyond useState and Context, apps use Zustand, Redux, and Jotai for global client state. This lesson compares when to reach for a store, selectors, and keeping server state out of global stores.",
    "objectives": [
      "Distinguish local, lifted, context, and global store state",
      "Explain Zustand create store with selectors",
      "Describe Redux single store with actions and reducers",
      "Keep server/async data in TanStack Query not Zustand"
    ],
    "whatIs": "### State placement ladder\n\n```\n1. useState (one component)\n2. Lift to parent (siblings)\n3. Context (many readers, moderate updates)\n4. Global store (complex client state, many writers)\n5. TanStack Query (server state — separate category)\n```\n\n### Zustand — minimal global store\n\n```jsx\nimport { create } from \"zustand\";\n\nconst useCartStore = create((set) => ({\n  items: [],\n  add: (item) => set((s) => ({ items: [...s.items, item] })),\n  remove: (id) => set((s) => ({ items: s.items.filter(i => i.id !== id) })),\n}));\n\nfunction CartBadge() {\n  const count = useCartStore(s => s.items.length);\n  return <span>{count}</span>;\n}\n```\n\n**Selector** `s => s.items.length` — component re-renders only when count changes.\n\n### Redux Toolkit — predictable at scale\n\n```jsx\n// slice with reducers + actions\nconst cartSlice = createSlice({\n  name: \"cart\",\n  initialState: { items: [] },\n  reducers: {\n    addItem: (state, action) => { state.items.push(action.payload); }, // Immer inside\n  },\n});\n```\n\nDevTools, middleware, large teams — Redux still common.\n\n### What NOT in global store\n\n| Belongs in store | Belongs in Query |\n|------------------|------------------|\n| UI theme, sidebar open | Users, products |\n| Shopping cart (client) | API pagination cache |\n| Draft form (maybe) | Auth token profile from API |",
    "whyUse": "**State Management (Zustand & Redux)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Zustand** most new apps for simple global client state. **Redux** large teams with existing investment. **Query** all server data. **useState** default until pain appears.",
    "steps": [
      {
        "title": "Map your state",
        "body": "List every state — tag local vs server vs global."
      },
      {
        "title": "Try lift + Context first",
        "body": "Don't jump to Redux on day one."
      },
      {
        "title": "Zustand sketch",
        "body": "create store + useStore(selector) in two components."
      },
      {
        "title": "Selector pattern",
        "body": "Subscribe to slice — not whole store object."
      },
      {
        "title": "Query boundary",
        "body": "API users in useQuery — never duplicated in Zustand."
      }
    ],
    "example": "```jsx\nconst useUIStore = create((set) => ({\n  sidebarOpen: false,\n  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),\n}));\n\nfunction Sidebar() {\n  const open = useUIStore(s => s.sidebarOpen);\n  const toggle = useUIStore(s => s.toggleSidebar);\n  return (\n    <>\n      <button onClick={toggle}>Menu</button>\n      {open && <aside>Nav links</aside>}\n    </>\n  );\n}\n```\n\nUI chrome state — classic global store use case.",
    "realWorld": "Zustand in newer startups. Redux at Walmart, large enterprises. Jotai/Recoil for atomic state. Always Query alongside for APIs.",
    "commonMistakes": "1. **Everything in Redux** — boilerplate fatigue\n2. **Server cache in Zustand** — stale, no refetch story\n3. **No selectors** — entire store subscription re-renders app\n4. **Context for high-frequency updates** — perf pain\n5. **Multiple sources of truth** — same user in Context AND Query",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand State Management (Zustand & Redux) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the State Management (Zustand & Redux) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to State Management (Zustand & Redux): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain State Management (Zustand & Redux) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Server API data belongs in…",
        "options": [
          "Global Zustand store",
          "TanStack Query",
          "CSS file",
          "JSX comments"
        ],
        "answer": 1
      },
      {
        "question": "Zustand selectors help…",
        "options": [
          "Reduce unnecessary re-renders",
          "Load CSS",
          "Parse HTML",
          "Run Git"
        ],
        "answer": 0
      },
      {
        "question": "Start global store when…",
        "options": [
          "First useState",
          "Lifted state and Context become painful",
          "Never",
          "Only for CSS"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\n// Zustand-style pattern simulated with React state at App level\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Global count: {count}</p>\n      <Child onInc={() => setCount(c => c + 1)} count={count} />\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>Zustand: create(store) — shared without prop drilling</p>\n    </div>\n  );\n}\nfunction Child({ count, onInc }) { return <button onClick={onInc}>Inc from child ({count})</button>; }"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "react-hook-form",
    "title": "React Hook Form",
    "track": "react",
    "level": "advanced",
    "order": 26,
    "estimatedMinutes": 44,
    "summary": "React Hook Form minimizes re-renders by using uncontrolled inputs with refs and a register API. This lesson covers register, handleSubmit, validation, and when to pick RHF over hand-rolled controlled forms.",
    "objectives": [
      "Set up useForm with register and handleSubmit",
      "Validate fields with built-in rules or schema resolvers",
      "Display field errors from formState.errors",
      "Compare RHF performance model to all-controlled forms"
    ],
    "whatIs": "### Controlled forms re-render every keystroke\n\nLarge forms with many **useState** fields — expensive.\n\n**React Hook Form** registers inputs via **ref** — less re-render noise.\n\n```jsx\nimport { useForm } from \"react-hook-form\";\n\nfunction SignupForm() {\n  const { register, handleSubmit, formState: { errors } } = useForm();\n\n  function onSubmit(data) {\n    console.log(data);\n  }\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)}>\n      <input {...register(\"email\", { required: \"Email required\", pattern: { value: /\\S+@\\S+/, message: \"Invalid email\" } })} />\n      {errors.email && <span>{errors.email.message}</span>}\n\n      <input type=\"password\" {...register(\"password\", { minLength: { value: 8, message: \"Min 8 chars\" } })} />\n      {errors.password && <span>{errors.password.message}</span>}\n\n      <button type=\"submit\">Sign up</button>\n    </form>\n  );\n}\n```\n\n**register** spreads name, ref, onChange, onBlur onto input.\n\n### handleSubmit\n\nOnly calls **onSubmit** if validation passes — runs validators first.\n\n### Zod resolver (common add-on)\n\n```jsx\nimport { zodResolver } from \"@hookform/resolvers/zod\";\nuseForm({ resolver: zodResolver(schema) });\n```\n\nSchema validation in one place — TypeScript inference with Zod.",
    "whyUse": "**React Hook Form** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**RHF** multi-field forms, registration, settings. **Controlled useState** tiny 1–2 field demos. **Server Actions** forms in Next.js may use RHF or native.",
    "steps": [
      {
        "title": "register one field",
        "body": "{...register('name', { required: true })}"
      },
      {
        "title": "handleSubmit",
        "body": "Prevents default + validates + onSubmit(data)."
      },
      {
        "title": "Show errors",
        "body": "errors.name?.message under input."
      },
      {
        "title": "watch() selective",
        "body": "Subscribe to one field when needed."
      },
      {
        "title": "Zod resolver sketch",
        "body": "Single schema object — same rules front + back."
      }
    ],
    "example": "```jsx\nconst { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({\n  defaultValues: { title: \"\", body: \"\" },\n});\n\nasync function onSubmit(data) {\n  await api.createPost(data);\n}\n\n<button disabled={isSubmitting}>Save</button>\n```\n\n**isSubmitting** built in — no manual loading state for submit.",
    "realWorld": "SaaS admin forms, checkout, content editors, DevLearn-style multi-step wizards with @hookform/resolvers.",
    "commonMistakes": "1. **Mixing controlled value + register** — conflicts\n2. **Not spreading register** — missing ref connection\n3. **Validation only on submit** — configure mode: 'onChange' if needed\n4. **Ignoring isSubmitting** — double submit bugs\n5. **RHF for single checkbox** — useState fine",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for React Hook Form.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "register() connects input via…",
        "options": [
          "ref and native registration",
          "CSS only",
          "SQL",
          "useReducer only"
        ],
        "answer": 0
      },
      {
        "question": "handleSubmit runs onSubmit only when…",
        "options": [
          "Validation passes",
          "Page reloads",
          "CSS loads",
          "Random chance"
        ],
        "answer": 0
      },
      {
        "question": "RHF reduces re-renders by…",
        "options": [
          "Uncontrolled ref-based inputs",
          "Removing all inputs",
          "Using CSS only",
          "Avoiding forms"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [email, setEmail] = useState(\"\");\n  const [err, setErr] = useState(\"\");\n  const submit = e => {\n    e.preventDefault();\n    setErr(email.includes(\"@\") ? \"\" : \"Valid email required\");\n  };\n  return (\n    <form style={{ padding: \"2rem\" }} onSubmit={submit}>\n      <input value={email} onChange={e => setEmail(e.target.value)} placeholder=\"email@example.com\" />\n      {err && <p style={{ color: \"#ef4444\" }}>{err}</p>}\n      <button type=\"submit\">Submit</button>\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>RHF: register() + Zod — less re-renders than controlled</p>\n    </form>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "typescript-react",
    "title": "TypeScript with React",
    "track": "react",
    "level": "advanced",
    "order": 27,
    "estimatedMinutes": 48,
    "summary": "TypeScript adds static types to React components, props, events, and hooks. This lesson teaches typing function components, generic props, event handlers, and common patterns in .tsx codebases.",
    "objectives": [
      "Type component props with interface or type alias",
      "Type event handlers with React.ChangeEvent and React.MouseEvent",
      "Type useState and useRef with explicit generics",
      "Use children typing and component prop patterns safely"
    ],
    "whatIs": "### Typed function component\n\n```tsx\ntype ButtonProps = {\n  label: string;\n  onClick: () => void;\n  disabled?: boolean;\n};\n\nfunction Button({ label, onClick, disabled = false }: ButtonProps) {\n  return (\n    <button onClick={onClick} disabled={disabled}>\n      {label}\n    </button>\n  );\n}\n```\n\n**?** = optional prop. **= false** default in destructuring.\n\n### Event types\n\n```tsx\nfunction SearchInput() {\n  const [q, setQ] = useState(\"\");\n\n  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {\n    setQ(e.target.value);\n  };\n\n  return <input value={q} onChange={handleChange} />;\n}\n```\n\n| Event | Type |\n|-------|------|\n| input change | ChangeEvent<HTMLInputElement> |\n| button click | MouseEvent<HTMLButtonElement> |\n| form submit | FormEvent<HTMLFormElement> |\n\n### Typed state and ref\n\n```tsx\nconst [user, setUser] = useState<User | null>(null);\nconst inputRef = useRef<HTMLInputElement>(null);\n```\n\n### children\n\n```tsx\ntype CardProps = {\n  title: string;\n  children: React.ReactNode;\n};\n```\n\n**ReactNode** accepts JSX, string, number, null, fragments.",
    "whyUse": "**TypeScript with React** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TypeScript with React when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Props interface",
        "body": "Define UserCardProps — apply to function args."
      },
      {
        "title": "Event typing",
        "body": "ChangeEvent<HTMLInputElement> on onChange."
      },
      {
        "title": "useState generic",
        "body": "useState<Todo[]>([]) — empty array inference fix."
      },
      {
        "title": "Optional vs required",
        "body": "? and default values — compile errors on missing required."
      },
      {
        "title": "Extend HTML attrs",
        "body": "ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>"
      }
    ],
    "example": "```tsx\ntype Todo = { id: string; text: string; done: boolean };\n\ntype TodoListProps = {\n  items: Todo[];\n  onToggle: (id: string) => void;\n};\n\nfunction TodoList({ items, onToggle }: TodoListProps) {\n  return (\n    <ul>\n      {items.map(item => (\n        <li key={item.id}>\n          <input\n            type=\"checkbox\"\n            checked={item.done}\n            onChange={() => onToggle(item.id)}\n          />\n          {item.text}\n        </li>\n      ))}\n    </ul>\n  );\n}\n```\n\n**onToggle: (id: string) => void** documents callback contract.",
    "realWorld": "Every Next.js TypeScript app. Design systems ship .tsx with exported prop types. Zod infers types for forms.",
    "commonMistakes": "1. **any everywhere** — defeats TypeScript\n2. **Wrong event type** — HTMLSelectElement vs HTMLInputElement\n3. **useState([]) without generic** — infers never[]\n4. **children: JSX.Element** too narrow — use ReactNode\n5. **Forgetting ref null** — useRef<HTMLInputElement>(null) + optional chaining",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for TypeScript with React.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "Component props are commonly typed with…",
        "options": [
          "interface or type",
          "CSS class",
          "SQL schema",
          "Git config"
        ],
        "answer": 0
      },
      {
        "question": "Input onChange event type is…",
        "options": [
          "ChangeEvent<HTMLInputElement>",
          "MouseEvent only",
          "Promise<void>",
          "any only"
        ],
        "answer": 0
      },
      {
        "question": "children should often be typed as…",
        "options": [
          "React.ReactNode",
          "number only",
          "void",
          "CSSProperties only"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "function Greeting({ name, role }) {\n  return <p>Hello {name}, role: {role}</p>;\n}\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <Greeting name=\"Alice\" role=\"Developer\" />\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>// TS: interface Props &#123; name: string; role: string &#125;</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "vite-react",
    "title": "Vite + React Setup",
    "track": "react",
    "level": "intermediate",
    "order": 28,
    "estimatedMinutes": 42,
    "summary": "Vite is the modern default for new React SPAs — instant dev server, fast HMR, and Rollup production builds. This lesson covers project structure, scripts, env variables, and how Vite differs from Next.js.",
    "objectives": [
      "Scaffold a React app with Vite and describe project layout",
      "Explain dev server HMR vs full page reload",
      "Use import.meta.env for environment variables",
      "Contrast Vite SPA with Next.js full-stack framework"
    ],
    "whatIs": "### Create Vite React project\n\n```bash\nnpm create vite@latest my-app -- --template react-ts\ncd my-app && npm install && npm run dev\n```\n\n### Key files\n\n| File | Role |\n|------|------|\n| index.html | Entry HTML — script points to main.tsx |\n| src/main.tsx | ReactDOM.createRoot mount |\n| src/App.tsx | Root component |\n| vite.config.ts | Plugins, aliases, proxy |\n\n```tsx\n// main.tsx\nimport { StrictMode } from \"react\";\nimport { createRoot } from \"react-dom/client\";\nimport App from \"./App\";\n\ncreateRoot(document.getElementById(\"root\")!).render(\n  <StrictMode><App /></StrictMode>\n);\n```\n\n### Vite vs CRA vs Next\n\n| Tool | Type |\n|------|------|\n| **Vite** | SPA bundler — client-only default |\n| **CRA** | Legacy — avoid new projects |\n| **Next.js** | React framework — SSR, routing, API |\n\n### Env variables\n\n```bash\n# .env — must prefix VITE_ for client exposure\nVITE_API_URL=https://api.example.com\n```\n\n```tsx\nfetch(import.meta.env.VITE_API_URL + \"/users\");\n```\n\nNever put secrets in VITE_ vars — they ship to browser.",
    "whyUse": "**Vite + React Setup** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Vite + React Setup when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Scaffold project",
        "body": "npm create vite — pick react-ts template."
      },
      {
        "title": "Trace boot flow",
        "body": "index.html → main.tsx → App.tsx."
      },
      {
        "title": "HMR experiment",
        "body": "Edit App — instant update without full reload."
      },
      {
        "title": "Add VITE_ env",
        "body": "Read import.meta.env in component."
      },
      {
        "title": "Build output",
        "body": "npm run build → dist/ static assets."
      }
    ],
    "example": "```ts\n// vite.config.ts\nimport { defineConfig } from \"vite\";\nimport react from \"@vitejs/plugin-react\";\n\nexport default defineConfig({\n  plugins: [react()],\n  server: {\n    proxy: {\n      \"/api\": \"http://localhost:3001\",\n    },\n  },\n});\n```\n\n**proxy** avoids CORS in dev — /api calls forward to backend.",
    "realWorld": "Internal admin panels, Storybook, prototype SPAs. Many teams: Vite SPA + separate API server.",
    "commonMistakes": "1. **Secret in VITE_ env** — exposed in bundle\n2. **Expecting file routing** — add React Router manually\n3. **Using process.env** — Vite uses import.meta.env\n4. **No base path** for subdirectory deploy — set base in config\n5. **Choosing Vite when you need SSR** — use Next.js",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Vite + React Setup by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Vite + React Setup example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Vite + React Setup: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Vite + React Setup to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Vite client env vars must be prefixed…",
        "options": [
          "REACT_",
          "VITE_",
          "NEXT_",
          "NODE_"
        ],
        "answer": 1
      },
      {
        "question": "Vite default output is…",
        "options": [
          "Client SPA bundle",
          "Next.js server",
          "Native iOS app",
          "SQL database"
        ],
        "answer": 0
      },
      {
        "question": "import.meta.env is used in…",
        "options": [
          "Vite",
          "Plain HTML only",
          "SQL",
          "Git"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "export default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>Vite + React</h1>\n      <p>npm create vite@latest → npm run dev → npm run build</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "css-in-react",
    "title": "Styling React (CSS Modules, Tailwind)",
    "track": "react",
    "level": "intermediate",
    "order": 29,
    "estimatedMinutes": 44,
    "summary": "React apps style UI with plain CSS, CSS Modules, Tailwind, CSS-in-JS, or component libraries. This lesson compares approaches, colocation, and what DevLearn / modern stacks typically choose.",
    "objectives": [
      "Apply inline styles and className in React components",
      "Use CSS Modules for scoped class names",
      "Explain Tailwind utility-first workflow in JSX",
      "Compare CSS-in-JS tradeoffs vs static CSS"
    ],
    "whatIs": "### Four common approaches\n\n| Approach | Scoping | Example |\n|----------|---------|---------|\n| **Global CSS** | None | import './App.css' |\n| **CSS Modules** | File-local classes | styles.card |\n| **Tailwind** | Utility classes | className=\"flex p-4\" |\n| **CSS-in-JS** | Generated classes | styled.div |\n\n### className in React\n\n```jsx\nimport styles from \"./Card.module.css\";\n\nfunction Card({ children }) {\n  return <div className={styles.card}>{children}</div>;\n}\n```\n\n**CSS Modules** hash class names — no global collisions.\n\n### Tailwind in JSX\n\n```jsx\n<button className=\"rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700\">\n  Save\n</button>\n```\n\nUtilities colocated with markup — fast prototyping, consistent spacing scale.\n\n### Inline styles\n\n```jsx\n<div style={{ display: \"flex\", gap: 8, padding: \"1rem\" }} />\n```\n\nCamelCase properties, object value. Good for **dynamic** values from props.\n\n### CSS-in-JS (styled-components, Emotion)\n\nRuntime or compile-time CSS from JS — declining vs Tailwind + Modules in new projects.",
    "whyUse": "**Styling React (CSS Modules, Tailwind)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Tailwind** rapid UI + design tokens. **Modules** component-scoped without utility noise. **Inline** dynamic computed styles. **MUI/Chakra** pre-built component styling.",
    "steps": [
      {
        "title": "className string",
        "body": "Static classes from global CSS."
      },
      {
        "title": "CSS Module import",
        "body": "styles.title — see hashed class in DevTools."
      },
      {
        "title": "Tailwind utilities",
        "body": "flex gap-2 p-4 — responsive md: prefixes."
      },
      {
        "title": "Dynamic inline",
        "body": "style={{ width: pct + '%' }} from state."
      },
      {
        "title": "Pick one stack",
        "body": "Document team choice — avoid mixing 3 systems."
      }
    ],
    "example": "```jsx\nimport styles from \"./Badge.module.css\";\n\nfunction Badge({ status, children }) {\n  const color = status === \"ok\" ? \"#22c55e\" : \"#ef4444\";\n  return (\n    <span\n      className={`${styles.badge} flex items-center gap-1`}\n      style={{ borderColor: color }}\n    >\n      <span className={styles.dot} style={{ background: color }} />\n      {children}\n    </span>\n  );\n}\n```\n\nModules for structure, inline for dynamic color — hybrid is normal.",
    "realWorld": "Tailwind + shadcn in Next.js apps. CSS Modules in older codebases. MUI at enterprises. DevLearn uses Tailwind-style utilities.",
    "commonMistakes": "1. **class instead of className**\n2. **Global CSS naming collisions** — BEM or Modules\n3. **Tailwind without design tokens** — inconsistent spacing\n4. **Inline everything** — hard to maintain\n5. **CSS-in-JS perf on huge pages** — measure if issues arise",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Styling React (CSS Modules, Tailwind) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Styling React (CSS Modules, Tailwind) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Styling React (CSS Modules, Tailwind): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Styling React (CSS Modules, Tailwind) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "CSS Modules scope styles via…",
        "options": [
          "Hashed local class names",
          "Global !important",
          "SQL",
          "useState"
        ],
        "answer": 0
      },
      {
        "question": "Tailwind uses…",
        "options": [
          "Utility classes in className",
          "Only inline styles",
          "SQL queries",
          "Git hooks"
        ],
        "answer": 0
      },
      {
        "question": "Dynamic width from state often uses…",
        "options": [
          "style prop object",
          "SQL",
          "useReducer only",
          "Portal"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "export default function App() {\n  const btn = { padding: \"8px 16px\", background: \"#2563eb\", color: \"#fff\", border: \"none\", borderRadius: 6, cursor: \"pointer\" };\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <button style={btn}>Inline styles</button>\n      <p style={{ marginTop: 16, fontSize: 14, color: \"#64748b\" }}>Production: Tailwind className=\"px-4 py-2 bg-blue-500 ...\"</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "testing-react",
    "title": "Testing React (Vitest & RTL)",
    "track": "react",
    "level": "advanced",
    "order": 30,
    "estimatedMinutes": 46,
    "summary": "Testing React means unit tests for logic, component tests for behavior, and E2E for full flows. This lesson covers React Testing Library, Vitest, user-centric queries, and what to test in components.",
    "objectives": [
      "Write a component test with React Testing Library render and screen",
      "Query by role and accessible name instead of implementation details",
      "Simulate user events with userEvent or fireEvent",
      "Distinguish unit, integration, and E2E test scope"
    ],
    "whatIs": "### Testing pyramid for React\n\n```\n        E2E (Playwright)     — few, slow, high confidence\n       Integration (RTL)     — component + children\n      Unit (pure functions)  — reducers, utils, hooks\n```\n\n### React Testing Library philosophy\n\n**Test like a user** — not internal state or class names.\n\n```tsx\nimport { render, screen } from \"@testing-library/react\";\nimport userEvent from \"@testing-library/user-event\";\nimport { Counter } from \"./Counter\";\n\ntest(\"increments count on click\", async () => {\n  const user = userEvent.setup();\n  render(<Counter />);\n\n  await user.click(screen.getByRole(\"button\", { name: /increment/i }));\n\n  expect(screen.getByText(\"Count: 1\")).toBeInTheDocument();\n});\n```\n\n### Query priority\n\n| Prefer | Avoid |\n|--------|-------|\n| getByRole | getByTestId (last resort) |\n| getByLabelText | querySelector('.btn-primary') |\n| getByText | Implementation class names |\n\n### Vitest + RTL setup (Vite)\n\n```bash\nnpm i -D vitest @testing-library/react @testing-library/jest-dom jsdom\n```\n\nFast, ESM-native — pairs with Vite projects.",
    "whyUse": "**Testing React (Vitest & RTL)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**RTL** component behavior. **Vitest/Jest** unit tests. **Playwright** critical user journeys (login, checkout). **Don't** test implementation details or every line.",
    "steps": [
      {
        "title": "render + screen",
        "body": "Render Greeting — getByText('Hello')."
      },
      {
        "title": "getByRole button",
        "body": "Find button by accessible name."
      },
      {
        "title": "userEvent click",
        "body": "Simulate click — assert DOM change."
      },
      {
        "title": "Test reducer pure",
        "body": "todoReducer test without render — fast unit."
      },
      {
        "title": "One Playwright smoke",
        "body": "Homepage loads — E2E complement."
      }
    ],
    "example": "```tsx\ntest(\"shows error when email empty\", async () => {\n  const user = userEvent.setup();\n  render(<SignupForm />);\n\n  await user.click(screen.getByRole(\"button\", { name: /sign up/i }));\n\n  expect(await screen.findByText(/email required/i)).toBeInTheDocument();\n});\n```\n\n**findBy** waits for async appearance — validation message after submit.",
    "realWorld": "GitHub Actions running Vitest on PRs. Playwright for e-commerce checkout. Storybook interaction tests.",
    "commonMistakes": "1. **Testing state directly** — test visible outcome\n2. **getByTestId everywhere** — misses a11y bugs\n3. **Not awaiting userEvent** — flaky tests\n4. **Snapshot-only tests** — brittle, low signal\n5. **Testing third-party libs** — trust their tests",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for Testing React (Vitest & RTL).\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "RTL prefers queries like…",
        "options": [
          "getByRole",
          "Private state access",
          "CSS file parse",
          "Git log"
        ],
        "answer": 0
      },
      {
        "question": "userEvent simulates…",
        "options": [
          "Real user interactions",
          "SQL queries",
          "npm install",
          "CSS compile"
        ],
        "answer": 0
      },
      {
        "question": "Pure reducer functions test best as…",
        "options": [
          "Unit tests without render",
          "E2E only",
          "Manual QA only",
          "CSS tests"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "import { useState } from \"react\";\nexport default function App() {\n  const [n, setN] = useState(0);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {n}</p>\n      <button onClick={() => setN(n + 1)} aria-label=\"Increment\">+1</button>\n      <pre style={{ fontSize: 12, color: \"#64748b\" }}>{'test(\"increments\", () => {\\n  click(screen.getByRole(\"button\", { name: /increment/i }));\\n  expect(screen.getByText(\"Count: 1\"));\\n});'}</pre>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "nextjs-intro",
    "title": "Next.js App Router",
    "track": "react",
    "level": "advanced",
    "order": 31,
    "estimatedMinutes": 48,
    "summary": "Next.js is the React framework for production — file routing, server components, API routes, and optimized builds. This lesson maps App Router basics and when to choose Next over Vite SPA.",
    "objectives": [
      "Explain App Router file-based routing with page.tsx and layout.tsx",
      "Distinguish Server Components from Client Components",
      "Describe when to add 'use client' directive",
      "List Next.js benefits: SSR, SEO, image optimization"
    ],
    "whatIs": "### Next.js = React + opinions + infrastructure\n\n```\napp/\n  layout.tsx      # wraps all pages\n  page.tsx        # route /\n  about/\n    page.tsx      # route /about\n  blog/\n    [slug]/\n      page.tsx    # route /blog/:slug\n```\n\n**File system = routes** — no manual React Router config.\n\n### Server vs Client Components (App Router)\n\n| Server Component (default) | Client Component |\n|--------------------------|------------------|\n| Runs on server | Runs in browser |\n| Can fetch DB directly | useState, useEffect, onClick |\n| No useState | 'use client' at top |\n\n```tsx\n// app/users/page.tsx — Server Component\nasync function UsersPage() {\n  const users = await fetch(\"https://api.example.com/users\").then(r => r.json());\n  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n}\n```\n\n```tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport function LikeButton() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```\n\n### Why teams pick Next.js\n\n- **SEO** — HTML from server\n- **Performance** — automatic code splitting, Image component\n- **Full-stack** — Route Handlers, Server Actions\n- **Vercel deploy** — zero config (optional)",
    "whyUse": "**Next.js App Router** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Next.js App Router when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Map app/ folder",
        "body": "page.tsx = route segment. layout wraps children."
      },
      {
        "title": "Server fetch",
        "body": "async page component — no useEffect for initial data."
      },
      {
        "title": "Add use client",
        "body": "Interactive island — button with useState."
      },
      {
        "title": "loading.tsx",
        "body": "Suspense fallback per route — file convention."
      },
      {
        "title": "Compare Vite",
        "body": "SPA client-only vs Next server+client split."
      }
    ],
    "example": "```tsx\n// app/dashboard/layout.tsx\nexport default function DashboardLayout({ children }) {\n  return (\n    <div className=\"flex\">\n      <aside>Sidebar</aside>\n      <main>{children}</main>\n    </div>\n  );\n}\n\n// app/dashboard/page.tsx\nexport default async function DashboardPage() {\n  const stats = await getStats(); // server function\n  return <h1>Revenue: {stats.revenue}</h1>;\n}\n```\n\nLayout persists across navigations — sidebar doesn't remount.",
    "realWorld": "Vercel, Netflix marketing, Notion web, DevLearn, most YC startups shipping React to production.",
    "commonMistakes": "1. **useState in Server Component** — compile error; add use client\n2. **use client on everything** — lose server benefits\n3. **fetch in Client Component when Server works** — slower, worse SEO\n4. **Pages Router vs App Router confusion** — learn App Router for new projects\n5. **Ignoring caching/revalidate** — stale data surprises",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Next.js App Router by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Next.js App Router example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Next.js App Router: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Next.js App Router to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "app/page.tsx maps to route…",
        "options": [
          "/",
          "/page",
          "/app only",
          "/api"
        ],
        "answer": 0
      },
      {
        "question": "use client directive means…",
        "options": [
          "Runs in browser with hooks/events",
          "SQL only",
          "CSS only",
          "Server-only"
        ],
        "answer": 0
      },
      {
        "question": "Server Components can…",
        "options": [
          "Fetch data on server without useEffect",
          "Use onClick directly",
          "Access window",
          "Use useState"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "export default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>Next.js App Router</h1>\n      <p>app/page.tsx → routes. \"use client\" for hooks. This app uses Next.js!</p>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "react-ecosystem",
    "title": "React Ecosystem Overview",
    "track": "react",
    "level": "advanced",
    "order": 32,
    "estimatedMinutes": 44,
    "summary": "React's power is its ecosystem — routers, state, forms, UI kits, meta-frameworks, and native mobile. This lesson maps the landscape so you know what to learn next and what each tool replaces.",
    "objectives": [
      "Name core ecosystem categories: routing, data, forms, UI, meta-frameworks",
      "Match common problems to recommended libraries",
      "Explain React Native for mobile vs React DOM for web",
      "Build a learning roadmap from fundamentals to production stack"
    ],
    "whatIs": "### Ecosystem map\n\n```\n                    React (UI library)\n                          |\n        +--------+--------+--------+--------+\n        |        |        |        |        |\n     Routing   Data     Forms     UI      Meta\n        |        |        |        |        |\n   React Router Query   RHF    shadcn    Next.js\n   (SPA)      SWR      Formik   MUI      Remix\n              Apollo           Chakra   Expo (RN)\n```\n\n### Problem → tool cheat sheet\n\n| Problem | Reach for |\n|---------|-----------|\n| URL routing in SPA | React Router |\n| Server/API state | TanStack Query |\n| Global UI state | Zustand |\n| Big forms | react-hook-form + Zod |\n| Accessible primitives | Radix UI |\n| Styled components fast | shadcn + Tailwind |\n| Full-stack React web | Next.js |\n| Mobile apps | React Native + Expo |\n| Animation | Framer Motion |\n| Tables | TanStack Table |\n\n### React Native\n\nSame component mental model — **View**, **Text**, **Pressable** instead of div/span/button. Expo simplifies builds.\n\n```jsx\n// React Native — not DOM\n<View><Text>Hello</Text></View>\n```\n\n### What stays constant\n\nComponents, props, state, hooks, composition — **learn once**, apply across web (DOM), native (iOS/Android), and SSR (Next).",
    "whyUse": "**React Ecosystem Overview** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for React Ecosystem Overview when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Audit DevLearn stack",
        "body": "Next.js + React + Tailwind + ? — identify each layer."
      },
      {
        "title": "Pick data layer",
        "body": "Query for APIs — write one sentence why."
      },
      {
        "title": "Pick form stack",
        "body": "RHF + Zod for typed validation."
      },
      {
        "title": "UI kit decision",
        "body": "shadcn vs MUI — team preference table."
      },
      {
        "title": "Roadmap 3 months",
        "body": "Fundamentals → Router → Query → Next → Testing."
      }
    ],
    "example": "```\nProduction React web stack (2026 common):\n\n- Next.js App Router (framework)\n- TypeScript (language)\n- Tailwind + shadcn (UI)\n- TanStack Query (server state)\n- Zustand (light client global)\n- react-hook-form + Zod (forms)\n- Vitest + RTL + Playwright (testing)\n- Vercel or similar (hosting)\n```\n\nYou don't need every package day one — add when pain appears.",
    "realWorld": "Job postings list React + TypeScript + Next.js + Query. Mobile teams add React Native. Enterprise may require MUI + Redux.",
    "commonMistakes": "1. **Installing everything day one** — analysis paralysis\n2. **Ignoring fundamentals for frameworks** — hooks still matter\n3. **Redux by default in 2026** — often Zustand + Query enough\n4. **Learning React Native before React DOM** — harder without web base\n5. **Chasing every new library** — depth on core beats breadth on hype",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand React Ecosystem Overview by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the React Ecosystem Overview example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to React Ecosystem Overview: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain React Ecosystem Overview to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "TanStack Query solves…",
        "options": [
          "Server/async data caching",
          "CSS scoping",
          "Mobile builds",
          "Git merges"
        ],
        "answer": 0
      },
      {
        "question": "React Native targets…",
        "options": [
          "iOS and Android apps",
          "SQL databases",
          "CSS preprocessors",
          "Git hosting"
        ],
        "answer": 0
      },
      {
        "question": "Next.js is a…",
        "options": [
          "Meta-framework on React",
          "CSS library only",
          "Database",
          "Testing tool only"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "sandpack-react",
    "sandpackFiles": {
      "/App.js": "export default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>React Ecosystem</h1>\n      <ul>\n        <li>UI: shadcn / Radix</li>\n        <li>Data: TanStack Query</li>\n        <li>Forms: RHF + Zod</li>\n        <li>Deploy: Vercel + Next.js</li>\n      </ul>\n    </div>\n  );\n}"
    },
    "sandpackTemplate": "react"
  }
];
