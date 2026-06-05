import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const TS_PART4 = {
  "control-flow-analysis": deep(
    38,
    "Control flow analysis lets TypeScript narrow types as your code branches — if checks, switch, early returns, and throw. This lesson teaches how the compiler tracks types through your logic.",
    [
      "Narrow unions with if, else, and early return",
      "Use switch with discriminated unions and never exhaustiveness",
      "Understand assignment narrowing and typeof guards",
      "Apply assertNever helper for compile-time exhaustiveness",
    ],
    {
      whatIs: `### Type narrowing through control flow

When you branch, TypeScript **remembers** what type each variable has in each branch:

\`\`\`typescript
function print(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // string
  } else {
    console.log(value.toFixed(2));    // number
  }
}
\`\`\`

### Discriminated union + switch

\`\`\`typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.w * s.h;
    default:
      const _exhaustive: never = s;
      return _exhaustive;
  }
}
\`\`\`

### Narrowing triggers

| Construct | Effect |
|-----------|--------|
| typeof / instanceof | Primitive or class narrow |
| in operator | Property presence |
| Equality === | Literal narrow |
| Early return / throw | Removes type from rest of function |
| Assignment | x = narrowable refines x |

**Mental model:** compiler is a **flowchart follower** — each branch adds facts about types until the end of scope.`,
      whyUse: "- **No manual casts** after proper checks\n- **Exhaustive switches** — new union member breaks build\n- **Safer refactoring** — compiler proves all cases handled\n- **Readable code** — types follow business logic",
      whenToUse: "**Every union** before accessing variant fields. **API results** ok/error branches. **never default** when union must stay exhaustive.",
      steps: [
        { title: "typeof branch", body: "string | number — separate branches, hover types." },
        { title: "Discriminated union", body: "Add kind field — switch on kind." },
        { title: "never exhaustiveness", body: "Add new variant — default: never errors until case added." },
        { title: "Early return narrow", body: "if (!user) return; — user defined below." },
        { title: "assertNever helper", body: "function assertNever(x: never): never { throw new Error() }" },
      ],
      example: `\`\`\`typescript
type PaymentResult =
  | { status: "paid"; receiptId: string }
  | { status: "failed"; reason: string }
  | { status: "pending" };

function message(result: PaymentResult): string {
  switch (result.status) {
    case "paid":
      return "Receipt: " + result.receiptId;
    case "failed":
      return "Error: " + result.reason;
    case "pending":
      return "Processing…";
    default:
      return assertNever(result);
  }
}

function assertNever(x: never): never {
  throw new Error("Unhandled: " + JSON.stringify(x));
}
\`\`\``,
      realWorld: "Redux reducers. Parser AST node handling. GraphQL union types. Payment state machines.",
      commonMistakes: `1. **Access union field without narrow** — property may not exist
2. **Forgetting default never** — new variant slips through silently
3. **Truthy narrow on empty string** — 0 and "" are falsy traps
4. **Narrowing lost in closure** — capture narrowed var carefully
5. **as cast instead of branch** — skips real checks`,
      tryIt: `Type Action = { type: 'add'; n: number } | { type: 'reset' }. Reducer with switch and never default. Add { type: 'mul'; n: number } — fix exhaustiveness.`,
      quiz: quiz5([
        q("After typeof x === 'string', x is…", ["number", "string in that branch", "any", "never"], 1),
        q("never in switch default catches…", ["CSS errors", "Unhandled union members", "Syntax only", "Imports"], 1),
        q("Early return if (!data) helps…", ["Narrow data below", "Delete data", "Skip types", "Run CSS"], 0),
      ]),
    }
  ),

  "classes-typescript": deep(
    36,
    "TypeScript classes add visibility modifiers, readonly, abstract classes, and interface implementation on top of JavaScript classes. This lesson covers OOP patterns and when classes are not the best choice in TS.",
    [
      "Define classes with public, private, protected, and readonly",
      "Implement interfaces on classes for structural contracts",
      "Use abstract classes and methods for shared base behavior",
      "Compare class instances with plain object interfaces",
    ],
    {
      whatIs: `### Class with TypeScript features

\`\`\`typescript
interface Drawable {
  draw(): void;
}

class Circle implements Drawable {
  readonly id: string;
  #radius: number; // JS private field

  constructor(radius: number) {
    this.id = crypto.randomUUID();
    this.#radius = radius;
  }

  draw(): void {
    console.log("Circle r=" + this.#radius);
  }

  get area(): number {
    return Math.PI * this.#radius ** 2;
  }
}
\`\`\`

### Visibility (compile-time)

| Modifier | Meaning |
|----------|---------|
| public | Default — accessible everywhere |
| private | Class body only (TS check, not runtime) |
| protected | Class + subclasses |
| readonly | Assign once (init or constructor) |
| #field | Runtime private (ES2022) |

### Abstract class

\`\`\`typescript
abstract class Animal {
  abstract speak(): string;
  move() { return "moving"; }
}
class Dog extends Animal {
  speak() { return "woof"; }
}
\`\`\`

**Mental model:** class = **blueprint + behavior**. interface = **shape contract**. implements connects them structurally.`,
      whyUse: "- **Encapsulation** — hide internal state\n- **Domain models** — entities with methods (ORM classes)\n- **Framework patterns** — Angular services, NestJS controllers\n- **Abstract bases** — shared logic, forced overrides",
      whenToUse: "**Classes** when behavior + state lifecycle matter. **Interfaces + functions** for most React/frontend data. **Abstract** when subclasses must implement hooks.",
      steps: [
        { title: "Basic class", body: "Properties in constructor shorthand: constructor(public name: string)." },
        { title: "implements interface", body: "class UserService implements IUserService." },
        { title: "readonly field", body: "Try reassigning id — error." },
        { title: "extends abstract", body: "Subclass must implement abstract methods." },
        { title: "Class vs interface", body: "Prefer plain User interface for JSON from API." },
      ],
      example: `\`\`\`typescript
interface Repository<T> {
  findById(id: string): T | undefined;
  save(item: T): void;
}

class InMemoryRepo<T extends { id: string }> implements Repository<T> {
  private items = new Map<string, T>();

  findById(id: string) {
    return this.items.get(id);
  }

  save(item: T) {
    this.items.set(item.id, item);
  }
}

const users = new InMemoryRepo<{ id: string; name: string }>();
users.save({ id: "1", name: "Ada" });
\`\`\``,
      realWorld: "NestJS DI classes. Prisma client. Error class hierarchies. Game entity classes. React class components (legacy).",
      commonMistakes: `1. **private vs #** — TS private is compile-only
2. **Classes for DTOs** — plain interfaces suffice
3. **Missing super()** in subclass constructor
4. **this typing in callbacks** — bind or arrow methods
5. **Over-OOP** — functional style often simpler in frontend`,
      tryIt: `Abstract class Storage { abstract get(key: string): string | null }. Class MemoryStorage extends with Map. Implement get/set.`,
      quiz: quiz5([
        q("implements on class means…", ["Class must match interface shape", "Runtime extends", "CSS only", "Delete interface"], 0),
        q("readonly property can be set…", ["Anytime", "At initialization/constructor", "Never at all", "In CSS"], 1),
        q("abstract method requires…", ["Concrete subclass implementation", "No subclasses", "interface keyword", "enum"], 0),
      ]),
    }
  ),

  "enums": deep(
    32,
    "Enums name a set of related constants. TypeScript offers numeric, string, and const enums — each with tradeoffs. This lesson teaches when enums help and when literal unions are cleaner.",
    [
      "Create string and numeric enums with auto-increment",
      "Compare enum vs union type for status values",
      "Explain const enum inlining at compile time",
      "Avoid enum pitfalls in tree-shaken bundles",
    ],
    {
      whatIs: `### String enum (recommended when using enums)

\`\`\`typescript
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

function isShipped(s: OrderStatus) {
  return s === OrderStatus.Shipped;
}
\`\`\`

### Numeric enum (default)

\`\`\`typescript
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right, // 3
}
\`\`\`

### Union alternative (no runtime)

\`\`\`typescript
type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED";
const OrderStatus = {
  Pending: "PENDING",
  Shipped: "SHIPPED",
  Delivered: "DELIVERED",
} as const;
\`\`\`

| Approach | Runtime object | Reverse map | Tree-shake |
|----------|----------------|-------------|------------|
| string enum | Yes | No | OK |
| numeric enum | Yes | Yes (bidirectional) | Heavier |
| const enum | Inlined | N/A | Best |
| union + as const | Optional | No | Best |

**Mental model:** enum = **named constants object + type**. Union = **type only** unless you add const object.`,
      whyUse: "- **Autocomplete** — OrderStatus.Pending in IDE\n- **Refactor** — rename enum member\n- **Numeric legacy** — interop with C-style APIs\n- **const enum** — zero runtime cost for flags",
      whenToUse: "**String enum** when team likes enum syntax. **Union + as const** for modern tree-shaken apps (many teams prefer this). **Avoid numeric** unless you need reverse mapping.",
      steps: [
        { title: "String enum", body: "Define 3 status values — compare to string literal." },
        { title: "Numeric enum", body: "Log Direction.Up — see 0." },
        { title: "Union alternative", body: "Rewrite as type + as const object." },
        { title: "const enum", body: "const enum Flag { A, B } — inlined in output." },
        { title: "Pick team style", body: "Document enum vs union in style guide." },
      ],
      example: `\`\`\`typescript
// Preferred modern pattern (no enum keyword)
export const HttpMethod = {
  Get: "GET",
  Post: "POST",
  Put: "PUT",
} as const;

export type HttpMethod = (typeof HttpMethod)[keyof typeof HttpMethod];

function request(method: HttpMethod, url: string) {
  return fetch(url, { method });
}

request(HttpMethod.Get, "/api/users");
// request("DELETE", url); // error if not in union
\`\`\``,
      realWorld: "Legacy Angular codebases use enums heavily. GraphQL codegen enums. Some Java/C# teams expect enum keyword.",
      commonMistakes: `1. **Numeric enum surprises** — auto numbers, reverse mapping bloat
2. **const enum + isolatedModules** — bundler issues
3. **enum vs union religious war** — pick one per repo
4. **Mixing string and number members** — confusing
5. **Importing enum as value and type** — learn both usages`,
      tryIt: `Replace numeric enum Priority { Low, Med, High } with as const object + type. Function label(p: Priority): string.`,
      quiz: quiz5([
        q("String enum members are…", ["Always numbers", "String values you assign", "CSS classes", "Interfaces"], 1),
        q("type + as const vs enum…", ["Union often has no runtime enum object", "Identical runtime always", "enum is type-only", "Neither works"], 0),
        q("const enum is…", ["Inlined at compile time", "Runtime database", "CSS module", "React hook"], 0),
      ]),
    }
  ),

  "satisfies-operator": deep(
    34,
    "The satisfies operator validates that a value matches a type while preserving the narrow inferred type of the value. This lesson shows how satisfies beats as casting and explicit annotations for config and lookup tables.",
    [
      "Use satisfies to check object literals against a type",
      "Compare satisfies vs as assertion vs type annotation",
      "Preserve literal keys for autocomplete with satisfies",
      "Apply satisfies to arrays and nested config objects",
    ],
    {
      whatIs: `### Problem: annotation widens, assertion lies

\`\`\`typescript
type Route = "/" | "/about" | "/contact";

// Annotation widens keys to string
const routes: Record<string, Route> = {
  home: "/",
  about: "/about",
}; // home key typed string, not "home"

// satisfies keeps narrow keys, validates values
const routes2 = {
  home: "/",
  about: "/about",
  contact: "/contact",
} satisfies Record<string, Route>;

type RouteKey = keyof typeof routes2; // "home" | "about" | "contact"
\`\`\`

### Syntax

\`\`\`typescript
expression satisfies Type
\`\`\`

Compiler **checks** expression matches Type but **infers** expression's type (not Type).

### Array example

\`\`\`typescript
const palette = [
  { name: "red", hex: "#f00" },
  { name: "blue", hex: "#00f" },
] satisfies { name: string; hex: string }[];
\`\`\`

**Mental model:** satisfies = **exam grader** — \"does this match the rubric?\" without **replacing your answer** with a generic template.`,
      whyUse: "- **Config objects** — validate + keep literal key unions\n- **Theme tokens** — catch typos in hex without losing names\n- **Safer than as** — still typechecks\n- **Better DX** — autocomplete on keys and specific literals",
      whenToUse: "**Large const objects** needing validation. **When annotation would widen**. **Not** when you want to force the variable's type to be exactly the annotation.",
      steps: [
        { title: "Widening demo", body: "Record<string, Route> annotation — lose key literals." },
        { title: "Add satisfies", body: "Same object with satisfies — keyof preserves names." },
        { title: "Catch invalid value", body: "home: '/typo' — satisfies errors." },
        { title: "vs as const", body: "as const narrows; satisfies validates against external type." },
        { title: "Nested config", body: "satisfies on theme.spacing map." },
      ],
      example: `\`\`\`typescript
type EnvConfig = {
  apiUrl: string;
  features: Record<string, boolean>;
};

const prod = {
  apiUrl: "https://api.example.com",
  features: {
    darkMode: true,
    betaEditor: false,
  },
} satisfies EnvConfig;

// prod.features.darkMode is boolean, keys stay literal
if (prod.features.darkMode) {
  console.log(prod.apiUrl);
}
\`\`\``,
      realWorld: "Design system token files. Route config in Next.js apps. i18n message maps. CSS variable theme objects.",
      commonMistakes: `1. **satisfies vs : Type** — different inference results
2. **Using as to silence** — skips validation
3. **Too wide satisfies type** — Record<string, any> useless
4. **Expecting runtime check** — compile time only
5. **Combining wrong with as const** — learn order and intent`,
      tryIt: `type Role = 'admin' | 'user'; const permissions = { admin: ['read','write'], user: ['read'] } satisfies Record<Role, string[]>. Add typo role — see error.`,
      quiz: quiz5([
        q("satisfies checks value against type while…", ["Erasing inference", "Preserving narrow inferred type", "Running at runtime", "Compiling CSS"], 1),
        q("Record<string, Route> annotation on const may…", ["Widen keys to string", "Delete keys", "Add runtime enum", "Skip checking"], 0),
        q("satisfies is safer than as because…", ["It still validates the expression", "It runs in browser", "It deletes types", "It is CSS"], 0),
      ]),
    }
  ),

  "runtime-validation-zod": deep(
    42,
    "TypeScript types disappear at runtime — Zod schemas validate unknown data and infer TypeScript types from one source of truth. This lesson builds parse, safeParse, and API boundary patterns.",
    [
      "Define Zod schemas for objects, arrays, and unions",
      "Infer TypeScript types with z.infer<typeof Schema>",
      "Use safeParse for user-friendly error handling",
      "Validate API responses before trusting types",
    ],
    {
      whatIs: `### The runtime gap

\`\`\`typescript
const data = await res.json() as User; // LIE — no runtime check
\`\`\`

**Zod** describes shape **and** validates at runtime:

\`\`\`typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().positive().optional(),
});

type User = z.infer<typeof UserSchema>;

async function fetchUser(url: string): Promise<User> {
  const res = await fetch(url);
  const json: unknown = await res.json();
  return UserSchema.parse(json); // throws ZodError if invalid
}
\`\`\`

### safeParse

\`\`\`typescript
const result = UserSchema.safeParse(json);
if (!result.success) {
  console.log(result.error.flatten());
  return;
}
const user = result.data; // User
\`\`\`

| Method | On failure |
|--------|------------|
| parse | Throws ZodError |
| safeParse | Returns { success: false, error } |
| infer | Type only — no runtime |

**Mental model:** Zod schema = **bouncer at the door** — TypeScript types are **VIP list drawn from same guest list**.`,
      whyUse: "- **API boundaries** — trust nothing from network\n- **Forms** — validate before submit\n- **env vars** — parse process.env once\n- **Single source** — schema drives type, not duplicate interface",
      whenToUse: "**Every external input** — fetch, localStorage, query params. **Forms** with user text. **Not** for internal already-typed function calls.",
      steps: [
        { title: "Install zod", body: "npm install zod — import z." },
        { title: "Object schema", body: "z.object({ email: z.string().email() })." },
        { title: "z.infer type", body: "type Form = z.infer<typeof FormSchema>." },
        { title: "safeParse branch", body: "Handle success vs error in UI." },
        { title: "API wrapper", body: "fetchJson with schema param — parse before return." },
      ],
      example: `\`\`\`typescript
const CreatePostSchema = z.object({
  title: z.string().min(3).max(100),
  tags: z.array(z.string()).max(5),
  published: z.boolean().default(false),
});

type CreatePost = z.infer<typeof CreatePostSchema>;

function handleSubmit(raw: unknown) {
  const parsed = CreatePostSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false as const, errors: parsed.error.format() };
  }
  return { ok: true as const, post: parsed.data };
}
\`\`\``,
      realWorld: "tRPC input validators. Next.js server actions. React Hook Form + zodResolver. Environment config in 12-factor apps.",
      commonMistakes: `1. **as User without parse** — production bugs
2. **Duplicate interface + schema** — drift over time
3. **.parse in UI without try/catch** — uncaught ZodError
4. **Over-strict schema** — reject valid API versions
5. **z.any() escape** — same as giving up`,
      tryIt: `Schema Login { email, password min 8 }. safeParse invalid payload. Display flattened errors. Infer type and use in function.`,
      quiz: quiz5([
        q("z.infer<typeof Schema> gives…", ["Runtime class", "TypeScript type from schema", "CSS", "HTTP status"], 1),
        q("safeParse on failure returns…", ["success: false with error", "Throws always", "undefined only", "CSS string"], 0),
        q("Zod validates at…", ["Runtime", "Compile time only", "Git push", "DNS"], 0),
      ]),
    }
  ),

  "typed-async-errors": deep(
    36,
    "Async TypeScript needs typed errors, Result patterns, and narrow catch blocks. This lesson covers Promise typing, unknown in catch, custom error classes, and neverthrow-style results.",
    [
      "Type async functions returning Promise<T>",
      "Handle catch (e: unknown) with narrowing before use",
      "Model errors as discriminated unions or Result types",
      "Avoid throwing strings — use typed Error subclasses",
    ],
    {
      whatIs: `### Async return types

\`\`\`typescript
async function loadUser(id: string): Promise<User | null> {
  const res = await fetch("/api/users/" + id);
  if (!res.ok) return null;
  return res.json() as User; // better: Zod parse
}
\`\`\`

### catch is unknown (TS 4.4+)

\`\`\`typescript
try {
  await risky();
} catch (e: unknown) {
  if (e instanceof Error) {
    console.error(e.message);
  } else {
    console.error("Unknown failure", e);
  }
}
\`\`\`

### Result pattern (no throw)

\`\`\`typescript
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

async function fetchText(url: string): Promise<Result<string>> {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, error: new Error("HTTP " + res.status) };
    }
    return { ok: true, value: await res.text() };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e : new Error(String(e)) };
  }
}
\`\`\`

**Mental model:** Promise<T> = **future value or rejection**. Typed errors = **document what can go wrong** instead of any thrown value.`,
      whyUse: "- **Predictable error handling** — callers know variants\n- **unknown catch** — TS forces checks before .message\n- **Result** — explicit flow without hidden throw\n- **Custom errors** — instanceof HttpError branches",
      whenToUse: "**Result** in libraries and pure functions. **throw** in impossible internal paths. **Custom Error classes** for HTTP status codes. **Always unknown** in catch.",
      steps: [
        { title: "Promise return type", body: "async fn(): Promise<Data> — not async Data." },
        { title: "catch unknown", body: "Narrow with instanceof Error." },
        { title: "Custom HttpError", body: "class HttpError extends Error { status: number }" },
        { title: "Result helper", body: "Wrap fetch — return ok/value or ok/false error." },
        { title: "Caller branch", body: "if (!result.ok) show result.error." },
      ],
      example: `\`\`\`typescript
class ValidationError extends Error {
  constructor(public field: string, message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

async function saveUser(data: unknown): Promise<User> {
  const parsed = UserSchema.safeParse(data);
  if (!parsed.success) {
    throw new ValidationError("email", "Invalid email");
  }
  // await db.save(parsed.data)
  return parsed.data;
}

try {
  await saveUser({ email: "bad" });
} catch (e: unknown) {
  if (e instanceof ValidationError) {
    console.log(e.field, e.message);
  }
}
\`\`\``,
      realWorld: "neverthrow, Effect-TS Result. Axios error typing. TRPC error codes. React Query error generic.",
      commonMistakes: `1. **catch (e: any)** — use unknown
2. **throw 'string'** — not instanceof Error
3. **Forgetting await** — Promise<T> vs T confusion
4. **Unhandled rejection** — missing catch on promise chain
5. **Error cause chain** — lose stack without cause option`,
      tryIt: `Implement Result<T> and async divide(a: number, b: number): Promise<Result<number>> returning error on b===0. Caller logs value or message.`,
      quiz: quiz5([
        q("async function returning number is typed…", ["number", "Promise<number>", "void", "never"], 1),
        q("catch (e: unknown) requires…", ["Narrowing before using e", "No checks", "as any always", "CSS"], 0),
        q("Result ok/false pattern avoids…", ["Typed returns", "Hidden throw control flow", "Promises", "Imports"], 1),
      ]),
    }
  ),

  "declaration-files-dts": deep(
    35,
    "Declaration files (.d.ts) describe types for JavaScript libraries and global augmentations without implementation. This lesson teaches writing ambient declarations, DefinitelyTyped, and module augmentation.",
    [
      "Read and write basic .d.ts declaration files",
      "Declare modules for untyped JS packages",
      "Augment global types like Window or Express Request",
      "Understand @types packages from DefinitelyTyped",
    ],
    {
      whatIs: `### What is a .d.ts file?

**Declaration files** contain **types only** — no runtime JavaScript:

\`\`\`typescript
// types/greeter.d.ts
export function greet(name: string): string;
export const version: string;
\`\`\`

Consumers get types; implementation lives in .js.

### declare module for JS libs

\`\`\`typescript
// types/legacy-widget.d.ts
declare module "legacy-widget" {
  export function init(selector: string): void;
  export interface WidgetOptions {
    theme?: "light" | "dark";
  }
}
\`\`\`

### Global augmentation

\`\`\`typescript
// global.d.ts
export {};

declare global {
  interface Window {
    analytics: { track(event: string): void };
  }
}
\`\`\`

### @types packages

\`\`\`bash
npm install -D @types/node @types/react
\`\`\`

DefinitelyTyped publishes community types for npm packages.

| File | Purpose |
|------|---------|
| *.d.ts | Type declarations |
| declare module | Untyped npm package |
| declare global | Add to global scope |
| @types/foo | Installed DT types |

**Mental model:** .d.ts = **instruction manual** shipped separately from the **actual machine** (.js).`,
      whyUse: "- **JS libraries** without built-in types\n- **Global scripts** — analytics on window\n- **Extend third-party** — merge interface on Express Request\n- **Publish TS library** — emit .d.ts for consumers",
      whenToUse: "**Quick declare module** for one internal untyped lib. **@types** for popular packages. **global.d.ts** for app-wide augmentations. **Author .d.ts** when publishing typed npm package.",
      steps: [
        { title: "Read @types/node", body: "Peek node_modules/@types/node — see declare patterns." },
        { title: "declare module", body: "Stub untyped 'csv-parser' with minimal exports." },
        { title: "Global Window", body: "Augment Window with myApp config." },
        { title: "export {}", body: "Make global.d.ts a module with export {}." },
        { title: "include in tsconfig", body: "types/**/*.d.ts in include array." },
      ],
      example: `\`\`\`typescript
// env.d.ts
export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string;
      NEXT_PUBLIC_API_URL: string;
    }
  }
}

// Now process.env.DATABASE_URL is string (not string | undefined) if strict
\`\`\``,
      realWorld: "Every @types/react install. jQuery era declare var $. Library authors ship dist/index.d.ts.",
      commonMistakes: `1. **any in declare module** — defeats purpose
2. **Duplicate identifiers** — global merge vs conflict
3. **Missing export {}** — global augmentation fails in module
4. **Hand-writing @types** when DT exists — use npm
5. **Editing node_modules @types** — use module augmentation instead`,
      tryIt: `Create legacy-math.d.ts declaring module 'legacy-math' with add(a: number, b: number): number. Import in ts file.`,
      quiz: quiz5([
        q(".d.ts files contain…", ["Types only, no runtime impl", "Executable JS", "CSS", "HTML"], 0),
        q("declare module 'x' is for…", ["Untyped JS npm packages", "React components only", "Deleting modules", "CSS imports"], 0),
        q("@types/node provides…", ["Community types for Node.js", "Runtime Node binary", "CSS framework", "Test runner"], 0),
      ]),
    }
  ),

  "typescript-eslint": deep(
    38,
    "typescript-eslint brings TypeScript-aware lint rules to ESLint — catching bugs, enforcing consistent types, and integrating with editor and CI. This lesson covers setup, key rules, and typed linting.",
    [
      "Configure typescript-eslint with flat or legacy config",
      "Enable recommended and strict-type-checked rules",
      "Understand typed linting requiring type-aware parser options",
      "Fix common violations like no-floating-promises and no-explicit-any",
    ],
    {
      whatIs: `### typescript-eslint stack

\`\`\`bash
npm install -D eslint @eslint/js typescript-eslint
\`\`\`

\`\`\`javascript
// eslint.config.mjs (flat config)
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  }
);
\`\`\`

### Rule categories

| Category | Examples |
|----------|----------|
| Style | consistent-type-imports |
| Safety | no-floating-promises, no-misused-promises |
| Types | no-explicit-any, no-unsafe-assignment |
| Inference | prefer-nullish-coalescing |

### Type-aware linting

Rules like **no-floating-promises** need TypeScript's type checker:

\`\`\`typescript
// Bad — promise not awaited
async function save() { /* ... */ }
save(); // eslint: floating promise

// Good
void save(); // explicit fire-and-forget
await save();
\`\`\`

**Mental model:** tsc = **type checker**. ESLint + typescript-eslint = **code quality cop** that can **read types** for deeper rules.`,
      whyUse: "- **Catch async bugs** — forgotten await on promises\n- **Ban any** — team policy enforced\n- **Consistent imports** — type-only imports\n- **CI gate** — same rules as VS Code",
      whenToUse: "**Every TS project** — start recommended, add strict type-checked gradually. **Monorepo** — projectService or project paths per package.",
      steps: [
        { title: "Install packages", body: "eslint + typescript-eslint + typescript." },
        { title: "Flat config", body: "eslint.config.mjs with recommended preset." },
        { title: "Enable type-aware", body: "projectService: true — restart ESLint server." },
        { title: "Fix floating promise", body: "Add await or void to async calls." },
        { title: "CI script", body: "\"lint\": \"eslint src\" in package.json." },
      ],
      example: `\`\`\`typescript
// Violations strict rules catch:

declare const data: unknown;
const user = data as User; // no-unsafe-assignment / prefer Zod

async function fetchAll() {
  fetch("/api"); // no-floating-promises
}

// Fixes:
import type { User } from "./models";
const parsed = UserSchema.safeParse(data);
void fetch("/api"); // or await
\`\`\``,
      realWorld: "Next.js eslint-config-next extends typescript-eslint. Airbnb-style guides. Open source repos use strictTypeChecked in CI.",
      commonMistakes: `1. **No project in parserOptions** — type rules silently off
2. **eslint-disable spam** — fix root cause
3. **Conflicting Prettier** — use eslint-config-prettier
4. **Linting .js without allowJs** — configure separately
5. **Too strict day one** — migrate incrementally`,
      tryIt: `Add typescript-eslint to a mini project. Enable no-explicit-any and no-floating-promises. Fix two intentional violations.`,
      quiz: quiz5([
        q("typescript-eslint adds…", ["TS-aware rules to ESLint", "CSS linter", "Database ORM", "Bundler"], 0),
        q("no-floating-promises catches…", ["Unawaited promises", "CSS typos", "HTML tags", "Git branches"], 0),
        q("Type-aware rules need…", ["ParserOptions with type info", "No tsconfig", "CSS only", "Docker"], 0),
      ]),
    }
  ),
};
