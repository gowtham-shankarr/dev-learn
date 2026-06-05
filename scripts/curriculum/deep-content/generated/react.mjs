/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const REACT_GENERATED = {
  "what-is-react": {
    "estimatedMinutes": 31,
    "summary": "React is a JavaScript library for building user interfaces with reusable components — not a full framework.",
    "objectives": [
      "Explain what React is",
      "Understand component-based UI",
      "Compare React to Angular/Vue",
      "See a minimal React component"
    ],
    "whatIs": "**React** is a **UI library** for building interfaces with **components**. Per [roadmap.sh/react](https://roadmap.sh/react), React handles the view layer — you bring routing, forms, and data tools from its ecosystem.\n\n```\nReact app = Components + State + Hooks + Ecosystem (Router, Query, etc.)\n```\n\nReact uses a **virtual DOM** to efficiently update the browser when state changes.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nexport default function App() {\n  return (\n    <div>\n      <h1>Hello React!</h1>\n      <p>UI built from components.</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>Hello React!</h1>\n      <p>React builds UI with reusable components.</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain What is React? in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "- **Component reuse** — build once, use everywhere\n- **Huge ecosystem** — Next.js, React Router, TanStack Query\n- **Job market** — most frontend roles list React\n- **Facebook/Meta** — powers Instagram, WhatsApp Web",
    "whenToUse": "**Reach for What is React? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<h1>Hello React!</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<p>UI built from components.</p>\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nexport default function App() {\n  return (\n    <div>\n      <h1>Hello React!</h1>\n      <p>UI built from components.</p>\n    </div>\n  );\n}\n```",
    "realWorld": "Netflix, Airbnb, Discord, and this DevLearn app (Next.js + React).",
    "commonMistakes": "1. **Skipping the example** — reading about What is React? without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — What is React? connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **What is React?**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "React is primarily a…",
        "options": [
          "Database",
          "UI library",
          "CSS preprocessor",
          "Server"
        ],
        "answer": 1
      },
      {
        "question": "React UI is built from…",
        "options": [
          "SQL tables",
          "Components",
          "Git branches",
          "Docker"
        ],
        "answer": 1
      },
      {
        "question": "When state changes, React…",
        "options": [
          "Deletes the page",
          "Re-renders affected UI",
          "Reloads server",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of What is React??",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn What is React??",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "jsx": {
    "estimatedMinutes": 34,
    "summary": "JSX lets you write HTML-like syntax in JavaScript — it compiles to React.createElement calls.",
    "objectives": [
      "Write valid JSX",
      "Embed JavaScript expressions in {}",
      "Use className and htmlFor",
      "Return single parent elements"
    ],
    "whatIs": "**JSX** = JavaScript XML syntax extension.\n\n```jsx\nconst name = \"Alice\";\nconst element = <h1>Hello, {name}!</h1>;\n```\n\nRules:\n- One parent element (or Fragment `<></>`)\n- `className` not `class`\n- `htmlFor` not `for`\n- Self-close: `<img />`, `<br />`\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst user = { name: \"Bob\", age: 25 };\nreturn (\n  <>\n    <h1 className=\"title\">Hello, {user.name}!</h1>\n    <p>Age: {user.age}</p>\n  </>\n);\n\nconst user = { name: \"Bob\", score: 95 };\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1 className=\"title\">Hello, {user.name}!</h1>\n      <p>Score: <strong>{user.score}</strong></p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain JSX in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**JSX** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for JSX when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst user = { name: \"Bob\", age: 25 };\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<h1 className=\"title\">Hello, {user.name}!</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<p>Age: {user.age}</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst user = { name: \"Bob\", age: 25 };\nreturn (\n  <>\n    <h1 className=\"title\">Hello, {user.name}!</h1>\n    <p>Age: {user.age}</p>\n  </>\n);\n```",
    "realWorld": "Every .tsx/.jsx file in React projects. Next.js, Vite, and Create React App all compile JSX.",
    "commonMistakes": "1. **Skipping the example** — reading about JSX without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — JSX connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **JSX**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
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
          "CSS",
          "String literal only"
        ],
        "answer": 1
      },
      {
        "question": "Multiple siblings need…",
        "options": [
          "Separate files",
          "Fragment or parent wrapper",
          "SQL",
          "npm"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of JSX?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn JSX?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "functional-components": {
    "estimatedMinutes": 32,
    "summary": "Modern React uses function components — plain functions that return JSX. Class components are legacy.",
    "objectives": [
      "Create function components",
      "Compose components together",
      "Export and import components",
      "Know why functions replaced classes"
    ],
    "whatIs": "```jsx\nfunction Welcome({ name }) {\n  return <h2>Welcome, {name}!</h2>;\n}\n\nexport default function App() {\n  return <Welcome name=\"Developer\" />;\n}\n```\n\nroadmap.sh focuses on **functional components** + **hooks** — not class lifecycle methods.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction Badge({ label }) {\n  return <span style={{ background: \"#2563eb\", color: \"#fff\", padding: \"4px 8px\", borderRadius: 4 }}>{label}</span>;\n}\n\nfunction Badge({ label }) {\n  return <span style={{ background: \"#2563eb\", color: \"#fff\", padding: \"4px 8px\", borderRadius: 4 }}>{label}</span>;\n}\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\", display: \"flex\", gap: \"0.5rem\" }}>\n      <Badge label=\"React\" />\n      <Badge label=\"Hooks\" />\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Functional Components in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Functional Components** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Functional Components when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction Badge({ label }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn <span style={{ background: \"#2563eb\", color: \"#fff\", padding: \"4px 8px\", borderRadius: 4 }}>{label}</span>;\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction Badge({ label }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn <span style={{ background: \"#2563eb\", color: \"#fff\", padding: \"4px 8px\", borderRadius: 4 }}>{label}</span>;\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nfunction Badge({ label }) {\n  return <span style={{ background: \"#2563eb\", color: \"#fff\", padding: \"4px 8px\", borderRadius: 4 }}>{label}</span>;\n}\n```",
    "realWorld": "100% of modern React codebases use function components. Class components only in legacy code.",
    "commonMistakes": "1. **Skipping the example** — reading about Functional Components without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Functional Components connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Functional Components**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Component names must be…",
        "options": [
          "lowercase",
          "PascalCase",
          "UPPERCASE",
          "snake_case"
        ],
        "answer": 1
      },
      {
        "question": "Function components return…",
        "options": [
          "JSON",
          "JSX",
          "SQL",
          "CSS file"
        ],
        "answer": 1
      },
      {
        "question": "Modern React prefers…",
        "options": [
          "Class components",
          "Function components",
          "jQuery",
          "PHP"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Functional Components?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Functional Components?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "components-props": {
    "estimatedMinutes": 35,
    "summary": "Props pass data from parent to child — read-only inputs that make components reusable.",
    "objectives": [
      "Pass props to child components",
      "Destructure props",
      "Set default prop values",
      "Understand one-way data flow"
    ],
    "whatIs": "**Props** (properties) = arguments to components.\n\n```jsx\nfunction Greeting({ name, role }) {\n  return <h2>Hello, {name}! ({role})</h2>;\n}\n<Greeting name=\"Alice\" role=\"Developer\" />\n```\n\nProps flow **down** only — children cannot mutate parent props.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction Greeting({ name, role }) {\n  return <h2>Hello, {name}! Role: {role}</h2>;\n}\n\nfunction Greeting({ name, role }) {\n  return <h2>Hello, {name}! Role: {role}</h2>;\n}\nexport default function App() {\n  return <div style={{ padding: \"2rem\" }}><Greeting name=\"Developer\" role=\"Student\" /></div>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Components & Props in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Components & Props** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Components & Props when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction Greeting({ name, role }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn <h2>Hello, {name}! Role: {role}</h2>;\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction Greeting({ name, role }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn <h2>Hello, {name}! Role: {role}</h2>;\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nfunction Greeting({ name, role }) {\n  return <h2>Hello, {name}! Role: {role}</h2>;\n}\n```",
    "realWorld": "Button components accept variant, size, onClick props. Design systems are prop-driven APIs.",
    "commonMistakes": "1. **Skipping the example** — reading about Components & Props without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Components & Props connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Components & Props**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Props flow…",
        "options": [
          "Child to parent",
          "Parent to child",
          "Sideways only",
          "From database"
        ],
        "answer": 1
      },
      {
        "question": "Props are…",
        "options": [
          "Mutable by child",
          "Read-only",
          "CSS only",
          "Global variables"
        ],
        "answer": 1
      },
      {
        "question": "<Card>text</Card> passes text as…",
        "options": [
          "props.text",
          "props.children",
          "props.class",
          "state"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Components & Props?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Components & Props?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "props-vs-state": {
    "estimatedMinutes": 30,
    "summary": "Props are external inputs; state is internal data that changes over time and triggers re-renders.",
    "objectives": [
      "Distinguish props from state",
      "Know when to lift state up",
      "Avoid duplicating state",
      "Follow single source of truth"
    ],
    "whatIs": "| | Props | State |\n|--|-------|-------|\n| Source | Parent | Component itself |\n| Mutable | No (read-only) | Yes (via setState) |\n| Changes | Parent re-renders | setState/useState |\n| Use for | Configuration | Interactive UI |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Props: label from parent. State: clicked count internal.\nfunction Button({ label }) {\n  const [clicks, setClicks] = useState(0);\n  return <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;\n}\n\nimport { useState } from \"react\";\nfunction Button({ label }) {\n  const [clicks, setClicks] = useState(0);\n  return <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;\n}\nexport default function App() {\n  return <div style={{ padding: \"2rem\" }}><Button label=\"Click me\" /></div>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Props vs State in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Props vs State** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Props vs State when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction Button({ label }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst [clicks, setClicks] = useState(0);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\n// Props: label from parent. State: clicked count internal.\nfunction Button({ label }) {\n  const [clicks, setClicks] = useState(0);\n  return <button onClick={() => setClicks(c => c + 1)}>{label} ({clicks})</button>;\n}\n```",
    "realWorld": "Form fields: value in state, onChange updates state. Theme: context or state, not props from every parent.",
    "commonMistakes": "1. **Skipping the example** — reading about Props vs State without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Props vs State connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Props vs State**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "State is updated with…",
        "options": [
          "props.name = x",
          "setState / setter from useState",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Props come from…",
        "options": [
          "Child",
          "Parent",
          "localStorage only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Shared sibling state should…",
        "options": [
          "Stay in each child",
          "Lift to common parent",
          "Go in CSS",
          "Use SQL"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Props vs State?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Props vs State?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "use-state": {
    "estimatedMinutes": 38,
    "summary": "useState adds reactive state to function components — call the setter to update UI.",
    "objectives": [
      "Use useState for primitive and object state",
      "Update state with setter function",
      "Understand re-render on state change",
      "Avoid direct mutation"
    ],
    "whatIs": "```jsx\nimport { useState } from \"react\";\n\nconst [count, setCount] = useState(0);\nsetCount(count + 1);\nsetCount(prev => prev + 1); // safer for rapid updates\n```\n\nCalling `setCount` schedules a re-render with the new value.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst [count, setCount] = useState(0);\n<button onClick={() => setCount(c => c + 1)}>+1</button>\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n      <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>Reset</button>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain useState Hook in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**useState Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useState Hook when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst [count, setCount] = useState(0);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<button onClick={() => setCount(c => c + 1)}>+1</button>\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst [count, setCount] = useState(0);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst [count, setCount] = useState(0);\n<button onClick={() => setCount(c => c + 1)}>+1</button>\n```",
    "realWorld": "Every interactive React component uses useState or a state library built on similar patterns.",
    "commonMistakes": "1. **Skipping the example** — reading about useState Hook without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — useState Hook connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **useState Hook**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "useState returns…",
        "options": [
          "One value",
          "Array [value, setter]",
          "Promise",
          "DOM node"
        ],
        "answer": 1
      },
      {
        "question": "setCount(c => c + 1) is…",
        "options": [
          "Invalid",
          "Functional update",
          "CSS",
          "Mutation"
        ],
        "answer": 1
      },
      {
        "question": "Direct state mutation…",
        "options": [
          "Triggers re-render",
          "Does not trigger re-render",
          "Deletes component",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of useState Hook?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn useState Hook?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "events-react": {
    "estimatedMinutes": 31,
    "summary": "React events use camelCase (onClick) and pass functions — SyntheticEvent wraps native events.",
    "objectives": [
      "Handle onClick, onChange, onSubmit",
      "Pass event handlers as functions",
      "Prevent default form behavior",
      "Pass arguments to handlers"
    ],
    "whatIs": "```jsx\n<button onClick={() => setOpen(true)}>Open</button>\n<input onChange={(e) => setText(e.target.value)} />\n<form onSubmit={(e) => { e.preventDefault(); save(); }}>\n```\n\nDon't call the function in JSX: `onClick={handleClick()}` runs immediately — use `onClick={handleClick}`.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction handleClick() { alert(\"Clicked!\"); }\n<button onClick={handleClick}>Click</button>\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [text, setText] = useState(\"\");\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <input value={text} onChange={e => setText(e.target.value)} placeholder=\"Type here\" />\n      <p>Preview: {text}</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Events in React in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Events in React** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Events in React when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction handleClick() { alert(\"Clicked!\"); }\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<button onClick={handleClick}>Click</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst [text, setText] = useState(\"\");\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nfunction handleClick() { alert(\"Clicked!\"); }\n<button onClick={handleClick}>Click</button>\n```",
    "realWorld": "Every button, form, and keyboard shortcut in React apps uses synthetic events.",
    "commonMistakes": "1. **Skipping the example** — reading about Events in React without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Events in React connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Events in React**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "React click handler is…",
        "options": [
          "onclick",
          "onClick",
          "OnClick",
          "click"
        ],
        "answer": 1
      },
      {
        "question": "onClick={save()} is wrong because…",
        "options": [
          "Typo",
          "Calls save on every render",
          "Needs CSS",
          "Needs SQL"
        ],
        "answer": 1
      },
      {
        "question": "Form submit needs…",
        "options": [
          "e.preventDefault() to avoid reload",
          "Nothing",
          "SQL",
          "iframe"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Events in React?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Events in React?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "conditional-rendering": {
    "estimatedMinutes": 32,
    "summary": "Show different UI based on state — &&, ternary, or early return.",
    "objectives": [
      "Use ternary in JSX",
      "Use && for show/hide",
      "Return null to render nothing",
      "Avoid nested ternary soup"
    ],
    "whatIs": "**Conditional Rendering** is a core topic in React UI development. Show different UI based on state — &&, ternary, or early return.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n{loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}\n{items.length === 0 && <p>No items yet.</p>}\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [loggedIn, setLoggedIn] = useState(false);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      {loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}\n      <button onClick={() => setLoggedIn(!loggedIn)}>{loggedIn ? \"Logout\" : \"Login\"}</button>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Conditional Rendering in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Conditional Rendering** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Conditional Rendering when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n{loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n{items.length === 0 && <p>No items yet.</p>}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst [loggedIn, setLoggedIn] = useState(false);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\n{loggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}\n{items.length === 0 && <p>No items yet.</p>}\n```",
    "realWorld": "GitHub shows login button or avatar. Netflix shows loading skeleton then content.",
    "commonMistakes": "1. **Skipping the example** — reading about Conditional Rendering without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Conditional Rendering connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Conditional Rendering**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "condition ? A : B is…",
        "options": [
          "Loop",
          "Ternary",
          "Hook",
          "Import"
        ],
        "answer": 1
      },
      {
        "question": "{error && <Msg />} hides when error is…",
        "options": [
          "truthy",
          "falsy",
          "string only",
          "number only"
        ],
        "answer": 1
      },
      {
        "question": "return null means…",
        "options": [
          "Crash",
          "Render nothing",
          "Render zero",
          "CSS error"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Conditional Rendering?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Conditional Rendering?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "lists-keys": {
    "estimatedMinutes": 33,
    "summary": "Render arrays with map() — each item needs a stable unique key for efficient reconciliation.",
    "objectives": [
      "Render lists with map()",
      "Assign unique key props",
      "Know why index keys are risky",
      "Filter and sort before map"
    ],
    "whatIs": "**Lists & Keys** is a core topic in React UI development. Render arrays with map() — each item needs a stable unique key for efficient reconciliation.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n{todos.map(todo => (\n  <li key={todo.id}>{todo.text}</li>\n))}\n\nconst skills = [\"HTML\", \"CSS\", \"JavaScript\", \"React\", \"TypeScript\"];\nexport default function App() {\n  return (\n    <ul style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      {skills.map(skill => <li key={skill}>{skill}</li>)}\n    </ul>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Lists & Keys in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Lists & Keys** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Lists & Keys when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n{todos.map(todo => (\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<li key={todo.id}>{todo.text}</li>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n))}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst skills = [\"HTML\", \"CSS\", \"JavaScript\", \"React\", \"TypeScript\"];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\n{todos.map(todo => (\n  <li key={todo.id}>{todo.text}</li>\n))}\n```",
    "realWorld": "Twitter feed, shopping cart, admin tables — all keyed lists.",
    "commonMistakes": "1. **Skipping the example** — reading about Lists & Keys without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Lists & Keys connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Lists & Keys**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Lists in React use…",
        "options": [
          "for loop in JSX",
          "map()",
          "SQL",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "key should be…",
        "options": [
          "Random each render",
          "Stable unique per item",
          "Always 0",
          "Omitted"
        ],
        "answer": 1
      },
      {
        "question": "key={index} is risky when…",
        "options": [
          "List never changes",
          "List reorders",
          "List is empty",
          "List is static text"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Lists & Keys?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Lists & Keys?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "forms-controlled": {
    "estimatedMinutes": 37,
    "summary": "Controlled inputs — React state is the single source of truth for form field values.",
    "objectives": [
      "Build controlled text inputs",
      "Handle checkbox and select",
      "Submit forms in React",
      "Compare controlled vs uncontrolled"
    ],
    "whatIs": "```jsx\nconst [email, setEmail] = useState(\"\");\n<input value={email} onChange={e => setEmail(e.target.value)} />\n```\n\n**Controlled** = React state drives value. **Uncontrolled** = DOM holds value (use ref).\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst [name, setName] = useState(\"\");\n<form onSubmit={e => { e.preventDefault(); alert(name); }}>\n  <input value={name} onChange={e => setName(e.target.value)} />\n</form>\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [email, setEmail] = useState(\"\");\n  const [pass, setPass] = useState(\"\");\n  return (\n    <form style={{ padding: \"2rem\" }} onSubmit={e => { e.preventDefault(); alert(\"Submitted: \" + email); }}>\n      <div><input type=\"email\" value={email} onChange={e => setEmail(e.target.value)} placeholder=\"Email\" /></div>\n      <div><input type=\"password\" value={pass} onChange={e => setPass(e.target.value)} placeholder=\"Password\" /></div>\n      <button type=\"submit\">Login</button>\n    </form>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Forms & Controlled Inputs in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Forms & Controlled Inputs** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Forms & Controlled Inputs when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst [name, setName] = useState(\"\");\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<form onSubmit={e => { e.preventDefault(); alert(name); }}>\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<input value={name} onChange={e => setName(e.target.value)} />\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</form>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst [name, setName] = useState(\"\");\n<form onSubmit={e => { e.preventDefault(); alert(name); }}>\n  <input value={name} onChange={e => setName(e.target.value)} />\n</form>\n```",
    "realWorld": "Login forms, search bars, settings pages. react-hook-form on roadmap.sh for scale.",
    "commonMistakes": "1. **Skipping the example** — reading about Forms & Controlled Inputs without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Forms & Controlled Inputs connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Forms & Controlled Inputs**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Controlled input has…",
        "options": [
          "No value",
          "value tied to state",
          "Only CSS",
          "ref only"
        ],
        "answer": 1
      },
      {
        "question": "Missing onChange with value causes…",
        "options": [
          "Faster typing",
          "Read-only field",
          "SQL error",
          "Auto submit"
        ],
        "answer": 1
      },
      {
        "question": "Form submit in React needs…",
        "options": [
          "preventDefault",
          "page reload",
          "SQL",
          "iframe"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Forms & Controlled Inputs?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Forms & Controlled Inputs?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "use-effect": {
    "estimatedMinutes": 40,
    "summary": "useEffect runs side effects after render — fetch data, subscriptions, DOM sync, timers.",
    "objectives": [
      "Use useEffect with dependencies",
      "Clean up subscriptions on unmount",
      "Avoid infinite effect loops",
      "Separate concerns into multiple effects"
    ],
    "whatIs": "```jsx\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]); // runs when count changes\n\nuseEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id); // cleanup\n}, []);\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nuseEffect(() => {\n  document.title = \"Count: \" + count;\n}, [count]);\n\nimport { useState, useEffect } from \"react\";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  useEffect(() => { document.title = \"Count: \" + count; }, [count]);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {count} (check browser tab title)</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain useEffect Hook in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**useEffect Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useEffect Hook when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nuseEffect(() => {\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ndocument.title = \"Count: \" + count;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}, [count]);\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nimport { useState, useEffect } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nuseEffect(() => {\n  document.title = \"Count: \" + count;\n}, [count]);\n```",
    "realWorld": "Data fetching, WebSocket connections, IntersectionObserver, React Router scroll restoration.",
    "commonMistakes": "1. **Skipping the example** — reading about useEffect Hook without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — useEffect Hook connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **useEffect Hook**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "useEffect runs after…",
        "options": [
          "Build compiles",
          "Render/paint",
          "Git push",
          "CSS loads"
        ],
        "answer": 1
      },
      {
        "question": "[] dependency means…",
        "options": [
          "Every render",
          "Mount only",
          "Never",
          "On unmount only"
        ],
        "answer": 1
      },
      {
        "question": "Cleanup prevents…",
        "options": [
          "Re-renders",
          "Memory leaks from subscriptions",
          "JSX",
          "Props"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of useEffect Hook?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn useEffect Hook?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "use-ref": {
    "estimatedMinutes": 32,
    "summary": "useRef holds mutable values that persist across renders without triggering re-renders — DOM refs and timers.",
    "objectives": [
      "Access DOM elements with ref",
      "Store mutable values without re-render",
      "Understand ref vs state",
      "Use forwardRef basics"
    ],
    "whatIs": "```jsx\nconst inputRef = useRef(null);\ninputRef.current.focus();\n\nconst renderCount = useRef(0);\nrenderCount.current += 1; // no re-render\n```\n\n**ref.current** is mutable. Changing it does NOT re-render.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst inputRef = useRef(null);\n<button onClick={() => inputRef.current.focus()}>Focus</button>\n<input ref={inputRef} />\n\nimport { useRef } from \"react\";\nexport default function App() {\n  const inputRef = useRef(null);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <input ref={inputRef} placeholder=\"Click Focus\" />\n      <button onClick={() => inputRef.current?.focus()} style={{ marginLeft: 8 }}>Focus</button>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain useRef Hook in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**useRef Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useRef Hook when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst inputRef = useRef(null);\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<button onClick={() => inputRef.current.focus()}>Focus</button>\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<input ref={inputRef} />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nimport { useRef } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst inputRef = useRef(null);\n<button onClick={() => inputRef.current.focus()}>Focus</button>\n<input ref={inputRef} />\n```",
    "realWorld": "Auto-focus search boxes, chart libraries needing DOM node, avoiding stale closure in intervals.",
    "commonMistakes": "1. **Skipping the example** — reading about useRef Hook without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — useRef Hook connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **useRef Hook**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Changing ref.current…",
        "options": [
          "Re-renders",
          "Does not re-render",
          "Deletes component",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": "ref on input gives…",
        "options": [
          "CSS class",
          "DOM node access",
          "SQL",
          "Props"
        ],
        "answer": 1
      },
      {
        "question": "useRef(null) initial value…",
        "options": [
          "undefined always",
          ".current starts as null",
          "Is state",
          "Is prop"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of useRef Hook?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn useRef Hook?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "lifting-state": {
    "estimatedMinutes": 34,
    "summary": "When siblings need shared data, move state to their closest common parent and pass via props.",
    "objectives": [
      "Identify when to lift state",
      "Share state between siblings",
      "Pass callbacks down",
      "Maintain single source of truth"
    ],
    "whatIs": "**Lifting State Up** is a core topic in React UI development. When siblings need shared data, move state to their closest common parent and pass via props.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <><Input value={text} onChange={setText} /><Preview text={text} /></>;\n}\n\nimport { useState } from \"react\";\nfunction Input({ value, onChange }) {\n  return <input value={value} onChange={e => onChange(e.target.value)} placeholder=\"Type...\" />;\n}\nfunction Preview({ text }) { return <p>Preview: {text}</p>; }\nexport default function App() {\n  const [text, setText] = useState(\"\");\n  return <div style={{ padding: \"2rem\" }}><Input value={text} onChange={setText} /><Preview text={text} /></div>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Lifting State Up in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Lifting State Up** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Lifting State Up when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction Parent() {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst [text, setText] = useState(\"\");\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn <><Input value={text} onChange={setText} /><Preview text={text} /></>;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nfunction Parent() {\n  const [text, setText] = useState(\"\");\n  return <><Input value={text} onChange={setText} /><Preview text={text} /></>;\n}\n```",
    "realWorld": "Shopping cart count in header + sidebar, search query in input + results list.",
    "commonMistakes": "1. **Skipping the example** — reading about Lifting State Up without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Lifting State Up connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Lifting State Up**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Lift state to…",
        "options": [
          "Random child",
          "Common parent",
          "CSS file",
          "Database"
        ],
        "answer": 1
      },
      {
        "question": "Siblings share data via…",
        "options": [
          "Direct props to each other",
          "Parent state + props",
          "CSS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Single source of truth means…",
        "options": [
          "Many copies of state",
          "One state location",
          "No state",
          "Global CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Lifting State Up?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Lifting State Up?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "composition": {
    "estimatedMinutes": 32,
    "summary": "Compose UI with children, slots, and small components — prefer composition over inheritance.",
    "objectives": [
      "Use children prop for flexible wrappers",
      "Build layout components",
      "Compose specialized components",
      "Avoid prop explosion"
    ],
    "whatIs": "**Composition Patterns** is a core topic in React UI development. Compose UI with children, slots, and small components — prefer composition over inheritance.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction Layout({ children }) {\n  return <main style={{ padding: 20 }}>{children}</main>;\n}\n\nfunction Card({ title, children }) {\n  return (\n    <div style={{ border: \"1px solid #e2e8f0\", borderRadius: 8, padding: 16, maxWidth: 320 }}>\n      <h3 style={{ marginTop: 0 }}>{title}</h3>\n      {children}\n    </div>\n  );\n}\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <Card title=\"Skills\"><ul><li>React</li><li>TypeScript</li></ul></Card>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Composition Patterns in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Composition Patterns** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Composition Patterns when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction Layout({ children }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn <main style={{ padding: 20 }}>{children}</main>;\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction Card({ title, children }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nfunction Layout({ children }) {\n  return <main style={{ padding: 20 }}>{children}</main>;\n}\n```",
    "realWorld": "Radix/shadcn Slot pattern. Page layouts in Next.js app router.",
    "commonMistakes": "1. **Skipping the example** — reading about Composition Patterns without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Composition Patterns connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Composition Patterns**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "children prop is…",
        "options": [
          "CSS class",
          "Content between component tags",
          "State hook",
          "Router"
        ],
        "answer": 1
      },
      {
        "question": "React prefers…",
        "options": [
          "Inheritance",
          "Composition",
          "SQL",
          "Tables for layout"
        ],
        "answer": 1
      },
      {
        "question": "Card with children allows…",
        "options": [
          "Only text",
          "Any nested JSX",
          "CSS only",
          "No customization"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Composition Patterns?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Composition Patterns?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "context-api": {
    "estimatedMinutes": 37,
    "summary": "Context shares data across the tree without prop drilling — theme, auth, locale.",
    "objectives": [
      "Create Context with createContext",
      "Provide value with Provider",
      "Consume with useContext",
      "Know when NOT to use Context"
    ],
    "whatIs": "```jsx\nconst ThemeContext = createContext(\"light\");\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value=\"dark\">\n      <Toolbar />\n    </ThemeContext.Provider>\n  );\n}\nfunction Toolbar() {\n  const theme = useContext(ThemeContext);\n  return <p>Theme: {theme}</p>;\n}\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst ThemeContext = createContext(\"light\");\nconst theme = useContext(ThemeContext);\n\nimport { createContext, useContext, useState } from \"react\";\nconst ThemeContext = createContext(\"light\");\nfunction ThemedText() {\n  const theme = useContext(ThemeContext);\n  return <p style={{ color: theme === \"dark\" ? \"#fff\" : \"#000\", background: theme === \"dark\" ? \"#1e293b\" : \"#f8fafc\", padding: 16, borderRadius: 8 }}>Theme: {theme}</p>;\n}\nexport default function App() {\n  const [theme, setTheme] = useState(\"light\");\n  return (\n    <ThemeContext.Provider value={theme}>\n      <div style={{ padding: \"2rem\" }}>\n        <ThemedText />\n        <button onClick={() => setTheme(t => t === \"light\" ? \"dark\" : \"light\")}>Toggle</button>\n      </div>\n    </ThemeContext.Provider>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Context API in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Context API** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Context API when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst ThemeContext = createContext(\"light\");\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst theme = useContext(ThemeContext);\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { createContext, useContext, useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst ThemeContext = createContext(\"light\");\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nfunction ThemedText() {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst ThemeContext = createContext(\"light\");\nconst theme = useContext(ThemeContext);\n```",
    "realWorld": "next-themes, auth providers, React Router location context.",
    "commonMistakes": "1. **Skipping the example** — reading about Context API without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Context API connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Context API**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "useContext reads from…",
        "options": [
          "CSS",
          "Nearest Provider above",
          "Child components",
          "npm"
        ],
        "answer": 1
      },
      {
        "question": "Context solves…",
        "options": [
          "Slow CSS",
          "Prop drilling",
          "SQL queries",
          "HTML validation"
        ],
        "answer": 1
      },
      {
        "question": "Provider wraps…",
        "options": [
          "Only one component",
          "Subtree that needs the value",
          "Only CSS",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Context API?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Context API?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "use-reducer": {
    "estimatedMinutes": 37,
    "summary": "useReducer manages complex state with actions and a reducer — like Redux locally.",
    "objectives": [
      "Write a reducer function",
      "Dispatch actions",
      "Compare useReducer vs useState",
      "Model complex form or wizard state"
    ],
    "whatIs": "```jsx\nfunction reducer(state, action) {\n  switch (action.type) {\n    case \"increment\": return { count: state.count + 1 };\n    case \"reset\": return { count: 0 };\n    default: return state;\n  }\n}\nconst [state, dispatch] = useReducer(reducer, { count: 0 });\ndispatch({ type: \"increment\" });\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ndispatch({ type: \"increment\" });\n\nimport { useReducer } from \"react\";\nfunction reducer(state, action) {\n  switch (action.type) {\n    case \"inc\": return { count: state.count + 1 };\n    case \"reset\": return { count: 0 };\n    default: return state;\n  }\n}\nexport default function App() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {state.count}</p>\n      <button onClick={() => dispatch({ type: \"inc\" })}>+1</button>\n      <button onClick={() => dispatch({ type: \"reset\" })} style={{ marginLeft: 8 }}>Reset</button>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain useReducer Hook in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**useReducer Hook** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useReducer Hook when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ndispatch({ type: \"increment\" });\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { useReducer } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nfunction reducer(state, action) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nswitch (action.type) {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ncase \"inc\": return { count: state.count + 1 };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\ndispatch({ type: \"increment\" });\n```",
    "realWorld": "Redux Toolkit, useReducer for complex modals, game state.",
    "commonMistakes": "1. **Skipping the example** — reading about useReducer Hook without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — useReducer Hook connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **useReducer Hook**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Reducer must be…",
        "options": [
          "Async with fetch",
          "Pure function",
          "CSS",
          "Class method only"
        ],
        "answer": 1
      },
      {
        "question": "dispatch sends…",
        "options": [
          "CSS",
          "Actions",
          "HTML",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "useReducer vs useState…",
        "options": [
          "Always useReducer",
          "useReducer for complex state",
          "Never useReducer",
          "Same always"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of useReducer Hook?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn useReducer Hook?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "use-memo-use-callback": {
    "estimatedMinutes": 35,
    "summary": "Memoize expensive calculations and stable function references — optimize re-renders carefully.",
    "objectives": [
      "Use useMemo for expensive computations",
      "Use useCallback for stable callbacks",
      "Know when memoization helps vs hurts",
      "Pair with React.memo"
    ],
    "whatIs": "**useMemo & useCallback** is a core topic in React UI development. Memoize expensive calculations and stable function references — optimize re-renders carefully.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst total = useMemo(() => items.reduce((s, i) => s + i.price, 0), [items]);\n\nimport { useMemo, useState } from \"react\";\nexport default function App() {\n  const [nums] = useState([10, 20, 30, 40]);\n  const total = useMemo(() => nums.reduce((a, b) => a + b, 0), [nums]);\n  return <div style={{ padding: \"2rem\" }}><p>Numbers: {nums.join(\", \")}</p><p>Sum (memoized): {total}</p></div>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain useMemo & useCallback in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**useMemo & useCallback** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for useMemo & useCallback when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst total = useMemo(() => items.reduce((s, i) => s + i.price, 0), [items]);\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { useMemo, useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst [nums] = useState([10, 20, 30, 40]);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst total = useMemo(() => nums.reduce((a, b) => a + b, 0), [nums]);\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst total = useMemo(() => items.reduce((s, i) => s + i.price, 0), [items]);\n```",
    "realWorld": "Data tables with 1000 rows, virtualized lists, chart libraries.",
    "commonMistakes": "1. **Skipping the example** — reading about useMemo & useCallback without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — useMemo & useCallback connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **useMemo & useCallback**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "useMemo caches…",
        "options": [
          "DOM node",
          "Computed value",
          "CSS file",
          "Git repo"
        ],
        "answer": 1
      },
      {
        "question": "useCallback returns…",
        "options": [
          "New function every render",
          "Stable function reference",
          "State",
          "Context"
        ],
        "answer": 1
      },
      {
        "question": "Memoize when…",
        "options": [
          "Always",
          "Measured performance need",
          "Never",
          "Only CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of useMemo & useCallback?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn useMemo & useCallback?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "custom-hooks": {
    "estimatedMinutes": 36,
    "summary": "Extract reusable stateful logic into custom hooks — functions starting with use.",
    "objectives": [
      "Create custom hooks",
      "Share logic between components",
      "Follow rules of hooks",
      "Build useLocalStorage, useFetch patterns"
    ],
    "whatIs": "```jsx\nfunction useCounter(initial = 0) {\n  const [count, setCount] = useState(initial);\n  const inc = () => setCount(c => c + 1);\n  const reset = () => setCount(initial);\n  return { count, inc, reset };\n}\n// Usage: const { count, inc } = useCounter(10);\n```\n\nCustom hooks **share logic**, not state — each call gets own state.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return { on, toggle: () => setOn(o => !o) };\n}\n\nimport { useState } from \"react\";\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return { on, toggle: () => setOn(o => !o) };\n}\nexport default function App() {\n  const { on, toggle } = useToggle();\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <button onClick={toggle}>{on ? \"Hide\" : \"Show\"}</button>\n      {on && <p>Secret content revealed!</p>}\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Custom Hooks in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Custom Hooks** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Custom Hooks when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction useToggle(initial = false) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst [on, setOn] = useState(initial);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn { on, toggle: () => setOn(o => !o) };\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nfunction useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  return { on, toggle: () => setOn(o => !o) };\n}\n```",
    "realWorld": "useMediaQuery, useDebounce, TanStack Query's useQuery is essentially a custom hook.",
    "commonMistakes": "1. **Skipping the example** — reading about Custom Hooks without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Custom Hooks connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Custom Hooks**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Custom hooks must start with…",
        "options": [
          "get",
          "use",
          "on",
          "handle"
        ],
        "answer": 1
      },
      {
        "question": "Two useCounter() calls have…",
        "options": [
          "Shared state",
          "Separate state",
          "No state",
          "CSS state"
        ],
        "answer": 1
      },
      {
        "question": "Hooks rules apply…",
        "options": [
          "Only in App",
          "Inside custom hooks too",
          "Never",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Custom Hooks?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Custom Hooks?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "data-fetching": {
    "estimatedMinutes": 39,
    "summary": "Load server data in useEffect with fetch — loading, error, and data states.",
    "objectives": [
      "Fetch JSON in useEffect",
      "Handle loading and error UI",
      "Abort requests on unmount",
      "Know limitations vs TanStack Query"
    ],
    "whatIs": "```jsx\nconst [data, setData] = useState(null);\nconst [loading, setLoading] = useState(true);\n\nuseEffect(() => {\n  fetch(\"https://api.example.com/users\")\n    .then(r => r.json())\n    .then(setData)\n    .catch(console.error)\n    .finally(() => setLoading(false));\n}, []);\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nif (loading) return <p>Loading...</p>;\nif (error) return <p>Error!</p>;\nreturn <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n\nimport { useState, useEffect } from \"react\";\nexport default function App() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    const t = setTimeout(() => {\n      setUsers([{ id: 1, name: \"Alice\" }, { id: 2, name: \"Bob\" }]);\n      setLoading(false);\n    }, 800);\n    return () => clearTimeout(t);\n  }, []);\n  if (loading) return <p style={{ padding: \"2rem\" }}>Loading...</p>;\n  return <ul style={{ padding: \"2rem\" }}>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Data Fetching with fetch in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Data Fetching with fetch** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Data Fetching with fetch when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nif (loading) return <p>Loading...</p>;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nif (error) return <p>Error!</p>;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nimport { useState, useEffect } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nif (loading) return <p>Loading...</p>;\nif (error) return <p>Error!</p>;\nreturn <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n```",
    "realWorld": "User profiles, product lists, dashboards. TanStack Query wraps this pattern at scale.",
    "commonMistakes": "1. **Skipping the example** — reading about Data Fetching with fetch without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Data Fetching with fetch connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Data Fetching with fetch**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Fetch belongs in…",
        "options": [
          "Render body",
          "useEffect",
          "CSS",
          "import only"
        ],
        "answer": 1
      },
      {
        "question": "Loading state shows…",
        "options": [
          "Final data always",
          "Spinner while waiting",
          "Error only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "TanStack Query adds…",
        "options": [
          "HTML tags",
          "Caching and retries",
          "SQL",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Data Fetching with fetch?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Data Fetching with fetch?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "tanstack-query": {
    "estimatedMinutes": 39,
    "summary": "Server state library — caching, background refetch, loading/error states, mutations.",
    "objectives": [
      "Understand server vs client state",
      "Know useQuery and useMutation concepts",
      "Compare to raw fetch",
      "See roadmap.sh ecosystem fit"
    ],
    "whatIs": "**TanStack Query** manages **server state**:\n\n```jsx\nconst { data, isLoading, error } = useQuery({\n  queryKey: [\"users\"],\n  queryFn: () => fetch(\"/api/users\").then(r => r.json()),\n});\n```\n\nCaches by queryKey, refetches on window focus, dedupes requests.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst { data, isLoading } = useQuery({\n  queryKey: [\"todos\"],\n  queryFn: fetchTodos,\n});\n\nimport { useState, useEffect } from \"react\";\nexport default function App() {\n  const [status, setStatus] = useState(\"loading\");\n  const [data, setData] = useState(null);\n  useEffect(() => {\n    const t = setTimeout(() => { setData([\"Todo 1\", \"Todo 2\"]); setStatus(\"success\"); }, 500);\n    return () => clearTimeout(t);\n  }, []);\n  if (status === \"loading\") return <p style={{ padding: \"2rem\" }}>useQuery: loading...</p>;\n  return <ul style={{ padding: \"2rem\" }}>{data.map((t, i) => <li key={i}>{t}</li>)}</ul>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain TanStack Query (React Query) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**TanStack Query (React Query)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TanStack Query (React Query) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst { data, isLoading } = useQuery({\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nqueryKey: [\"todos\"],\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nqueryFn: fetchTodos,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n});\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nimport { useState, useEffect } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst { data, isLoading } = useQuery({\n  queryKey: [\"todos\"],\n  queryFn: fetchTodos,\n});\n```",
    "realWorld": "Used at Netflix, Walmart, and most modern React SaaS apps for API layer.",
    "commonMistakes": "1. **Skipping the example** — reading about TanStack Query (React Query) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — TanStack Query (React Query) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **TanStack Query (React Query)**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "TanStack Query manages…",
        "options": [
          "CSS",
          "Server/async state",
          "HTML structure",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "queryKey is for…",
        "options": [
          "CSS class",
          "Cache identity",
          "SQL primary key only",
          "Routing"
        ],
        "answer": 1
      },
      {
        "question": "vs raw fetch, Query adds…",
        "options": [
          "Nothing",
          "Caching and refetching",
          "HTML",
          "Tables"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of TanStack Query (React Query)?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn TanStack Query (React Query)?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "react-router": {
    "estimatedMinutes": 39,
    "summary": "Client-side routing — multiple pages without full reload, URL params, nested routes.",
    "objectives": [
      "Understand SPA routing",
      "Use Link and Routes concepts",
      "Read URL parameters",
      "Know Next.js as alternative"
    ],
    "whatIs": "```jsx\n<BrowserRouter>\n  <Routes>\n    <Route path=\"/\" element={<Home />} />\n    <Route path=\"/about\" element={<About />} />\n    <Route path=\"/users/:id\" element={<UserProfile />} />\n  </Routes>\n</BrowserRouter>\n```\n\nroadmap.sh lists React Router and TanStack Router.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<Link to=\"/dashboard\">Dashboard</Link>\nconst { id } = useParams();\n\nimport { useState } from \"react\";\nfunction Home() { return <h2>Home Page</h2>; }\nfunction About() { return <h2>About Page</h2>; }\nexport default function App() {\n  const [page, setPage] = useState(\"home\");\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <nav style={{ marginBottom: 16 }}>\n        <button onClick={() => setPage(\"home\")} style={{ marginRight: 8 }}>Home</button>\n        <button onClick={() => setPage(\"about\")}>About</button>\n      </nav>\n      {page === \"home\" ? <Home /> : <About />}\n      <p style={{ color: \"#64748b\", fontSize: 14 }}>Simulates React Router — real apps use &lt;Routes&gt; + &lt;Link&gt;</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain React Router in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**React Router** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for React Router when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<Link to=\"/dashboard\">Dashboard</Link>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst { id } = useParams();\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction Home() { return <h2>Home Page</h2>; }\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nfunction About() { return <h2>About Page</h2>; }\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\n<Link to=\"/dashboard\">Dashboard</Link>\nconst { id } = useParams();\n```",
    "realWorld": "Most Vite+React SPAs. This DevLearn uses Next.js App Router instead.",
    "commonMistakes": "1. **Skipping the example** — reading about React Router without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — React Router connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **React Router**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "SPA routing avoids…",
        "options": [
          "JavaScript",
          "Full page reload",
          "Components",
          "State"
        ],
        "answer": 1
      },
      {
        "question": "Link component…",
        "options": [
          "Reloads page",
          "Client navigation",
          "Fetches SQL",
          "Runs CSS"
        ],
        "answer": 1
      },
      {
        "question": "Next.js routing is…",
        "options": [
          "File-based in app/",
          "CSS only",
          "SQL",
          "None"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of React Router?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn React Router?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "error-boundaries": {
    "estimatedMinutes": 33,
    "summary": "Catch JavaScript errors in child tree and show fallback UI — class component or react-error-boundary.",
    "objectives": [
      "Understand what error boundaries catch",
      "Show fallback on component crash",
      "Know they don't catch event handler errors",
      "Use in production apps"
    ],
    "whatIs": "Error boundaries catch render errors in children:\n\n```jsx\nclass ErrorBoundary extends React.Component {\n  state = { hasError: false };\n  static getDerivedStateFromError() { return { hasError: true }; }\n  render() {\n    if (this.state.hasError) return <h2>Something went wrong.</h2>;\n    return this.props.children;\n  }\n}\n```\n\nUse `react-error-boundary` package in modern apps.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<ErrorBoundary fallback={<p>Error!</p>}>\n  <RiskyComponent />\n</ErrorBoundary>\n\nimport { useState } from \"react\";\nfunction Buggy({ crash }) { if (crash) throw new Error(\"Render crash!\"); return <p>All good</p>; }\nexport default function App() {\n  const [crash, setCrash] = useState(false);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <button onClick={() => setCrash(true)}>Trigger error</button>\n      <p style={{ color: \"#64748b\" }}>Real apps wrap Buggy in ErrorBoundary with fallback UI</p>\n      {!crash && <Buggy crash={false} />}\n      {crash && <p style={{ color: \"#ef4444\" }}>ErrorBoundary would show: Something went wrong</p>}\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Error Boundaries in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Error Boundaries** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Error Boundaries when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<ErrorBoundary fallback={<p>Error!</p>}>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<RiskyComponent />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</ErrorBoundary>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nfunction Buggy({ crash }) { if (crash) throw new Error(\"Render crash!\"); return <p>All good</p>; }\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\n<ErrorBoundary fallback={<p>Error!</p>}>\n  <RiskyComponent />\n</ErrorBoundary>\n```",
    "realWorld": "Sentry + error boundaries on every production React app.",
    "commonMistakes": "1. **Skipping the example** — reading about Error Boundaries without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Error Boundaries connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Error Boundaries**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Error boundaries catch…",
        "options": [
          "Event handler errors",
          "Render errors in children",
          "CSS errors",
          "Network always"
        ],
        "answer": 1
      },
      {
        "question": "Fallback UI shows when…",
        "options": [
          "Loading",
          "Child throws in render",
          "Hover",
          "Route change"
        ],
        "answer": 1
      },
      {
        "question": "Modern shortcut library…",
        "options": [
          "react-error-boundary",
          "react-css",
          "react-sql",
          "react-git"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Error Boundaries?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Error Boundaries?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "portals": {
    "estimatedMinutes": 32,
    "summary": "ReactDOM.createPortal renders children into a different DOM node — modals, tooltips, toasts.",
    "objectives": [
      "Understand why portals exist",
      "Render modals outside parent overflow",
      "Use createPortal API",
      "Maintain React event bubbling"
    ],
    "whatIs": "```jsx\nimport { createPortal } from \"react-dom\";\n\ncreatePortal(\n  <Modal>Content</Modal>,\n  document.getElementById(\"modal-root\")\n);\n```\n\nModal HTML lives in `#modal-root` but stays in React tree for events.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nreturn createPortal(<div className=\"modal\">Hi</div>, document.body);\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div style={{ padding: \"2rem\", position: \"relative\", overflow: \"hidden\", height: 120 }}>\n      <button onClick={() => setOpen(true)}>Open Modal</button>\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>Portal renders modal on document.body — outside overflow:hidden</p>\n      {open && (\n        <div style={{ position: \"fixed\", inset: 0, background: \"rgba(0,0,0,0.5)\", display: \"flex\", alignItems: \"center\", justifyContent: \"center\" }}>\n          <div style={{ background: \"#fff\", padding: 24, borderRadius: 8 }}>\n            <p>Modal (portal pattern)</p>\n            <button onClick={() => setOpen(false)}>Close</button>\n          </div>\n        </div>\n      )}\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Portals in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Portals** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Portals when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nreturn createPortal(<div className=\"modal\">Hi</div>, document.body);\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst [open, setOpen] = useState(false);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nreturn createPortal(<div className=\"modal\">Hi</div>, document.body);\n```",
    "realWorld": "Every modal library — Radix Dialog, Headless UI, Material UI Modal.",
    "commonMistakes": "1. **Skipping the example** — reading about Portals without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Portals connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Portals**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Portals render DOM…",
        "options": [
          "Only in parent",
          "Into specified DOM node",
          "In CSS file",
          "In SQL"
        ],
        "answer": 1
      },
      {
        "question": "Portals help modals escape…",
        "options": [
          "JavaScript",
          "Parent overflow clipping",
          "Git",
          "TypeScript"
        ],
        "answer": 1
      },
      {
        "question": "createPortal from…",
        "options": [
          "react-dom",
          "react-router",
          "css",
          "html"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Portals?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Portals?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "suspense": {
    "estimatedMinutes": 34,
    "summary": "React.lazy + Suspense code-split components — show fallback while chunks load.",
    "objectives": [
      "Lazy load components with React.lazy",
      "Wrap with Suspense fallback",
      "Code-split routes",
      "Understand streaming with Next.js"
    ],
    "whatIs": "**Suspense & Lazy Loading** is a core topic in React UI development. React.lazy + Suspense code-split components — show fallback while chunks load.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst LazyChart = lazy(() => import(\"./Chart\"));\n<Suspense fallback={<Spinner />}><LazyChart /></Suspense>\n\nimport { useState, useEffect } from \"react\";\nfunction HeavyComponent() { return <h2>Heavy component loaded!</h2>; }\nexport default function App() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { const t = setTimeout(() => setReady(true), 1000); return () => clearTimeout(t); }, []);\n  if (!ready) return <p style={{ padding: \"2rem\" }}>Suspense fallback: Loading chunk...</p>;\n  return <div style={{ padding: \"2rem\" }}><HeavyComponent /></div>;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Suspense & Lazy Loading in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Suspense & Lazy Loading** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Suspense & Lazy Loading when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst LazyChart = lazy(() => import(\"./Chart\"));\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<Suspense fallback={<Spinner />}><LazyChart /></Suspense>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState, useEffect } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction HeavyComponent() { return <h2>Heavy component loaded!</h2>; }\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst LazyChart = lazy(() => import(\"./Chart\"));\n<Suspense fallback={<Spinner />}><LazyChart /></Suspense>\n```",
    "realWorld": "Admin dashboards, map libraries, rich text editors loaded on demand.",
    "commonMistakes": "1. **Skipping the example** — reading about Suspense & Lazy Loading without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Suspense & Lazy Loading connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Suspense & Lazy Loading**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "React.lazy uses…",
        "options": [
          "require()",
          "dynamic import()",
          "CSS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Suspense fallback shows…",
        "options": [
          "Error always",
          "While lazy component loads",
          "Never",
          "On hover"
        ],
        "answer": 1
      },
      {
        "question": "Code splitting reduces…",
        "options": [
          "HTML tags",
          "Initial JS bundle size",
          "Git size",
          "CSS specificity"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Suspense & Lazy Loading?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Suspense & Lazy Loading?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "state-management": {
    "estimatedMinutes": 39,
    "summary": "Global client state — when Context isn't enough. Zustand for simplicity, Redux Toolkit for large apps.",
    "objectives": [
      "Distinguish client vs server state",
      "Know Zustand basics",
      "Understand Redux Toolkit role",
      "Avoid over-using global state"
    ],
    "whatIs": "**Client state**: UI toggles, cart, auth session\n**Server state**: API data → TanStack Query\n\n```jsx\n// Zustand — minimal global store\nconst useStore = create(set => ({\n  count: 0,\n  inc: () => set(s => ({ count: s.count + 1 })),\n}));\n```\n\nroadmap.sh: Zustand, Redux, Jotai, MobX.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst count = useStore(s => s.count);\nuseStore.getState().inc();\n\nimport { useState } from \"react\";\n// Zustand-style pattern simulated with React state at App level\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Global count: {count}</p>\n      <Child onInc={() => setCount(c => c + 1)} count={count} />\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>Zustand: create(store) — shared without prop drilling</p>\n    </div>\n  );\n}\nfunction Child({ count, onInc }) { return <button onClick={onInc}>Inc from child ({count})</button>; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain State Management (Zustand & Redux) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**State Management (Zustand & Redux)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for State Management (Zustand & Redux) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst count = useStore(s => s.count);\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nuseStore.getState().inc();\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst [count, setCount] = useState(0);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nconst count = useStore(s => s.count);\nuseStore.getState().inc();\n```",
    "realWorld": "Zustand in startups, Redux in large legacy enterprise React apps.",
    "commonMistakes": "1. **Skipping the example** — reading about State Management (Zustand & Redux) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — State Management (Zustand & Redux) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **State Management (Zustand & Redux)**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Server API data fits best in…",
        "options": [
          "useState only",
          "TanStack Query",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Zustand is…",
        "options": [
          "CSS framework",
          "Lightweight state store",
          "Database",
          "Router"
        ],
        "answer": 1
      },
      {
        "question": "Global state when…",
        "options": [
          "Always",
          "Many distant components need same client state",
          "Never",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of State Management (Zustand & Redux)?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn State Management (Zustand & Redux)?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "react-hook-form": {
    "estimatedMinutes": 37,
    "summary": "Performant forms with minimal re-renders — register inputs, Zod validation, less boilerplate.",
    "objectives": [
      "Know why React Hook Form exists",
      "Compare to controlled useState forms",
      "Integrate Zod validation",
      "See roadmap.sh forms ecosystem"
    ],
    "whatIs": "```jsx\nconst { register, handleSubmit } = useForm();\n\n<form onSubmit={handleSubmit(onSubmit)}>\n  <input {...register(\"email\", { required: true })} />\n</form>\n```\n\nUncontrolled by default — fewer re-renders per keystroke. Pairs with **Zod** resolver.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<input {...register(\"email\", { required: \"Email required\" })} />\n{errors.email && <span>{errors.email.message}</span>}\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [email, setEmail] = useState(\"\");\n  const [err, setErr] = useState(\"\");\n  const submit = e => {\n    e.preventDefault();\n    setErr(email.includes(\"@\") ? \"\" : \"Valid email required\");\n  };\n  return (\n    <form style={{ padding: \"2rem\" }} onSubmit={submit}>\n      <input value={email} onChange={e => setEmail(e.target.value)} placeholder=\"email@example.com\" />\n      {err && <p style={{ color: \"#ef4444\" }}>{err}</p>}\n      <button type=\"submit\">Submit</button>\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>RHF: register() + Zod — less re-renders than controlled</p>\n    </form>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain React Hook Form in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**React Hook Form** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for React Hook Form when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<input {...register(\"email\", { required: \"Email required\" })} />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n{errors.email && <span>{errors.email.message}</span>}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst [email, setEmail] = useState(\"\");\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\n<input {...register(\"email\", { required: \"Email required\" })} />\n{errors.email && <span>{errors.email.message}</span>}\n```",
    "realWorld": "shadcn form components built on React Hook Form + Zod.",
    "commonMistakes": "1. **Skipping the example** — reading about React Hook Form without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — React Hook Form connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **React Hook Form**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "React Hook Form reduces…",
        "options": [
          "HTML tags",
          "Re-renders on typing",
          "CSS",
          "Routing"
        ],
        "answer": 1
      },
      {
        "question": "Zod provides…",
        "options": [
          "CSS",
          "Schema validation",
          "Routing",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "register() returns…",
        "options": [
          "CSS class",
          "Input props to spread",
          "SQL",
          "Route"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of React Hook Form?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn React Hook Form?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "typescript-react": {
    "estimatedMinutes": 36,
    "summary": "Type props, events, hooks, and components — React.FC alternatives and generic components.",
    "objectives": [
      "Type component props with interface",
      "Type event handlers",
      "Type useState and useRef",
      "Use ComponentProps utility types"
    ],
    "whatIs": "```tsx\ninterface ButtonProps {\n  label: string;\n  onClick: () => void;\n  variant?: \"primary\" | \"ghost\";\n}\n\nfunction Button({ label, onClick, variant = \"primary\" }: ButtonProps) {\n  return <button onClick={onClick}>{label}</button>;\n}\n```\n\nroadmap.sh lists TypeScript as React ecosystem skill.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ntype User = { id: number; name: string };\nfunction UserCard({ user }: { user: User }) {\n  return <p>{user.name}</p>;\n}\n\nfunction Greeting({ name, role }) {\n  return <p>Hello {name}, role: {role}</p>;\n}\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <Greeting name=\"Alice\" role=\"Developer\" />\n      <p style={{ fontSize: 12, color: \"#64748b\" }}>// TS: interface Props &#123; name: string; role: string &#125;</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain TypeScript with React in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**TypeScript with React** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TypeScript with React when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype User = { id: number; name: string };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfunction UserCard({ user }: { user: User }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn <p>{user.name}</p>;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nfunction Greeting({ name, role }) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```tsx\ntype User = { id: number; name: string };\nfunction UserCard({ user }: { user: User }) {\n  return <p>{user.name}</p>;\n}\n```",
    "realWorld": "This DevLearn app is TypeScript + React. Most Next.js templates default to TS.",
    "commonMistakes": "1. **Skipping the example** — reading about TypeScript with React without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — TypeScript with React connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **TypeScript with React**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Props typed with…",
        "options": [
          "interface or type",
          "CSS only",
          "SQL",
          "HTML"
        ],
        "answer": 0
      },
      {
        "question": "React.ReactNode is…",
        "options": [
          "CSS value",
          "Renderable children type",
          "Hook",
          "Router"
        ],
        "answer": 1
      },
      {
        "question": "TS catches prop errors at…",
        "options": [
          "Runtime only",
          "Compile time",
          "Git push",
          "Deploy only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of TypeScript with React?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn TypeScript with React?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "vite-react": {
    "estimatedMinutes": 33,
    "summary": "Scaffold modern React apps with Vite — fast HMR, ESM, alternative to Create React App.",
    "objectives": [
      "Create project with npm create vite",
      "Understand project structure",
      "Run dev and build commands",
      "Compare Vite vs Next.js"
    ],
    "whatIs": "```bash\nnpm create vite@latest my-app -- --template react-ts\ncd my-app && npm install && npm run dev\n```\n\n**Vite** = dev server + bundler. **main.tsx** mounts **App.tsx**. roadmap.sh lists Vite and CLI tools.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// main.tsx\ncreateRoot(document.getElementById(\"root\")!).render(<App />);\n\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>Vite + React</h1>\n      <p>npm create vite@latest → npm run dev → npm run build</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Vite + React Setup in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Vite + React Setup** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Vite + React Setup when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ncreateRoot(document.getElementById(\"root\")!).render(<App />);\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<h1>Vite + React</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```tsx\n// main.tsx\ncreateRoot(document.getElementById(\"root\")!).render(<App />);\n```",
    "realWorld": "Most new React SPAs in 2026 use Vite. CRA is deprecated.",
    "commonMistakes": "1. **Skipping the example** — reading about Vite + React Setup without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Vite + React Setup connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Vite + React Setup**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Vite dev server default port often…",
        "options": [
          "3000",
          "5173",
          "4200",
          "8080"
        ],
        "answer": 1
      },
      {
        "question": "createRoot is from…",
        "options": [
          "react-dom/client",
          "react-router",
          "css",
          "html"
        ],
        "answer": 0
      },
      {
        "question": "SSR apps prefer…",
        "options": [
          "Vite only",
          "Next.js",
          "Plain HTML",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Vite + React Setup?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Vite + React Setup?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "css-in-react": {
    "estimatedMinutes": 35,
    "summary": "Style components — CSS modules, Tailwind, CSS-in-JS. roadmap.sh lists writing CSS in React.",
    "objectives": [
      "Import CSS modules",
      "Use Tailwind classes in JSX",
      "Know CSS-in-JS options",
      "Pick approach for project"
    ],
    "whatIs": "| Approach | How |\n|----------|-----|\n| **Global CSS** | import './App.css' |\n| **CSS Modules** | import styles from './Card.module.css' |\n| **Tailwind** | className=\"flex p-4 bg-blue-500\" |\n| **CSS-in-JS** | styled-components, Emotion |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport styles from \"./Button.module.css\";\n<button className={styles.primary}>Save</button>\n<button className=\"px-4 py-2 bg-blue-500 text-white rounded\">Tailwind</button>\n\nexport default function App() {\n  const btn = { padding: \"8px 16px\", background: \"#2563eb\", color: \"#fff\", border: \"none\", borderRadius: 6, cursor: \"pointer\" };\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <button style={btn}>Inline styles</button>\n      <p style={{ marginTop: 16, fontSize: 14, color: \"#64748b\" }}>Production: Tailwind className=\"px-4 py-2 bg-blue-500 ...\"</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Styling React (CSS Modules, Tailwind) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Styling React (CSS Modules, Tailwind)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Styling React (CSS Modules, Tailwind) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport styles from \"./Button.module.css\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<button className={styles.primary}>Save</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<button className=\"px-4 py-2 bg-blue-500 text-white rounded\">Tailwind</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst btn = { padding: \"8px 16px\", background: \"#2563eb\", color: \"#fff\", border: \"none\", borderRadius: 6, cursor: \"pointer\" };\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nimport styles from \"./Button.module.css\";\n<button className={styles.primary}>Save</button>\n<button className=\"px-4 py-2 bg-blue-500 text-white rounded\">Tailwind</button>\n```",
    "realWorld": "shadcn + Tailwind dominates new React projects. CSS modules in older codebases.",
    "commonMistakes": "1. **Skipping the example** — reading about Styling React (CSS Modules, Tailwind) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Styling React (CSS Modules, Tailwind) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Styling React (CSS Modules, Tailwind)**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CSS Modules scope…",
        "options": [
          "Globally always",
          "To component file",
          "SQL",
          "Router"
        ],
        "answer": 1
      },
      {
        "question": "Tailwind uses…",
        "options": [
          "SQL",
          "Utility classes",
          "Tables for layout",
          "Only inline"
        ],
        "answer": 1
      },
      {
        "question": "This DevLearn uses…",
        "options": [
          "Only inline CSS",
          "Tailwind CSS",
          "No styling",
          "Flash"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Styling React (CSS Modules, Tailwind)?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Styling React (CSS Modules, Tailwind)?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "testing-react": {
    "estimatedMinutes": 38,
    "summary": "Test components with React Testing Library — user-centric queries, Vitest/Jest runner.",
    "objectives": [
      "Write render and screen queries",
      "Simulate user events",
      "Test behavior not implementation",
      "Use Vitest as modern runner"
    ],
    "whatIs": "```jsx\nimport { render, screen } from \"@testing-library/react\";\nimport userEvent from \"@testing-library/user-event\";\n\ntest(\"increments count\", async () => {\n  render(<Counter />);\n  await userEvent.click(screen.getByRole(\"button\", { name: /increment/i }));\n  expect(screen.getByText(\"Count: 1\")).toBeInTheDocument();\n});\n```\n\nroadmap.sh: Jest, Vitest, React Testing Library, Playwright.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nexpect(screen.getByText(\"Hello\")).toBeInTheDocument();\n\nimport { useState } from \"react\";\nexport default function App() {\n  const [n, setN] = useState(0);\n  return (\n    <div style={{ padding: \"2rem\" }}>\n      <p>Count: {n}</p>\n      <button onClick={() => setN(n + 1)} aria-label=\"Increment\">+1</button>\n      <pre style={{ fontSize: 12, color: \"#64748b\" }}>{'test(\"increments\", () => {\\n  click(screen.getByRole(\"button\", { name: /increment/i }));\\n  expect(screen.getByText(\"Count: 1\"));\\n});'}</pre>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Testing React (Vitest & RTL) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Testing React (Vitest & RTL)** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Testing React (Vitest & RTL) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nexpect(screen.getByText(\"Hello\")).toBeInTheDocument();\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { useState } from \"react\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst [n, setN] = useState(0);\n```\n\nIt React hook usage. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```jsx\nexpect(screen.getByText(\"Hello\")).toBeInTheDocument();\n```",
    "realWorld": "CI pipelines run RTL tests on every PR. Playwright for critical user flows.",
    "commonMistakes": "1. **Skipping the example** — reading about Testing React (Vitest & RTL) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Testing React (Vitest & RTL) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Testing React (Vitest & RTL)**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "RTL encourages testing…",
        "options": [
          "Private state",
          "What user sees",
          "CSS files",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "getByRole uses…",
        "options": [
          "SQL",
          "Accessibility role",
          "npm only",
          "HTML comments"
        ],
        "answer": 1
      },
      {
        "question": "Vitest pairs well with…",
        "options": [
          "Vite projects",
          "PHP",
          "Angular only",
          "Email HTML"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Testing React (Vitest & RTL)?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Testing React (Vitest & RTL)?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "nextjs-intro": {
    "estimatedMinutes": 39,
    "summary": "Full-stack React framework — file-based routing, SSR, API routes, Server Components.",
    "objectives": [
      "Understand Next.js vs Vite SPA",
      "Use app/ directory routing",
      "Know Server vs Client Components",
      "See how DevLearn is built"
    ],
    "whatIs": "**Next.js App Router** is a core topic in React UI development. Full-stack React framework — file-based routing, SSR, API routes, Server Components.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// app/page.tsx — Server Component\nexport default function Home() {\n  return <h1>Welcome</h1>;\n}\n\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>Next.js App Router</h1>\n      <p>app/page.tsx → routes. \"use client\" for hooks. This app uses Next.js!</p>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Next.js App Router in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Next.js App Router** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Next.js App Router when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nexport default function Home() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn <h1>Welcome</h1>;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```tsx\n// app/page.tsx — Server Component\nexport default function Home() {\n  return <h1>Welcome</h1>;\n}\n```",
    "realWorld": "Vercel, Hulu, Notion, this DevLearn app — Next.js + React.",
    "commonMistakes": "1. **Skipping the example** — reading about Next.js App Router without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Next.js App Router connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Next.js App Router**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "App Router uses…",
        "options": [
          "pages/ folder only",
          "app/ directory",
          "CSS files",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "use client directive…",
        "options": [
          "Removes CSS",
          "Enables hooks in component",
          "Deletes JS",
          "HTML only"
        ],
        "answer": 1
      },
      {
        "question": "DevLearn is built with…",
        "options": [
          "Angular only",
          "Next.js + React",
          "jQuery",
          "PHP"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Next.js App Router?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Next.js App Router?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "react-ecosystem": {
    "estimatedMinutes": 34,
    "summary": "Map the React landscape — UI libraries, animation, mobile, and when to reach for each tool.",
    "objectives": [
      "Survey roadmap.sh React ecosystem",
      "Know UI libraries (shadcn, MUI, Radix)",
      "Understand React Native path",
      "Choose tools deliberately"
    ],
    "whatIs": "roadmap.sh React ecosystem highlights:\n\n| Category | Tools |\n|----------|-------|\n| **UI** | shadcn/ui, Radix, MUI, Chakra |\n| **Data** | TanStack Query, SWR, Axios |\n| **Forms** | React Hook Form, Formik, Zod |\n| **State** | Zustand, Redux, Jotai |\n| **Routing** | React Router, TanStack Router |\n| **Test** | Vitest, RTL, Playwright |\n| **Mobile** | React Native |\n| **Animation** | Framer Motion |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nStarter stack: Next.js + TypeScript + Tailwind + shadcn + TanStack Query + Zod\n\nexport default function App() {\n  return (\n    <div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n      <h1>React Ecosystem</h1>\n      <ul>\n        <li>UI: shadcn / Radix</li>\n        <li>Data: TanStack Query</li>\n        <li>Forms: RHF + Zod</li>\n        <li>Deploy: Vercel + Next.js</li>\n      </ul>\n    </div>\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain React Ecosystem Overview in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**React Ecosystem Overview** matters because real React UI development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for React Ecosystem Overview when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the react track.\n\nChange props or state in the demo and observe what re-renders.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nStarter stack: Next.js + TypeScript + Tailwind + shadcn + TanStack Query + Zod\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nexport default function App() {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn (\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<div style={{ padding: \"2rem\", fontFamily: \"system-ui\" }}>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<h1>React Ecosystem</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```\nStarter stack: Next.js + TypeScript + Tailwind + shadcn + TanStack Query + Zod\n```",
    "realWorld": "Job postings list React + TypeScript + one state/data library. Mobile roles add React Native.",
    "commonMistakes": "1. **Skipping the example** — reading about React Ecosystem Overview without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — React Ecosystem Overview connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **React Ecosystem Overview**. Change props or state in the demo and observe what re-renders. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "shadcn/ui builds on…",
        "options": [
          "Angular",
          "Radix + Tailwind",
          "SQL",
          "PHP"
        ],
        "answer": 1
      },
      {
        "question": "React Native targets…",
        "options": [
          "Desktop only",
          "iOS and Android",
          "CSS",
          "Email"
        ],
        "answer": 1
      },
      {
        "question": "Best learning path…",
        "options": [
          "All 80 tools first",
          "Core React then add tools as needed",
          "Skip hooks",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of React Ecosystem Overview?",
        "options": [
          "CSS decoration only",
          "Core react knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn React Ecosystem Overview?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  }
};
