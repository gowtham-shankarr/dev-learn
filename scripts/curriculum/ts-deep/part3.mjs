import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const TS_PART3 = {
  "type-aliases": deep(
    32,
    "Type aliases let you name any type — primitives, unions, object shapes, or complex combinations — and reuse that name across your codebase. This lesson teaches when type beats interface and how aliases keep large projects readable.",
    [
      "Define type aliases for primitives, unions, and object shapes",
      "Compose aliases with unions and intersections",
      "Explain when type aliases are required over interfaces",
      "Refactor inline types into named aliases for clarity",
    ],
    {
      whatIs: `### Type alias = named type expression

A **type alias** assigns a name to any TypeScript type using the \`type\` keyword:

\`\`\`typescript
type UserId = string;
type Status = "pending" | "active" | "banned";
type Coordinates = { lat: number; lng: number };

type ApiUser = {
  id: UserId;
  name: string;
  status: Status;
  location?: Coordinates;
};
\`\`\`

Unlike interfaces (object-only), **type** can alias **anything**:

| Can alias | Example |
|-----------|---------|
| Primitives | \`type ID = string\` |
| Unions | \`type Result = Ok | Err\` |
| Tuples | \`type Pair = [string, number]\` |
| Functions | \`type Handler = (e: Event) => void\` |
| Mapped types | \`type ReadonlyUser = Readonly<User>\` |

### Mental model

Think of a type alias as a **label on a sticky note** you attach to a type expression. The compiler expands the alias wherever you use the name — it is not a runtime value or class.`,
      whyUse: "- **Readable names** — UserId beats string scattered everywhere\n- **Single source of truth** — change Status union in one place\n- **Compose complex types** — unions, intersections, generics in one alias\n- **Required for unions** — interfaces cannot express string | number directly",
      whenToUse: "**type** for unions, tuples, primitives, mapped/conditional types. **interface** for extendable object contracts (next lesson). **Alias** whenever the same shape appears 3+ times.",
      steps: [
        { title: "Primitive alias", body: "type ProductId = string — use in Product interface fields." },
        { title: "Literal union alias", body: "type Theme = 'light' | 'dark' — autocomplete in switch." },
        { title: "Object shape alias", body: "type Point = { x: number; y: number } — reuse in multiple functions." },
        { title: "Compose aliases", body: "type LocatedUser = User & { coords: Coordinates } — intersection of named types." },
        { title: "Refactor inline", body: "Find string | number in codebase — extract type FlexibleId = string | number." },
      ],
      example: `\`\`\`typescript
type Money = number;
type Currency = "USD" | "EUR" | "GBP";

type Price = {
  amount: Money;
  currency: Currency;
};

type LineItem = {
  sku: string;
  price: Price;
  qty: number;
};

function lineTotal(item: LineItem): Money {
  return item.price.amount * item.qty;
}
\`\`\`

Named layers make checkout logic self-documenting.`,
      realWorld: "Redux action type unions. Design tokens (type Spacing = 4 | 8 | 16). API discriminated results. Prisma and generated client type names.",
      commonMistakes: `1. **Duplicate aliases** — User and UserType with same shape
2. **Over-aliasing primitives** — type Name = string adds little value alone
3. **Exporting every alias** — keep internal helpers private
4. **Confusing type with runtime const** — type is erased at compile time
5. **Circular alias without care** — A = B & { x: A } can error`,
      tryIt: `Create type Email = string, type Role = 'admin' | 'member', and type Member = { email: Email; role: Role }. Function invite(m: Member) returning string.`,
      quiz: quiz5([
        q("type Status = 'a' | 'b' creates…", ["Runtime enum", "Named union type", "Interface only", "CSS class"], 1),
        q("Type aliases can name…", ["Only objects", "Unions, tuples, functions, and more", "Only strings", "HTML elements"], 1),
        q("UserId = string improves code by…", ["Making runtime faster", "Giving semantic meaning to string", "Deleting strings", "Replacing interfaces always"], 1),
      ]),
    }
  ),

  "interfaces-vs-types": deep(
    34,
    "Interfaces and type aliases both describe object shapes, but they differ in extension, declaration merging, and expressiveness. This lesson gives a decision framework so you stop bikeshedding and pick the right tool.",
    [
      "Compare interface extends vs type intersection for object extension",
      "Explain declaration merging on interfaces",
      "List types only expressible with type aliases",
      "Apply a team rule: interface for objects, type for everything else",
    ],
    {
      whatIs: `### Two ways to name object shapes

\`\`\`typescript
// Interface
interface User {
  id: string;
  name: string;
}

// Type alias
type UserType = {
  id: string;
  name: string;
};
\`\`\`

For plain objects, **both work almost identically** — structural typing checks shape, not keyword.

### Key differences

| Feature | interface | type |
|---------|-----------|------|
| Object shapes | Yes | Yes |
| Unions / primitives | No | Yes |
| extends | \`extends\` keyword | Intersection \`&\` |
| Declaration merging | Yes (same name merges) | No — duplicate errors |
| implements (class) | Natural fit | Works with \`implements\` |

### Declaration merging (interfaces only)

\`\`\`typescript
interface Window {
  myApp: { version: string };
}
// Merges with lib.dom.d.ts Window — useful for global augmentation
\`\`\`

### When only type works

\`\`\`typescript
type ID = string | number;
type Handler = (data: string) => void;
type Result = Success | Failure;
\`\`\`

**Mental model:** interface = **open, extendable object contract**. type = **flexible name for any type expression**.`,
      whyUse: "- **Consistency** — team picks one default, exceptions documented\n- **Avoid merge surprises** — types fail on duplicate names\n- **Expressiveness** — unions and tuples need type\n- **Library authoring** — interfaces merge for consumer augmentation",
      whenToUse: "**interface** for public object APIs you expect to extend (React props, domain models). **type** for unions, utility compositions, function types, tuples. **Either** for internal one-off objects — pick one style per repo.",
      steps: [
        { title: "Write same shape both ways", body: "User as interface and type — assign same object to both." },
        { title: "Extend interface", body: "interface Admin extends User { role: string }" },
        { title: "Extend with intersection", body: "type AdminType = UserType & { role: string }" },
        { title: "Try union on interface", body: "See error — use type for string | number." },
        { title: "Team convention", body: "Document: objects = interface, unions = type in CONTRIBUTING.md." },
      ],
      example: `\`\`\`typescript
interface BaseEntity {
  id: string;
  createdAt: Date;
}

interface Post extends BaseEntity {
  title: string;
  body: string;
}

type PostId = Post["id"];
type PostUpdate = Partial<Pick<Post, "title" | "body">>;
type PostOrDraft = Post | { title: string; draft: true };
\`\`\`

Interface for stable entities; type for derived and union variants.`,
      realWorld: "React community: interface for props. Utility-heavy codebases: type for mapped types. DefinitelyTyped uses interface merging for global augmentations.",
      commonMistakes: `1. **Religious wars** — both are fine for objects
2. **interface for unions** — syntax does not support it
3. **Accidental declaration merge** — two interface Foo in same scope merge silently
4. **type for everything** — loses clean extends for deep hierarchies
5. **Mixing styles in one file** — confuses readers`,
      tryIt: `Define interface Animal { name: string }. Extend interface Dog extends Animal { breed: string }. Create type Pet = Dog | { name: string; species: "cat" }.`,
      quiz: quiz5([
        q("Declaration merging works on…", ["type only", "interface only", "const variables", "CSS"], 1),
        q("string | number must use…", ["interface", "type alias", "class", "enum only"], 1),
        q("interface Admin extends User…", ["Adds User fields to Admin", "Deletes User", "Runtime inheritance", "CSS module"], 0),
      ]),
    }
  ),

  "functions-types": deep(
    36,
    "Functions are first-class in TypeScript — you annotate parameters, return types, optional args, rest params, and overloads. This lesson covers every function typing pattern you will use in APIs, React handlers, and utilities.",
    [
      "Annotate parameters and return types on named functions",
      "Type arrow functions and function type aliases",
      "Use optional, default, and rest parameters with types",
      "Write function overloads for multi-signature APIs",
    ],
    {
      whatIs: `### Annotating functions

\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;
\`\`\`

### Function type alias

\`\`\`typescript
type BinaryOp = (a: number, b: number) => number;

const subtract: BinaryOp = (a, b) => a - b;
\`\`\`

### Optional, default, rest

\`\`\`typescript
function greet(name: string, greeting?: string): string {
  return (greeting ?? "Hello") + ", " + name;
}

function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}
\`\`\`

### void vs undefined return

| Return | Meaning |
|--------|---------|
| void | Function may return nothing — callers ignore result |
| undefined | Must explicitly return undefined |
| never | Never returns (throws or infinite loop) |

### Overloads (advanced)

\`\`\`typescript
function format(input: string): string;
function format(input: number): string;
function format(input: string | number): string {
  return String(input);
}
\`\`\`

**Mental model:** parameters are **inputs contract**, return type is **output promise** to callers.`,
      whyUse: "- **Catch wrong arguments** at call site\n- **Document callbacks** — onClick, fetch handlers\n- **Higher-order functions** — map, filter with typed predicates\n- **Overload clarity** — different input → different output types",
      whenToUse: "**Always** type public API functions. **Infer** return on trivial locals if obvious. **Overload** when one function name has genuinely different signatures (DOM APIs, parsers).",
      steps: [
        { title: "Named function types", body: "Add param and return types to a calculator function." },
        { title: "Function type alias", body: "type Validator = (value: string) => boolean — assign implementation." },
        { title: "Optional and rest", body: "log(message: string, ...tags: string[])" },
        { title: "void callback", body: "type OnSave = (data: FormData) => void — no return used." },
        { title: "Read overload error", body: "Call overloaded function wrong — study error message." },
      ],
      example: `\`\`\`typescript
type SearchResult = { id: string; label: string };
type SearchFn = (query: string) => SearchResult[];

function createSearcher(items: SearchResult[]): SearchFn {
  return (query: string) =>
    items.filter((i) =>
      i.label.toLowerCase().includes(query.toLowerCase())
    );
}

const search = createSearcher([
  { id: "1", label: "TypeScript handbook" },
]);
// search("type") → filtered results, fully typed
\`\`\``,
      realWorld: "React event handlers: (e: React.ChangeEvent<HTMLInputElement>) => void. Express middleware. Array methods with typed callbacks.",
      commonMistakes: `1. **Implicit any params** — enable noImplicitAny
2. **Wrong return type** — promises need Promise<T>
3. **void vs returning value** — map callbacks must return T
4. **Overload without implementation** — need single implementation signature
5. **Typing every tiny arrow** — inference often enough inside components`,
      tryIt: `Write type Predicate<T> = (item: T) => boolean and function filterItems<T>(items: T[], pred: Predicate<T>): T[]. Test with numbers.`,
      quiz: quiz5([
        q("(a: number, b: number): number annotates…", ["Return type only", "Params and return", "CSS", "Import path"], 1),
        q("Rest param ...nums: number[] means…", ["Zero numbers only", "Variable number of numbers", "String array", "Tuple of 2"], 1),
        q("Function type alias BinaryOp describes…", ["A class", "Shape of callable function", "HTML element", "Enum"], 1),
      ]),
    }
  ),

  "arrays-tuples": deep(
    33,
    "Arrays hold homogeneous lists; tuples hold fixed positions with fixed types. This lesson teaches both syntaxes, readonly variants, and when tuples model real data better than arrays.",
    [
      "Type arrays as T[] and Array<T> interchangeably",
      "Define tuples with fixed length and per-index types",
      "Use readonly arrays and tuples for immutable data",
      "Choose tuple vs array for pairs, rows, and API tuples",
    ],
    {
      whatIs: `### Array types

\`\`\`typescript
const tags: string[] = ["ts", "js"];
const scores: Array<number> = [90, 85];
const mixed: (string | number)[] = [1, "two", 3];
\`\`\`

**Homogeneous** — any index has the same element type (or union).

### Tuple types

\`\`\`typescript
type RGB = [number, number, number];
const red: RGB = [255, 0, 0];

type HttpResult = [status: number, body: string];
const ok: HttpResult = [200, '{"ok":true}'];
\`\`\`

| | Array | Tuple |
|---|-------|-------|
| Length | Variable | Fixed (usually) |
| Index types | Same T everywhere | Per-position types |
| Use case | Lists, collections | Coords, pairs, CSV row |

### Labeled tuple elements (TS 4.0+)

\`\`\`typescript
type Range = [start: number, end: number];
\`\`\`

### Readonly

\`\`\`typescript
const frozen: readonly string[] = ["a", "b"];
type Point = readonly [number, number];
\`\`\`

**Mental model:** array = **bag of same-shaped items**. tuple = **row with column schema**.`,
      whyUse: "- **Tuple** for React useState return [state, setState]\n- **CSV / DB rows** — [id, name, score]\n- **Coords** — [lat, lng] not number[] (loses position meaning)\n- **readonly** — prevent accidental mutation of config",
      whenToUse: "**T[]** for unknown-length lists. **Tuple** when position 0 vs 1 means different things. **readonly** for constants and hook returns.",
      steps: [
        { title: "string[] vs Array<string>", body: "Write both — identical to compiler." },
        { title: "RGB tuple", body: "[number, number, number] — reject [255, 0]." },
        { title: "Union element array", body: "(string | number)[] for mixed list." },
        { title: "readonly tuple", body: "Try pushing to readonly tuple — error." },
        { title: "useState mental model", body: "type StateHook<T> = [T, (v: T) => void] — tuple pattern." },
      ],
      example: `\`\`\`typescript
type CSVRow = [id: number, name: string, active: boolean];

function parseRow(cells: string[]): CSVRow | null {
  if (cells.length !== 3) return null;
  const id = Number(cells[0]);
  if (Number.isNaN(id)) return null;
  return [id, cells[1], cells[2] === "true"];
}

const row = parseRow(["42", "Alice", "true"]);
if (row) {
  const [id, name, active] = row;
  console.log(id, name, active);
}
\`\`\``,
      realWorld: "React useState tuple. d3 scale domain/range pairs. Database driver row types. Python-style [error, data] Result tuples.",
      commonMistakes: `1. **number[] for lat/lng** — use [number, number]
2. **Tuple with wrong length** — [1, 2, 3] on [number, number] errors
3. **Optional tuple elements** — prefer union or object for sparse rows
4. **Confusing T[] with [T, T]** — second is exactly two items
5. **Mutating readonly** — push/splice blocked intentionally`,
      tryIt: `Define type KeyValue = [string, string | number]. Function toObject(pairs: KeyValue[]): Record<string, string | number>.`,
      quiz: quiz5([
        q("[string, number] tuple requires…", ["Any length", "Exactly string then number", "Only numbers", "CSS grid"], 1),
        q("string[] means each element is…", ["string or number", "string", "tuple", "never"], 1),
        q("readonly string[] prevents…", ["Reading", "Mutating the array", "Compilation", "Imports"], 1),
      ]),
    }
  ),

  "structural-typing": deep(
    35,
    "TypeScript uses structural typing: if it looks like a duck, it is a duck. This lesson explains assignability, excess property checks, and why nominal typing habits from Java or C# do not apply.",
    [
      "Explain structural vs nominal typing in plain language",
      "Predict when two differently named types are assignable",
      "Understand excess property errors on object literals",
      "Use type predicates when name-based distinction matters",
    ],
    {
      whatIs: `### Structural typing (duck typing)

TypeScript checks **shape**, not **declaration name**:

\`\`\`typescript
interface Point { x: number; y: number; }
interface Vector { x: number; y: number; }

const p: Point = { x: 1, y: 2 };
const v: Vector = p; // OK — same structure
\`\`\`

Point and Vector are **interchangeable** if fields match.

### Assignability rules (simplified)

| Rule | Detail |
|------|--------|
| More fields → fewer | Usually OK (extra fields on source) |
| Fewer → more required | Error — missing properties |
| Object literal | **Excess property check** — typos caught |
| Function params | Bivariant in strictFunctionTypes — be careful |

### Excess property check

\`\`\`typescript
function draw(pt: Point) { /* ... */ }
draw({ x: 1, y: 2, z: 3 }); // ERROR — z not in Point
const full = { x: 1, y: 2, z: 3 };
draw(full); // OK — variable not fresh literal
\`\`\`

### Nominal typing escape: branding (later lesson)

When you need **distinct** string types (UserId vs OrderId), structural typing alone treats them as identical — branded types solve that.

**Mental model:** TypeScript asks **\"does this value have the required properties with compatible types?\"** — not **\"was it built from this interface?\"**`,
      whyUse: "- **JavaScript interop** — plain objects from JSON fit interfaces\n- **Less ceremony** — no implements boilerplate for data\n- **Flexible APIs** — accept minimal shape\n- **Catch typos** — excess property check on literals",
      whenToUse: "**Trust structural** for DTOs, props, config. **Add branding** when IDs must not mix. **Use satisfies** (later) to validate without widening.",
      steps: [
        { title: "Assign across interfaces", body: "Same shape, different names — assign one to other." },
        { title: "Missing property error", body: "Assign { x: 1 } to Point — see error." },
        { title: "Excess property", body: "Literal with typo key — caught immediately." },
        { title: "Variable workaround", body: "Assign via intermediate variable — excess check relaxed." },
        { title: "Minimal parameter", body: "Function needing { id: string } accepts larger object." },
      ],
      example: `\`\`\`typescript
interface Named { name: string }
interface Aged { age: number }

function introduce(person: Named) {
  return "Hi, " + person.name;
}

const user = { name: "Sam", age: 30, email: "s@x.com" };
introduce(user); // OK — has at least name

// introduce({ name: "Sam", emial: "typo" }); // excess/typo caught on literal
\`\`\``,
      realWorld: "fetch JSON → interface without class mapping. React children props. Testing with partial mocks. OpenAPI types match runtime JSON.",
      commonMistakes: `1. **Expecting nominal safety** — UserId string assignable to OrderId string
2. **Surprise assignability** — unrelated interfaces with same shape merge
3. **Excess check confusion** — why variable assign works but literal fails
4. **Private fields** — #field affects structural compatibility in classes
5. **Over-structuring** — requiring exact interface when minimal shape enough`,
      tryIt: `Define interface HasId { id: string } and function byId<T extends HasId>(items: T[], id: string): T | undefined. Pass objects with extra fields.`,
      quiz: quiz5([
        q("Structural typing compares…", ["Class names", "Property shapes", "File names", "Git branches"], 1),
        q("Excess property check applies mainly to…", ["Object literals", "All variables", "CSS", "Imports"], 0),
        q("Point and Vector with same fields are…", ["Never assignable", "Structurally assignable", "Runtime classes", "Enums"], 1),
      ]),
    }
  ),

  "type-inference": deep(
    34,
    "TypeScript infers types when you omit annotations — from initializers, return statements, and generic contexts. This lesson teaches when to let inference work and when to annotate explicitly.",
    [
      "Identify types inferred from const, let, and as const",
      "Explain contextual typing in callbacks and event handlers",
      "Use satisfies to validate without widening inferred types",
      "Know when explicit annotations improve API clarity",
    ],
    {
      whatIs: `### Inference basics

\`\`\`typescript
let count = 42;           // number
const title = "DevLearn"; // literal type "DevLearn" (const)
let label = "DevLearn";   // string (widened)

const config = {
  theme: "dark",
  fontSize: 16,
} as const;
// theme: "dark", fontSize: 16 — readonly deep literals
\`\`\`

### Best common type

\`\`\`typescript
let x = [1, "two"]; // (string | number)[]
\`\`\`

### Return type inference

\`\`\`typescript
function double(n: number) {
  return n * 2; // inferred return: number
}
\`\`\`

### Contextual typing

\`\`\`typescript
const nums = [1, 2, 3];
nums.forEach((n) => {
  // n inferred as number from array context
  console.log(n.toFixed(1));
});
\`\`\`

| Annotation | Inference |
|------------|-----------|
| let x = 1 | number |
| const x = 1 | 1 (literal) |
| const arr = [1,2] as const | readonly [1, 2] |
| function f(): T | return inferred if not annotated |

**Mental model:** compiler **reads your code like a detective** — literals, usage, and context narrow the type unless you widen with let or explicit annotation.`,
      whyUse: "- **Less noise** — local variables often need no types\n- **as const** — precise literal unions for routes, themes\n- **Generic inference** — identity(42) → number without <number>\n- **satisfies** — validate shape, keep narrow inference (TS 4.9+)",
      whenToUse: "**Infer** locals and obvious returns. **Annotate** public exports, function params, empty arrays (never[] trap). **as const** for config maps and design tokens.",
      steps: [
        { title: "let vs const", body: "Same string initializer — compare widened vs literal type." },
        { title: "as const object", body: "Freeze theme keys — union of literal keys." },
        { title: "Empty array trap", body: "const items = [] — infer never[]; annotate string[]." },
        { title: "Callback context", body: "Array.map callback param inferred from T." },
        { title: "Explicit export", body: "export function createUser(): User — document public API." },
      ],
      example: `\`\`\`typescript
const ROUTES = {
  home: "/",
  lessons: "/lessons",
  profile: "/profile",
} as const;

type RouteKey = keyof typeof ROUTES;
type RoutePath = (typeof ROUTES)[RouteKey];

function navigate(key: RouteKey) {
  const path: RoutePath = ROUTES[key];
  return path;
}
\`\`\`

as const + typeof = type-safe route map without manual unions.`,
      realWorld: "Zod infer<typeof schema>. TanStack Query inferred data types. const enums and literal route params in Next.js.",
      commonMistakes: `1. **Empty array** — items = [] becomes never[]
2. **Over-annotating** — redundant types clutter code
3. **Under-annotating exports** — public API unclear
4. **Forgetting as const** — theme: string instead of 'dark' | 'light'
5. **Assertion instead of inference** — as User skips checking`,
      tryIt: `Create const STATUS = { ok: "ok", err: "err" } as const. Type Status = (typeof STATUS)[keyof typeof STATUS]. Function isOk(s: Status): boolean.`,
      quiz: quiz5([
        q("const x = 'hi' infers type…", ["string (widened)", "literal 'hi'", "any", "never"], 1),
        q("Empty [] without annotation often becomes…", ["never[]", "any[]", "string[]", "unknown[]"], 0),
        q("Contextual typing helps infer…", ["Callback parameters", "CSS only", "Git config", "DNS"], 0),
      ]),
    }
  ),

  "ts-setup-configuration": deep(
    38,
    "A tsconfig.json controls how TypeScript compiles and how strict the checker behaves. This lesson walks through init, key compiler options, project references, and integrating with Vite or Next.js.",
    [
      "Create and read a tsconfig.json with tsc --init",
      "Explain target, module, strict, and paths options",
      "Configure include/exclude for src and build output",
      "Align TypeScript with bundler (Vite, Next) settings",
    ],
    {
      whatIs: `### tsconfig.json — project control center

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "react-jsx",
    "outDir": "dist",
    "rootDir": "src",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
\`\`\`

### Key options explained

| Option | Purpose |
|--------|---------|
| target | JS version output (ES2020, ES2022) |
| module | import/export format (ESNext, CommonJS) |
| strict | Enables strict family (noImplicitAny, etc.) |
| moduleResolution | How imports resolve (node, bundler) |
| paths | Import aliases (@/components) |
| noEmit | Typecheck only — bundler emits JS |

### Workflow

\`\`\`bash
npx tsc --init
npx tsc --noEmit   # CI typecheck
\`\`\`

**Mental model:** tsconfig is **rules of the game** — same code passes or fails based on these flags. Framework CLIs generate opinionated defaults.`,
      whyUse: "- **strict: true** — industry baseline\n- **paths** — clean imports in monorepos\n- **noEmit** — Vite/Next bundle, tsc only checks\n- **include/exclude** — faster checks, skip junk",
      whenToUse: "**New project** — start strict, never loosen casually. **Monorepo** — project references. **CI** — tsc --noEmit on every PR.",
      steps: [
        { title: "Run tsc --init", body: "Inspect generated tsconfig — 100+ options commented." },
        { title: "Enable strict", body: "strict: true — fix new errors one by one." },
        { title: "Set paths alias", body: "@/* → ./src/* — match bundler config." },
        { title: "noEmit with Vite", body: "Bundler transpiles; tsc validates types only." },
        { title: "CI script", body: "Add \"typecheck\": \"tsc --noEmit\" to package.json." },
      ],
      example: `\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "jsx": "react-jsx",
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src/**/*.ts", "src/**/*.tsx"],
  "exclude": ["node_modules"]
}
\`\`\`

noUncheckedIndexedAccess catches arr[i] possibly undefined — stricter arrays.`,
      realWorld: "Next.js tsconfig.json extends @tsconfig/next. Vite + vue-tsc or tsc -b. VS Code uses workspace tsconfig for diagnostics.",
      commonMistakes: `1. **strict: false** — hides real bugs
2. **Wrong moduleResolution** — can't resolve imports
3. **paths without bundler alias** — tsc OK, Vite fails
4. **Including node_modules** — slow, noisy errors
5. **target too old** — missing modern JS features`,
      tryIt: `Add tsconfig with strict and paths @lib/*. Create src/lib/math.ts and import from @lib/math in index.ts. Run tsc --noEmit.`,
      quiz: quiz5([
        q("strict: true enables…", ["Stricter type checking family", "Faster CSS", "Runtime validation", "Git hooks only"], 0),
        q("noEmit means tsc…", ["Only typechecks, no JS output", "Deletes src", "Runs tests", "Deploys app"], 0),
        q("paths in tsconfig maps…", ["Import aliases to folders", "HTTP routes", "CSS files", "Git branches"], 0),
      ]),
    }
  ),

  "typescript-modules": deep(
    40,
    "ES modules are the standard way to split TypeScript across files. This lesson covers import/export syntax, type-only imports, module resolution, and default vs named exports.",
    [
      "Use named and default exports with correct import syntax",
      "Apply import type and export type for type-only imports",
      "Explain .ts vs .tsx and extension resolution rules",
      "Organize barrel files without circular dependency traps",
    ],
    {
      whatIs: `### ES module syntax

\`\`\`typescript
// user.ts
export interface User { id: string; name: string }
export function formatUser(u: User) { return u.name; }
export default function createUser(name: string): User {
  return { id: crypto.randomUUID(), name };
}

// app.ts
import createUser, { formatUser, type User } from "./user.js";
\`\`\`

### Type-only imports (erasable)

\`\`\`typescript
import type { User } from "./user.js";
import { type User, formatUser } from "./user.js";
\`\`\`

Types **vanish** at compile — import type helps bundlers tree-shake.

### Export forms

| Form | Import |
|------|--------|
| export const x | import { x } |
| export default fn | import fn or import anyName |
| export type T | import type { T } |
| export { x as y } | import { y } |

### Barrel file (index.ts)

\`\`\`typescript
// components/index.ts
export { Button } from "./Button";
export { Card } from "./Card";
\`\`\`

**Mental model:** each file is a **module scope** — imports/exports are the **wiring between boxes**. Circular imports = two boxes each waiting for the other.`,
      whyUse: "- **Code splitting** — maintainable file boundaries\n- **Tree shaking** — type-only imports reduce bundle noise\n- **Encapsulation** — private helpers stay unexported\n- **Barrels** — shorter import paths for consumers",
      whenToUse: "**Named exports** for most utilities (grep-friendly). **Default** for single main export (page components). **import type** whenever importing only types.",
      steps: [
        { title: "Named export/import", body: "Split math.ts and import add, subtract." },
        { title: "Default export", body: "One main function default — import any name." },
        { title: "import type", body: "Import interface only — verify erasable in output." },
        { title: "Barrel index", body: "Re-export from folder — import from '@/components'." },
        { title: "Detect circular import", body: "a imports b, b imports a — refactor shared types to third file." },
      ],
      example: `\`\`\`typescript
// types/api.ts
export type ApiError = { code: number; message: string };
export type ApiSuccess<T> = { data: T };

// client/fetch.ts
import type { ApiError, ApiSuccess } from "../types/api.js";

export async function get<T>(url: string): Promise<ApiSuccess<T> | ApiError> {
  const res = await fetch(url);
  if (!res.ok) return { code: res.status, message: res.statusText };
  return { data: (await res.json()) as T };
}
\`\`\``,
      realWorld: "Every React/Next file. Node ESM with \"type\": \"module\". package.json exports field for libraries.",
      commonMistakes: `1. **Circular barrels** — index re-exports cause init order bugs
2. **Default export grep** — hard to find usages
3. **Mixing require and import** — CJS/ESM interop pain
4. **Wrong extension in imports** — Node ESM may need .js in path
5. **Exporting everything** — leaky module API`,
      tryIt: `Create models/User.ts (type + fn), services/userService.ts importing type User, and index.ts barrel. Import from barrel in main.`,
      quiz: quiz5([
        q("import type { User } imports…", ["Runtime class", "Type only (erased)", "CSS module", "JSON file"], 1),
        q("Default export is imported with…", ["Any local name", "Exact name User only", "require only", "Global scope"], 0),
        q("Barrel file typically…", ["Re-exports from a folder", "Deletes modules", "Runs tests", "Compiles CSS"], 0),
      ]),
    }
  ),
};
