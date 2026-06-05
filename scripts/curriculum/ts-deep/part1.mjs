import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** TypeScript flagship lessons — upgraded to full teaching depth */
export const TS_DEEP = {
  "why-typescript": deep(
    35,
    "TypeScript adds a type system on top of JavaScript so bugs surface while you type — not when users click. This lesson explains the full workflow, benefits, and when TypeScript is worth the investment.",
    [
      "Explain the compile step from .ts to .js in plain language",
      "Describe a bug TypeScript catches that JavaScript misses at runtime",
      "List three real benefits beyond 'types are nice'",
      "Know when to adopt TypeScript vs stay on JavaScript",
    ],
    {
      whatIs: `### The core idea

**JavaScript** runs in the browser. **TypeScript** is a **development-time layer** — you write \`.ts\`, tools check types, output is still \`.js\`.

\`\`\`
You write TypeScript  →  tsc / bundler checks types  →  JavaScript runs in browser
\`\`\`

TypeScript **never runs directly** in Chrome. It is erased at compile time (types disappear).

### Bug caught before runtime

\`\`\`typescript
// JavaScript — silent until user clicks
let price = "19.99";
price = price + 5; // "19.995" — string concat!

// TypeScript — red squiggle immediately
let typedPrice: number = 19.99;
// typedPrice = "19.99"; // ERROR
typedPrice = typedPrice + 5; // 24.99 ✓
\`\`\`

### Mental model

Think of TypeScript as **spell-check for data shapes** — your editor knows what properties exist, what types functions expect, and what you forgot.`,
      whyUse: `- **Catch typos in property names** — user.nmae → error\n- **Autocomplete** — IDE suggests real API fields\n- **Refactor safety** — rename prop, see all breakages\n- **Team contracts** — types document what functions require\n- **Industry default** — React, Next.js, Node backends at scale`,
      whenToUse: `**Adopt TypeScript when:**
- Team project or 10+ files
- React / Next.js / Angular app
- API boundaries you want documented
- You are tired of undefined is not a function in production

**Stay on JavaScript when:**
- Tiny scripts, quick HTML demos
- You are still learning JS fundamentals (first 40 DevLearn JS lessons)

**This course order:** HTML → CSS → JavaScript → **TypeScript** → React`,
      steps: [
        { title: "See the error live", body: "Open Live Demo. Uncomment price = 'free' on typed number — Sandpack shows TS error." },
        { title: "Read the error message", body: "Type 'string' is not assignable to type 'number' — tells expected vs received." },
        { title: "Trace compile flow", body: "index.ts → bundler strips types → JS runs in preview." },
        { title: "Compare JS version", body: "Same bug in JS file — no error until runtime math breaks checkout." },
        { title: "List your wins", body: "Write 3 bugs TS would have caught in projects you've seen." },
      ],
      example: `### Side-by-side

\`\`\`typescript
// --- JavaScript mental model ---
function calcTax(price, rate) {
  return price * rate; // no warning if price is string
}
calcTax("100", 0.2); // NaN or wrong string behavior

// --- TypeScript mental model ---
function calcTaxTS(price: number, rate: number): number {
  return price * rate;
}
// calcTaxTS("100", 0.2); // ERROR at edit time
calcTaxTS(100, 0.2); // 20
\`\`\`

**Return type annotation** \`: number\` documents output. Caller knows what to expect.`,
      realWorld: "Microsoft wrote TypeScript. VS Code is TS. Slack, Airbnb, Stripe migrated large JS codebases. Next.js defaults to TypeScript.",
      commonMistakes: `1. **any everywhere** — turns off safety
2. **Ignoring red errors** — ship broken types with @ts-ignore spam
3. **Learning TS before JS** — you won't understand what types describe
4. **Thinking TS makes code faster** — it's about correctness, not runtime speed
5. **Expecting TS to validate API responses** — need Zod/runtime checks too`,
      tryIt: `In Live Demo: add function add(a: number, b: number) returning sum. Try add('1', 2) — fix until error clears. Call correctly and log result.`,
      quiz: quiz5([
        q("TypeScript types exist at…", ["Runtime in browser", "Compile/edit time only", "Git push only", "DNS"], 1),
        q("TypeScript compiles to…", ["Python", "JavaScript", "HTML", "Bytecode only"], 1),
        q("Main benefit for teams is…", ["Faster CSS", "Catch bugs before runtime + shared contracts", "Replace React", "Database ORM"], 1),
      ]),
    }
  ),

  "generics": deep(
    45,
    "Generics let you write reusable functions and types that work with many types while staying type-safe. This lesson builds from identity function to API wrappers — the concept behind Array<T> and useState<T>.",
    [
      "Write a generic function identity<T>(value: T)",
      "Explain why generics beat any for reusable code",
      "Use constraints extends to limit generic types",
      "Apply generics to interfaces and API response wrappers",
    ],
    {
      whatIs: `### Problem generics solve

\`\`\`typescript
function identityAny(value: any): any {
  return value;
}
const n = identityAny(42);    // type any — lost safety
const s = identityAny("hi");  // type any
\`\`\`

You want **one function** that works for all types **and** preserves the input type.

\`\`\`typescript
function identity<T>(value: T): T {
  return value;
}

const num = identity(42);      // T inferred as number
const str = identity("hello"); // T inferred as string
\`\`\`

**\`<T>\`** is a **type parameter** — placeholder filled in per call.

### Generic interface

\`\`\`typescript
interface ApiResponse<T> {
  data: T;
  status: number;
}

const userRes: ApiResponse<{ id: string; name: string }> = {
  data: { id: "1", name: "Alice" },
  status: 200,
};
\`\`\`

### Constraint

\`\`\`typescript
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}
getLength("hello"); // OK
getLength(42);      // Error — number has no length
\`\`\``,
      whyUse: "Array<T>, Promise<T>, useState<User | null>. Libraries (TanStack Query) built on generics. Reusable without sacrificing types.",
      whenToUse: "**Generic** when same logic works on multiple types. **any** only at true boundaries (then narrow). **Concrete types** when only one shape exists.",
      steps: [
        { title: "identity<T>", body: "Write and call with number and string — hover types in VS Code." },
        { title: "Generic array wrapper", body: "function first<T>(arr: T[]): T | undefined" },
        { title: "ApiResponse<T>", body: "Model fetch result once, reuse for User and Post types." },
        { title: "extends constraint", body: "T extends object — reject primitives where inappropriate." },
        { title: "Connect to React", body: "useState<Product[]>([]) — generic state hook." },
      ],
      example: `\`\`\`typescript
async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json() as T;
}

type User = { id: number; name: string };

// const user = await fetchJson<User>("/api/user/1");
// user.name — typed!
\`\`\`

**as T** is assertion — production code should validate (Zod lesson).`,
      realWorld: "React useState<T>. TanStack Query useQuery<T>. Express Request generics. Prisma generated types.",
      commonMistakes: `1. **Generic overkill** on one-off functions
2. **T extends any** — useless constraint
3. **Too many type params** — T, U, V, W unreadable
4. **Confusing generics with any**`,
      tryIt: `Write pair<T, U>(first: T, second: U): [T, U]. Call with string and number. Add getProperty<T, K extends keyof T>(obj: T, key: K).`,
      quiz: quiz5([
        q("identity<T>(x: T): T preserves…", ["Input type through return", "Only any", "CSS", "Runtime class"], 0),
        q("extends in generics…", ["Limits what T can be", "Deletes T", "Runs at runtime", "HTML only"], 0),
        q("useState<User[]>([]) uses generics to…", ["Type the state array", "Style CSS", "Fetch API", "Replace useEffect"], 0),
      ]),
    }
  ),

  "interfaces": deep(
    40,
    "Interfaces describe the shape of objects — props, API models, config. This lesson teaches optional properties, readonly, extending interfaces, and when interfaces beat inline types.",
    [
      "Define interface with required and optional properties",
      "Use readonly and extend interfaces",
      "Type function parameters with interfaces",
      "Explain structural typing — shape matters not name",
    ],
    {
      whatIs: `### Interface = contract for object shape

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email?: string;      // optional
  readonly createdAt: Date;
}

const user: User = {
  id: "u1",
  name: "Alice",
  createdAt: new Date(),
};
// user.createdAt = new Date(); // ERROR — readonly
\`\`\`

### Extending

\`\`\`typescript
interface Admin extends User {
  permissions: string[];
}
\`\`\`

### Structural typing

TypeScript cares about **shape**, not class name:

\`\`\`typescript
interface Point { x: number; y: number; }
const p: Point = { x: 1, y: 2, z: 3 }; // ERROR — excess property z
\`\`\``,
      whyUse: "Document API responses. React component props. Shared models across files. Extend without duplication.",
      whenToUse: "**interface** for object shapes, especially extendable. **type** for unions, primitives, mapped types (later lesson).",
      steps: [
        { title: "Define User interface", body: "Required id, name; optional phone." },
        { title: "Function with User param", body: "function greetUser(user: User) { ... }" },
        { title: "Extend Admin", body: "Admin has all User fields + role." },
        { title: "readonly demo", body: "Try mutating readonly field — error." },
        { title: "Excess property check", body: "Object literal with typo key — TS catches." },
      ],
      example: `\`\`\`typescript
interface Product {
  sku: string;
  name: string;
  price: number;
  inStock?: boolean;
}

function formatProduct(p: Product): string {
  return p.name + " — $" + p.price.toFixed(2);
}
\`\`\``,
      realWorld: "Every React props interface. OpenAPI-generated types. Prisma models. Company shared types package.",
      commonMistakes: `1. **Optional ? on everything** — weak contract
2. **any in interface fields** — defeats purpose
3. **interface vs type bikeshedding** — both work for objects
4. **Not exporting shared interfaces**`,
      tryIt: `Define CartItem and Cart interfaces. Cart has items: CartItem[] and total(): number method signature.`,
      quiz: quiz5([
        q("email?: string means…", ["Required string", "Optional property", "Readonly", "Delete email"], 1),
        q("interface Admin extends User…", ["Admin inherits User fields", "Deletes User", "CSS only", "Runtime inheritance"], 0),
        q("Structural typing checks…", ["Class name", "Object shape", "File name", "Git branch"], 1),
      ]),
    }
  ),
};
