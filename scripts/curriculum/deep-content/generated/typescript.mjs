/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const TYPESCRIPT_GENERATED = {
  "interfaces": {
    "estimatedMinutes": 42,
    "summary": "Define object shapes with interface — extends, optional fields, readonly, index signatures, and declaration merging.",
    "objectives": [
      "Create interfaces for object shapes",
      "Use extends to inherit interfaces",
      "Apply optional, readonly, and index signatures",
      "Understand interface merging and implements"
    ],
    "whatIs": "An **interface** describes the **shape of an object** — what properties exist and their types.\n\n```typescript\ninterface User {\n  id: string;\n  name: string;\n  email?: string;       // optional\n  readonly createdAt: Date;  // cannot reassign\n}\n```\n\nInterfaces are the most common way to type objects in TypeScript. They match how JavaScript objects work at runtime.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ninterface Response {\n  status: number;\n  body: string;\n}\n\ninterface JSONResponse extends Response {\n  version: number;\n  /** In bytes */\n  size?: number;\n  readonly cached: boolean;\n  update(retry: number): void;\n  [key: string]: number; // index signature — extra numeric fields OK\n}\n\n// Declaration merging — both combine into one interface\ninterface Config { api: string }\ninterface Config { timeout: number }\n// Result: { api: string; timeout: number }\n\nclass User implements Syncable {\n  sync(): void { console.log(\"synced\"); }\n}\ninterface Syncable { sync(): void }\n\ninterface Book {\n  title: string;\n  author: string;\n  pages?: number;\n  readonly isbn: string;\n}\n\nconst book: Book = {\n  title: \"TypeScript Handbook\",\n  author: \"Microsoft\",\n  isbn: \"978-1234567890\",\n  pages: 400,\n};\n\n// book.isbn = \"x\"; // ERROR: readonly\nconsole.log(book);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Interfaces in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "- **Contracts** — everyone knows what fields an object has\n- **Extends** — reuse and combine shapes\n- **implements** — classes must follow the interface\n- **Merging** — declare same interface twice, fields combine (great for plugins)",
    "whenToUse": "**Use interface for:**\n- Object shapes (User, Product, API response)\n- Class contracts (class User implements Serializable)\n- Extending third-party types via merging\n\n**Prefer type alias when:** you need unions, mapped types, or primitives",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ninterface Response {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nstatus: number;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nbody: string;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ninterface JSONResponse extends Response {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ninterface Response {\n  status: number;\n  body: string;\n}\n\ninterface JSONResponse extends Response {\n  version: number;\n  /** In bytes */\n  size?: number;\n  readonly cached: boolean;\n  update(retry: number): void;\n  [key: string]: number; // index signature — extra numeric fields OK\n}\n\n// Declaration merging — both combine into one interface\ninterface Config { api: string }\ninterface Config { timeout: number }\n// Result: { api: string; timeout: number }\n\nclass User implements Syncable {\n  sync(): void { console.log(\"synced\"); }\n}\ninterface Syncable { sync(): void }\n```",
    "realWorld": "React component props are almost always typed with interfaces: `interface ButtonProps { label: string; onClick: () => void }`",
    "commonMistakes": "1. **Confusing interface with class** — interface has no runtime code\n2. **Over-using index signatures** — loses type safety\n3. **Forgetting readonly** — use for IDs, timestamps that shouldn't change",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Interfaces**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "interface describes…",
        "options": [
          "A CSS class",
          "The shape of an object",
          "A npm package",
          "A database"
        ],
        "answer": 1
      },
      {
        "question": "email?: string means…",
        "options": [
          "Email is required",
          "Email is optional",
          "Email is readonly",
          "Email is a function"
        ],
        "answer": 1
      },
      {
        "question": "interface merging combines…",
        "options": [
          "Two classes",
          "Multiple declarations of same interface name",
          "JS and TS files",
          "Arrays and objects"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Interfaces?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Interfaces?",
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
  "type-aliases": {
    "estimatedMinutes": 43,
    "summary": "Use the type keyword for unions, intersections, mapped types, conditional types, and types derived from values.",
    "objectives": [
      "Create type aliases for any shape",
      "Build union and intersection types",
      "Use mapped and conditional types",
      "Extract types with keyof and typeof"
    ],
    "whatIs": "A **type alias** names any type — not just objects.\n\n```typescript\ntype ID = string | number;           // union\ntype Point = { x: number; y: number }; // object\ntype Callback = (data: string) => void; // function\n```\n\n`type` is more **flexible** than `interface` — it supports unions, primitives, mapped types, and conditional types.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Union — one of several options\ntype Size = \"small\" | \"medium\" | \"large\";\n\n// Intersection — merge types\ntype Admin = User & { permissions: string[] };\n\n// Type from value\nconst config = { api: \"https://api.dev\", timeout: 5000 } as const;\ntype Config = typeof config; // { readonly api: \"https://api.dev\"; readonly timeout: 5000 }\n\n// Mapped type — make all fields optional\ntype PartialUser = { [K in keyof User]?: User[K] };\n\n// Conditional type\ntype ExtractString<T> = T extends string ? T : never;\ntype OnlyStrings = ExtractString<string | number>; // string\n\n// Template literal type\ntype Lang = \"en\" | \"fr\";\ntype Page = \"home\" | \"about\";\ntype Route = `/${Lang}/${Page}`; // \"/en/home\" | \"/en/about\" | ...\n\ntype Result =\n  | { ok: true; data: string }\n  | { ok: false; error: string };\n\nfunction handle(result: Result) {\n  if (result.ok) {\n    console.log(\"Data:\", result.data);\n  } else {\n    console.error(\"Error:\", result.error);\n  }\n}\n\nhandle({ ok: true, data: \"Hello\" });\nhandle({ ok: false, error: \"Not found\" });\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Type Aliases in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "- **Unions** — `\"small\" | \"medium\" | \"large\"`\n- **Intersections** — combine two types with `&`\n- **Mapped types** — transform all properties\n- **Conditional types** — if/else inside the type system\n- **typeof** — get type from a value",
    "whenToUse": "**Reach for Type Aliases when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype Size = \"small\" | \"medium\" | \"large\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ntype Admin = User & { permissions: string[] };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nconst config = { api: \"https://api.dev\", timeout: 5000 } as const;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ntype Config = typeof config; // { readonly api: \"https://api.dev\"; readonly timeout: 5000 }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntype PartialUser = { [K in keyof User]?: User[K] };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Union — one of several options\ntype Size = \"small\" | \"medium\" | \"large\";\n\n// Intersection — merge types\ntype Admin = User & { permissions: string[] };\n\n// Type from value\nconst config = { api: \"https://api.dev\", timeout: 5000 } as const;\ntype Config = typeof config; // { readonly api: \"https://api.dev\"; readonly timeout: 5000 }\n\n// Mapped type — make all fields optional\ntype PartialUser = { [K in keyof User]?: User[K] };\n\n// Conditional type\ntype ExtractString<T> = T extends string ? T : never;\ntype OnlyStrings = ExtractString<string | number>; // string\n\n// Template literal type\ntype Lang = \"en\" | \"fr\";\ntype Page = \"home\" | \"about\";\ntype Route = `/${Lang}/${Page}`; // \"/en/home\" | \"/en/about\" | ...\n```",
    "realWorld": "Redux actions use union types: `type Action = AddTodo | RemoveTodo | ToggleTodo`. API libraries use mapped types to generate optional versions of request bodies.",
    "commonMistakes": "1. **Using type for simple objects only** — explore unions and mapped types\n2. **Not using as const** — locks literal types for typeof\n3. **Over-complex conditional types** — start simple",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Type Aliases**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "type Size = 's' | 'm' | 'l' is a…",
        "options": [
          "Interface",
          "Union type alias",
          "Class",
          "Enum"
        ],
        "answer": 1
      },
      {
        "question": "typeof config gets type from…",
        "options": [
          "A class",
          "A runtime value",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Mapped types use…",
        "options": [
          "if statements",
          "keyof to iterate properties",
          "npm install",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Type Aliases?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Type Aliases?",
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
  "interfaces-vs-types": {
    "estimatedMinutes": 30,
    "summary": "Know when to use interface vs type — they overlap for objects but differ for unions, merging, and performance.",
    "objectives": [
      "Choose interface or type correctly",
      "Understand declaration merging",
      "Know performance differences",
      "Follow team conventions"
    ],
    "whatIs": "Both `interface` and `type` can describe object shapes. The differences:\n\n| Feature | interface | type |\n|---------|-----------|------|\n| Object shapes | ✓ | ✓ |\n| Union types | ✗ | ✓ |\n| Extend/inherit | extends | & intersection |\n| Declaration merge | ✓ | ✗ |\n| Mapped types | ✗ | ✓ |\n| Primitives | ✗ | ✓ |\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// interface — great for objects\ninterface Animal { name: string; speak(): void }\n\n// type — great for unions\ntype Pet = Cat | Dog;\n\n// Both work for objects, but only type does unions:\ntype Status = \"loading\" | \"success\" | \"error\"; // ✓ only with type\n\ninterface User { name: string; age: number }\ntype Status = \"online\" | \"offline\" | \"away\";\n\nconst user: User = { name: \"Bob\", age: 30 };\nconst status: Status = \"online\";\nconsole.log(user, status);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Interfaces vs Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Interfaces vs Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Interfaces vs Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ninterface Animal { name: string; speak(): void }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ntype Pet = Cat | Dog;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ntype Status = \"loading\" | \"success\" | \"error\"; // ✓ only with type\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ninterface User { name: string; age: number }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntype Status = \"online\" | \"offline\" | \"away\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// interface — great for objects\ninterface Animal { name: string; speak(): void }\n\n// type — great for unions\ntype Pet = Cat | Dog;\n\n// Both work for objects, but only type does unions:\ntype Status = \"loading\" | \"success\" | \"error\"; // ✓ only with type\n```",
    "realWorld": "Google's TypeScript style guide recommends interface for object shapes. Many codebases use type for discriminated unions in reducers.",
    "commonMistakes": "1. **Skipping the example** — reading about Interfaces vs Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Interfaces vs Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Interfaces vs Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Only type can define…",
        "options": [
          "Object shapes",
          "Union types like 'a' | 'b'",
          "Classes",
          "Functions"
        ],
        "answer": 1
      },
      {
        "question": "Declaration merging works with…",
        "options": [
          "type only",
          "interface only",
          "Both equally",
          "Neither"
        ],
        "answer": 1
      },
      {
        "question": "For React component props, most teams use…",
        "options": [
          "interface",
          "CSS classes",
          "HTML attributes",
          "Git"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Interfaces vs Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Interfaces vs Types?",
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
  "functions-types": {
    "estimatedMinutes": 35,
    "summary": "Type function parameters, return values, optional params, and function overloads for precise APIs.",
    "objectives": [
      "Annotate params and return types",
      "Use optional and default parameters",
      "Write function overloads",
      "Type arrow functions and callbacks"
    ],
    "whatIs": "**Functions & Return Types** is a core topic in TypeScript static typing. Type function parameters, return values, optional params, and function overloads for precise APIs.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Basic\nfunction multiply(a: number, b: number): number {\n  return a * b;\n}\n\n// Optional param\nfunction createUser(name: string, role?: string): User {\n  return { name, role: role ?? \"user\" };\n}\n\n// Function overloads\nfunction format(input: string): string;\nfunction format(input: number): string;\nfunction format(input: string | number): string {\n  return String(input);\n}\n\nfunction divide(a: number, b: number): number | null {\n  if (b === 0) return null;\n  return a / b;\n}\n\nfunction greet(name: string, title?: string): string {\n  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;\n}\n\nconsole.log(divide(10, 2));\nconsole.log(divide(10, 0));\nconsole.log(greet(\"Alice\", \"Dr\"));\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Functions & Return Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Functions & Return Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Functions & Return Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction multiply(a: number, b: number): number {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn a * b;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction createUser(name: string, role?: string): User {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn { name, role: role ?? \"user\" };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Basic\nfunction multiply(a: number, b: number): number {\n  return a * b;\n}\n\n// Optional param\nfunction createUser(name: string, role?: string): User {\n  return { name, role: role ?? \"user\" };\n}\n\n// Function overloads\nfunction format(input: string): string;\nfunction format(input: number): string;\nfunction format(input: string | number): string {\n  return String(input);\n}\n```",
    "realWorld": "Every React event handler: `onChange={(e: ChangeEvent<HTMLInputElement>) => ...}`",
    "commonMistakes": "1. **Skipping the example** — reading about Functions & Return Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Functions & Return Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Functions & Return Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": ": void means…",
        "options": [
          "Returns a string",
          "Returns nothing",
          "Returns null only",
          "Returns any"
        ],
        "answer": 1
      },
      {
        "question": "Optional param uses…",
        "options": [
          "! suffix",
          "? suffix",
          "* prefix",
          "@ decorator"
        ],
        "answer": 1
      },
      {
        "question": "Function overloads allow…",
        "options": [
          "Multiple names",
          "Different call signatures for same function",
          "Faster code",
          "CSS styling"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Functions & Return Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Functions & Return Types?",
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
  "arrays-tuples": {
    "estimatedMinutes": 32,
    "summary": "Type fixed-length tuples and flexible arrays — essential for coordinates, API pairs, and React useState.",
    "objectives": [
      "Type homogeneous arrays",
      "Create tuple types with fixed positions",
      "Use readonly tuples",
      "Understand destructuring with types"
    ],
    "whatIs": "**Arrays & Tuples** is a core topic in TypeScript static typing. Type fixed-length tuples and flexible arrays — essential for coordinates, API pairs, and React useState.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nlet scores: number[] = [90, 85, 92];\nlet entry: [string, number] = [\"Alice\", 25];\n\n// React-style tuple\ntype UseState<T> = [T, (value: T) => void];\nlet state: UseState<number> = [0, (n) => {}];\n\n// Labeled tuple (TS 4.0+)\ntype Range = [min: number, max: number];\n\ntype RGB = [number, number, number];\nconst red: RGB = [255, 0, 0];\nconst palette: RGB[] = [red, [0, 255, 0], [0, 0, 255]];\n\nconst entry: [string, number] = [\"Alice\", 25];\nconst [name, age] = entry;\nconsole.log(name, age, palette);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Arrays & Tuples in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Arrays & Tuples** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Arrays & Tuples when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nlet scores: number[] = [90, 85, 92];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nlet entry: [string, number] = [\"Alice\", 25];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ntype UseState<T> = [T, (value: T) => void];\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nlet state: UseState<number> = [0, (n) => {}];\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntype Range = [min: number, max: number];\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\nlet scores: number[] = [90, 85, 92];\nlet entry: [string, number] = [\"Alice\", 25];\n\n// React-style tuple\ntype UseState<T> = [T, (value: T) => void];\nlet state: UseState<number> = [0, (n) => {}];\n\n// Labeled tuple (TS 4.0+)\ntype Range = [min: number, max: number];\n```",
    "realWorld": "useState, useReducer, and coordinate systems [lat, lng] all use tuples in TypeScript React apps.",
    "commonMistakes": "1. **Skipping the example** — reading about Arrays & Tuples without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Arrays & Tuples connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Arrays & Tuples**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "[string, number] is a…",
        "options": [
          "Regular array",
          "Tuple with 2 fixed types",
          "Interface",
          "Class"
        ],
        "answer": 1
      },
      {
        "question": "number[] means…",
        "options": [
          "Tuple of numbers",
          "Array of numbers",
          "Single number",
          "Object"
        ],
        "answer": 1
      },
      {
        "question": "React useState returns a…",
        "options": [
          "String",
          "Tuple",
          "Interface",
          "Promise"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Arrays & Tuples?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Arrays & Tuples?",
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
  "union-intersection": {
    "estimatedMinutes": 38,
    "summary": "Combine types with | (or) and & (and) — the foundation of flexible APIs and mixins.",
    "objectives": [
      "Build union types for multiple options",
      "Merge types with intersection",
      "Narrow unions safely",
      "Use discriminated unions"
    ],
    "whatIs": "**Union & Intersection Types** is a core topic in TypeScript static typing. Combine types with | (or) and & (and) — the foundation of flexible APIs and mixins.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ntype ID = string | number;\n\nfunction printId(id: ID) {\n  if (typeof id === \"string\") {\n    console.log(id.toUpperCase()); // string\n  } else {\n    console.log(id.toFixed(2)); // number\n  }\n}\n\n// Discriminated union\ntype Shape =\n  | { kind: \"circle\"; radius: number }\n  | { kind: \"rect\"; width: number; height: number };\n\nfunction area(shape: Shape) {\n  switch (shape.kind) {\n    case \"circle\": return Math.PI * shape.radius ** 2;\n    case \"rect\": return shape.width * shape.height;\n  }\n}\n\ntype ApiResponse =\n  | { status: \"ok\"; data: string }\n  | { status: \"error\"; message: string };\n\nfunction handle(res: ApiResponse) {\n  switch (res.status) {\n    case \"ok\": console.log(res.data); break;\n    case \"error\": console.error(res.message); break;\n  }\n}\n\nhandle({ status: \"ok\", data: \"Users loaded\" });\nhandle({ status: \"error\", message: \"404\" });\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Union & Intersection Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Union & Intersection Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Union & Intersection Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype ID = string | number;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfunction printId(id: ID) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nif (typeof id === \"string\") {\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconsole.log(id.toUpperCase()); // string\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n} else {\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ntype ID = string | number;\n\nfunction printId(id: ID) {\n  if (typeof id === \"string\") {\n    console.log(id.toUpperCase()); // string\n  } else {\n    console.log(id.toFixed(2)); // number\n  }\n}\n\n// Discriminated union\ntype Shape =\n  | { kind: \"circle\"; radius: number }\n  | { kind: \"rect\"; width: number; height: number };\n\nfunction area(shape: Shape) {\n  switch (shape.kind) {\n    case \"circle\": return Math.PI * shape.radius ** 2;\n    case \"rect\": return shape.width * shape.height;\n  }\n}\n```",
    "realWorld": "Fetch responses: `{ data: T } | { error: string }`. Redux actions are discriminated unions with a `type` field.",
    "commonMistakes": "1. **Skipping the example** — reading about Union & Intersection Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Union & Intersection Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Union & Intersection Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "string | number means…",
        "options": [
          "Always string",
          "String OR number",
          "String AND number",
          "Neither"
        ],
        "answer": 1
      },
      {
        "question": "A & B means value must…",
        "options": [
          "Be A or B",
          "Satisfy both A and B",
          "Be neither",
          "Be null"
        ],
        "answer": 1
      },
      {
        "question": "Discriminated unions use a common…",
        "options": [
          "Random field",
          "Literal tag field like 'kind' or 'status'",
          "CSS class",
          "npm script"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Union & Intersection Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Union & Intersection Types?",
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
  "control-flow-analysis": {
    "estimatedMinutes": 45,
    "summary": "How TypeScript narrows types automatically inside if, switch, and typeof checks — the core of type safety.",
    "objectives": [
      "Understand type narrowing in if blocks",
      "Use typeof, instanceof, and in checks",
      "Write custom type guard functions",
      "Use assertion functions and as const"
    ],
    "whatIs": "**Control Flow Analysis (CFA)** is TypeScript's ability to **narrow** a broad type to a specific type based on your code logic.\n\n```typescript\nfunction padLeft(input: string | number) {\n  if (typeof input === \"string\") {\n    return input; // TS knows: input is string here\n  }\n  return String(input); // TS knows: input is number here\n}\n```\n\nCFA works inside `if`, `else`, `switch`, `&&`, assignment, and after type guard functions.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// typeof narrowing\nfunction example(input: string | number) {\n  if (typeof input === \"string\") {\n    return input.length; // string\n  }\n  return input.toFixed(2); // number\n}\n\n// Discriminated union + switch\ntype Response =\n  | { status: 200; body: string }\n  | { status: 400; error: string };\n\nfunction handle(res: Response) {\n  switch (res.status) {\n    case 200: return res.body;\n    case 400: return res.error;\n  }\n}\n\n// Custom type guard\nfunction isError(res: Response): res is { status: 400; error: string } {\n  return res.status === 400;\n}\n\n// as const — lock literal types\nconst player = { name: \"Zagreus\", weapon: \"sword\" } as const;\n// player.name is \"Zagreus\" not string\n\nfunction process(input: string | string[] | number): number {\n  if (typeof input === \"string\") return input.length;\n  if (Array.isArray(input)) return input.join(\"\").length;\n  return input * 2;\n}\n\nconsole.log(process(\"hello\"));\nconsole.log(process([\"a\", \"b\"]));\nconsole.log(process(21));\n\nconst cfg = { theme: \"dark\", lang: \"en\" } as const;\nconsole.log(cfg);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Control Flow Analysis in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Control Flow Analysis** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Control Flow Analysis when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction example(input: string | number) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nif (typeof input === \"string\") {\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn input.length; // string\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn input.toFixed(2); // number\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// typeof narrowing\nfunction example(input: string | number) {\n  if (typeof input === \"string\") {\n    return input.length; // string\n  }\n  return input.toFixed(2); // number\n}\n\n// Discriminated union + switch\ntype Response =\n  | { status: 200; body: string }\n  | { status: 400; error: string };\n\nfunction handle(res: Response) {\n  switch (res.status) {\n    case 200: return res.body;\n    case 400: return res.error;\n  }\n}\n\n// Custom type guard\nfunction isError(res: Response): res is { status: 400; error: string } {\n  return res.status === 400;\n}\n\n// as const — lock literal types\nconst player = { name: \"Zagreus\", weapon: \"sword\" } as const;\n// player.name is \"Zagreus\" not string\n```",
    "realWorld": "Every API handler checks if response has error field. React checks if children is valid element. Form libraries narrow field values.",
    "commonMistakes": "1. **Not narrowing before access** — TS error is protecting you\n2. **Mutating narrowed variables** — reassignment can widen type again\n3. **Wrong type guard return** — must return boolean, use `x is Type` syntax",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Control Flow Analysis**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Inside if (typeof x === 'string'), x is…",
        "options": [
          "number",
          "string",
          "any",
          "unknown"
        ],
        "answer": 1
      },
      {
        "question": "Type guard return type uses…",
        "options": [
          "x: Type",
          "x is Type",
          "x => Type",
          "Type<x>"
        ],
        "answer": 1
      },
      {
        "question": "as const makes…",
        "options": [
          "Values mutable",
          "Literal types locked",
          "Values any",
          "Code faster"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Control Flow Analysis?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Control Flow Analysis?",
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
  "type-guards": {
    "estimatedMinutes": 37,
    "summary": "Write reusable type guard functions and use built-in guards like Array.isArray to safely narrow types.",
    "objectives": [
      "Create custom type guard functions",
      "Use built-in guards",
      "Understand assertion functions",
      "Track narrowing through variables"
    ],
    "whatIs": "A **type guard** is a function that returns `value is SomeType`:\n\n```typescript\nfunction isFish(pet: Fish | Bird): pet is Fish {\n  return (pet as Fish).swim !== undefined;\n}\n```\n\nAfter `if (isFish(pet))`, TypeScript knows pet is Fish inside the block.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ninterface User { name: string; email: string }\ninterface Admin extends User { permissions: string[] }\n\nfunction isAdmin(user: User): user is Admin {\n  return \"permissions\" in user;\n}\n\nfunction assertUser(obj: unknown): asserts obj is User {\n  if (!obj || typeof obj !== \"object\" || !(\"name\" in obj)) {\n    throw new Error(\"Not a user\");\n  }\n}\n\nfunction isStringArray(value: unknown): value is string[] {\n  return Array.isArray(value) && value.every(v => typeof v === \"string\");\n}\n\nfunction print(value: unknown) {\n  if (isStringArray(value)) {\n    console.log(\"Strings:\", value.join(\", \"));\n  } else {\n    console.log(\"Not a string array\");\n  }\n}\n\nprint([\"a\", \"b\", \"c\"]);\nprint([1, 2, 3]);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Type Guards & Narrowing in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Type Guards & Narrowing** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Type Guards & Narrowing when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ninterface User { name: string; email: string }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ninterface Admin extends User { permissions: string[] }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nfunction isAdmin(user: User): user is Admin {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nreturn \"permissions\" in user;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ninterface User { name: string; email: string }\ninterface Admin extends User { permissions: string[] }\n\nfunction isAdmin(user: User): user is Admin {\n  return \"permissions\" in user;\n}\n\nfunction assertUser(obj: unknown): asserts obj is User {\n  if (!obj || typeof obj !== \"object\" || !(\"name\" in obj)) {\n    throw new Error(\"Not a user\");\n  }\n}\n```",
    "realWorld": "Zod and Yup validators act as runtime type guards. Custom guards validate API JSON before use.",
    "commonMistakes": "1. **Skipping the example** — reading about Type Guards & Narrowing without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Type Guards & Narrowing connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Type Guards & Narrowing**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Type guard return type is…",
        "options": [
          "boolean only",
          "value is Type",
          "Type<value>",
          "any"
        ],
        "answer": 1
      },
      {
        "question": "asserts obj is User means…",
        "options": [
          "Returns User",
          "Narrows obj in scope or throws",
          "Creates new User",
          "Imports User"
        ],
        "answer": 1
      },
      {
        "question": "Array.isArray() is a…",
        "options": [
          "Class",
          "Built-in type guard",
          "CSS property",
          "npm package"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Type Guards & Narrowing?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Type Guards & Narrowing?",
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
  "classes-typescript": {
    "estimatedMinutes": 44,
    "summary": "TypeScript classes with access modifiers, readonly, parameter properties, generics, abstract classes, and implements.",
    "objectives": [
      "Write typed classes with modifiers",
      "Use parameter properties shorthand",
      "Implement interfaces on classes",
      "Create abstract classes and generic classes"
    ],
    "whatIs": "TypeScript adds type safety to ES2015 JavaScript classes:\n\n```typescript\nclass User {\n  readonly id: string;\n  name: string;\n  private email: string;\n\n  constructor(id: string, name: string, email: string) {\n    this.id = id;\n    this.name = name;\n    this.email = email;\n  }\n}\n```\n\n**Access modifiers:** `public` (default), `private`, `protected`, `readonly`\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nclass User {\n  readonly createdAt = new Date();\n  roles = [\"user\"];\n\n  constructor(\n    public id: string,\n    public name: string,\n    private email: string\n  ) {}\n\n  greet(): string {\n    return `Hello, ${this.name}`;\n  }\n\n  #privateField = \"runtime private\"; // JS private (enforced at runtime)\n}\n\nabstract class Animal {\n  abstract getName(): string;\n  move(): void { console.log(\"moving\"); }\n}\n\nclass Dog extends Animal {\n  getName() { return \"Dog\"; }\n}\n\nclass Box<Type> {\n  constructor(public contents: Type) {}\n}\n\nclass Product {\n  constructor(\n    public id: string,\n    public name: string,\n    public price: number\n  ) {}\n\n  getPriceWithTax(rate: number): number {\n    return this.price * (1 + rate);\n  }\n}\n\nconst laptop = new Product(\"1\", \"Laptop\", 999);\nconsole.log(laptop.getPriceWithTax(0.2));\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Classes in TypeScript in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Classes in TypeScript** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Classes in TypeScript when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nclass User {\n```\n\nIt class or component definition. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreadonly createdAt = new Date();\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nroles = [\"user\"];\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconstructor(\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\npublic id: string,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\nclass User {\n  readonly createdAt = new Date();\n  roles = [\"user\"];\n\n  constructor(\n    public id: string,\n    public name: string,\n    private email: string\n  ) {}\n\n  greet(): string {\n    return `Hello, ${this.name}`;\n  }\n\n  #privateField = \"runtime private\"; // JS private (enforced at runtime)\n}\n\nabstract class Animal {\n  abstract getName(): string;\n  move(): void { console.log(\"moving\"); }\n}\n\nclass Dog extends Animal {\n  getName() { return \"Dog\"; }\n}\n\nclass Box<Type> {\n  constructor(public contents: Type) {}\n}\n```",
    "realWorld": "Angular services, NestJS controllers, and Prisma client models all use TypeScript classes extensively.",
    "commonMistakes": "1. **private vs #private** — TS private is compile-time only; # is runtime\n2. **Not using parameter properties** — verbose constructor boilerplate\n3. **Classes for everything** — functions + interfaces often suffice in React",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Classes in TypeScript**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "private fields are…",
        "options": [
          "Public at runtime",
          "Compile-time only in TS",
          "CSS properties",
          "Always readonly"
        ],
        "answer": 1
      },
      {
        "question": "abstract class can…",
        "options": [
          "Be instantiated directly",
          "Only be extended",
          "Replace interface",
          "Run without class"
        ],
        "answer": 1
      },
      {
        "question": "constructor(public name: string) is…",
        "options": [
          "Invalid syntax",
          "Parameter property shorthand",
          "A decorator",
          "An interface"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Classes in TypeScript?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Classes in TypeScript?",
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
  "utility-types": {
    "estimatedMinutes": 39,
    "summary": "Use built-in Partial, Pick, Omit, Record, ReturnType, and Required to transform types without rewriting them.",
    "objectives": [
      "Use Partial and Required",
      "Pick and Omit specific keys",
      "Use Record and ReturnType",
      "Combine utility types"
    ],
    "whatIs": "TypeScript ships **global utility types** that transform existing types:\n\n| Utility | What it does |\n|---------|-------------|\n| `Partial<T>` | All fields optional |\n| `Required<T>` | All fields required |\n| `Pick<T, K>` | Only selected keys |\n| `Omit<T, K>` | Remove selected keys |\n| `Record<K, V>` | Object with key type K, value type V |\n| `ReturnType<F>` | Return type of function F |\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ninterface User {\n  id: string;\n  name: string;\n  email: string;\n  password: string;\n}\n\ntype UpdateUser = Partial<Pick<User, \"name\" | \"email\">>;\ntype PublicUser = Omit<User, \"password\">;\ntype UserId = Pick<User, \"id\">;\n\ntype Role = \"admin\" | \"user\";\ntype Permissions = Record<Role, string[]>;\n// { admin: string[]; user: string[] }\n\ninterface Product {\n  id: string;\n  name: string;\n  price: number;\n  cost: number;\n}\n\ntype UpdateProduct = Partial<Pick<Product, \"name\" | \"price\">>;\ntype PublicProduct = Omit<Product, \"cost\">;\n\nfunction update(id: string, data: UpdateProduct) {\n  console.log(\"Updating\", id, data);\n}\n\nconst pub: PublicProduct = { id: \"1\", name: \"Laptop\", price: 999 };\nupdate(\"1\", { price: 899 });\nconsole.log(pub);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Utility Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Utility Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Utility Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ninterface User {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nid: string;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nname: string;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nemail: string;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\npassword: string;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ninterface User {\n  id: string;\n  name: string;\n  email: string;\n  password: string;\n}\n\ntype UpdateUser = Partial<Pick<User, \"name\" | \"email\">>;\ntype PublicUser = Omit<User, \"password\">;\ntype UserId = Pick<User, \"id\">;\n\ntype Role = \"admin\" | \"user\";\ntype Permissions = Record<Role, string[]>;\n// { admin: string[]; user: string[] }\n```",
    "realWorld": "Prisma generates utility types from your schema. React component libraries use Pick for optional prop subsets.",
    "commonMistakes": "1. **Skipping the example** — reading about Utility Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Utility Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Utility Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Partial<T> makes all fields…",
        "options": [
          "Required",
          "Optional",
          "Readonly",
          "Deleted"
        ],
        "answer": 1
      },
      {
        "question": "Omit<User, 'password'>…",
        "options": [
          "Adds password",
          "Removes password field",
          "Makes password optional",
          "Deletes User"
        ],
        "answer": 1
      },
      {
        "question": "ReturnType<typeof fn> gets…",
        "options": [
          "Parameter types",
          "Function's return type",
          "CSS type",
          "npm version"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Utility Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Utility Types?",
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
  "enums": {
    "estimatedMinutes": 30,
    "summary": "Use string literal unions (preferred) or enums for a fixed set of named constants.",
    "objectives": [
      "Create string literal unions",
      "Use const enums for zero runtime cost",
      "Know when to avoid numeric enums",
      "Prefer unions over enums in modern TS"
    ],
    "whatIs": "**Enums & Literal Types** is a core topic in TypeScript static typing. Use string literal unions (preferred) or enums for a fixed set of named constants.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Preferred — string literal union\ntype Theme = \"light\" | \"dark\" | \"system\";\n\nfunction setTheme(theme: Theme) {\n  document.body.dataset.theme = theme;\n}\n\n// const object pattern\nconst HttpStatus = {\n  OK: 200,\n  NotFound: 404,\n  ServerError: 500,\n} as const;\ntype HttpStatus = typeof HttpStatus[keyof typeof HttpStatus];\n\ntype Theme = \"light\" | \"dark\" | \"system\";\n\nfunction applyTheme(theme: Theme): void {\n  console.log(\"Applying theme:\", theme);\n}\n\napplyTheme(\"dark\");\n// applyTheme(\"blue\"); // ERROR\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Enums & Literal Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Enums & Literal Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Enums & Literal Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype Theme = \"light\" | \"dark\" | \"system\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfunction setTheme(theme: Theme) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ndocument.body.dataset.theme = theme;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst HttpStatus = {\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Preferred — string literal union\ntype Theme = \"light\" | \"dark\" | \"system\";\n\nfunction setTheme(theme: Theme) {\n  document.body.dataset.theme = theme;\n}\n\n// const object pattern\nconst HttpStatus = {\n  OK: 200,\n  NotFound: 404,\n  ServerError: 500,\n} as const;\ntype HttpStatus = typeof HttpStatus[keyof typeof HttpStatus];\n```",
    "realWorld": "Most modern React/Next.js codebases use string unions instead of enums. Angular still uses enums in places.",
    "commonMistakes": "1. **Skipping the example** — reading about Enums & Literal Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Enums & Literal Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Enums & Literal Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "String literal union has…",
        "options": [
          "Runtime enum object",
          "No runtime cost",
          "CSS only",
          "Database table"
        ],
        "answer": 1
      },
      {
        "question": "type S = \"a\" | \"b\" allows…",
        "options": [
          "Any string",
          "Only a or b",
          "Only numbers",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "Modern TS prefers…",
        "options": [
          "Numeric enums",
          "String literal unions",
          "any",
          "Object"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Enums & Literal Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Enums & Literal Types?",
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
  "mapped-conditional-types": {
    "estimatedMinutes": 40,
    "summary": "Advanced type-level programming — mapped types transform properties, conditional types act as if/else for types.",
    "objectives": [
      "Write mapped types with keyof",
      "Create conditional types",
      "Build template literal types",
      "Understand when to use these patterns"
    ],
    "whatIs": "**Mapped & Conditional Types** is a core topic in TypeScript static typing. Advanced type-level programming — mapped types transform properties, conditional types act as if/else for types.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ntype Subscriber<T> = {\n  [K in keyof T]: (newValue: T[K]) => void;\n};\n\ntype IsArray<T> = T extends unknown[] ? true : false;\n\ntype Flatten<T> = T extends Array<infer U> ? U : T;\ntype Str = Flatten<string[]>; // string\n\ninterface User { id: string; name: string; age: number }\n\ntype Stringify<T> = { [K in keyof T]: string };\ntype StringUser = Stringify<User>;\n\nconst demo: StringUser = { id: \"1\", name: \"Alice\", age: \"25\" };\nconsole.log(demo);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Mapped & Conditional Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Mapped & Conditional Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Mapped & Conditional Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype Subscriber<T> = {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n[K in keyof T]: (newValue: T[K]) => void;\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n};\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ntype IsArray<T> = T extends unknown[] ? true : false;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntype Flatten<T> = T extends Array<infer U> ? U : T;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ntype Subscriber<T> = {\n  [K in keyof T]: (newValue: T[K]) => void;\n};\n\ntype IsArray<T> = T extends unknown[] ? true : false;\n\ntype Flatten<T> = T extends Array<infer U> ? U : T;\ntype Str = Flatten<string[]>; // string\n```",
    "realWorld": "TypeScript's built-in Partial, Required, Pick are all mapped types. Libraries like tRPC and Zod use conditional types heavily.",
    "commonMistakes": "1. **Skipping the example** — reading about Mapped & Conditional Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Mapped & Conditional Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Mapped & Conditional Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "keyof User produces…",
        "options": [
          "User object",
          "Union of User's keys",
          "Array",
          "Function"
        ],
        "answer": 1
      },
      {
        "question": "T extends U ? X : Y is…",
        "options": [
          "Runtime if",
          "Conditional type",
          "Interface",
          "Class"
        ],
        "answer": 1
      },
      {
        "question": "Mapped types iterate with…",
        "options": [
          "for loop",
          "K in keyof T",
          "npm",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Mapped & Conditional Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Mapped & Conditional Types?",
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
  "decorators": {
    "estimatedMinutes": 35,
    "summary": "Attach metadata and modify classes, methods, and properties with decorators — used heavily in Angular and NestJS.",
    "objectives": [
      "Understand decorator syntax",
      "Know class, method, and property decorators",
      "See Angular decorator examples",
      "Enable decorators in tsconfig"
    ],
    "whatIs": "**Decorators** are functions that modify classes, methods, or properties. They start with `@`:\n\n```typescript\n@Component({ selector: \"app-root\", template: \"<h1>Hi</h1>\" })\nclass AppComponent {}\n```\n\nEnabled with `\"experimentalDecorators\": true` in tsconfig (Angular/NestJS projects).\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Simplified decorator concept\nfunction Log(target: unknown, key: string) {\n  console.log(\"Decorated:\", key);\n}\n\nclass Example {\n  @Log\n  greet() { return \"hi\"; }\n}\n\n// Angular real usage:\n// @Component({ selector: \"user-card\", template: \"...\" })\n// @Injectable({ providedIn: \"root\" })\n\n// Decorators need special tsconfig — concept shown here\n// @Component, @Injectable, @Input are Angular decorators\n// @Controller, @Get are NestJS decorators\n\ninterface ComponentConfig {\n  selector: string;\n  template: string;\n}\n\nfunction describeComponent(config: ComponentConfig) {\n  console.log(\"Would register component:\", config.selector);\n}\n\ndescribeComponent({ selector: \"app-root\", template: \"<h1>Hello</h1>\" });\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Decorators in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Decorators** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Decorators when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction Log(target: unknown, key: string) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconsole.log(\"Decorated:\", key);\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nclass Example {\n```\n\nIt class or component definition. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n@Log\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Simplified decorator concept\nfunction Log(target: unknown, key: string) {\n  console.log(\"Decorated:\", key);\n}\n\nclass Example {\n  @Log\n  greet() { return \"hi\"; }\n}\n\n// Angular real usage:\n// @Component({ selector: \"user-card\", template: \"...\" })\n// @Injectable({ providedIn: \"root\" })\n```",
    "realWorld": "Every Angular component uses @Component. NestJS routes use @Get, @Post, @Body decorators.",
    "commonMistakes": "1. **Skipping the example** — reading about Decorators without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Decorators connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Decorators**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Decorators start with…",
        "options": [
          "#",
          "@",
          "$",
          "%"
        ],
        "answer": 1
      },
      {
        "question": "@Component is used in…",
        "options": [
          "Plain HTML",
          "Angular",
          "CSS only",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Decorators require…",
        "options": [
          "npm install only",
          "experimentalDecorators in tsconfig",
          "Vercel deploy",
          "Dark mode"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Decorators?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Decorators?",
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
  "strict-mode": {
    "estimatedMinutes": 34,
    "summary": "Configure tsconfig.json for maximum type safety — strict, noImplicitAny, strictNullChecks explained.",
    "objectives": [
      "Understand key tsconfig flags",
      "Enable strict mode",
      "Configure paths and module resolution",
      "Fix common strict mode errors"
    ],
    "whatIs": "`tsconfig.json` controls how TypeScript compiles your project.\n\n```json\n{\n  \"compilerOptions\": {\n    \"strict\": true,\n    \"noImplicitAny\": true,\n    \"strictNullChecks\": true,\n    \"target\": \"ES2020\",\n    \"module\": \"ESNext\",\n    \"jsx\": \"react-jsx\"\n  }\n}\n```\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n{\n  \"compilerOptions\": {\n    \"strict\": true,\n    \"target\": \"ES2020\",\n    \"lib\": [\"ES2020\", \"DOM\"],\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"jsx\": \"react-jsx\",\n    \"paths\": { \"@/*\": [\"./src/*\"] }\n  },\n  \"include\": [\"src\"]\n}\n\n// With strictNullChecks, this would error:\nlet name: string = \"Alice\";\n// name = null; // ERROR under strict null checks\n\nlet maybe: string | null = null;\nif (maybe !== null) {\n  console.log(maybe.toUpperCase());\n}\nconsole.log(\"Strict mode protects you!\");\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Strict Mode & tsconfig in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Strict Mode & tsconfig** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Strict Mode & tsconfig when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n{\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n\"compilerOptions\": {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n\"strict\": true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n\"target\": \"ES2020\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n\"lib\": [\"ES2020\", \"DOM\"],\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```json\n{\n  \"compilerOptions\": {\n    \"strict\": true,\n    \"target\": \"ES2020\",\n    \"lib\": [\"ES2020\", \"DOM\"],\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"jsx\": \"react-jsx\",\n    \"paths\": { \"@/*\": [\"./src/*\"] }\n  },\n  \"include\": [\"src\"]\n}\n```",
    "realWorld": "Next.js, Create React App, and Angular CLI all generate tsconfig.json. This DevLearn app uses strict TypeScript.",
    "commonMistakes": "1. **Skipping the example** — reading about Strict Mode & tsconfig without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Strict Mode & tsconfig connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Strict Mode & tsconfig**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "strict: true enables…",
        "options": [
          "Faster CSS",
          "All strict type checks",
          "Git commits",
          "Dark mode"
        ],
        "answer": 1
      },
      {
        "question": "strictNullChecks prevents…",
        "options": [
          "Using strings",
          "Assigning null to non-nullable types",
          "Using arrays",
          "Imports"
        ],
        "answer": 1
      },
      {
        "question": "paths in tsconfig enables…",
        "options": [
          "@/ imports",
          "CSS paths",
          "Git branches",
          "npm scripts"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Strict Mode & tsconfig?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Strict Mode & tsconfig?",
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
  "ts-with-frameworks": {
    "estimatedMinutes": 40,
    "summary": "Apply TypeScript in real projects — React component props, hooks, API routes, and Node.js Express handlers.",
    "objectives": [
      "Type React components and props",
      "Type useState, useRef, and events",
      "Type Express/API handlers",
      "Use community @types packages"
    ],
    "whatIs": "TypeScript integrates into frameworks via **type definitions**:\n\n- **React** — `@types/react`, generic hooks, component props interfaces\n- **Node** — `@types/node`, Request/Response types\n- **Next.js** — built-in TypeScript, typed pages and API routes\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// React component\ninterface ButtonProps {\n  label: string;\n  variant?: \"primary\" | \"secondary\";\n  onClick: () => void;\n}\n\nfunction Button({ label, variant = \"primary\", onClick }: ButtonProps) {\n  return <button className={variant} onClick={onClick}>{label}</button>;\n}\n\n// Typed hook\nconst [count, setCount] = useState<number>(0);\n\n// Next.js page props\ninterface PageProps {\n  params: { slug: string };\n}\n\ninterface CardProps {\n  title: string;\n  description: string;\n  imageUrl?: string;\n}\n\nfunction Card({ title, description, imageUrl }: CardProps) {\n  return (\n    <div style={{ border: \"1px solid #ccc\", borderRadius: 8, padding: 16, maxWidth: 300 }}>\n      {imageUrl && <img src={imageUrl} alt={title} style={{ width: \"100%\", borderRadius: 4 }} />}\n      <h2>{title}</h2>\n      <p>{description}</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <Card\n      title=\"TypeScript + React\"\n      description=\"Typed props give you autocomplete and safety.\"\n    />\n  );\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain TypeScript with React & Node in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**TypeScript with React & Node** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TypeScript with React & Node when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ninterface ButtonProps {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nlabel: string;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nvariant?: \"primary\" | \"secondary\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nonClick: () => void;\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// React component\ninterface ButtonProps {\n  label: string;\n  variant?: \"primary\" | \"secondary\";\n  onClick: () => void;\n}\n\nfunction Button({ label, variant = \"primary\", onClick }: ButtonProps) {\n  return <button className={variant} onClick={onClick}>{label}</button>;\n}\n\n// Typed hook\nconst [count, setCount] = useState<number>(0);\n\n// Next.js page props\ninterface PageProps {\n  params: { slug: string };\n}\n```",
    "realWorld": "This DevLearn app is Next.js + TypeScript. Every .tsx file uses typed props and hooks.",
    "commonMistakes": "1. **React.FC** — no longer recommended, type props directly\n2. **any on event handlers** — use proper ChangeEvent types\n3. **Missing @types packages** — install when using JS libraries",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **TypeScript with React & Node**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "React component props are typed with…",
        "options": [
          "interface or type",
          "CSS class",
          "HTML id",
          "Git tag"
        ],
        "answer": 0
      },
      {
        "question": "useState<User | null>(null) types state as…",
        "options": [
          "any",
          "User or null",
          "string only",
          "undefined only"
        ],
        "answer": 1
      },
      {
        "question": "@types/react provides…",
        "options": [
          "React npm package",
          "TypeScript definitions for React",
          "CSS framework",
          "Database"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of TypeScript with React & Node?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn TypeScript with React & Node?",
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
  "ts-setup-configuration": {
    "estimatedMinutes": 33,
    "summary": "Install TypeScript, run tsc, use the Playground, and understand the compile workflow from .ts to .js.",
    "objectives": [
      "Install TypeScript with npm",
      "Run tsc to compile",
      "Use tsconfig.json basics",
      "Understand the TS compile pipeline"
    ],
    "whatIs": "**Setup workflow** for any TypeScript project:\n\n```bash\nnpm install -D typescript\nnpx tsc --init          # creates tsconfig.json\nnpx tsc                 # compiles .ts → .js\nnpx tsx src/index.ts    # run TS directly (dev)\n```\n\nTry code instantly at [TypeScript Playground](https://www.typescriptlang.org/play) — no install needed.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// tsconfig.json (minimal)\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2020\",\n    \"module\": \"ESNext\",\n    \"strict\": true,\n    \"outDir\": \"./dist\",\n    \"rootDir\": \"./src\"\n  },\n  \"include\": [\"src\"]\n}\n\n// This simulates what tsc compiles to JS\nconst greeting: string = \"TypeScript setup works!\";\nconst version: number = 5;\nconsole.log(greeting, \"v\" + version);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain TypeScript Setup & Configuration in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**TypeScript Setup & Configuration** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TypeScript Setup & Configuration when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n{\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n\"compilerOptions\": {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n\"target\": \"ES2020\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n\"module\": \"ESNext\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n\"strict\": true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```json\n// tsconfig.json (minimal)\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2020\",\n    \"module\": \"ESNext\",\n    \"strict\": true,\n    \"outDir\": \"./dist\",\n    \"rootDir\": \"./src\"\n  },\n  \"include\": [\"src\"]\n}\n```",
    "realWorld": "Every production repo has tsconfig.json. CI runs `tsc --noEmit` to block type errors before deploy.",
    "commonMistakes": "1. **Skipping the example** — reading about TypeScript Setup & Configuration without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — TypeScript Setup & Configuration connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **TypeScript Setup & Configuration**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "TypeScript compiles to…",
        "options": [
          "Bytecode",
          "JavaScript",
          "HTML",
          "Python"
        ],
        "answer": 1
      },
      {
        "question": "tsconfig.json controls…",
        "options": [
          "CSS",
          "Compiler options",
          "Git branches",
          "npm registry"
        ],
        "answer": 1
      },
      {
        "question": "npx tsc --init creates…",
        "options": [
          "package.json",
          "tsconfig.json",
          "index.html",
          ".env"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of TypeScript Setup & Configuration?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn TypeScript Setup & Configuration?",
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
  "type-inference": {
    "estimatedMinutes": 34,
    "summary": "Let TypeScript infer types automatically — when inference works, when you must annotate, and how widening vs const narrowing differs.",
    "objectives": [
      "Understand automatic type inference",
      "Know when to annotate vs let TS infer",
      "Use const assertions for literal inference",
      "Hover types in VS Code"
    ],
    "whatIs": "**Type inference** — TypeScript assigns types without you writing them:\n\n```typescript\nlet x = 10;           // inferred: number\nconst y = \"hello\";    // inferred: \"hello\" (literal)\nlet z = [1, 2];       // inferred: number[]\n\nfunction add(a: number, b: number) {\n  return a + b;       // inferred return: number\n}\n```\n\n**Widening:** `let status = \"ok\"` → `string`. **Const narrowing:** `const status = \"ok\"` → `\"ok\"`.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Best of both worlds\nconst API_URL = \"https://api.dev\" as const; // literal type\n\nfunction createUser(name: string) {\n  return { id: crypto.randomUUID(), name, createdAt: new Date() };\n  // return type inferred as { id: string; name: string; createdAt: Date }\n}\n\nlet widened = \"hello\";\nconst narrowed = \"hello\";\n\nfunction double(n: number) {\n  return n * 2;\n}\n\nconsole.log(double(21));\nconsole.log(typeof widened, typeof narrowed);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Type Inference in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Type Inference** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Type Inference when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst API_URL = \"https://api.dev\" as const; // literal type\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfunction createUser(name: string) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn { id: crypto.randomUUID(), name, createdAt: new Date() };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nlet widened = \"hello\";\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Best of both worlds\nconst API_URL = \"https://api.dev\" as const; // literal type\n\nfunction createUser(name: string) {\n  return { id: crypto.randomUUID(), name, createdAt: new Date() };\n  // return type inferred as { id: string; name: string; createdAt: Date }\n}\n```",
    "realWorld": "Strict mode + inference catches most bugs without verbose annotations. Libraries export explicit types; internals infer.",
    "commonMistakes": "1. **Skipping the example** — reading about Type Inference without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Type Inference connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Type Inference**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "let x = 5 infers x as…",
        "options": [
          "any",
          "number",
          "5 literal only with const",
          "string"
        ],
        "answer": 1
      },
      {
        "question": "const x = 'ok' infers as…",
        "options": [
          "string",
          "literal 'ok'",
          "any",
          "unknown"
        ],
        "answer": 1
      },
      {
        "question": "Annotate when…",
        "options": [
          "Every local variable always",
          "Public API boundaries and unclear cases",
          "Never",
          "Only in CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Type Inference?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Type Inference?",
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
  "satisfies-operator": {
    "estimatedMinutes": 31,
    "summary": "Use satisfies to validate a value matches a type without widening — keeps literal types and autocomplete.",
    "objectives": [
      "Use satisfies for type checking",
      "Compare satisfies vs type annotation",
      "Preserve literal types",
      "Type-check config objects"
    ],
    "whatIs": "`satisfies` checks that a value matches a type **without changing the inferred type**:\n\n```typescript\ntype Route = Record<string, { path: string; method: \"GET\" | \"POST\" }>;\n\nconst routes = {\n  home: { path: \"/\", method: \"GET\" },\n  login: { path: \"/login\", method: \"POST\" },\n} satisfies Route;\n\n// routes.home.method is \"GET\" | \"POST\" — not widened to string\n// Typo in method: \"GETT\" — compile error!\n```\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst colors = {\n  primary: \"#3b82f6\",\n  danger: \"#ef4444\",\n} satisfies Record<string, `#${string}`>;\n\nconsole.log(colors.primary);\n\ntype Status = \"ok\" | \"error\";\ntype Response = { status: Status; code: number };\n\nconst res = { status: \"ok\", code: 200 } satisfies Response;\nconsole.log(res.status, res.code);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain The satisfies Operator in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**The satisfies Operator** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for The satisfies Operator when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst colors = {\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nprimary: \"#3b82f6\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ndanger: \"#ef4444\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n} satisfies Record<string, `#${string}`>;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconsole.log(colors.primary);\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\nconst colors = {\n  primary: \"#3b82f6\",\n  danger: \"#ef4444\",\n} satisfies Record<string, `#${string}`>;\n\nconsole.log(colors.primary);\n```",
    "realWorld": "Next.js config, Tailwind theme extensions, and API route maps use satisfies-style patterns in modern TS codebases.",
    "commonMistakes": "1. **Skipping the example** — reading about The satisfies Operator without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — The satisfies Operator connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **The satisfies Operator**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "satisfies checks type without…",
        "options": [
          "Compiling",
          "Widening inferred literals",
          "Running code",
          "Using interfaces"
        ],
        "answer": 1
      },
      {
        "question": "satisfies is TS version…",
        "options": [
          "2.0",
          "4.9+",
          "1.0",
          "Only in JS"
        ],
        "answer": 1
      },
      {
        "question": "Best for…",
        "options": [
          "Random variables",
          "Validated config with literal types",
          "CSS only",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of The satisfies Operator?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn The satisfies Operator?",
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
  "template-literal-types": {
    "estimatedMinutes": 35,
    "summary": "Build string types from patterns — CSS units, event names, API paths, and typed string manipulation.",
    "objectives": [
      "Create template literal types",
      "Combine with union types",
      "Use intrinsic string manipulation types",
      "Build type-safe event names"
    ],
    "whatIs": "**Template literal types** work like template strings but in the type system:\n\n```typescript\ntype Color = \"red\" | \"blue\";\ntype Size = \"sm\" | \"lg\";\ntype ClassName = `btn-${Color}-${Size}`;\n// \"btn-red-sm\" | \"btn-red-lg\" | \"btn-blue-sm\" | \"btn-blue-lg\"\n\ntype EventName = `on${Capitalize<\"click\" | \"focus\">}`;\n// \"onClick\" | \"onFocus\"\n```\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ntype HttpMethod = \"GET\" | \"POST\";\ntype ApiRoute = `/api/${string}`;\ntype Endpoint = `${HttpMethod} ${ApiRoute}`;\n\nconst call: Endpoint = \"GET /api/users\";\n\ntype Color = \"red\" | \"blue\";\ntype Btn = `btn-${Color}`;\n\nconst primary: Btn = \"btn-red\";\nconsole.log(primary);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Template Literal Types in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Template Literal Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Template Literal Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype HttpMethod = \"GET\" | \"POST\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ntype ApiRoute = `/api/${string}`;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ntype Endpoint = `${HttpMethod} ${ApiRoute}`;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst call: Endpoint = \"GET /api/users\";\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntype Color = \"red\" | \"blue\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ntype HttpMethod = \"GET\" | \"POST\";\ntype ApiRoute = `/api/${string}`;\ntype Endpoint = `${HttpMethod} ${ApiRoute}`;\n\nconst call: Endpoint = \"GET /api/users\";\n```",
    "realWorld": "Tailwind class autocomplete, typed i18n keys, and tRPC path typing use template literal types.",
    "commonMistakes": "1. **Skipping the example** — reading about Template Literal Types without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Template Literal Types connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Template Literal Types**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Template literal types use…",
        "options": [
          "Runtime strings",
          "Backtick patterns in types",
          "CSS only",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "`btn-${'a'|'b'}` produces…",
        "options": [
          "One string",
          "Union of two strings",
          "any",
          "number"
        ],
        "answer": 1
      },
      {
        "question": "Capitalize<'hello'> is…",
        "options": [
          "'hello'",
          "'Hello'",
          "boolean",
          "void"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Template Literal Types?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Template Literal Types?",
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
  "typescript-modules": {
    "estimatedMinutes": 33,
    "summary": "Organize TypeScript across files — ESM import/export, type-only imports, and moduleResolution settings.",
    "objectives": [
      "Use export and import in .ts files",
      "Apply type-only imports",
      "Configure module and moduleResolution",
      "Understand .js extension in imports"
    ],
    "whatIs": "**ES Modules** in TypeScript:\n\n```typescript\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\nexport type Point = { x: number; y: number };\n\n// app.ts\nimport { add, type Point } from \"./math.js\";\n```\n\n`import type` strips at compile — no runtime import. Use `moduleResolution: \"bundler\"` or `\"NodeNext\"` in tsconfig.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// types.ts\nexport interface User { id: string; name: string }\n\n// user.ts  \nimport type { User } from \"./types.js\";\nexport function formatUser(u: User): string {\n  return `${u.name} (${u.id})`;\n}\n\n// Simulating modules in one file\nexport type ID = string;\nexport function makeId(): ID {\n  return Math.random().toString(36).slice(2);\n}\n\nconst id = makeId();\nconsole.log(\"ID:\", id);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain TypeScript Modules (import/export) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**TypeScript Modules (import/export)** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for TypeScript Modules (import/export) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nexport interface User { id: string; name: string }\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport type { User } from \"./types.js\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nexport function formatUser(u: User): string {\n```\n\nIt exports for other modules. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nreturn `${u.name} (${u.id})`;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// types.ts\nexport interface User { id: string; name: string }\n\n// user.ts  \nimport type { User } from \"./types.js\";\nexport function formatUser(u: User): string {\n  return `${u.name} (${u.id})`;\n}\n```",
    "realWorld": "Every React/Next/Node project uses ES modules. Barrel files (index.ts) re-export public APIs.",
    "commonMistakes": "1. **Skipping the example** — reading about TypeScript Modules (import/export) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — TypeScript Modules (import/export) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **TypeScript Modules (import/export)**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "import type removes…",
        "options": [
          "The entire file",
          "Runtime import of types only",
          "All exports",
          "JSX"
        ],
        "answer": 1
      },
      {
        "question": "export type exports…",
        "options": [
          "Runtime value",
          "Type information only",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Modern tsconfig uses moduleResolution…",
        "options": [
          "none",
          "bundler or NodeNext",
          "css",
          "git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of TypeScript Modules (import/export)?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn TypeScript Modules (import/export)?",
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
  "declaration-files-dts": {
    "estimatedMinutes": 35,
    "summary": "Understand .d.ts files, DefinitelyTyped (@types/*), and how TypeScript types JavaScript libraries.",
    "objectives": [
      "Explain what .d.ts files are",
      "Use @types packages from npm",
      "Understand declaration: true",
      "Write a basic ambient declaration"
    ],
    "whatIs": "**.d.ts files** contain **only type information** — erased at runtime.\n\n```typescript\n// types.d.ts — ambient declaration for a JS library\ndeclare module \"legacy-lib\" {\n  export function doSomething(value: string): number;\n}\n```\n\nInstall community types: `npm i -D @types/node @types/react`\n\nYour library ships types via `\"types\": \"./dist/index.d.ts\"` in package.json.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// global.d.ts\ndeclare const APP_VERSION: string;\n\n// Now APP_VERSION is typed everywhere\nconsole.log(APP_VERSION);\n\n// Libraries ship types via .d.ts\n// import { Request } from \"express\" — types from @types/express\n\ntype UserDTO = { id: string; name: string };\nconst user: UserDTO = { id: \"1\", name: \"Alice\" };\nconsole.log(user);\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Declaration Files (.d.ts) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Declaration Files (.d.ts)** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Declaration Files (.d.ts) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ndeclare const APP_VERSION: string;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconsole.log(APP_VERSION);\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ntype UserDTO = { id: string; name: string };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst user: UserDTO = { id: \"1\", name: \"Alice\" };\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconsole.log(user);\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// global.d.ts\ndeclare const APP_VERSION: string;\n\n// Now APP_VERSION is typed everywhere\nconsole.log(APP_VERSION);\n```",
    "realWorld": "Every major npm package ships or has @types. VS Code autocomplete for Express, React, Node all come from .d.ts files.",
    "commonMistakes": "1. **Skipping the example** — reading about Declaration Files (.d.ts) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Declaration Files (.d.ts) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Declaration Files (.d.ts)**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": ".d.ts files contain…",
        "options": [
          "Runtime JavaScript",
          "Type declarations only",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "@types/node provides types for…",
        "options": [
          "React only",
          "Node.js APIs",
          "CSS",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "declaration: true makes tsc emit…",
        "options": [
          ".css files",
          ".d.ts type files",
          ".html",
          ".json only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Declaration Files (.d.ts)?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Declaration Files (.d.ts)?",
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
  "typed-async-errors": {
    "estimatedMinutes": 36,
    "summary": "Handle errors and async code with proper types — unknown in catch, custom error classes, and typed Promises.",
    "objectives": [
      "Type catch blocks with unknown",
      "Create custom error classes",
      "Type async functions and Promises",
      "Use Result pattern basics"
    ],
    "whatIs": "**Strict catch typing:**\n\n```typescript\ntry {\n  await fetchData();\n} catch (e: unknown) {\n  if (e instanceof Error) {\n    console.error(e.message);\n  }\n}\n\nasync function fetchUser(id: string): Promise<User> {\n  const res = await fetch(`/api/users/${id}`);\n  return res.json();\n}\n```\n\n**Custom errors:** `class NotFoundError extends Error { constructor(id: string) { super(`User ${id} not found`); } }`\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nclass ValidationError extends Error {\n  constructor(message: string) {\n    super(message);\n    this.name = \"ValidationError\";\n  }\n}\n\nasync function saveUser(data: unknown): Promise<void> {\n  if (!data) throw new ValidationError(\"Missing data\");\n}\n\nclass AppError extends Error {\n  constructor(message: string) {\n    super(message);\n    this.name = \"AppError\";\n  }\n}\n\nasync function load(): Promise<string> {\n  throw new AppError(\"Failed to load\");\n}\n\nload().catch((e: unknown) => {\n  if (e instanceof AppError) console.error(e.message);\n});\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Typed Errors & Async Code in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Typed Errors & Async Code** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Typed Errors & Async Code when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nclass ValidationError extends Error {\n```\n\nIt class or component definition. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconstructor(message: string) {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nsuper(message);\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nthis.name = \"ValidationError\";\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\nclass ValidationError extends Error {\n  constructor(message: string) {\n    super(message);\n    this.name = \"ValidationError\";\n  }\n}\n\nasync function saveUser(data: unknown): Promise<void> {\n  if (!data) throw new ValidationError(\"Missing data\");\n}\n```",
    "realWorld": "Next.js API routes, tRPC error handling, and NestJS exception filters all use typed custom errors.",
    "commonMistakes": "1. **Skipping the example** — reading about Typed Errors & Async Code without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Typed Errors & Async Code connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Typed Errors & Async Code**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "In strict mode catch param should be…",
        "options": [
          "any",
          "unknown",
          "Error only",
          "string"
        ],
        "answer": 1
      },
      {
        "question": "async function returns…",
        "options": [
          "The value directly",
          "Promise",
          "void always",
          "Generator"
        ],
        "answer": 1
      },
      {
        "question": "instanceof Error checks…",
        "options": [
          "CSS",
          "Real Error objects",
          "All thrown values",
          "Promises"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Typed Errors & Async Code?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Typed Errors & Async Code?",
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
  "typescript-eslint": {
    "estimatedMinutes": 32,
    "summary": "Enforce TypeScript-aware lint rules — no-floating-promises, no-explicit-any, and integrate with Prettier.",
    "objectives": [
      "Understand typescript-eslint purpose",
      "Know key type-aware rules",
      "Integrate ESLint with TS projects",
      "Run lint in CI"
    ],
    "whatIs": "**typescript-eslint** adds TypeScript-aware lint rules on top of ESLint:\n\n```json\n// Key rules that catch real bugs:\n// @typescript-eslint/no-floating-promises — must await or void Promises\n// @typescript-eslint/no-explicit-any — blocks any usage\n// @typescript-eslint/no-misused-promises — don't pass async fn where sync expected\n// @typescript-eslint/strict-boolean-expressions — no if (maybeString)\n```\n\nRun: `npx eslint src --ext .ts,.tsx`\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// no-floating-promises catches this:\nasync function save() { return \"ok\"; }\nsave(); // BUG: Promise not awaited — ESLint warns\n\n// Fix:\nvoid save(); // intentional fire-and-forget\n// or: await save();\n\n// Always await or explicitly void async calls\nasync function fetchData(): Promise<string> {\n  return \"data\";\n}\n\nasync function main() {\n  const data = await fetchData();\n  console.log(data);\n}\nmain();\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain typescript-eslint & Code Quality in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**typescript-eslint & Code Quality** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for typescript-eslint & Code Quality when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nasync function save() { return \"ok\"; }\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nsave(); // BUG: Promise not awaited — ESLint warns\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nvoid save(); // intentional fire-and-forget\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nasync function fetchData(): Promise<string> {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn \"data\";\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// no-floating-promises catches this:\nasync function save() { return \"ok\"; }\nsave(); // BUG: Promise not awaited — ESLint warns\n\n// Fix:\nvoid save(); // intentional fire-and-forget\n// or: await save();\n```",
    "realWorld": "This DevLearn project uses ESLint. Every serious TS repo runs lint + tsc in CI.",
    "commonMistakes": "1. **Skipping the example** — reading about typescript-eslint & Code Quality without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — typescript-eslint & Code Quality connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **typescript-eslint & Code Quality**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "typescript-eslint adds…",
        "options": [
          "CSS linting",
          "TS-aware lint rules",
          "Database queries",
          "Git hooks only"
        ],
        "answer": 1
      },
      {
        "question": "no-floating-promises catches…",
        "options": [
          "CSS errors",
          "Unhandled Promises",
          "HTML typos",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "Prettier handles…",
        "options": [
          "Type errors",
          "Code formatting",
          "npm install",
          "Deployment"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of typescript-eslint & Code Quality?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn typescript-eslint & Code Quality?",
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
  "testing-typescript": {
    "estimatedMinutes": 36,
    "summary": "Write type-safe tests with Vitest — typed mocks, testing generics, and type-level tests with expectTypeOf.",
    "objectives": [
      "Set up Vitest for TS",
      "Write typed test factories",
      "Mock modules with correct types",
      "Understand type-level testing"
    ],
    "whatIs": "**Testing TypeScript** — tests should be typed too:\n\n```typescript\nimport { describe, it, expect } from \"vitest\";\n\ndescribe(\"add\", () => {\n  it(\"sums numbers\", () => {\n    expect(add(1, 2)).toBe(3);\n  });\n});\n\n// Type-level test (Vitest 1.x+)\nexpectTypeOf(add).parameters.toEqualTypeOf<[number, number]>();\n```\n\nNever use `as any` in tests — use typed factories instead.\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction makeUser(overrides: Partial<User> = {}): User {\n  return { id: \"1\", name: \"Test\", email: \"t@test.com\", ...overrides };\n}\n\nit(\"formats user name\", () => {\n  const user = makeUser({ name: \"Alice\" });\n  expect(formatUser(user)).toBe(\"Alice (1)\");\n});\n\ntype User = { id: string; name: string };\n\nfunction makeUser(overrides: Partial<User> = {}): User {\n  return { id: \"1\", name: \"Test\", ...overrides };\n}\n\nfunction formatUser(u: User) {\n  return `${u.name} (${u.id})`;\n}\n\nconst user = makeUser({ name: \"Alice\" });\nconsole.log(formatUser(user));\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Testing TypeScript Code in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Testing TypeScript Code** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Testing TypeScript Code when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction makeUser(overrides: Partial<User> = {}): User {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn { id: \"1\", name: \"Test\", email: \"t@test.com\", ...overrides };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nit(\"formats user name\", () => {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst user = makeUser({ name: \"Alice\" });\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\nfunction makeUser(overrides: Partial<User> = {}): User {\n  return { id: \"1\", name: \"Test\", email: \"t@test.com\", ...overrides };\n}\n\nit(\"formats user name\", () => {\n  const user = makeUser({ name: \"Alice\" });\n  expect(formatUser(user)).toBe(\"Alice (1)\");\n});\n```",
    "realWorld": "Vitest is default in Vite projects. React Testing Library + Vitest is the modern standard.",
    "commonMistakes": "1. **Skipping the example** — reading about Testing TypeScript Code without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Testing TypeScript Code connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Testing TypeScript Code**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Vitest supports TypeScript…",
        "options": [
          "Only with Babel",
          "Natively",
          "Not at all",
          "Only .js"
        ],
        "answer": 1
      },
      {
        "question": "Typed test factories use…",
        "options": [
          "any everywhere",
          "Partial<T> overrides",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "CI should run…",
        "options": [
          "Only tests",
          "Tests AND tsc --noEmit",
          "Only lint",
          "Only deploy"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Testing TypeScript Code?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Testing TypeScript Code?",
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
  "js-to-ts-migration": {
    "estimatedMinutes": 38,
    "summary": "Incrementally migrate a JS codebase — allowJs, checkJs, rename strategy, and gradual strict mode.",
    "objectives": [
      "Plan incremental migration",
      "Use allowJs and checkJs",
      "Rename .js to .ts safely",
      "Enable strict mode gradually"
    ],
    "whatIs": "**Incremental migration** path:\n\n```json\n{\n  \"compilerOptions\": {\n    \"allowJs\": true,\n    \"checkJs\": true,\n    \"strict\": false,\n    \"strictNullChecks\": true\n  }\n}\n```\n\n1. Add tsconfig with allowJs\n2. Rename leaf files .js → .ts\n3. Fix types file by file\n4. Enable strict flags one at a time\n5. Remove allowJs when done\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Migration order (safest first):\n// 1. utils, helpers (no React)\n// 2. types/models\n// 3. hooks/services\n// 4. components (most complex)\n\n// Gradually typed — start with any, refine to real types\ntype LegacyUser = { name: string; email?: string };\n\nfunction migrateUser(old: { name: string }): LegacyUser {\n  return { name: old.name, email: undefined };\n}\n\nconsole.log(migrateUser({ name: \"Bob\" }));\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Migrating JavaScript to TypeScript in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Migrating JavaScript to TypeScript** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Migrating JavaScript to TypeScript when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype LegacyUser = { name: string; email?: string };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfunction migrateUser(old: { name: string }): LegacyUser {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nreturn { name: old.name, email: undefined };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconsole.log(migrateUser({ name: \"Bob\" }));\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n// Migration order (safest first):\n// 1. utils, helpers (no React)\n// 2. types/models\n// 3. hooks/services\n// 4. components (most complex)\n```",
    "realWorld": "Airbnb, Stripe, and Slack migrated large JS codebases over months using incremental strict mode.",
    "commonMistakes": "1. **Skipping the example** — reading about Migrating JavaScript to TypeScript without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Migrating JavaScript to TypeScript connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Migrating JavaScript to TypeScript**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "allowJs lets TS compile…",
        "options": [
          "Only .ts files",
          ".js and .ts together",
          "Only .jsx",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Safest first strict flag…",
        "options": [
          "strict: true all at once",
          "strictNullChecks",
          "noImplicitAny only at end",
          "skip strict"
        ],
        "answer": 1
      },
      {
        "question": "Incremental migration means…",
        "options": [
          "Rewrite everything at once",
          "Convert file by file",
          "Never use strict",
          "Drop JavaScript"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Migrating JavaScript to TypeScript?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Migrating JavaScript to TypeScript?",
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
  "branded-types": {
    "estimatedMinutes": 34,
    "summary": "Prevent mixing similar primitives — UserId vs ProductId, validated email strings, and making invalid states unrepresentable.",
    "objectives": [
      "Create branded/nominal types",
      "Prevent ID type confusion",
      "Validate at construction",
      "Know when branding is worth it"
    ],
    "whatIs": "**Branded types** add a phantom tag so plain strings can't be mixed:\n\n```typescript\ntype UserId = string & { readonly __brand: \"UserId\" };\ntype ProductId = string & { readonly __brand: \"ProductId\" };\n\nfunction getUser(id: UserId) { /* ... */ }\n\nconst userId = \"user_123\" as UserId;\nconst productId = \"prod_456\" as ProductId;\n// getUser(productId); // ERROR — can't mix IDs!\n```\n\n### Mental model\n\nTypeScript checks types at **edit/compile time**. The browser still runs JavaScript. Your job is to make illegal states unrepresentable so bugs surface as red squiggles, not as user-facing crashes.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ntype Email = string & { readonly __brand: \"Email\" };\n\nfunction Email(value: string): Email {\n  if (!value.includes(\"@\")) throw new Error(\"Invalid email\");\n  return value as Email;\n}\n\nfunction sendWelcome(email: Email) {\n  console.log(\"Sending to\", email);\n}\n\ntype UserId = string & { readonly __brand: \"UserId\" };\ntype OrderId = string & { readonly __brand: \"OrderId\" };\n\nfunction userId(id: string): UserId { return id as UserId; }\nfunction getUser(id: UserId) { console.log(\"User:\", id); }\n\ngetUser(userId(\"u_42\"));\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Branded Types & Type Safety Patterns in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Branded Types & Type Safety Patterns** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Branded Types & Type Safety Patterns when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ntype Email = string & { readonly __brand: \"Email\" };\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfunction Email(value: string): Email {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nif (!value.includes(\"@\")) throw new Error(\"Invalid email\");\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nreturn value as Email;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\ntype Email = string & { readonly __brand: \"Email\" };\n\nfunction Email(value: string): Email {\n  if (!value.includes(\"@\")) throw new Error(\"Invalid email\");\n  return value as Email;\n}\n\nfunction sendWelcome(email: Email) {\n  console.log(\"Sending to\", email);\n}\n```",
    "realWorld": "Stripe API IDs, UUID libraries, and domain-driven design use branded types to prevent costly mix-ups.",
    "commonMistakes": "1. **Skipping the example** — reading about Branded Types & Type Safety Patterns without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Branded Types & Type Safety Patterns connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Branded Types & Type Safety Patterns**. Introduce a type error on purpose, read the message, then fix it. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Branded types prevent…",
        "options": [
          "Compilation",
          "Mixing similar primitives",
          "Using strings",
          "Imports"
        ],
        "answer": 1
      },
      {
        "question": "Brand tag exists at runtime?",
        "options": [
          "Yes",
          "No — compile-time only",
          "Only in Node",
          "In CSS"
        ],
        "answer": 1
      },
      {
        "question": "Validate before cast to…",
        "options": [
          "any",
          "Branded type",
          "void",
          "never"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Branded Types & Type Safety Patterns?",
        "options": [
          "CSS decoration only",
          "Core typescript knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Branded Types & Type Safety Patterns?",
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
