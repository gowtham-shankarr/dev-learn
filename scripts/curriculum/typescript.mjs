import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { TS_DEEP } from "./ts-deep/index.mjs";
import { TYPESCRIPT_GENERATED } from "./deep-content/generated/typescript.mjs";

export const _typescriptLessons = [
  L("why-typescript", "Why TypeScript?", "typescript", "base", 1, 22, {
    summary: "Understand why TypeScript exists, how it catches bugs before runtime, and when to use it over plain JavaScript.",
    objectives: ["Explain TypeScript vs JavaScript", "See compile-time errors in action", "Know when TS is worth the setup", "Understand the type-checking workflow"],
    whatIs: `**TypeScript** is JavaScript with a **type system** added on top. It compiles (transpiles) down to plain JavaScript that browsers run.

\`\`\`
You write TypeScript (.ts)  →  tsc compiles  →  JavaScript (.js) runs in browser
\`\`\`

TypeScript does **not** run in the browser directly. It is a development tool that catches mistakes **while you code**.`,
    whyUse: `- **Catch bugs early** — typos, wrong types, missing properties show as red squiggles in VS Code\n- **Better autocomplete** — editor knows what properties exist on an object\n- **Self-documenting** — types explain what a function expects\n- **Industry standard** — React, Angular, Next.js, Node.js all use TypeScript`,
    whenToUse: `**Use TypeScript when:**\n- Building apps with React, Angular, or Next.js\n- Working on a team (types = shared contract)\n- Project has 10+ files\n\n**Plain JavaScript is fine when:**\n- Tiny scripts, quick prototypes, learning HTML/CSS first`,
    steps: [
      { title: "Write typed variable", body: "let name: string = 'Alice' — the : string is a type annotation" },
      { title: "Try wrong assignment", body: "name = 42 — VS Code shows red error immediately" },
      { title: "Compare to JS", body: "In JavaScript, name = 42 works silently until something breaks at runtime" },
      { title: "Run tsc or use Next.js", body: "Next.js compiles TS automatically — no extra setup" },
      { title: "Read error messages", body: "TypeScript errors tell you exactly what type was expected vs received" },
    ],
    example: `\`\`\`typescript
// JavaScript — bug hides until runtime
let price = "19.99";
price = price + 5; // "19.995" — string concat, not math!

// TypeScript — caught immediately
let typedPrice: number = 19.99;
// typedPrice = "19.99"; // ERROR: Type 'string' is not assignable to type 'number'
typedPrice = typedPrice + 5; // 24.99 ✓
\`\`\``,
    realWorld: `Microsoft, Google, Airbnb, and Slack migrated large JavaScript codebases to TypeScript. VS Code itself is written in TypeScript.`,
    commonMistakes: `1. **Using any everywhere** — defeats the purpose\n2. **Ignoring TS errors** — never use @ts-ignore without a comment explaining why\n3. **Learning TS before JS** — learn JavaScript fundamentals first`,
    tryIt: `In the Live Demo, change \`typedPrice\` to a string and observe the TypeScript error. Then fix it.`,
    quiz: [q("TypeScript catches most type errors at…", ["Runtime in browser", "Compile/edit time in your editor", "Git push only", "Vercel deploy"], 1), q("TypeScript files compile to…", ["Python", "Plain JavaScript", "HTML", "CSS"], 1), q("Main benefit of TypeScript is…", ["Faster CSS", "Catching bugs before runtime", "Replacing HTML", "Database queries"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// TypeScript catches this BEFORE you run the code\nlet price: number = 19.99;\nprice = price + 5;\nconsole.log("Total:", price);\n\n// Uncomment below to see the error:\n// price = "free";` },
  }),

  L("basic-types", "Basic Types & Primitives", "typescript", "base", 2, 25, {
    summary: "Master TypeScript's built-in types: string, number, boolean, arrays, null, undefined, any, unknown, and never.",
    objectives: ["Annotate variables with primitive types", "Use arrays and tuple types", "Understand any vs unknown vs never", "Avoid Object/String/Number wrappers"],
    whatIs: `TypeScript has **built-in type primitives** that mirror JavaScript values:

| Type | Example | Use for |
|------|---------|---------|
| \`string\` | \`"hello"\` | Text |
| \`number\` | \`42\`, \`3.14\` | All numbers |
| \`boolean\` | \`true\` / \`false\` | Yes/no |
| \`null\` | \`null\` | Intentional empty |
| \`undefined\` | \`undefined\` | Not yet set |
| \`any\` | anything | Escape hatch — avoid |
| \`unknown\` | anything | Safe any — must narrow first |
| \`never\` | — | Function that never returns |`,
    whyUse: `Types tell TypeScript what shape your data has. Without them, everything is \`any\` and you lose all safety.`,
    whenToUse: `- **string/number/boolean** — always, for basic values\n- **unknown** — API responses you haven't validated yet\n- **never** — exhaustive switch checks\n- **Avoid** \`Object\`, \`String\`, \`Number\`, \`Boolean\` (capitalized wrappers)`,
    steps: [
      { title: "Annotate primitives", body: "let name: string = 'Alice'" },
      { title: "Type arrays", body: "let ids: number[] = [1, 2, 3] or Array<number>" },
      { title: "Use tuples", body: "let pair: [string, number] = ['age', 25]" },
      { title: "Prefer unknown over any", body: "let data: unknown = fetchResult — must check type before use" },
      { title: "Use never for exhaustiveness", body: "default case in switch that should never run" },
    ],
    example: `\`\`\`typescript
// Primitives
let name: string = "Alice";
let age: number = 25;
let active: boolean = true;

// Arrays
let tags: string[] = ["html", "css"];
let scores: Array<number> = [90, 85];

// Tuple — fixed positions
let entry: [string, number] = ["Alice", 25];

// unknown — safe
let input: unknown = "hello";
if (typeof input === "string") {
  console.log(input.toUpperCase()); // narrowed to string
}
\`\`\``,
    realWorld: `Every API response, form field, and database record gets typed with these primitives in production apps.`,
    commonMistakes: `1. **Using any** to silence errors\n2. **Capitalized Object** instead of object shape\n3. **Forgetting null** — use string | null when value can be empty`,
    tryIt: `Create variables for a user: name (string), age (number), tags (string array), and a tuple [name, age]. Log them all.`,
    quiz: [q("unknown is safer than any because…", ["It's faster", "You must narrow it before use", "It only accepts strings", "It compiles to JSON"], 1), q("A tuple type [string, number] means…", ["Any array", "Exactly 2 items: string then number", "Only strings", "A function"], 1), q("never is used for…", ["Empty strings", "Functions that never return / impossible cases", "Null values", "Arrays"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `let name: string = "Alice";\nlet age: number = 25;\nlet tags: string[] = ["ts", "react"];\nlet pair: [string, number] = [name, age];\n\nlet input: unknown = "TypeScript";\nif (typeof input === "string") {\n  console.log(input.toUpperCase());\n}\nconsole.log({ name, age, tags, pair });` },
  }),

  L("interfaces", "Interfaces", "typescript", "base", 3, 30, {
    summary: "Define object shapes with interface — extends, optional fields, readonly, index signatures, and declaration merging.",
    objectives: ["Create interfaces for object shapes", "Use extends to inherit interfaces", "Apply optional, readonly, and index signatures", "Understand interface merging and implements"],
    whatIs: `An **interface** describes the **shape of an object** — what properties exist and their types.

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email?: string;       // optional
  readonly createdAt: Date;  // cannot reassign
}
\`\`\`

Interfaces are the most common way to type objects in TypeScript. They match how JavaScript objects work at runtime.`,
    whyUse: `- **Contracts** — everyone knows what fields an object has\n- **Extends** — reuse and combine shapes\n- **implements** — classes must follow the interface\n- **Merging** — declare same interface twice, fields combine (great for plugins)`,
    whenToUse: `**Use interface for:**\n- Object shapes (User, Product, API response)\n- Class contracts (class User implements Serializable)\n- Extending third-party types via merging\n\n**Prefer type alias when:** you need unions, mapped types, or primitives`,
    steps: [
      { title: "Define basic interface", body: "interface Point { x: number; y: number }" },
      { title: "Add optional fields", body: "label?: string — may or may not exist" },
      { title: "Extend interfaces", body: "interface ColoredPoint extends Point { color: string }" },
      { title: "Add function signatures", body: "update(id: string): void or update: (id: string) => void" },
      { title: "Use implements in class", body: "class Account implements Syncable { sync() {} }" },
    ],
    example: `\`\`\`typescript
interface Response {
  status: number;
  body: string;
}

interface JSONResponse extends Response {
  version: number;
  /** In bytes */
  size?: number;
  readonly cached: boolean;
  update(retry: number): void;
  [key: string]: number; // index signature — extra numeric fields OK
}

// Declaration merging — both combine into one interface
interface Config { api: string }
interface Config { timeout: number }
// Result: { api: string; timeout: number }

class User implements Syncable {
  sync(): void { console.log("synced"); }
}
interface Syncable { sync(): void }
\`\`\``,
    realWorld: `React component props are almost always typed with interfaces: \`interface ButtonProps { label: string; onClick: () => void }\``,
    commonMistakes: `1. **Confusing interface with class** — interface has no runtime code\n2. **Over-using index signatures** — loses type safety\n3. **Forgetting readonly** — use for IDs, timestamps that shouldn't change`,
    tryIt: `Create an interface \`Book\` with title, author, optional pages, and readonly isbn. Create a variable that satisfies it.`,
    quiz: [q("interface describes…", ["A CSS class", "The shape of an object", "A npm package", "A database"], 1), q("email?: string means…", ["Email is required", "Email is optional", "Email is readonly", "Email is a function"], 1), q("interface merging combines…", ["Two classes", "Multiple declarations of same interface name", "JS and TS files", "Arrays and objects"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `interface Book {\n  title: string;\n  author: string;\n  pages?: number;\n  readonly isbn: string;\n}\n\nconst book: Book = {\n  title: "TypeScript Handbook",\n  author: "Microsoft",\n  isbn: "978-1234567890",\n  pages: 400,\n};\n\n// book.isbn = "x"; // ERROR: readonly\nconsole.log(book);` },
  }),

  L("type-aliases", "Type Aliases", "typescript", "base", 4, 30, {
    summary: "Use the type keyword for unions, intersections, mapped types, conditional types, and types derived from values.",
    objectives: ["Create type aliases for any shape", "Build union and intersection types", "Use mapped and conditional types", "Extract types with keyof and typeof"],
    whatIs: `A **type alias** names any type — not just objects.

\`\`\`typescript
type ID = string | number;           // union
type Point = { x: number; y: number }; // object
type Callback = (data: string) => void; // function
\`\`\`

\`type\` is more **flexible** than \`interface\` — it supports unions, primitives, mapped types, and conditional types.`,
    whyUse: `- **Unions** — \`"small" | "medium" | "large"\`\n- **Intersections** — combine two types with \`&\`\n- **Mapped types** — transform all properties\n- **Conditional types** — if/else inside the type system\n- **typeof** — get type from a value`,
    whenToUse: `**Use type when:**\n- Union: \`string | number\`\n- Primitive alias: \`type ID = string\`\n- Mapped/conditional types\n- Tuple types\n\n**Use interface when:** object shape that might be extended via merging`,
    steps: [
      { title: "Basic alias", body: "type Name = string" },
      { title: "Union type", body: "type Status = 'active' | 'inactive' | 'banned'" },
      { title: "Intersection", body: "type Employee = Person & { employeeId: string }" },
      { title: "Mapped type", body: "type Readonly<T> = { readonly [K in keyof T]: T[K] }" },
      { title: "Conditional type", body: "type IsString<T> = T extends string ? 'yes' : 'no'" },
    ],
    example: `\`\`\`typescript
// Union — one of several options
type Size = "small" | "medium" | "large";

// Intersection — merge types
type Admin = User & { permissions: string[] };

// Type from value
const config = { api: "https://api.dev", timeout: 5000 } as const;
type Config = typeof config; // { readonly api: "https://api.dev"; readonly timeout: 5000 }

// Mapped type — make all fields optional
type PartialUser = { [K in keyof User]?: User[K] };

// Conditional type
type ExtractString<T> = T extends string ? T : never;
type OnlyStrings = ExtractString<string | number>; // string

// Template literal type
type Lang = "en" | "fr";
type Page = "home" | "about";
type Route = \`/\${Lang}/\${Page}\`; // "/en/home" | "/en/about" | ...
\`\`\``,
    realWorld: `Redux actions use union types: \`type Action = AddTodo | RemoveTodo | ToggleTodo\`. API libraries use mapped types to generate optional versions of request bodies.`,
    commonMistakes: `1. **Using type for simple objects only** — explore unions and mapped types\n2. **Not using as const** — locks literal types for typeof\n3. **Over-complex conditional types** — start simple`,
    tryIt: `Create a union type \`Result = { ok: true; data: string } | { ok: false; error: string }\` and write a function that handles both cases.`,
    quiz: [q("type Size = 's' | 'm' | 'l' is a…", ["Interface", "Union type alias", "Class", "Enum"], 1), q("typeof config gets type from…", ["A class", "A runtime value", "CSS", "HTML"], 1), q("Mapped types use…", ["if statements", "keyof to iterate properties", "npm install", "Git"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type Result =\n  | { ok: true; data: string }\n  | { ok: false; error: string };\n\nfunction handle(result: Result) {\n  if (result.ok) {\n    console.log("Data:", result.data);\n  } else {\n    console.error("Error:", result.error);\n  }\n}\n\nhandle({ ok: true, data: "Hello" });\nhandle({ ok: false, error: "Not found" });` },
  }),

  L("interfaces-vs-types", "Interfaces vs Types", "typescript", "base", 5, 20, {
    summary: "Know when to use interface vs type — they overlap for objects but differ for unions, merging, and performance.",
    objectives: ["Choose interface or type correctly", "Understand declaration merging", "Know performance differences", "Follow team conventions"],
    whatIs: `Both \`interface\` and \`type\` can describe object shapes. The differences:

| Feature | interface | type |
|---------|-----------|------|
| Object shapes | ✓ | ✓ |
| Union types | ✗ | ✓ |
| Extend/inherit | extends | & intersection |
| Declaration merge | ✓ | ✗ |
| Mapped types | ✗ | ✓ |
| Primitives | ✗ | ✓ |`,
    whyUse: `Using the right one keeps code readable and avoids errors. Most teams use **interface for objects** and **type for everything else**.`,
    whenToUse: `- **interface** — React props, API models, class implements\n- **type** — unions, function types, utility types, tuples`,
    steps: [
      { title: "Object shape → interface", body: "interface User { name: string }" },
      { title: "Union → type", body: "type ID = string | number" },
      { title: "Extend interface", body: "interface Admin extends User" },
      { title: "Extend type", body: "type Admin = User & { role: string }" },
      { title: "Pick one convention per project", body: "Consistency matters more than which you pick" },
    ],
    example: `\`\`\`typescript
// interface — great for objects
interface Animal { name: string; speak(): void }

// type — great for unions
type Pet = Cat | Dog;

// Both work for objects, but only type does unions:
type Status = "loading" | "success" | "error"; // ✓ only with type
\`\`\``,
    realWorld: `Google's TypeScript style guide recommends interface for object shapes. Many codebases use type for discriminated unions in reducers.`,
    commonMistakes: `1. **Debating endlessly** — pick a convention and move on\n2. **Using type when you need merging** — libraries extend via interface\n3. **Using interface for unions** — not possible`,
    tryIt: `Define the same User object with both interface and type. Then create a Status union with type only.`,
    quiz: [q("Only type can define…", ["Object shapes", "Union types like 'a' | 'b'", "Classes", "Functions"], 1), q("Declaration merging works with…", ["type only", "interface only", "Both equally", "Neither"], 1), q("For React component props, most teams use…", ["interface", "CSS classes", "HTML attributes", "Git"], 0)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `interface User { name: string; age: number }\ntype Status = "online" | "offline" | "away";\n\nconst user: User = { name: "Bob", age: 30 };\nconst status: Status = "online";\nconsole.log(user, status);` },
  }),

  L("functions-types", "Functions & Return Types", "typescript", "base", 6, 24, {
    summary: "Type function parameters, return values, optional params, and function overloads for precise APIs.",
    objectives: ["Annotate params and return types", "Use optional and default parameters", "Write function overloads", "Type arrow functions and callbacks"],
    whatIs: `Functions get types on **parameters** and **return value**:

\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}

const greet = (name: string): string => \`Hello, \${name}\`;
\`\`\``,
    whyUse: `Typed functions prevent calling with wrong arguments. Your editor shows exactly what to pass.`,
    whenToUse: `Every function you write in a TypeScript project — especially API handlers, utilities, and React event handlers.`,
    steps: [
      { title: "Type params", body: "function log(msg: string, level: number)" },
      { title: "Type return", body: ": void for no return, : string for string return" },
      { title: "Optional params", body: "function greet(name: string, title?: string)" },
      { title: "Arrow functions", body: "const fn = (x: number): number => x * 2" },
      { title: "Overloads", body: "Multiple call signatures for different param combinations" },
    ],
    example: `\`\`\`typescript
// Basic
function multiply(a: number, b: number): number {
  return a * b;
}

// Optional param
function createUser(name: string, role?: string): User {
  return { name, role: role ?? "user" };
}

// Function overloads
function format(input: string): string;
function format(input: number): string;
function format(input: string | number): string {
  return String(input);
}
\`\`\``,
    realWorld: `Every React event handler: \`onChange={(e: ChangeEvent<HTMLInputElement>) => ...}\``,
    commonMistakes: `1. **Forgetting return type on public APIs**\n2. **Using Function type** — too vague, type the signature\n3. **Implicit any on callbacks** — always type event handlers`,
    tryIt: `Write a function \`divide(a: number, b: number): number | null\` that returns null when b is 0.`,
    quiz: [q(": void means…", ["Returns a string", "Returns nothing", "Returns null only", "Returns any"], 1), q("Optional param uses…", ["! suffix", "? suffix", "* prefix", "@ decorator"], 1), q("Function overloads allow…", ["Multiple names", "Different call signatures for same function", "Faster code", "CSS styling"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `function divide(a: number, b: number): number | null {\n  if (b === 0) return null;\n  return a / b;\n}\n\nfunction greet(name: string, title?: string): string {\n  return title ? \`Hello, \${title} \${name}\` : \`Hello, \${name}\`;\n}\n\nconsole.log(divide(10, 2));\nconsole.log(divide(10, 0));\nconsole.log(greet("Alice", "Dr"));` },
  }),

  L("arrays-tuples", "Arrays & Tuples", "typescript", "base", 7, 22, {
    summary: "Type fixed-length tuples and flexible arrays — essential for coordinates, API pairs, and React useState.",
    objectives: ["Type homogeneous arrays", "Create tuple types with fixed positions", "Use readonly tuples", "Understand destructuring with types"],
    whatIs: `**Array:** all items same type — \`string[]\`\n**Tuple:** fixed length, specific type per position — \`[string, number]\``,
    whyUse: `Tuples power React's useState: \`const [count, setCount] = useState(0)\` returns \`[number, Dispatch<SetStateAction<number>>]\`.`,
    whenToUse: `- **Array** — list of users, tags, scores\n- **Tuple** — [key, value] pairs, coordinates, useState return`,
    steps: [
      { title: "Array syntax", body: "number[] or Array<number>" },
      { title: "Tuple syntax", body: "[string, number, boolean]" },
      { title: "Optional tuple elements", body: "[string, number?]" },
      { title: "Readonly tuple", body: "readonly [string, number]" },
      { title: "Destructuring preserves types", body: "const [name, age] = entry" },
    ],
    example: `\`\`\`typescript
let scores: number[] = [90, 85, 92];
let entry: [string, number] = ["Alice", 25];

// React-style tuple
type UseState<T> = [T, (value: T) => void];
let state: UseState<number> = [0, (n) => {}];

// Labeled tuple (TS 4.0+)
type Range = [min: number, max: number];
\`\`\``,
    realWorld: `useState, useReducer, and coordinate systems [lat, lng] all use tuples in TypeScript React apps.`,
    commonMistakes: `1. **Using array when tuple is needed** — loses position meaning\n2. **Pushing to tuple** — tuples have fixed length by convention`,
    tryIt: `Create a tuple type for an RGB color [number, number, number] and an array of those colors.`,
    quiz: [q("[string, number] is a…", ["Regular array", "Tuple with 2 fixed types", "Interface", "Class"], 1), q("number[] means…", ["Tuple of numbers", "Array of numbers", "Single number", "Object"], 1), q("React useState returns a…", ["String", "Tuple", "Interface", "Promise"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type RGB = [number, number, number];\nconst red: RGB = [255, 0, 0];\nconst palette: RGB[] = [red, [0, 255, 0], [0, 0, 255]];\n\nconst entry: [string, number] = ["Alice", 25];\nconst [name, age] = entry;\nconsole.log(name, age, palette);` },
  }),

  L("union-intersection", "Union & Intersection Types", "typescript", "intermediate", 8, 26, {
    summary: "Combine types with | (or) and & (and) — the foundation of flexible APIs and mixins.",
    objectives: ["Build union types for multiple options", "Merge types with intersection", "Narrow unions safely", "Use discriminated unions"],
    whatIs: `**Union (|):** value can be **one of** several types — \`string | number\`\n**Intersection (&):** value must satisfy **all** types — \`A & B\``,
    whyUse: `Unions model real-world "this OR that" data. Intersections compose types without inheritance.`,
    whenToUse: `- **Union** — ID that is string or number, API success OR error\n- **Intersection** — combine User + Timestamps, mixin patterns`,
    steps: [
      { title: "Create union", body: "type ID = string | number" },
      { title: "Narrow with typeof", body: "if (typeof id === 'string') { ... }" },
      { title: "Create intersection", body: "type Employee = Person & { id: string }" },
      { title: "Discriminated union", body: "Add common field like status or type to narrow with switch" },
      { title: "Exhaustive check", body: "default case with never to catch missing cases" },
    ],
    example: `\`\`\`typescript
type ID = string | number;

function printId(id: ID) {
  if (typeof id === "string") {
    console.log(id.toUpperCase()); // string
  } else {
    console.log(id.toFixed(2)); // number
  }
}

// Discriminated union
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function area(shape: Shape) {
  switch (shape.kind) {
    case "circle": return Math.PI * shape.radius ** 2;
    case "rect": return shape.width * shape.height;
  }
}
\`\`\``,
    realWorld: `Fetch responses: \`{ data: T } | { error: string }\`. Redux actions are discriminated unions with a \`type\` field.`,
    commonMistakes: `1. **Not narrowing before use** — can't call .toUpperCase() on string | number\n2. **Forgetting default in switch** — TS won't narrow exhaustively`,
    tryIt: `Create a discriminated union for API responses: success with data, error with message. Handle both in a function.`,
    quiz: [q("string | number means…", ["Always string", "String OR number", "String AND number", "Neither"], 1), q("A & B means value must…", ["Be A or B", "Satisfy both A and B", "Be neither", "Be null"], 1), q("Discriminated unions use a common…", ["Random field", "Literal tag field like 'kind' or 'status'", "CSS class", "npm script"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type ApiResponse =\n  | { status: "ok"; data: string }\n  | { status: "error"; message: string };\n\nfunction handle(res: ApiResponse) {\n  switch (res.status) {\n    case "ok": console.log(res.data); break;\n    case "error": console.error(res.message); break;\n  }\n}\n\nhandle({ status: "ok", data: "Users loaded" });\nhandle({ status: "error", message: "404" });` },
  }),

  L("generics", "Generics", "typescript", "intermediate", 9, 28, {
    summary: "Write reusable functions, interfaces, and classes that work with any type while keeping full type safety.",
    objectives: ["Write generic functions", "Use generics on interfaces and classes", "Apply constraints with extends", "Understand inference"],
    whatIs: `**Generics** are type variables — placeholders for types:

\`\`\`typescript
function wrap<T>(value: T): T[] {
  return [value];
}
wrap<number>(42);    // number[]
wrap<string>("hi");  // string[]
\`\`\`

Like a function parameter, but for **types**.`,
    whyUse: `One function works with strings, numbers, objects — without losing type information (unlike any).`,
    whenToUse: `- Utility functions: first(), map(), filter()\n- API wrappers: ApiResponse<T>\n- React: useState<T>, useRef<T>\n- Classes: Box<T>, Repository<T>`,
    steps: [
      { title: "Generic function", body: "function identity<T>(arg: T): T { return arg }" },
      { title: "Generic interface", body: "interface ApiResponse<T> { data: T; status: number }" },
      { title: "Constraint", body: "function log<T extends { id: string }>(item: T)" },
      { title: "Multiple type params", body: "function pair<K, V>(key: K, val: V): [K, V]" },
      { title: "Let TS infer", body: "identity('hello') — T inferred as string, no need to pass <string>" },
    ],
    example: `\`\`\`typescript
interface ApiCall<Response> {
  data: Response;
  status: number;
}

// Constraint — Response must have status
interface ApiCall2<Response extends { status: number }> {
  data: Response;
}

class Box<Type> {
  contents: Type;
  constructor(value: Type) { this.contents = value; }
}

const stringBox = new Box("hello"); // Box<string>
const numBox = new Box(42);         // Box<number>
\`\`\``,
    realWorld: `Array<T>, Promise<T>, useState<T>, fetch().then(r => r.json() as T) — generics everywhere in modern TS.`,
    commonMistakes: `1. **Over-specifying <T>** when inference works\n2. **Using any instead of generic** — loses safety\n3. **Too many type params** — simplify if > 2`,
    tryIt: `Write a generic function \`first<T>(arr: T[]): T | undefined\` and test with number[] and string[].`,
    quiz: [q("<T> in a function means…", ["A HTML tag", "A type placeholder", "A test", "A CSS class"], 1), q("extends in generics…", ["Deletes types", "Constrains what T can be", "Imports npm", "Runs CSS"], 1), q("new Box('hi') infers T as…", ["number", "string", "boolean", "any"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `function first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\ninterface ApiResponse<T> {\n  data: T;\n  status: number;\n}\n\nconst nums = first([1, 2, 3]);\nconst strs = first(["a", "b"]);\nconst res: ApiResponse<string[]> = { data: ["x"], status: 200 };\nconsole.log(nums, strs, res);` },
  }),

  L("control-flow-analysis", "Control Flow Analysis", "typescript", "intermediate", 10, 32, {
    summary: "How TypeScript narrows types automatically inside if, switch, and typeof checks — the core of type safety.",
    objectives: ["Understand type narrowing in if blocks", "Use typeof, instanceof, and in checks", "Write custom type guard functions", "Use assertion functions and as const"],
    whatIs: `**Control Flow Analysis (CFA)** is TypeScript's ability to **narrow** a broad type to a specific type based on your code logic.

\`\`\`typescript
function padLeft(input: string | number) {
  if (typeof input === "string") {
    return input; // TS knows: input is string here
  }
  return String(input); // TS knows: input is number here
}
\`\`\`

CFA works inside \`if\`, \`else\`, \`switch\`, \`&&\`, assignment, and after type guard functions.`,
    whyUse: `Without narrowing, union types are unusable — you can't call string methods on \`string | number\`. CFA makes unions safe.`,
    whenToUse: `Every time you have a union type and need to use type-specific methods or properties.`,
    steps: [
      { title: "typeof for primitives", body: "if (typeof x === 'string')" },
      { title: "in for objects", body: "if ('error' in response)" },
      { title: "instanceof for classes", body: "if (input instanceof Array)" },
      { title: "Custom type guard", body: "function isUser(x: unknown): x is User { ... }" },
      { title: "Assertion function", body: "function assert(x: unknown): asserts x is User { if (!x) throw Error() }" },
    ],
    example: `\`\`\`typescript
// typeof narrowing
function example(input: string | number) {
  if (typeof input === "string") {
    return input.length; // string
  }
  return input.toFixed(2); // number
}

// Discriminated union + switch
type Response =
  | { status: 200; body: string }
  | { status: 400; error: string };

function handle(res: Response) {
  switch (res.status) {
    case 200: return res.body;
    case 400: return res.error;
  }
}

// Custom type guard
function isError(res: Response): res is { status: 400; error: string } {
  return res.status === 400;
}

// as const — lock literal types
const player = { name: "Zagreus", weapon: "sword" } as const;
// player.name is "Zagreus" not string
\`\`\``,
    realWorld: `Every API handler checks if response has error field. React checks if children is valid element. Form libraries narrow field values.`,
    commonMistakes: `1. **Not narrowing before access** — TS error is protecting you\n2. **Mutating narrowed variables** — reassignment can widen type again\n3. **Wrong type guard return** — must return boolean, use \`x is Type\` syntax`,
    tryIt: `Write a function accepting string | string[] | number. Return length for strings, sum for arrays, double for numbers. Use typeof and Array.isArray.`,
    quiz: [q("Inside if (typeof x === 'string'), x is…", ["number", "string", "any", "unknown"], 1), q("Type guard return type uses…", ["x: Type", "x is Type", "x => Type", "Type<x>"], 1), q("as const makes…", ["Values mutable", "Literal types locked", "Values any", "Code faster"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `function process(input: string | string[] | number): number {\n  if (typeof input === "string") return input.length;\n  if (Array.isArray(input)) return input.join("").length;\n  return input * 2;\n}\n\nconsole.log(process("hello"));\nconsole.log(process(["a", "b"]));\nconsole.log(process(21));\n\nconst cfg = { theme: "dark", lang: "en" } as const;\nconsole.log(cfg);` },
  }),

  L("type-guards", "Type Guards & Narrowing", "typescript", "intermediate", 11, 26, {
    summary: "Write reusable type guard functions and use built-in guards like Array.isArray to safely narrow types.",
    objectives: ["Create custom type guard functions", "Use built-in guards", "Understand assertion functions", "Track narrowing through variables"],
    whatIs: `A **type guard** is a function that returns \`value is SomeType\`:

\`\`\`typescript
function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}
\`\`\`

After \`if (isFish(pet))\`, TypeScript knows pet is Fish inside the block.`,
    whyUse: `Extract complex checks into reusable functions. Keeps main logic clean.`,
    whenToUse: `When the same narrowing logic is used in multiple places, or when \`in\` / \`typeof\` isn't enough.`,
    steps: [
      { title: "Built-in guards", body: "Array.isArray(), typeof x === 'string'" },
      { title: "Custom guard", body: "function isUser(x: unknown): x is User" },
      { title: "Use in if", body: "if (isUser(data)) { data.name }" },
      { title: "Assertion function", body: "asserts param is Type — throws if false" },
      { title: "Track via boolean", body: "const ok = isUser(data); if (ok) { ... }" },
    ],
    example: `\`\`\`typescript
interface User { name: string; email: string }
interface Admin extends User { permissions: string[] }

function isAdmin(user: User): user is Admin {
  return "permissions" in user;
}

function assertUser(obj: unknown): asserts obj is User {
  if (!obj || typeof obj !== "object" || !("name" in obj)) {
    throw new Error("Not a user");
  }
}
\`\`\``,
    realWorld: `Zod and Yup validators act as runtime type guards. Custom guards validate API JSON before use.`,
    commonMistakes: `1. **Guard that lies** — if function returns true, value MUST be that type\n2. **Forgetting is keyword** — return type must be \`x is Type\``,
    tryIt: `Write isStringArray(value: unknown): value is string[] and test it.`,
    quiz: [q("Type guard return type is…", ["boolean only", "value is Type", "Type<value>", "any"], 1), q("asserts obj is User means…", ["Returns User", "Narrows obj in scope or throws", "Creates new User", "Imports User"], 1), q("Array.isArray() is a…", ["Class", "Built-in type guard", "CSS property", "npm package"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `function isStringArray(value: unknown): value is string[] {\n  return Array.isArray(value) && value.every(v => typeof v === "string");\n}\n\nfunction print(value: unknown) {\n  if (isStringArray(value)) {\n    console.log("Strings:", value.join(", "));\n  } else {\n    console.log("Not a string array");\n  }\n}\n\nprint(["a", "b", "c"]);\nprint([1, 2, 3]);` },
  }),

  L("classes-typescript", "Classes in TypeScript", "typescript", "intermediate", 12, 32, {
    summary: "TypeScript classes with access modifiers, readonly, parameter properties, generics, abstract classes, and implements.",
    objectives: ["Write typed classes with modifiers", "Use parameter properties shorthand", "Implement interfaces on classes", "Create abstract classes and generic classes"],
    whatIs: `TypeScript adds type safety to ES2015 JavaScript classes:

\`\`\`typescript
class User {
  readonly id: string;
  name: string;
  private email: string;

  constructor(id: string, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
  }
}
\`\`\`

**Access modifiers:** \`public\` (default), \`private\`, \`protected\`, \`readonly\``,
    whyUse: `Classes organize data + behavior. TypeScript ensures you implement required methods and use correct types.`,
    whenToUse: `- Angular components and services\n- Node.js service classes\n- Domain models with methods\n- When OOP fits the problem (not always — prefer functions for simple cases)`,
    steps: [
      { title: "Basic class", body: "Fields, constructor, methods with types" },
      { title: "Access modifiers", body: "private email — only accessible inside class" },
      { title: "Parameter properties", body: "constructor(public name: string) {} — shorthand" },
      { title: "implements interface", body: "class Account implements Syncable" },
      { title: "Generic class", body: "class Box<T> { contents: T }" },
    ],
    example: `\`\`\`typescript
class User {
  readonly createdAt = new Date();
  roles = ["user"];

  constructor(
    public id: string,
    public name: string,
    private email: string
  ) {}

  greet(): string {
    return \`Hello, \${this.name}\`;
  }

  #privateField = "runtime private"; // JS private (enforced at runtime)
}

abstract class Animal {
  abstract getName(): string;
  move(): void { console.log("moving"); }
}

class Dog extends Animal {
  getName() { return "Dog"; }
}

class Box<Type> {
  constructor(public contents: Type) {}
}
\`\`\``,
    realWorld: `Angular services, NestJS controllers, and Prisma client models all use TypeScript classes extensively.`,
    commonMistakes: `1. **private vs #private** — TS private is compile-time only; # is runtime\n2. **Not using parameter properties** — verbose constructor boilerplate\n3. **Classes for everything** — functions + interfaces often suffice in React`,
    tryIt: `Create a class Product with id, name, price, and a method getPriceWithTax(rate: number): number.`,
    quiz: [q("private fields are…", ["Public at runtime", "Compile-time only in TS", "CSS properties", "Always readonly"], 1), q("abstract class can…", ["Be instantiated directly", "Only be extended", "Replace interface", "Run without class"], 1), q("constructor(public name: string) is…", ["Invalid syntax", "Parameter property shorthand", "A decorator", "An interface"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `class Product {\n  constructor(\n    public id: string,\n    public name: string,\n    public price: number\n  ) {}\n\n  getPriceWithTax(rate: number): number {\n    return this.price * (1 + rate);\n  }\n}\n\nconst laptop = new Product("1", "Laptop", 999);\nconsole.log(laptop.getPriceWithTax(0.2));` },
  }),

  L("utility-types", "Utility Types", "typescript", "intermediate", 13, 28, {
    summary: "Use built-in Partial, Pick, Omit, Record, ReturnType, and Required to transform types without rewriting them.",
    objectives: ["Use Partial and Required", "Pick and Omit specific keys", "Use Record and ReturnType", "Combine utility types"],
    whatIs: `TypeScript ships **global utility types** that transform existing types:

| Utility | What it does |
|---------|-------------|
| \`Partial<T>\` | All fields optional |
| \`Required<T>\` | All fields required |
| \`Pick<T, K>\` | Only selected keys |
| \`Omit<T, K>\` | Remove selected keys |
| \`Record<K, V>\` | Object with key type K, value type V |
| \`ReturnType<F>\` | Return type of function F |`,
    whyUse: `Don't duplicate type definitions. Derive update forms, DTOs, and configs from a single source of truth.`,
    whenToUse: `- **Partial<User>** — update form (not all fields required)\n- **Pick<User, 'id' | 'name'>** — public profile\n- **Omit<User, 'password'>** — safe API response`,
    steps: [
      { title: "Partial for updates", body: "function updateUser(id: string, data: Partial<User>)" },
      { title: "Pick for subsets", body: "type PublicUser = Pick<User, 'id' | 'name'>" },
      { title: "Omit for safety", body: "type SafeUser = Omit<User, 'password'>" },
      { title: "ReturnType", body: "type Result = ReturnType<typeof fetchUsers>" },
      { title: "Combine", body: "Partial<Pick<User, 'name' | 'email'>>" },
    ],
    example: `\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

type UpdateUser = Partial<Pick<User, "name" | "email">>;
type PublicUser = Omit<User, "password">;
type UserId = Pick<User, "id">;

type Role = "admin" | "user";
type Permissions = Record<Role, string[]>;
// { admin: string[]; user: string[] }
\`\`\``,
    realWorld: `Prisma generates utility types from your schema. React component libraries use Pick for optional prop subsets.`,
    commonMistakes: `1. **Rewriting types manually** — use utilities\n2. **Over-nesting** — Partial<Partial<T>> is rarely needed`,
    tryIt: `Given a Product interface, create UpdateProduct (partial name/price) and PublicProduct (omit cost).`,
    quiz: [q("Partial<T> makes all fields…", ["Required", "Optional", "Readonly", "Deleted"], 1), q("Omit<User, 'password'>…", ["Adds password", "Removes password field", "Makes password optional", "Deletes User"], 1), q("ReturnType<typeof fn> gets…", ["Parameter types", "Function's return type", "CSS type", "npm version"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `interface Product {\n  id: string;\n  name: string;\n  price: number;\n  cost: number;\n}\n\ntype UpdateProduct = Partial<Pick<Product, "name" | "price">>;\ntype PublicProduct = Omit<Product, "cost">;\n\nfunction update(id: string, data: UpdateProduct) {\n  console.log("Updating", id, data);\n}\n\nconst pub: PublicProduct = { id: "1", name: "Laptop", price: 999 };\nupdate("1", { price: 899 });\nconsole.log(pub);` },
  }),

  L("enums", "Enums & Literal Types", "typescript", "intermediate", 14, 20, {
    summary: "Use string literal unions (preferred) or enums for a fixed set of named constants.",
    objectives: ["Create string literal unions", "Use const enums for zero runtime cost", "Know when to avoid numeric enums", "Prefer unions over enums in modern TS"],
    whatIs: `**String literal union** (modern preferred):\n\`type Direction = "north" | "south" | "east" | "west"\`\n\n**Enum** (traditional):\n\`enum Direction { North, South, East, West }\``,
    whyUse: `Prevent typos — passing "nroth" instead of "north" becomes a compile error.`,
    whenToUse: `- **Literal unions** — status, size, role (preferred in 2024+)\n- **const enum** — when you need enum syntax with no runtime object`,
    steps: [
      { title: "Literal union", body: 'type Status = "loading" | "success" | "error"' },
      { title: "Use in function", body: "function setStatus(s: Status)" },
      { title: "const object as const", body: "const Status = { Loading: 'loading', ... } as const" },
      { title: "Avoid numeric enum", body: "enum X { A, B } — A=0, B=1 — confusing" },
      { title: "Exhaustive switch", body: "switch(status) with never in default" },
    ],
    example: `\`\`\`typescript
// Preferred — string literal union
type Theme = "light" | "dark" | "system";

function setTheme(theme: Theme) {
  document.body.dataset.theme = theme;
}

// const object pattern
const HttpStatus = {
  OK: 200,
  NotFound: 404,
  ServerError: 500,
} as const;
type HttpStatus = typeof HttpStatus[keyof typeof HttpStatus];
\`\`\``,
    realWorld: `Most modern React/Next.js codebases use string unions instead of enums. Angular still uses enums in places.`,
    commonMistakes: `1. **Numeric enums** — auto-increment integers are confusing\n2. **enum when union suffices** — unions have no runtime cost`,
    tryIt: `Create a Theme type with 3 options and a function that logs the active theme.`,
    quiz: [q("String literal union has…", ["Runtime enum object", "No runtime cost", "CSS only", "Database table"], 1), q('type S = "a" | "b" allows…', ["Any string", "Only a or b", "Only numbers", "null"], 1), q("Modern TS prefers…", ["Numeric enums", "String literal unions", "any", "Object"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type Theme = "light" | "dark" | "system";\n\nfunction applyTheme(theme: Theme): void {\n  console.log("Applying theme:", theme);\n}\n\napplyTheme("dark");\n// applyTheme("blue"); // ERROR` },
  }),

  L("mapped-conditional-types", "Mapped & Conditional Types", "typescript", "advanced", 15, 30, {
    summary: "Advanced type-level programming — mapped types transform properties, conditional types act as if/else for types.",
    objectives: ["Write mapped types with keyof", "Create conditional types", "Build template literal types", "Understand when to use these patterns"],
    whatIs: `**Mapped type** — loop over keys:\n\`type Optional<T> = { [K in keyof T]?: T[K] }\`\n\n**Conditional type** — if/else for types:\n\`type IsString<T> = T extends string ? true : false\``,
    whyUse: `Library authors and advanced API typing. Derive complex types from simple ones automatically.`,
    whenToUse: `- Building utility type libraries\n- Typing form validators from schema\n- Advanced generic components\n- **Not** needed for most app code — learn after fundamentals`,
    steps: [
      { title: "keyof gets keys", body: "keyof User → 'id' | 'name' | 'email'" },
      { title: "Mapped type", body: "[K in keyof T]: T[K]" },
      { title: "Add modifiers", body: "readonly [K in keyof T]: T[K]" },
      { title: "Conditional", body: "T extends U ? X : Y" },
      { title: "infer keyword", body: "Extract type from inside another type" },
    ],
    example: `\`\`\`typescript
type Subscriber<T> = {
  [K in keyof T]: (newValue: T[K]) => void;
};

type IsArray<T> = T extends unknown[] ? true : false;

type Flatten<T> = T extends Array<infer U> ? U : T;
type Str = Flatten<string[]>; // string
\`\`\``,
    realWorld: `TypeScript's built-in Partial, Required, Pick are all mapped types. Libraries like tRPC and Zod use conditional types heavily.`,
    commonMistakes: `1. **Over-engineering** — use built-in utilities first\n2. **Unreadable nested conditionals** — add comments or type aliases`,
    tryIt: `Study the example. Create a type that makes all values of an interface into string.`,
    quiz: [q("keyof User produces…", ["User object", "Union of User's keys", "Array", "Function"], 1), q("T extends U ? X : Y is…", ["Runtime if", "Conditional type", "Interface", "Class"], 1), q("Mapped types iterate with…", ["for loop", "K in keyof T", "npm", "CSS"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `interface User { id: string; name: string; age: number }\n\ntype Stringify<T> = { [K in keyof T]: string };\ntype StringUser = Stringify<User>;\n\nconst demo: StringUser = { id: "1", name: "Alice", age: "25" };\nconsole.log(demo);` },
  }),

  L("decorators", "Decorators", "typescript", "advanced", 16, 24, {
    summary: "Attach metadata and modify classes, methods, and properties with decorators — used heavily in Angular and NestJS.",
    objectives: ["Understand decorator syntax", "Know class, method, and property decorators", "See Angular decorator examples", "Enable decorators in tsconfig"],
    whatIs: `**Decorators** are functions that modify classes, methods, or properties. They start with \`@\`:

\`\`\`typescript
@Component({ selector: "app-root", template: "<h1>Hi</h1>" })
class AppComponent {}
\`\`\`

Enabled with \`"experimentalDecorators": true\` in tsconfig (Angular/NestJS projects).`,
    whyUse: `Angular uses @Component, @Injectable, @Input. NestJS uses @Controller, @Get. They reduce boilerplate for frameworks.`,
    whenToUse: `When using Angular, NestJS, or class-validator. Rarely in plain React apps.`,
    steps: [
      { title: "Enable in tsconfig", body: '"experimentalDecorators": true' },
      { title: "Class decorator", body: "@Component({ ... }) on class" },
      { title: "Method decorator", body: "@Get('/users') on method" },
      { title: "Property decorator", body: "@Input() name: string" },
      { title: "Understand they run at class definition time", body: "Not per-instance unless designed that way" },
    ],
    example: `\`\`\`typescript
// Simplified decorator concept
function Log(target: unknown, key: string) {
  console.log("Decorated:", key);
}

class Example {
  @Log
  greet() { return "hi"; }
}

// Angular real usage:
// @Component({ selector: "user-card", template: "..." })
// @Injectable({ providedIn: "root" })
\`\`\``,
    realWorld: `Every Angular component uses @Component. NestJS routes use @Get, @Post, @Body decorators.`,
    commonMistakes: `1. **Using decorators without framework** — rarely needed in React\n2. **Forgetting tsconfig flag** — decorators won't compile`,
    tryIt: `Read about @Component in Angular docs. Identify which decorators this DevLearn app would use if it were Angular.`,
    quiz: [q("Decorators start with…", ["#", "@", "$", "%"], 1), q("@Component is used in…", ["Plain HTML", "Angular", "CSS only", "Git"], 1), q("Decorators require…", ["npm install only", "experimentalDecorators in tsconfig", "Vercel deploy", "Dark mode"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// Decorators need special tsconfig — concept shown here\n// @Component, @Injectable, @Input are Angular decorators\n// @Controller, @Get are NestJS decorators\n\ninterface ComponentConfig {\n  selector: string;\n  template: string;\n}\n\nfunction describeComponent(config: ComponentConfig) {\n  console.log("Would register component:", config.selector);\n}\n\ndescribeComponent({ selector: "app-root", template: "<h1>Hello</h1>" });` },
  }),

  L("strict-mode", "Strict Mode & tsconfig", "typescript", "advanced", 17, 24, {
    summary: "Configure tsconfig.json for maximum type safety — strict, noImplicitAny, strictNullChecks explained.",
    objectives: ["Understand key tsconfig flags", "Enable strict mode", "Configure paths and module resolution", "Fix common strict mode errors"],
    whatIs: `\`tsconfig.json\` controls how TypeScript compiles your project.

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "target": "ES2020",
    "module": "ESNext",
    "jsx": "react-jsx"
  }
}
\`\`\``,
    whyUse: `\`strict: true\` enables all strict checks — catches the most bugs. Always enable for new projects.`,
    whenToUse: `Every TypeScript project. Review tsconfig when joining a new team or starting a new app.`,
    steps: [
      { title: "strict: true", body: "Enables noImplicitAny, strictNullChecks, etc." },
      { title: "strictNullChecks", body: "null and undefined are separate types — can't assign null to string" },
      { title: "noImplicitAny", body: "Error when TS can't infer a type (implicit any)" },
      { title: "paths", body: "Use @/* path aliases for clean imports" },
      { title: "include/exclude", body: "Which files TS compiles" },
    ],
    example: `\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2020",
    "lib": ["ES2020", "DOM"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
\`\`\``,
    realWorld: `Next.js, Create React App, and Angular CLI all generate tsconfig.json. This DevLearn app uses strict TypeScript.`,
    commonMistakes: `1. **strict: false** — leaves bugs in production\n2. **skipLibCheck: false issues** — usually keep skipLibCheck: true\n3. **Ignoring TS errors in CI** — always run tsc in build`,
    tryIt: `Open this project's tsconfig.json. Identify strict, paths, and include settings.`,
    quiz: [q("strict: true enables…", ["Faster CSS", "All strict type checks", "Git commits", "Dark mode"], 1), q("strictNullChecks prevents…", ["Using strings", "Assigning null to non-nullable types", "Using arrays", "Imports"], 1), q("paths in tsconfig enables…", ["@/ imports", "CSS paths", "Git branches", "npm scripts"], 0)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// With strictNullChecks, this would error:\nlet name: string = "Alice";\n// name = null; // ERROR under strict null checks\n\nlet maybe: string | null = null;\nif (maybe !== null) {\n  console.log(maybe.toUpperCase());\n}\nconsole.log("Strict mode protects you!");` },
  }),

  L("ts-with-frameworks", "TypeScript with React & Node", "typescript", "advanced", 18, 28, {
    summary: "Apply TypeScript in real projects — React component props, hooks, API routes, and Node.js Express handlers.",
    objectives: ["Type React components and props", "Type useState, useRef, and events", "Type Express/API handlers", "Use community @types packages"],
    whatIs: `TypeScript integrates into frameworks via **type definitions**:

- **React** — \`@types/react\`, generic hooks, component props interfaces
- **Node** — \`@types/node\`, Request/Response types
- **Next.js** — built-in TypeScript, typed pages and API routes`,
    whyUse: `Framework types give you autocomplete for props, hooks, and API — massive productivity boost.`,
    whenToUse: `Every React and Node.js project in production uses TypeScript types from DefinitelyTyped (@types/*).`,
    steps: [
      { title: "React props interface", body: "interface ButtonProps { label: string; onClick: () => void }" },
      { title: "Typed useState", body: "const [user, setUser] = useState<User | null>(null)" },
      { title: "Event types", body: "onChange={(e: ChangeEvent<HTMLInputElement>) => ...}" },
      { title: "Node handler", body: "(req: Request, res: Response) => { ... }" },
      { title: "Install @types", body: "npm i -D @types/react @types/node" },
    ],
    example: `\`\`\`typescript
// React component
interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick: () => void;
}

function Button({ label, variant = "primary", onClick }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{label}</button>;
}

// Typed hook
const [count, setCount] = useState<number>(0);

// Next.js page props
interface PageProps {
  params: { slug: string };
}
\`\`\``,
    realWorld: `This DevLearn app is Next.js + TypeScript. Every .tsx file uses typed props and hooks.`,
    commonMistakes: `1. **React.FC** — no longer recommended, type props directly\n2. **any on event handlers** — use proper ChangeEvent types\n3. **Missing @types packages** — install when using JS libraries`,
    tryIt: `Define a React CardProps interface with title, description, and optional image URL.`,
    quiz: [q("React component props are typed with…", ["interface or type", "CSS class", "HTML id", "Git tag"], 0), q("useState<User | null>(null) types state as…", ["any", "User or null", "string only", "undefined only"], 1), q("@types/react provides…", ["React npm package", "TypeScript definitions for React", "CSS framework", "Database"], 1)],
    playground: "sandpack-react", sandpackTemplate: "react",
    sandpackFiles: { "/App.js": `interface CardProps {\n  title: string;\n  description: string;\n  imageUrl?: string;\n}\n\nfunction Card({ title, description, imageUrl }: CardProps) {\n  return (\n    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16, maxWidth: 300 }}>\n      {imageUrl && <img src={imageUrl} alt={title} style={{ width: "100%", borderRadius: 4 }} />}\n      <h2>{title}</h2>\n      <p>{description}</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <Card\n      title="TypeScript + React"\n      description="Typed props give you autocomplete and safety."\n    />\n  );\n}` },
  }),

  // ═══ roadmap.sh/typescript gaps ═══
  L("ts-setup-configuration", "TypeScript Setup & Configuration", "typescript", "base", 19, 24, {
    summary: "Install TypeScript, run tsc, use the Playground, and understand the compile workflow from .ts to .js.",
    objectives: ["Install TypeScript with npm", "Run tsc to compile", "Use tsconfig.json basics", "Understand the TS compile pipeline"],
    whatIs: `**Setup workflow** for any TypeScript project:

\`\`\`bash
npm install -D typescript
npx tsc --init          # creates tsconfig.json
npx tsc                 # compiles .ts → .js
npx tsx src/index.ts    # run TS directly (dev)
\`\`\`

Try code instantly at [TypeScript Playground](https://www.typescriptlang.org/play) — no install needed.`,
    whyUse: "Every real TS project needs tsc (or a bundler like Vite/Next.js that wraps it). tsconfig.json is the single source of truth for compiler behavior.",
    whenToUse: "**First step** when starting a Node or library project. **Next.js/React** handle compilation for you but still use tsconfig.json.",
    steps: [
      { title: "Install", body: "npm install -D typescript in your project" },
      { title: "Init config", body: "npx tsc --init — creates tsconfig.json" },
      { title: "Write .ts file", body: "Create src/index.ts with typed code" },
      { title: "Compile", body: "npx tsc — outputs JavaScript to outDir" },
      { title: "Playground", body: "Test snippets at typescriptlang.org/play" },
    ],
    example: `\`\`\`json
// tsconfig.json (minimal)
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src"]
}
\`\`\``,
    realWorld: "Every production repo has tsconfig.json. CI runs `tsc --noEmit` to block type errors before deploy.",
    commonMistakes: "1. **Global tsc vs local** — use npx tsc from project\n2. **No tsconfig** — tsc compiles everything messily\n3. **Editing .js output** — always edit .ts source",
    tryIt: "In the Playground tab mentally map: what does strict: true change? Toggle it on typescriptlang.org/play.",
    quiz: [q("TypeScript compiles to…", ["Bytecode", "JavaScript", "HTML", "Python"], 1), q("tsconfig.json controls…", ["CSS", "Compiler options", "Git branches", "npm registry"], 1), q("npx tsc --init creates…", ["package.json", "tsconfig.json", "index.html", ".env"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// This simulates what tsc compiles to JS\nconst greeting: string = "TypeScript setup works!";\nconst version: number = 5;\nconsole.log(greeting, "v" + version);` },
  }),

  L("structural-typing", "Structural Typing", "typescript", "base", 20, 22, {
    summary: "TypeScript uses structural typing — types match by shape, not by name. This is why interfaces are flexible.",
    objectives: ["Explain structural vs nominal typing", "See how shape-based matching works", "Understand type compatibility", "Apply to function parameters"],
    whatIs: `**Structural typing** = types are compatible if they have the same **shape** (properties and types), not the same name.

\`\`\`typescript
interface Point { x: number; y: number; }
interface Coord { x: number; y: number; }

const p: Point = { x: 1, y: 2 };
const c: Coord = p; // OK — same shape!
\`\`\`

Java/C# use **nominal typing** — class names must match. TypeScript matches structure.`,
    whyUse: "Matches how JavaScript works — duck typing. Libraries don't need to import your exact interface name.",
    whenToUse: "Whenever you pass objects to functions — if it has the right properties, it works. Extra properties on literals may error (excess property checking).",
    steps: [
      { title: "Same shape = compatible", body: "Two interfaces with identical fields are interchangeable" },
      { title: "Function params", body: "fn({ x: 1, y: 2 }) works if param type needs x and y" },
      { title: "Extra properties", body: "Object literals get excess property checks — variables don't" },
      { title: "Read handbook", body: "See TypeScript handbook: Type Compatibility" },
      { title: "Practice", body: "Pass different interface-named objects to same function" },
    ],
    example: `\`\`\`typescript
type Named = { name: string };
type Aged = { age: number };

function greet(person: Named) {
  console.log("Hello", person.name);
}

// Structural — only needs { name: string }
greet({ name: "Alice", age: 25 }); // OK as variable
\`\`\``,
    realWorld: "React props, API adapters, and test mocks all rely on structural typing — you don't need to import exact types.",
    commonMistakes: "1. **Expecting nominal errors** — different interface names can still be assignable\n2. **Excess property on literals** — { name: 'a', extra: 1 } may error when Named expected",
    tryIt: "Create two differently named interfaces with the same fields. Assign between them.",
    quiz: [q("Structural typing checks…", ["Class names", "Property shapes", "File names", "npm packages"], 1), q("Point and Coord with same fields are…", ["Always incompatible", "Compatible", "Only with extends", "Never in TS"], 1), q("Structural typing matches…", ["Java style", "How JavaScript duck typing works", "SQL schemas", "CSS"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `interface Point { x: number; y: number }\ninterface Coord { x: number; y: number }\n\nconst point: Point = { x: 10, y: 20 };\nconst coord: Coord = point; // same shape\nconsole.log("Structural match:", coord);` },
  }),

  L("type-inference", "Type Inference", "typescript", "base", 21, 24, {
    summary: "Let TypeScript infer types automatically — when inference works, when you must annotate, and how widening vs const narrowing differs.",
    objectives: ["Understand automatic type inference", "Know when to annotate vs let TS infer", "Use const assertions for literal inference", "Hover types in VS Code"],
    whatIs: `**Type inference** — TypeScript assigns types without you writing them:

\`\`\`typescript
let x = 10;           // inferred: number
const y = "hello";    // inferred: "hello" (literal)
let z = [1, 2];       // inferred: number[]

function add(a: number, b: number) {
  return a + b;       // inferred return: number
}
\`\`\`

**Widening:** \`let status = "ok"\` → \`string\`. **Const narrowing:** \`const status = "ok"\` → \`"ok"\`.`,
    whyUse: "Less boilerplate. TS is smart enough for most local variables. Annotate public APIs and when inference is too wide.",
    whenToUse: "**Infer** local variables and return types when obvious. **Annotate** function parameters, public APIs, and when you need a specific union type.",
    steps: [
      { title: "Let TS infer locals", body: "let count = 0 — no annotation needed" },
      { title: "Annotate parameters", body: "function fn(name: string) — always type params" },
      { title: "Check with hover", body: "VS Code hover shows inferred type" },
      { title: "Use as const", body: "Locks literal types: const cfg = { mode: 'dark' } as const" },
      { title: "When inference fails", body: "Empty arrays: let items = [] → any[] — annotate: string[]" },
    ],
    example: `\`\`\`typescript
// Best of both worlds
const API_URL = "https://api.dev" as const; // literal type

function createUser(name: string) {
  return { id: crypto.randomUUID(), name, createdAt: new Date() };
  // return type inferred as { id: string; name: string; createdAt: Date }
}
\`\`\``,
    realWorld: "Strict mode + inference catches most bugs without verbose annotations. Libraries export explicit types; internals infer.",
    commonMistakes: "1. **Over-annotating** — let x: number = 5 is redundant\n2. **Under-annotating** — let items = [] becomes any[]\n3. **let vs const** — let widens literals to string/number",
    tryIt: "Declare with let and const the same string. Hover both — see the type difference.",
    quiz: [q("let x = 5 infers x as…", ["any", "number", "5 literal only with const", "string"], 1), q("const x = 'ok' infers as…", ["string", "literal 'ok'", "any", "unknown"], 1), q("Annotate when…", ["Every local variable always", "Public API boundaries and unclear cases", "Never", "Only in CSS"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `let widened = "hello";\nconst narrowed = "hello";\n\nfunction double(n: number) {\n  return n * 2;\n}\n\nconsole.log(double(21));\nconsole.log(typeof widened, typeof narrowed);` },
  }),

  L("satisfies-operator", "The satisfies Operator", "typescript", "intermediate", 22, 22, {
    summary: "Use satisfies to validate a value matches a type without widening — keeps literal types and autocomplete.",
    objectives: ["Use satisfies for type checking", "Compare satisfies vs type annotation", "Preserve literal types", "Type-check config objects"],
    whatIs: `\`satisfies\` checks that a value matches a type **without changing the inferred type**:

\`\`\`typescript
type Route = Record<string, { path: string; method: "GET" | "POST" }>;

const routes = {
  home: { path: "/", method: "GET" },
  login: { path: "/login", method: "POST" },
} satisfies Route;

// routes.home.method is "GET" | "POST" — not widened to string
// Typo in method: "GETT" — compile error!
\`\`\``,
    whyUse: "Get validation AND precise literal types. Better than `: Route` which widens method to string.",
    whenToUse: "Config objects, theme tokens, route maps, i18n keys — anywhere you want checked literals.",
    steps: [
      { title: "Define expected shape", body: "type Config = { ... }" },
      { title: "Use satisfies", body: "const cfg = { ... } satisfies Config" },
      { title: "Compare annotation", body: "const cfg: Config = { ... } — widens literals" },
      { title: "Catch typos", body: "Wrong keys or values error at compile time" },
      { title: "Autocomplete", body: "routes.home. — IDE knows exact keys" },
    ],
    example: `\`\`\`typescript
const colors = {
  primary: "#3b82f6",
  danger: "#ef4444",
} satisfies Record<string, \`#\${string}\`>;

console.log(colors.primary);
\`\`\``,
    realWorld: "Next.js config, Tailwind theme extensions, and API route maps use satisfies-style patterns in modern TS codebases.",
    commonMistakes: "1. **Using : Type instead** — loses literal narrowing\n2. **satisfies with any** — defeats the purpose",
    tryIt: "Create a routes object with satisfies. Try an invalid method value and see the error.",
    quiz: [q("satisfies checks type without…", ["Compiling", "Widening inferred literals", "Running code", "Using interfaces"], 1), q("satisfies is TS version…", ["2.0", "4.9+", "1.0", "Only in JS"], 1), q("Best for…", ["Random variables", "Validated config with literal types", "CSS only", "Git"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type Status = "ok" | "error";\ntype Response = { status: Status; code: number };\n\nconst res = { status: "ok", code: 200 } satisfies Response;\nconsole.log(res.status, res.code);` },
  }),

  L("template-literal-types", "Template Literal Types", "typescript", "advanced", 23, 26, {
    summary: "Build string types from patterns — CSS units, event names, API paths, and typed string manipulation.",
    objectives: ["Create template literal types", "Combine with union types", "Use intrinsic string manipulation types", "Build type-safe event names"],
    whatIs: `**Template literal types** work like template strings but in the type system:

\`\`\`typescript
type Color = "red" | "blue";
type Size = "sm" | "lg";
type ClassName = \`btn-\${Color}-\${Size}\`;
// "btn-red-sm" | "btn-red-lg" | "btn-blue-sm" | "btn-blue-lg"

type EventName = \`on\${Capitalize<"click" | "focus">}\`;
// "onClick" | "onFocus"
\`\`\``,
    whyUse: "Type-safe CSS classes, HTML event handlers, route paths, and SQL column names.",
    whenToUse: "Design systems, event emitter APIs, and any string pattern that must be validated at compile time.",
    steps: [
      { title: "Basic template", body: "type Greeting = `Hello ${string}`" },
      { title: "Union expansion", body: "Distribute over unions automatically" },
      { title: "Capitalize/Uppercase", body: "Built-in string manipulation types" },
      { title: "Combine with keyof", body: "type Getter<T> = `get${Capitalize<string & keyof T>}`" },
      { title: "Practice", body: "Type CSS class names from design tokens" },
    ],
    example: `\`\`\`typescript
type HttpMethod = "GET" | "POST";
type ApiRoute = \`/api/\${string}\`;
type Endpoint = \`\${HttpMethod} \${ApiRoute}\`;

const call: Endpoint = "GET /api/users";
\`\`\``,
    realWorld: "Tailwind class autocomplete, typed i18n keys, and tRPC path typing use template literal types.",
    commonMistakes: "1. **Over-engineering** — only use when strings have real patterns\n2. **Huge unions** — too many combinations slow the compiler",
    tryIt: "Create type ButtonClass = `btn-${'primary' | 'secondary'}-${'sm' | 'md'}`. Assign valid and invalid strings.",
    quiz: [q("Template literal types use…", ["Runtime strings", "Backtick patterns in types", "CSS only", "SQL"], 1), q("`btn-${'a'|'b'}` produces…", ["One string", "Union of two strings", "any", "number"], 1), q("Capitalize<'hello'> is…", ["'hello'", "'Hello'", "boolean", "void"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type Color = "red" | "blue";\ntype Btn = \`btn-\${Color}\`;\n\nconst primary: Btn = "btn-red";\nconsole.log(primary);` },
  }),

  L("typescript-modules", "TypeScript Modules (import/export)", "typescript", "intermediate", 24, 24, {
    summary: "Organize TypeScript across files — ESM import/export, type-only imports, and moduleResolution settings.",
    objectives: ["Use export and import in .ts files", "Apply type-only imports", "Configure module and moduleResolution", "Understand .js extension in imports"],
    whatIs: `**ES Modules** in TypeScript:

\`\`\`typescript
// math.ts
export function add(a: number, b: number): number { return a + b; }
export type Point = { x: number; y: number };

// app.ts
import { add, type Point } from "./math.js";
\`\`\`

\`import type\` strips at compile — no runtime import. Use \`moduleResolution: "bundler"\` or \`"NodeNext"\` in tsconfig.`,
    whyUse: "Split code into files. Tree-shaking removes unused exports. Standard in every modern project.",
    whenToUse: "Any project with 2+ files. **type-only imports** for types that aren't needed at runtime.",
    steps: [
      { title: "Named export", body: "export function fn() {}" },
      { title: "Default export", body: "export default class App {}" },
      { title: "Import", body: "import { fn } from './file.js'" },
      { title: "Type-only", body: "import type { User } from './types.js'" },
      { title: "tsconfig module", body: "module: ESNext, moduleResolution: bundler" },
    ],
    example: `\`\`\`typescript
// types.ts
export interface User { id: string; name: string }

// user.ts  
import type { User } from "./types.js";
export function formatUser(u: User): string {
  return \`\${u.name} (\${u.id})\`;
}
\`\`\``,
    realWorld: "Every React/Next/Node project uses ES modules. Barrel files (index.ts) re-export public APIs.",
    commonMistakes: "1. **Missing .js in import paths** — required with NodeNext\n2. **Circular imports** — refactor shared types\n3. **Importing types at runtime unnecessarily**",
    tryIt: "Mentally split the example into two files. What does import type remove at runtime?",
    quiz: [q("import type removes…", ["The entire file", "Runtime import of types only", "All exports", "JSX"], 1), q("export type exports…", ["Runtime value", "Type information only", "CSS", "HTML"], 1), q("Modern tsconfig uses moduleResolution…", ["none", "bundler or NodeNext", "css", "git"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// Simulating modules in one file\nexport type ID = string;\nexport function makeId(): ID {\n  return Math.random().toString(36).slice(2);\n}\n\nconst id = makeId();\nconsole.log("ID:", id);` },
  }),

  L("declaration-files-dts", "Declaration Files (.d.ts)", "typescript", "intermediate", 25, 26, {
    summary: "Understand .d.ts files, DefinitelyTyped (@types/*), and how TypeScript types JavaScript libraries.",
    objectives: ["Explain what .d.ts files are", "Use @types packages from npm", "Understand declaration: true", "Write a basic ambient declaration"],
    whatIs: `**.d.ts files** contain **only type information** — erased at runtime.

\`\`\`typescript
// types.d.ts — ambient declaration for a JS library
declare module "legacy-lib" {
  export function doSomething(value: string): number;
}
\`\`\`

Install community types: \`npm i -D @types/node @types/react\`

Your library ships types via \`"types": "./dist/index.d.ts"\` in package.json.`,
    whyUse: "Type JavaScript libraries. Autocomplete for npm packages. Ship types with your own library.",
    whenToUse: "**@types/*** when using untyped JS packages. **declaration: true** when publishing a TS library. **declare module** for quick fixes.",
    steps: [
      { title: "Install @types", body: "npm i -D @types/lodash for JS libraries" },
      { title: "Read .d.ts", body: "Open node_modules/@types/react/index.d.ts — types only" },
      { title: "declaration: true", body: "tsc emits .d.ts alongside .js for libraries" },
      { title: "declare module", body: "Quick shim for untyped package" },
      { title: "DefinitelyTyped", body: "Community repo: github.com/DefinitelyTyped/DefinitelyTyped" },
    ],
    example: `\`\`\`typescript
// global.d.ts
declare const APP_VERSION: string;

// Now APP_VERSION is typed everywhere
console.log(APP_VERSION);
\`\`\``,
    realWorld: "Every major npm package ships or has @types. VS Code autocomplete for Express, React, Node all come from .d.ts files.",
    commonMistakes: "1. **Editing node_modules .d.ts** — use declare module or patch\n2. **Forgetting @types** — red squiggles on import\n3. **Mixing .ts and .d.ts logic** — .d.ts has no runtime code",
    tryIt: "Search @types/react on npm. What does it provide?",
    quiz: [q(".d.ts files contain…", ["Runtime JavaScript", "Type declarations only", "CSS", "HTML"], 1), q("@types/node provides types for…", ["React only", "Node.js APIs", "CSS", "Git"], 1), q("declaration: true makes tsc emit…", [".css files", ".d.ts type files", ".html", ".json only"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// Libraries ship types via .d.ts\n// import { Request } from "express" — types from @types/express\n\ntype UserDTO = { id: string; name: string };\nconst user: UserDTO = { id: "1", name: "Alice" };\nconsole.log(user);` },
  }),

  L("runtime-validation-zod", "Runtime Validation with Zod", "typescript", "intermediate", 26, 28, {
    summary: "Bridge compile-time types and runtime reality — validate API responses and forms with Zod schemas.",
    objectives: ["Explain why TS types disappear at runtime", "Define a Zod schema", "Infer TS types with z.infer", "Parse and safeParse external data"],
    whatIs: `**TypeScript types are erased at runtime.** API JSON could be anything. **Zod** validates at runtime AND infers static types:

\`\`\`typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

type User = z.infer<typeof UserSchema>; // { id: string; name: string; email: string }

const result = UserSchema.safeParse(apiResponse);
if (result.success) {
  console.log(result.data.name); // typed User
}
\`\`\``,
    whyUse: "Catch bad API data before it crashes your app. Single source of truth for validation + types.",
    whenToUse: "**Every external input** — fetch responses, form data, env vars, webhooks. Especially at system boundaries.",
    steps: [
      { title: "Define schema", body: "z.object({ name: z.string() })" },
      { title: "Infer type", body: "type T = z.infer<typeof Schema>" },
      { title: "Parse (throws)", body: "Schema.parse(data) — throws on invalid" },
      { title: "safeParse", body: "Returns { success, data } or { success: false, error }" },
      { title: "Use in API route", body: "Validate body before processing" },
    ],
    example: `\`\`\`typescript
// Conceptual Zod pattern (Zod not in sandbox)
const ProductSchema = z.object({
  id: z.string(),
  price: z.number().positive(),
});

// type Product = z.infer<typeof ProductSchema>
\`\`\``,
    realWorld: "tRPC, Next.js server actions, and form libraries (react-hook-form + zodResolver) use Zod in production.",
    commonMistakes: "1. **Trusting API without validation** — TS types don't exist at runtime\n2. **Duplicate types** — define schema once, infer type\n3. **parse vs safeParse** — use safeParse in user-facing code",
    tryIt: "Design a Zod schema for a login form: email (string), password (min 8 chars). Write the z.infer type.",
    quiz: [q("TS types exist at runtime?", ["Yes always", "No — erased on compile", "Only in Node", "Only in React"], 1), q("z.infer gets…", ["Runtime value", "TypeScript type from schema", "CSS class", "npm version"], 1), q("safeParse returns…", ["Always throws", "Success or error object", "undefined", "Promise only"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// Manual runtime check (what Zod automates)\nfunction isUser(data: unknown): data is { id: string; name: string } {\n  return (\n    typeof data === "object" && data !== null &&\n    "id" in data && typeof (data as {id:unknown}).id === "string" &&\n    "name" in data && typeof (data as {name:unknown}).name === "string"\n  );\n}\n\nconst apiData: unknown = { id: "1", name: "Alice" };\nif (isUser(apiData)) console.log("Valid user:", apiData.name);` },
  }),

  L("typed-async-errors", "Typed Errors & Async Code", "typescript", "intermediate", 27, 26, {
    summary: "Handle errors and async code with proper types — unknown in catch, custom error classes, and typed Promises.",
    objectives: ["Type catch blocks with unknown", "Create custom error classes", "Type async functions and Promises", "Use Result pattern basics"],
    whatIs: `**Strict catch typing:**

\`\`\`typescript
try {
  await fetchData();
} catch (e: unknown) {
  if (e instanceof Error) {
    console.error(e.message);
  }
}

async function fetchUser(id: string): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  return res.json();
}
\`\`\`

**Custom errors:** \`class NotFoundError extends Error { constructor(id: string) { super(\`User \${id} not found\`); } }\``,
    whyUse: "catch(e) with implicit any hides bugs. Typed async return values flow through your app safely.",
    whenToUse: "**unknown in catch** always in strict mode. **Custom Error subclasses** for domain errors. **Promise<T>** on all async functions.",
    steps: [
      { title: "catch (e: unknown)", body: "Narrow with instanceof Error" },
      { title: "Custom error class", body: "extends Error with name property" },
      { title: "Async return type", body: "async function fn(): Promise<User>" },
      { title: "Await typed result", body: "const user: User = await fetchUser('1')" },
      { title: "Result pattern", body: "return { ok: true, data } | { ok: false, error }" },
    ],
    example: `\`\`\`typescript
class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

async function saveUser(data: unknown): Promise<void> {
  if (!data) throw new ValidationError("Missing data");
}
\`\`\``,
    realWorld: "Next.js API routes, tRPC error handling, and NestJS exception filters all use typed custom errors.",
    commonMistakes: "1. **catch (e: any)** — disables safety\n2. **Forgetting await** — get Promise instead of data\n3. **Unhandled rejections** — always catch async errors",
    tryIt: "Write async function that throws ValidationError. Catch with unknown and check instanceof.",
    quiz: [q("In strict mode catch param should be…", ["any", "unknown", "Error only", "string"], 1), q("async function returns…", ["The value directly", "Promise", "void always", "Generator"], 1), q("instanceof Error checks…", ["CSS", "Real Error objects", "All thrown values", "Promises"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `class AppError extends Error {\n  constructor(message: string) {\n    super(message);\n    this.name = "AppError";\n  }\n}\n\nasync function load(): Promise<string> {\n  throw new AppError("Failed to load");\n}\n\nload().catch((e: unknown) => {\n  if (e instanceof AppError) console.error(e.message);\n});` },
  }),

  L("typescript-eslint", "typescript-eslint & Code Quality", "typescript", "intermediate", 28, 22, {
    summary: "Enforce TypeScript-aware lint rules — no-floating-promises, no-explicit-any, and integrate with Prettier.",
    objectives: ["Understand typescript-eslint purpose", "Know key type-aware rules", "Integrate ESLint with TS projects", "Run lint in CI"],
    whatIs: `**typescript-eslint** adds TypeScript-aware lint rules on top of ESLint:

\`\`\`json
// Key rules that catch real bugs:
// @typescript-eslint/no-floating-promises — must await or void Promises
// @typescript-eslint/no-explicit-any — blocks any usage
// @typescript-eslint/no-misused-promises — don't pass async fn where sync expected
// @typescript-eslint/strict-boolean-expressions — no if (maybeString)
\`\`\`

Run: \`npx eslint src --ext .ts,.tsx\``,
    whyUse: "Types catch type errors. ESLint catches logic mistakes types miss — unhandled promises, wrong async patterns.",
    whenToUse: "Every team project. Add to CI — lint failures block merge.",
    steps: [
      { title: "Install", body: "npm i -D eslint typescript-eslint" },
      { title: "Configure flat config", body: "eslint.config.js with TS parser" },
      { title: "Enable type-aware rules", body: "Requires parserOptions.project" },
      { title: "Prettier integration", body: "eslint-config-prettier avoids conflicts" },
      { title: "CI", body: "npm run lint in GitHub Actions" },
    ],
    example: `\`\`\`typescript
// no-floating-promises catches this:
async function save() { return "ok"; }
save(); // BUG: Promise not awaited — ESLint warns

// Fix:
void save(); // intentional fire-and-forget
// or: await save();
\`\`\``,
    realWorld: "This DevLearn project uses ESLint. Every serious TS repo runs lint + tsc in CI.",
    commonMistakes: "1. **Disabling all rules** — defeats purpose\n2. **No type-aware config** — misses promise bugs\n3. **Lint vs format** — ESLint for bugs, Prettier for style",
    tryIt: "Find one async function call without await in a project. Would no-floating-promises catch it?",
    quiz: [q("typescript-eslint adds…", ["CSS linting", "TS-aware lint rules", "Database queries", "Git hooks only"], 1), q("no-floating-promises catches…", ["CSS errors", "Unhandled Promises", "HTML typos", "Git commits"], 1), q("Prettier handles…", ["Type errors", "Code formatting", "npm install", "Deployment"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// Always await or explicitly void async calls\nasync function fetchData(): Promise<string> {\n  return "data";\n}\n\nasync function main() {\n  const data = await fetchData();\n  console.log(data);\n}\nmain();` },
  }),

  L("testing-typescript", "Testing TypeScript Code", "typescript", "intermediate", 29, 26, {
    summary: "Write type-safe tests with Vitest — typed mocks, testing generics, and type-level tests with expectTypeOf.",
    objectives: ["Set up Vitest for TS", "Write typed test factories", "Mock modules with correct types", "Understand type-level testing"],
    whatIs: `**Testing TypeScript** — tests should be typed too:

\`\`\`typescript
import { describe, it, expect } from "vitest";

describe("add", () => {
  it("sums numbers", () => {
    expect(add(1, 2)).toBe(3);
  });
});

// Type-level test (Vitest 1.x+)
expectTypeOf(add).parameters.toEqualTypeOf<[number, number]>();
\`\`\`

Never use \`as any\` in tests — use typed factories instead.`,
    whyUse: "Catch bugs in tests themselves. Typed mocks prevent drift from real APIs.",
    whenToUse: "Every production module. Run \`vitest run\` in CI alongside \`tsc --noEmit\`.",
    steps: [
      { title: "Install Vitest", body: "npm i -D vitest — native TS support" },
      { title: "Write describe/it", body: "Same as Jest API" },
      { title: "Typed factory", body: "function makeUser(overrides?: Partial<User>): User" },
      { title: "Mock with vi.mock", body: "Keep mock return types accurate" },
      { title: "CI", body: "vitest run && tsc --noEmit" },
    ],
    example: `\`\`\`typescript
function makeUser(overrides: Partial<User> = {}): User {
  return { id: "1", name: "Test", email: "t@test.com", ...overrides };
}

it("formats user name", () => {
  const user = makeUser({ name: "Alice" });
  expect(formatUser(user)).toBe("Alice (1)");
});
\`\`\``,
    realWorld: "Vitest is default in Vite projects. React Testing Library + Vitest is the modern standard.",
    commonMistakes: "1. **as any in tests** — hides real type bugs\n2. **Untyped mocks** — mock returns wrong shape\n3. **Skipping tsc in CI** — tests pass but types broken",
    tryIt: "Write a makeProduct() factory with Partial<Product> overrides.",
    quiz: [q("Vitest supports TypeScript…", ["Only with Babel", "Natively", "Not at all", "Only .js"], 1), q("Typed test factories use…", ["any everywhere", "Partial<T> overrides", "CSS", "HTML"], 1), q("CI should run…", ["Only tests", "Tests AND tsc --noEmit", "Only lint", "Only deploy"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type User = { id: string; name: string };\n\nfunction makeUser(overrides: Partial<User> = {}): User {\n  return { id: "1", name: "Test", ...overrides };\n}\n\nfunction formatUser(u: User) {\n  return \`\${u.name} (\${u.id})\`;\n}\n\nconst user = makeUser({ name: "Alice" });\nconsole.log(formatUser(user));` },
  }),

  L("js-to-ts-migration", "Migrating JavaScript to TypeScript", "typescript", "advanced", 30, 28, {
    summary: "Incrementally migrate a JS codebase — allowJs, checkJs, rename strategy, and gradual strict mode.",
    objectives: ["Plan incremental migration", "Use allowJs and checkJs", "Rename .js to .ts safely", "Enable strict mode gradually"],
    whatIs: `**Incremental migration** path:

\`\`\`json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "strict": false,
    "strictNullChecks": true
  }
}
\`\`\`

1. Add tsconfig with allowJs
2. Rename leaf files .js → .ts
3. Fix types file by file
4. Enable strict flags one at a time
5. Remove allowJs when done`,
    whyUse: "Big codebases can't rewrite overnight. Incremental migration ships value continuously.",
    whenToUse: "Legacy JS projects adopting TS. Start with new files as .ts, migrate old files on touch.",
    steps: [
      { title: "Add tsconfig", body: "allowJs: true — TS and JS coexist" },
      { title: "JSDoc types first", body: "/** @type {string} */ in JS before renaming" },
      { title: "Rename one file", body: "utils.js → utils.ts, add types" },
      { title: "Enable strictNullChecks", body: "First strict flag — catches most bugs" },
      { title: "Full strict", body: "strict: true when ready" },
    ],
    example: `\`\`\`typescript
// Migration order (safest first):
// 1. utils, helpers (no React)
// 2. types/models
// 3. hooks/services
// 4. components (most complex)
\`\`\``,
    realWorld: "Airbnb, Stripe, and Slack migrated large JS codebases over months using incremental strict mode.",
    commonMistakes: "1. **strict: true day one** — overwhelms team\n2. **any to silence** — debt accumulates\n3. **Big bang rewrite** — risky, avoid",
    tryIt: "List 3 files you'd migrate first in a React project and why.",
    quiz: [q("allowJs lets TS compile…", ["Only .ts files", ".js and .ts together", "Only .jsx", "CSS"], 1), q("Safest first strict flag…", ["strict: true all at once", "strictNullChecks", "noImplicitAny only at end", "skip strict"], 1), q("Incremental migration means…", ["Rewrite everything at once", "Convert file by file", "Never use strict", "Drop JavaScript"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `// Gradually typed — start with any, refine to real types\ntype LegacyUser = { name: string; email?: string };\n\nfunction migrateUser(old: { name: string }): LegacyUser {\n  return { name: old.name, email: undefined };\n}\n\nconsole.log(migrateUser({ name: "Bob" }));` },
  }),

  L("branded-types", "Branded Types & Type Safety Patterns", "typescript", "advanced", 31, 24, {
    summary: "Prevent mixing similar primitives — UserId vs ProductId, validated email strings, and making invalid states unrepresentable.",
    objectives: ["Create branded/nominal types", "Prevent ID type confusion", "Validate at construction", "Know when branding is worth it"],
    whatIs: `**Branded types** add a phantom tag so plain strings can't be mixed:

\`\`\`typescript
type UserId = string & { readonly __brand: "UserId" };
type ProductId = string & { readonly __brand: "ProductId" };

function getUser(id: UserId) { /* ... */ }

const userId = "user_123" as UserId;
const productId = "prod_456" as ProductId;
// getUser(productId); // ERROR — can't mix IDs!
\`\`\``,
    whyUse: "Catch ID mix-ups at compile time. Email, URL, UUID types that aren't just string.",
    whenToUse: "Domain IDs, currency codes, validated strings. **Don't** brand everything — adds friction.",
    steps: [
      { title: "Define brand", body: "type UserId = string & { __brand: 'UserId' }" },
      { title: "Constructor function", body: "function UserId(id: string): UserId { return id as UserId }" },
      { title: "Validate in constructor", body: "Throw if invalid format before casting" },
      { title: "Use in APIs", body: "getUser(id: UserId) — not string" },
      { title: "Don't overuse", body: "Only for values that must not be confused" },
    ],
    example: `\`\`\`typescript
type Email = string & { readonly __brand: "Email" };

function Email(value: string): Email {
  if (!value.includes("@")) throw new Error("Invalid email");
  return value as Email;
}

function sendWelcome(email: Email) {
  console.log("Sending to", email);
}
\`\`\``,
    realWorld: "Stripe API IDs, UUID libraries, and domain-driven design use branded types to prevent costly mix-ups.",
    commonMistakes: "1. **Branding everything** — over-engineering\n2. **as cast without validation** — false security\n3. **Using brands instead of classes** when behavior is needed",
    tryIt: "Create branded UserId and OrderId. Try passing OrderId to a UserId function.",
    quiz: [q("Branded types prevent…", ["Compilation", "Mixing similar primitives", "Using strings", "Imports"], 1), q("Brand tag exists at runtime?", ["Yes", "No — compile-time only", "Only in Node", "In CSS"], 1), q("Validate before cast to…", ["any", "Branded type", "void", "never"], 1)],
    playground: "sandpack-ts", sandpackTemplate: "vanilla-ts",
    sandpackFiles: { "/index.ts": `type UserId = string & { readonly __brand: "UserId" };\ntype OrderId = string & { readonly __brand: "OrderId" };\n\nfunction userId(id: string): UserId { return id as UserId; }\nfunction getUser(id: UserId) { console.log("User:", id); }\n\ngetUser(userId("u_42"));` },
  }),
];

export const typescriptLessons = applyAllDeepOverrides(_typescriptLessons, TYPESCRIPT_GENERATED, TS_DEEP);
