import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

export const TS_PART2 = {
  "basic-types": deep(
    38,
    "TypeScript primitives mirror JavaScript values but let the compiler catch mistakes before runtime. This lesson covers string, number, boolean, arrays, tuples, any, unknown, and never — the vocabulary every TS file uses.",
    [
      "Annotate variables with string, number, boolean",
      "Type arrays as T[] and tuples as fixed-length pairs",
      "Explain when to use unknown instead of any",
      "Use never for impossible cases and exhaustive checks",
    ],
    {
      whatIs: `### Primitives map to JavaScript

| TS type | JS value | Example |
|---------|----------|---------|
| string | text | "hello" |
| number | all numbers | 42, 3.14 |
| boolean | true/false | true |
| null | null | intentional empty |
| undefined | undefined | missing |
| any | anything | escape hatch — avoid |
| unknown | anything | safe — narrow first |
| never | impossible | errors, exhaustive switch |

\`\`\`typescript
let name: string = "Alice";
let age: number = 25;
let tags: string[] = ["html", "css"];
let pair: [string, number] = ["age", 25];

let data: unknown = getFromAPI();
if (typeof data === "string") {
  console.log(data.toUpperCase()); // narrowed
}
\`\`\`

**Tuple** = fixed length + fixed types per position — not just any array.`,
      whyUse: "Autocomplete, typo detection, refactor safety. API contracts. Self-documenting function signatures.",
      whenToUse: "**Primitives** always annotate public APIs. **unknown** for untrusted JSON. **never** default case that should be unreachable.",
      steps: [
        { title: "Annotate three primitives", body: "string, number, boolean variables in Live Demo." },
        { title: "Array types", body: "number[] vs Array<number> — same meaning." },
        { title: "Tuple for pairs", body: "[string, number] for label + value rows." },
        { title: "unknown vs any", body: "Try using unknown without narrow — error. Add typeof check — works." },
        { title: "never in switch", body: "Exhaustive check on union — default: never." },
      ],
      example: `\`\`\`typescript
function formatUser(name: string, age: number, active: boolean): string {
  return active ? name + " (" + age + ")" : name + " (inactive)";
}

type Result = [boolean, string];
function validateEmail(email: string): Result {
  const ok = email.includes("@");
  return [ok, ok ? "Valid" : "Invalid email"];
}
\`\`\``,
      realWorld: "Every React props interface uses these. API types from OpenAPI. Form field values.",
      commonMistakes: `1. **any to silence errors** — defeats TypeScript
2. **Capitalized String/Number** — wrapper types, almost never want
3. **Forgetting null** — use string | null when empty possible
4. **Tuple vs array** — [string, number] is not string[]`,
      tryIt: `Define User vars: name string, age number, tags string[], coords tuple [number, number]. Function describe() returning one sentence.`,
      quiz: quiz5([
        q("unknown is safer than any because…", ["Faster", "Must narrow before use", "Only strings", "Runs in browser"], 1),
        q("[string, number] tuple means…", ["Any length array", "Exactly 2 items: string then number", "Only strings", "Function type"], 1),
        q("never used for…", ["Empty strings", "Impossible/unreachable cases", "null only", "CSS"], 1),
      ]),
    }
  ),

  "union-intersection": deep(
    40,
    "Union types mean 'A or B'. Intersection types mean 'A and B together'. This lesson teaches modeling real-world values that can be multiple shapes.",
    [
      "Write union types with pipe string | number",
      "Narrow unions with typeof and in checks",
      "Combine object types with intersection &",
      "Model API results as success | error unions",
    ],
    {
      whatIs: `### Union — one of several types

\`\`\`typescript
type ID = string | number;
let id: ID = "abc";
id = 42; // also OK

type Status = "pending" | "done" | "failed"; // literal union
\`\`\`

### Narrowing required

\`\`\`typescript
function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(0));
  }
}
\`\`\`

### Intersection — combine shapes

\`\`\`typescript
type Named = { name: string };
type Aged = { age: number };
type Person = Named & Aged; // must have both

const bob: Person = { name: "Bob", age: 30 };
\`\`\``,
      whyUse: "IDs as string or number. Status enums. API success | error. Mixing mixins with &.",
      whenToUse: "**Union** when value is one of known variants. **Intersection** extend object types. **Discriminated union** with shared literal field (kind/status).",
      steps: [
        { title: "String | number", body: "Function accepting both — narrow with typeof." },
        { title: "Literal union", body: "type Theme = 'light' | 'dark'" },
        { title: "Intersection object", body: "Named & Aged = Person." },
        { title: "Discriminated union preview", body: "{ kind: 'ok', data } | { kind: 'err', message }" },
        { title: "Exhaustive switch", body: "switch on status — never in default." },
      ],
      example: `\`\`\`typescript
type ApiResult =
  | { ok: true; data: User }
  | { ok: false; error: string };

function handle(result: ApiResult) {
  if (result.ok) {
    console.log(result.data.name);
  } else {
    console.error(result.error);
  }
}
\`\`\``,
      realWorld: "React props variant. Redux action unions. fetch result handling. Form field string | number.",
      commonMistakes: `1. **Using union without narrowing** — can't access specific fields
2. **Too wide unions** — string | number | boolean | object unhelpful
3. **Confusing & with &&** — & is type intersection`,
      tryIt: `Type Shape = Circle | Square with kind field. Function area(shape) using switch. Add default: never.`,
      quiz: quiz5([
        q("string | number means…", ["string and number at once", "Either string or number", "Neither", "CSS"], 1),
        q("A & B intersection requires…", ["Only A", "All properties of A and B", "No properties", "Runtime class"], 1),
        q("Narrow union with…", ["typeof / in checks", "CSS only", "delete keyword", "import"], 0),
      ]),
    }
  ),

  "type-guards": deep(
    40,
    "Type guards narrow unknown or union types to a specific type inside a branch. This lesson teaches typeof, in, instanceof, and custom user-defined guards.",
    [
      "Use typeof and Array.isArray as built-in guards",
      "Write custom guard with value is Type return",
      "Use assertion functions for validation",
      "Apply guards to API JSON before use",
    ],
    {
      whatIs: `### Built-in guards

\`\`\`typescript
if (typeof x === "string") { /* x is string */ }
if (Array.isArray(x)) { /* x is array */ }
if ("email" in obj) { /* obj has email */ }
\`\`\`

### Custom type guard

\`\`\`typescript
interface User { name: string; email: string }

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    "email" in value
  );
}

function load(data: unknown) {
  if (isUser(data)) {
    console.log(data.email); // safe
  }
}
\`\`\`

**value is User** tells TypeScript: when function returns true, value is User.`,
      whyUse: "Parse untrusted JSON. Reuse validation logic. Keep main code readable.",
      whenToUse: "**unknown from API** always guard first. **Union types** narrow before field access.",
      steps: [
        { title: "typeof narrow", body: "string | number function — separate branches." },
        { title: "Array.isArray", body: "Distinguish string from string[]." },
        { title: "Write isUser", body: "Custom guard on unknown." },
        { title: "Use in if", body: "if (isUser(data)) { data.name }" },
        { title: "Zod preview", body: "Runtime validators = production-grade guards." },
      ],
      example: `\`\`\`typescript
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(v => typeof v === "string");
}

function printTags(tags: unknown) {
  if (!isStringArray(tags)) {
    console.log("Invalid tags");
    return;
  }
  console.log(tags.join(", "));
}
\`\`\``,
      realWorld: "Zod safeParse. API middleware validation. Redux action type guards.",
      commonMistakes: `1. **Lying guard** — returns true for wrong shape
2. **Forgetting is keyword** — return type must be value is Type
3. **Cast with as instead of guard** — no runtime check`,
      tryIt: `Write isProduct(obj): obj is { id: string; price: number }. Test with valid and invalid objects.`,
      quiz: quiz5([
        q("Type guard return uses…", ["value: Type", "value is Type", "Type<value>", "as Type"], 1),
        q("After isUser(data) true, data is…", ["unknown", "User", "any forever", "null"], 1),
        q("Array.isArray is…", ["CSS", "Built-in type guard", "React hook", "HTTP method"], 1),
      ]),
    }
  ),

  "utility-types": deep(
    42,
    "Partial, Pick, Omit, Record, and ReturnType transform existing types without duplication. This lesson teaches the utilities you will use weekly in React and API code.",
    [
      "Use Partial for optional update payloads",
      "Pick and Omit to select object keys",
      "Use Record for dictionary types",
      "Extract ReturnType from functions",
    ],
    {
      whatIs: `| Utility | Effect |
|---------|--------|
| Partial<T> | All properties optional |
| Required<T> | All properties required |
| Pick<T, K> | Only selected keys |
| Omit<T, K> | Remove keys |
| Record<K, V> | Object with keys K and values V |
| ReturnType<F> | Function return type |

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}

type UserUpdate = Partial<User>; // PATCH body
type PublicUser = Pick<User, "id" | "name">;
type UserWithoutEmail = Omit<User, "email">;

type Role = "admin" | "user";
type Permissions = Record<Role, string[]>;

function getUser() { return { id: "1", name: "A" } as User; }
type R = ReturnType<typeof getUser>; // User
\`\`\``,
      whyUse: "DRY types. Form partial updates. Public API shapes. Infer types from functions.",
      whenToUse: "**Partial** PATCH endpoints. **Pick/Omit** DTOs. **Record** lookup maps. **ReturnType** wrapper functions.",
      steps: [
        { title: "Partial update", body: "updateUser(id, { name: 'New' }) — only some fields." },
        { title: "Pick public fields", body: "Hide email from API response type." },
        { title: "Omit sensitive", body: "Omit<User, 'passwordHash'>" },
        { title: "Record map", body: "Record<string, boolean> for feature flags." },
        { title: "ReturnType", body: "Infer from existing function — don't duplicate." },
      ],
      example: `\`\`\`typescript
interface Product { id: string; name: string; price: number; stock: number }

function applyDiscount(p: Product, patch: Partial<Pick<Product, "price">>) {
  return { ...p, ...patch };
}
\`\`\``,
      realWorld: "Prisma generated utilities. React ComponentProps. API client generated types.",
      commonMistakes: `1. **Manual duplicate instead of Pick/Omit**
2. **Partial when Required needed**
3. **Nested Partial** — only top level optional`,
      tryIt: `Define Task with id, title, done. Create TaskUpdate = Partial<Omit<Task, 'id'>>. Function updateTask(id, patch).`,
      quiz: quiz5([
        q("Partial<User> makes all fields…", ["readonly", "optional", "deleted", "private"], 1),
        q("Pick<User, 'id' | 'name'> keeps…", ["Only id and name", "All except id", "Nothing", "CSS"], 0),
        q("Record<string, number> is…", ["Array", "Object with string keys and number values", "Function", "CSS class"], 1),
      ]),
    }
  ),
};
