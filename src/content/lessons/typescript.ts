import type { Lesson } from "@/lib/types";

export const typescriptLessons: Lesson[] = [
  {
    "slug": "why-typescript",
    "title": "Why TypeScript?",
    "track": "typescript",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 35,
    "summary": "TypeScript adds a type system on top of JavaScript so bugs surface while you type — not when users click. This lesson explains the full workflow, benefits, and when TypeScript is worth the investment.",
    "objectives": [
      "Explain the compile step from .ts to .js in plain language",
      "Describe a bug TypeScript catches that JavaScript misses at runtime",
      "List three real benefits beyond 'types are nice'",
      "Know when to adopt TypeScript vs stay on JavaScript"
    ],
    "whatIs": "### The core idea\n\n**JavaScript** runs in the browser. **TypeScript** is a **development-time layer** — you write `.ts`, tools check types, output is still `.js`.\n\n```\nYou write TypeScript  →  tsc / bundler checks types  →  JavaScript runs in browser\n```\n\nTypeScript **never runs directly** in Chrome. It is erased at compile time (types disappear).\n\n### Bug caught before runtime\n\n```typescript\n// JavaScript — silent until user clicks\nlet price = \"19.99\";\nprice = price + 5; // \"19.995\" — string concat!\n\n// TypeScript — red squiggle immediately\nlet typedPrice: number = 19.99;\n// typedPrice = \"19.99\"; // ERROR\ntypedPrice = typedPrice + 5; // 24.99 ✓\n```\n\n### Mental model\n\nThink of TypeScript as **spell-check for data shapes** — your editor knows what properties exist, what types functions expect, and what you forgot.",
    "whyUse": "- **Catch typos in property names** — user.nmae → error\n- **Autocomplete** — IDE suggests real API fields\n- **Refactor safety** — rename prop, see all breakages\n- **Team contracts** — types document what functions require\n- **Industry default** — React, Next.js, Node backends at scale",
    "whenToUse": "**Adopt TypeScript when:**\n- Team project or 10+ files\n- React / Next.js / Angular app\n- API boundaries you want documented\n- You are tired of undefined is not a function in production\n\n**Stay on JavaScript when:**\n- Tiny scripts, quick HTML demos\n- You are still learning JS fundamentals (first 40 DevLearn JS lessons)\n\n**This course order:** HTML → CSS → JavaScript → **TypeScript** → React",
    "steps": [
      {
        "title": "See the error live",
        "body": "Open Live Demo. Uncomment price = 'free' on typed number — Sandpack shows TS error."
      },
      {
        "title": "Read the error message",
        "body": "Type 'string' is not assignable to type 'number' — tells expected vs received."
      },
      {
        "title": "Trace compile flow",
        "body": "index.ts → bundler strips types → JS runs in preview."
      },
      {
        "title": "Compare JS version",
        "body": "Same bug in JS file — no error until runtime math breaks checkout."
      },
      {
        "title": "List your wins",
        "body": "Write 3 bugs TS would have caught in projects you've seen."
      }
    ],
    "example": "### Side-by-side\n\n```typescript\n// --- JavaScript mental model ---\nfunction calcTax(price, rate) {\n  return price * rate; // no warning if price is string\n}\ncalcTax(\"100\", 0.2); // NaN or wrong string behavior\n\n// --- TypeScript mental model ---\nfunction calcTaxTS(price: number, rate: number): number {\n  return price * rate;\n}\n// calcTaxTS(\"100\", 0.2); // ERROR at edit time\ncalcTaxTS(100, 0.2); // 20\n```\n\n**Return type annotation** `: number` documents output. Caller knows what to expect.",
    "realWorld": "Microsoft wrote TypeScript. VS Code is TS. Slack, Airbnb, Stripe migrated large JS codebases. Next.js defaults to TypeScript.",
    "commonMistakes": "1. **any everywhere** — turns off safety\n2. **Ignoring red errors** — ship broken types with @ts-ignore spam\n3. **Learning TS before JS** — you won't understand what types describe\n4. **Thinking TS makes code faster** — it's about correctness, not runtime speed\n5. **Expecting TS to validate API responses** — need Zod/runtime checks too",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Why TypeScript?.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "TypeScript types exist at…",
        "options": [
          "Runtime in browser",
          "Compile/edit time only",
          "Git push only",
          "DNS"
        ],
        "answer": 1
      },
      {
        "question": "TypeScript compiles to…",
        "options": [
          "Python",
          "JavaScript",
          "HTML",
          "Bytecode only"
        ],
        "answer": 1
      },
      {
        "question": "Main benefit for teams is…",
        "options": [
          "Faster CSS",
          "Catch bugs before runtime + shared contracts",
          "Replace React",
          "Database ORM"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// TypeScript catches this BEFORE you run the code\nlet price: number = 19.99;\nprice = price + 5;\nconsole.log(\"Total:\", price);\n\n// Uncomment below to see the error:\n// price = \"free\";"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "basic-types",
    "title": "Basic Types & Primitives",
    "track": "typescript",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 38,
    "summary": "TypeScript primitives mirror JavaScript values but let the compiler catch mistakes before runtime. This lesson covers string, number, boolean, arrays, tuples, any, unknown, and never — the vocabulary every TS file uses.",
    "objectives": [
      "Annotate variables with string, number, boolean",
      "Type arrays as T[] and tuples as fixed-length pairs",
      "Explain when to use unknown instead of any",
      "Use never for impossible cases and exhaustive checks"
    ],
    "whatIs": "### Primitives map to JavaScript\n\n| TS type | JS value | Example |\n|---------|----------|---------|\n| string | text | \"hello\" |\n| number | all numbers | 42, 3.14 |\n| boolean | true/false | true |\n| null | null | intentional empty |\n| undefined | undefined | missing |\n| any | anything | escape hatch — avoid |\n| unknown | anything | safe — narrow first |\n| never | impossible | errors, exhaustive switch |\n\n```typescript\nlet name: string = \"Alice\";\nlet age: number = 25;\nlet tags: string[] = [\"html\", \"css\"];\nlet pair: [string, number] = [\"age\", 25];\n\nlet data: unknown = getFromAPI();\nif (typeof data === \"string\") {\n  console.log(data.toUpperCase()); // narrowed\n}\n```\n\n**Tuple** = fixed length + fixed types per position — not just any array.",
    "whyUse": "Autocomplete, typo detection, refactor safety. API contracts. Self-documenting function signatures.",
    "whenToUse": "**Primitives** always annotate public APIs. **unknown** for untrusted JSON. **never** default case that should be unreachable.",
    "steps": [
      {
        "title": "Annotate three primitives",
        "body": "string, number, boolean variables in Live Demo."
      },
      {
        "title": "Array types",
        "body": "number[] vs Array<number> — same meaning."
      },
      {
        "title": "Tuple for pairs",
        "body": "[string, number] for label + value rows."
      },
      {
        "title": "unknown vs any",
        "body": "Try using unknown without narrow — error. Add typeof check — works."
      },
      {
        "title": "never in switch",
        "body": "Exhaustive check on union — default: never."
      }
    ],
    "example": "```typescript\nfunction formatUser(name: string, age: number, active: boolean): string {\n  return active ? name + \" (\" + age + \")\" : name + \" (inactive)\";\n}\n\ntype Result = [boolean, string];\nfunction validateEmail(email: string): Result {\n  const ok = email.includes(\"@\");\n  return [ok, ok ? \"Valid\" : \"Invalid email\"];\n}\n```",
    "realWorld": "Every React props interface uses these. API types from OpenAPI. Form field values.",
    "commonMistakes": "1. **any to silence errors** — defeats TypeScript\n2. **Capitalized String/Number** — wrapper types, almost never want\n3. **Forgetting null** — use string | null when empty possible\n4. **Tuple vs array** — [string, number] is not string[]",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Basic Types & Primitives.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "unknown is safer than any because…",
        "options": [
          "Faster",
          "Must narrow before use",
          "Only strings",
          "Runs in browser"
        ],
        "answer": 1
      },
      {
        "question": "[string, number] tuple means…",
        "options": [
          "Any length array",
          "Exactly 2 items: string then number",
          "Only strings",
          "Function type"
        ],
        "answer": 1
      },
      {
        "question": "never used for…",
        "options": [
          "Empty strings",
          "Impossible/unreachable cases",
          "null only",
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "let name: string = \"Alice\";\nlet age: number = 25;\nlet tags: string[] = [\"ts\", \"react\"];\nlet pair: [string, number] = [name, age];\n\nlet input: unknown = \"TypeScript\";\nif (typeof input === \"string\") {\n  console.log(input.toUpperCase());\n}\nconsole.log({ name, age, tags, pair });"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "interfaces",
    "title": "Interfaces",
    "track": "typescript",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 40,
    "summary": "Interfaces describe the shape of objects — props, API models, config. This lesson teaches optional properties, readonly, extending interfaces, and when interfaces beat inline types.",
    "objectives": [
      "Define interface with required and optional properties",
      "Use readonly and extend interfaces",
      "Type function parameters with interfaces",
      "Explain structural typing — shape matters not name"
    ],
    "whatIs": "### Interface = contract for object shape\n\n```typescript\ninterface User {\n  id: string;\n  name: string;\n  email?: string;      // optional\n  readonly createdAt: Date;\n}\n\nconst user: User = {\n  id: \"u1\",\n  name: \"Alice\",\n  createdAt: new Date(),\n};\n// user.createdAt = new Date(); // ERROR — readonly\n```\n\n### Extending\n\n```typescript\ninterface Admin extends User {\n  permissions: string[];\n}\n```\n\n### Structural typing\n\nTypeScript cares about **shape**, not class name:\n\n```typescript\ninterface Point { x: number; y: number; }\nconst p: Point = { x: 1, y: 2, z: 3 }; // ERROR — excess property z\n```",
    "whyUse": "- **Contracts** — everyone knows what fields an object has\n- **Extends** — reuse and combine shapes\n- **implements** — classes must follow the interface\n- **Merging** — declare same interface twice, fields combine (great for plugins)",
    "whenToUse": "**Use interface for:**\n- Object shapes (User, Product, API response)\n- Class contracts (class User implements Serializable)\n- Extending third-party types via merging\n\n**Prefer type alias when:** you need unions, mapped types, or primitives",
    "steps": [
      {
        "title": "Define User interface",
        "body": "Required id, name; optional phone."
      },
      {
        "title": "Function with User param",
        "body": "function greetUser(user: User) { ... }"
      },
      {
        "title": "Extend Admin",
        "body": "Admin has all User fields + role."
      },
      {
        "title": "readonly demo",
        "body": "Try mutating readonly field — error."
      },
      {
        "title": "Excess property check",
        "body": "Object literal with typo key — TS catches."
      }
    ],
    "example": "```typescript\ninterface Product {\n  sku: string;\n  name: string;\n  price: number;\n  inStock?: boolean;\n}\n\nfunction formatProduct(p: Product): string {\n  return p.name + \" — $\" + p.price.toFixed(2);\n}\n```",
    "realWorld": "React component props are almost always typed with interfaces: `interface ButtonProps { label: string; onClick: () => void }`",
    "commonMistakes": "1. **Optional ? on everything** — weak contract\n2. **any in interface fields** — defeats purpose\n3. **interface vs type bikeshedding** — both work for objects\n4. **Not exporting shared interfaces**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Interfaces.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "email?: string means…",
        "options": [
          "Required string",
          "Optional property",
          "Readonly",
          "Delete email"
        ],
        "answer": 1
      },
      {
        "question": "interface Admin extends User…",
        "options": [
          "Admin inherits User fields",
          "Deletes User",
          "CSS only",
          "Runtime inheritance"
        ],
        "answer": 0
      },
      {
        "question": "Structural typing checks…",
        "options": [
          "Class name",
          "Object shape",
          "File name",
          "Git branch"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "interface Book {\n  title: string;\n  author: string;\n  pages?: number;\n  readonly isbn: string;\n}\n\nconst book: Book = {\n  title: \"TypeScript Handbook\",\n  author: \"Microsoft\",\n  isbn: \"978-1234567890\",\n  pages: 400,\n};\n\n// book.isbn = \"x\"; // ERROR: readonly\nconsole.log(book);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "type-aliases",
    "title": "Type Aliases",
    "track": "typescript",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 32,
    "summary": "Type aliases let you name any type — primitives, unions, object shapes, or complex combinations — and reuse that name across your codebase. This lesson teaches when type beats interface and how aliases keep large projects readable.",
    "objectives": [
      "Define type aliases for primitives, unions, and object shapes",
      "Compose aliases with unions and intersections",
      "Explain when type aliases are required over interfaces",
      "Refactor inline types into named aliases for clarity"
    ],
    "whatIs": "### Type alias = named type expression\n\nA **type alias** assigns a name to any TypeScript type using the `type` keyword:\n\n```typescript\ntype UserId = string;\ntype Status = \"pending\" | \"active\" | \"banned\";\ntype Coordinates = { lat: number; lng: number };\n\ntype ApiUser = {\n  id: UserId;\n  name: string;\n  status: Status;\n  location?: Coordinates;\n};\n```\n\nUnlike interfaces (object-only), **type** can alias **anything**:\n\n| Can alias | Example |\n|-----------|---------|\n| Primitives | `type ID = string` |\n| Unions | `type Result = Ok | Err` |\n| Tuples | `type Pair = [string, number]` |\n| Functions | `type Handler = (e: Event) => void` |\n| Mapped types | `type ReadonlyUser = Readonly<User>` |\n\n### Mental model\n\nThink of a type alias as a **label on a sticky note** you attach to a type expression. The compiler expands the alias wherever you use the name — it is not a runtime value or class.",
    "whyUse": "- **Readable names** — UserId beats string scattered everywhere\n- **Single source of truth** — change Status union in one place\n- **Compose complex types** — unions, intersections, generics in one alias\n- **Required for unions** — interfaces cannot express string | number directly",
    "whenToUse": "**type** for unions, tuples, primitives, mapped/conditional types. **interface** for extendable object contracts (next lesson). **Alias** whenever the same shape appears 3+ times.",
    "steps": [
      {
        "title": "Primitive alias",
        "body": "type ProductId = string — use in Product interface fields."
      },
      {
        "title": "Literal union alias",
        "body": "type Theme = 'light' | 'dark' — autocomplete in switch."
      },
      {
        "title": "Object shape alias",
        "body": "type Point = { x: number; y: number } — reuse in multiple functions."
      },
      {
        "title": "Compose aliases",
        "body": "type LocatedUser = User & { coords: Coordinates } — intersection of named types."
      },
      {
        "title": "Refactor inline",
        "body": "Find string | number in codebase — extract type FlexibleId = string | number."
      }
    ],
    "example": "```typescript\ntype Money = number;\ntype Currency = \"USD\" | \"EUR\" | \"GBP\";\n\ntype Price = {\n  amount: Money;\n  currency: Currency;\n};\n\ntype LineItem = {\n  sku: string;\n  price: Price;\n  qty: number;\n};\n\nfunction lineTotal(item: LineItem): Money {\n  return item.price.amount * item.qty;\n}\n```\n\nNamed layers make checkout logic self-documenting.",
    "realWorld": "Redux action type unions. Design tokens (type Spacing = 4 | 8 | 16). API discriminated results. Prisma and generated client type names.",
    "commonMistakes": "1. **Duplicate aliases** — User and UserType with same shape\n2. **Over-aliasing primitives** — type Name = string adds little value alone\n3. **Exporting every alias** — keep internal helpers private\n4. **Confusing type with runtime const** — type is erased at compile time\n5. **Circular alias without care** — A = B & { x: A } can error",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Type Aliases.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "type Status = 'a' | 'b' creates…",
        "options": [
          "Runtime enum",
          "Named union type",
          "Interface only",
          "CSS class"
        ],
        "answer": 1
      },
      {
        "question": "Type aliases can name…",
        "options": [
          "Only objects",
          "Unions, tuples, functions, and more",
          "Only strings",
          "HTML elements"
        ],
        "answer": 1
      },
      {
        "question": "UserId = string improves code by…",
        "options": [
          "Making runtime faster",
          "Giving semantic meaning to string",
          "Deleting strings",
          "Replacing interfaces always"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type Result =\n  | { ok: true; data: string }\n  | { ok: false; error: string };\n\nfunction handle(result: Result) {\n  if (result.ok) {\n    console.log(\"Data:\", result.data);\n  } else {\n    console.error(\"Error:\", result.error);\n  }\n}\n\nhandle({ ok: true, data: \"Hello\" });\nhandle({ ok: false, error: \"Not found\" });"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "interfaces-vs-types",
    "title": "Interfaces vs Types",
    "track": "typescript",
    "level": "base",
    "order": 5,
    "estimatedMinutes": 34,
    "summary": "Interfaces and type aliases both describe object shapes, but they differ in extension, declaration merging, and expressiveness. This lesson gives a decision framework so you stop bikeshedding and pick the right tool.",
    "objectives": [
      "Compare interface extends vs type intersection for object extension",
      "Explain declaration merging on interfaces",
      "List types only expressible with type aliases",
      "Apply a team rule: interface for objects, type for everything else"
    ],
    "whatIs": "### Two ways to name object shapes\n\n```typescript\n// Interface\ninterface User {\n  id: string;\n  name: string;\n}\n\n// Type alias\ntype UserType = {\n  id: string;\n  name: string;\n};\n```\n\nFor plain objects, **both work almost identically** — structural typing checks shape, not keyword.\n\n### Key differences\n\n| Feature | interface | type |\n|---------|-----------|------|\n| Object shapes | Yes | Yes |\n| Unions / primitives | No | Yes |\n| extends | `extends` keyword | Intersection `&` |\n| Declaration merging | Yes (same name merges) | No — duplicate errors |\n| implements (class) | Natural fit | Works with `implements` |\n\n### Declaration merging (interfaces only)\n\n```typescript\ninterface Window {\n  myApp: { version: string };\n}\n// Merges with lib.dom.d.ts Window — useful for global augmentation\n```\n\n### When only type works\n\n```typescript\ntype ID = string | number;\ntype Handler = (data: string) => void;\ntype Result = Success | Failure;\n```\n\n**Mental model:** interface = **open, extendable object contract**. type = **flexible name for any type expression**.",
    "whyUse": "- **Consistency** — team picks one default, exceptions documented\n- **Avoid merge surprises** — types fail on duplicate names\n- **Expressiveness** — unions and tuples need type\n- **Library authoring** — interfaces merge for consumer augmentation",
    "whenToUse": "**interface** for public object APIs you expect to extend (React props, domain models). **type** for unions, utility compositions, function types, tuples. **Either** for internal one-off objects — pick one style per repo.",
    "steps": [
      {
        "title": "Write same shape both ways",
        "body": "User as interface and type — assign same object to both."
      },
      {
        "title": "Extend interface",
        "body": "interface Admin extends User { role: string }"
      },
      {
        "title": "Extend with intersection",
        "body": "type AdminType = UserType & { role: string }"
      },
      {
        "title": "Try union on interface",
        "body": "See error — use type for string | number."
      },
      {
        "title": "Team convention",
        "body": "Document: objects = interface, unions = type in CONTRIBUTING.md."
      }
    ],
    "example": "```typescript\ninterface BaseEntity {\n  id: string;\n  createdAt: Date;\n}\n\ninterface Post extends BaseEntity {\n  title: string;\n  body: string;\n}\n\ntype PostId = Post[\"id\"];\ntype PostUpdate = Partial<Pick<Post, \"title\" | \"body\">>;\ntype PostOrDraft = Post | { title: string; draft: true };\n```\n\nInterface for stable entities; type for derived and union variants.",
    "realWorld": "React community: interface for props. Utility-heavy codebases: type for mapped types. DefinitelyTyped uses interface merging for global augmentations.",
    "commonMistakes": "1. **Religious wars** — both are fine for objects\n2. **interface for unions** — syntax does not support it\n3. **Accidental declaration merge** — two interface Foo in same scope merge silently\n4. **type for everything** — loses clean extends for deep hierarchies\n5. **Mixing styles in one file** — confuses readers",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Interfaces vs Types.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "Declaration merging works on…",
        "options": [
          "type only",
          "interface only",
          "const variables",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "string | number must use…",
        "options": [
          "interface",
          "type alias",
          "class",
          "enum only"
        ],
        "answer": 1
      },
      {
        "question": "interface Admin extends User…",
        "options": [
          "Adds User fields to Admin",
          "Deletes User",
          "Runtime inheritance",
          "CSS module"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "interface User { name: string; age: number }\ntype Status = \"online\" | \"offline\" | \"away\";\n\nconst user: User = { name: \"Bob\", age: 30 };\nconst status: Status = \"online\";\nconsole.log(user, status);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "functions-types",
    "title": "Functions & Return Types",
    "track": "typescript",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 36,
    "summary": "Functions are first-class in TypeScript — you annotate parameters, return types, optional args, rest params, and overloads. This lesson covers every function typing pattern you will use in APIs, React handlers, and utilities.",
    "objectives": [
      "Annotate parameters and return types on named functions",
      "Type arrow functions and function type aliases",
      "Use optional, default, and rest parameters with types",
      "Write function overloads for multi-signature APIs"
    ],
    "whatIs": "### Annotating functions\n\n```typescript\nfunction add(a: number, b: number): number {\n  return a + b;\n}\n\nconst multiply = (a: number, b: number): number => a * b;\n```\n\n### Function type alias\n\n```typescript\ntype BinaryOp = (a: number, b: number) => number;\n\nconst subtract: BinaryOp = (a, b) => a - b;\n```\n\n### Optional, default, rest\n\n```typescript\nfunction greet(name: string, greeting?: string): string {\n  return (greeting ?? \"Hello\") + \", \" + name;\n}\n\nfunction sum(...nums: number[]): number {\n  return nums.reduce((a, b) => a + b, 0);\n}\n```\n\n### void vs undefined return\n\n| Return | Meaning |\n|--------|---------|\n| void | Function may return nothing — callers ignore result |\n| undefined | Must explicitly return undefined |\n| never | Never returns (throws or infinite loop) |\n\n### Overloads (advanced)\n\n```typescript\nfunction format(input: string): string;\nfunction format(input: number): string;\nfunction format(input: string | number): string {\n  return String(input);\n}\n```\n\n**Mental model:** parameters are **inputs contract**, return type is **output promise** to callers.",
    "whyUse": "- **Catch wrong arguments** at call site\n- **Document callbacks** — onClick, fetch handlers\n- **Higher-order functions** — map, filter with typed predicates\n- **Overload clarity** — different input → different output types",
    "whenToUse": "**Always** type public API functions. **Infer** return on trivial locals if obvious. **Overload** when one function name has genuinely different signatures (DOM APIs, parsers).",
    "steps": [
      {
        "title": "Named function types",
        "body": "Add param and return types to a calculator function."
      },
      {
        "title": "Function type alias",
        "body": "type Validator = (value: string) => boolean — assign implementation."
      },
      {
        "title": "Optional and rest",
        "body": "log(message: string, ...tags: string[])"
      },
      {
        "title": "void callback",
        "body": "type OnSave = (data: FormData) => void — no return used."
      },
      {
        "title": "Read overload error",
        "body": "Call overloaded function wrong — study error message."
      }
    ],
    "example": "```typescript\ntype SearchResult = { id: string; label: string };\ntype SearchFn = (query: string) => SearchResult[];\n\nfunction createSearcher(items: SearchResult[]): SearchFn {\n  return (query: string) =>\n    items.filter((i) =>\n      i.label.toLowerCase().includes(query.toLowerCase())\n    );\n}\n\nconst search = createSearcher([\n  { id: \"1\", label: \"TypeScript handbook\" },\n]);\n// search(\"type\") → filtered results, fully typed\n```",
    "realWorld": "React event handlers: (e: React.ChangeEvent<HTMLInputElement>) => void. Express middleware. Array methods with typed callbacks.",
    "commonMistakes": "1. **Implicit any params** — enable noImplicitAny\n2. **Wrong return type** — promises need Promise<T>\n3. **void vs returning value** — map callbacks must return T\n4. **Overload without implementation** — need single implementation signature\n5. **Typing every tiny arrow** — inference often enough inside components",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Functions & Return Types.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "(a: number, b: number): number annotates…",
        "options": [
          "Return type only",
          "Params and return",
          "CSS",
          "Import path"
        ],
        "answer": 1
      },
      {
        "question": "Rest param ...nums: number[] means…",
        "options": [
          "Zero numbers only",
          "Variable number of numbers",
          "String array",
          "Tuple of 2"
        ],
        "answer": 1
      },
      {
        "question": "Function type alias BinaryOp describes…",
        "options": [
          "A class",
          "Shape of callable function",
          "HTML element",
          "Enum"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "function divide(a: number, b: number): number | null {\n  if (b === 0) return null;\n  return a / b;\n}\n\nfunction greet(name: string, title?: string): string {\n  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;\n}\n\nconsole.log(divide(10, 2));\nconsole.log(divide(10, 0));\nconsole.log(greet(\"Alice\", \"Dr\"));"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "arrays-tuples",
    "title": "Arrays & Tuples",
    "track": "typescript",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 33,
    "summary": "Arrays hold homogeneous lists; tuples hold fixed positions with fixed types. This lesson teaches both syntaxes, readonly variants, and when tuples model real data better than arrays.",
    "objectives": [
      "Type arrays as T[] and Array<T> interchangeably",
      "Define tuples with fixed length and per-index types",
      "Use readonly arrays and tuples for immutable data",
      "Choose tuple vs array for pairs, rows, and API tuples"
    ],
    "whatIs": "### Array types\n\n```typescript\nconst tags: string[] = [\"ts\", \"js\"];\nconst scores: Array<number> = [90, 85];\nconst mixed: (string | number)[] = [1, \"two\", 3];\n```\n\n**Homogeneous** — any index has the same element type (or union).\n\n### Tuple types\n\n```typescript\ntype RGB = [number, number, number];\nconst red: RGB = [255, 0, 0];\n\ntype HttpResult = [status: number, body: string];\nconst ok: HttpResult = [200, '{\"ok\":true}'];\n```\n\n| | Array | Tuple |\n|---|-------|-------|\n| Length | Variable | Fixed (usually) |\n| Index types | Same T everywhere | Per-position types |\n| Use case | Lists, collections | Coords, pairs, CSV row |\n\n### Labeled tuple elements (TS 4.0+)\n\n```typescript\ntype Range = [start: number, end: number];\n```\n\n### Readonly\n\n```typescript\nconst frozen: readonly string[] = [\"a\", \"b\"];\ntype Point = readonly [number, number];\n```\n\n**Mental model:** array = **bag of same-shaped items**. tuple = **row with column schema**.",
    "whyUse": "- **Tuple** for React useState return [state, setState]\n- **CSV / DB rows** — [id, name, score]\n- **Coords** — [lat, lng] not number[] (loses position meaning)\n- **readonly** — prevent accidental mutation of config",
    "whenToUse": "**Reach for Arrays & Tuples when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "string[] vs Array<string>",
        "body": "Write both — identical to compiler."
      },
      {
        "title": "RGB tuple",
        "body": "[number, number, number] — reject [255, 0]."
      },
      {
        "title": "Union element array",
        "body": "(string | number)[] for mixed list."
      },
      {
        "title": "readonly tuple",
        "body": "Try pushing to readonly tuple — error."
      },
      {
        "title": "useState mental model",
        "body": "type StateHook<T> = [T, (v: T) => void] — tuple pattern."
      }
    ],
    "example": "```typescript\ntype CSVRow = [id: number, name: string, active: boolean];\n\nfunction parseRow(cells: string[]): CSVRow | null {\n  if (cells.length !== 3) return null;\n  const id = Number(cells[0]);\n  if (Number.isNaN(id)) return null;\n  return [id, cells[1], cells[2] === \"true\"];\n}\n\nconst row = parseRow([\"42\", \"Alice\", \"true\"]);\nif (row) {\n  const [id, name, active] = row;\n  console.log(id, name, active);\n}\n```",
    "realWorld": "React useState tuple. d3 scale domain/range pairs. Database driver row types. Python-style [error, data] Result tuples.",
    "commonMistakes": "1. **number[] for lat/lng** — use [number, number]\n2. **Tuple with wrong length** — [1, 2, 3] on [number, number] errors\n3. **Optional tuple elements** — prefer union or object for sparse rows\n4. **Confusing T[] with [T, T]** — second is exactly two items\n5. **Mutating readonly** — push/splice blocked intentionally",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for Arrays & Tuples.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "[string, number] tuple requires…",
        "options": [
          "Any length",
          "Exactly string then number",
          "Only numbers",
          "CSS grid"
        ],
        "answer": 1
      },
      {
        "question": "string[] means each element is…",
        "options": [
          "string or number",
          "string",
          "tuple",
          "never"
        ],
        "answer": 1
      },
      {
        "question": "readonly string[] prevents…",
        "options": [
          "Reading",
          "Mutating the array",
          "Compilation",
          "Imports"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type RGB = [number, number, number];\nconst red: RGB = [255, 0, 0];\nconst palette: RGB[] = [red, [0, 255, 0], [0, 0, 255]];\n\nconst entry: [string, number] = [\"Alice\", 25];\nconst [name, age] = entry;\nconsole.log(name, age, palette);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "union-intersection",
    "title": "Union & Intersection Types",
    "track": "typescript",
    "level": "intermediate",
    "order": 8,
    "estimatedMinutes": 40,
    "summary": "Union types mean 'A or B'. Intersection types mean 'A and B together'. This lesson teaches modeling real-world values that can be multiple shapes.",
    "objectives": [
      "Write union types with pipe string | number",
      "Narrow unions with typeof and in checks",
      "Combine object types with intersection &",
      "Model API results as success | error unions"
    ],
    "whatIs": "### Union — one of several types\n\n```typescript\ntype ID = string | number;\nlet id: ID = \"abc\";\nid = 42; // also OK\n\ntype Status = \"pending\" | \"done\" | \"failed\"; // literal union\n```\n\n### Narrowing required\n\n```typescript\nfunction printId(id: string | number) {\n  if (typeof id === \"string\") {\n    console.log(id.toUpperCase());\n  } else {\n    console.log(id.toFixed(0));\n  }\n}\n```\n\n### Intersection — combine shapes\n\n```typescript\ntype Named = { name: string };\ntype Aged = { age: number };\ntype Person = Named & Aged; // must have both\n\nconst bob: Person = { name: \"Bob\", age: 30 };\n```",
    "whyUse": "**Union & Intersection Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Union & Intersection Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "String | number",
        "body": "Function accepting both — narrow with typeof."
      },
      {
        "title": "Literal union",
        "body": "type Theme = 'light' | 'dark'"
      },
      {
        "title": "Intersection object",
        "body": "Named & Aged = Person."
      },
      {
        "title": "Discriminated union preview",
        "body": "{ kind: 'ok', data } | { kind: 'err', message }"
      },
      {
        "title": "Exhaustive switch",
        "body": "switch on status — never in default."
      }
    ],
    "example": "```typescript\ntype ApiResult =\n  | { ok: true; data: User }\n  | { ok: false; error: string };\n\nfunction handle(result: ApiResult) {\n  if (result.ok) {\n    console.log(result.data.name);\n  } else {\n    console.error(result.error);\n  }\n}\n```",
    "realWorld": "Fetch responses: `{ data: T } | { error: string }`. Redux actions are discriminated unions with a `type` field.",
    "commonMistakes": "1. **Using union without narrowing** — can't access specific fields\n2. **Too wide unions** — string | number | boolean | object unhelpful\n3. **Confusing & with &&** — & is type intersection",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Union & Intersection Types.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "string | number means…",
        "options": [
          "string and number at once",
          "Either string or number",
          "Neither",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "A & B intersection requires…",
        "options": [
          "Only A",
          "All properties of A and B",
          "No properties",
          "Runtime class"
        ],
        "answer": 1
      },
      {
        "question": "Narrow union with…",
        "options": [
          "typeof / in checks",
          "CSS only",
          "delete keyword",
          "import"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type ApiResponse =\n  | { status: \"ok\"; data: string }\n  | { status: \"error\"; message: string };\n\nfunction handle(res: ApiResponse) {\n  switch (res.status) {\n    case \"ok\": console.log(res.data); break;\n    case \"error\": console.error(res.message); break;\n  }\n}\n\nhandle({ status: \"ok\", data: \"Users loaded\" });\nhandle({ status: \"error\", message: \"404\" });"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "generics",
    "title": "Generics",
    "track": "typescript",
    "level": "intermediate",
    "order": 9,
    "estimatedMinutes": 45,
    "summary": "Generics let you write reusable functions and types that work with many types while staying type-safe. This lesson builds from identity function to API wrappers — the concept behind Array<T> and useState<T>.",
    "objectives": [
      "Write a generic function identity<T>(value: T)",
      "Explain why generics beat any for reusable code",
      "Use constraints extends to limit generic types",
      "Apply generics to interfaces and API response wrappers"
    ],
    "whatIs": "### Problem generics solve\n\n```typescript\nfunction identityAny(value: any): any {\n  return value;\n}\nconst n = identityAny(42);    // type any — lost safety\nconst s = identityAny(\"hi\");  // type any\n```\n\nYou want **one function** that works for all types **and** preserves the input type.\n\n```typescript\nfunction identity<T>(value: T): T {\n  return value;\n}\n\nconst num = identity(42);      // T inferred as number\nconst str = identity(\"hello\"); // T inferred as string\n```\n\n**`<T>`** is a **type parameter** — placeholder filled in per call.\n\n### Generic interface\n\n```typescript\ninterface ApiResponse<T> {\n  data: T;\n  status: number;\n}\n\nconst userRes: ApiResponse<{ id: string; name: string }> = {\n  data: { id: \"1\", name: \"Alice\" },\n  status: 200,\n};\n```\n\n### Constraint\n\n```typescript\nfunction getLength<T extends { length: number }>(item: T): number {\n  return item.length;\n}\ngetLength(\"hello\"); // OK\ngetLength(42);      // Error — number has no length\n```",
    "whyUse": "Array<T>, Promise<T>, useState<User | null>. Libraries (TanStack Query) built on generics. Reusable without sacrificing types.",
    "whenToUse": "**Generic** when same logic works on multiple types. **any** only at true boundaries (then narrow). **Concrete types** when only one shape exists.",
    "steps": [
      {
        "title": "identity<T>",
        "body": "Write and call with number and string — hover types in VS Code."
      },
      {
        "title": "Generic array wrapper",
        "body": "function first<T>(arr: T[]): T | undefined"
      },
      {
        "title": "ApiResponse<T>",
        "body": "Model fetch result once, reuse for User and Post types."
      },
      {
        "title": "extends constraint",
        "body": "T extends object — reject primitives where inappropriate."
      },
      {
        "title": "Connect to React",
        "body": "useState<Product[]>([]) — generic state hook."
      }
    ],
    "example": "```typescript\nasync function fetchJson<T>(url: string): Promise<T> {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  return res.json() as T;\n}\n\ntype User = { id: number; name: string };\n\n// const user = await fetchJson<User>(\"/api/user/1\");\n// user.name — typed!\n```\n\n**as T** is assertion — production code should validate (Zod lesson).",
    "realWorld": "React useState<T>. TanStack Query useQuery<T>. Express Request generics. Prisma generated types.",
    "commonMistakes": "1. **Generic overkill** on one-off functions\n2. **T extends any** — useless constraint\n3. **Too many type params** — T, U, V, W unreadable\n4. **Confusing generics with any**",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Generics.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "identity<T>(x: T): T preserves…",
        "options": [
          "Input type through return",
          "Only any",
          "CSS",
          "Runtime class"
        ],
        "answer": 0
      },
      {
        "question": "extends in generics…",
        "options": [
          "Limits what T can be",
          "Deletes T",
          "Runs at runtime",
          "HTML only"
        ],
        "answer": 0
      },
      {
        "question": "useState<User[]>([]) uses generics to…",
        "options": [
          "Type the state array",
          "Style CSS",
          "Fetch API",
          "Replace useEffect"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "function first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\ninterface ApiResponse<T> {\n  data: T;\n  status: number;\n}\n\nconst nums = first([1, 2, 3]);\nconst strs = first([\"a\", \"b\"]);\nconst res: ApiResponse<string[]> = { data: [\"x\"], status: 200 };\nconsole.log(nums, strs, res);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "control-flow-analysis",
    "title": "Control Flow Analysis",
    "track": "typescript",
    "level": "intermediate",
    "order": 10,
    "estimatedMinutes": 38,
    "summary": "Control flow analysis lets TypeScript narrow types as your code branches — if checks, switch, early returns, and throw. This lesson teaches how the compiler tracks types through your logic.",
    "objectives": [
      "Narrow unions with if, else, and early return",
      "Use switch with discriminated unions and never exhaustiveness",
      "Understand assignment narrowing and typeof guards",
      "Apply assertNever helper for compile-time exhaustiveness"
    ],
    "whatIs": "### Type narrowing through control flow\n\nWhen you branch, TypeScript **remembers** what type each variable has in each branch:\n\n```typescript\nfunction print(value: string | number) {\n  if (typeof value === \"string\") {\n    console.log(value.toUpperCase()); // string\n  } else {\n    console.log(value.toFixed(2));    // number\n  }\n}\n```\n\n### Discriminated union + switch\n\n```typescript\ntype Shape =\n  | { kind: \"circle\"; radius: number }\n  | { kind: \"rect\"; w: number; h: number };\n\nfunction area(s: Shape): number {\n  switch (s.kind) {\n    case \"circle\":\n      return Math.PI * s.radius ** 2;\n    case \"rect\":\n      return s.w * s.h;\n    default:\n      const _exhaustive: never = s;\n      return _exhaustive;\n  }\n}\n```\n\n### Narrowing triggers\n\n| Construct | Effect |\n|-----------|--------|\n| typeof / instanceof | Primitive or class narrow |\n| in operator | Property presence |\n| Equality === | Literal narrow |\n| Early return / throw | Removes type from rest of function |\n| Assignment | x = narrowable refines x |\n\n**Mental model:** compiler is a **flowchart follower** — each branch adds facts about types until the end of scope.",
    "whyUse": "- **No manual casts** after proper checks\n- **Exhaustive switches** — new union member breaks build\n- **Safer refactoring** — compiler proves all cases handled\n- **Readable code** — types follow business logic",
    "whenToUse": "**Reach for Control Flow Analysis when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "typeof branch",
        "body": "string | number — separate branches, hover types."
      },
      {
        "title": "Discriminated union",
        "body": "Add kind field — switch on kind."
      },
      {
        "title": "never exhaustiveness",
        "body": "Add new variant — default: never errors until case added."
      },
      {
        "title": "Early return narrow",
        "body": "if (!user) return; — user defined below."
      },
      {
        "title": "assertNever helper",
        "body": "function assertNever(x: never): never { throw new Error() }"
      }
    ],
    "example": "```typescript\ntype PaymentResult =\n  | { status: \"paid\"; receiptId: string }\n  | { status: \"failed\"; reason: string }\n  | { status: \"pending\" };\n\nfunction message(result: PaymentResult): string {\n  switch (result.status) {\n    case \"paid\":\n      return \"Receipt: \" + result.receiptId;\n    case \"failed\":\n      return \"Error: \" + result.reason;\n    case \"pending\":\n      return \"Processing…\";\n    default:\n      return assertNever(result);\n  }\n}\n\nfunction assertNever(x: never): never {\n  throw new Error(\"Unhandled: \" + JSON.stringify(x));\n}\n```",
    "realWorld": "Every API handler checks if response has error field. React checks if children is valid element. Form libraries narrow field values.",
    "commonMistakes": "1. **Access union field without narrow** — property may not exist\n2. **Forgetting default never** — new variant slips through silently\n3. **Truthy narrow on empty string** — 0 and \"\" are falsy traps\n4. **Narrowing lost in closure** — capture narrowed var carefully\n5. **as cast instead of branch** — skips real checks",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Control Flow Analysis by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Control Flow Analysis example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Control Flow Analysis: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Control Flow Analysis to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "After typeof x === 'string', x is…",
        "options": [
          "number",
          "string in that branch",
          "any",
          "never"
        ],
        "answer": 1
      },
      {
        "question": "never in switch default catches…",
        "options": [
          "CSS errors",
          "Unhandled union members",
          "Syntax only",
          "Imports"
        ],
        "answer": 1
      },
      {
        "question": "Early return if (!data) helps…",
        "options": [
          "Narrow data below",
          "Delete data",
          "Skip types",
          "Run CSS"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "function process(input: string | string[] | number): number {\n  if (typeof input === \"string\") return input.length;\n  if (Array.isArray(input)) return input.join(\"\").length;\n  return input * 2;\n}\n\nconsole.log(process(\"hello\"));\nconsole.log(process([\"a\", \"b\"]));\nconsole.log(process(21));\n\nconst cfg = { theme: \"dark\", lang: \"en\" } as const;\nconsole.log(cfg);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "type-guards",
    "title": "Type Guards & Narrowing",
    "track": "typescript",
    "level": "intermediate",
    "order": 11,
    "estimatedMinutes": 40,
    "summary": "Type guards narrow unknown or union types to a specific type inside a branch. This lesson teaches typeof, in, instanceof, and custom user-defined guards.",
    "objectives": [
      "Use typeof and Array.isArray as built-in guards",
      "Write custom guard with value is Type return",
      "Use assertion functions for validation",
      "Apply guards to API JSON before use"
    ],
    "whatIs": "### Built-in guards\n\n```typescript\nif (typeof x === \"string\") { /* x is string */ }\nif (Array.isArray(x)) { /* x is array */ }\nif (\"email\" in obj) { /* obj has email */ }\n```\n\n### Custom type guard\n\n```typescript\ninterface User { name: string; email: string }\n\nfunction isUser(value: unknown): value is User {\n  return (\n    typeof value === \"object\" &&\n    value !== null &&\n    \"name\" in value &&\n    \"email\" in value\n  );\n}\n\nfunction load(data: unknown) {\n  if (isUser(data)) {\n    console.log(data.email); // safe\n  }\n}\n```\n\n**value is User** tells TypeScript: when function returns true, value is User.",
    "whyUse": "**Type Guards & Narrowing** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Type Guards & Narrowing when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "typeof narrow",
        "body": "string | number function — separate branches."
      },
      {
        "title": "Array.isArray",
        "body": "Distinguish string from string[]."
      },
      {
        "title": "Write isUser",
        "body": "Custom guard on unknown."
      },
      {
        "title": "Use in if",
        "body": "if (isUser(data)) { data.name }"
      },
      {
        "title": "Zod preview",
        "body": "Runtime validators = production-grade guards."
      }
    ],
    "example": "```typescript\nfunction isStringArray(value: unknown): value is string[] {\n  return Array.isArray(value) && value.every(v => typeof v === \"string\");\n}\n\nfunction printTags(tags: unknown) {\n  if (!isStringArray(tags)) {\n    console.log(\"Invalid tags\");\n    return;\n  }\n  console.log(tags.join(\", \"));\n}\n```",
    "realWorld": "Zod and Yup validators act as runtime type guards. Custom guards validate API JSON before use.",
    "commonMistakes": "1. **Lying guard** — returns true for wrong shape\n2. **Forgetting is keyword** — return type must be value is Type\n3. **Cast with as instead of guard** — no runtime check",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate Type Guards & Narrowing.\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
    "quiz": [
      {
        "question": "Type guard return uses…",
        "options": [
          "value: Type",
          "value is Type",
          "Type<value>",
          "as Type"
        ],
        "answer": 1
      },
      {
        "question": "After isUser(data) true, data is…",
        "options": [
          "unknown",
          "User",
          "any forever",
          "null"
        ],
        "answer": 1
      },
      {
        "question": "Array.isArray is…",
        "options": [
          "CSS",
          "Built-in type guard",
          "React hook",
          "HTTP method"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "function isStringArray(value: unknown): value is string[] {\n  return Array.isArray(value) && value.every(v => typeof v === \"string\");\n}\n\nfunction print(value: unknown) {\n  if (isStringArray(value)) {\n    console.log(\"Strings:\", value.join(\", \"));\n  } else {\n    console.log(\"Not a string array\");\n  }\n}\n\nprint([\"a\", \"b\", \"c\"]);\nprint([1, 2, 3]);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "classes-typescript",
    "title": "Classes in TypeScript",
    "track": "typescript",
    "level": "intermediate",
    "order": 12,
    "estimatedMinutes": 36,
    "summary": "TypeScript classes add visibility modifiers, readonly, abstract classes, and interface implementation on top of JavaScript classes. This lesson covers OOP patterns and when classes are not the best choice in TS.",
    "objectives": [
      "Define classes with public, private, protected, and readonly",
      "Implement interfaces on classes for structural contracts",
      "Use abstract classes and methods for shared base behavior",
      "Compare class instances with plain object interfaces"
    ],
    "whatIs": "### Class with TypeScript features\n\n```typescript\ninterface Drawable {\n  draw(): void;\n}\n\nclass Circle implements Drawable {\n  readonly id: string;\n  #radius: number; // JS private field\n\n  constructor(radius: number) {\n    this.id = crypto.randomUUID();\n    this.#radius = radius;\n  }\n\n  draw(): void {\n    console.log(\"Circle r=\" + this.#radius);\n  }\n\n  get area(): number {\n    return Math.PI * this.#radius ** 2;\n  }\n}\n```\n\n### Visibility (compile-time)\n\n| Modifier | Meaning |\n|----------|---------|\n| public | Default — accessible everywhere |\n| private | Class body only (TS check, not runtime) |\n| protected | Class + subclasses |\n| readonly | Assign once (init or constructor) |\n| #field | Runtime private (ES2022) |\n\n### Abstract class\n\n```typescript\nabstract class Animal {\n  abstract speak(): string;\n  move() { return \"moving\"; }\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n```\n\n**Mental model:** class = **blueprint + behavior**. interface = **shape contract**. implements connects them structurally.",
    "whyUse": "- **Encapsulation** — hide internal state\n- **Domain models** — entities with methods (ORM classes)\n- **Framework patterns** — Angular services, NestJS controllers\n- **Abstract bases** — shared logic, forced overrides",
    "whenToUse": "**Classes** when behavior + state lifecycle matter. **Interfaces + functions** for most React/frontend data. **Abstract** when subclasses must implement hooks.",
    "steps": [
      {
        "title": "Basic class",
        "body": "Properties in constructor shorthand: constructor(public name: string)."
      },
      {
        "title": "implements interface",
        "body": "class UserService implements IUserService."
      },
      {
        "title": "readonly field",
        "body": "Try reassigning id — error."
      },
      {
        "title": "extends abstract",
        "body": "Subclass must implement abstract methods."
      },
      {
        "title": "Class vs interface",
        "body": "Prefer plain User interface for JSON from API."
      }
    ],
    "example": "```typescript\ninterface Repository<T> {\n  findById(id: string): T | undefined;\n  save(item: T): void;\n}\n\nclass InMemoryRepo<T extends { id: string }> implements Repository<T> {\n  private items = new Map<string, T>();\n\n  findById(id: string) {\n    return this.items.get(id);\n  }\n\n  save(item: T) {\n    this.items.set(item.id, item);\n  }\n}\n\nconst users = new InMemoryRepo<{ id: string; name: string }>();\nusers.save({ id: \"1\", name: \"Ada\" });\n```",
    "realWorld": "NestJS DI classes. Prisma client. Error class hierarchies. Game entity classes. React class components (legacy).",
    "commonMistakes": "1. **private vs #** — TS private is compile-only\n2. **Classes for DTOs** — plain interfaces suffice\n3. **Missing super()** in subclass constructor\n4. **this typing in callbacks** — bind or arrow methods\n5. **Over-OOP** — functional style often simpler in frontend",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Classes in TypeScript by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Classes in TypeScript example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Classes in TypeScript: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Classes in TypeScript to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "implements on class means…",
        "options": [
          "Class must match interface shape",
          "Runtime extends",
          "CSS only",
          "Delete interface"
        ],
        "answer": 0
      },
      {
        "question": "readonly property can be set…",
        "options": [
          "Anytime",
          "At initialization/constructor",
          "Never at all",
          "In CSS"
        ],
        "answer": 1
      },
      {
        "question": "abstract method requires…",
        "options": [
          "Concrete subclass implementation",
          "No subclasses",
          "interface keyword",
          "enum"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "class Product {\n  constructor(\n    public id: string,\n    public name: string,\n    public price: number\n  ) {}\n\n  getPriceWithTax(rate: number): number {\n    return this.price * (1 + rate);\n  }\n}\n\nconst laptop = new Product(\"1\", \"Laptop\", 999);\nconsole.log(laptop.getPriceWithTax(0.2));"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "utility-types",
    "title": "Utility Types",
    "track": "typescript",
    "level": "intermediate",
    "order": 13,
    "estimatedMinutes": 42,
    "summary": "Partial, Pick, Omit, Record, and ReturnType transform existing types without duplication. This lesson teaches the utilities you will use weekly in React and API code.",
    "objectives": [
      "Use Partial for optional update payloads",
      "Pick and Omit to select object keys",
      "Use Record for dictionary types",
      "Extract ReturnType from functions"
    ],
    "whatIs": "| Utility | Effect |\n|---------|--------|\n| Partial<T> | All properties optional |\n| Required<T> | All properties required |\n| Pick<T, K> | Only selected keys |\n| Omit<T, K> | Remove keys |\n| Record<K, V> | Object with keys K and values V |\n| ReturnType<F> | Function return type |\n\n```typescript\ninterface User {\n  id: string;\n  name: string;\n  email: string;\n}\n\ntype UserUpdate = Partial<User>; // PATCH body\ntype PublicUser = Pick<User, \"id\" | \"name\">;\ntype UserWithoutEmail = Omit<User, \"email\">;\n\ntype Role = \"admin\" | \"user\";\ntype Permissions = Record<Role, string[]>;\n\nfunction getUser() { return { id: \"1\", name: \"A\" } as User; }\ntype R = ReturnType<typeof getUser>; // User\n```",
    "whyUse": "**Utility Types** matters because real TypeScript static typing work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the TypeScript compiler and Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Utility Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Partial update",
        "body": "updateUser(id, { name: 'New' }) — only some fields."
      },
      {
        "title": "Pick public fields",
        "body": "Hide email from API response type."
      },
      {
        "title": "Omit sensitive",
        "body": "Omit<User, 'passwordHash'>"
      },
      {
        "title": "Record map",
        "body": "Record<string, boolean> for feature flags."
      },
      {
        "title": "ReturnType",
        "body": "Infer from existing function — don't duplicate."
      }
    ],
    "example": "```typescript\ninterface Product { id: string; name: string; price: number; stock: number }\n\nfunction applyDiscount(p: Product, patch: Partial<Pick<Product, \"price\">>) {\n  return { ...p, ...patch };\n}\n```",
    "realWorld": "Prisma generates utility types from your schema. React component libraries use Pick for optional prop subsets.",
    "commonMistakes": "1. **Manual duplicate instead of Pick/Omit**\n2. **Partial when Required needed**\n3. **Nested Partial** — only top level optional",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Utility Types.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "Partial<User> makes all fields…",
        "options": [
          "readonly",
          "optional",
          "deleted",
          "private"
        ],
        "answer": 1
      },
      {
        "question": "Pick<User, 'id' | 'name'> keeps…",
        "options": [
          "Only id and name",
          "All except id",
          "Nothing",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "Record<string, number> is…",
        "options": [
          "Array",
          "Object with string keys and number values",
          "Function",
          "CSS class"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "interface Product {\n  id: string;\n  name: string;\n  price: number;\n  cost: number;\n}\n\ntype UpdateProduct = Partial<Pick<Product, \"name\" | \"price\">>;\ntype PublicProduct = Omit<Product, \"cost\">;\n\nfunction update(id: string, data: UpdateProduct) {\n  console.log(\"Updating\", id, data);\n}\n\nconst pub: PublicProduct = { id: \"1\", name: \"Laptop\", price: 999 };\nupdate(\"1\", { price: 899 });\nconsole.log(pub);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "enums",
    "title": "Enums & Literal Types",
    "track": "typescript",
    "level": "intermediate",
    "order": 14,
    "estimatedMinutes": 32,
    "summary": "Enums name a set of related constants. TypeScript offers numeric, string, and const enums — each with tradeoffs. This lesson teaches when enums help and when literal unions are cleaner.",
    "objectives": [
      "Create string and numeric enums with auto-increment",
      "Compare enum vs union type for status values",
      "Explain const enum inlining at compile time",
      "Avoid enum pitfalls in tree-shaken bundles"
    ],
    "whatIs": "### String enum (recommended when using enums)\n\n```typescript\nenum OrderStatus {\n  Pending = \"PENDING\",\n  Shipped = \"SHIPPED\",\n  Delivered = \"DELIVERED\",\n}\n\nfunction isShipped(s: OrderStatus) {\n  return s === OrderStatus.Shipped;\n}\n```\n\n### Numeric enum (default)\n\n```typescript\nenum Direction {\n  Up,    // 0\n  Down,  // 1\n  Left,  // 2\n  Right, // 3\n}\n```\n\n### Union alternative (no runtime)\n\n```typescript\ntype OrderStatus = \"PENDING\" | \"SHIPPED\" | \"DELIVERED\";\nconst OrderStatus = {\n  Pending: \"PENDING\",\n  Shipped: \"SHIPPED\",\n  Delivered: \"DELIVERED\",\n} as const;\n```\n\n| Approach | Runtime object | Reverse map | Tree-shake |\n|----------|----------------|-------------|------------|\n| string enum | Yes | No | OK |\n| numeric enum | Yes | Yes (bidirectional) | Heavier |\n| const enum | Inlined | N/A | Best |\n| union + as const | Optional | No | Best |\n\n**Mental model:** enum = **named constants object + type**. Union = **type only** unless you add const object.",
    "whyUse": "- **Autocomplete** — OrderStatus.Pending in IDE\n- **Refactor** — rename enum member\n- **Numeric legacy** — interop with C-style APIs\n- **const enum** — zero runtime cost for flags",
    "whenToUse": "**String enum** when team likes enum syntax. **Union + as const** for modern tree-shaken apps (many teams prefer this). **Avoid numeric** unless you need reverse mapping.",
    "steps": [
      {
        "title": "String enum",
        "body": "Define 3 status values — compare to string literal."
      },
      {
        "title": "Numeric enum",
        "body": "Log Direction.Up — see 0."
      },
      {
        "title": "Union alternative",
        "body": "Rewrite as type + as const object."
      },
      {
        "title": "const enum",
        "body": "const enum Flag { A, B } — inlined in output."
      },
      {
        "title": "Pick team style",
        "body": "Document enum vs union in style guide."
      }
    ],
    "example": "```typescript\n// Preferred modern pattern (no enum keyword)\nexport const HttpMethod = {\n  Get: \"GET\",\n  Post: \"POST\",\n  Put: \"PUT\",\n} as const;\n\nexport type HttpMethod = (typeof HttpMethod)[keyof typeof HttpMethod];\n\nfunction request(method: HttpMethod, url: string) {\n  return fetch(url, { method });\n}\n\nrequest(HttpMethod.Get, \"/api/users\");\n// request(\"DELETE\", url); // error if not in union\n```",
    "realWorld": "Legacy Angular codebases use enums heavily. GraphQL codegen enums. Some Java/C# teams expect enum keyword.",
    "commonMistakes": "1. **Numeric enum surprises** — auto numbers, reverse mapping bloat\n2. **const enum + isolatedModules** — bundler issues\n3. **enum vs union religious war** — pick one per repo\n4. **Mixing string and number members** — confusing\n5. **Importing enum as value and type** — learn both usages",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Enums & Literal Types.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "String enum members are…",
        "options": [
          "Always numbers",
          "String values you assign",
          "CSS classes",
          "Interfaces"
        ],
        "answer": 1
      },
      {
        "question": "type + as const vs enum…",
        "options": [
          "Union often has no runtime enum object",
          "Identical runtime always",
          "enum is type-only",
          "Neither works"
        ],
        "answer": 0
      },
      {
        "question": "const enum is…",
        "options": [
          "Inlined at compile time",
          "Runtime database",
          "CSS module",
          "React hook"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type Theme = \"light\" | \"dark\" | \"system\";\n\nfunction applyTheme(theme: Theme): void {\n  console.log(\"Applying theme:\", theme);\n}\n\napplyTheme(\"dark\");\n// applyTheme(\"blue\"); // ERROR"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "mapped-conditional-types",
    "title": "Mapped & Conditional Types",
    "track": "typescript",
    "level": "advanced",
    "order": 15,
    "estimatedMinutes": 45,
    "summary": "Mapped types transform every property of a type; conditional types pick types based on logic. Together they power utilities like Partial, Pick, and advanced API typing patterns.",
    "objectives": [
      "Write mapped types with keyof and in keyof T",
      "Use conditional types with extends and infer",
      "Combine mapped and conditional for utility types",
      "Read built-in utility types as templates to customize"
    ],
    "whatIs": "### Mapped types\n\nTransform each property of a type:\n\n```typescript\ntype ReadonlyFields<T> = {\n  readonly [K in keyof T]: T[K];\n};\n\ntype OptionalFields<T> = {\n  [K in keyof T]?: T[K];\n};\n\ntype User = { id: string; name: string };\ntype ReadonlyUser = ReadonlyFields<User>;\n// { readonly id: string; readonly name: string }\n```\n\n### Key remapping (as clause)\n\n```typescript\ntype Getters<T> = {\n  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];\n};\n```\n\n### Conditional types\n\n```typescript\ntype IsString<T> = T extends string ? true : false;\n\ntype ExtractId<T> = T extends { id: infer U } ? U : never;\n\ntype Flatten<T> = T extends Array<infer Item> ? Item : T;\n```\n\n| Pattern | Meaning |\n|---------|---------|\n| [K in keyof T] | Loop each key |\n| T extends U ? X : Y | If T assignable to U, X else Y |\n| infer U | Extract type from pattern |\n\n**Mental model:** mapped = **for each key, produce a type**. conditional = **if-type-then-type else-type** — logic at the type level.",
    "whyUse": "- **DRY utilities** — don't hand-copy Partial\n- **API transforms** — all fields nullable for PATCH\n- **infer** — extract return types, promise unwrap\n- **Library authoring** — TanStack, Prisma patterns",
    "whenToUse": "**Reach for Mapped & Conditional Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Manual Partial",
        "body": "[K in keyof T]?: T[K] — compare to built-in Partial."
      },
      {
        "title": "Conditional extract",
        "body": "Unwrap Promise<T> with infer."
      },
      {
        "title": "Combine both",
        "body": "Nullable<T> = { [K in keyof T]: T[K] | null }."
      },
      {
        "title": "Read Pick source",
        "body": "Study lib.es5.d.ts utility definitions."
      },
      {
        "title": "Key remapping",
        "body": "Prefix keys with get for getter type."
      }
    ],
    "example": "```typescript\ntype ApiModel = {\n  id: string;\n  createdAt: Date;\n  updatedAt: Date;\n};\n\ntype ClientModel<T> = {\n  [K in keyof T as K extends \"createdAt\" | \"updatedAt\" ? never : K]: T[K];\n};\n\ntype UserClient = ClientModel<ApiModel>;\n// { id: string } — dates stripped for client DTO\n\ntype UnwrapPromise<T> = T extends Promise<infer V> ? V : T;\ntype R = UnwrapPromise<Promise<User>>; // User\n```",
    "realWorld": "TypeScript's built-in Partial, Required, Pick are all mapped types. Libraries like tRPC and Zod use conditional types heavily.",
    "commonMistakes": "1. **Distributive conditional surprise** — T extends X over union distributes\n2. **any in conditional** — short-circuits to true branch\n3. **Over-complex types** — unreadable error messages\n4. **Forgetting never in key remap** — filter keys incorrectly\n5. **Reinventing built-ins** — use Omit before custom map",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Manipulate arrays for Mapped & Conditional Types.\n\n**Part A — Create** — Start with array of 4 items. Log length and first/last.\n\n**Part B — Transform** — Use `.map` and `.filter` — do not mutate original. Log both results.\n\n**Part C — Reduce** — Use `.reduce` to compute a single summary (sum, count, or concat).\n\n**Done when:** Original array unchanged; map/filter/reduce outputs correct.",
    "quiz": [
      {
        "question": "[K in keyof T] is…",
        "options": [
          "Mapped type over keys",
          "Runtime loop",
          "CSS grid",
          "Import map"
        ],
        "answer": 0
      },
      {
        "question": "T extends U ? X : Y is…",
        "options": [
          "Conditional type",
          "Runtime if",
          "Interface",
          "Enum"
        ],
        "answer": 0
      },
      {
        "question": "infer in conditional types…",
        "options": [
          "Extracts a type from pattern",
          "Runs at runtime",
          "Deletes types",
          "CSS only"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "interface User { id: string; name: string; age: number }\n\ntype Stringify<T> = { [K in keyof T]: string };\ntype StringUser = Stringify<User>;\n\nconst demo: StringUser = { id: \"1\", name: \"Alice\", age: \"25\" };\nconsole.log(demo);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "decorators",
    "title": "Decorators",
    "track": "typescript",
    "level": "advanced",
    "order": 16,
    "estimatedMinutes": 36,
    "summary": "Decorators attach metadata and wrap classes, methods, and properties — used heavily in Angular and NestJS. This lesson covers the TC39 decorator proposal, experimental TS flags, and modern decorator stages.",
    "objectives": [
      "Enable decorator support in tsconfig experimentalDecorators",
      "Apply class and method decorators with metadata",
      "Distinguish legacy vs TC39 standard decorators",
      "Know when decorators add value vs plain functions"
    ],
    "whatIs": "### What decorators do\n\n**Decorators** are functions applied to classes, methods, accessors, properties, or parameters:\n\n```typescript\nfunction logged(target: any, context: ClassMethodDecoratorContext) {\n  return function (this: unknown, ...args: unknown[]) {\n    console.log(\"Calling\", context.name, args);\n    return target.apply(this, args);\n  };\n}\n\nclass Greeter {\n  @logged\n  greet(name: string) {\n    return \"Hello, \" + name;\n  }\n}\n```\n\n### Legacy (experimental) vs standard\n\n| | Legacy | Standard (TS 5.0+) |\n|---|--------|---------------------|\n| Flag | experimentalDecorators | decorators (stage 3) |\n| Signature | target, key, descriptor | (value, context) |\n| Frameworks | Angular old, NestJS | Migrating |\n\n### Class decorator\n\n```typescript\nfunction sealed(constructor: Function) {\n  Object.seal(constructor);\n  Object.seal(constructor.prototype);\n}\n\n@sealed\nclass BugReport {\n  type = \"bug\";\n  title: string;\n  constructor(t: string) { this.title = t; }\n}\n```\n\n**Mental model:** decorator = **wrapper sticker** applied at class definition time — transforms or annotates what gets defined.",
    "whyUse": "- **Dependency injection** — NestJS @Injectable()\n- **Routing** — @Controller(), @Get()\n- **Validation** — class-validator decorators\n- **Cross-cutting** — logging, timing, auth guards",
    "whenToUse": "**Angular/NestJS** — framework requires them. **Plain React** — rarely need decorators; hooks and HOCs replace. **New TS** — prefer standard decorator proposal when framework supports.",
    "steps": [
      {
        "title": "Enable in tsconfig",
        "body": "experimentalDecorators and emitDecoratorMetadata if needed."
      },
      {
        "title": "Method decorator",
        "body": "Log arguments on method call."
      },
      {
        "title": "Read NestJS example",
        "body": "@Controller @Get patterns — metadata driven."
      },
      {
        "title": "Legacy vs standard",
        "body": "Compare signatures in TS handbook."
      },
      {
        "title": "Alternative without decorator",
        "body": "Higher-order function wrapMethod(fn)."
      }
    ],
    "example": "```typescript\n// Simple timing decorator (conceptual standard style)\nfunction timed<This, Args extends unknown[], Return>(\n  original: (this: This, ...args: Args) => Return,\n  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>\n) {\n  const name = String(context.name);\n  function replacement(this: This, ...args: Args): Return {\n    const start = performance.now();\n    const result = original.apply(this, args);\n    console.log(name + \" took \" + (performance.now() - start) + \"ms\");\n    return result;\n  }\n  return replacement;\n}\n\nclass DataService {\n  @timed\n  load() {\n    return [1, 2, 3];\n  }\n}\n```",
    "realWorld": "Every Angular component uses @Component. NestJS routes use @Get, @Post, @Body decorators.",
    "commonMistakes": "1. **Wrong tsconfig flags** — decorators silently ignored\n2. **Mixing legacy and standard** — incompatible signatures\n3. **Decorators in React** — unconventional, avoid unless required\n4. **Order matters** — multiple decorators compose bottom-up\n5. **Runtime metadata cost** — reflect-metadata dependency",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Decorators by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Decorators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Decorators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Decorators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Decorators attach to…",
        "options": [
          "Classes, methods, properties",
          "CSS files only",
          "package.json",
          "Git config"
        ],
        "answer": 0
      },
      {
        "question": "NestJS uses decorators for…",
        "options": [
          "Routing and DI metadata",
          "CSS modules",
          "HTML parsing",
          "DNS"
        ],
        "answer": 0
      },
      {
        "question": "experimentalDecorators enables…",
        "options": [
          "Legacy decorator syntax in TS",
          "Runtime types",
          "CSS nesting",
          "JSON imports only"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// Decorators need special tsconfig — concept shown here\n// @Component, @Injectable, @Input are Angular decorators\n// @Controller, @Get are NestJS decorators\n\ninterface ComponentConfig {\n  selector: string;\n  template: string;\n}\n\nfunction describeComponent(config: ComponentConfig) {\n  console.log(\"Would register component:\", config.selector);\n}\n\ndescribeComponent({ selector: \"app-root\", template: \"<h1>Hello</h1>\" });"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "strict-mode",
    "title": "Strict Mode & tsconfig",
    "track": "typescript",
    "level": "advanced",
    "order": 17,
    "estimatedMinutes": 40,
    "summary": "strict mode in tsconfig enables a family of checks that catch null, implicit any, and unsafe assumptions. This lesson explains each strict flag and how to adopt strictness incrementally.",
    "objectives": [
      "List flags enabled by strict: true",
      "Explain strictNullChecks and noImplicitAny impact",
      "Adopt additional strict flags like noUncheckedIndexedAccess",
      "Fix strict errors without resorting to any or @ts-ignore"
    ],
    "whatIs": "### strict: true bundle\n\nTurning on **strict** enables:\n\n| Flag | What it catches |\n|------|-----------------|\n| strictNullChecks | null/undefined not assignable to T |\n| noImplicitAny | Implicit any errors |\n| strictFunctionTypes | Safer function param checking |\n| strictBindCallApply | Typed bind/call/apply |\n| strictPropertyInitialization | Class fields must be initialized |\n| noImplicitThis | this with unclear type |\n| alwaysStrict | emit \"use strict\" |\n\n```typescript\n// strictNullChecks\nfunction len(s: string) { return s.length; }\nlen(null); // ERROR\n\nlet name: string | undefined;\nlen(name); // ERROR until narrowed\n\n// noImplicitAny\nfunction add(a, b) { return a + b; } // ERROR: params implicit any\n```\n\n### Extra strict (optional)\n\n```json\n{\n  \"noUncheckedIndexedAccess\": true,\n  \"noImplicitReturns\": true,\n  \"exactOptionalPropertyTypes\": true\n}\n```\n\n**Mental model:** strict = **safety harness** — more ropes, fewer falls. Each flag closes a hole JavaScript leaves open.",
    "whyUse": "- **Fewer production null errors** — billion-dollar bug class\n- **No mystery any** — params must be typed\n- **Safer arrays** — index access may be undefined\n- **Industry baseline** — new repos start strict",
    "whenToUse": "**Reach for Strict Mode & tsconfig when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Enable strict",
        "body": "strict: true — count new errors."
      },
      {
        "title": "Fix null checks",
        "body": "Add | undefined and narrow before use."
      },
      {
        "title": "Type implicit any params",
        "body": "Add annotations to legacy functions."
      },
      {
        "title": "noUncheckedIndexedAccess",
        "body": "arr[i] is T | undefined — handle both."
      },
      {
        "title": "Ban @ts-ignore",
        "body": "Use @ts-expect-error with comment and ticket."
      }
    ],
    "example": "```typescript\n// Before strictNullChecks — footgun\nfunction getUser(id: string) {\n  const users: Record<string, { name: string }> = {};\n  return users[id].name; // runtime undefined.name\n}\n\n// After — explicit handling\nfunction getUserName(id: string): string | undefined {\n  const users: Record<string, { name: string }> = {};\n  const user = users[id];\n  return user?.name;\n}\n```",
    "realWorld": "Every serious OSS TS project. strictNullChecks migration stories at Microsoft, Slack. noUncheckedIndexedAccess in strictest configs.",
    "commonMistakes": "1. **! non-null assertion abuse** — user!.name without proof\n2. **as any to pass CI** — defeats strict\n3. **strict: false in new projects** — technical debt day one\n4. **Ignoring undefined from arr[i]** — with noUncheckedIndexedAccess\n5. **@ts-ignore instead of fix** — debt accumulates",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Strict Mode & tsconfig by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Strict Mode & tsconfig example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Strict Mode & tsconfig: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Strict Mode & tsconfig to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "strictNullChecks prevents…",
        "options": [
          "Assigning null to string without union",
          "CSS errors",
          "Imports",
          "JSON parse"
        ],
        "answer": 0
      },
      {
        "question": "noImplicitAny errors on…",
        "options": [
          "Parameters without types",
          "Comments",
          "CSS",
          "Filenames"
        ],
        "answer": 0
      },
      {
        "question": "noUncheckedIndexedAccess makes arr[i]…",
        "options": [
          "T | undefined",
          "always T",
          "never",
          "any"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// With strictNullChecks, this would error:\nlet name: string = \"Alice\";\n// name = null; // ERROR under strict null checks\n\nlet maybe: string | null = null;\nif (maybe !== null) {\n  console.log(maybe.toUpperCase());\n}\nconsole.log(\"Strict mode protects you!\");"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "ts-with-frameworks",
    "title": "TypeScript with React & Node",
    "track": "typescript",
    "level": "advanced",
    "order": 18,
    "estimatedMinutes": 38,
    "summary": "React, Next.js, Node, and other frameworks each have TypeScript conventions — props, server components, env types, and generated clients. This lesson maps framework-specific typing patterns.",
    "objectives": [
      "Type React components with props interfaces and children",
      "Use Next.js typed routes, metadata, and server actions",
      "Type Express/Fastify handlers and middleware",
      "Leverage framework CLIs that ship tsconfig and types"
    ],
    "whatIs": "### React + TypeScript\n\n```typescript\ninterface ButtonProps {\n  label: string;\n  onClick: () => void;\n  disabled?: boolean;\n  children?: React.ReactNode;\n}\n\nfunction Button({ label, onClick, disabled = false }: ButtonProps) {\n  return (\n    <button disabled={disabled} onClick={onClick}>\n      {label}\n    </button>\n  );\n}\n```\n\n### Next.js App Router\n\n```typescript\n// app/blog/[slug]/page.tsx\ninterface PageProps {\n  params: Promise<{ slug: string }>;\n}\n\nexport default async function Page({ params }: PageProps) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```\n\n### Node / Express\n\n```typescript\nimport { Request, Response } from \"express\";\n\napp.get(\"/api/users/:id\", (req: Request<{ id: string }>, res: Response) => {\n  res.json({ id: req.params.id });\n});\n```\n\n| Framework | Key types |\n|-----------|-----------|\n| React | Props, ReactNode, events |\n| Next.js | PageProps, Metadata, Route handlers |\n| Node | @types/node, Request/Response |\n| Prisma | Generated Client types |\n\n**Mental model:** framework = **opinionated file layout** + **typed hooks** — learn the framework's generic entry points first.",
    "whyUse": "- **Props autocomplete** in JSX\n- **Server/client boundaries** typed in Next\n- **API routes** — params and body typed\n- **ORM codegen** — database models match TS",
    "whenToUse": "**Reach for TypeScript with React & Node when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "React props interface",
        "body": "ButtonProps with optional disabled."
      },
      {
        "title": "Event typing",
        "body": "ChangeEvent<HTMLInputElement> on input onChange."
      },
      {
        "title": "Next page props",
        "body": "params and searchParams types per docs version."
      },
      {
        "title": "API route handler",
        "body": "NextRequest, NextResponse or Express req/res."
      },
      {
        "title": "Env typing",
        "body": "Augment ProcessEnv in env.d.ts."
      }
    ],
    "example": "```typescript\n// Custom hook with generics\nfunction useLocalStorage<T>(key: string, initial: T) {\n  const [value, setValue] = useState<T>(() => {\n    const raw = localStorage.getItem(key);\n    return raw ? (JSON.parse(raw) as T) : initial;\n  });\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n  return [value, setValue] as const;\n}\n\nconst [theme, setTheme] = useLocalStorage<\"light\" | \"dark\">(\"theme\", \"light\");\n```",
    "realWorld": "create-next-app --typescript. Vite react-ts template. NestJS fully typed. Supabase generated Database type.",
    "commonMistakes": "1. **React.FC overuse** — explicit props often clearer\n2. **Wrong event type** — MouseEvent vs ChangeEvent\n3. **Ignoring framework breaking changes** — Next params Promise in v15\n4. **any for children** — use React.ReactNode\n5. **Skipping codegen** — hand-writing Prisma types",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Query and update the DOM for TypeScript with React & Node.\n\n**Part A — Select** — Use querySelector/querySelectorAll on 2+ elements. Log NodeList length.\n\n**Part B — Mutate** — Change textContent or classList on button click.\n\n**Part C — Create** — document.createElement + appendChild a new list item.\n\n**Done when:** UI updates on interaction; no null reference errors.",
    "quiz": [
      {
        "question": "React component props typically use…",
        "options": [
          "interface or type for props",
          "enum only",
          "CSS module",
          "global var"
        ],
        "answer": 0
      },
      {
        "question": "Next.js page components receive…",
        "options": [
          "Typed params/searchParams per version docs",
          "No types ever",
          "Only CSS",
          "SQL queries"
        ],
        "answer": 0
      },
      {
        "question": "Prisma generates…",
        "options": [
          "Typed client from schema",
          "CSS files",
          "HTML only",
          "Git config"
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
      "/App.js": "interface CardProps {\n  title: string;\n  description: string;\n  imageUrl?: string;\n}\n\nfunction Card({ title, description, imageUrl }: CardProps) {\n  return (\n    <div style={{ border: \"1px solid #ccc\", borderRadius: 8, padding: 16, maxWidth: 300 }}>\n      {imageUrl && <img src={imageUrl} alt={title} style={{ width: \"100%\", borderRadius: 4 }} />}\n      <h2>{title}</h2>\n      <p>{description}</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <Card\n      title=\"TypeScript + React\"\n      description=\"Typed props give you autocomplete and safety.\"\n    />\n  );\n}"
    },
    "sandpackTemplate": "react"
  },
  {
    "slug": "ts-setup-configuration",
    "title": "TypeScript Setup & Configuration",
    "track": "typescript",
    "level": "base",
    "order": 19,
    "estimatedMinutes": 38,
    "summary": "A tsconfig.json controls how TypeScript compiles and how strict the checker behaves. This lesson walks through init, key compiler options, project references, and integrating with Vite or Next.js.",
    "objectives": [
      "Create and read a tsconfig.json with tsc --init",
      "Explain target, module, strict, and paths options",
      "Configure include/exclude for src and build output",
      "Align TypeScript with bundler (Vite, Next) settings"
    ],
    "whatIs": "### tsconfig.json — project control center\n\n```json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"strict\": true,\n    \"jsx\": \"react-jsx\",\n    \"outDir\": \"dist\",\n    \"rootDir\": \"src\",\n    \"skipLibCheck\": true,\n    \"esModuleInterop\": true,\n    \"paths\": {\n      \"@/*\": [\"./src/*\"]\n    }\n  },\n  \"include\": [\"src\"],\n  \"exclude\": [\"node_modules\", \"dist\"]\n}\n```\n\n### Key options explained\n\n| Option | Purpose |\n|--------|---------|\n| target | JS version output (ES2020, ES2022) |\n| module | import/export format (ESNext, CommonJS) |\n| strict | Enables strict family (noImplicitAny, etc.) |\n| moduleResolution | How imports resolve (node, bundler) |\n| paths | Import aliases (@/components) |\n| noEmit | Typecheck only — bundler emits JS |\n\n### Workflow\n\n```bash\nnpx tsc --init\nnpx tsc --noEmit   # CI typecheck\n```\n\n**Mental model:** tsconfig is **rules of the game** — same code passes or fails based on these flags. Framework CLIs generate opinionated defaults.",
    "whyUse": "- **strict: true** — industry baseline\n- **paths** — clean imports in monorepos\n- **noEmit** — Vite/Next bundle, tsc only checks\n- **include/exclude** — faster checks, skip junk",
    "whenToUse": "**Reach for TypeScript Setup & Configuration when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Run tsc --init",
        "body": "Inspect generated tsconfig — 100+ options commented."
      },
      {
        "title": "Enable strict",
        "body": "strict: true — fix new errors one by one."
      },
      {
        "title": "Set paths alias",
        "body": "@/* → ./src/* — match bundler config."
      },
      {
        "title": "noEmit with Vite",
        "body": "Bundler transpiles; tsc validates types only."
      },
      {
        "title": "CI script",
        "body": "Add \"typecheck\": \"tsc --noEmit\" to package.json."
      }
    ],
    "example": "```json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"lib\": [\"ES2022\", \"DOM\", \"DOM.Iterable\"],\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"strict\": true,\n    \"noUncheckedIndexedAccess\": true,\n    \"jsx\": \"react-jsx\",\n    \"baseUrl\": \".\",\n    \"paths\": { \"@/*\": [\"src/*\"] }\n  },\n  \"include\": [\"src/**/*.ts\", \"src/**/*.tsx\"],\n  \"exclude\": [\"node_modules\"]\n}\n```\n\nnoUncheckedIndexedAccess catches arr[i] possibly undefined — stricter arrays.",
    "realWorld": "Next.js tsconfig.json extends @tsconfig/next. Vite + vue-tsc or tsc -b. VS Code uses workspace tsconfig for diagnostics.",
    "commonMistakes": "1. **strict: false** — hides real bugs\n2. **Wrong moduleResolution** — can't resolve imports\n3. **paths without bundler alias** — tsc OK, Vite fails\n4. **Including node_modules** — slow, noisy errors\n5. **target too old** — missing modern JS features",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for TypeScript Setup & Configuration.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "strict: true enables…",
        "options": [
          "Stricter type checking family",
          "Faster CSS",
          "Runtime validation",
          "Git hooks only"
        ],
        "answer": 0
      },
      {
        "question": "noEmit means tsc…",
        "options": [
          "Only typechecks, no JS output",
          "Deletes src",
          "Runs tests",
          "Deploys app"
        ],
        "answer": 0
      },
      {
        "question": "paths in tsconfig maps…",
        "options": [
          "Import aliases to folders",
          "HTTP routes",
          "CSS files",
          "Git branches"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// This simulates what tsc compiles to JS\nconst greeting: string = \"TypeScript setup works!\";\nconst version: number = 5;\nconsole.log(greeting, \"v\" + version);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "structural-typing",
    "title": "Structural Typing",
    "track": "typescript",
    "level": "base",
    "order": 20,
    "estimatedMinutes": 35,
    "summary": "TypeScript uses structural typing: if it looks like a duck, it is a duck. This lesson explains assignability, excess property checks, and why nominal typing habits from Java or C# do not apply.",
    "objectives": [
      "Explain structural vs nominal typing in plain language",
      "Predict when two differently named types are assignable",
      "Understand excess property errors on object literals",
      "Use type predicates when name-based distinction matters"
    ],
    "whatIs": "### Structural typing (duck typing)\n\nTypeScript checks **shape**, not **declaration name**:\n\n```typescript\ninterface Point { x: number; y: number; }\ninterface Vector { x: number; y: number; }\n\nconst p: Point = { x: 1, y: 2 };\nconst v: Vector = p; // OK — same structure\n```\n\nPoint and Vector are **interchangeable** if fields match.\n\n### Assignability rules (simplified)\n\n| Rule | Detail |\n|------|--------|\n| More fields → fewer | Usually OK (extra fields on source) |\n| Fewer → more required | Error — missing properties |\n| Object literal | **Excess property check** — typos caught |\n| Function params | Bivariant in strictFunctionTypes — be careful |\n\n### Excess property check\n\n```typescript\nfunction draw(pt: Point) { /* ... */ }\ndraw({ x: 1, y: 2, z: 3 }); // ERROR — z not in Point\nconst full = { x: 1, y: 2, z: 3 };\ndraw(full); // OK — variable not fresh literal\n```\n\n### Nominal typing escape: branding (later lesson)\n\nWhen you need **distinct** string types (UserId vs OrderId), structural typing alone treats them as identical — branded types solve that.\n\n**Mental model:** TypeScript asks **\"does this value have the required properties with compatible types?\"** — not **\"was it built from this interface?\"**",
    "whyUse": "- **JavaScript interop** — plain objects from JSON fit interfaces\n- **Less ceremony** — no implements boilerplate for data\n- **Flexible APIs** — accept minimal shape\n- **Catch typos** — excess property check on literals",
    "whenToUse": "**Trust structural** for DTOs, props, config. **Add branding** when IDs must not mix. **Use satisfies** (later) to validate without widening.",
    "steps": [
      {
        "title": "Assign across interfaces",
        "body": "Same shape, different names — assign one to other."
      },
      {
        "title": "Missing property error",
        "body": "Assign { x: 1 } to Point — see error."
      },
      {
        "title": "Excess property",
        "body": "Literal with typo key — caught immediately."
      },
      {
        "title": "Variable workaround",
        "body": "Assign via intermediate variable — excess check relaxed."
      },
      {
        "title": "Minimal parameter",
        "body": "Function needing { id: string } accepts larger object."
      }
    ],
    "example": "```typescript\ninterface Named { name: string }\ninterface Aged { age: number }\n\nfunction introduce(person: Named) {\n  return \"Hi, \" + person.name;\n}\n\nconst user = { name: \"Sam\", age: 30, email: \"s@x.com\" };\nintroduce(user); // OK — has at least name\n\n// introduce({ name: \"Sam\", emial: \"typo\" }); // excess/typo caught on literal\n```",
    "realWorld": "fetch JSON → interface without class mapping. React children props. Testing with partial mocks. OpenAPI types match runtime JSON.",
    "commonMistakes": "1. **Expecting nominal safety** — UserId string assignable to OrderId string\n2. **Surprise assignability** — unrelated interfaces with same shape merge\n3. **Excess check confusion** — why variable assign works but literal fails\n4. **Private fields** — #field affects structural compatibility in classes\n5. **Over-structuring** — requiring exact interface when minimal shape enough",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Structural Typing by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Structural Typing example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Structural Typing: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Structural Typing to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Structural typing compares…",
        "options": [
          "Class names",
          "Property shapes",
          "File names",
          "Git branches"
        ],
        "answer": 1
      },
      {
        "question": "Excess property check applies mainly to…",
        "options": [
          "Object literals",
          "All variables",
          "CSS",
          "Imports"
        ],
        "answer": 0
      },
      {
        "question": "Point and Vector with same fields are…",
        "options": [
          "Never assignable",
          "Structurally assignable",
          "Runtime classes",
          "Enums"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "interface Point { x: number; y: number }\ninterface Coord { x: number; y: number }\n\nconst point: Point = { x: 10, y: 20 };\nconst coord: Coord = point; // same shape\nconsole.log(\"Structural match:\", coord);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "type-inference",
    "title": "Type Inference",
    "track": "typescript",
    "level": "base",
    "order": 21,
    "estimatedMinutes": 34,
    "summary": "TypeScript infers types when you omit annotations — from initializers, return statements, and generic contexts. This lesson teaches when to let inference work and when to annotate explicitly.",
    "objectives": [
      "Identify types inferred from const, let, and as const",
      "Explain contextual typing in callbacks and event handlers",
      "Use satisfies to validate without widening inferred types",
      "Know when explicit annotations improve API clarity"
    ],
    "whatIs": "### Inference basics\n\n```typescript\nlet count = 42;           // number\nconst title = \"DevLearn\"; // literal type \"DevLearn\" (const)\nlet label = \"DevLearn\";   // string (widened)\n\nconst config = {\n  theme: \"dark\",\n  fontSize: 16,\n} as const;\n// theme: \"dark\", fontSize: 16 — readonly deep literals\n```\n\n### Best common type\n\n```typescript\nlet x = [1, \"two\"]; // (string | number)[]\n```\n\n### Return type inference\n\n```typescript\nfunction double(n: number) {\n  return n * 2; // inferred return: number\n}\n```\n\n### Contextual typing\n\n```typescript\nconst nums = [1, 2, 3];\nnums.forEach((n) => {\n  // n inferred as number from array context\n  console.log(n.toFixed(1));\n});\n```\n\n| Annotation | Inference |\n|------------|-----------|\n| let x = 1 | number |\n| const x = 1 | 1 (literal) |\n| const arr = [1,2] as const | readonly [1, 2] |\n| function f(): T | return inferred if not annotated |\n\n**Mental model:** compiler **reads your code like a detective** — literals, usage, and context narrow the type unless you widen with let or explicit annotation.",
    "whyUse": "- **Less noise** — local variables often need no types\n- **as const** — precise literal unions for routes, themes\n- **Generic inference** — identity(42) → number without <number>\n- **satisfies** — validate shape, keep narrow inference (TS 4.9+)",
    "whenToUse": "**Infer** locals and obvious returns. **Annotate** public exports, function params, empty arrays (never[] trap). **as const** for config maps and design tokens.",
    "steps": [
      {
        "title": "let vs const",
        "body": "Same string initializer — compare widened vs literal type."
      },
      {
        "title": "as const object",
        "body": "Freeze theme keys — union of literal keys."
      },
      {
        "title": "Empty array trap",
        "body": "const items = [] — infer never[]; annotate string[]."
      },
      {
        "title": "Callback context",
        "body": "Array.map callback param inferred from T."
      },
      {
        "title": "Explicit export",
        "body": "export function createUser(): User — document public API."
      }
    ],
    "example": "```typescript\nconst ROUTES = {\n  home: \"/\",\n  lessons: \"/lessons\",\n  profile: \"/profile\",\n} as const;\n\ntype RouteKey = keyof typeof ROUTES;\ntype RoutePath = (typeof ROUTES)[RouteKey];\n\nfunction navigate(key: RouteKey) {\n  const path: RoutePath = ROUTES[key];\n  return path;\n}\n```\n\nas const + typeof = type-safe route map without manual unions.",
    "realWorld": "Zod infer<typeof schema>. TanStack Query inferred data types. const enums and literal route params in Next.js.",
    "commonMistakes": "1. **Empty array** — items = [] becomes never[]\n2. **Over-annotating** — redundant types clutter code\n3. **Under-annotating exports** — public API unclear\n4. **Forgetting as const** — theme: string instead of 'dark' | 'light'\n5. **Assertion instead of inference** — as User skips checking",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Type Inference.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "const x = 'hi' infers type…",
        "options": [
          "string (widened)",
          "literal 'hi'",
          "any",
          "never"
        ],
        "answer": 1
      },
      {
        "question": "Empty [] without annotation often becomes…",
        "options": [
          "never[]",
          "any[]",
          "string[]",
          "unknown[]"
        ],
        "answer": 0
      },
      {
        "question": "Contextual typing helps infer…",
        "options": [
          "Callback parameters",
          "CSS only",
          "Git config",
          "DNS"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "let widened = \"hello\";\nconst narrowed = \"hello\";\n\nfunction double(n: number) {\n  return n * 2;\n}\n\nconsole.log(double(21));\nconsole.log(typeof widened, typeof narrowed);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "satisfies-operator",
    "title": "The satisfies Operator",
    "track": "typescript",
    "level": "intermediate",
    "order": 22,
    "estimatedMinutes": 34,
    "summary": "The satisfies operator validates that a value matches a type while preserving the narrow inferred type of the value. This lesson shows how satisfies beats as casting and explicit annotations for config and lookup tables.",
    "objectives": [
      "Use satisfies to check object literals against a type",
      "Compare satisfies vs as assertion vs type annotation",
      "Preserve literal keys for autocomplete with satisfies",
      "Apply satisfies to arrays and nested config objects"
    ],
    "whatIs": "### Problem: annotation widens, assertion lies\n\n```typescript\ntype Route = \"/\" | \"/about\" | \"/contact\";\n\n// Annotation widens keys to string\nconst routes: Record<string, Route> = {\n  home: \"/\",\n  about: \"/about\",\n}; // home key typed string, not \"home\"\n\n// satisfies keeps narrow keys, validates values\nconst routes2 = {\n  home: \"/\",\n  about: \"/about\",\n  contact: \"/contact\",\n} satisfies Record<string, Route>;\n\ntype RouteKey = keyof typeof routes2; // \"home\" | \"about\" | \"contact\"\n```\n\n### Syntax\n\n```typescript\nexpression satisfies Type\n```\n\nCompiler **checks** expression matches Type but **infers** expression's type (not Type).\n\n### Array example\n\n```typescript\nconst palette = [\n  { name: \"red\", hex: \"#f00\" },\n  { name: \"blue\", hex: \"#00f\" },\n] satisfies { name: string; hex: string }[];\n```\n\n**Mental model:** satisfies = **exam grader** — \"does this match the rubric?\" without **replacing your answer** with a generic template.",
    "whyUse": "- **Config objects** — validate + keep literal key unions\n- **Theme tokens** — catch typos in hex without losing names\n- **Safer than as** — still typechecks\n- **Better DX** — autocomplete on keys and specific literals",
    "whenToUse": "**Large const objects** needing validation. **When annotation would widen**. **Not** when you want to force the variable's type to be exactly the annotation.",
    "steps": [
      {
        "title": "Widening demo",
        "body": "Record<string, Route> annotation — lose key literals."
      },
      {
        "title": "Add satisfies",
        "body": "Same object with satisfies — keyof preserves names."
      },
      {
        "title": "Catch invalid value",
        "body": "home: '/typo' — satisfies errors."
      },
      {
        "title": "vs as const",
        "body": "as const narrows; satisfies validates against external type."
      },
      {
        "title": "Nested config",
        "body": "satisfies on theme.spacing map."
      }
    ],
    "example": "```typescript\ntype EnvConfig = {\n  apiUrl: string;\n  features: Record<string, boolean>;\n};\n\nconst prod = {\n  apiUrl: \"https://api.example.com\",\n  features: {\n    darkMode: true,\n    betaEditor: false,\n  },\n} satisfies EnvConfig;\n\n// prod.features.darkMode is boolean, keys stay literal\nif (prod.features.darkMode) {\n  console.log(prod.apiUrl);\n}\n```",
    "realWorld": "Design system token files. Route config in Next.js apps. i18n message maps. CSS variable theme objects.",
    "commonMistakes": "1. **satisfies vs : Type** — different inference results\n2. **Using as to silence** — skips validation\n3. **Too wide satisfies type** — Record<string, any> useless\n4. **Expecting runtime check** — compile time only\n5. **Combining wrong with as const** — learn order and intent",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand The satisfies Operator by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the The satisfies Operator example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to The satisfies Operator: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain The satisfies Operator to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "satisfies checks value against type while…",
        "options": [
          "Erasing inference",
          "Preserving narrow inferred type",
          "Running at runtime",
          "Compiling CSS"
        ],
        "answer": 1
      },
      {
        "question": "Record<string, Route> annotation on const may…",
        "options": [
          "Widen keys to string",
          "Delete keys",
          "Add runtime enum",
          "Skip checking"
        ],
        "answer": 0
      },
      {
        "question": "satisfies is safer than as because…",
        "options": [
          "It still validates the expression",
          "It runs in browser",
          "It deletes types",
          "It is CSS"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type Status = \"ok\" | \"error\";\ntype Response = { status: Status; code: number };\n\nconst res = { status: \"ok\", code: 200 } satisfies Response;\nconsole.log(res.status, res.code);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "template-literal-types",
    "title": "Template Literal Types",
    "track": "typescript",
    "level": "advanced",
    "order": 23,
    "estimatedMinutes": 40,
    "summary": "Template literal types build string types from patterns — like template strings at the type level. Combined with unions and infer, they power typed CSS, routes, and event names.",
    "objectives": [
      "Write template literal types with backtick string patterns",
      "Combine unions inside template literals for Cartesian products",
      "Use infer with template literals to parse string types",
      "Apply to typed event names, CSS units, and route builders"
    ],
    "whatIs": "### Basic template literal type\n\n```typescript\ntype Greeting = `Hello, ${string}`;\nconst a: Greeting = \"Hello, world\"; // OK\n// const b: Greeting = \"Hi\"; // ERROR\n\ntype EmailLocale = `welcome-${\"en\" | \"fr\" | \"de\"}`;\n// \"welcome-en\" | \"welcome-fr\" | \"welcome-de\"\n```\n\n### Cartesian product with unions\n\n```typescript\ntype Align = \"left\" | \"right\";\ntype Size = \"sm\" | \"lg\";\ntype ClassName = `btn-${Align}-${Size}`;\n// \"btn-left-sm\" | \"btn-left-lg\" | \"btn-right-sm\" | \"btn-right-lg\"\n```\n\n### Parse with infer\n\n```typescript\ntype GetRouteParam<T extends string> =\n  T extends `/users/${infer Id}` ? Id : never;\n\ntype UserId = GetRouteParam<\"/users/42\">; // \"42\"\n```\n\n### Intrinsic string helpers\n\nCapitalize, Uncapitalize, Uppercase, Lowercase work on literal types.\n\n| Pattern | Result |\n|---------|--------|\n| `prefix-${T}` | Concatenate literal |\n| Unions inside | All combinations |\n| infer in pattern | Extract substring |\n\n**Mental model:** template literal types = **string regex at compile time** — build and parse string shapes without runtime code.",
    "whyUse": "- **Design systems** — typed spacing '4px' | '8px'\n- **Event maps** — 'click:submit' | 'click:cancel'\n- **Route typing** — extract params from path template\n- **API keys** — GET:/users/:id style",
    "whenToUse": "**Reach for Template Literal Types when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Simple template",
        "body": "type EventName = 'on' + Capitalize<Action> — use template form."
      },
      {
        "title": "Union expansion",
        "body": "Align | Size → all btn combinations."
      },
      {
        "title": "infer extract",
        "body": "Parse /api/v1/:id from route string type."
      },
      {
        "title": "Intrinsic helpers",
        "body": "Capitalize<'submit'> → 'Submit'."
      },
      {
        "title": "Runtime alignment",
        "body": "Match runtime string build to type union."
      }
    ],
    "example": "```typescript\ntype HttpMethod = \"GET\" | \"POST\";\ntype Resource = \"users\" | \"posts\";\ntype Endpoint = `${HttpMethod} /${Resource}`;\n\nconst allowed: Endpoint[] = [\n  \"GET /users\",\n  \"POST /posts\",\n];\n\nfunction call(ep: Endpoint) {\n  console.log(\"Calling\", ep);\n}\n\ncall(\"GET /users\");\n// call(\"DELETE /users\"); // error\n```",
    "realWorld": "tailwind-merge typed classes. TanStack Router path params. i18n key paths. Type-safe event emitters.",
    "commonMistakes": "1. **Huge Cartesian products** — slow compiler, unreadable errors\n2. **Runtime string not matching** — type says exists, runtime typo\n3. **Confusing with template strings** — types vs values different syntax\n4. **Over-engineering routes** — simple app needs simple types\n5. **infer parse too greedy** — ${infer R} matches wrong segments",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Template Literal Types by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Template Literal Types example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Template Literal Types: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Template Literal Types to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Template literal types use…",
        "options": [
          "Backtick patterns at type level",
          "Runtime only",
          "CSS files",
          "Enums only"
        ],
        "answer": 0
      },
      {
        "question": "Unions inside `a-${X}` create…",
        "options": [
          "All combinations of X literals",
          "Runtime loop",
          "Single string",
          "CSS class"
        ],
        "answer": 0
      },
      {
        "question": "infer in `/users/${infer Id}` extracts…",
        "options": [
          "Id substring from matching path",
          "HTTP method",
          "CSS",
          "Database"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type Color = \"red\" | \"blue\";\ntype Btn = `btn-${Color}`;\n\nconst primary: Btn = \"btn-red\";\nconsole.log(primary);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "typescript-modules",
    "title": "TypeScript Modules (import/export)",
    "track": "typescript",
    "level": "intermediate",
    "order": 24,
    "estimatedMinutes": 40,
    "summary": "ES modules are the standard way to split TypeScript across files. This lesson covers import/export syntax, type-only imports, module resolution, and default vs named exports.",
    "objectives": [
      "Use named and default exports with correct import syntax",
      "Apply import type and export type for type-only imports",
      "Explain .ts vs .tsx and extension resolution rules",
      "Organize barrel files without circular dependency traps"
    ],
    "whatIs": "### ES module syntax\n\n```typescript\n// user.ts\nexport interface User { id: string; name: string }\nexport function formatUser(u: User) { return u.name; }\nexport default function createUser(name: string): User {\n  return { id: crypto.randomUUID(), name };\n}\n\n// app.ts\nimport createUser, { formatUser, type User } from \"./user.js\";\n```\n\n### Type-only imports (erasable)\n\n```typescript\nimport type { User } from \"./user.js\";\nimport { type User, formatUser } from \"./user.js\";\n```\n\nTypes **vanish** at compile — import type helps bundlers tree-shake.\n\n### Export forms\n\n| Form | Import |\n|------|--------|\n| export const x | import { x } |\n| export default fn | import fn or import anyName |\n| export type T | import type { T } |\n| export { x as y } | import { y } |\n\n### Barrel file (index.ts)\n\n```typescript\n// components/index.ts\nexport { Button } from \"./Button\";\nexport { Card } from \"./Card\";\n```\n\n**Mental model:** each file is a **module scope** — imports/exports are the **wiring between boxes**. Circular imports = two boxes each waiting for the other.",
    "whyUse": "- **Code splitting** — maintainable file boundaries\n- **Tree shaking** — type-only imports reduce bundle noise\n- **Encapsulation** — private helpers stay unexported\n- **Barrels** — shorter import paths for consumers",
    "whenToUse": "**Named exports** for most utilities (grep-friendly). **Default** for single main export (page components). **import type** whenever importing only types.",
    "steps": [
      {
        "title": "Named export/import",
        "body": "Split math.ts and import add, subtract."
      },
      {
        "title": "Default export",
        "body": "One main function default — import any name."
      },
      {
        "title": "import type",
        "body": "Import interface only — verify erasable in output."
      },
      {
        "title": "Barrel index",
        "body": "Re-export from folder — import from '@/components'."
      },
      {
        "title": "Detect circular import",
        "body": "a imports b, b imports a — refactor shared types to third file."
      }
    ],
    "example": "```typescript\n// types/api.ts\nexport type ApiError = { code: number; message: string };\nexport type ApiSuccess<T> = { data: T };\n\n// client/fetch.ts\nimport type { ApiError, ApiSuccess } from \"../types/api.js\";\n\nexport async function get<T>(url: string): Promise<ApiSuccess<T> | ApiError> {\n  const res = await fetch(url);\n  if (!res.ok) return { code: res.status, message: res.statusText };\n  return { data: (await res.json()) as T };\n}\n```",
    "realWorld": "Every React/Next file. Node ESM with \"type\": \"module\". package.json exports field for libraries.",
    "commonMistakes": "1. **Circular barrels** — index re-exports cause init order bugs\n2. **Default export grep** — hard to find usages\n3. **Mixing require and import** — CJS/ESM interop pain\n4. **Wrong extension in imports** — Node ESM may need .js in path\n5. **Exporting everything** — leaky module API",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand TypeScript Modules (import/export) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the TypeScript Modules (import/export) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to TypeScript Modules (import/export): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain TypeScript Modules (import/export) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "import type { User } imports…",
        "options": [
          "Runtime class",
          "Type only (erased)",
          "CSS module",
          "JSON file"
        ],
        "answer": 1
      },
      {
        "question": "Default export is imported with…",
        "options": [
          "Any local name",
          "Exact name User only",
          "require only",
          "Global scope"
        ],
        "answer": 0
      },
      {
        "question": "Barrel file typically…",
        "options": [
          "Re-exports from a folder",
          "Deletes modules",
          "Runs tests",
          "Compiles CSS"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// Simulating modules in one file\nexport type ID = string;\nexport function makeId(): ID {\n  return Math.random().toString(36).slice(2);\n}\n\nconst id = makeId();\nconsole.log(\"ID:\", id);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "declaration-files-dts",
    "title": "Declaration Files (.d.ts)",
    "track": "typescript",
    "level": "intermediate",
    "order": 25,
    "estimatedMinutes": 35,
    "summary": "Declaration files (.d.ts) describe types for JavaScript libraries and global augmentations without implementation. This lesson teaches writing ambient declarations, DefinitelyTyped, and module augmentation.",
    "objectives": [
      "Read and write basic .d.ts declaration files",
      "Declare modules for untyped JS packages",
      "Augment global types like Window or Express Request",
      "Understand @types packages from DefinitelyTyped"
    ],
    "whatIs": "### What is a .d.ts file?\n\n**Declaration files** contain **types only** — no runtime JavaScript:\n\n```typescript\n// types/greeter.d.ts\nexport function greet(name: string): string;\nexport const version: string;\n```\n\nConsumers get types; implementation lives in .js.\n\n### declare module for JS libs\n\n```typescript\n// types/legacy-widget.d.ts\ndeclare module \"legacy-widget\" {\n  export function init(selector: string): void;\n  export interface WidgetOptions {\n    theme?: \"light\" | \"dark\";\n  }\n}\n```\n\n### Global augmentation\n\n```typescript\n// global.d.ts\nexport {};\n\ndeclare global {\n  interface Window {\n    analytics: { track(event: string): void };\n  }\n}\n```\n\n### @types packages\n\n```bash\nnpm install -D @types/node @types/react\n```\n\nDefinitelyTyped publishes community types for npm packages.\n\n| File | Purpose |\n|------|---------|\n| *.d.ts | Type declarations |\n| declare module | Untyped npm package |\n| declare global | Add to global scope |\n| @types/foo | Installed DT types |\n\n**Mental model:** .d.ts = **instruction manual** shipped separately from the **actual machine** (.js).",
    "whyUse": "- **JS libraries** without built-in types\n- **Global scripts** — analytics on window\n- **Extend third-party** — merge interface on Express Request\n- **Publish TS library** — emit .d.ts for consumers",
    "whenToUse": "**Quick declare module** for one internal untyped lib. **@types** for popular packages. **global.d.ts** for app-wide augmentations. **Author .d.ts** when publishing typed npm package.",
    "steps": [
      {
        "title": "Read @types/node",
        "body": "Peek node_modules/@types/node — see declare patterns."
      },
      {
        "title": "declare module",
        "body": "Stub untyped 'csv-parser' with minimal exports."
      },
      {
        "title": "Global Window",
        "body": "Augment Window with myApp config."
      },
      {
        "title": "export {}",
        "body": "Make global.d.ts a module with export {}."
      },
      {
        "title": "include in tsconfig",
        "body": "types/**/*.d.ts in include array."
      }
    ],
    "example": "```typescript\n// env.d.ts\nexport {};\n\ndeclare global {\n  namespace NodeJS {\n    interface ProcessEnv {\n      DATABASE_URL: string;\n      NEXT_PUBLIC_API_URL: string;\n    }\n  }\n}\n\n// Now process.env.DATABASE_URL is string (not string | undefined) if strict\n```",
    "realWorld": "Every major npm package ships or has @types. VS Code autocomplete for Express, React, Node all come from .d.ts files.",
    "commonMistakes": "1. **any in declare module** — defeats purpose\n2. **Duplicate identifiers** — global merge vs conflict\n3. **Missing export {}** — global augmentation fails in module\n4. **Hand-writing @types** when DT exists — use npm\n5. **Editing node_modules @types** — use module augmentation instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Declaration Files (.d.ts) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Declaration Files (.d.ts) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Declaration Files (.d.ts): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Declaration Files (.d.ts) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": ".d.ts files contain…",
        "options": [
          "Types only, no runtime impl",
          "Executable JS",
          "CSS",
          "HTML"
        ],
        "answer": 0
      },
      {
        "question": "declare module 'x' is for…",
        "options": [
          "Untyped JS npm packages",
          "React components only",
          "Deleting modules",
          "CSS imports"
        ],
        "answer": 0
      },
      {
        "question": "@types/node provides…",
        "options": [
          "Community types for Node.js",
          "Runtime Node binary",
          "CSS framework",
          "Test runner"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// Libraries ship types via .d.ts\n// import { Request } from \"express\" — types from @types/express\n\ntype UserDTO = { id: string; name: string };\nconst user: UserDTO = { id: \"1\", name: \"Alice\" };\nconsole.log(user);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "runtime-validation-zod",
    "title": "Runtime Validation with Zod",
    "track": "typescript",
    "level": "intermediate",
    "order": 26,
    "estimatedMinutes": 42,
    "summary": "TypeScript types disappear at runtime — Zod schemas validate unknown data and infer TypeScript types from one source of truth. This lesson builds parse, safeParse, and API boundary patterns.",
    "objectives": [
      "Define Zod schemas for objects, arrays, and unions",
      "Infer TypeScript types with z.infer<typeof Schema>",
      "Use safeParse for user-friendly error handling",
      "Validate API responses before trusting types"
    ],
    "whatIs": "### The runtime gap\n\n```typescript\nconst data = await res.json() as User; // LIE — no runtime check\n```\n\n**Zod** describes shape **and** validates at runtime:\n\n```typescript\nimport { z } from \"zod\";\n\nconst UserSchema = z.object({\n  id: z.string().uuid(),\n  name: z.string().min(1),\n  email: z.string().email(),\n  age: z.number().int().positive().optional(),\n});\n\ntype User = z.infer<typeof UserSchema>;\n\nasync function fetchUser(url: string): Promise<User> {\n  const res = await fetch(url);\n  const json: unknown = await res.json();\n  return UserSchema.parse(json); // throws ZodError if invalid\n}\n```\n\n### safeParse\n\n```typescript\nconst result = UserSchema.safeParse(json);\nif (!result.success) {\n  console.log(result.error.flatten());\n  return;\n}\nconst user = result.data; // User\n```\n\n| Method | On failure |\n|--------|------------|\n| parse | Throws ZodError |\n| safeParse | Returns { success: false, error } |\n| infer | Type only — no runtime |\n\n**Mental model:** Zod schema = **bouncer at the door** — TypeScript types are **VIP list drawn from same guest list**.",
    "whyUse": "- **API boundaries** — trust nothing from network\n- **Forms** — validate before submit\n- **env vars** — parse process.env once\n- **Single source** — schema drives type, not duplicate interface",
    "whenToUse": "**Every external input** — fetch, localStorage, query params. **Forms** with user text. **Not** for internal already-typed function calls.",
    "steps": [
      {
        "title": "Install zod",
        "body": "npm install zod — import z."
      },
      {
        "title": "Object schema",
        "body": "z.object({ email: z.string().email() })."
      },
      {
        "title": "z.infer type",
        "body": "type Form = z.infer<typeof FormSchema>."
      },
      {
        "title": "safeParse branch",
        "body": "Handle success vs error in UI."
      },
      {
        "title": "API wrapper",
        "body": "fetchJson with schema param — parse before return."
      }
    ],
    "example": "```typescript\nconst CreatePostSchema = z.object({\n  title: z.string().min(3).max(100),\n  tags: z.array(z.string()).max(5),\n  published: z.boolean().default(false),\n});\n\ntype CreatePost = z.infer<typeof CreatePostSchema>;\n\nfunction handleSubmit(raw: unknown) {\n  const parsed = CreatePostSchema.safeParse(raw);\n  if (!parsed.success) {\n    return { ok: false as const, errors: parsed.error.format() };\n  }\n  return { ok: true as const, post: parsed.data };\n}\n```",
    "realWorld": "tRPC input validators. Next.js server actions. React Hook Form + zodResolver. Environment config in 12-factor apps.",
    "commonMistakes": "1. **as User without parse** — production bugs\n2. **Duplicate interface + schema** — drift over time\n3. **.parse in UI without try/catch** — uncaught ZodError\n4. **Over-strict schema** — reject valid API versions\n5. **z.any() escape** — same as giving up",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Runtime Validation with Zod.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "z.infer<typeof Schema> gives…",
        "options": [
          "Runtime class",
          "TypeScript type from schema",
          "CSS",
          "HTTP status"
        ],
        "answer": 1
      },
      {
        "question": "safeParse on failure returns…",
        "options": [
          "success: false with error",
          "Throws always",
          "undefined only",
          "CSS string"
        ],
        "answer": 0
      },
      {
        "question": "Zod validates at…",
        "options": [
          "Runtime",
          "Compile time only",
          "Git push",
          "DNS"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// Manual runtime check (what Zod automates)\nfunction isUser(data: unknown): data is { id: string; name: string } {\n  return (\n    typeof data === \"object\" && data !== null &&\n    \"id\" in data && typeof (data as {id:unknown}).id === \"string\" &&\n    \"name\" in data && typeof (data as {name:unknown}).name === \"string\"\n  );\n}\n\nconst apiData: unknown = { id: \"1\", name: \"Alice\" };\nif (isUser(apiData)) console.log(\"Valid user:\", apiData.name);"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "typed-async-errors",
    "title": "Typed Errors & Async Code",
    "track": "typescript",
    "level": "intermediate",
    "order": 27,
    "estimatedMinutes": 36,
    "summary": "Async TypeScript needs typed errors, Result patterns, and narrow catch blocks. This lesson covers Promise typing, unknown in catch, custom error classes, and neverthrow-style results.",
    "objectives": [
      "Type async functions returning Promise<T>",
      "Handle catch (e: unknown) with narrowing before use",
      "Model errors as discriminated unions or Result types",
      "Avoid throwing strings — use typed Error subclasses"
    ],
    "whatIs": "### Async return types\n\n```typescript\nasync function loadUser(id: string): Promise<User | null> {\n  const res = await fetch(\"/api/users/\" + id);\n  if (!res.ok) return null;\n  return res.json() as User; // better: Zod parse\n}\n```\n\n### catch is unknown (TS 4.4+)\n\n```typescript\ntry {\n  await risky();\n} catch (e: unknown) {\n  if (e instanceof Error) {\n    console.error(e.message);\n  } else {\n    console.error(\"Unknown failure\", e);\n  }\n}\n```\n\n### Result pattern (no throw)\n\n```typescript\ntype Result<T, E = Error> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };\n\nasync function fetchText(url: string): Promise<Result<string>> {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) {\n      return { ok: false, error: new Error(\"HTTP \" + res.status) };\n    }\n    return { ok: true, value: await res.text() };\n  } catch (e) {\n    return { ok: false, error: e instanceof Error ? e : new Error(String(e)) };\n  }\n}\n```\n\n**Mental model:** Promise<T> = **future value or rejection**. Typed errors = **document what can go wrong** instead of any thrown value.",
    "whyUse": "- **Predictable error handling** — callers know variants\n- **unknown catch** — TS forces checks before .message\n- **Result** — explicit flow without hidden throw\n- **Custom errors** — instanceof HttpError branches",
    "whenToUse": "**Result** in libraries and pure functions. **throw** in impossible internal paths. **Custom Error classes** for HTTP status codes. **Always unknown** in catch.",
    "steps": [
      {
        "title": "Promise return type",
        "body": "async fn(): Promise<Data> — not async Data."
      },
      {
        "title": "catch unknown",
        "body": "Narrow with instanceof Error."
      },
      {
        "title": "Custom HttpError",
        "body": "class HttpError extends Error { status: number }"
      },
      {
        "title": "Result helper",
        "body": "Wrap fetch — return ok/value or ok/false error."
      },
      {
        "title": "Caller branch",
        "body": "if (!result.ok) show result.error."
      }
    ],
    "example": "```typescript\nclass ValidationError extends Error {\n  constructor(public field: string, message: string) {\n    super(message);\n    this.name = \"ValidationError\";\n  }\n}\n\nasync function saveUser(data: unknown): Promise<User> {\n  const parsed = UserSchema.safeParse(data);\n  if (!parsed.success) {\n    throw new ValidationError(\"email\", \"Invalid email\");\n  }\n  // await db.save(parsed.data)\n  return parsed.data;\n}\n\ntry {\n  await saveUser({ email: \"bad\" });\n} catch (e: unknown) {\n  if (e instanceof ValidationError) {\n    console.log(e.field, e.message);\n  }\n}\n```",
    "realWorld": "Next.js API routes, tRPC error handling, and NestJS exception filters all use typed custom errors.",
    "commonMistakes": "1. **catch (e: any)** — use unknown\n2. **throw 'string'** — not instanceof Error\n3. **Forgetting await** — Promise<T> vs T confusion\n4. **Unhandled rejection** — missing catch on promise chain\n5. **Error cause chain** — lose stack without cause option",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Handle asynchronous code for Typed Errors & Async Code.\n\n**Part A — Promise** — Create Promise resolving after delay. Log with `.then()`.\n\n**Part B — async/await** — Same logic with async function. Compare readability.\n\n**Part C — Error** — Add `.catch` or try/catch for rejected path.\n\n**Done when:** Success and error paths both handled without uncaught exceptions.",
    "quiz": [
      {
        "question": "async function returning number is typed…",
        "options": [
          "number",
          "Promise<number>",
          "void",
          "never"
        ],
        "answer": 1
      },
      {
        "question": "catch (e: unknown) requires…",
        "options": [
          "Narrowing before using e",
          "No checks",
          "as any always",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "Result ok/false pattern avoids…",
        "options": [
          "Typed returns",
          "Hidden throw control flow",
          "Promises",
          "Imports"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "class AppError extends Error {\n  constructor(message: string) {\n    super(message);\n    this.name = \"AppError\";\n  }\n}\n\nasync function load(): Promise<string> {\n  throw new AppError(\"Failed to load\");\n}\n\nload().catch((e: unknown) => {\n  if (e instanceof AppError) console.error(e.message);\n});"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "typescript-eslint",
    "title": "typescript-eslint & Code Quality",
    "track": "typescript",
    "level": "intermediate",
    "order": 28,
    "estimatedMinutes": 38,
    "summary": "typescript-eslint brings TypeScript-aware lint rules to ESLint — catching bugs, enforcing consistent types, and integrating with editor and CI. This lesson covers setup, key rules, and typed linting.",
    "objectives": [
      "Configure typescript-eslint with flat or legacy config",
      "Enable recommended and strict-type-checked rules",
      "Understand typed linting requiring type-aware parser options",
      "Fix common violations like no-floating-promises and no-explicit-any"
    ],
    "whatIs": "### typescript-eslint stack\n\n```bash\nnpm install -D eslint @eslint/js typescript-eslint\n```\n\n```javascript\n// eslint.config.mjs (flat config)\nimport eslint from \"@eslint/js\";\nimport tseslint from \"typescript-eslint\";\n\nexport default tseslint.config(\n  eslint.configs.recommended,\n  ...tseslint.configs.recommended,\n  ...tseslint.configs.strictTypeChecked,\n  {\n    languageOptions: {\n      parserOptions: {\n        projectService: true,\n        tsconfigRootDir: import.meta.dirname,\n      },\n    },\n  }\n);\n```\n\n### Rule categories\n\n| Category | Examples |\n|----------|----------|\n| Style | consistent-type-imports |\n| Safety | no-floating-promises, no-misused-promises |\n| Types | no-explicit-any, no-unsafe-assignment |\n| Inference | prefer-nullish-coalescing |\n\n### Type-aware linting\n\nRules like **no-floating-promises** need TypeScript's type checker:\n\n```typescript\n// Bad — promise not awaited\nasync function save() { /* ... */ }\nsave(); // eslint: floating promise\n\n// Good\nvoid save(); // explicit fire-and-forget\nawait save();\n```\n\n**Mental model:** tsc = **type checker**. ESLint + typescript-eslint = **code quality cop** that can **read types** for deeper rules.",
    "whyUse": "- **Catch async bugs** — forgotten await on promises\n- **Ban any** — team policy enforced\n- **Consistent imports** — type-only imports\n- **CI gate** — same rules as VS Code",
    "whenToUse": "**Reach for typescript-eslint & Code Quality when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Install packages",
        "body": "eslint + typescript-eslint + typescript."
      },
      {
        "title": "Flat config",
        "body": "eslint.config.mjs with recommended preset."
      },
      {
        "title": "Enable type-aware",
        "body": "projectService: true — restart ESLint server."
      },
      {
        "title": "Fix floating promise",
        "body": "Add await or void to async calls."
      },
      {
        "title": "CI script",
        "body": "\"lint\": \"eslint src\" in package.json."
      }
    ],
    "example": "```typescript\n// Violations strict rules catch:\n\ndeclare const data: unknown;\nconst user = data as User; // no-unsafe-assignment / prefer Zod\n\nasync function fetchAll() {\n  fetch(\"/api\"); // no-floating-promises\n}\n\n// Fixes:\nimport type { User } from \"./models\";\nconst parsed = UserSchema.safeParse(data);\nvoid fetch(\"/api\"); // or await\n```",
    "realWorld": "Next.js eslint-config-next extends typescript-eslint. Airbnb-style guides. Open source repos use strictTypeChecked in CI.",
    "commonMistakes": "1. **No project in parserOptions** — type rules silently off\n2. **eslint-disable spam** — fix root cause\n3. **Conflicting Prettier** — use eslint-config-prettier\n4. **Linting .js without allowJs** — configure separately\n5. **Too strict day one** — migrate incrementally",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for typescript-eslint & Code Quality.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "typescript-eslint adds…",
        "options": [
          "TS-aware rules to ESLint",
          "CSS linter",
          "Database ORM",
          "Bundler"
        ],
        "answer": 0
      },
      {
        "question": "no-floating-promises catches…",
        "options": [
          "Unawaited promises",
          "CSS typos",
          "HTML tags",
          "Git branches"
        ],
        "answer": 0
      },
      {
        "question": "Type-aware rules need…",
        "options": [
          "ParserOptions with type info",
          "No tsconfig",
          "CSS only",
          "Docker"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// Always await or explicitly void async calls\nasync function fetchData(): Promise<string> {\n  return \"data\";\n}\n\nasync function main() {\n  const data = await fetchData();\n  console.log(data);\n}\nmain();"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "testing-typescript",
    "title": "Testing TypeScript Code",
    "track": "typescript",
    "level": "intermediate",
    "order": 29,
    "estimatedMinutes": 36,
    "summary": "Testing TypeScript code uses the same runners as JavaScript — Vitest, Jest — with extra type-level tests via expectTypeOf or tsd. This lesson covers typing mocks, fixtures, and CI typecheck.",
    "objectives": [
      "Configure Vitest or Jest with TypeScript via ts-node or vite",
      "Type test helpers and mock functions with vi.fn generics",
      "Use expectTypeOf for compile-time type assertions",
      "Run tsc --noEmit alongside test suite in CI"
    ],
    "whatIs": "### Unit test with Vitest + TS\n\n```typescript\nimport { describe, it, expect } from \"vitest\";\nimport { formatPrice } from \"./format\";\n\ndescribe(\"formatPrice\", () => {\n  it(\"formats USD\", () => {\n    expect(formatPrice(1999, \"USD\")).toBe(\"$19.99\");\n  });\n});\n```\n\n### Typed mocks\n\n```typescript\nimport { vi, type Mock } from \"vitest\";\n\ntype Fetcher = (url: string) => Promise<{ ok: boolean }>;\n\nconst mockFetch: Mock<Fetcher> = vi.fn(async () => ({ ok: true }));\n\nawait loadData(mockFetch);\nexpect(mockFetch).toHaveBeenCalledWith(\"/api/data\");\n```\n\n### Type-level tests\n\n```typescript\nimport { expectTypeOf } from \"vitest\";\nimport type { User } from \"./models\";\n\nexpectTypeOf<User>().toHaveProperty(\"id\").toEqualTypeOf<string>();\nexpectTypeOf<Partial<User>>().toMatchTypeOf<{ id?: string }>();\n```\n\n| Layer | Tool |\n|-------|------|\n| Runtime behavior | Vitest/Jest |\n| Type correctness | expectTypeOf, tsd |\n| Whole project | tsc --noEmit |\n\n**Mental model:** tests prove **behavior**; type tests prove **types lie correctly**; tsc proves **whole graph compiles**.",
    "whyUse": "- **Catch regressions** — refactor with confidence\n- **Typed mocks** — autocomplete on mock calls\n- **Type tests** — utility types don't drift\n- **CI pipeline** — test + typecheck gate merge",
    "whenToUse": "**Reach for Testing TypeScript Code when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Vitest init",
        "body": "npm install -D vitest — vitest.config.ts with ts."
      },
      {
        "title": "Write first test",
        "body": "Import typed function — assert output."
      },
      {
        "title": "vi.fn generic",
        "body": "Mock fetch with typed Mock<typeof fetch>."
      },
      {
        "title": "expectTypeOf",
        "body": "Assert Pick<User,'id'> has id string."
      },
      {
        "title": "CI script",
        "body": "\"test\": \"vitest run\", \"typecheck\": \"tsc --noEmit\"."
      }
    ],
    "example": "```typescript\n// parseId.test.ts\nimport { describe, it, expect } from \"vitest\";\nimport { parseId } from \"./parseId\";\n\ndescribe(\"parseId\", () => {\n  it(\"accepts valid uuid\", () => {\n    const id = \"550e8400-e29b-41d4-a716-446655440000\";\n    expect(parseId(id)).toBe(id);\n  });\n\n  it(\"rejects empty\", () => {\n    expect(() => parseId(\"\")).toThrow(/invalid/i);\n  });\n});\n\n// types.test.ts\nimport { expectTypeOf } from \"vitest\";\nimport type { ApiResult } from \"./api\";\n\nexpectTypeOf<ApiResult<string>>().toMatchObjectType<{\n  ok: boolean;\n}>();\n```",
    "realWorld": "React Testing Library + Vitest. Testing Library userEvent typed. Monorepos run turbo test + typecheck.",
    "commonMistakes": "1. **any mocks** — vi.fn() without generic\n2. **Skipping tsc in CI** — tests pass, production build fails\n3. **Testing implementation** — test behavior not private methods\n4. **as in tests** — cast away real type bugs\n5. **Flaky async** — missing await on expect/resolves",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Testing TypeScript Code.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "expectTypeOf tests…",
        "options": [
          "Types at compile time",
          "Runtime DOM",
          "CSS",
          "Network"
        ],
        "answer": 0
      },
      {
        "question": "vi.fn<Fetcher>() helps…",
        "options": [
          "Type the mock function",
          "Run CSS",
          "Deploy app",
          "Parse JSON only"
        ],
        "answer": 0
      },
      {
        "question": "CI should run tsc --noEmit to…",
        "options": [
          "Typecheck whole project",
          "Run CSS",
          "Skip tests",
          "Build Docker only"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type User = { id: string; name: string };\n\nfunction makeUser(overrides: Partial<User> = {}): User {\n  return { id: \"1\", name: \"Test\", ...overrides };\n}\n\nfunction formatUser(u: User) {\n  return `${u.name} (${u.id})`;\n}\n\nconst user = makeUser({ name: \"Alice\" });\nconsole.log(formatUser(user));"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "js-to-ts-migration",
    "title": "Migrating JavaScript to TypeScript",
    "track": "typescript",
    "level": "advanced",
    "order": 30,
    "estimatedMinutes": 42,
    "summary": "Migrating JavaScript to TypeScript incrementally is the industry-standard path — allowJs, JSDoc, rename files, and tighten strict flags over time. This lesson gives a phased playbook.",
    "objectives": [
      "Enable allowJs and checkJs for gradual file-by-file migration",
      "Rename .js to .ts and fix errors starting at module boundaries",
      "Replace JSDoc @param types with TypeScript annotations",
      "Tighten strict flags in phases without stopping feature work"
    ],
    "whatIs": "### Incremental migration path\n\n**Phase 1 — Typecheck JS**\n\n```json\n{\n  \"compilerOptions\": {\n    \"allowJs\": true,\n    \"checkJs\": true,\n    \"strict\": false,\n    \"noEmit\": true\n  }\n}\n```\n\n**Phase 2 — Rename leaf files**\n\n```bash\nmv utils/format.js utils/format.ts\n# Fix errors: add param types, interfaces for returns\n```\n\n**Phase 3 — Enable strict**\n\n```json\n{ \"strict\": true }\n```\n\nFix errors file by file or per package.\n\n### JSDoc bridge\n\n```javascript\n/**\n * @param {string} name\n * @returns {string}\n */\nexport function greet(name) {\n  return \"Hello, \" + name;\n}\n```\n\nTypeScript reads JSDoc in .js files when checkJs is on.\n\n### Migration order (recommended)\n\n| Order | Target |\n|-------|--------|\n| 1 | Shared utils, types folder |\n| 2 | API client / data layer |\n| 3 | UI components bottom-up |\n| 4 | Entry points last |\n\n**Mental model:** migration = **renovating a house while living in it** — one room (.ts file) at a time, not big-bang rewrite.",
    "whyUse": "- **Ship features during migration** — allowJs keeps mixed codebase working\n- **JSDoc** — types before full .ts rename\n- **Strict later** — avoid 10k errors day one\n- **Team onboarding** — learn TS on real code",
    "whenToUse": "**Reach for Migrating JavaScript to TypeScript when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the typescript track.\n\nIntroduce a type error on purpose, read the message, then fix it.",
    "steps": [
      {
        "title": "Add tsconfig allowJs",
        "body": "noEmit true — run tsc, see JSDoc/checkJs errors."
      },
      {
        "title": "Create types folder",
        "body": "shared interfaces imported from .js via JSDoc @typedef."
      },
      {
        "title": "Rename one util",
        "body": ".js → .ts — fix implicit any."
      },
      {
        "title": "Enable strictNullChecks",
        "body": "One flag — fix null errors in that package."
      },
      {
        "title": "Delete @ts-expect-error",
        "body": "Track remaining suppressions — burn down list."
      }
    ],
    "example": "```typescript\n// Before: format.js\n// export function formatMoney(cents) { ... }\n\n// After: format.ts\nexport function formatMoney(cents: number): string {\n  return \"$\" + (cents / 100).toFixed(2);\n}\n\n// Consumer still .jsx — imports typed .ts automatically\nimport { formatMoney } from \"./format\";\nformatMoney(1999); // OK\n// formatMoney(\"19.99\"); // error at compile\n```",
    "realWorld": "Airbnb, Stripe migration blog posts. VS Code codebase. Many npm libs ship dual JS + d.ts then full TS.",
    "commonMistakes": "1. **Big bang rewrite** — months without shipping\n2. **strict day one on 500 files** — team paralysis\n3. **any everywhere** — fake migration\n4. **Ignoring test files** — migrate tests too\n5. **No CI typecheck** — regressions creep back to JS habits",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Migrating JavaScript to TypeScript.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "allowJs lets tsconfig include…",
        "options": [
          ".js and .ts files together",
          ".ts only",
          "CSS only",
          "JSON only"
        ],
        "answer": 0
      },
      {
        "question": "Incremental migration renames files…",
        "options": [
          "Gradually, often utils first",
          "All at once overnight",
          "Never",
          "CSS only"
        ],
        "answer": 0
      },
      {
        "question": "checkJs with JSDoc types…",
        "options": [
          "Typechecks JavaScript files",
          "Deletes JS",
          "Runs CSS",
          "Skips types"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "// Gradually typed — start with any, refine to real types\ntype LegacyUser = { name: string; email?: string };\n\nfunction migrateUser(old: { name: string }): LegacyUser {\n  return { name: old.name, email: undefined };\n}\n\nconsole.log(migrateUser({ name: \"Bob\" }));"
    },
    "sandpackTemplate": "vanilla-ts"
  },
  {
    "slug": "branded-types",
    "title": "Branded Types & Type Safety Patterns",
    "track": "typescript",
    "level": "advanced",
    "order": 31,
    "estimatedMinutes": 38,
    "summary": "Branded types (nominal typing) distinguish primitives that share the same runtime representation — UserId vs OrderId. This lesson teaches branding patterns without runtime cost.",
    "objectives": [
      "Create branded types with intersection and unique symbol brand",
      "Write constructor functions that return branded types",
      "Prevent mixing incompatible ID types at compile time",
      "Compare branding vs newtype wrappers and validation"
    ],
    "whatIs": "### Problem: structural typing treats all strings as equal\n\n```typescript\ntype UserId = string;\ntype OrderId = string;\n\nfunction getUser(id: UserId) { /* ... */ }\n\nconst orderId: OrderId = \"ord_123\";\ngetUser(orderId); // NO ERROR — both are string structurally\n```\n\n### Brand with unique symbol\n\n```typescript\ndeclare const __brand: unique symbol;\ntype Brand<T, B extends string> = T & { readonly [__brand]: B };\n\ntype UserId = Brand<string, \"UserId\">;\ntype OrderId = Brand<string, \"OrderId\">;\n\nfunction getUser(id: UserId) { return id; }\n\nfunction userId(raw: string): UserId {\n  if (!raw.startsWith(\"usr_\")) throw new Error(\"Invalid user id\");\n  return raw as UserId;\n}\n\nconst uid = userId(\"usr_1\");\nconst oid = \"ord_1\" as OrderId;\n// getUser(oid); // ERROR — OrderId not assignable to UserId\ngetUser(uid); // OK\n```\n\n| Approach | Runtime cost | Safety |\n|----------|--------------|--------|\n| type alias | Zero | Structural only |\n| Branded type | Zero | Nominal at compile time |\n| Wrapper class | Object alloc | Runtime + nominal |\n\n**Mental model:** brand = **invisible label** on a value — runtime still plain string, compiler treats labels as incompatible.",
    "whyUse": "- **ID confusion bugs** — pass order id to user lookup\n- **Units** — Meters vs Feet brands\n- **Email** — validated email string type\n- **Zero runtime** — unlike wrapper classes",
    "whenToUse": "**IDs and domain primitives** easy to swap. **After validation** — brand on way out of parse function. **Not** for every string — only semantically distinct uses.",
    "steps": [
      {
        "title": "Show structural bug",
        "body": "UserId and OrderId aliases — assign cross-call."
      },
      {
        "title": "Add Brand helper",
        "body": "unique symbol brand intersection."
      },
      {
        "title": "Constructor fn",
        "body": "userId(raw) validates and returns UserId."
      },
      {
        "title": "Catch mix-up",
        "body": "getUser(orderId) — compile error."
      },
      {
        "title": "vs class wrapper",
        "body": "Compare new UserIdClass(str) runtime cost."
      }
    ],
    "example": "```typescript\ntype Email = Brand<string, \"Email\">;\ntype UserId = Brand<string, \"UserId\">;\n\nfunction email(raw: string): Email {\n  if (!raw.includes(\"@\")) throw new Error(\"Invalid email\");\n  return raw as Email;\n}\n\ninterface User {\n  id: UserId;\n  contact: Email;\n}\n\nfunction notify(user: User, to: Email) {\n  console.log(\"Notify\", user.id, to);\n}\n\nconst u: User = {\n  id: userId(\"usr_9\"),\n  contact: email(\"a@b.com\"),\n};\nnotify(u, u.contact);\n// notify(u, u.id); // ERROR — UserId not Email\n```",
    "realWorld": "Domain-driven design in fintech. Type-safe SQL query builders. Validated port numbers in networking libs.",
    "commonMistakes": "1. **as Brand without validation** — lie to compiler\n2. **Branding everything** — noise without benefit\n3. **JSON parse returns string** — must brand at boundary\n4. **Serializable brands** — JSON.stringify loses brand (fine — re-validate on input)\n5. **Duplicate brand helpers** — share one Brand<T,B> utility",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply TypeScript types for Branded Types & Type Safety Patterns.\n\n**Part A — Annotate** — Add types to function params and return. Fix one intentional error.\n\n**Part B — Interface** — Define interface for object shape. Use on a variable and function arg.\n\n**Part C — Narrow** — Use typeof or in check to narrow union type in if block.\n\n**Done when:** tsc/Sandpack shows error before fix and passes after.",
    "quiz": [
      {
        "question": "Branded types prevent…",
        "options": [
          "Mixing structurally identical primitives",
          "All strings",
          "Compilation",
          "Imports"
        ],
        "answer": 0
      },
      {
        "question": "Branding runtime cost is…",
        "options": [
          "Zero — erased like types",
          "Heavy wrapper objects",
          "CSS parsing",
          "Network call"
        ],
        "answer": 0
      },
      {
        "question": "Brand<T, B> uses unique symbol to…",
        "options": [
          "Create nominal distinction at type level",
          "Run in browser",
          "Style CSS",
          "Parse JSON"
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
    "playground": "sandpack-ts",
    "sandpackFiles": {
      "/index.ts": "type UserId = string & { readonly __brand: \"UserId\" };\ntype OrderId = string & { readonly __brand: \"OrderId\" };\n\nfunction userId(id: string): UserId { return id as UserId; }\nfunction getUser(id: UserId) { console.log(\"User:\", id); }\n\ngetUser(userId(\"u_42\"));"
    },
    "sandpackTemplate": "vanilla-ts"
  }
];
