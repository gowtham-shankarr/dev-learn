import type { Lesson } from "@/lib/types";

export const angularLessons: Lesson[] = [
  {
    "slug": "what-is-angular",
    "title": "What is Angular?",
    "track": "angular",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 38,
    "summary": "Angular is a TypeScript framework for building large single-page applications. This lesson explains components, the CLI, how Angular differs from React, and when teams choose it — so you know exactly what you are learning.",
    "objectives": [
      "Explain Angular as a framework vs React as a UI library",
      "Describe the component + template + class model",
      "Name built-in Angular features (routing, forms, HTTP)",
      "Run a minimal standalone component in the Live Demo"
    ],
    "whatIs": "### What Angular is\n\n**Angular** is a **platform and framework** for building **single-page applications (SPAs)** in **TypeScript**. You do not learn \"Angular syntax\" as a separate language — you write TypeScript classes and HTML templates, and Angular wires them together.\n\n```\nAngular app = Components + Services + Router + Forms + HttpClient\nScaffolded and built with Angular CLI (ng)\n```\n\n### Component mental model\n\nEvery screen is a **tree of components**:\n\n```\nAppComponent\n ├── HeaderComponent\n ├── SidebarComponent\n └── MainComponent\n      └── UserListComponent\n           └── UserCardComponent (× many)\n```\n\nEach component has:\n| Piece | Role |\n|-------|------|\n| **Class** | Data + methods (TypeScript) |\n| **Template** | HTML with Angular syntax |\n| **Selector** | How parent uses it: `<app-hero>` |\n| **Styles** | Component-scoped CSS |\n\n```typescript\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1>`,\n})\nexport class AppComponent {\n  title = \"Hello Angular!\";\n}\n```\n\n**{{ title }}** is **interpolation** — displays the class property in the view.\n\n### Framework vs library\n\n| | Angular | React |\n|---|---------|-------|\n| Type | Full **framework** | **UI library** |\n| Routing | Built-in Router | React Router (separate) |\n| Forms | Template + Reactive | React Hook Form (separate) |\n| HTTP | HttpClient built-in | fetch / TanStack Query |\n| Opinion | Strong conventions | You choose stack |\n\nNeither is \"better\" — Angular shines in **large enterprise teams** that want one official way to structure apps.",
    "whyUse": "- **Enterprise scale** — conventions for 50+ developers on one codebase\n- **Batteries included** — router, forms, HTTP, testing scaffolded by CLI\n- **TypeScript first** — types everywhere, fewer runtime surprises\n- **Long-term support** — Google maintains Angular; used internally at Google",
    "whenToUse": "**Choose Angular when:** building large internal dashboards, government/banking apps, teams that want enforced structure, long-lived products with many modules.\n\n**Consider React/Next when:** startups, content-heavy sites, maximum npm ecosystem flexibility, hiring pool preference varies by region.",
    "steps": [
      {
        "title": "Framework vs language",
        "body": "TypeScript is the language. Angular is the framework that organizes your app."
      },
      {
        "title": "Read the component",
        "body": "@Component decorator + class + template — this trio repeats in every Angular UI piece."
      },
      {
        "title": "Trace interpolation",
        "body": "title property in class → {{ title }} in template → text on screen."
      },
      {
        "title": "CLI workflow",
        "body": "ng new → ng serve (localhost:4200) → develop → ng build → deploy dist/."
      },
      {
        "title": "Edit Live Demo",
        "body": "Change title string — see view update without full page reload."
      }
    ],
    "example": "```typescript\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `\n    <h1>{{ title }}</h1>\n    <p>Built with Angular {{ version }}</p>\n  `,\n})\nexport class AppComponent {\n  title = \"DevLearn Angular\";\n  version = 19;\n}\n```\n\n**standalone: true** means no NgModule wrapper — modern Angular default since v17.",
    "realWorld": "Google Admin Console, Microsoft Office web apps, many EU government portals, Deutsche Bank internal tools — Angular's structure helps large teams coordinate.",
    "commonMistakes": "1. **Learning Angular before JavaScript/TypeScript** — you need variables, functions, classes, async first\n2. **Calling Angular a programming language** — it's a framework; interviews will catch this\n3. **Skipping the CLI** — ng generate keeps projects consistent; manual copy-paste drifts from standards\n4. **Using AngularJS (1.x) tutorials** — deprecated 2022; learn modern Angular at angular.dev\n5. **Expecting zero boilerplate** — enterprise structure has upfront cost; payoff is maintainability",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand What is Angular? by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the What is Angular? example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to What is Angular?: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain What is Angular? to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Angular is written in…",
        "options": [
          "Python",
          "TypeScript",
          "CSS only",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Angular is best described as a…",
        "options": [
          "Database",
          "Full framework",
          "Browser",
          "CSS preprocessor"
        ],
        "answer": 1
      },
      {
        "question": "Main UI building block in Angular is…",
        "options": [
          "SQL table",
          "Component",
          "Git branch",
          "npm script"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1>`,\n})\nexport class AppComponent {\n  title = \"Hello Angular!\";\n}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "angularjs-vs-angular",
    "title": "AngularJS vs Angular",
    "track": "angular",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 32,
    "summary": "AngularJS (1.x) is dead — modern Angular (2+) is a completely different framework. This lesson ensures you learn the right technology and avoid outdated tutorials.",
    "objectives": [
      "Distinguish AngularJS from modern Angular",
      "Identify deprecated patterns (controllers, $scope)",
      "Use angular.dev for current documentation",
      "Verify @angular/core version 17+ in projects"
    ],
    "whatIs": "### Two different frameworks, similar names\n\n**AngularJS** (1.x) — 2010–2022, JavaScript, controllers + `$scope`, no CLI.\n**Modern Angular** (2+) — TypeScript, components, CLI, standalone — what you learn here.\n\n| | AngularJS 1.x | Modern Angular 17+ |\n|---|---------------|---------------------|\n| Status | **End of life Jan 2022** | Active |\n| Language | JavaScript | **TypeScript** |\n| Unit | Controller + $scope | **@Component** |\n| Tooling | Manual | **Angular CLI** |\n| Docs | angularjs.org | **angular.dev** |\n\n```javascript\n// AngularJS (DO NOT learn for new projects)\nfunction TodoCtrl($scope) {\n  $scope.todos = [];\n  $scope.add = function() { ... };\n}\n```\n\n```typescript\n// Modern Angular\n@Component({ selector: \"app-todo\", standalone: true, template: `...` })\nexport class TodoComponent {\n  todos: Todo[] = [];\n  add() { ... }\n}\n```\n\nWhen a job says **\"Angular\"** they mean modern unless they explicitly say **AngularJS**.",
    "whyUse": "**AngularJS vs Angular** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for AngularJS vs Angular when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Check package.json",
        "body": "`@angular/core` version ^19 = modern. angular.js CDN script tag = AngularJS."
      },
      {
        "title": "Bookmark angular.dev",
        "body": "Official docs — not random 2016 blog posts."
      },
      {
        "title": "Reject controllers",
        "body": "No $scope, no ng-controller — components only."
      },
      {
        "title": "CLI workflow",
        "body": "ng new, ng generate — AngularJS had none."
      },
      {
        "title": "Standalone default",
        "body": "New projects skip NgModules — another modern vs legacy signal."
      }
    ],
    "example": "Quick check when opening any \"Angular\" repo:\n\n```bash\ncat package.json | grep @angular/core\n# Modern: \"@angular/core\": \"^18.0.0\" or higher\n```",
    "realWorld": "Banks and governments ran AngularJS for years — migration to Angular 12+ is a multi-million dollar industry. New greenfield apps use Angular 17+ standalone.",
    "commonMistakes": "1. **YouTube tutorial from 2015** — likely AngularJS\n2. **angular.js script tag** — that's 1.x, not modern\n3. **\"Angular\" on resume without version** — interviewers will ask which\n4. **Copying NgModule-only patterns** — adapt to standalone\n5. **angular.io only** — redirects to angular.dev for modern content",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand AngularJS vs Angular by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the AngularJS vs Angular example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to AngularJS vs Angular: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain AngularJS vs Angular to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "AngularJS support ended…",
        "options": [
          "2020",
          "January 2022",
          "Never",
          "2026"
        ],
        "answer": 1
      },
      {
        "question": "Modern Angular uses…",
        "options": [
          "$scope controllers",
          "TypeScript components",
          "PHP",
          "jQuery"
        ],
        "answer": 1
      },
      {
        "question": "Official modern docs…",
        "options": [
          "angularjs.org",
          "angular.dev",
          "jquery.com",
          "react.dev"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular 17+</h1><p>Component-based, TypeScript, CLI</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "angular-cli-setup",
    "title": "Angular CLI Setup",
    "track": "angular",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 36,
    "summary": "Angular CLI scaffolds, serves, and builds your app — it's the standard workflow for every professional Angular developer. This lesson walks through install, ng new, and project structure.",
    "objectives": [
      "Install @angular/cli globally or via npx",
      "Create a project with ng new",
      "Run ng serve and open localhost:4200",
      "Navigate src/app and angular.json"
    ],
    "whatIs": "### Angular CLI = your project command center\n\n```bash\n# Install (or skip global — use npx)\nnpm install -g @angular/cli\n\n# Create app (interactive prompts)\nng new my-dashboard\n# ✔ Standalone? Yes\n# ✔ Routing? Yes\n# ✔ Styles? SCSS\n\ncd my-dashboard\nng serve\n# → http://localhost:4200\n```\n\n### Key generated files\n\n```\nmy-dashboard/\n├── angular.json      # build/serve/test config\n├── package.json      # @angular/core version\n├── src/\n│   ├── main.ts       # bootstrapApplication(AppComponent)\n│   ├── app/\n│   │   ├── app.component.ts\n│   │   ├── app.config.ts   # providers (router, http)\n│   │   └── app.routes.ts\n│   └── index.html\n└── tsconfig.json\n```\n\n**ng serve** — dev server with hot reload (like Next.js dev).\n**ng build** — compiles TypeScript, bundles, outputs to `dist/`.",
    "whyUse": "- **Standard structure** — every Angular team expects CLI layout\n- **Generators** — ng g c, ng g s create boilerplate correctly\n- **Optimized builds** — AOT compilation, tree-shaking in production\n- **Interview baseline** — 'how do you start an Angular project?' → ng new",
    "whenToUse": "**Reach for Angular CLI Setup when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Install CLI",
        "body": "node -v (18+), npm install -g @angular/cli, ng version."
      },
      {
        "title": "ng new",
        "body": "Choose standalone + routing + SCSS — defaults match modern best practice."
      },
      {
        "title": "ng serve",
        "body": "Dev server port 4200 — edit app.component.ts, browser auto-refreshes."
      },
      {
        "title": "Explore app.config.ts",
        "body": "provideRouter, provideHttpClient registered here."
      },
      {
        "title": "ng build",
        "body": "Creates dist/ — this folder deploys, not src/."
      }
    ],
    "example": "```bash\nng new devlearn-demo --routing --style=scss\ncd devlearn-demo\nng serve --open\nng build --configuration production\n```\n\nProduction build minifies and tree-shakes — never deploy ng serve output.",
    "realWorld": "Every enterprise Angular repo starts with CLI. Internal company schematics extend ng generate for standard components.",
    "commonMistakes": "1. **Manual project without CLI** — missing angular.json optimizations\n2. **Wrong Node version** — Angular 19 needs Node 18.19+; check angular.dev version guide\n3. **Skipping --routing** — painful to add router config later\n4. **Deploying src/ folder** — deploy dist/ only\n5. **Global CLI version mismatch** — npx @angular/cli@latest new app pins local version",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Angular CLI Setup by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Angular CLI Setup example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Angular CLI Setup: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Angular CLI Setup to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Create new Angular app…",
        "options": [
          "npm init only",
          "ng new",
          "index.html",
          "git init only"
        ],
        "answer": 1
      },
      {
        "question": "Dev server default port…",
        "options": [
          "3000",
          "4200",
          "8080",
          "5000"
        ],
        "answer": 1
      },
      {
        "question": "Production files in…",
        "options": [
          "src/",
          "dist/",
          "node_modules/",
          ".git/"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve → develop → ng build</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "ng-cli-commands",
    "title": "ng CLI Commands (serve, build, generate, test)",
    "track": "angular",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 34,
    "summary": "Daily Angular development revolves around a handful of CLI commands. This lesson maps ng serve, build, generate, and test to the workflow you'll use from day one through CI/CD.",
    "objectives": [
      "Run ng serve for development with hot reload",
      "Build production bundles with ng build",
      "Generate components and services with ng g",
      "Run unit tests with ng test"
    ],
    "whatIs": "### Command reference\n\n| Command | What it does |\n|---------|--------------|\n| `ng serve` | Dev server, watches files, rebuilds on save |\n| `ng build` | Compile to dist/ |\n| `ng build --configuration production` | Minified, AOT, optimized |\n| `ng generate component hero` | New component + files |\n| `ng g c hero` | Shorthand |\n| `ng g s api` | New service |\n| `ng g p truncate` | New pipe |\n| `ng test` | Jasmine unit tests (Karma or Vitest) |\n| `ng lint` | ESLint check |\n\n### Daily loop\n\n```\nng serve → edit code → ng test (optional) → ng build → deploy dist/\n```\n\n### Generate example\n\n```bash\nng g c features/user-card --standalone --inline-template\n# creates user-card.component.ts (+ spec, maybe html/scss)\n```\n\nCLI updates imports if configured — less manual wiring than copy-paste.",
    "whyUse": "**ng CLI Commands (serve, build, generate, test)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for ng CLI Commands (serve, build, generate, test) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "ng serve",
        "body": "Start of day — keep running in terminal tab."
      },
      {
        "title": "ng g c / ng g s",
        "body": "New feature — generate, don't copy-paste old component."
      },
      {
        "title": "ng build --configuration production",
        "body": "Verify build passes before PR."
      },
      {
        "title": "ng test --watch=false",
        "body": "CI mode — single run, exit code for pipeline."
      },
      {
        "title": "ng --help",
        "body": "Discover flags: ng generate component --help."
      }
    ],
    "example": "```bash\n# Clone → install → dev\nnpm install\nng serve\n\n# CI pipeline (pseudo)\nng test --watch=false --browsers=ChromeHeadless\nng build --configuration production\n```",
    "realWorld": "GitHub Actions on Angular repos: checkout → npm ci → ng test → ng build → upload dist/ artifact → deploy.",
    "commonMistakes": "1. **Deploy ng serve** — dev server, not production\n2. **Manual file creation** — wrong selector prefix, missing spec\n3. **Skipping ng test in CI** — regressions ship to prod\n4. **ng build without production flag** — larger, unoptimized bundles\n5. **Forgetting ng g shorthand** — ng g c vs typing generate component",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for ng CLI Commands (serve, build, generate, test).\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "ng g c hero creates…",
        "options": [
          "SQL table",
          "Component files",
          "Only CSS",
          "Docker image"
        ],
        "answer": 1
      },
      {
        "question": "Production deploy uses…",
        "options": [
          "ng serve",
          "ng build",
          "ng new",
          "ng lint only"
        ],
        "answer": 1
      },
      {
        "question": "Unit tests via…",
        "options": [
          "ng test",
          "ng deploy",
          "ng e2e only",
          "git test"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve · ng build · ng g · ng test</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "angular-schematics",
    "title": "Angular Schematics",
    "track": "angular",
    "level": "intermediate",
    "order": 5,
    "estimatedMinutes": 34,
    "summary": "Schematics are Angular CLI's code generation engine — every ng generate command runs a schematic that creates files and updates your project consistently.",
    "objectives": [
      "Explain what schematics are vs manual copy-paste",
      "Use ng generate with flags (--standalone, --skip-tests)",
      "Run library schematics (ng add @angular/material)",
      "Inspect generated files and config changes"
    ],
    "whatIs": "### Schematic = template + rules + logic\n\nWhen you run:\n\n```bash\nng generate component user-card --standalone --inline-template --skip-tests\n```\n\nThe CLI runs the **component schematic** which:\n1. Creates `user-card.component.ts` (and maybe html/scss)\n2. May update nearby files\n3. Applies naming conventions (prefix, path)\n\n```bash\nng add @angular/material   # runs Material setup schematic\nng generate @angular/material:table  # Material table schematic\n```\n\nLibraries ship **schematic collections** — not just Angular core.\n\n### Why not copy-paste?\n\nCopying old component misses:\n- Correct selector prefix (app vs lib prefix)\n- spec.ts file\n- Updated barrel exports\n- Project-specific lint rules\n\n### Custom schematics\n\nEnterprises publish `@company/ng-schematics` for standard page layouts, auth guards, API services.",
    "whyUse": "- **Consistency** — same file structure across 50 developers\n- **Speed** — seconds vs manual setup\n- **Library setup** — ng add configures angular.json, styles, providers\n- **Migrations** — ng update runs migration schematics between versions",
    "whenToUse": "**Reach for Angular Schematics when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "ng g c with flags",
        "body": "--standalone --inline-style --change-detection=OnPush."
      },
      {
        "title": "ng g s / ng g p",
        "body": "Service and pipe schematics add providedIn or standalone."
      },
      {
        "title": "ng add library",
        "body": "Material, Tailwind, SSR — automated setup."
      },
      {
        "title": "Dry run",
        "body": "ng g c hero --dry-run — preview without writing files."
      },
      {
        "title": "Read output",
        "body": "Verify CREATE lines — learn what schematic touched."
      }
    ],
    "example": "```bash\nng generate component shared/loading-spinner \\\n  --standalone \\\n  --inline-template \\\n  --export \\\n  --change-detection=OnPush\n```\n\n`--export` adds to barrel for library projects.",
    "realWorld": "Nx monorepos, Angular Material adoption, company-internal generators — all schematics under the hood.",
    "commonMistakes": "1. **Copy-paste components** — drift from team conventions\n2. **Wrong schematic collection** — ng g @scope/pkg:name syntax\n3. **Skipping --dry-run** on unfamiliar schematic\n4. **Manual angular.json edits** — ng add safer for integrations\n5. **Ignoring migration schematics** — ng update can break if skipped",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Angular Schematics by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Angular Schematics example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Angular Schematics: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Angular Schematics to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Schematics are…",
        "options": [
          "CSS frameworks",
          "Code generators with rules",
          "Databases",
          "Git hooks"
        ],
        "answer": 1
      },
      {
        "question": "ng generate uses…",
        "options": [
          "Manual paste",
          "Schematics",
          "SQL",
          "Webpack only"
        ],
        "answer": 1
      },
      {
        "question": "ng add @angular/material…",
        "options": [
          "Deletes app",
          "Runs setup schematic",
          "Only CSS",
          "Git push"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng generate = schematic templates</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "components-and-templates",
    "title": "Components & Templates",
    "track": "angular",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 42,
    "summary": "Components are Angular's fundamental unit — a TypeScript class paired with an HTML template. This lesson teaches @Component metadata, selectors, interpolation, and composition so you can build real UI pieces.",
    "objectives": [
      "Create a component with @Component decorator",
      "Use selector to embed child in parent template",
      "Bind class properties to template with {{ }}",
      "Keep logic in class, presentation in template"
    ],
    "whatIs": "### Component = class + template + metadata\n\n```typescript\n@Component({\n  selector: \"app-hero\",\n  standalone: true,\n  template: `\n    <h2>{{ hero.name }}</h2>\n    <p>Power level: {{ hero.power }}</p>\n  `,\n  styles: [`h2 { color: steelblue; font-weight: 600; }`],\n})\nexport class HeroComponent {\n  hero = { name: \"Alice\", power: 100 };\n}\n```\n\nParent uses the child via **selector**:\n\n```html\n<app-hero></app-hero>\n```\n\nAngular creates HeroComponent instance, runs its template, inserts result into parent's DOM.\n\n### @Component metadata\n\n| Option | Purpose |\n|--------|---------|\n| selector | CSS selector to activate component |\n| template | Inline HTML (or templateUrl for external file) |\n| styles | Inline CSS scoped to this component |\n| standalone | true = no NgModule needed |\n| imports | Other components/directives this template uses |\n\n### One-way data flow (display)\n\n```\nClass property hero.name  →  {{ hero.name }}  →  \"Alice\" on screen\n```\n\nWhen hero.name changes, Angular **change detection** updates the view.",
    "whyUse": "- **Reuse** — one HeroCard, list of 50 heroes\n- **Encapsulation** — styles don't leak globally (by default)\n- **Testability** — test class logic separately from template\n- **Team workflow** — designers work templates, devs work class",
    "whenToUse": "**Reach for Components & Templates when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "@Component decorator",
        "body": "Marks a TypeScript class as an Angular component — required."
      },
      {
        "title": "Define selector",
        "body": "selector: 'app-hero' → use as <app-hero> in parent HTML."
      },
      {
        "title": "Write template",
        "body": "HTML + {{ interpolation }} + Angular directives (later lessons)."
      },
      {
        "title": "Class properties",
        "body": "hero = { name, power } — template reads these directly."
      },
      {
        "title": "Compose components",
        "body": "App template contains <app-hero> — tree of nested components."
      }
    ],
    "example": "```typescript\n@Component({\n  selector: \"app-user-badge\",\n  standalone: true,\n  template: `\n    <span class=\"badge\">{{ user.name }}</span>\n    <span class=\"role\">{{ user.role }}</span>\n  `,\n  styles: [`\n    .badge { font-weight: bold; }\n    .role { color: #64748b; font-size: 0.875rem; }\n  `],\n})\nexport class UserBadgeComponent {\n  user = { name: \"Bob\", role: \"Admin\" };\n}\n```\n\n**styles** array scopes CSS to this component — .badge won't affect other components.",
    "realWorld": "Design systems at banks and SaaS companies ship component libraries — Button, Card, DataTable — each an Angular @Component consumed across apps.",
    "commonMistakes": "1. **Heavy logic in template** — {{ getData().map(...).filter(...) }} runs every change detection cycle; compute in class\n2. **Wrong selector** — selector 'app-hero' needs <app-hero>, not <hero> or #app-hero\n3. **Global CSS pollution** — use component styles or :host for scoping\n4. **Giant single component** — split early; 500-line templates are unmaintainable\n5. **Forgetting standalone imports** — child components must be in parent imports: [] array",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Components & Templates by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Components & Templates example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Components & Templates: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Components & Templates to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "A component consists of…",
        "options": [
          "SQL + Git",
          "Class + template + selector",
          "CSS only",
          "package.json"
        ],
        "answer": 1
      },
      {
        "question": "selector: 'app-hero' is used as…",
        "options": [
          "<app-hero>",
          "#app-hero only",
          "import hero",
          "ng serve"
        ],
        "answer": 0
      },
      {
        "question": "Template reads data from…",
        "options": [
          "MySQL",
          "Component class properties",
          "angular.json",
          "Git remote"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h2>{{ hero.name }}</h2><p>Power: {{ hero.power }}</p>`,\n})\nexport class AppComponent {\n  hero = { name: \"Alice\", power: 100 };\n}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "standalone-components",
    "title": "Standalone Components",
    "track": "angular",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 40,
    "summary": "Modern Angular (17+) uses standalone components by default — no NgModule required. This lesson explains standalone: true, the imports array, and bootstrapApplication so you understand today's Angular projects.",
    "objectives": [
      "Create standalone: true components",
      "Import dependencies directly on the component",
      "Contrast NgModule apps vs standalone apps",
      "Bootstrap app with bootstrapApplication(AppComponent)"
    ],
    "whatIs": "### Before standalone (legacy)\n\nAngular 2–16 often used **NgModules** — containers that declared which components/directives belonged together:\n\n```typescript\n@NgModule({\n  declarations: [HeroComponent],\n  imports: [CommonModule],\n  exports: [HeroComponent],\n})\nexport class HeroModule {}\n```\n\nExtra mental overhead — \"which module declares what?\"\n\n### Standalone (modern default)\n\n```typescript\n@Component({\n  standalone: true,\n  imports: [CommonModule, RouterLink, HeroComponent],\n  selector: \"app-card\",\n  template: `\n    <app-hero></app-hero>\n    <a routerLink=\"/home\">Home</a>\n  `,\n})\nexport class CardComponent {}\n```\n\nThe component **imports what its template needs** directly. No module wrapper.\n\n### Bootstrap\n\n```typescript\n// main.ts (Angular 17+)\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes), provideHttpClient()],\n});\n```\n\nNo AppModule.ts in new CLI projects.\n\n### When you still see NgModules\n\nLegacy enterprise apps migrating gradually. New DevLearn-style learning = **standalone only**.",
    "whyUse": "- **Less boilerplate** — fewer files, clearer dependencies\n- **Explicit imports** — open component, see exactly what template uses\n- **Lazy loading simpler** — loadComponent instead of loadChildren modules\n- **Official direction** — angular.dev docs assume standalone",
    "whenToUse": "**Reach for Standalone Components when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "standalone: true",
        "body": "Add to every new @Component — CLI does this automatically with ng generate."
      },
      {
        "title": "imports array",
        "body": "CommonModule for *ngIf/*ngFor, FormsModule for ngModel, other components."
      },
      {
        "title": "No declarations array",
        "body": "Unlike NgModule — you don't 'declare' components in a module."
      },
      {
        "title": "bootstrapApplication",
        "body": "main.ts bootstraps root AppComponent directly."
      },
      {
        "title": "ng generate flags",
        "body": "ng g c hero --standalone (default) — verify in generated file."
      }
    ],
    "example": "```typescript\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n\n@Component({\n  standalone: true,\n  imports: [CommonModule],\n  selector: \"app-root\",\n  template: `\n    <p *ngIf=\"show\">Standalone — no NgModule!</p>\n    <button (click)=\"show = !show\">Toggle</button>\n  `,\n})\nexport class AppComponent {\n  show = true;\n}\n```\n\n**CommonModule** provides *ngIf — must be in imports for standalone component.",
    "realWorld": "Every Angular CLI project since v17, Google's internal migration guides, and angular.dev examples use standalone. Job postings expect familiarity with both during transition period.",
    "commonMistakes": "1. **Old NgModule tutorials** — adapt: move imports to component imports: []\n2. **Forgetting imports** — *ngIf fails silently or errors without CommonModule\n3. **Importing in wrong place** — standalone imports go on @Component, not a separate module\n4. **Assuming NgModule is required** — it's not in modern Angular\n5. **Mixing patterns chaotically** — pick standalone for new code in same app when possible",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build React components for Standalone Components.\n\n**Part A — Render** — Create component returning JSX with heading + paragraph. Export and render in App.\n\n**Part B — Props** — Pass 2 props. Use them in JSX with `{prop}` syntax.\n\n**Part C — List** — Map array to 3 child elements with unique `key`.\n\n**Done when:** Sandpack renders without key warnings or errors.",
    "quiz": [
      {
        "question": "Standalone components skip…",
        "options": [
          "Templates",
          "NgModule wrapper",
          "TypeScript",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Default in Angular 17+ CLI…",
        "options": [
          "NgModules only",
          "Standalone components",
          "jQuery",
          "AngularJS"
        ],
        "answer": 1
      },
      {
        "question": "*ngIf requires importing…",
        "options": [
          "RouterModule",
          "CommonModule",
          "HttpClient",
          "NgRx"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>standalone: true</h1><p>No NgModule needed</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "template-syntax-interpolation",
    "title": "Template Syntax & Interpolation",
    "track": "angular",
    "level": "base",
    "order": 8,
    "estimatedMinutes": 34,
    "summary": "Interpolation {{ }} displays component data in the template — the simplest one-way binding and the first syntax every Angular developer learns.",
    "objectives": [
      "Display properties with {{ expression }}",
      "Call component methods in templates (carefully)",
      "Use expressions for simple formatting",
      "Understand one-way data flow from class to view"
    ],
    "whatIs": "### Interpolation syntax\n\n```html\n<h1>{{ title }}</h1>\n<p>Total: {{ price * quantity }}</p>\n<p>{{ formatDate(createdAt) }}</p>\n<p>User: {{ user?.name ?? 'Guest' }}</p>\n```\n\nAngular evaluates the **expression** inside `{{ }}` and converts result to string in the DOM.\n\n### Expression rules\n\nAllowed: math, ternary, property access, method calls, pipe chain.\nNot allowed: assignments (`x = 1`), `new`, `import`, `console.log`.\n\n### One-way flow\n\n```\nComponent class (source of truth)\n       ↓\n  {{ expression }}\n       ↓\n   DOM text node\n```\n\nUser typing in input does **not** update `title` via interpolation — need event binding or ngModel.\n\n### Pipes in interpolation\n\n```html\n{{ birthday | date:'mediumDate' }}\n{{ price | currency:'USD' }}\n```",
    "whyUse": "**Template Syntax & Interpolation** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Template Syntax & Interpolation when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Basic display",
        "body": "{{ title }} — bind class property."
      },
      {
        "title": "Math in template",
        "body": "{{ price * 1.2 }} — keep simple; complex math in class."
      },
      {
        "title": "Optional chaining",
        "body": "{{ user?.email }} — safe if user null."
      },
      {
        "title": "Method calls",
        "body": "{{ getLabel() }} — works but runs every change detection; prefer computed/signal."
      },
      {
        "title": "Pipe chain",
        "body": "{{ name | lowercase | slice:0:10 }}."
      }
    ],
    "example": "```typescript\n@Component({\n  template: `\n    <h1>{{ title }}</h1>\n    <p>Items: {{ items.length }}</p>\n    <p>Tax incl.: {{ (price * 1.2) | currency:'EUR' }}</p>\n  `,\n})\nexport class OrderComponent {\n  title = \"Checkout\";\n  price = 49.99;\n  items = [{ id: 1 }, { id: 2 }];\n}\n```",
    "realWorld": "Dashboard headers, order summaries, user greetings — interpolation everywhere alongside pipes.",
    "commonMistakes": "1. **Heavy getData() in {{ }}** — called every CD cycle; use pipe async or signal\n2. **HTML injection via interpolation** — {{ }} escapes HTML; use [innerHTML] carefully (XSS)\n3. **Expecting two-way** — interpolation is display only\n4. **Complex logic in template** — move to getter, computed, or pipe\n5. **Forgetting optional chaining** — runtime error if null",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Template Syntax & Interpolation by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Template Syntax & Interpolation example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Template Syntax & Interpolation: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Template Syntax & Interpolation to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Interpolation syntax…",
        "options": [
          "[[ ]]",
          "{{ }}",
          "<% %>",
          "${}"
        ],
        "answer": 1
      },
      {
        "question": "Interpolation direction…",
        "options": [
          "View to model",
          "Class to view",
          "HTTP to DB",
          "CSS to JS"
        ],
        "answer": 1
      },
      {
        "question": "Heavy logic belongs in…",
        "options": [
          "Template",
          "Component class or pipe",
          "index.html",
          "Git"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1><p>Total: {{ price * qty }}</p>`,\n})\nexport class AppComponent {\n  title = \"Order Summary\";\n  price = 9.99;\n  qty = 3;\n}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "data-binding",
    "title": "Data Binding (Property, Event, Two-way)",
    "track": "angular",
    "level": "base",
    "order": 9,
    "estimatedMinutes": 40,
    "summary": "Angular data binding connects your component class to the template — interpolation, property binding, event binding, and two-way ngModel. This lesson teaches all four directions with clear syntax.",
    "objectives": [
      "Use {{ }} interpolation for display",
      "Bind DOM properties with [property]=\"expression\"",
      "Handle user actions with (event)=\"handler()\"",
      "Apply two-way binding with [(ngModel)] and FormsModule"
    ],
    "whatIs": "### Four binding types\n\n| Type | Syntax | Direction | Example |\n|------|--------|-----------|---------|\n| Interpolation | `{{ expr }}` | Class → View | `{{ title }}` |\n| Property | `[prop]=\"expr\"` | Class → View | `[disabled]=\"!valid\"` |\n| Event | `(event)=\"fn()\"` | View → Class | `(click)=\"save()\"` |\n| Two-way | `[(ngModel)]=\"field\"` | Both | `[(ngModel)]=\"name\"` |\n\n### Property vs attribute\n\n```html\n<!-- WRONG — sets attribute \"disabled\" to string \"isDisabled\" -->\n<button disabled=\"isDisabled\">Save</button>\n\n<!-- RIGHT — sets DOM property disabled to boolean -->\n<button [disabled]=\"!isValid\">Save</button>\n```\n\n### Event binding\n\n```html\n<button (click)=\"count = count + 1\">Increment</button>\n<input (keyup.enter)=\"search()\">\n```\n\n**$event** — pass event object: `(click)=\"onClick($event)\"`\n\n### Two-way binding banana in a box\n\n```html\n<input [(ngModel)]=\"name\">\n```\n\nShorthand for:\n\n```html\n<input [ngModel]=\"name\" (ngModelChange)=\"name = $event\">\n```\n\nRequires **FormsModule** in standalone imports.\n\n```typescript\n@Component({\n  imports: [FormsModule],\n  template: `<input [(ngModel)]=\"email\"> <p>{{ email }}</p>`,\n})\nexport class AppComponent { email = \"\"; }\n```",
    "whyUse": "- **Sync view and model** — button states, form inputs, live previews\n- **Declarative UI** — template shows data flow clearly\n- **Foundation** — every directive and component builds on binding\n- **Forms** — ngModel starts template-driven forms; reactive uses different syntax",
    "whenToUse": "**Interpolation** for text display. **[prop]** for DOM properties (disabled, src, href). **(click)** for user actions. **[(ngModel)]** for simple two-way form fields — reactive forms use formControlName instead.",
    "steps": [
      {
        "title": "Interpolation",
        "body": "{{ title }} — display string/number from class."
      },
      {
        "title": "Property binding",
        "body": "[disabled]='!formValid' — boolean DOM property."
      },
      {
        "title": "Event binding",
        "body": "(click)='onSave()' — run method on user action."
      },
      {
        "title": "Import FormsModule",
        "body": "Required for [(ngModel)] in standalone component."
      },
      {
        "title": "Combine bindings",
        "body": "Input [(ngModel)] + button (click) clearing value — full mini form."
      }
    ],
    "example": "```html\n<img [src]=\"imageUrl\" [alt]=\"title\">\n<button [disabled]=\"saving\" (click)=\"save()\">\n  {{ saving ? 'Saving…' : 'Save' }}\n</button>\n```\n\nInterpolation inside button text updates when saving toggles.",
    "realWorld": "Toggle buttons, live search inputs, image galleries with [src], wizard step buttons with [disabled] — binding is in every Angular template.",
    "commonMistakes": "1. **disabled=\"isDisabled\"** without [] — always disabled string attribute\n2. **Forgetting FormsModule** for ngModel — template error\n3. **Mixing [(ngModel)] and formControlName** on same form — pick one form approach\n4. **Side effects in interpolation** — {{ loadData() }} calls every change detection\n5. **href on routerLink routes** — use routerLink for SPA navigation",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Wire user events for Data Binding (Property, Event, Two-way).\n\n**Part A — Click** — addEventListener on button. Log event.type and target.\n\n**Part B — Input** — Listen to input or keydown. Display live value in a span.\n\n**Part C — Cleanup** — Remove listener or explain when memory leak happens if you don't.\n\n**Done when:** Events fire once per action; live display updates.",
    "quiz": [
      {
        "question": "[disabled]=\"!valid\" sets…",
        "options": [
          "HTML attribute string",
          "DOM boolean property",
          "Database",
          "Route"
        ],
        "answer": 1
      },
      {
        "question": "(click) handles…",
        "options": [
          "Property changes",
          "User events",
          "HTTP only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Two-way binding syntax…",
        "options": [
          "{{}}",
          "[()]",
          "[(ngModel)]",
          "(())"
        ],
        "answer": 2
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule],\n  template: `\n    <input [(ngModel)]=\"name\" placeholder=\"Name\">\n    <p>Hello, {{ name || 'stranger' }}!</p>\n    <button (click)=\"name=''\">Clear</button>\n  `,\n})\nexport class AppComponent { name = \"\"; }"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "template-reference-variables",
    "title": "Template Reference Variables",
    "track": "angular",
    "level": "base",
    "order": 10,
    "estimatedMinutes": 30,
    "summary": "Template reference variables (#ref) give you handles to DOM elements and components inside a template — useful for forms, focus, and passing values without extra class properties.",
    "objectives": [
      "Declare #ref on elements and components",
      "Pass element values to methods",
      "Use #f=\"ngForm\" for form state",
      "Access ViewChild for parent-child DOM queries"
    ],
    "whatIs": "### #variable syntax\n\n```html\n<input #emailInput type=\"email\" value=\"alice@test.com\">\n<button (click)=\"send(emailInput.value)\">Send</button>\n\n<form #loginForm=\"ngForm\" (ngSubmit)=\"submit(loginForm)\">\n  <input name=\"user\" ngModel>\n</form>\n\n<app-child #childRef></app-child>\n<button (click)=\"childRef.refresh()\">Refresh child</button>\n```\n\n| Reference | Points to |\n|-----------|-----------|\n| #emailInput | HTMLInputElement |\n| #loginForm=\"ngForm\" | NgForm directive instance |\n| #childRef | Child component instance |\n\n### ngForm reference\n\n```html\n<form #f=\"ngForm\">\n  <button [disabled]=\"f.invalid\">Submit</button>\n</form>\n```\n\nAccess .valid, .value without FormGroup in class.\n\n### ViewChild (class side)\n\n```typescript\n@ViewChild(\"emailInput\") emailEl?: ElementRef<HTMLInputElement>;\n\nngAfterViewInit() {\n  this.emailEl?.nativeElement.focus();\n}\n```\n\nTemplate ref for same-template use; ViewChild when class needs access.",
    "whyUse": "- **Forms** — ngForm validity without reactive FormGroup\n- **Focus management** — autofocus input on modal open\n- **Call child methods** — #childRef without @Output event",
    "whenToUse": "**#ref in template** for same-template logic. **ViewChild** when component class needs DOM after view init. **Don't overuse** — prefer data binding when possible.",
    "steps": [
      {
        "title": "Element ref",
        "body": "#inp on input — use inp.value in (click) handler."
      },
      {
        "title": "ngForm ref",
        "body": "#f='ngForm' — f.invalid, f.value on submit."
      },
      {
        "title": "Component ref",
        "body": "#modal on app-modal — call modal.open()."
      },
      {
        "title": "ViewChild",
        "body": "@ViewChild('inp') in class — available ngAfterViewInit."
      },
      {
        "title": "Export as",
        "body": "#item='ngModel' — reference directive instance on input."
      }
    ],
    "example": "```html\n<input #q type=\"search\" (keyup.enter)=\"search(q.value)\">\n<p *ngIf=\"q.value.length < 3\">Type 3+ characters</p>\n```\n\nNo extra searchText property needed if only used on submit.",
    "realWorld": "Template Reference Variables appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **ViewChild in ngOnInit** — undefined until ngAfterViewInit\n2. **Same ref name twice** — duplicate #foo in one template errors\n3. **Overusing refs** — extra state in class often clearer\n4. **Forgetting ngForm export** — #f without =\"ngForm\" is just ElementRef\n5. **Direct DOM manipulation** — prefer binding; refs for focus/scroll exceptions",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for Template Reference Variables.\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
    "quiz": [
      {
        "question": "#myInput creates…",
        "options": [
          "CSS class",
          "Template reference variable",
          "Route param",
          "HTTP header"
        ],
        "answer": 1
      },
      {
        "question": "#f='ngForm' gives access to…",
        "options": [
          "Form validity state",
          "Git status",
          "Router",
          "Pipe"
        ],
        "answer": 0
      },
      {
        "question": "ViewChild available in…",
        "options": [
          "ngOnInit always",
          "ngAfterViewInit",
          "constructor",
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<input #nameInput value=\"Bob\">\n<button (click)=\"greet(nameInput.value)\">Greet</button>\n<p>{{ message }}</p>`,\n})\nexport class AppComponent {\n  message = \"\";\n  greet(v: string) { this.message = \"Hi, \" + v; }\n}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "input-output",
    "title": "@Input() and @Output()",
    "track": "angular",
    "level": "intermediate",
    "order": 11,
    "estimatedMinutes": 40,
    "summary": "@Input() and @Output() are how parent and child components communicate. This lesson teaches passing data down, emitting events up, and building reusable component libraries.",
    "objectives": [
      "Pass data to child with @Input() and property binding",
      "Emit events from child with @Output() and EventEmitter",
      "Handle child events in parent with (event)=\"handler($event)\"",
      "Treat @Input values as read-only in child components"
    ],
    "whatIs": "### Parent-child communication\n\n```\nParentComponent\n  │  [label]=\"text\"     ← @Input (data down)\n  │  (clicked)=\"onClick($event)\"  ← @Output (events up)\n  ▼\nChildComponent (ButtonComponent)\n```\n\n### Child component\n\n```typescript\n@Component({\n  selector: \"app-button\",\n  standalone: true,\n  template: `\n    <button (click)=\"handleClick()\">{{ label }}</button>\n  `,\n})\nexport class ButtonComponent {\n  @Input() label = \"Click me\";\n  @Input({ required: true }) variant!: \"primary\" | \"danger\";\n  @Output() clicked = new EventEmitter<string>();\n\n  handleClick() {\n    this.clicked.emit(\"button was clicked\");\n  }\n}\n```\n\n### Parent template\n\n```html\n<app-button\n  [label]=\"saveLabel\"\n  variant=\"primary\"\n  (clicked)=\"onSave($event)\">\n</app-button>\n```\n\n| Syntax | Direction | Meaning |\n|--------|-----------|---------|\n| [label]=\"expr\" | Parent → Child | Set @Input property |\n| (clicked)=\"fn($event)\" | Child → Parent | Listen to @Output event |\n| $event | — | Payload from EventEmitter |\n\n### React comparison\n\nReact: `<Button label={text} onClick={onSave} />`\nAngular: `<app-button [label]=\"text\" (clicked)=\"onSave($event)\">`",
    "whyUse": "- **Reusable components** — Button, Modal, Card work in any parent context\n- **Design systems** — same API across apps\n- **Clear data flow** — props down, events up (like React)\n- **Type safety** — @Input({ required: true }) catches missing props at compile time",
    "whenToUse": "**@Input** when child displays parent data (title, user, isOpen). **@Output** when child notifies parent (clicked, closed, submitted). **Avoid** deep prop drilling across 5+ levels — use service or state management instead.",
    "steps": [
      {
        "title": "Define @Input",
        "body": "@Input() label = 'default' — parent can override with [label]."
      },
      {
        "title": "Define @Output",
        "body": "@Output() saved = new EventEmitter<void>() — child calls .emit()."
      },
      {
        "title": "Parent property binding",
        "body": "[count]=\"parentCount\" passes current value to child."
      },
      {
        "title": "Parent event binding",
        "body": "(increment)=\"parentCount = parentCount + 1\" handles child event."
      },
      {
        "title": "Read-only inputs",
        "body": "Child should not mutate @Input object properties — emit event asking parent to change."
      }
    ],
    "example": "```typescript\n// counter-child.component.ts\n@Output() increment = new EventEmitter<number>();\n\nonAdd() {\n  this.increment.emit(this.step);\n}\n\n// parent template\n<app-counter-child [step]=\"1\" (increment)=\"total = total + $event\"></app-counter-child>\n<p>Total: {{ total }}</p>\n```",
    "realWorld": "Angular Material: <mat-button>, dialogs, tables — all Input/Output APIs. Internal design systems at enterprises expose dozens of reusable components this way.",
    "commonMistakes": "1. **Mutating @Input in child** — parent won't detect change with OnPush; emit event instead\n2. **Forgetting $event** — (clicked)=\"save()\" loses emitted payload\n3. **Two-way binding confusion** — [(ngModel)] is special sugar; @Input/@Output are explicit one-way + events\n4. **EventEmitter not generic** — new EventEmitter<number>() for typed payloads\n5. **Deep nesting** — 6 levels of @Input drilling; refactor with service or NgRx",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for @Input() and @Output().\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "@Input() passes data…",
        "options": [
          "Child to parent",
          "Parent to child",
          "To database",
          "To CSS file"
        ],
        "answer": 1
      },
      {
        "question": "@Output() typically uses…",
        "options": [
          "EventEmitter",
          "localStorage",
          "HttpClient",
          "NgModule"
        ],
        "answer": 0
      },
      {
        "question": "Parent listens to child event with…",
        "options": [
          "[event]",
          "(event)",
          "{{event}}",
          "*event"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<app-child [count]=\"n\" (increment)=\"n=$event\"></app-child><p>Parent count: {{ n }}</p>`,\n})\nexport class AppComponent {\n  n = 0;\n}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "structural-directives",
    "title": "Structural Directives (*ngIf, *ngFor)",
    "track": "angular",
    "level": "base",
    "order": 12,
    "estimatedMinutes": 42,
    "summary": "Structural directives change the DOM layout — *ngIf adds or removes elements, *ngFor loops collections. This lesson teaches the three core directives every Angular developer uses daily.",
    "objectives": [
      "Show and hide UI with *ngIf and else templates",
      "Render lists with *ngFor and trackBy",
      "Use ngSwitch for multiple discrete states",
      "Import CommonModule in standalone components"
    ],
    "whatIs": "### Structural vs attribute directives\n\n**Structural directives** change **which elements exist** in the DOM.\n**Attribute directives** change **how elements look or behave** (NgClass — different lesson).\n\nAngular rewrites structural directive syntax:\n\n```html\n<p *ngIf=\"isLoggedIn\">Welcome back!</p>\n```\n\nBecomes roughly:\n\n```html\n<ng-template [ngIf]=\"isLoggedIn\">\n  <p>Welcome back!</p>\n</ng-template>\n```\n\nThe `*` is syntactic sugar.\n\n### *ngIf — conditional DOM\n\n```html\n<p *ngIf=\"user; else guest\">Hello, {{ user.name }}</p>\n<ng-template #guest><p>Please log in</p></ng-template>\n```\n\n| isLoggedIn | DOM result |\n|------------|------------|\n| true | <p> exists |\n| false | <p> removed entirely (not just hidden) |\n\n**[hidden]=\"!show\"** keeps element in DOM with CSS display:none — different from *ngIf.\n\n### *ngFor — lists\n\n```html\n<li *ngFor=\"let item of items; let i = index; trackBy: trackById\">\n  {{ i + 1 }}. {{ item.name }}\n</li>\n```\n\n```typescript\ntrackById(_index: number, item: { id: number }) {\n  return item.id;\n}\n```\n\n**trackBy** tells Angular how to identify items — prevents destroying/recreating every <li> when array reference changes but ids are same.\n\n### *ngSwitch\n\n```html\n<div [ngSwitch]=\"status\">\n  <p *ngSwitchCase=\"'loading'\">Loading…</p>\n  <p *ngSwitchCase=\"'error'\">Something failed</p>\n  <p *ngSwitchDefault>Ready</p>\n</div>\n```\n\nCleaner than chained *ngIf for 3+ discrete states.",
    "whyUse": "- **Conditional UI** — auth gates, empty states, loading spinners\n- **Lists** — products, users, nav items — every app has collections\n- **Performance** — trackBy on large lists avoids DOM thrashing\n- **Readable templates** — *ngIf clearer than manual createElement",
    "whenToUse": "**ngIf** when element should not exist (unauthorized content, empty cart message). **ngFor** for any list. **ngSwitch** for status enums (loading | error | success). Import **CommonModule** in standalone components.",
    "steps": [
      {
        "title": "Import CommonModule",
        "body": "standalone: true, imports: [CommonModule] — provides NgIf, NgFor, NgSwitch."
      },
      {
        "title": "*ngIf basic",
        "body": "Toggle boolean in component — element appears/disappears from DOM."
      },
      {
        "title": "else template",
        "body": "*ngIf='items.length; else empty' with ng-template #empty."
      },
      {
        "title": "*ngFor loop",
        "body": "let item of items — display property in template."
      },
      {
        "title": "Add trackBy",
        "body": "Pass function returning unique id — inspect DOM when list updates."
      }
    ],
    "example": "```typescript\n@Component({\n  standalone: true,\n  imports: [CommonModule],\n  template: `\n    <ul>\n      <li *ngFor=\"let skill of skills; trackBy: trackBySkill\">{{ skill }}</li>\n    </ul>\n    <p *ngIf=\"skills.length === 0\">Add your first skill</p>\n  `,\n})\nexport class SkillsComponent {\n  skills = [\"HTML\", \"CSS\", \"Angular\"];\n\n  trackBySkill(_i: number, skill: string) {\n    return skill;\n  }\n}\n```",
    "realWorld": "E-commerce product grids, admin user tables, permission-based nav — *ngFor and *ngIf are in virtually every Angular template.",
    "commonMistakes": "1. **ngIf vs hidden** — ngIf removes from DOM; hidden keeps it (screen readers, performance differ)\n2. **No trackBy on 100+ items** — entire list re-renders on small data change\n3. **ngFor without 'let'** — syntax *ngFor=\"item of items\" is wrong; need let item\n4. **Mutating array in place without signal/change detection** — sometimes need new array reference\n5. **Logic in *ngFor template** — filter in component, not *ngFor=\"let x of items.filter(...)\" every CD cycle",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Structural Directives (*ngIf, *ngFor) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Structural Directives (*ngIf, *ngFor) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Structural Directives (*ngIf, *ngFor): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Structural Directives (*ngIf, *ngFor) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "*ngIf when false…",
        "options": [
          "Hides with CSS",
          "Removes element from DOM",
          "Fetches HTTP",
          "Routes away"
        ],
        "answer": 1
      },
      {
        "question": "*ngFor correct syntax…",
        "options": [
          "*ngFor='item of items'",
          "*ngFor='let item of items'",
          "*loop='items'",
          "*each items"
        ],
        "answer": 1
      },
      {
        "question": "trackBy improves…",
        "options": [
          "Git commits",
          "List re-render performance",
          "SQL queries",
          "Routing"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `\n    <ul><li *ngFor=\"let s of skills\">{{ s }}</li></ul>\n    <p *ngIf=\"skills.length === 0\">No skills yet</p>\n  `,\n})\nexport class AppComponent { skills = [\"HTML\", \"CSS\", \"Angular\"]; }"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "builtin-directives",
    "title": "Attribute Directives (NgClass, NgStyle, ngModel)",
    "track": "angular",
    "level": "intermediate",
    "order": 13,
    "estimatedMinutes": 36,
    "summary": "Attribute directives change element appearance and behavior — NgClass, NgStyle, and ngModel are the built-in directives you use alongside structural *ngIf and *ngFor.",
    "objectives": [
      "Toggle CSS classes with [ngClass]",
      "Set inline styles with [ngStyle]",
      "Use [(ngModel)] for two-way form binding",
      "Import FormsModule or NgClass from @angular/common"
    ],
    "whatIs": "### Attribute vs structural\n\n**Structural** (*ngIf) — adds/removes DOM nodes.\n**Attribute** (ngClass) — changes existing element.\n\n### NgClass\n\n```html\n<div [ngClass]=\"{ active: isActive, error: hasError }\">...</div>\n<div [ngClass]=\"isActive ? 'on' : 'off'\">...</div>\n<div class=\"base\" [class.highlight]=\"selected\">...</div>\n```\n\n`[class.foo]=\"bool\"` — single class shorthand often enough.\n\n### NgStyle\n\n```html\n<p [ngStyle]=\"{ color: error ? 'red' : 'green', fontSize: '14px' }\">Status</p>\n```\n\nPrefer CSS classes over NgStyle when possible — easier to maintain.\n\n### ngModel (two-way)\n\n```html\n<input [(ngModel)]=\"email\" name=\"email\">\n```\n\nRequires **FormsModule** in standalone imports.\n\n```typescript\nimports: [FormsModule, CommonModule]\n```",
    "whyUse": "**Attribute Directives (NgClass, NgStyle, ngModel)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**ngClass** multiple conditional classes. **[class.x]** single toggle. **ngModel** simple forms. **Reactive forms** for complex — formControlName instead of ngModel.",
    "steps": [
      {
        "title": "ngClass object",
        "body": "{ active: isOn } — keys are class names."
      },
      {
        "title": "class shorthand",
        "body": "[class.active]='isOn' — preferred for one class."
      },
      {
        "title": "ngStyle",
        "body": "Dynamic color/width — sparingly."
      },
      {
        "title": "ngModel setup",
        "body": "FormsModule + name attribute on input."
      },
      {
        "title": "Combine",
        "body": "[ngClass] on input showing valid/invalid state."
      }
    ],
    "example": "```html\n<button\n  [ngClass]=\"{ 'btn-primary': !saving, 'btn-loading': saving }\"\n  [disabled]=\"saving\"\n  (click)=\"save()\">\n  Save\n</button>\n```",
    "realWorld": "Form field error borders, active nav tab, disabled button states — NgClass in every admin UI.",
    "commonMistakes": "1. **ngModel without name** — required in forms\n2. **ngModel + reactive FormGroup** — don't mix on same form\n3. **NgStyle for everything** — use CSS classes\n4. **Forgetting FormsModule** — ngModel won't work\n5. **ngClass string typo** — object keys must match CSS class names exactly",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Attribute Directives (NgClass, NgStyle, ngModel) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Attribute Directives (NgClass, NgStyle, ngModel) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Attribute Directives (NgClass, NgStyle, ngModel): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Attribute Directives (NgClass, NgStyle, ngModel) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "[ngClass] accepts object of…",
        "options": [
          "HTTP headers",
          "class: boolean pairs",
          "routes",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "ngModel requires…",
        "options": [
          "FormsModule",
          "RouterModule only",
          "NgRx",
          "HttpClient"
        ],
        "answer": 0
      },
      {
        "question": "NgStyle sets…",
        "options": [
          "Routes",
          "Inline styles",
          "Database",
          "Git branches"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `<p [ngClass]=\"{ highlight: active }\">Toggle me</p>\n<button (click)=\"active=!active\">Toggle</button>`,\n})\nexport class AppComponent { active = false; }"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "pipes-builtin",
    "title": "Built-in Pipes",
    "track": "angular",
    "level": "intermediate",
    "order": 14,
    "estimatedMinutes": 34,
    "summary": "Pipes transform displayed values without changing the source data — dates, currency, uppercase, and AsyncPipe for Observables.",
    "objectives": [
      "Use pipe syntax {{ value | pipeName }}",
      "Apply DatePipe, CurrencyPipe, DecimalPipe",
      "Chain multiple pipes",
      "Use async pipe for Observables in templates"
    ],
    "whatIs": "### Pipe syntax\n\n```html\n{{ today | date:'mediumDate' }}\n{{ price | currency:'USD':'symbol' }}\n{{ name | uppercase }}\n{{ ratio | percent:'1.1-2' }}\n{{ users$ | async }}\n```\n\n**value | pipe:arg1:arg2** — pipe receives value + optional args.\n\n### Common built-in pipes\n\n| Pipe | Example |\n|------|---------|\n| DatePipe | date:'short', 'yyyy-MM-dd' |\n| CurrencyPipe | currency:'EUR' |\n| UpperCasePipe | uppercase |\n| LowerCasePipe | lowercase |\n| DecimalPipe | number:'1.2-2' |\n| PercentPipe | percent |\n| AsyncPipe | observable$ \\| async |\n| JsonPipe | object \\| json (debug) |\n\n### AsyncPipe — critical\n\n```html\n<ul>\n  <li *ngFor=\"let u of users$ | async\">{{ u.name }}</li>\n</ul>\n```\n\nSubscribes, unwraps latest value, unsubscribes on destroy — no manual subscribe in component.\n\n### Chain pipes\n\n```html\n{{ message | lowercase | slice:0:50 }}\n```\n\nLeft to right: lowercase first, then slice.",
    "whyUse": "**Built-in Pipes** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Built-in Pipes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Date + currency",
        "body": "new Date() and 99.99 with pipes in template."
      },
      {
        "title": "Import for standalone",
        "body": "DatePipe, CurrencyPipe in imports: [] if not using CommonModule."
      },
      {
        "title": "AsyncPipe",
        "body": "users$ | async — remove manual subscribe."
      },
      {
        "title": "Chain",
        "body": "name | lowercase | slice:0:10."
      },
      {
        "title": "Pure default",
        "body": "Built-in pipes pure — only re-run when input reference changes."
      }
    ],
    "example": "```typescript\n@Component({\n  imports: [CommonModule, AsyncPipe, CurrencyPipe, DatePipe],\n  template: `\n    <p>Order date: {{ orderedAt | date:'medium' }}</p>\n    <p>Total: {{ total | currency:'USD' }}</p>\n    <p *ngIf=\"profile$ | async as p\">Hello, {{ p.name }}</p>\n  `,\n})\nexport class ReceiptComponent {\n  orderedAt = new Date();\n  total = 149.5;\n  profile$ = this.api.getProfile();\n}\n```",
    "realWorld": "E-commerce receipts, localized dashboards, async user menu from API — pipes daily.",
    "commonMistakes": "1. **Manual subscribe instead of async pipe** — leak risk\n2. **Transforming in component** — duplicate logic; use pipe or shared formatter\n3. **Impure custom pipes** — run every CD; expensive\n4. **Wrong date format string** — check DatePipe docs\n5. **async pipe twice on same Observable** — two subscriptions; use *ngIf=\"data$ | async as data\"",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice Angular templates for Built-in Pipes.\n\n**Part A — Bind** — Add interpolation `{{ }}` and one property binding `[ ]`.\n\n**Part B — Event** — Add `(click)` handler updating component property shown in template.\n\n**Part C — List** — Render array with @for or *ngFor. Show empty state when array is [].\n\n**Done when:** Template updates when property changes; list renders correctly.",
    "quiz": [
      {
        "question": "Pipe syntax…",
        "options": [
          "pipe(value)",
          "value | pipe",
          "value -> pipe",
          "pipe.value"
        ],
        "answer": 1
      },
      {
        "question": "AsyncPipe works with…",
        "options": [
          "Strings only",
          "Observables",
          "CSS files",
          "Routes only"
        ],
        "answer": 1
      },
      {
        "question": "CurrencyPipe formats…",
        "options": [
          "Dates",
          "Money",
          "Routes",
          "HTTP status"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\nimport { CommonModule, CurrencyPipe, DatePipe } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule, CurrencyPipe, DatePipe],\n  template: `<p>{{ today | date:'mediumDate' }}</p>\n<p>{{ price | currency:'USD' }}</p>`,\n})\nexport class AppComponent { today = new Date(); price = 49.99; }"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "custom-pipes",
    "title": "Custom Pipes",
    "track": "angular",
    "level": "intermediate",
    "order": 15,
    "estimatedMinutes": 32,
    "summary": "Custom pipes let you extract reusable display logic — truncate, highlight, relative time — into a @Pipe class used across templates.",
    "objectives": [
      "Create @Pipe with name and standalone: true",
      "Implement PipeTransform transform() method",
      "Import pipe in component imports array",
      "Understand pure vs impure pipes"
    ],
    "whatIs": "### Custom pipe anatomy\n\n```typescript\nimport { Pipe, PipeTransform } from \"@angular/core\";\n\n@Pipe({\n  name: \"truncate\",\n  standalone: true,\n})\nexport class TruncatePipe implements PipeTransform {\n  transform(value: string, limit = 30, suffix = \"…\"): string {\n    if (!value) return \"\";\n    return value.length > limit\n      ? value.slice(0, limit) + suffix\n      : value;\n  }\n}\n```\n\n```html\n<p>{{ longBio | truncate:80 }}</p>\n```\n\n### Register in component\n\n```typescript\n@Component({\n  imports: [TruncatePipe],\n  template: `{{ text | truncate:50 }}`,\n})\n```\n\n### Pure (default) vs impure\n\n| | Pure | Impure |\n|---|------|--------|\n| Runs when | Input reference changes | Every change detection |\n| Performance | Good | Can be slow |\n| Use | String/number transform | Rare — stateful transforms |\n\n`@Pipe({ pure: false })` — use sparingly.\n\n### CLI\n\n```bash\nng g p truncate --standalone\n```",
    "whyUse": "**Custom Pipes** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Custom Pipes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "@Pipe decorator",
        "body": "name: 'truncate' — template uses | truncate."
      },
      {
        "title": "transform()",
        "body": "First arg: value. Rest: pipe arguments."
      },
      {
        "title": "standalone + imports",
        "body": "Add pipe to component imports: [TruncatePipe]."
      },
      {
        "title": "Unit test",
        "body": "Test pipe class directly — no TestBed needed."
      },
      {
        "title": "Stay pure",
        "body": "Default pure: true — no internal mutable state."
      }
    ],
    "example": "```typescript\n@Pipe({ name: \"reverse\", standalone: true })\nexport class ReversePipe implements PipeTransform {\n  transform(value: string): string {\n    return value.split(\"\").reverse().join(\"\");\n  }\n}\n// {{ 'Angular' | reverse }} → ralgnA\n```",
    "realWorld": "Custom Pipes appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Impure pipe doing heavy work** — slows entire app\n2. **Not standalone / not imported** — pipe unknown in template\n3. **Side effects in transform** — pipes should be pure functions\n4. **Duplicating built-ins** — don't reinvent date pipe\n5. **Stateful pipe** — anti-pattern; use service + signal",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice Angular templates for Custom Pipes.\n\n**Part A — Bind** — Add interpolation `{{ }}` and one property binding `[ ]`.\n\n**Part B — Event** — Add `(click)` handler updating component property shown in template.\n\n**Part C — List** — Render array with @for or *ngFor. Show empty state when array is [].\n\n**Done when:** Template updates when property changes; list renders correctly.",
    "quiz": [
      {
        "question": "Custom pipe implements…",
        "options": [
          "PipeTransform",
          "Component",
          "HttpInterceptor",
          "Route"
        ],
        "answer": 0
      },
      {
        "question": "Pure pipe runs when…",
        "options": [
          "Every CD cycle always",
          "Input to transform changes",
          "Never",
          "HTTP only"
        ],
        "answer": 1
      },
      {
        "question": "Declare with…",
        "options": [
          "@Pipe",
          "@Input",
          "@Injectable only",
          "@Route"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<p>{{ 'Hello Angular' | uppercase }}</p><p>Use @Pipe to build truncate, reverse, etc.</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "services-dependency-injection",
    "title": "Services & Dependency Injection",
    "track": "angular",
    "level": "base",
    "order": 16,
    "estimatedMinutes": 45,
    "summary": "Services hold shared business logic and data access. Angular's Dependency Injection (DI) creates and injects them automatically — this lesson teaches @Injectable, constructor injection, and why components should stay thin.",
    "objectives": [
      "Create an @Injectable service with providedIn: 'root'",
      "Inject service via constructor(private svc: MyService)",
      "Move HTTP and business logic out of components",
      "Explain singleton vs component-scoped providers"
    ],
    "whatIs": "### Problem: fat components\n\n```typescript\n// BAD — component does everything\nexport class UserListComponent {\n  users: User[] = [];\n  ngOnInit() {\n    fetch('/api/users').then(r => r.json()).then(data => this.users = data);\n  }\n}\n```\n\nHard to test, reuse, or swap API implementation.\n\n### Solution: services + DI\n\n```typescript\n@Injectable({ providedIn: \"root\" })\nexport class UserService {\n  constructor(private http: HttpClient) {}\n\n  getUsers() {\n    return this.http.get<User[]>(\"/api/users\");\n  }\n}\n\n@Component({...})\nexport class UserListComponent {\n  users$ = this.userService.getUsers();\n\n  constructor(private userService: UserService) {}\n}\n```\n\nAngular's **injector** sees constructor(UserService), creates or reuses UserService instance, passes it in.\n\n### providedIn scopes\n\n| Value | Meaning |\n|-------|---------|\n| 'root' | One instance for entire app (singleton) |\n| 'platform' | Shared across multiple Angular apps on page (rare) |\n| Component providers: [] | New instance per component instance |\n\n### DI is Angular's superpower\n\nSame pattern for HttpClient, Router, FormBuilder — you **ask in constructor**, Angular **provides**. NestJS copied this pattern for Node.js backends.",
    "whyUse": "- **Separation of concerns** — component = UI, service = data/logic\n- **Testability** — mock UserService in component tests\n- **Reuse** — one AuthService injected in 20 components\n- **Swappable implementations** — provide different service in tests vs prod",
    "whenToUse": "**Always** for HTTP calls, auth state, caching, shared utilities. **Inject** in components, other services, pipes (with inject() function in modern Angular).",
    "steps": [
      {
        "title": "ng generate service",
        "body": "ng g s user — creates user.service.ts with @Injectable."
      },
      {
        "title": "providedIn: 'root'",
        "body": "Singleton — one UserService for whole app."
      },
      {
        "title": "Constructor injection",
        "body": "constructor(private userService: UserService) — private shorthand creates + assigns field."
      },
      {
        "title": "Delegate from component",
        "body": "Component calls this.userService.getUsers() — no fetch in component."
      },
      {
        "title": "Test with mock",
        "body": "TestBed provides fake UserService returning test data."
      }
    ],
    "example": "```typescript\n@Injectable({ providedIn: \"root\" })\nexport class CartService {\n  private items: CartItem[] = [];\n\n  add(item: CartItem) {\n    this.items = [...this.items, item];\n  }\n\n  getTotal() {\n    return this.items.reduce((sum, i) => sum + i.price, 0);\n  }\n}\n\n@Component({\n  selector: \"app-cart\",\n  standalone: true,\n  template: `<p>Total: {{ cart.getTotal() | currency }}</p>`,\n})\nexport class CartComponent {\n  constructor(public cart: CartService) {}\n}\n```",
    "realWorld": "Every production Angular app: AuthService, ApiService, NotificationService. Google's internal style guides mandate services for data access. Same DI pattern in NestJS backend.",
    "commonMistakes": "1. **HttpClient in component** — move to ApiService immediately\n2. **new UserService() manually** — breaks DI; let Angular inject\n3. **Circular dependencies** — ServiceA injects B, B injects A; refactor or use forwardRef\n4. **Storing UI state in root service carelessly** — global mutable state causes bugs; consider signals/NgRx for complex state\n5. **Forgetting providedIn** — service won't be tree-shakable; always use providedIn: 'root' unless component scope needed",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Inject a service into a component and display its data.\n\n**Part A — Service** — Create `DataService` with `getItems()` returning string array. Inject in component constructor or `inject()`.\n\n**Part B — Template** — Render items with `@for` or `*ngFor`. Show empty message when array length is 0.\n\n**Part C — Test** — Swap service provider in component metadata with mock returning `['test']`.\n\n**Done when:** List renders from service; mock provider changes output.",
    "quiz": [
      {
        "question": "Services use decorator…",
        "options": [
          "@Component",
          "@Injectable",
          "@Pipe",
          "@Route"
        ],
        "answer": 1
      },
      {
        "question": "providedIn: 'root' creates…",
        "options": [
          "New instance per click",
          "App-wide singleton",
          "Per-route instance",
          "No instance"
        ],
        "answer": 1
      },
      {
        "question": "Inject service via…",
        "options": [
          "constructor parameter",
          "CSS class",
          "HTML id",
          "git push"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Services + DI</h1><p>constructor(private api: ApiService)</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "routing-navigation",
    "title": "Routing & Navigation",
    "track": "angular",
    "level": "intermediate",
    "order": 17,
    "estimatedMinutes": 44,
    "summary": "Angular Router turns your app into a multi-view SPA without full page reloads. This lesson teaches routes, router-outlet, routerLink, and route parameters — the navigation backbone of every Angular app.",
    "objectives": [
      "Configure a Routes array with path and component",
      "Place router-outlet where routed views render",
      "Navigate with routerLink and Router.navigate()",
      "Read route params with ActivatedRoute"
    ],
    "whatIs": "### SPA navigation\n\nTraditional links (`<a href=\"/about\">`) reload the entire page. Angular **Router** swaps components client-side — faster, preserves app state.\n\n```typescript\n// app.routes.ts\nexport const routes: Routes = [\n  { path: \"\", component: HomeComponent },\n  { path: \"about\", component: AboutComponent },\n  { path: \"users/:id\", component: UserDetailComponent },\n  { path: \"**\", component: NotFoundComponent },\n];\n```\n\n```typescript\n// app.config.ts\nexport const appConfig = {\n  providers: [provideRouter(routes)],\n};\n```\n\n### Template\n\n```html\n<nav>\n  <a routerLink=\"/\">Home</a>\n  <a routerLink=\"/about\">About</a>\n  <a [routerLink]=\"['/users', userId]\">My Profile</a>\n</nav>\n\n<router-outlet></router-outlet>\n```\n\n**router-outlet** is a placeholder — Angular renders the active route's component there.\n\n### Route parameters\n\n```typescript\nconstructor(private route: ActivatedRoute) {}\n\nngOnInit() {\n  const id = this.route.snapshot.paramMap.get(\"id\");\n  // or reactive: this.route.paramMap.subscribe(...)\n}\n```\n\nURL /users/42 → param id = \"42\".",
    "whyUse": "- **SPA UX** — instant view switches, no white flash reload\n- **Bookmarkable URLs** — /users/42 is shareable\n- **Lazy loading** — load feature code only when route visited\n- **Guards** — protect /admin before rendering (next lessons)",
    "whenToUse": "**Reach for Routing & Navigation when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Define routes",
        "body": "path string + component (or loadChildren for lazy)."
      },
      {
        "title": "provideRouter",
        "body": "Register routes in app.config.ts providers."
      },
      {
        "title": "router-outlet",
        "body": "Exactly one main outlet in app shell (nested outlets possible later)."
      },
      {
        "title": "routerLink",
        "body": "Declarative nav — Angular handles click without page reload."
      },
      {
        "title": "Programmatic nav",
        "body": "constructor(private router: Router) {} this.router.navigate(['/users', id]);"
      }
    ],
    "example": "```typescript\n// Navigate after form save\nasync onSave() {\n  await this.api.save(this.form.value);\n  this.router.navigate([\"/users\", this.userId]);\n}\n\n// Template active link styling\n<a routerLink=\"/about\" routerLinkActive=\"active\">About</a>\n```\n\n**routerLinkActive** adds CSS class when route matches — standard nav pattern.",
    "realWorld": "Every Angular enterprise app: /dashboard, /reports, /settings, /users/:id. Same Router API whether app has 5 or 500 routes.",
    "commonMistakes": "1. **Missing router-outlet** — route changes but nothing visible\n2. **href instead of routerLink** — full page reload defeats SPA\n3. **Wrong path order** — catch-all ** must be last route\n4. **Forgetting RouterModule/RouterLink import** — standalone needs RouterLink in imports: []\n5. **Subscribing paramMap without unsubscribe** — use switchMap + async pipe or takeUntilDestroyed",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Routing & Navigation by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Routing & Navigation example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Routing & Navigation: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Routing & Navigation to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "router-outlet renders…",
        "options": [
          "CSS",
          "Active route component",
          "HTTP response",
          "package.json"
        ],
        "answer": 1
      },
      {
        "question": "routerLink vs href…",
        "options": [
          "Same behavior",
          "routerLink = client-side SPA nav",
          "href is required",
          "Neither works"
        ],
        "answer": 1
      },
      {
        "question": "Route param /users/:id — read id via…",
        "options": [
          "CSS",
          "ActivatedRoute paramMap",
          "ngModel",
          "FormBuilder"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<nav><a routerLink=\"/\">Home</a> | <a routerLink=\"/about\">About</a></nav>\n<router-outlet></router-outlet>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "route-guards",
    "title": "Route Guards",
    "track": "angular",
    "level": "intermediate",
    "order": 18,
    "estimatedMinutes": 38,
    "summary": "Route guards control whether navigation is allowed — protect admin routes, confirm unsaved changes, and preload data before a view renders.",
    "objectives": [
      "Implement CanActivateFn for auth checks",
      "Use CanDeactivate for unsaved form warnings",
      "Return boolean, UrlTree, or Observable",
      "Register guards in route config"
    ],
    "whatIs": "### Guard types\n\n| Guard | Question it answers |\n|-------|---------------------|\n| **canActivate** | Can user enter this route? |\n| **canDeactivate** | Can user leave? (unsaved data) |\n| **canMatch** | Should this route config match URL? |\n| **resolve** | Pre-fetch data before component loads |\n\n### Functional guard (modern)\n\n```typescript\nexport const authGuard: CanActivateFn = () => {\n  const auth = inject(AuthService);\n  const router = inject(Router);\n  if (auth.isLoggedIn()) return true;\n  return router.createUrlTree([\"/login\"]);\n};\n```\n\n```typescript\n{ path: \"admin\", canActivate: [authGuard], component: AdminComponent }\n```\n\nReturn `false` blocks navigation. **UrlTree** redirects to login.\n\n### CanDeactivate example\n\n```typescript\nexport const unsavedGuard: CanDeactivateFn<EditComponent> = (component) => {\n  if (!component.isDirty) return true;\n  return confirm(\"Discard unsaved changes?\");\n};\n```\n\n### Async guards\n\nReturn `Observable<boolean>` or `Promise<boolean>` when checking server-side permissions.",
    "whyUse": "- **Security** — don't render admin UI before auth check\n- **UX** — warn before losing form data\n- **Data** — resolve user profile before showing page\n- **Interview staple** — senior Angular explains guards clearly",
    "whenToUse": "**canActivate** on /admin, /settings. **canDeactivate** on long forms. **resolve** for critical route data (less common with signals + resolver alternatives).",
    "steps": [
      {
        "title": "authGuard inject()",
        "body": "inject(AuthService) in functional guard — no class needed."
      },
      {
        "title": "UrlTree redirect",
        "body": "return router.createUrlTree(['/login']) — cleaner than manual navigate."
      },
      {
        "title": "Route config",
        "body": "canActivate: [authGuard] on protected routes."
      },
      {
        "title": "canDeactivate",
        "body": "Component exposes isDirty — guard prompts user."
      },
      {
        "title": "Test guard",
        "body": "Unit test with TestBed.runInInjectionContext."
      }
    ],
    "example": "```typescript\nexport const roleGuard = (role: string): CanActivateFn => () => {\n  const auth = inject(AuthService);\n  return auth.hasRole(role) || inject(Router).createUrlTree([\"/forbidden\"]);\n};\n\n{ path: \"reports\", canActivate: [roleGuard(\"admin\")], component: ReportsComponent }\n```",
    "realWorld": "Banking apps: authGuard + MFA check. SaaS: canDeactivate on document editor. Enterprise: role-based route trees.",
    "commonMistakes": "1. **Auth check only in component** — route already loaded, flash of forbidden UI\n2. **Guard as component method** — must be CanActivateFn / injectable\n3. **Forgetting UrlTree** — manual router.navigate in guard races navigation\n4. **Async guard not returning Observable** — navigation hangs\n5. **Guard on every route** — parent canActivate protects children",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Route Guards by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Route Guards example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Route Guards: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Route Guards to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "CanActivate checks…",
        "options": [
          "CSS validity",
          "If user can enter route",
          "npm version",
          "Pipe purity"
        ],
        "answer": 1
      },
      {
        "question": "CanDeactivate used for…",
        "options": [
          "Login page",
          "Unsaved changes warning",
          "Currency format",
          "HTTP GET"
        ],
        "answer": 1
      },
      {
        "question": "Redirect in guard via…",
        "options": [
          "alert()",
          "UrlTree from createUrlTree",
          "innerHTML",
          "ngModel"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Route Guards</h1><p>CanActivate · CanDeactivate · CanMatch</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "lazy-loading",
    "title": "Lazy Loading Routes",
    "track": "angular",
    "level": "advanced",
    "order": 19,
    "estimatedMinutes": 36,
    "summary": "Lazy loading splits your app into chunks loaded on demand — users download admin code only when they visit /admin, shrinking initial bundle size.",
    "objectives": [
      "Configure loadChildren or loadComponent for lazy routes",
      "Explain bundle splitting benefits",
      "Identify features worth lazy loading",
      "Measure bundle size with ng build --stats-json"
    ],
    "whatIs": "### Eager vs lazy\n\n**Eager** — all code in initial bundle (slow first load).\n**Lazy** — route visited → chunk downloaded → component shown.\n\n```typescript\n// Standalone lazy component (modern)\n{\n  path: \"admin\",\n  loadComponent: () =>\n    import(\"./admin/admin-dashboard.component\").then(m => m.AdminDashboardComponent),\n}\n\n// Lazy route file\n{\n  path: \"reports\",\n  loadChildren: () =>\n    import(\"./reports/reports.routes\").then(m => m.REPORTS_ROUTES),\n}\n```\n\n`reports.routes.ts` exports child Routes array — feature isolated.\n\n### Bundle impact\n\n```\nInitial: home + shell     ~200kb\nLazy admin chunk          +150kb (only if user visits /admin)\n```\n\n### When to lazy load\n\n| Lazy load | Eager load |\n|-----------|------------|\n| Admin, reports, settings | Home, login, core shell |\n| Rarely used features | Critical path |\n| Large chart libraries | Small shared components |",
    "whyUse": "- **Faster first paint** — mobile users on slow networks\n- **Code splitting** — webpack/esbuild automatic chunks\n- **roadmap.sh requirement** — standard senior topic\n- **Scale** — 200-route apps impossible as single bundle",
    "whenToUse": "**Reach for Lazy Loading Routes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "loadComponent",
        "body": "Single standalone component lazy import."
      },
      {
        "title": "loadChildren + routes file",
        "body": "Feature folder with reports.routes.ts."
      },
      {
        "title": "ng build",
        "body": "Inspect dist/ — separate chunk files per lazy route."
      },
      {
        "title": "Preloading",
        "body": "withPreloading(PreloadAllModules) — optional background load."
      },
      {
        "title": "Measure",
        "body": "ng build --stats-json — webpack-bundle-analyzer."
      }
    ],
    "example": "```typescript\n// app.routes.ts\nexport const routes: Routes = [\n  { path: \"\", component: HomeComponent },\n  {\n    path: \"admin\",\n    loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES),\n  },\n];\n```",
    "realWorld": "Lazy Loading Routes appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Everything eager** — 5MB initial bundle\n2. **Lazy loading tiny page** — extra HTTP round trip not worth it\n3. **Importing lazy module eagerly elsewhere** — defeats splitting\n4. **Wrong path in import()** — build error or empty chunk\n5. **No loading indicator** — user waits on slow network with blank outlet",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Lazy Loading Routes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Lazy Loading Routes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Lazy Loading Routes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Lazy Loading Routes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Lazy loading loads code…",
        "options": [
          "On app bootstrap always",
          "When route is first visited",
          "Never",
          "From CSS"
        ],
        "answer": 1
      },
      {
        "question": "Modern standalone lazy uses…",
        "options": [
          "loadComponent",
          "href",
          "ngModel",
          "NgClass"
        ],
        "answer": 0
      },
      {
        "question": "Main benefit…",
        "options": [
          "Smaller initial bundle",
          "More CSS",
          "Faster Git",
          "SQL caching"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>loadChildren: () => import('./feature')</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "template-driven-forms",
    "title": "Template-Driven Forms",
    "track": "angular",
    "level": "intermediate",
    "order": 20,
    "estimatedMinutes": 38,
    "summary": "Template-driven forms let Angular create FormControls from the template using ngModel — ideal for simple forms with built-in validation directives.",
    "objectives": [
      "Build form with #f=\"ngForm\" template reference",
      "Add validation with required, email, minlength",
      "Disable submit with [disabled]=\"f.invalid\"",
      "Handle (ngSubmit) with form values"
    ],
    "whatIs": "### Template-driven model\n\nAngular reads your HTML and **creates FormControl objects implicitly**:\n\n```html\n<form #loginForm=\"ngForm\" (ngSubmit)=\"onSubmit(loginForm)\">\n  <input\n    name=\"email\"\n    ngModel\n    required\n    email\n    #email=\"ngModel\"\n  >\n  <div *ngIf=\"email.invalid && email.touched\">\n    Valid email required\n  </div>\n\n  <input name=\"password\" type=\"password\" ngModel required minlength=\"8\">\n\n  <button type=\"submit\" [disabled]=\"loginForm.invalid\">Sign in</button>\n</form>\n```\n\n### Key requirements\n\n1. **name** attribute on each ngModel input — required\n2. **FormsModule** imported in component\n3. **#f=\"ngForm\"** on form — access .valid, .value\n\n### Validation states\n\n| Property | Meaning |\n|----------|---------|\n| .valid / .invalid | Passes validators? |\n| .touched | User focused and left field |\n| .dirty | User changed value |\n| .errors | { required: true } etc. |\n\nShow errors when **invalid && touched** — don't flash errors before user types.\n\n### vs Reactive forms\n\nTemplate-driven = quick, declarative, good for login/contact.\nReactive = FormGroup in class, better for complex dynamic forms.",
    "whyUse": "- **Fast to build** — login, search, newsletter signup\n- **Built-in validators** — required, email, minlength as HTML attributes\n- **ngForm state** — .valid without writing TypeScript validators\n- **Learning path** — understand forms before reactive complexity",
    "whenToUse": "**Reach for Template-Driven Forms when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "FormsModule",
        "body": "imports: [FormsModule, CommonModule] for ngModel and *ngIf errors."
      },
      {
        "title": "ngForm reference",
        "body": "#f='ngForm' on <form> — f.valid, f.value on submit."
      },
      {
        "title": "name + ngModel",
        "body": "Every input needs name='email' with ngModel."
      },
      {
        "title": "Field reference",
        "body": "#email='ngModel' — check email.invalid, email.touched."
      },
      {
        "title": "ngSubmit",
        "body": "(ngSubmit)='onSubmit(f)' — f.value has all fields."
      }
    ],
    "example": "```typescript\nonSubmit(form: NgForm) {\n  if (form.invalid) return;\n  console.log(form.value); // { email: '...', password: '...' }\n  this.auth.login(form.value);\n}\n```",
    "realWorld": "Quick admin login pages, marketing site contact forms, internal tool simple CRUD — template-driven still common for small forms.",
    "commonMistakes": "1. **Missing name on ngModel input** — control not registered on form\n2. **No template ref #f=\"ngForm\"** — can't check validity\n3. **Showing errors immediately** — use touched/dirty guard\n4. **Mixing reactive FormGroup on same form** — pick one approach\n5. **Forgetting type=\"button\"** on non-submit buttons — accidental form submit",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Template-Driven Forms by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Template-Driven Forms example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Template-Driven Forms: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Template-Driven Forms to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Template-driven uses…",
        "options": [
          "FormGroup in class only",
          "ngModel in template",
          "SQL",
          "Router only"
        ],
        "answer": 1
      },
      {
        "question": "ngModel input requires…",
        "options": [
          "name attribute",
          "id only",
          "routerLink",
          "HTTP"
        ],
        "answer": 0
      },
      {
        "question": "Form validity via…",
        "options": [
          "#f='ngForm'",
          "CSS only",
          "Git",
          "Pipe"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule, CommonModule],\n  template: `<form #f=\"ngForm\" (ngSubmit)=\"submitted=true\">\n  <input name=\"email\" ngModel required email placeholder=\"Email\">\n  <button [disabled]=\"f.invalid\">Go</button></form>\n<p *ngIf=\"submitted\">Submitted!</p>`,\n})\nexport class AppComponent { submitted = false; }"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "reactive-forms",
    "title": "Reactive Forms",
    "track": "angular",
    "level": "intermediate",
    "order": 21,
    "estimatedMinutes": 46,
    "summary": "Reactive forms model form state in TypeScript with FormGroup and FormControl — scalable, testable, and the standard for complex Angular forms.",
    "objectives": [
      "Build FormGroup with FormBuilder.group()",
      "Bind inputs with formControlName in template",
      "Add Validators.required, Validators.email, etc.",
      "Read form.value and form.valid on submit"
    ],
    "whatIs": "### Two form approaches in Angular\n\n| | Template-driven | Reactive |\n|---|-----------------|----------|\n| Model location | Angular creates controls from template | You define FormGroup in class |\n| Best for | Simple forms | Complex/dynamic forms |\n| Testability | Harder | Easy — test FormGroup in isolation |\n| Syntax | ngModel | formControlName |\n\n### Reactive form setup\n\n```typescript\n@Component({\n  standalone: true,\n  imports: [ReactiveFormsModule],\n  template: `\n    <form [formGroup]=\"form\" (ngSubmit)=\"onSubmit()\">\n      <input formControlName=\"email\" type=\"email\">\n      <input formControlName=\"password\" type=\"password\">\n      <p *ngIf=\"form.get('email')?.hasError('email')\">Invalid email</p>\n      <button [disabled]=\"form.invalid\">Sign in</button>\n    </form>\n  `,\n})\nexport class LoginComponent {\n  private fb = inject(FormBuilder);\n\n  form = this.fb.group({\n    email: [\"\", [Validators.required, Validators.email]],\n    password: [\"\", [Validators.required, Validators.minLength(8)]],\n  });\n\n  onSubmit() {\n    if (this.form.valid) {\n      console.log(this.form.value);\n    }\n  }\n}\n```\n\n### Mental model\n\n```\nFormGroup (entire form)\n ├── FormControl ('email')\n └── FormControl ('password')\n```\n\nEach control has .value, .valid, .errors, .valueChanges (Observable).",
    "whyUse": "- **Complex validation** — cross-field rules, dynamic fields\n- **Unit tests** — test validator logic without DOM\n- **Dynamic forms** — add/remove FormArray controls at runtime\n- **Industry standard** — enterprise Angular apps use reactive for wizards and admin forms",
    "whenToUse": "**Reactive** for login, registration, multi-step wizards, admin CRUD. **Template-driven** for quick search box with ngModel. **Never mix** ngModel and formControlName on same form group.",
    "steps": [
      {
        "title": "Import ReactiveFormsModule",
        "body": "In standalone component imports: [ReactiveFormsModule]."
      },
      {
        "title": "FormBuilder.group",
        "body": "fb.group({ email: ['', Validators.required] }) — second element is sync validators."
      },
      {
        "title": "[formGroup] binding",
        "body": "Bind <form> to component's form property."
      },
      {
        "title": "formControlName",
        "body": "Each input maps to a key in FormGroup."
      },
      {
        "title": "Submit guard",
        "body": "if (this.form.invalid) return; — disable button with [disabled]=\"form.invalid\"."
      }
    ],
    "example": "```typescript\n// Access single control\nconst email = this.form.get(\"email\");\nemail?.setValue(\"test@test.com\");\nemail?.markAsTouched(); // show validation errors\n\n// Listen to changes\nthis.form.get(\"password\")?.valueChanges.subscribe(val => {\n  console.log(\"Password length:\", val.length);\n});\n```",
    "realWorld": "Banking login flows, SaaS onboarding wizards, admin panels editing records — reactive forms dominate because validation logic lives in testable TypeScript.",
    "commonMistakes": "1. **Mixing ngModel + reactive** on same form — unpredictable state\n2. **Forgetting ReactiveFormsModule import** — formControlName won't work\n3. **Not checking form.invalid before submit** — sends bad data to API\n4. **Subscribing valueChanges without cleanup** — use takeUntilDestroyed()\n5. **Validators in template** — put validators in FormBuilder, not HTML attributes",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Reactive Forms.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "Reactive forms use…",
        "options": [
          "ngModel only",
          "FormGroup + formControlName",
          "SQL queries",
          "routerLink"
        ],
        "answer": 1
      },
      {
        "question": "FormBuilder is injected via…",
        "options": [
          "CSS",
          "Angular DI",
          "localStorage",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Validators.required is…",
        "options": [
          "Built-in sync validator",
          "Route guard",
          "HTTP interceptor",
          "Pipe"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>FormGroup + FormBuilder</h1><p>formControlName=\"email\"</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "http-client",
    "title": "HTTP Client",
    "track": "angular",
    "level": "intermediate",
    "order": 22,
    "estimatedMinutes": 44,
    "summary": "HttpClient is Angular's built-in HTTP API — typed GET/POST, Observables, and interceptors. This lesson teaches the service-layer pattern every Angular app uses for server communication.",
    "objectives": [
      "Inject HttpClient in a service, not a component",
      "Make typed GET and POST requests",
      "Return Observable and subscribe or use async pipe",
      "Register provideHttpClient() in app config"
    ],
    "whatIs": "### HttpClient basics\n\n```typescript\n@Injectable({ providedIn: \"root\" })\nexport class UserService {\n  constructor(private http: HttpClient) {}\n\n  getUsers() {\n    return this.http.get<User[]>(\"/api/users\");\n  }\n\n  createUser(user: CreateUserDto) {\n    return this.http.post<User>(\"/api/users\", user);\n  }\n}\n```\n\n**Returns Observable** — request executes when something subscribes (or async pipe subscribes).\n\n### App setup (standalone)\n\n```typescript\n// app.config.ts\nexport const appConfig = {\n  providers: [provideHttpClient()],\n};\n```\n\n### Component consumption\n\n```typescript\n@Component({\n  template: `\n    <ul>\n      <li *ngFor=\"let u of users$ | async\">{{ u.name }}</li>\n    </ul>\n  `,\n})\nexport class UserListComponent {\n  users$ = this.userService.getUsers();\n  constructor(private userService: UserService) {}\n}\n```\n\n**async pipe** subscribes, displays data, unsubscribes on destroy — preferred over manual subscribe in templates.\n\n### Typed responses\n\n```typescript\ninterface User { id: number; name: string; }\nthis.http.get<User[]>(\"/api/users\"); // Observable<User[]>\n```\n\nGenerics catch typos at compile time.\n\n### Error handling\n\n```typescript\nimport { catchError, of } from \"rxjs\";\n\ngetUsers() {\n  return this.http.get<User[]>(\"/api/users\").pipe(\n    catchError(err => {\n      console.error(err);\n      return of([]); // fallback empty array\n    }),\n  );\n}\n```",
    "whyUse": "- **Centralized API layer** — one UserService, many components\n- **Typed contracts** — User interface matches backend\n- **Observable integration** — pipes with RxJS operators\n- **Interceptors** — auth headers globally (next lesson)",
    "whenToUse": "**Always** put HttpClient in services. **async pipe** in templates for display. **subscribe in component** when you need side effects (navigate after POST). Never fetch in templates.",
    "steps": [
      {
        "title": "provideHttpClient",
        "body": "Add to app.config.ts providers — required once per app."
      },
      {
        "title": "ApiService",
        "body": "ng g s api — inject HttpClient in service constructor."
      },
      {
        "title": "Typed GET",
        "body": "http.get<User[]>('/api/users') — define User interface."
      },
      {
        "title": "async pipe",
        "body": "users$ | async in template — no manual subscribe."
      },
      {
        "title": "catchError",
        "body": "pipe(catchError(...)) — don't let HTTP errors crash app silently."
      }
    ],
    "example": "```typescript\n// POST then navigate\nonSave() {\n  this.api.createUser(this.form.value).subscribe({\n    next: user => this.router.navigate([\"/users\", user.id]),\n    error: err => this.errorMsg = \"Save failed\",\n  });\n}\n```\n\nUse object form of subscribe for next/error handlers — clearer than two arguments.",
    "realWorld": "Every Angular SPA talks to REST APIs via HttpClient — internal microservices, Firebase wrappers, GraphQL via HttpClient POST. NestJS backends pair naturally with Angular frontends.",
    "commonMistakes": "1. **HttpClient in component** — untestable, duplicated across components\n2. **Forgetting to subscribe** — Observable lazy; no subscribe = no HTTP request\n3. **Double subscribe** — async pipe + manual subscribe on same Observable wastes requests; use shareReplay if needed\n4. **No error handling** — unhandled errors break UI silently\n5. **Hardcoded URLs** — use environment.apiUrl for dev vs prod",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand HTTP Client by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the HTTP Client example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to HTTP Client: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain HTTP Client to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "HttpClient returns…",
        "options": [
          "Promise only",
          "Observable",
          "DOM element",
          "string always"
        ],
        "answer": 1
      },
      {
        "question": "HTTP calls belong in…",
        "options": [
          "Component template",
          "Injectable service",
          "CSS file",
          "angular.json"
        ],
        "answer": 1
      },
      {
        "question": "provideHttpClient() goes in…",
        "options": [
          "Component template",
          "App config providers",
          "index.html",
          "Git"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>HttpClient.get&lt;User[]&gt;('/api/users')</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "http-interceptors",
    "title": "HTTP Interceptors",
    "track": "angular",
    "level": "advanced",
    "order": 23,
    "estimatedMinutes": 36,
    "summary": "HTTP interceptors sit in the middle of every HttpClient request — attach auth tokens, log errors, and show global loading spinners in one place.",
    "objectives": [
      "Create HttpInterceptorFn functional interceptor",
      "Clone request to add Authorization header",
      "Register with provideHttpClient(withInterceptors([...]))",
      "Handle errors globally with catchError in interceptor"
    ],
    "whatIs": "### Interceptor chain\n\n```\nComponent → HttpClient → Interceptor 1 → Interceptor 2 → Browser fetch → Server\n                              ↓\n                         clone req + headers\n```\n\n```typescript\nexport const authInterceptor: HttpInterceptorFn = (req, next) => {\n  const token = localStorage.getItem(\"token\");\n  if (token) {\n    req = req.clone({\n      setHeaders: { Authorization: `Bearer ${token}` },\n    });\n  }\n  return next(req);\n};\n\nexport const appConfig = {\n  providers: [\n    provideHttpClient(withInterceptors([authInterceptor])),\n  ],\n};\n```\n\n**req.clone()** — requests are immutable; never mutate original.\n\n### Error interceptor\n\n```typescript\nexport const errorInterceptor: HttpInterceptorFn = (req, next) => {\n  return next(req).pipe(\n    catchError(err => {\n      if (err.status === 401) inject(Router).navigate([\"/login\"]);\n      return throwError(() => err);\n    }),\n  );\n};\n```\n\n### Use cases\n\n- Auth Bearer token\n- API base URL prefix\n- Global loading spinner (finalize operator)\n- Request ID logging\n- Retry on 503",
    "whyUse": "**HTTP Interceptors** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTTP Interceptors when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "HttpInterceptorFn",
        "body": "Functional style — inject() inside, return next(req)."
      },
      {
        "title": "req.clone",
        "body": "setHeaders, setParams — immutable pattern."
      },
      {
        "title": "withInterceptors",
        "body": "provideHttpClient(withInterceptors([authInterceptor]))."
      },
      {
        "title": "RxJS in interceptor",
        "body": "next(req).pipe(catchError, finalize)."
      },
      {
        "title": "Test",
        "body": "HttpClientTestingModule — expect one request with header."
      }
    ],
    "example": "```typescript\nexport const apiPrefixInterceptor: HttpInterceptorFn = (req, next) => {\n  const apiReq = req.clone({ url: `/api/${req.url}` });\n  return next(apiReq);\n};\n```\n\nServices call `http.get('users')` → actual URL `/api/users`.",
    "realWorld": "Every JWT SPA — auth interceptor. Enterprise — correlation IDs on every request for distributed tracing.",
    "commonMistakes": "1. **Mutating req directly** — ignored; must clone\n2. **Forgetting return next(req)** — request hangs\n3. **Interceptor in every service** — defeats purpose\n4. **Infinite loop** — interceptor calling same HttpClient for token refresh without skip\n5. **Storing tokens in interceptor only** — still XSS risk with localStorage",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand HTTP Interceptors by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the HTTP Interceptors example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to HTTP Interceptors: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain HTTP Interceptors to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Interceptor runs…",
        "options": [
          "Once per app lifetime",
          "On every HttpClient request",
          "Only on POST",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "Modify request via…",
        "options": [
          "req.url = x",
          "req.clone()",
          "innerHTML",
          "ngModel"
        ],
        "answer": 1
      },
      {
        "question": "Register with…",
        "options": [
          "provideHttpClient(withInterceptors(...))",
          "ngModel",
          "NgFor",
          "bootstrapModule"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Auth token · Error handling · Logging</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "rxjs-observables",
    "title": "RxJS Observables",
    "track": "angular",
    "level": "intermediate",
    "order": 24,
    "estimatedMinutes": 46,
    "summary": "Angular is built on RxJS Observables — async streams for HTTP, forms, and router events. This lesson explains Observable vs Promise, subscribe/unsubscribe, and the async pipe.",
    "objectives": [
      "Contrast Observable (many values over time) vs Promise (one value)",
      "Subscribe to Observables and clean up in ngOnDestroy",
      "Use async pipe in templates for automatic subscription",
      "Explain when Observables execute (on subscribe)"
    ],
    "whatIs": "### Observable = stream over time\n\n```\nPromise:  --------| (one value, then done)\nObservable: --a--b--c--| (zero or many values over time)\n```\n\n```typescript\nimport { Observable, of, interval } from \"rxjs\";\n\nconst users$ = this.http.get<User[]>(\"/api/users\"); // cold Observable\nusers$.subscribe(users => console.log(users));\n\nconst ticks$ = interval(1000); // emits 0, 1, 2… every second\n```\n\n**$ suffix** — convention for Observable variables (users$, route$).\n\n### Cold vs hot\n\n**Cold** (HttpClient): each subscriber triggers **new HTTP request**.\n**Hot** (shared subject): subscribers share same stream.\n\n### Subscribe lifecycle\n\n```typescript\nexport class SearchComponent implements OnInit, OnDestroy {\n  private sub?: Subscription;\n\n  ngOnInit() {\n    this.sub = this.route.paramMap.subscribe(params => {\n      this.id = params.get(\"id\");\n    });\n  }\n\n  ngOnDestroy() {\n    this.sub?.unsubscribe();\n  }\n}\n```\n\n### async pipe (preferred in templates)\n\n```html\n<p *ngIf=\"user$ | async as user\">{{ user.name }}</p>\n```\n\nSubscribes on init, unsubscribes on destroy — no memory leak.\n\n### Observable vs Promise\n\n| | Observable | Promise |\n|---|------------|---------|\n| Values | 0, 1, or many | Exactly 1 |\n| Lazy | Waits for subscribe | Runs immediately |\n| Cancel | unsubscribe() | not really |\n| Angular HTTP | Yes | fetch() alternative |\n\nAngular chose Observables because **streams** model HTTP, keystrokes, WebSockets naturally.",
    "whyUse": "- **HttpClient** returns Observable\n- **Router.events**, **FormControl.valueChanges** are Observables\n- **Operators** (map, switchMap) compose async logic\n- **Senior Angular** requires RxJS fluency",
    "whenToUse": "**async pipe** for template display. **subscribe in component** for side effects (navigate, show toast). **operators in service** for transforming streams. **signals** for sync UI state (different tool).",
    "steps": [
      {
        "title": "Observable mental model",
        "body": "Stream that can emit multiple values — not just one like Promise."
      },
      {
        "title": "Subscribe",
        "body": "obs$.subscribe(data => ...) — execution starts here for cold Observables."
      },
      {
        "title": "Unsubscribe",
        "body": "ngOnDestroy + subscription.unsubscribe() — prevent memory leaks."
      },
      {
        "title": "async pipe",
        "body": "users$ | async — Angular manages subscription lifecycle."
      },
      {
        "title": "HttpClient tie-in",
        "body": "getUsers() returns Observable — no request until subscribe or async pipe."
      }
    ],
    "example": "```typescript\n// Component with both patterns\nusers$ = this.api.getUsers(); // template: users$ | async\n\nngOnInit() {\n  // Side effect — manual subscribe OK\n  this.api.saveLog(\"page-view\").subscribe();\n}\n```\n\nRule: **display data** → async pipe. **fire-and-forget side effect** → subscribe with care.",
    "realWorld": "Search-as-you-type (valueChanges + switchMap), paginated lists, WebSocket dashboards, polling — all Observable patterns in production Angular.",
    "commonMistakes": "1. **Memory leaks** — subscribe without unsubscribe in long-lived components\n2. **Nested subscribe** — subscribe inside subscribe; use switchMap/mergeMap instead\n3. **Forgetting Observables are lazy** — defining getUsers() doesn't fetch; subscribing does\n4. **async pipe + manual subscribe** on same stream — double HTTP requests for cold Observables\n5. **Replacing all RxJS with signals** — HTTP and event streams stay Observable",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RxJS Observables by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RxJS Observables example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RxJS Observables: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RxJS Observables to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Observable can emit…",
        "options": [
          "Only one value ever",
          "Multiple values over time",
          "Only CSS",
          "Only routes"
        ],
        "answer": 1
      },
      {
        "question": "HttpClient Observable executes when…",
        "options": [
          "File saved",
          "Something subscribes",
          "CSS loads",
          "Route defined"
        ],
        "answer": 1
      },
      {
        "question": "async pipe automatically…",
        "options": [
          "Subscribes and unsubscribes",
          "Deletes component",
          "Runs SQL",
          "Styles CSS"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Observable → subscribe → async pipe</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "rxjs-operators",
    "title": "RxJS Operators",
    "track": "angular",
    "level": "advanced",
    "order": 25,
    "estimatedMinutes": 40,
    "summary": "RxJS operators transform Observable streams — map, filter, switchMap, debounceTime, and catchError compose async logic declaratively in Angular apps.",
    "objectives": [
      "Chain operators with .pipe()",
      "Use switchMap for nested HTTP (search-as-you-type)",
      "Debounce user input with debounceTime",
      "Handle errors with catchError"
    ],
    "whatIs": "### pipe() chains operators\n\n```typescript\nthis.searchControl.valueChanges.pipe(\n  debounceTime(300),\n  distinctUntilChanged(),\n  filter(q => q.length >= 2),\n  switchMap(query => this.api.search(query)),\n  catchError(() => of([])),\n).subscribe(results => this.results = results);\n```\n\nEach operator returns new Observable — original unchanged.\n\n### Essential operators\n\n| Operator | Purpose |\n|----------|---------|\n| map | Transform each value |\n| filter | Keep matching values |\n| debounceTime | Wait for pause (search input) |\n| distinctUntilChanged | Skip duplicate consecutive |\n| switchMap | Switch to inner Observable, cancel previous |\n| mergeMap | Concurrent inner Observables |\n| catchError | Recover from error |\n| tap | Side effect (logging) |\n| finalize | Run on complete or error |\n\n### switchMap for HTTP search\n\n```\nUser types \"a\" → HTTP 1 starts\nUser types \"ab\" → HTTP 1 CANCELLED, HTTP 2 starts\n```\n\nNested subscribe would fire all requests — race conditions.\n\n### mergeMap vs switchMap\n\n**switchMap** — latest wins (search).\n**mergeMap** — all run parallel (save multiple items).",
    "whyUse": "**RxJS Operators** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for RxJS Operators when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "map + filter",
        "body": "users$.pipe(map(u => u.name), filter(n => n.startsWith('A')))."
      },
      {
        "title": "debounceTime",
        "body": "300ms pause on keyup before search fires."
      },
      {
        "title": "switchMap",
        "body": "Replace inner HTTP when new term arrives."
      },
      {
        "title": "catchError",
        "body": "return of([]) — UI shows empty not crash."
      },
      {
        "title": "Avoid nested subscribe",
        "body": "Replace with switchMap/mergeMap/exhaustMap."
      }
    ],
    "example": "```typescript\ngetUserPosts(userId$: Observable<string>) {\n  return userId$.pipe(\n    switchMap(id => this.http.get<Post[]>(`/api/users/${id}/posts`)),\n    catchError(() => of([])),\n  );\n}\n```",
    "realWorld": "Autocomplete, typeahead, infinite scroll, retry with backoff — operators in every mature Angular codebase.",
    "commonMistakes": "1. **Nested subscribe** — subscribe inside subscribe\n2. **mergeMap for search** — old responses overwrite new — use switchMap\n3. **No catchError** — broken stream stops UI updates\n4. **Forgetting unsubscribe** — use async pipe or takeUntilDestroyed\n5. **Over-piping** — extract complex pipe to service method",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand RxJS Operators by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the RxJS Operators example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to RxJS Operators: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain RxJS Operators to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Operators chain with…",
        "options": [
          ".then()",
          ".pipe()",
          ".map() only",
          ".css()"
        ],
        "answer": 1
      },
      {
        "question": "switchMap cancels…",
        "options": [
          "All HTTP forever",
          "Previous inner Observable when new arrives",
          "CSS",
          "Routes"
        ],
        "answer": 1
      },
      {
        "question": "debounceTime useful for…",
        "options": [
          "Search input delay",
          "CSS animation",
          "Route config",
          "NgModule"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>map · filter · switchMap · debounceTime · catchError</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "lifecycle-hooks",
    "title": "Lifecycle Hooks",
    "track": "angular",
    "level": "intermediate",
    "order": 26,
    "estimatedMinutes": 40,
    "summary": "Lifecycle hooks let you run code at specific moments — ngOnInit for setup, ngOnDestroy for cleanup, ngOnChanges when inputs change. This lesson maps when to use each hook.",
    "objectives": [
      "Use ngOnInit for initialization logic (not constructor)",
      "Clean up subscriptions in ngOnDestroy",
      "React to @Input changes with ngOnChanges",
      "Know hook order: OnChanges → OnInit → AfterViewInit → OnDestroy"
    ],
    "whatIs": "### Component lifecycle\n\n```\ncreate → ngOnChanges → ngOnInit → ngDoCheck →\nngAfterContentInit → ngAfterContentChecked →\nngAfterViewInit → ngAfterViewChecked →\n(updates repeat) → ngOnDestroy\n```\n\nYou use **4 hooks** for 95% of real work:\n\n| Hook | When | Use for |\n|------|------|---------|\n| **ngOnChanges** | @Input() values change | React to new input data |\n| **ngOnInit** | After first ngOnChanges | Fetch data, setup |\n| **ngAfterViewInit** | View + child views ready | DOM access via ViewChild |\n| **ngOnDestroy** | Before destroy | Unsubscribe, timers |\n\n### ngOnInit — setup\n\n```typescript\nexport class UserComponent implements OnInit {\n  constructor(private api: UserService) {} // DI only — keep thin\n\n  ngOnInit() {\n    this.users$ = this.api.getUsers(); // fetch here, not constructor\n  }\n}\n```\n\n**Constructor** — dependency injection only. **ngOnInit** — initialization (inputs are set).\n\n### ngOnDestroy — cleanup\n\n```typescript\nprivate destroy$ = new Subject<void>();\n\nngOnInit() {\n  this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe(...);\n}\n\nngOnDestroy() {\n  this.destroy$.next();\n  this.destroy$.complete();\n}\n```\n\n**takeUntil(destroy$)** — modern pattern vs manual Subscription.\n\n### ngOnChanges — input changes\n\n```typescript\n@Input() userId!: string;\n\nngOnChanges(changes: SimpleChanges) {\n  if (changes[\"userId\"]) {\n    this.loadUser(this.userId);\n  }\n}\n```\n\nFires before ngOnInit on first change too.",
    "whyUse": "- **Correct timing** — fetch when inputs ready, not too early\n- **Prevent leaks** — unsubscribe timers, sockets, subscriptions\n- **React to parent** — reload when @Input id changes\n- **DOM access** — ViewChild valid after ngAfterViewInit",
    "whenToUse": "**ngOnInit** default for setup. **ngOnDestroy** whenever you subscribe manually. **ngOnChanges** when @Input drives data load. **ngAfterViewInit** for chart libraries needing DOM element.",
    "steps": [
      {
        "title": "Thin constructor",
        "body": "Only inject dependencies — no HTTP in constructor."
      },
      {
        "title": "ngOnInit fetch",
        "body": "Load data, set up Observables, initialize state."
      },
      {
        "title": "ngOnDestroy cleanup",
        "body": "unsubscribe or takeUntil pattern — mandatory for manual subs."
      },
      {
        "title": "ngOnChanges",
        "body": "Log SimpleChanges when @Input updates — reload dependent data."
      },
      {
        "title": "AfterViewInit",
        "body": "ViewChild element available — init third-party DOM library."
      }
    ],
    "example": "```typescript\n@Component({...})\nexport class ProfileComponent implements OnInit, OnDestroy {\n  @Input({ required: true }) userId!: string;\n  user$?: Observable<User>;\n  private destroy$ = new Subject<void>();\n\n  ngOnInit() {\n    this.load();\n  }\n\n  ngOnChanges(changes: SimpleChanges) {\n    if (changes[\"userId\"] && !changes[\"userId\"].firstChange) {\n      this.load();\n    }\n  }\n\n  load() {\n    this.user$ = this.api.getUser(this.userId);\n  }\n\n  ngOnDestroy() {\n    this.destroy$.next();\n    this.destroy$.complete();\n  }\n}\n```",
    "realWorld": "Every component that subscribes to route params, polls APIs, or wraps chart/map libraries uses these hooks — code review will flag missing ngOnDestroy.",
    "commonMistakes": "1. **HTTP in constructor** — @Input not set yet; use ngOnInit\n2. **No ngOnDestroy** — memory leaks in SPAs users keep open for hours\n3. **Heavy work in ngDoCheck** — runs very often; avoid\n4. **ViewChild in ngOnInit** — undefined until ngAfterViewInit\n5. **Implementing every hook** — only implement interfaces you actually use",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Use React hooks for Lifecycle Hooks.\n\n**Part A — State** — useState with button toggling boolean or counter.\n\n**Part B — Effect** — useEffect logging mount. Optional: cleanup on unmount.\n\n**Part C — Refactor** — Extract custom hook `useToggle()` and use in component.\n\n**Done when:** UI reacts to state; effect runs on mount.",
    "quiz": [
      {
        "question": "Fetch API data in…",
        "options": [
          "constructor",
          "ngOnInit",
          "ngOnDestroy",
          "template"
        ],
        "answer": 1
      },
      {
        "question": "Unsubscribe in…",
        "options": [
          "ngOnInit",
          "ngOnDestroy",
          "constructor",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "ngOnChanges fires when…",
        "options": [
          "@Input value changes",
          "Only on destroy",
          "CSS loads",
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ngOnInit · ngOnDestroy · ngOnChanges</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "change-detection",
    "title": "Change Detection",
    "track": "angular",
    "level": "advanced",
    "order": 27,
    "estimatedMinutes": 40,
    "summary": "Change detection is how Angular updates the DOM when data changes. This lesson explains default checking, OnPush strategy, and performance implications for large apps.",
    "objectives": [
      "Explain default change detection checking component tree",
      "Use ChangeDetectionStrategy.OnPush for performance",
      "Know when OnPush misses mutations (immutable inputs)",
      "Avoid heavy logic in templates that runs every CD cycle"
    ],
    "whatIs": "### What triggers update?\n\nWhen state changes (click, HTTP response, setTimeout), Angular runs **change detection** — walks component tree asking \"did data change?\" → updates DOM.\n\n```typescript\n@Component({\n  changeDetection: ChangeDetectionStrategy.Default,\n})\n```\n\n**Default** — check component and children when **any** async event fires in app (zone.js).\n\n### OnPush — check less\n\n```typescript\n@Component({\n  changeDetection: ChangeDetectionStrategy.OnPush,\n})\n```\n\nOnPush checks component only when:\n1. **@Input reference** changes (not deep mutation)\n2. **Event** originates in component or children\n3. **async pipe** emits new value\n4. **markForCheck()** called manually\n\n```typescript\n@Input() user!: User;\n\n// OnPush WON'T detect this:\nthis.user.name = \"Bob\"; // mutates same object\n\n// OnPush WILL detect:\nthis.user = { ...this.user, name: \"Bob\" }; // new reference\n```\n\n### Performance mental model\n\n```html\n<!-- Runs every CD cycle on parent AND children -->\n<p>{{ items.filter(i => i.active).map(i => i.name).join() }}</p>\n```\n\nMove to computed property, pipe, or memoized getter.\n\n### Zone.js\n\nAngular patches async APIs (setTimeout, Promise, events) to know when to run CD. Signals + zoneless Angular (future) change this — OnPush still matters.",
    "whyUse": "- **Large apps** — 500 components, default CD can lag\n- **Presentational components** — OnPush + immutable inputs = fast\n- **Interview topic** — senior Angular expects CD explanation\n- **Debug ghost bugs** — UI not updating often OnPush + mutation",
    "whenToUse": "**Default** for most leaf components while learning. **OnPush** for pure display components (cards, list items) receiving immutable @Input. **Signals** increasingly reduce CD overhead for local state.",
    "steps": [
      {
        "title": "Default CD",
        "body": "Click button → Angular checks tree → updates {{ }} bindings."
      },
      {
        "title": "Profile heavy template",
        "body": "console.log in template method — see how often it runs."
      },
      {
        "title": "Switch OnPush",
        "body": "changeDetection: OnPush — mutation stops updating until new reference."
      },
      {
        "title": "Immutable update",
        "body": "Spread operator new object — OnPush detects change."
      },
      {
        "title": "async pipe",
        "body": "OnPush component with users$ | async — pipe triggers check."
      }
    ],
    "example": "```typescript\n@Component({\n  selector: \"app-user-row\",\n  changeDetection: ChangeDetectionStrategy.OnPush,\n  template: `<span>{{ user.name }}</span>`,\n})\nexport class UserRowComponent {\n  @Input({ required: true }) user!: User;\n}\n```\n\nParent must pass new user object reference when data changes.",
    "realWorld": "Large Angular dashboards enable OnPush on table rows, chart components, design system primitives — 10x fewer checks on big trees.",
    "commonMistakes": "1. **Mutating @Input with OnPush** — UI stale; use immutable patterns\n2. **Heavy template expressions** — runs every CD cycle\n3. **OnPush everywhere without understanding** — confusing bugs for beginners\n4. **Async data without async pipe or markForCheck** — OnPush won't update\n5. **Calling markForCheck everywhere** — defeats purpose of OnPush",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Change Detection by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Change Detection example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Change Detection: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Change Detection to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Default CD runs when…",
        "options": [
          "Never",
          "Async events trigger zone",
          "Only manual",
          "CSS changes"
        ],
        "answer": 1
      },
      {
        "question": "OnPush detects @Input when…",
        "options": [
          "Reference changes",
          "Always on timer",
          "Never",
          "HTTP only"
        ],
        "answer": 0
      },
      {
        "question": "Mutating input object with OnPush…",
        "options": [
          "Always updates UI",
          "May NOT update UI",
          "Deletes app",
          "Runs tests"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Default vs OnPush</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "angular-signals",
    "title": "Angular Signals",
    "track": "angular",
    "level": "intermediate",
    "order": 28,
    "estimatedMinutes": 42,
    "summary": "Signals are Angular's modern reactive primitive for synchronous UI state. This lesson teaches signal(), computed(), effect(), and how they complement RxJS Observables.",
    "objectives": [
      "Create state with signal(initialValue)",
      "Derive values with computed(() => ...)",
      "Update with set() and update()",
      "Read signals in templates with name() syntax"
    ],
    "whatIs": "### Why signals?\n\n**Observables** excel at async streams (HTTP, WebSocket). **Signals** excel at **synchronous UI state** with fine-grained updates:\n\n```typescript\nexport class CounterComponent {\n  count = signal(0);\n  double = computed(() => this.count() * 2);\n  label = computed(() => `Count is ${this.count()}`);\n\n  increment() {\n    this.count.update(n => n + 1);\n  }\n\n  reset() {\n    this.count.set(0);\n  }\n}\n```\n\n```html\n<p>{{ count() }}</p>\n<p>Double: {{ double() }}</p>\n<button (click)=\"increment()\">+1</button>\n```\n\n### Key APIs\n\n| API | Purpose |\n|-----|---------|\n| signal(0) | Writable reactive value |\n| .set(x) | Replace value |\n| .update(fn) | Update based on previous |\n| computed(() => ...) | Derived value — auto recalculates |\n| effect(() => ...) | Side effect when signals change (use sparingly) |\n\n### Read with ()\n\nIn class: `this.count()` — call signal like function.\nIn template: `{{ count() }}` — **not** {{ count }}.\n\n### Signals vs Observables\n\n| | Signals | Observables |\n|---|---------|-------------|\n| Sync/async | Synchronous | Async streams |\n| HTTP | No — use HttpClient Observable | Yes |\n| Template | count() | users$ \\| async |\n| Multi-value | Current value only | Many emissions |\n\nAngular's future: **signals for local UI state**, **RxJS for async**. Both coexist.",
    "whyUse": "- **Simpler mental model** than BehaviorSubject for UI toggles, counts, filters\n- **Fine-grained updates** — only affected template parts re-render\n- **computed()** — no manual sync when dependencies change\n- **Official direction** — Angular team investing heavily in signals API",
    "whenToUse": "**Signals** for component UI state: modal open, selected tab, cart count, theme. **Observables** for HttpClient, Router events, FormControl.valueChanges. **Don't replace all RxJS** — HTTP stays Observable.",
    "steps": [
      {
        "title": "signal()",
        "body": "count = signal(0) — creates writable signal."
      },
      {
        "title": "Read in template",
        "body": "{{ count() }} — parentheses required."
      },
      {
        "title": "update()",
        "body": "count.update(n => n + 1) — functional update like React setState."
      },
      {
        "title": "computed()",
        "body": "double = computed(() => count() * 2) — derived automatically."
      },
      {
        "title": "Compare to useState",
        "body": "React useState is closest analogy — signals are Angular's version."
      }
    ],
    "example": "```typescript\nselectedTab = signal<\"profile\" | \"settings\">(\"profile\");\n\nisProfile = computed(() => this.selectedTab() === \"profile\");\n\nselectTab(tab: \"profile\" | \"settings\") {\n  this.selectedTab.set(tab);\n}\n```\n\n```html\n<button [class.active]=\"isProfile()\" (click)=\"selectTab('profile')\">Profile</button>\n<ng-container *ngIf=\"selectedTab() === 'profile'\">...</ng-container>\n```",
    "realWorld": "Angular 17+ docs use signals in examples. New Angular code at Google increasingly uses signals for component state while keeping RxJS for HTTP and complex streams.",
    "commonMistakes": "1. **{{ count }} without ()** — displays function object, not value\n2. **Mutating signal value in place** — users.push(x) on signal array won't notify; use update() returning new array\n3. **Replacing HttpClient with signals** — HTTP is async Observable territory\n4. **effect() everywhere** — prefer computed() for derived state; effects for logging/analytics\n5. **Ignoring RxJS entirely** — senior Angular still requires Observable fluency",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Angular Signals by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Angular Signals example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Angular Signals: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Angular Signals to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Read signal in template…",
        "options": [
          "{{ count }}",
          "{{ count() }}",
          "{{ signal.count }}",
          "{{ $count }}"
        ],
        "answer": 1
      },
      {
        "question": "computed() recalculates when…",
        "options": [
          "Never",
          "Dependency signals change",
          "HTTP completes only",
          "Route changes only"
        ],
        "answer": 1
      },
      {
        "question": "HttpClient responses should use…",
        "options": [
          "signals only",
          "Observables (often with async pipe)",
          "CSS",
          "NgModule"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>signal() · computed() · effect()</h1><p>Angular 16+ reactive primitives</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "ngrx-state-management",
    "title": "NgRx State Management",
    "track": "angular",
    "level": "advanced",
    "order": 29,
    "estimatedMinutes": 40,
    "summary": "NgRx brings Redux-style predictable state to Angular — actions describe events, reducers update state, effects handle side effects, selectors query the store.",
    "objectives": [
      "Explain action → reducer → store → selector flow",
      "Know when NgRx beats simple services",
      "Describe Effects for HTTP side effects",
      "Keep reducers pure (immutable updates)"
    ],
    "whatIs": "### Redux loop in Angular\n\n```\nUI dispatches Action { type: '[Users] Load' }\n        ↓\n    Effect catches → HTTP GET → dispatches LoadSuccess\n        ↓\n    Reducer (pure) → new state in Store\n        ↓\n    Selector → component selects users$ from store\n        ↓\n    UI updates\n```\n\n```typescript\n// Action\nexport const loadUsers = createAction(\"[Users] Load\");\n\n// Reducer\nexport const usersReducer = createReducer(\n  initialState,\n  on(loadUsersSuccess, (state, { users }) => ({ ...state, users })),\n);\n\n// Component\nthis.store.dispatch(loadUsers());\nusers$ = this.store.select(selectAllUsers);\n```\n\n### When NgRx worth it\n\n| Use NgRx | Use service + signals |\n|----------|----------------------|\n| 20+ components share cart | 2 components share user name |\n| Time-travel debug needed | Simple CRUD app |\n| Complex undo/history | Prototype / MVP |\n\n### NGXS alternative\n\nSimilar goals, less boilerplate — roadmap.sh mentions both.",
    "whyUse": "- **Predictable** — state changes only via actions\n- **DevTools** — replay actions, debug production bugs\n- **Testability** — pure reducers easy to unit test\n- **Large teams** — single source of truth",
    "whenToUse": "**Reach for NgRx State Management when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Actions",
        "body": "createAction describes what happened — '[Cart] Add Item'."
      },
      {
        "title": "Reducer",
        "body": "Pure function — spread state, never mutate."
      },
      {
        "title": "Effects",
        "body": "loadUsers$ = createEffect(() => action$.pipe(...HttpClient...))."
      },
      {
        "title": "Selectors",
        "body": "createSelector memoized derived state."
      },
      {
        "title": "dispatch + select",
        "body": "Component dispatches actions, selects observables."
      }
    ],
    "example": "```typescript\n// WRONG reducer — mutation\non(addItem, (state, { item }) => {\n  state.items.push(item); // mutates!\n  return state;\n}),\n\n// RIGHT\non(addItem, (state, { item }) => ({\n  ...state,\n  items: [...state.items, item],\n})),\n```",
    "realWorld": "Large e-commerce Angular apps — cart, checkout, inventory in NgRx. Google uses similar patterns internally at scale.",
    "commonMistakes": "1. **NgRx for everything** — massive boilerplate on small apps\n2. **Mutable reducer** — breaks time-travel, causes subtle bugs\n3. **Storing router/UI fluff in store** — not all state belongs in NgRx\n4. **Selecting entire store** — use feature selectors\n5. **Effects doing UI** — effects for side effects, not toast directly (debate, but keep separation)",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand NgRx State Management by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the NgRx State Management example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to NgRx State Management: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain NgRx State Management to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "NgRx based on…",
        "options": [
          "jQuery",
          "Redux pattern",
          "CSS Grid",
          "HTML forms"
        ],
        "answer": 1
      },
      {
        "question": "Reducer must be…",
        "options": [
          "Pure function returning new state",
          "Async only",
          "CSS class",
          "Route guard"
        ],
        "answer": 0
      },
      {
        "question": "Effects handle…",
        "options": [
          "Side effects like HTTP",
          "Only CSS",
          "Template parsing",
          "Pipes only"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Store · Actions · Reducers · Effects</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "ssr-angular-universal",
    "title": "SSR with Angular Universal",
    "track": "angular",
    "level": "advanced",
    "order": 30,
    "estimatedMinutes": 38,
    "summary": "Server-side rendering (SSR) sends fully-formed HTML from the server before JavaScript loads — faster first paint and better SEO for public pages.",
    "objectives": [
      "Contrast CSR (client-side) vs SSR",
      "Add SSR with ng add @angular/ssr",
      "Know hydration — browser attaches event listeners to server HTML",
      "Avoid browser-only APIs on server (window, document)"
    ],
    "whatIs": "### CSR vs SSR\n\n**CSR (default Angular):**\n```\nBrowser → empty shell → download JS → render app → user sees content\n```\n\n**SSR (@angular/ssr):**\n```\nBrowser → server renders HTML with content → user sees page → JS hydrates → interactive\n```\n\n```bash\nng add @angular/ssr\nng build\n# dist/my-app/server/ + browser/\n```\n\nNode server runs Angular on server for each request (or prerender static routes).\n\n### Why SSR\n\n| Benefit | Example |\n|---------|---------|\n| SEO | Google indexes product pages |\n| First paint | User sees content before 2MB JS loads |\n| Social previews | og:meta from server HTML |\n| Slow devices | Readable content immediately |\n\n### Hydration\n\nServer HTML + client Angular **hydrates** — attaches listeners without full re-render if matching.\n\n### Server safety\n\n```typescript\nif (typeof window !== \"undefined\") {\n  localStorage.getItem(\"token\");\n}\n```\n\nOr use **PLATFORM_ID** + isPlatformBrowser inject.",
    "whyUse": "**SSR with Angular Universal** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for SSR with Angular Universal when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "ng add @angular/ssr",
        "body": "CLI configures server.ts, angular.json."
      },
      {
        "title": "Build output",
        "body": "browser/ static + server/ Node entry."
      },
      {
        "title": "Platform check",
        "body": "Guard window/document/localStorage."
      },
      {
        "title": "Deploy Node",
        "body": "SSR needs server — not just static dist/ (unless prerender)."
      },
      {
        "title": "Prerender",
        "body": "Static paths at build time — blog posts."
      }
    ],
    "example": "```typescript\nimport { isPlatformBrowser } from \"@angular/common\";\nimport { PLATFORM_ID, inject } from \"@angular/core\";\n\nexport class ThemeService {\n  private platformId = inject(PLATFORM_ID);\n\n  getTheme() {\n    if (isPlatformBrowser(this.platformId)) {\n      return localStorage.getItem(\"theme\");\n    }\n    return \"light\"; // server default\n  }\n}\n```",
    "realWorld": "Public Angular marketing sites, docs sites, storefronts. Admin dashboards behind auth often skip SSR complexity.",
    "commonMistakes": "1. **window in constructor** — crashes on server\n2. **SSR for pure admin app** — unnecessary ops cost\n3. **Deploying browser-only build** — SSR needs server runtime\n4. **Hydration mismatch** — server HTML ≠ client render — bugs\n5. **localStorage for auth on SSR** — use cookies for universal access",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand SSR with Angular Universal by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the SSR with Angular Universal example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to SSR with Angular Universal: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain SSR with Angular Universal to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "SSR renders HTML…",
        "options": [
          "Only in browser after JS",
          "On server before client JS",
          "In CSS file",
          "In Git"
        ],
        "answer": 1
      },
      {
        "question": "@angular/ssr added via…",
        "options": [
          "ng add @angular/ssr",
          "ngModel",
          "NgFor",
          "ng lint"
        ],
        "answer": 0
      },
      {
        "question": "window on server…",
        "options": [
          "Always defined",
          "Not available — guard access",
          "Same as browser",
          "Required"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular Universal · @angular/ssr</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "testing-angular",
    "title": "Testing Angular Apps",
    "track": "angular",
    "level": "advanced",
    "order": 31,
    "estimatedMinutes": 42,
    "summary": "Angular ships with Jasmine + Karma (or Jest) for unit testing components and services. This lesson teaches TestBed, mocking services, and testing components in isolation.",
    "objectives": [
      "Configure TestBed for component testing",
      "Mock services with jasmine.createSpyObj",
      "Query DOM with fixture.debugElement",
      "Test component class logic without full e2e"
    ],
    "whatIs": "### Testing pyramid for Angular\n\n```\n        /  e2e (few)  \\        Playwright/Cypress — full browser\n       / unit (many) \\        TestBed — components + services\n```\n\n### Component test setup\n\n```typescript\ndescribe(\"UserListComponent\", () => {\n  let fixture: ComponentFixture<UserListComponent>;\n  let component: UserListComponent;\n  let mockApi: jasmine.SpyObj<UserService>;\n\n  beforeEach(async () => {\n    mockApi = jasmine.createSpyObj(\"UserService\", [\"getUsers\"]);\n    mockApi.getUsers.and.returnValue(of([{ id: 1, name: \"Alice\" }]));\n\n    await TestBed.configureTestingModule({\n      imports: [UserListComponent], // standalone\n      providers: [{ provide: UserService, useValue: mockApi }],\n    }).compileComponents();\n\n    fixture = TestBed.createComponent(UserListComponent);\n    component = fixture.componentInstance;\n    fixture.detectChanges(); // trigger initial CD\n  });\n\n  it(\"should list users\", () => {\n    const el: HTMLElement = fixture.nativeElement;\n    expect(el.textContent).toContain(\"Alice\");\n  });\n});\n```\n\n### What TestBed does\n\nCreates isolated Angular module environment — real component, mocked dependencies, no full app bootstrap.\n\n### Service testing (simpler)\n\n```typescript\nit(\"getUsers calls HTTP\", () => {\n  const http = TestBed.inject(HttpTestingController);\n  service.getUsers().subscribe();\n  const req = http.expectOne(\"/api/users\");\n  req.flush([{ id: 1, name: \"Bob\" }]);\n});\n```\n\nUse **HttpTestingController** — no real network.\n\n### CLI\n\n```bash\nng test          # Karma/Jasmine watch mode\nng test --watch=false  # CI single run\n```",
    "whyUse": "- **Confidence** — refactor without breaking UI\n- **CI requirement** — ng test in pipeline before deploy\n- **Mock dependencies** — test component without real API\n- **Hiring** — Angular roles expect TestBed familiarity",
    "whenToUse": "**Reach for Testing Angular Apps when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "TestBed.configureTestingModule",
        "body": "Import standalone component, provide mocks."
      },
      {
        "title": "createComponent",
        "body": "fixture = TestBed.createComponent(MyComponent)."
      },
      {
        "title": "detectChanges",
        "body": "fixture.detectChanges() — run change detection for initial render."
      },
      {
        "title": "Query DOM",
        "body": "fixture.nativeElement or debugElement.query(By.css('button'))."
      },
      {
        "title": "ng test",
        "body": "Run CLI — green tests before PR merge."
      }
    ],
    "example": "```typescript\nit(\"click increments\", () => {\n  const btn = fixture.nativeElement.querySelector(\"button\");\n  btn.click();\n  fixture.detectChanges();\n  expect(component.count).toBe(1);\n});\n```\n\nSimulate user click, detectChanges, assert state.",
    "realWorld": "Enterprise Angular CI: ng test --watch=false && ng build --configuration production on every PR. Google-scale apps have thousands of component specs.",
    "commonMistakes": "1. **No detectChanges after action** — DOM stale in test\n2. **Real HTTP in unit tests** — use HttpTestingController\n3. **Testing implementation details** — test user-visible behavior\n4. **Huge e2e suite only** — slow feedback loop\n5. **Not mocking services** — tests depend on backend running",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write tests for Testing Angular Apps.\n\n**Part A — Arrange** — Pick one pure function from the lesson. List 3 input/output pairs.\n\n**Part B — Assert** — Write pseudo-test or real test: expect(fn(input)).toBe(output).\n\n**Part C — Edge** — Add test for empty input, null, or boundary value.\n\n**Done when:** Three cases documented; edge case would fail naive implementation.",
    "quiz": [
      {
        "question": "TestBed creates…",
        "options": [
          "Real production app",
          "Isolated test environment",
          "CSS file",
          "Git repo"
        ],
        "answer": 1
      },
      {
        "question": "fixture.detectChanges()…",
        "options": [
          "Deletes component",
          "Runs change detection",
          "Deploys app",
          "Runs e2e"
        ],
        "answer": 1
      },
      {
        "question": "Mock HTTP with…",
        "options": [
          "HttpTestingController",
          "ng serve",
          "routerLink",
          "ngModel"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Jasmine + Karma + TestBed</h1><p>ng test</p>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  },
  {
    "slug": "angular-deploy",
    "title": "Angular Deploy (Vercel & Production)",
    "track": "angular",
    "level": "advanced",
    "order": 32,
    "estimatedMinutes": 36,
    "summary": "Shipping Angular means production build, environment config, and hosting dist/ on Vercel, Netlify, or cloud — never ng serve in production.",
    "objectives": [
      "Run ng build --configuration production",
      "Configure environment.ts for API URLs",
      "Deploy dist/my-app/browser to static host",
      "Set up CI: test → build → deploy"
    ],
    "whatIs": "### Production pipeline\n\n```bash\n# 1. Test\nng test --watch=false --browsers=ChromeHeadless\n\n# 2. Production build\nng build --configuration production\n\n# 3. Output\ndist/my-app/browser/   # static files for CSR\ndist/my-app/server/    # if SSR enabled\n```\n\n### Environment files\n\n```typescript\n// environment.ts (dev)\nexport const environment = {\n  production: false,\n  apiUrl: \"http://localhost:3000/api\",\n};\n\n// environment.prod.ts\nexport const environment = {\n  production: true,\n  apiUrl: \"https://api.myapp.com\",\n};\n```\n\nangular.json fileReplacements swap at build time.\n\n### Static hosting (CSR)\n\n**Vercel / Netlify / Firebase Hosting:**\n- Build command: `ng build --configuration production`\n- Output directory: `dist/my-app/browser`\n- **SPA redirect:** all routes → index.html (else router 404 on refresh)\n\n```json\n{ \"rewrites\": [{ \"source\": \"**\", \"destination\": \"/index.html\" }] }\n```\n\n### base href\n\n```bash\nng build --base-href /my-app/\n```\n\nRequired if app not served from domain root.",
    "whyUse": "**Angular Deploy (Vercel & Production)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Angular Deploy (Vercel & Production) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Production build",
        "body": "ng build --configuration production — verify dist/ size."
      },
      {
        "title": "environment.prod.ts",
        "body": "Production API URL — never localhost in prod."
      },
      {
        "title": "SPA rewrite",
        "body": "Configure host so /dashboard refresh works."
      },
      {
        "title": "Vercel deploy",
        "body": "Connect GitHub — auto deploy on push."
      },
      {
        "title": "CI",
        "body": "ng test && ng build in GitHub Actions."
      }
    ],
    "example": "```yaml\n# GitHub Actions snippet\n- run: npm ci\n- run: ng test --watch=false --browsers=ChromeHeadlessCI\n- run: ng build --configuration production\n- uses: actions/upload-artifact@v4\n  with:\n    name: dist\n    path: dist/my-app/browser\n```",
    "realWorld": "Enterprise Angular: Azure Static Web Apps, AWS S3+CloudFront, internal Kubernetes for SSR Node pods.",
    "commonMistakes": "1. **ng serve in production** — dev server, insecure, slow\n2. **Wrong output folder** — deploy src/ not dist/\n3. **Missing SPA rewrite** — 404 on route refresh\n4. **localhost API in prod build** — fileReplacements misconfigured\n5. **Wrong base href** — assets 404 on subdirectory deploy",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply deployment/CI concepts from Angular Deploy (Vercel & Production).\n\n**Part A — Checklist** — List 5 pre-deploy checks (build, lint, env vars, preview URL, smoke test).\n\n**Part B — Script** — Run `npm run build` locally. Fix any error before proceeding.\n\n**Part C — Document** — Write 3-line deploy runbook: trigger, verify, rollback.\n\n**Done when:** Build passes; runbook is actionable.",
    "quiz": [
      {
        "question": "Production command…",
        "options": [
          "ng serve",
          "ng build --configuration production",
          "ng new",
          "ng lint only"
        ],
        "answer": 1
      },
      {
        "question": "Deploy folder for CSR…",
        "options": [
          "src/",
          "dist/.../browser/",
          "node_modules/",
          ".angular/"
        ],
        "answer": 1
      },
      {
        "question": "environment.prod.ts sets…",
        "options": [
          "CSS theme only",
          "Production API URLs",
          "Git remote",
          "Test runner"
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
    "playground": "sandpack-angular",
    "sandpackFiles": {
      "/src/app.component.ts": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng build → dist/ → Vercel</h1>`,\n})\nexport class AppComponent {}"
    },
    "sandpackTemplate": "angular"
  }
];
