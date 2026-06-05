import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const TS_PART5 = {
  "mapped-conditional-types": deep(
    45,
    "Mapped types transform every property of a type; conditional types pick types based on logic. Together they power utilities like Partial, Pick, and advanced API typing patterns.",
    [
      "Write mapped types with keyof and in keyof T",
      "Use conditional types with extends and infer",
      "Combine mapped and conditional for utility types",
      "Read built-in utility types as templates to customize",
    ],
    {
      whatIs: `### Mapped types

Transform each property of a type:

\`\`\`typescript
type ReadonlyFields<T> = {
  readonly [K in keyof T]: T[K];
};

type OptionalFields<T> = {
  [K in keyof T]?: T[K];
};

type User = { id: string; name: string };
type ReadonlyUser = ReadonlyFields<User>;
// { readonly id: string; readonly name: string }
\`\`\`

### Key remapping (as clause)

\`\`\`typescript
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
\`\`\`

### Conditional types

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type ExtractId<T> = T extends { id: infer U } ? U : never;

type Flatten<T> = T extends Array<infer Item> ? Item : T;
\`\`\`

| Pattern | Meaning |
|---------|---------|
| [K in keyof T] | Loop each key |
| T extends U ? X : Y | If T assignable to U, X else Y |
| infer U | Extract type from pattern |

**Mental model:** mapped = **for each key, produce a type**. conditional = **if-type-then-type else-type** — logic at the type level.`,
      whyUse: "- **DRY utilities** — don't hand-copy Partial\n- **API transforms** — all fields nullable for PATCH\n- **infer** — extract return types, promise unwrap\n- **Library authoring** — TanStack, Prisma patterns",
      whenToUse: "**Custom utilities** when built-ins almost fit. **Framework libs** — generic hooks. **Not** for simple one-off interfaces — use Pick/Omit directly.",
      steps: [
        { title: "Manual Partial", body: "[K in keyof T]?: T[K] — compare to built-in Partial." },
        { title: "Conditional extract", body: "Unwrap Promise<T> with infer." },
        { title: "Combine both", body: "Nullable<T> = { [K in keyof T]: T[K] | null }." },
        { title: "Read Pick source", body: "Study lib.es5.d.ts utility definitions." },
        { title: "Key remapping", body: "Prefix keys with get for getter type." },
      ],
      example: `\`\`\`typescript
type ApiModel = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};

type ClientModel<T> = {
  [K in keyof T as K extends "createdAt" | "updatedAt" ? never : K]: T[K];
};

type UserClient = ClientModel<ApiModel>;
// { id: string } — dates stripped for client DTO

type UnwrapPromise<T> = T extends Promise<infer V> ? V : T;
type R = UnwrapPromise<Promise<User>>; // User
\`\`\``,
      realWorld: "Built-in Partial, Required, Pick. React ComponentPropsWithoutRef. tRPC inferRouterOutputs.",
      commonMistakes: `1. **Distributive conditional surprise** — T extends X over union distributes
2. **any in conditional** — short-circuits to true branch
3. **Over-complex types** — unreadable error messages
4. **Forgetting never in key remap** — filter keys incorrectly
5. **Reinventing built-ins** — use Omit before custom map`,
      tryIt: `Write DeepPartial<T> making nested objects optional (one level). Write NonNullableFields<T> removing null | undefined from each property.`,
      quiz: quiz5([
        q("[K in keyof T] is…", ["Mapped type over keys", "Runtime loop", "CSS grid", "Import map"], 0),
        q("T extends U ? X : Y is…", ["Conditional type", "Runtime if", "Interface", "Enum"], 0),
        q("infer in conditional types…", ["Extracts a type from pattern", "Runs at runtime", "Deletes types", "CSS only"], 0),
      ]),
    }
  ),

  "decorators": deep(
    36,
    "Decorators attach metadata and wrap classes, methods, and properties — used heavily in Angular and NestJS. This lesson covers the TC39 decorator proposal, experimental TS flags, and modern decorator stages.",
    [
      "Enable decorator support in tsconfig experimentalDecorators",
      "Apply class and method decorators with metadata",
      "Distinguish legacy vs TC39 standard decorators",
      "Know when decorators add value vs plain functions",
    ],
    {
      whatIs: `### What decorators do

**Decorators** are functions applied to classes, methods, accessors, properties, or parameters:

\`\`\`typescript
function logged(target: any, context: ClassMethodDecoratorContext) {
  return function (this: unknown, ...args: unknown[]) {
    console.log("Calling", context.name, args);
    return target.apply(this, args);
  };
}

class Greeter {
  @logged
  greet(name: string) {
    return "Hello, " + name;
  }
}
\`\`\`

### Legacy (experimental) vs standard

| | Legacy | Standard (TS 5.0+) |
|---|--------|---------------------|
| Flag | experimentalDecorators | decorators (stage 3) |
| Signature | target, key, descriptor | (value, context) |
| Frameworks | Angular old, NestJS | Migrating |

### Class decorator

\`\`\`typescript
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class BugReport {
  type = "bug";
  title: string;
  constructor(t: string) { this.title = t; }
}
\`\`\`

**Mental model:** decorator = **wrapper sticker** applied at class definition time — transforms or annotates what gets defined.`,
      whyUse: "- **Dependency injection** — NestJS @Injectable()\n- **Routing** — @Controller(), @Get()\n- **Validation** — class-validator decorators\n- **Cross-cutting** — logging, timing, auth guards",
      whenToUse: "**Angular/NestJS** — framework requires them. **Plain React** — rarely need decorators; hooks and HOCs replace. **New TS** — prefer standard decorator proposal when framework supports.",
      steps: [
        { title: "Enable in tsconfig", body: "experimentalDecorators and emitDecoratorMetadata if needed." },
        { title: "Method decorator", body: "Log arguments on method call." },
        { title: "Read NestJS example", body: "@Controller @Get patterns — metadata driven." },
        { title: "Legacy vs standard", body: "Compare signatures in TS handbook." },
        { title: "Alternative without decorator", body: "Higher-order function wrapMethod(fn)." },
      ],
      example: `\`\`\`typescript
// Simple timing decorator (conceptual standard style)
function timed<This, Args extends unknown[], Return>(
  original: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
) {
  const name = String(context.name);
  function replacement(this: This, ...args: Args): Return {
    const start = performance.now();
    const result = original.apply(this, args);
    console.log(name + " took " + (performance.now() - start) + "ms");
    return result;
  }
  return replacement;
}

class DataService {
  @timed
  load() {
    return [1, 2, 3];
  }
}
\`\`\``,
      realWorld: "Angular components @Component. NestJS DI. TypeORM @Entity. MobX @observable (legacy).",
      commonMistakes: `1. **Wrong tsconfig flags** — decorators silently ignored
2. **Mixing legacy and standard** — incompatible signatures
3. **Decorators in React** — unconventional, avoid unless required
4. **Order matters** — multiple decorators compose bottom-up
5. **Runtime metadata cost** — reflect-metadata dependency`,
      tryIt: `Enable decorators. Write @readonly accessor decorator preventing writes. Apply to class property.`,
      quiz: quiz5([
        q("Decorators attach to…", ["Classes, methods, properties", "CSS files only", "package.json", "Git config"], 0),
        q("NestJS uses decorators for…", ["Routing and DI metadata", "CSS modules", "HTML parsing", "DNS"], 0),
        q("experimentalDecorators enables…", ["Legacy decorator syntax in TS", "Runtime types", "CSS nesting", "JSON imports only"], 0),
      ]),
    }
  ),

  "strict-mode": deep(
    40,
    "strict mode in tsconfig enables a family of checks that catch null, implicit any, and unsafe assumptions. This lesson explains each strict flag and how to adopt strictness incrementally.",
    [
      "List flags enabled by strict: true",
      "Explain strictNullChecks and noImplicitAny impact",
      "Adopt additional strict flags like noUncheckedIndexedAccess",
      "Fix strict errors without resorting to any or @ts-ignore",
    ],
    {
      whatIs: `### strict: true bundle

Turning on **strict** enables:

| Flag | What it catches |
|------|-----------------|
| strictNullChecks | null/undefined not assignable to T |
| noImplicitAny | Implicit any errors |
| strictFunctionTypes | Safer function param checking |
| strictBindCallApply | Typed bind/call/apply |
| strictPropertyInitialization | Class fields must be initialized |
| noImplicitThis | this with unclear type |
| alwaysStrict | emit \"use strict\" |

\`\`\`typescript
// strictNullChecks
function len(s: string) { return s.length; }
len(null); // ERROR

let name: string | undefined;
len(name); // ERROR until narrowed

// noImplicitAny
function add(a, b) { return a + b; } // ERROR: params implicit any
\`\`\`

### Extra strict (optional)

\`\`\`json
{
  "noUncheckedIndexedAccess": true,
  "noImplicitReturns": true,
  "exactOptionalPropertyTypes": true
}
\`\`\`

**Mental model:** strict = **safety harness** — more ropes, fewer falls. Each flag closes a hole JavaScript leaves open.`,
      whyUse: "- **Fewer production null errors** — billion-dollar bug class\n- **No mystery any** — params must be typed\n- **Safer arrays** — index access may be undefined\n- **Industry baseline** — new repos start strict",
      whenToUse: "**Always** on greenfield. **Migration** — enable one flag per PR. **Never** turn strict off to \"fix\" CI — fix the code.",
      steps: [
        { title: "Enable strict", body: "strict: true — count new errors." },
        { title: "Fix null checks", body: "Add | undefined and narrow before use." },
        { title: "Type implicit any params", body: "Add annotations to legacy functions." },
        { title: "noUncheckedIndexedAccess", body: "arr[i] is T | undefined — handle both." },
        { title: "Ban @ts-ignore", body: "Use @ts-expect-error with comment and ticket." },
      ],
      example: `\`\`\`typescript
// Before strictNullChecks — footgun
function getUser(id: string) {
  const users: Record<string, { name: string }> = {};
  return users[id].name; // runtime undefined.name
}

// After — explicit handling
function getUserName(id: string): string | undefined {
  const users: Record<string, { name: string }> = {};
  const user = users[id];
  return user?.name;
}
\`\`\``,
      realWorld: "Every serious OSS TS project. strictNullChecks migration stories at Microsoft, Slack. noUncheckedIndexedAccess in strictest configs.",
      commonMistakes: `1. **! non-null assertion abuse** — user!.name without proof
2. **as any to pass CI** — defeats strict
3. **strict: false in new projects** — technical debt day one
4. **Ignoring undefined from arr[i]** — with noUncheckedIndexedAccess
5. **@ts-ignore instead of fix** — debt accumulates`,
      tryIt: `Enable strictNullChecks on snippet with nullable user. Fix all errors with narrowing and optional chaining. Avoid ! and any.`,
      quiz: quiz5([
        q("strictNullChecks prevents…", ["Assigning null to string without union", "CSS errors", "Imports", "JSON parse"], 0),
        q("noImplicitAny errors on…", ["Parameters without types", "Comments", "CSS", "Filenames"], 0),
        q("noUncheckedIndexedAccess makes arr[i]…", ["T | undefined", "always T", "never", "any"], 0),
      ]),
    }
  ),

  "ts-with-frameworks": deep(
    38,
    "React, Next.js, Node, and other frameworks each have TypeScript conventions — props, server components, env types, and generated clients. This lesson maps framework-specific typing patterns.",
    [
      "Type React components with props interfaces and children",
      "Use Next.js typed routes, metadata, and server actions",
      "Type Express/Fastify handlers and middleware",
      "Leverage framework CLIs that ship tsconfig and types",
    ],
    {
      whatIs: `### React + TypeScript

\`\`\`typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
}
\`\`\`

### Next.js App Router

\`\`\`typescript
// app/blog/[slug]/page.tsx
interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <h1>{slug}</h1>;
}
\`\`\`

### Node / Express

\`\`\`typescript
import { Request, Response } from "express";

app.get("/api/users/:id", (req: Request<{ id: string }>, res: Response) => {
  res.json({ id: req.params.id });
});
\`\`\`

| Framework | Key types |
|-----------|-----------|
| React | Props, ReactNode, events |
| Next.js | PageProps, Metadata, Route handlers |
| Node | @types/node, Request/Response |
| Prisma | Generated Client types |

**Mental model:** framework = **opinionated file layout** + **typed hooks** — learn the framework's generic entry points first.`,
      whyUse: "- **Props autocomplete** in JSX\n- **Server/client boundaries** typed in Next\n- **API routes** — params and body typed\n- **ORM codegen** — database models match TS",
      whenToUse: "**Match framework docs** — don't fight Next async params. **Generated types** for Prisma/tRPC. **Community types** @types/express.",
      steps: [
        { title: "React props interface", body: "ButtonProps with optional disabled." },
        { title: "Event typing", body: "ChangeEvent<HTMLInputElement> on input onChange." },
        { title: "Next page props", body: "params and searchParams types per docs version." },
        { title: "API route handler", body: "NextRequest, NextResponse or Express req/res." },
        { title: "Env typing", body: "Augment ProcessEnv in env.d.ts." },
      ],
      example: `\`\`\`typescript
// Custom hook with generics
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : initial;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "light");
\`\`\``,
      realWorld: "create-next-app --typescript. Vite react-ts template. NestJS fully typed. Supabase generated Database type.",
      commonMistakes: `1. **React.FC overuse** — explicit props often clearer
2. **Wrong event type** — MouseEvent vs ChangeEvent
3. **Ignoring framework breaking changes** — Next params Promise in v15
4. **any for children** — use React.ReactNode
5. **Skipping codegen** — hand-writing Prisma types`,
      tryIt: `Build typed Card component with title, children, variant: 'default' | 'outline'. Use in page with strict props.`,
      quiz: quiz5([
        q("React component props typically use…", ["interface or type for props", "enum only", "CSS module", "global var"], 0),
        q("Next.js page components receive…", ["Typed params/searchParams per version docs", "No types ever", "Only CSS", "SQL queries"], 0),
        q("Prisma generates…", ["Typed client from schema", "CSS files", "HTML only", "Git config"], 0),
      ]),
    }
  ),

  "template-literal-types": deep(
    40,
    "Template literal types build string types from patterns — like template strings at the type level. Combined with unions and infer, they power typed CSS, routes, and event names.",
    [
      "Write template literal types with backtick string patterns",
      "Combine unions inside template literals for Cartesian products",
      "Use infer with template literals to parse string types",
      "Apply to typed event names, CSS units, and route builders",
    ],
    {
      whatIs: `### Basic template literal type

\`\`\`typescript
type Greeting = \`Hello, \${string}\`;
const a: Greeting = "Hello, world"; // OK
// const b: Greeting = "Hi"; // ERROR

type EmailLocale = \`welcome-\${"en" | "fr" | "de"}\`;
// "welcome-en" | "welcome-fr" | "welcome-de"
\`\`\`

### Cartesian product with unions

\`\`\`typescript
type Align = "left" | "right";
type Size = "sm" | "lg";
type ClassName = \`btn-\${Align}-\${Size}\`;
// "btn-left-sm" | "btn-left-lg" | "btn-right-sm" | "btn-right-lg"
\`\`\`

### Parse with infer

\`\`\`typescript
type GetRouteParam<T extends string> =
  T extends \`/users/\${infer Id}\` ? Id : never;

type UserId = GetRouteParam<"/users/42">; // "42"
\`\`\`

### Intrinsic string helpers

Capitalize, Uncapitalize, Uppercase, Lowercase work on literal types.

| Pattern | Result |
|---------|--------|
| \`prefix-\${T}\` | Concatenate literal |
| Unions inside | All combinations |
| infer in pattern | Extract substring |

**Mental model:** template literal types = **string regex at compile time** — build and parse string shapes without runtime code.`,
      whyUse: "- **Design systems** — typed spacing '4px' | '8px'\n- **Event maps** — 'click:submit' | 'click:cancel'\n- **Route typing** — extract params from path template\n- **API keys** — GET:/users/:id style",
      whenToUse: "**String unions** that share prefix/suffix pattern. **CSS-in-TS** libraries. **Overkill** for 3 plain strings — use union directly.",
      steps: [
        { title: "Simple template", body: "type EventName = 'on' + Capitalize<Action> — use template form." },
        { title: "Union expansion", body: "Align | Size → all btn combinations." },
        { title: "infer extract", body: "Parse /api/v1/:id from route string type." },
        { title: "Intrinsic helpers", body: "Capitalize<'submit'> → 'Submit'." },
        { title: "Runtime alignment", body: "Match runtime string build to type union." },
      ],
      example: `\`\`\`typescript
type HttpMethod = "GET" | "POST";
type Resource = "users" | "posts";
type Endpoint = \`\${HttpMethod} /\${Resource}\`;

const allowed: Endpoint[] = [
  "GET /users",
  "POST /posts",
];

function call(ep: Endpoint) {
  console.log("Calling", ep);
}

call("GET /users");
// call("DELETE /users"); // error
\`\`\``,
      realWorld: "tailwind-merge typed classes. TanStack Router path params. i18n key paths. Type-safe event emitters.",
      commonMistakes: `1. **Huge Cartesian products** — slow compiler, unreadable errors
2. **Runtime string not matching** — type says exists, runtime typo
3. **Confusing with template strings** — types vs values different syntax
4. **Over-engineering routes** — simple app needs simple types
5. **infer parse too greedy** — \${infer R} matches wrong segments`,
      tryIt: `type Color = 'red' | 'blue'; type Shade = 'light' | 'dark'; type Token = \`--color-\${Color}-\${Shade}\`. const tokens: Token[] = [...].`,
      quiz: quiz5([
        q("Template literal types use…", ["Backtick patterns at type level", "Runtime only", "CSS files", "Enums only"], 0),
        q("Unions inside \`a-\${X}\` create…", ["All combinations of X literals", "Runtime loop", "Single string", "CSS class"], 0),
        q("infer in \`/users/\${infer Id}\` extracts…", ["Id substring from matching path", "HTTP method", "CSS", "Database"], 0),
      ]),
    }
  ),

  "testing-typescript": deep(
    36,
    "Testing TypeScript code uses the same runners as JavaScript — Vitest, Jest — with extra type-level tests via expectTypeOf or tsd. This lesson covers typing mocks, fixtures, and CI typecheck.",
    [
      "Configure Vitest or Jest with TypeScript via ts-node or vite",
      "Type test helpers and mock functions with vi.fn generics",
      "Use expectTypeOf for compile-time type assertions",
      "Run tsc --noEmit alongside test suite in CI",
    ],
    {
      whatIs: `### Unit test with Vitest + TS

\`\`\`typescript
import { describe, it, expect } from "vitest";
import { formatPrice } from "./format";

describe("formatPrice", () => {
  it("formats USD", () => {
    expect(formatPrice(1999, "USD")).toBe("$19.99");
  });
});
\`\`\`

### Typed mocks

\`\`\`typescript
import { vi, type Mock } from "vitest";

type Fetcher = (url: string) => Promise<{ ok: boolean }>;

const mockFetch: Mock<Fetcher> = vi.fn(async () => ({ ok: true }));

await loadData(mockFetch);
expect(mockFetch).toHaveBeenCalledWith("/api/data");
\`\`\`

### Type-level tests

\`\`\`typescript
import { expectTypeOf } from "vitest";
import type { User } from "./models";

expectTypeOf<User>().toHaveProperty("id").toEqualTypeOf<string>();
expectTypeOf<Partial<User>>().toMatchTypeOf<{ id?: string }>();
\`\`\`

| Layer | Tool |
|-------|------|
| Runtime behavior | Vitest/Jest |
| Type correctness | expectTypeOf, tsd |
| Whole project | tsc --noEmit |

**Mental model:** tests prove **behavior**; type tests prove **types lie correctly**; tsc proves **whole graph compiles**.`,
      whyUse: "- **Catch regressions** — refactor with confidence\n- **Typed mocks** — autocomplete on mock calls\n- **Type tests** — utility types don't drift\n- **CI pipeline** — test + typecheck gate merge",
      whenToUse: "**Vitest** in Vite projects. **expectTypeOf** for library utility types. **tsc --noEmit** always in CI. **tsd** for type-only packages.",
      steps: [
        { title: "Vitest init", body: "npm install -D vitest — vitest.config.ts with ts." },
        { title: "Write first test", body: "Import typed function — assert output." },
        { title: "vi.fn generic", body: "Mock fetch with typed Mock<typeof fetch>." },
        { title: "expectTypeOf", body: "Assert Pick<User,'id'> has id string." },
        { title: "CI script", body: "\"test\": \"vitest run\", \"typecheck\": \"tsc --noEmit\"." },
      ],
      example: `\`\`\`typescript
// parseId.test.ts
import { describe, it, expect } from "vitest";
import { parseId } from "./parseId";

describe("parseId", () => {
  it("accepts valid uuid", () => {
    const id = "550e8400-e29b-41d4-a716-446655440000";
    expect(parseId(id)).toBe(id);
  });

  it("rejects empty", () => {
    expect(() => parseId("")).toThrow(/invalid/i);
  });
});

// types.test.ts
import { expectTypeOf } from "vitest";
import type { ApiResult } from "./api";

expectTypeOf<ApiResult<string>>().toMatchObjectType<{
  ok: boolean;
}>();
\`\`\``,
      realWorld: "React Testing Library + Vitest. Testing Library userEvent typed. Monorepos run turbo test + typecheck.",
      commonMistakes: `1. **any mocks** — vi.fn() without generic
2. **Skipping tsc in CI** — tests pass, production build fails
3. **Testing implementation** — test behavior not private methods
4. **as in tests** — cast away real type bugs
5. **Flaky async** — missing await on expect/resolves`,
      tryIt: `Write tests for add(a: number, b: number). Add expectTypeOf on ReturnType<typeof add>. Run vitest and tsc --noEmit.`,
      quiz: quiz5([
        q("expectTypeOf tests…", ["Types at compile time", "Runtime DOM", "CSS", "Network"], 0),
        q("vi.fn<Fetcher>() helps…", ["Type the mock function", "Run CSS", "Deploy app", "Parse JSON only"], 0),
        q("CI should run tsc --noEmit to…", ["Typecheck whole project", "Run CSS", "Skip tests", "Build Docker only"], 0),
      ]),
    }
  ),

  "js-to-ts-migration": deep(
    42,
    "Migrating JavaScript to TypeScript incrementally is the industry-standard path — allowJs, JSDoc, rename files, and tighten strict flags over time. This lesson gives a phased playbook.",
    [
      "Enable allowJs and checkJs for gradual file-by-file migration",
      "Rename .js to .ts and fix errors starting at module boundaries",
      "Replace JSDoc @param types with TypeScript annotations",
      "Tighten strict flags in phases without stopping feature work",
    ],
    {
      whatIs: `### Incremental migration path

**Phase 1 — Typecheck JS**

\`\`\`json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "strict": false,
    "noEmit": true
  }
}
\`\`\`

**Phase 2 — Rename leaf files**

\`\`\`bash
mv utils/format.js utils/format.ts
# Fix errors: add param types, interfaces for returns
\`\`\`

**Phase 3 — Enable strict**

\`\`\`json
{ "strict": true }
\`\`\`

Fix errors file by file or per package.

### JSDoc bridge

\`\`\`javascript
/**
 * @param {string} name
 * @returns {string}
 */
export function greet(name) {
  return "Hello, " + name;
}
\`\`\`

TypeScript reads JSDoc in .js files when checkJs is on.

### Migration order (recommended)

| Order | Target |
|-------|--------|
| 1 | Shared utils, types folder |
| 2 | API client / data layer |
| 3 | UI components bottom-up |
| 4 | Entry points last |

**Mental model:** migration = **renovating a house while living in it** — one room (.ts file) at a time, not big-bang rewrite.`,
      whyUse: "- **Ship features during migration** — allowJs keeps mixed codebase working\n- **JSDoc** — types before full .ts rename\n- **Strict later** — avoid 10k errors day one\n- **Team onboarding** — learn TS on real code",
      whenToUse: "**Brownfield JS** repos. **Not** greenfield — start .ts immediately. **Monorepo** — migrate package by package.",
      steps: [
        { title: "Add tsconfig allowJs", body: "noEmit true — run tsc, see JSDoc/checkJs errors." },
        { title: "Create types folder", body: "shared interfaces imported from .js via JSDoc @typedef." },
        { title: "Rename one util", body: ".js → .ts — fix implicit any." },
        { title: "Enable strictNullChecks", body: "One flag — fix null errors in that package." },
        { title: "Delete @ts-expect-error", body: "Track remaining suppressions — burn down list." },
      ],
      example: `\`\`\`typescript
// Before: format.js
// export function formatMoney(cents) { ... }

// After: format.ts
export function formatMoney(cents: number): string {
  return "$" + (cents / 100).toFixed(2);
}

// Consumer still .jsx — imports typed .ts automatically
import { formatMoney } from "./format";
formatMoney(1999); // OK
// formatMoney("19.99"); // error at compile
\`\`\``,
      realWorld: "Airbnb, Stripe migration blog posts. VS Code codebase. Many npm libs ship dual JS + d.ts then full TS.",
      commonMistakes: `1. **Big bang rewrite** — months without shipping
2. **strict day one on 500 files** — team paralysis
3. **any everywhere** — fake migration
4. **Ignoring test files** — migrate tests too
5. **No CI typecheck** — regressions creep back to JS habits`,
      tryIt: `Take 3 JS functions with JSDoc. Rename to .ts. Replace JSDoc with TS types. Enable noImplicitAny and fix.`,
      quiz: quiz5([
        q("allowJs lets tsconfig include…", [".js and .ts files together", ".ts only", "CSS only", "JSON only"], 0),
        q("Incremental migration renames files…", ["Gradually, often utils first", "All at once overnight", "Never", "CSS only"], 0),
        q("checkJs with JSDoc types…", ["Typechecks JavaScript files", "Deletes JS", "Runs CSS", "Skips types"], 0),
      ]),
    }
  ),

  "branded-types": deep(
    38,
    "Branded types (nominal typing) distinguish primitives that share the same runtime representation — UserId vs OrderId. This lesson teaches branding patterns without runtime cost.",
    [
      "Create branded types with intersection and unique symbol brand",
      "Write constructor functions that return branded types",
      "Prevent mixing incompatible ID types at compile time",
      "Compare branding vs newtype wrappers and validation",
    ],
    {
      whatIs: `### Problem: structural typing treats all strings as equal

\`\`\`typescript
type UserId = string;
type OrderId = string;

function getUser(id: UserId) { /* ... */ }

const orderId: OrderId = "ord_123";
getUser(orderId); // NO ERROR — both are string structurally
\`\`\`

### Brand with unique symbol

\`\`\`typescript
declare const __brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [__brand]: B };

type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function getUser(id: UserId) { return id; }

function userId(raw: string): UserId {
  if (!raw.startsWith("usr_")) throw new Error("Invalid user id");
  return raw as UserId;
}

const uid = userId("usr_1");
const oid = "ord_1" as OrderId;
// getUser(oid); // ERROR — OrderId not assignable to UserId
getUser(uid); // OK
\`\`\`

| Approach | Runtime cost | Safety |
|----------|--------------|--------|
| type alias | Zero | Structural only |
| Branded type | Zero | Nominal at compile time |
| Wrapper class | Object alloc | Runtime + nominal |

**Mental model:** brand = **invisible label** on a value — runtime still plain string, compiler treats labels as incompatible.`,
      whyUse: "- **ID confusion bugs** — pass order id to user lookup\n- **Units** — Meters vs Feet brands\n- **Email** — validated email string type\n- **Zero runtime** — unlike wrapper classes",
      whenToUse: "**IDs and domain primitives** easy to swap. **After validation** — brand on way out of parse function. **Not** for every string — only semantically distinct uses.",
      steps: [
        { title: "Show structural bug", body: "UserId and OrderId aliases — assign cross-call." },
        { title: "Add Brand helper", body: "unique symbol brand intersection." },
        { title: "Constructor fn", body: "userId(raw) validates and returns UserId." },
        { title: "Catch mix-up", body: "getUser(orderId) — compile error." },
        { title: "vs class wrapper", body: "Compare new UserIdClass(str) runtime cost." },
      ],
      example: `\`\`\`typescript
type Email = Brand<string, "Email">;
type UserId = Brand<string, "UserId">;

function email(raw: string): Email {
  if (!raw.includes("@")) throw new Error("Invalid email");
  return raw as Email;
}

interface User {
  id: UserId;
  contact: Email;
}

function notify(user: User, to: Email) {
  console.log("Notify", user.id, to);
}

const u: User = {
  id: userId("usr_9"),
  contact: email("a@b.com"),
};
notify(u, u.contact);
// notify(u, u.id); // ERROR — UserId not Email
\`\`\``,
      realWorld: "Domain-driven design in fintech. Type-safe SQL query builders. Validated port numbers in networking libs.",
      commonMistakes: `1. **as Brand without validation** — lie to compiler
2. **Branding everything** — noise without benefit
3. **JSON parse returns string** — must brand at boundary
4. **Serializable brands** — JSON.stringify loses brand (fine — re-validate on input)
5. **Duplicate brand helpers** — share one Brand<T,B> utility`,
      tryIt: `Create Brand type, ProductSku and WarehouseSku brands. Functions ship(sku: ProductSku) and locate(sku: WarehouseSku) — cross-call errors.`,
      quiz: quiz5([
        q("Branded types prevent…", ["Mixing structurally identical primitives", "All strings", "Compilation", "Imports"], 0),
        q("Branding runtime cost is…", ["Zero — erased like types", "Heavy wrapper objects", "CSS parsing", "Network call"], 0),
        q("Brand<T, B> uses unique symbol to…", ["Create nominal distinction at type level", "Run in browser", "Style CSS", "Parse JSON"], 0),
      ]),
    }
  ),
};
