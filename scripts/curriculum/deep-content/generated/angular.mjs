/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const ANGULAR_GENERATED = {
  "what-is-angular": {
    "estimatedMinutes": 31,
    "summary": "Angular is a TypeScript-based framework for building scalable single-page applications — not a language, but a full platform.",
    "objectives": [
      "Explain what Angular is vs React/Vue",
      "Understand component-based architecture",
      "Know when Angular fits a project",
      "See a minimal Angular component"
    ],
    "whatIs": "**Angular** is a **platform and framework** for building client applications in **HTML + TypeScript**. Per [roadmap.sh/angular](https://roadmap.sh/angular), Angular is written in TypeScript and ships as libraries you import.\n\n```\nAngular app = Components + Services + Routing + Forms + HTTP\nAll organized with TypeScript + Angular CLI\n```\n\nAngular is a **full framework** (routing, forms, HTTP built-in) vs React which is a UI library.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1>`,\n})\nexport class AppComponent {\n  title = \"Hello Angular!\";\n}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1>`,\n})\nexport class AppComponent {\n  title = \"Hello Angular!\";\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain What is Angular? in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "- **Enterprise scale** — structure for large teams\n- **Batteries included** — router, forms, HTTP client\n- **TypeScript first** — type safety everywhere\n- **Google-backed** — long-term support, used at Google",
    "whenToUse": "**Reach for What is Angular? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>{{ title }}</h1>`,\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n})\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```typescript\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1>`,\n})\nexport class AppComponent {\n  title = \"Hello Angular!\";\n}\n```",
    "realWorld": "Google Admin, Microsoft Office online, many banking and government enterprise dashboards.",
    "commonMistakes": "1. **Skipping the example** — reading about What is Angular? without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — What is Angular? connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **What is Angular?**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Angular is written in…",
        "options": [
          "Python",
          "TypeScript",
          "CSS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Angular is a…",
        "options": [
          "Database",
          "Full framework",
          "Browser",
          "CSS preprocessor"
        ],
        "answer": 1
      },
      {
        "question": "Main building block is…",
        "options": [
          "Database table",
          "Component",
          "Git branch",
          "npm script"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of What is Angular??",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn What is Angular??",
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
  "angularjs-vs-angular": {
    "estimatedMinutes": 28,
    "summary": "AngularJS (1.x) is legacy — ended Jan 2022. Modern Angular (2+) is completely different. Learn the right one.",
    "objectives": [
      "Distinguish AngularJS from modern Angular",
      "Know why AngularJS is deprecated",
      "Use correct docs (angular.dev)",
      "Avoid outdated tutorials"
    ],
    "whatIs": "| | AngularJS (1.x) | Modern Angular (2+) |\n|--|-----------------|---------------------|\n| Status | **Deprecated** (2022) | Active |\n| Language | JavaScript | **TypeScript** |\n| Architecture | Controllers + $scope | **Components** |\n| CLI | None | **Angular CLI** |\n| Docs | angularjs.org | **angular.dev** |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular 17+</h1><p>Component-based, TypeScript, CLI</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular 17+</h1><p>Component-based, TypeScript, CLI</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain AngularJS vs Angular in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**AngularJS vs Angular** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for AngularJS vs Angular when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Angular 17+</h1><p>Component-based, TypeScript, CLI</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### AngularJS vs Angular — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular 17+</h1><p>Component-based, TypeScript, CLI</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Companies still on AngularJS need migration projects. New projects use Angular 17+ with standalone components.",
    "commonMistakes": "1. **Skipping the example** — reading about AngularJS vs Angular without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — AngularJS vs Angular connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **AngularJS vs Angular**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "AngularJS support ended…",
        "options": [
          "2020",
          "2022",
          "Never",
          "2026"
        ],
        "answer": 1
      },
      {
        "question": "Modern Angular uses…",
        "options": [
          "Controllers + $scope",
          "TypeScript components",
          "PHP",
          "jQuery only"
        ],
        "answer": 1
      },
      {
        "question": "Official modern docs at…",
        "options": [
          "angularjs.org",
          "angular.dev",
          "jquery.com",
          "react.dev"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of AngularJS vs Angular?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn AngularJS vs Angular?",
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
  "angular-cli-setup": {
    "estimatedMinutes": 33,
    "summary": "Install Angular CLI globally or per-project — scaffold, serve, build, and generate code.",
    "objectives": [
      "Install @angular/cli",
      "Create a new project with ng new",
      "Run ng serve for dev",
      "Understand project structure"
    ],
    "whatIs": "**Angular CLI** — command-line tool for Angular development:\n\n```bash\nnpm install -g @angular/cli   # or use npx\nng new my-app                 # scaffold project\ncd my-app && ng serve         # dev server localhost:4200\nng build                      # production build\n```\n\nGenerated structure: `src/app/` components, `angular.json` config, `tsconfig.json` types.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve → develop → ng build</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve → develop → ng build</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Angular CLI Setup in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Angular CLI Setup** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Angular CLI Setup when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>ng serve → develop → ng build</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Angular CLI Setup — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve → develop → ng build</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Enterprise Angular teams standardize on CLI schematics for consistent project layout.",
    "commonMistakes": "1. **Skipping the example** — reading about Angular CLI Setup without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Angular CLI Setup connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Angular CLI Setup**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Create new Angular app…",
        "options": [
          "npm init",
          "ng new",
          "git clone only",
          "index.html"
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
        "question": "Production output folder…",
        "options": [
          "src",
          "dist",
          "node_modules",
          "public"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Angular CLI Setup?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Angular CLI Setup?",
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
  "ng-cli-commands": {
    "estimatedMinutes": 31,
    "summary": "Master essential CLI commands — ng serve, ng build, ng generate, ng test — from roadmap.sh Angular track.",
    "objectives": [
      "Use ng serve for development",
      "Build for production with ng build",
      "Generate components with ng g c",
      "Run unit tests with ng test"
    ],
    "whatIs": "| Command | Purpose |\n|---------|---------|\n| `ng serve` | Dev server + watch rebuild |\n| `ng build` | Compile to dist/ (production with --configuration production) |\n| `ng generate component hero` | Create component files |\n| `ng generate service api` | Create injectable service |\n| `ng test` | Run Karma/Jasmine unit tests |\n| `ng e2e` | End-to-end tests (Playwright/Cypress in modern setups) |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve · ng build · ng g · ng test</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve · ng build · ng g · ng test</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain ng CLI Commands (serve, build, generate, test) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**ng CLI Commands (serve, build, generate, test)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for ng CLI Commands (serve, build, generate, test) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>ng serve · ng build · ng g · ng test</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### ng CLI Commands (serve, build, generate, test) — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng serve · ng build · ng g · ng test</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "CI pipelines run ng test && ng build --configuration production before deploy.",
    "commonMistakes": "1. **Skipping the example** — reading about ng CLI Commands (serve, build, generate, test) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — ng CLI Commands (serve, build, generate, test) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **ng CLI Commands (serve, build, generate, test)**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "ng g c hero creates…",
        "options": [
          "Database",
          "A component",
          "CSS file only",
          "package.json"
        ],
        "answer": 1
      },
      {
        "question": "Production build uses…",
        "options": [
          "ng serve",
          "ng build",
          "ng new",
          "npm start only"
        ],
        "answer": 1
      },
      {
        "question": "Unit tests via…",
        "options": [
          "ng test",
          "ng deploy",
          "ng lint only",
          "git test"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of ng CLI Commands (serve, build, generate, test)?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn ng CLI Commands (serve, build, generate, test)?",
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
  "angular-schematics": {
    "estimatedMinutes": 29,
    "summary": "Schematics are code generators that transform projects — ng generate uses them under the hood.",
    "objectives": [
      "Understand what schematics are",
      "Use ng generate with schematics",
      "Know schematic collections",
      "Customize generation with flags"
    ],
    "whatIs": "**Schematics** = template-based code generators with logic.\n\n```bash\nng generate component hero --standalone --inline-template\nng generate @angular/material:table\n```\n\nEvery `ng generate` runs a schematic that creates files and updates module/imports.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng generate = schematic templates</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng generate = schematic templates</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Angular Schematics in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Angular Schematics** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Angular Schematics when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>ng generate = schematic templates</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Angular Schematics — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng generate = schematic templates</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Companies publish internal schematic collections for company-standard components.",
    "commonMistakes": "1. **Skipping the example** — reading about Angular Schematics without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Angular Schematics connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Angular Schematics**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Schematics are…",
        "options": [
          "CSS frameworks",
          "Code generators",
          "Databases",
          "Git hooks"
        ],
        "answer": 1
      },
      {
        "question": "ng generate uses…",
        "options": [
          "Manual copy",
          "Schematics",
          "Python",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Material library provides…",
        "options": [
          "Only CSS",
          "Schematics for components",
          "Database ORM",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Angular Schematics?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Angular Schematics?",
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
  "components-and-templates": {
    "estimatedMinutes": 36,
    "summary": "Components are the building blocks — TypeScript class + HTML template + CSS + selector.",
    "objectives": [
      "Create a component with @Component",
      "Write inline and external templates",
      "Use selector in parent template",
      "Understand component metadata"
    ],
    "whatIs": "Every Angular UI piece is a **component**:\n\n```typescript\n@Component({\n  selector: \"app-hero\",\n  standalone: true,\n  template: `<h2>{{ hero.name }}</h2>`,\n  styles: [`h2 { color: steelblue; }`],\n})\nexport class HeroComponent {\n  hero = { name: \"Alice\" };\n}\n```\n\nUse in parent: `<app-hero></app-hero>`\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h2>{{ hero.name }}</h2><p>Power: {{ hero.power }}</p>`,\n})\nexport class AppComponent {\n  hero = { name: \"Alice\", power: 100 };\n}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h2>{{ hero.name }}</h2><p>Power: {{ hero.power }}</p>`,\n})\nexport class AppComponent {\n  hero = { name: \"Alice\", power: 100 };\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Components & Templates in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Components & Templates** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Components & Templates when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h2>{{ hero.name }}</h2><p>Power: {{ hero.power }}</p>`,\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Components & Templates — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h2>{{ hero.name }}</h2><p>Power: {{ hero.power }}</p>`,\n})\nexport class AppComponent {\n  hero = { name: \"Alice\", power: 100 };\n}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Google Admin has hundreds of components — each feature area is component tree.",
    "commonMistakes": "1. **Skipping the example** — reading about Components & Templates without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Components & Templates connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Components & Templates**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Component consists of…",
        "options": [
          "SQL + CSS",
          "Class + template + selector",
          "Git only",
          "npm only"
        ],
        "answer": 1
      },
      {
        "question": "selector: 'app-hero' used as…",
        "options": [
          "<app-hero>",
          "#app-hero only",
          ".app-hero only",
          "import"
        ],
        "answer": 0
      },
      {
        "question": "Template data from…",
        "options": [
          "Database directly",
          "Component class properties",
          "CSS",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Components & Templates?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Components & Templates?",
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
  "standalone-components": {
    "estimatedMinutes": 33,
    "summary": "Modern Angular uses standalone components — no NgModule required. Default in Angular 17+.",
    "objectives": [
      "Create standalone: true components",
      "Import dependencies directly",
      "Bootstrap with bootstrapApplication",
      "Understand NgModule vs standalone"
    ],
    "whatIs": "**Standalone components** (Angular 14+, default 17+):\n\n```typescript\n@Component({\n  standalone: true,\n  imports: [CommonModule, RouterLink],\n  selector: \"app-card\",\n  template: `<a routerLink=\"/home\">Home</a>`,\n})\nexport class CardComponent {}\n```\n\nNo `@NgModule` wrapper — import what you need directly in the component.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>standalone: true</h1><p>No NgModule needed</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>standalone: true</h1><p>No NgModule needed</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Standalone Components in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Standalone Components** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Standalone Components when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>standalone: true</h1><p>No NgModule needed</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Standalone Components — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>standalone: true</h1><p>No NgModule needed</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "All Angular docs and new CLI projects use standalone. NgModules are legacy pattern.",
    "commonMistakes": "1. **Skipping the example** — reading about Standalone Components without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Standalone Components connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Standalone Components**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Standalone components skip…",
        "options": [
          "Templates",
          "NgModule",
          "TypeScript",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Default in Angular 17+…",
        "options": [
          "NgModules only",
          "Standalone",
          "jQuery",
          "PHP"
        ],
        "answer": 1
      },
      {
        "question": "Import dependencies in…",
        "options": [
          "imports array on component",
          "package.json only",
          "CSS file",
          "Git"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Standalone Components?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Standalone Components?",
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
  "template-syntax-interpolation": {
    "estimatedMinutes": 32,
    "summary": "Use {{ }} interpolation and template expressions to display component data in the view.",
    "objectives": [
      "Use double-curlies interpolation",
      "Write template expressions",
      "Bind to component methods",
      "Understand one-way data flow to view"
    ],
    "whatIs": "**Interpolation** — `{{ expression }}` displays component data:\n\n```html\n<h1>{{ title }}</h1>\n<p>{{ getGreeting() }}</p>\n<p>2 + 2 = {{ 2 + 2 }}</p>\n```\n\nAngular evaluates the expression and updates the DOM when data changes.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1><p>Total: {{ price * qty }}</p>`,\n})\nexport class AppComponent {\n  title = \"Order Summary\";\n  price = 9.99;\n  qty = 3;\n}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1><p>Total: {{ price * qty }}</p>`,\n})\nexport class AppComponent {\n  title = \"Order Summary\";\n  price = 9.99;\n  qty = 3;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Template Syntax & Interpolation in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Template Syntax & Interpolation** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Template Syntax & Interpolation when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>{{ title }}</h1><p>Total: {{ price * qty }}</p>`,\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Template Syntax & Interpolation — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>{{ title }}</h1><p>Total: {{ price * qty }}</p>`,\n})\nexport class AppComponent {\n  title = \"Order Summary\";\n  price = 9.99;\n  qty = 3;\n}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Every Angular template uses interpolation for headings, labels, dynamic text.",
    "commonMistakes": "1. **Skipping the example** — reading about Template Syntax & Interpolation without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Template Syntax & Interpolation connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Template Syntax & Interpolation**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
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
          "Component to view",
          "Database to server",
          "CSS to HTML"
        ],
        "answer": 1
      },
      {
        "question": "Heavy logic should be in…",
        "options": [
          "Template",
          "Component class",
          "CSS",
          "package.json"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Template Syntax & Interpolation?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Template Syntax & Interpolation?",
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
  "data-binding": {
    "estimatedMinutes": 37,
    "summary": "Property binding [], event binding (), and two-way [(ngModel)] — sync view and model.",
    "objectives": [
      "Use property binding [prop]",
      "Use event binding (event)",
      "Apply two-way binding with ngModel",
      "Understand binding direction"
    ],
    "whatIs": "| Binding | Syntax | Direction |\n|---------|--------|-----------|\n| Interpolation | `{{ }}` | Component → View |\n| Property | `[disabled]=\"isDisabled\"` | Component → View |\n| Event | `(click)=\"save()\"` | View → Component |\n| Two-way | `[(ngModel)]=\"name\"` | Both ways |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule],\n  template: `\n    <input [(ngModel)]=\"name\" placeholder=\"Name\">\n    <p>Hello, {{ name || 'stranger' }}!</p>\n    <button (click)=\"name=''\">Clear</button>\n  `,\n})\nexport class AppComponent { name = \"\"; }\n\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule],\n  template: `\n    <input [(ngModel)]=\"name\" placeholder=\"Name\">\n    <p>Hello, {{ name || 'stranger' }}!</p>\n    <button (click)=\"name=''\">Clear</button>\n  `,\n})\nexport class AppComponent { name = \"\"; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Data Binding (Property, Event, Two-way) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Data Binding (Property, Event, Two-way)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Data Binding (Property, Event, Two-way) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { FormsModule } from \"@angular/forms\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Data Binding (Property, Event, Two-way) — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule],\n  template: `\n    <input [(ngModel)]=\"name\" placeholder=\"Name\">\n    <p>Hello, {{ name || 'stranger' }}!</p>\n    <button (click)=\"name=''\">Clear</button>\n  `,\n})\nexport class AppComponent { name = \"\"; }\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Forms, toggles, buttons, dynamic attributes — all use these three binding types.",
    "commonMistakes": "1. **Skipping the example** — reading about Data Binding (Property, Event, Two-way) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Data Binding (Property, Event, Two-way) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Data Binding (Property, Event, Two-way)**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "[property] binding sets…",
        "options": [
          "CSS class only",
          "DOM property from component",
          "Database",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "(click) listens for…",
        "options": [
          "Property change",
          "User events",
          "HTTP",
          "Routing"
        ],
        "answer": 1
      },
      {
        "question": "Two-way binding syntax…",
        "options": [
          "{{}}",
          "[()]",
          "[()]",
          "[(ngModel)]"
        ],
        "answer": 3
      },
      {
        "question": "What is the main purpose of Data Binding (Property, Event, Two-way)?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Data Binding (Property, Event, Two-way)?",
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
  "template-reference-variables": {
    "estimatedMinutes": 31,
    "summary": "Use #ref variables to reference DOM elements or components within a template.",
    "objectives": [
      "Declare #ref on elements",
      "Pass refs to methods",
      "Access component instances",
      "Use with ViewChild pattern"
    ],
    "whatIs": "**Template reference variable** — `#name` creates a reference:\n\n```html\n<input #nameInput value=\"Alice\">\n<button (click)=\"greet(nameInput.value)\">Greet</button>\n<p #msg></p>\n```\n\n`#nameInput` refers to the input element — access .value, .focus(), etc.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<input #nameInput value=\"Bob\">\n<button (click)=\"greet(nameInput.value)\">Greet</button>\n<p>{{ message }}</p>`,\n})\nexport class AppComponent {\n  message = \"\";\n  greet(v: string) { this.message = \"Hi, \" + v; }\n}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<input #nameInput value=\"Bob\">\n<button (click)=\"greet(nameInput.value)\">Greet</button>\n<p>{{ message }}</p>`,\n})\nexport class AppComponent {\n  message = \"\";\n  greet(v: string) { this.message = \"Hi, \" + v; }\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Template Reference Variables in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Template Reference Variables** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Template Reference Variables when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<input #nameInput value=\"Bob\">\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Template Reference Variables — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<input #nameInput value=\"Bob\">\n<button (click)=\"greet(nameInput.value)\">Greet</button>\n<p>{{ message }}</p>`,\n})\nexport class AppComponent {\n  message = \"\";\n  greet(v: string) { this.message = \"Hi, \" + v; }\n}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Template Reference Variables appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Template Reference Variables without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Template Reference Variables connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Template Reference Variables**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Template ref declared with…",
        "options": [
          "@",
          "#",
          "$",
          "%"
        ],
        "answer": 1
      },
      {
        "question": "Ref gives access to…",
        "options": [
          "npm",
          "DOM element or component",
          "Database",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Use case…",
        "options": [
          "SQL queries",
          "Focus input, read values",
          "CSS only",
          "Routing only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Template Reference Variables?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Template Reference Variables?",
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
  "input-output": {
    "estimatedMinutes": 36,
    "summary": "Parent-child communication — @Input() receives data, @Output() emits events with EventEmitter.",
    "objectives": [
      "Pass data to child with @Input",
      "Emit events with @Output and EventEmitter",
      "Use in parent template",
      "Type inputs and outputs"
    ],
    "whatIs": "```typescript\n// child.component.ts\n@Input() label = \"Click\";\n@Output() clicked = new EventEmitter<string>();\n\nonClick() { this.clicked.emit(\"clicked!\"); }\n\n// parent template\n<app-button [label]=\"btnText\" (clicked)=\"handleClick($event)\">\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<app-child [count]=\"n\" (increment)=\"n=$event\"></app-child><p>Parent count: {{ n }}</p>`,\n})\nexport class AppComponent {\n  n = 0;\n}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<app-child [count]=\"n\" (increment)=\"n=$event\"></app-child><p>Parent count: {{ n }}</p>`,\n})\nexport class AppComponent {\n  n = 0;\n}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain @Input() and @Output() in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**@Input() and @Output()** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for @Input() and @Output() when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<app-child [count]=\"n\" (increment)=\"n=$event\"></app-child><p>Parent count: {{ n }}</p>`,\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### @Input() and @Output() — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<app-child [count]=\"n\" (increment)=\"n=$event\"></app-child><p>Parent count: {{ n }}</p>`,\n})\nexport class AppComponent {\n  n = 0;\n}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Design systems — Button, Card, Modal components all use Input/Output.",
    "commonMistakes": "1. **Skipping the example** — reading about @Input() and @Output() without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — @Input() and @Output() connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **@Input() and @Output()**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "@Input passes data…",
        "options": [
          "Child to parent",
          "Parent to child",
          "To database",
          "To CSS"
        ],
        "answer": 1
      },
      {
        "question": "@Output uses…",
        "options": [
          "EventEmitter",
          "localStorage",
          "fetch",
          "CSS"
        ],
        "answer": 0
      },
      {
        "question": "Parent listens with…",
        "options": [
          "[event]",
          "(event)",
          "{{event}}",
          "#event"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of @Input() and @Output()?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn @Input() and @Output()?",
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
  "structural-directives": {
    "estimatedMinutes": 37,
    "summary": "Change DOM structure with *ngIf, *ngFor, and *ngSwitch — roadmap.sh built-in directives.",
    "objectives": [
      "Show/hide with *ngIf",
      "Loop with *ngFor",
      "Switch with *ngSwitch",
      "Use trackBy for performance"
    ],
    "whatIs": "**Structural directives** change the DOM layout:\n\n```html\n<p *ngIf=\"isLoggedIn\">Welcome back!</p>\n<ul>\n  <li *ngFor=\"let item of items; trackBy: trackById\">{{ item.name }}</li>\n</ul>\n<div [ngSwitch]=\"status\">\n  <p *ngSwitchCase=\"'loading'\">Loading...</p>\n  <p *ngSwitchDefault>Done</p>\n</div>\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `\n    <ul><li *ngFor=\"let s of skills\">{{ s }}</li></ul>\n    <p *ngIf=\"skills.length === 0\">No skills yet</p>\n  `,\n})\nexport class AppComponent { skills = [\"HTML\", \"CSS\", \"Angular\"]; }\n\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `\n    <ul><li *ngFor=\"let s of skills\">{{ s }}</li></ul>\n    <p *ngIf=\"skills.length === 0\">No skills yet</p>\n  `,\n})\nexport class AppComponent { skills = [\"HTML\", \"CSS\", \"Angular\"]; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Structural Directives (*ngIf, *ngFor) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Structural Directives (*ngIf, *ngFor)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Structural Directives (*ngIf, *ngFor) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { CommonModule } from \"@angular/common\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Structural Directives (*ngIf, *ngFor) — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `\n    <ul><li *ngFor=\"let s of skills\">{{ s }}</li></ul>\n    <p *ngIf=\"skills.length === 0\">No skills yet</p>\n  `,\n})\nexport class AppComponent { skills = [\"HTML\", \"CSS\", \"Angular\"]; }\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Product lists, nav menus, permission-gated UI — all structural directives.",
    "commonMistakes": "1. **Skipping the example** — reading about Structural Directives (*ngIf, *ngFor) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Structural Directives (*ngIf, *ngFor) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Structural Directives (*ngIf, *ngFor)**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "*ngIf…",
        "options": [
          "Styles element",
          "Adds/removes DOM",
          "Fetches HTTP",
          "Routes"
        ],
        "answer": 1
      },
      {
        "question": "*ngFor syntax…",
        "options": [
          "*ngFor='item of items'",
          "*ngFor='let item of items'",
          "*loop='items'",
          "*each='items'"
        ],
        "answer": 1
      },
      {
        "question": "trackBy improves…",
        "options": [
          "CSS",
          "List rendering performance",
          "Git",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Structural Directives (*ngIf, *ngFor)?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Structural Directives (*ngIf, *ngFor)?",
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
  "builtin-directives": {
    "estimatedMinutes": 33,
    "summary": "NgClass, NgStyle, and NgModel — change element appearance and two-way form binding.",
    "objectives": [
      "Toggle classes with [ngClass]",
      "Set styles with [ngStyle]",
      "Use ngModel for forms",
      "Combine with structural directives"
    ],
    "whatIs": "**Attribute directives** change element behavior/appearance:\n\n```html\n<div [ngClass]=\"{ active: isActive, disabled: !enabled }\">...</div>\n<p [ngStyle]=\"{ color: error ? 'red' : 'green' }\">Status</p>\n<input [(ngModel)]=\"email\" name=\"email\">\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `<p [ngClass]=\"{ highlight: active }\">Toggle me</p>\n<button (click)=\"active=!active\">Toggle</button>`,\n})\nexport class AppComponent { active = false; }\n\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `<p [ngClass]=\"{ highlight: active }\">Toggle me</p>\n<button (click)=\"active=!active\">Toggle</button>`,\n})\nexport class AppComponent { active = false; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Attribute Directives (NgClass, NgStyle, ngModel) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Attribute Directives (NgClass, NgStyle, ngModel)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Attribute Directives (NgClass, NgStyle, ngModel) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { CommonModule } from \"@angular/common\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Attribute Directives (NgClass, NgStyle, ngModel) — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule],\n  template: `<p [ngClass]=\"{ highlight: active }\">Toggle me</p>\n<button (click)=\"active=!active\">Toggle</button>`,\n})\nexport class AppComponent { active = false; }\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Validation states, theme toggles, form inputs in template-driven forms.",
    "commonMistakes": "1. **Skipping the example** — reading about Attribute Directives (NgClass, NgStyle, ngModel) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Attribute Directives (NgClass, NgStyle, ngModel) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Attribute Directives (NgClass, NgStyle, ngModel)**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "[ngClass] accepts…",
        "options": [
          "Only string",
          "Object of class: boolean",
          "SQL query",
          "Route"
        ],
        "answer": 1
      },
      {
        "question": "NgModel requires…",
        "options": [
          "FormsModule",
          "RouterModule",
          "HttpClient",
          "NgRx"
        ],
        "answer": 0
      },
      {
        "question": "NgStyle sets…",
        "options": [
          "Routes",
          "Inline styles",
          "Database",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Attribute Directives (NgClass, NgStyle, ngModel)?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Attribute Directives (NgClass, NgStyle, ngModel)?",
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
  "pipes-builtin": {
    "estimatedMinutes": 33,
    "summary": "Transform display values with DatePipe, CurrencyPipe, UpperCasePipe, AsyncPipe, and more.",
    "objectives": [
      "Use pipe syntax in templates",
      "Apply DatePipe and CurrencyPipe",
      "Chain pipes",
      "Use AsyncPipe with Observables"
    ],
    "whatIs": "**Pipes** transform values in templates:\n\n```html\n{{ today | date:'mediumDate' }}\n{{ price | currency:'USD' }}\n{{ name | uppercase }}\n{{ user$ | async }}\n```\n\nCommon pipes: DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, DecimalPipe, PercentPipe, AsyncPipe.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\nimport { CommonModule, CurrencyPipe, DatePipe } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule, CurrencyPipe, DatePipe],\n  template: `<p>{{ today | date:'mediumDate' }}</p>\n<p>{{ price | currency:'USD' }}</p>`,\n})\nexport class AppComponent { today = new Date(); price = 49.99; }\n\nimport { Component } from \"@angular/core\";\nimport { CommonModule, CurrencyPipe, DatePipe } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule, CurrencyPipe, DatePipe],\n  template: `<p>{{ today | date:'mediumDate' }}</p>\n<p>{{ price | currency:'USD' }}</p>`,\n})\nexport class AppComponent { today = new Date(); price = 49.99; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Built-in Pipes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Built-in Pipes** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Built-in Pipes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { CommonModule, CurrencyPipe, DatePipe } from \"@angular/common\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Built-in Pipes — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\nimport { CommonModule, CurrencyPipe, DatePipe } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [CommonModule, CurrencyPipe, DatePipe],\n  template: `<p>{{ today | date:'mediumDate' }}</p>\n<p>{{ price | currency:'USD' }}</p>`,\n})\nexport class AppComponent { today = new Date(); price = 49.99; }\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "E-commerce prices, localized dates, async data from HTTP observables.",
    "commonMistakes": "1. **Skipping the example** — reading about Built-in Pipes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Built-in Pipes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Built-in Pipes**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Pipe syntax…",
        "options": [
          "{{ pipe(value) }}",
          "{{ value | pipe }}",
          "{{ value -> pipe }}",
          "{{ value.pipe }}"
        ],
        "answer": 1
      },
      {
        "question": "AsyncPipe works with…",
        "options": [
          "Strings only",
          "Observables/Promises",
          "CSS",
          "Routes"
        ],
        "answer": 1
      },
      {
        "question": "CurrencyPipe formats…",
        "options": [
          "Dates",
          "Money values",
          "Routes",
          "HTTP"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Built-in Pipes?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Built-in Pipes?",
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
  "custom-pipes": {
    "estimatedMinutes": 32,
    "summary": "Create reusable transform functions — @Pipe decorator with pure and impure pipes.",
    "objectives": [
      "Create a custom pipe",
      "Register in component imports",
      "Understand pure vs impure",
      "Use PipeTransform interface"
    ],
    "whatIs": "```typescript\n@Pipe({ name: \"truncate\", standalone: true })\nexport class TruncatePipe implements PipeTransform {\n  transform(value: string, limit = 20): string {\n    return value.length > limit ? value.slice(0, limit) + \"…\" : value;\n  }\n}\n// Template: {{ longText | truncate:50 }}\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<p>{{ 'Hello Angular' | uppercase }}</p><p>Use @Pipe to build truncate, reverse, etc.</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<p>{{ 'Hello Angular' | uppercase }}</p><p>Use @Pipe to build truncate, reverse, etc.</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Custom Pipes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Custom Pipes** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Custom Pipes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<p>{{ 'Hello Angular' | uppercase }}</p><p>Use @Pipe to build truncate, reverse, etc.</p>`,\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Custom Pipes — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<p>{{ 'Hello Angular' | uppercase }}</p><p>Use @Pipe to build truncate, reverse, etc.</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Custom Pipes appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Custom Pipes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Custom Pipes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Custom Pipes**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Custom pipe implements…",
        "options": [
          "PipeTransform",
          "Component",
          "Service",
          "Module"
        ],
        "answer": 0
      },
      {
        "question": "Pure pipe runs when…",
        "options": [
          "Always every CD cycle",
          "Input reference changes",
          "Never",
          "On HTTP only"
        ],
        "answer": 1
      },
      {
        "question": "Declare with…",
        "options": [
          "@Pipe",
          "@Component",
          "@Input",
          "@Route"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Custom Pipes?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Custom Pipes?",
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
  "services-dependency-injection": {
    "estimatedMinutes": 38,
    "summary": "Services hold shared logic and data — Angular DI injects them into components automatically.",
    "objectives": [
      "Create an @Injectable service",
      "Inject via constructor",
      "Understand providedIn root",
      "Separate data access from components"
    ],
    "whatIs": "```typescript\n@Injectable({ providedIn: \"root\" })\nexport class UserService {\n  getUsers() { return [{ id: 1, name: \"Alice\" }]; }\n}\n\n@Component({...})\nexport class UserListComponent {\n  constructor(private userService: UserService) {}\n  users = this.userService.getUsers();\n}\n```\n\n**DI** — Angular creates and injects service instances automatically.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Services + DI</h1><p>constructor(private api: ApiService)</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Services + DI</h1><p>constructor(private api: ApiService)</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Services & Dependency Injection in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Services & Dependency Injection** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Services & Dependency Injection when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Services + DI</h1><p>constructor(private api: ApiService)</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Services & Dependency Injection — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Services + DI</h1><p>constructor(private api: ApiService)</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Every Angular app has services for API, auth, state. NestJS uses same DI pattern on server.",
    "commonMistakes": "1. **Skipping the example** — reading about Services & Dependency Injection without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Services & Dependency Injection connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Services & Dependency Injection**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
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
        "question": "providedIn: 'root' means…",
        "options": [
          "Per component instance",
          "App-wide singleton",
          "Per route",
          "Never provided"
        ],
        "answer": 1
      },
      {
        "question": "Inject via…",
        "options": [
          "Constructor",
          "CSS",
          "HTML attribute",
          "Git"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Services & Dependency Injection?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Services & Dependency Injection?",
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
  "routing-navigation": {
    "estimatedMinutes": 38,
    "summary": "Build SPAs with RouterModule — routes, router-outlet, routerLink, and route parameters.",
    "objectives": [
      "Configure routes array",
      "Use router-outlet",
      "Navigate with routerLink",
      "Read route params"
    ],
    "whatIs": "```typescript\nconst routes: Routes = [\n  { path: \"\", component: HomeComponent },\n  { path: \"users/:id\", component: UserDetailComponent },\n];\n\n// Template\n<a routerLink=\"/users/1\">User 1</a>\n<router-outlet></router-outlet>\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<nav><a routerLink=\"/\">Home</a> | <a routerLink=\"/about\">About</a></nav>\n<router-outlet></router-outlet>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<nav><a routerLink=\"/\">Home</a> | <a routerLink=\"/about\">About</a></nav>\n<router-outlet></router-outlet>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Routing & Navigation in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Routing & Navigation** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Routing & Navigation when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<nav><a routerLink=\"/\">Home</a> | <a routerLink=\"/about\">About</a></nav>\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Routing & Navigation — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<nav><a routerLink=\"/\">Home</a> | <a routerLink=\"/about\">About</a></nav>\n<router-outlet></router-outlet>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Every Angular SPA — admin dashboards, e-commerce, internal tools.",
    "commonMistakes": "1. **Skipping the example** — reading about Routing & Navigation without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Routing & Navigation connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Routing & Navigation**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "router-outlet…",
        "options": [
          "Fetches HTTP",
          "Renders active route component",
          "Styles CSS",
          "Runs tests"
        ],
        "answer": 1
      },
      {
        "question": "routerLink vs href…",
        "options": [
          "Same thing",
          "routerLink = SPA navigation",
          "href required",
          "Neither works"
        ],
        "answer": 1
      },
      {
        "question": "Route params syntax…",
        "options": [
          "/users#id",
          "/users/:id",
          "/users?id",
          "/users.$id"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Routing & Navigation?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Routing & Navigation?",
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
  "route-guards": {
    "estimatedMinutes": 34,
    "summary": "Control route access with CanActivate, CanDeactivate, CanMatch — auth and unsaved changes.",
    "objectives": [
      "Implement CanActivate guard",
      "Block unauthorized routes",
      "Use CanDeactivate for unsaved forms",
      "Register guards in routes"
    ],
    "whatIs": "**Route guards** — interfaces that return boolean/UrlTree to allow or block navigation:\n\n| Guard | Purpose |\n|-------|---------|\n| CanActivate | Allow entering route? (auth check) |\n| CanDeactivate | Allow leaving? (unsaved changes) |\n| CanMatch | Should route match? |\n| Resolve | Pre-fetch data before route激活 |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Route Guards</h1><p>CanActivate · CanDeactivate · CanMatch</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Route Guards</h1><p>CanActivate · CanDeactivate · CanMatch</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Route Guards in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Route Guards** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Route Guards when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Route Guards</h1><p>CanActivate · CanDeactivate · CanMatch</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Route Guards — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Route Guards</h1><p>CanActivate · CanDeactivate · CanMatch</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Route Guards appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Route Guards without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Route Guards connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Route Guards**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CanActivate checks…",
        "options": [
          "CSS",
          "If user can enter route",
          "HTTP headers",
          "Pipes"
        ],
        "answer": 1
      },
      {
        "question": "CanDeactivate used for…",
        "options": [
          "Login",
          "Unsaved changes warning",
          "Date format",
          "Currency"
        ],
        "answer": 1
      },
      {
        "question": "Guard returns…",
        "options": [
          "Only string",
          "boolean or UrlTree or Observable",
          "CSS class",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Route Guards?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Route Guards?",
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
  "lazy-loading": {
    "estimatedMinutes": 33,
    "summary": "Load feature modules on demand — faster initial load by splitting bundles per route.",
    "objectives": [
      "Configure loadChildren",
      "Split feature areas into lazy chunks",
      "Measure bundle size improvement",
      "Use standalone lazy components"
    ],
    "whatIs": "**Lazy Loading Routes** is a core topic in Angular application development. Load feature modules on demand — faster initial load by splitting bundles per route.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>loadChildren: () => import('./feature')</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>loadChildren: () => import('./feature')</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Lazy Loading Routes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Lazy Loading Routes** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Lazy Loading Routes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>loadChildren: () => import('./feature')</h1>`,\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Lazy Loading Routes — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>loadChildren: () => import('./feature')</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Lazy Loading Routes appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Lazy Loading Routes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Lazy Loading Routes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Lazy Loading Routes**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Lazy loading loads code…",
        "options": [
          "On app start always",
          "When route is visited",
          "Never",
          "From CSS"
        ],
        "answer": 1
      },
      {
        "question": "Configured with…",
        "options": [
          "loadChildren",
          "lazyModule CSS",
          "ngLazy",
          "href"
        ],
        "answer": 0
      },
      {
        "question": "Benefit…",
        "options": [
          "Smaller initial bundle",
          "Faster CSS",
          "More Git commits",
          "SQL"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Lazy Loading Routes?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Lazy Loading Routes?",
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
  "template-driven-forms": {
    "estimatedMinutes": 39,
    "summary": "Simple forms with ngModel, template references, and built-in validation directives.",
    "objectives": [
      "Build form with ngModel",
      "Add required, minlength validation",
      "Use template ref to check form.valid",
      "Handle ngSubmit"
    ],
    "whatIs": "```html\n<form #f=\"ngForm\" (ngSubmit)=\"onSubmit(f)\">\n  <input name=\"email\" ngModel required email>\n  <button [disabled]=\"f.invalid\">Submit</button>\n</form>\n```\n\nAngular creates FormControl objects implicitly from template.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule, CommonModule],\n  template: `<form #f=\"ngForm\" (ngSubmit)=\"submitted=true\">\n  <input name=\"email\" ngModel required email placeholder=\"Email\">\n  <button [disabled]=\"f.invalid\">Go</button></form>\n<p *ngIf=\"submitted\">Submitted!</p>`,\n})\nexport class AppComponent { submitted = false; }\n\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule, CommonModule],\n  template: `<form #f=\"ngForm\" (ngSubmit)=\"submitted=true\">\n  <input name=\"email\" ngModel required email placeholder=\"Email\">\n  <button [disabled]=\"f.invalid\">Go</button></form>\n<p *ngIf=\"submitted\">Submitted!</p>`,\n})\nexport class AppComponent { submitted = false; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Template-Driven Forms in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Template-Driven Forms** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Template-Driven Forms when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nimport { FormsModule } from \"@angular/forms\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nimport { CommonModule } from \"@angular/common\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Template-Driven Forms — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\nimport { CommonModule } from \"@angular/common\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  imports: [FormsModule, CommonModule],\n  template: `<form #f=\"ngForm\" (ngSubmit)=\"submitted=true\">\n  <input name=\"email\" ngModel required email placeholder=\"Email\">\n  <button [disabled]=\"f.invalid\">Go</button></form>\n<p *ngIf=\"submitted\">Submitted!</p>`,\n})\nexport class AppComponent { submitted = false; }\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Template-Driven Forms appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Template-Driven Forms without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Template-Driven Forms connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Template-Driven Forms**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Template-driven uses…",
        "options": [
          "FormGroup in class",
          "ngModel in template",
          "SQL",
          "Router"
        ],
        "answer": 1
      },
      {
        "question": "ngModel requires…",
        "options": [
          "name attribute",
          "id only",
          "class only",
          "routerLink"
        ],
        "answer": 0
      },
      {
        "question": "Check validity via…",
        "options": [
          "#f='ngForm'",
          "CSS",
          "HTTP",
          "Pipe"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Template-Driven Forms?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Template-Driven Forms?",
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
  "reactive-forms": {
    "estimatedMinutes": 38,
    "summary": "Model-driven forms with FormGroup, FormControl, FormBuilder — scalable and testable.",
    "objectives": [
      "Create FormGroup with FormBuilder",
      "Bind with formControlName",
      "Add validators",
      "Handle dynamic form arrays"
    ],
    "whatIs": "```typescript\nform = this.fb.group({\n  email: [\"\", [Validators.required, Validators.email]],\n  password: [\"\", Validators.minLength(8)],\n});\n\n// Template\n<form [formGroup]=\"form\" (ngSubmit)=\"save()\">\n  <input formControlName=\"email\">\n</form>\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>FormGroup + FormBuilder</h1><p>formControlName=\"email\"</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>FormGroup + FormBuilder</h1><p>formControlName=\"email\"</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Reactive Forms in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Reactive Forms** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Reactive Forms when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>FormGroup + FormBuilder</h1><p>formControlName=\"email\"</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Reactive Forms — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>FormGroup + FormBuilder</h1><p>formControlName=\"email\"</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Reactive Forms appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Reactive Forms without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Reactive Forms connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Reactive Forms**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Reactive forms use…",
        "options": [
          "ngModel only",
          "FormGroup + formControlName",
          "SQL",
          "Router only"
        ],
        "answer": 1
      },
      {
        "question": "FormBuilder injected as…",
        "options": [
          "Component",
          "Service via DI",
          "Pipe",
          "Directive only"
        ],
        "answer": 1
      },
      {
        "question": "Validators.required is…",
        "options": [
          "CSS",
          "Built-in validator",
          "Route guard",
          "Pipe"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Reactive Forms?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Reactive Forms?",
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
  "http-client": {
    "estimatedMinutes": 35,
    "summary": "Fetch data with HttpClient — GET, POST, Observables, and typed responses.",
    "objectives": [
      "Inject HttpClient",
      "Make GET and POST requests",
      "Type response with generics",
      "Handle errors with catchError"
    ],
    "whatIs": "```typescript\n@Injectable({ providedIn: \"root\" })\nexport class ApiService {\n  constructor(private http: HttpClient) {}\n\n  getUsers() {\n    return this.http.get<User[]>(\"/api/users\");\n  }\n}\n```\n\nReturns **Observable** — subscribe in component or use async pipe.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>HttpClient.get&lt;User[]&gt;('/api/users')</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>HttpClient.get&lt;User[]&gt;('/api/users')</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTTP Client in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTTP Client** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTTP Client when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>HttpClient.get&lt;User[]&gt;('/api/users')</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### HTTP Client — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>HttpClient.get&lt;User[]&gt;('/api/users')</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "HTTP Client appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about HTTP Client without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTTP Client connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTTP Client**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "HttpClient returns…",
        "options": [
          "Promise only",
          "Observable",
          "string always",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "HTTP calls belong in…",
        "options": [
          "Component template",
          "Service",
          "CSS file",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Provide HttpClient with…",
        "options": [
          "provideHttpClient()",
          "ngModel",
          "routerLink",
          "NgFor"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of HTTP Client?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTTP Client?",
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
  "http-interceptors": {
    "estimatedMinutes": 31,
    "summary": "Intercept every HTTP request/response — attach auth tokens, log errors, show loading spinners.",
    "objectives": [
      "Create HttpInterceptor",
      "Attach Authorization header",
      "Handle global errors",
      "Register with provideHttpClient"
    ],
    "whatIs": "```typescript\nexport const authInterceptor: HttpInterceptorFn = (req, next) => {\n  const token = localStorage.getItem(\"token\");\n  if (token) {\n    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });\n  }\n  return next(req);\n};\n```\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Auth token · Error handling · Logging</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Auth token · Error handling · Logging</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTTP Interceptors in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTTP Interceptors** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTTP Interceptors when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Auth token · Error handling · Logging</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### HTTP Interceptors — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Auth token · Error handling · Logging</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "HTTP Interceptors appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about HTTP Interceptors without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTTP Interceptors connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTTP Interceptors**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Interceptor runs…",
        "options": [
          "Once per app",
          "On every HTTP request",
          "Only on GET",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "Clone request because…",
        "options": [
          "Requests are immutable",
          "CSS",
          "Routing",
          "Pipes"
        ],
        "answer": 0
      },
      {
        "question": "Functional interceptor type…",
        "options": [
          "HttpInterceptorFn",
          "NgModule",
          "Pipe",
          "Directive"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of HTTP Interceptors?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTTP Interceptors?",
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
  "rxjs-observables": {
    "estimatedMinutes": 37,
    "summary": "Angular uses RxJS Observables for async — HTTP, events, forms. Subscribe or use async pipe.",
    "objectives": [
      "Understand Observable vs Promise",
      "Subscribe and unsubscribe",
      "Use async pipe in templates",
      "Know Observable lifecycle"
    ],
    "whatIs": "**Observable** — stream of values over time:\n\n```typescript\nconst obs$ = this.http.get<User[]>(\"/api/users\");\nobs$.subscribe(users => console.log(users));\n\n// Or in template\nusers$ | async\n```\n\nroadmap.sh RxJS: reactive programming for async, callbacks, events.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Observable → subscribe → async pipe</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Observable → subscribe → async pipe</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain RxJS Observables in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**RxJS Observables** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for RxJS Observables when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Observable → subscribe → async pipe</h1>`,\n```\n\nIt asynchronous operation. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### RxJS Observables — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Observable → subscribe → async pipe</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Angular is built on RxJS — every senior Angular dev must know Observables.",
    "commonMistakes": "1. **Skipping the example** — reading about RxJS Observables without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — RxJS Observables connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **RxJS Observables**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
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
        "question": "async pipe handles…",
        "options": [
          "Subscribe + unsubscribe",
          "HTTP only",
          "Routing",
          "Forms only"
        ],
        "answer": 0
      },
      {
        "question": "HttpClient returns…",
        "options": [
          "Observable",
          "DOM element",
          "CSS class",
          "Route"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of RxJS Observables?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn RxJS Observables?",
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
  "rxjs-operators": {
    "estimatedMinutes": 36,
    "summary": "Transform streams with map, filter, switchMap, debounceTime, catchError — essential operators.",
    "objectives": [
      "Use pipe() with operators",
      "Apply map and filter",
      "Use switchMap for HTTP",
      "Handle errors with catchError"
    ],
    "whatIs": "```typescript\nthis.searchControl.valueChanges.pipe(\n  debounceTime(300),\n  distinctUntilChanged(),\n  switchMap(q => this.api.search(q)),\n  catchError(err => of([])),\n).subscribe(results => this.results = results);\n```\n\n**Pipeable operators** chain with .pipe(). **switchMap** cancels previous HTTP when new search term arrives.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>map · filter · switchMap · debounceTime · catchError</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>map · filter · switchMap · debounceTime · catchError</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain RxJS Operators in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**RxJS Operators** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for RxJS Operators when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>map · filter · switchMap · debounceTime · catchError</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### RxJS Operators — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>map · filter · switchMap · debounceTime · catchError</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "RxJS Operators appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about RxJS Operators without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — RxJS Operators connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **RxJS Operators**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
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
          "Previous inner Observable",
          "CSS",
          "Routes"
        ],
        "answer": 1
      },
      {
        "question": "debounceTime used for…",
        "options": [
          "Search input delay",
          "CSS animation",
          "Routing",
          "Forms module"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of RxJS Operators?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn RxJS Operators?",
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
  "lifecycle-hooks": {
    "estimatedMinutes": 33,
    "summary": "Tap into component lifecycle — ngOnInit, ngOnDestroy, ngOnChanges, and when to use each.",
    "objectives": [
      "Use ngOnInit for setup",
      "Clean up in ngOnDestroy",
      "React to @Input changes with ngOnChanges",
      "Know hook execution order"
    ],
    "whatIs": "| Hook | When |\n|------|------|\n| ngOnChanges | @Input values change |\n| ngOnInit | After first ngOnChanges — fetch data here |\n| ngDoCheck | Custom change detection |\n| ngOnDestroy | Before component destroyed — unsubscribe |\n| ngAfterViewInit | After view initialized — DOM access |\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ngOnInit · ngOnDestroy · ngOnChanges</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ngOnInit · ngOnDestroy · ngOnChanges</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Lifecycle Hooks in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Lifecycle Hooks** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Lifecycle Hooks when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>ngOnInit · ngOnDestroy · ngOnChanges</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Lifecycle Hooks — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ngOnInit · ngOnDestroy · ngOnChanges</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Lifecycle Hooks appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Lifecycle Hooks without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Lifecycle Hooks connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Lifecycle Hooks**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Fetch data in…",
        "options": [
          "constructor",
          "ngOnInit",
          "ngOnDestroy",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Unsubscribe in…",
        "options": [
          "ngOnInit",
          "ngOnDestroy",
          "template",
          "pipe"
        ],
        "answer": 1
      },
      {
        "question": "ngOnChanges fires when…",
        "options": [
          "@Input changes",
          "Route changes only",
          "CSS loads",
          "HTTP fails"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Lifecycle Hooks?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Lifecycle Hooks?",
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
  "change-detection": {
    "estimatedMinutes": 33,
    "summary": "How Angular updates the DOM when data changes — default vs OnPush strategy.",
    "objectives": [
      "Understand default change detection",
      "Use ChangeDetectionStrategy.OnPush",
      "Trigger marksForCheck when needed",
      "Avoid unnecessary re-renders"
    ],
    "whatIs": "Angular walks the component tree checking if data changed → updates DOM.\n\n```typescript\n@Component({\n  changeDetection: ChangeDetectionStrategy.OnPush,\n})\n```\n\n**OnPush** — only checks when @Input reference changes or events fire in component — faster for large apps.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Default vs OnPush</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Default vs OnPush</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Change Detection in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Change Detection** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Change Detection when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Default vs OnPush</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Change Detection — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Default vs OnPush</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Change Detection appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Change Detection without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Change Detection connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Change Detection**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Default CD checks…",
        "options": [
          "Only once",
          "Component tree on events/async",
          "Never",
          "CSS only"
        ],
        "answer": 1
      },
      {
        "question": "OnPush checks when…",
        "options": [
          "@Input ref changes or events",
          "Always every second",
          "Never",
          "HTTP only"
        ],
        "answer": 0
      },
      {
        "question": "Mutating input object with OnPush…",
        "options": [
          "Always detected",
          "May NOT trigger update",
          "Deletes component",
          "Runs tests"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Change Detection?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Change Detection?",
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
  "angular-signals": {
    "estimatedMinutes": 36,
    "summary": "Modern reactive primitives — signal(), computed(), effect() for fine-grained reactivity in Angular 16+.",
    "objectives": [
      "Create and update signals",
      "Use computed for derived state",
      "Compare signals vs Observables",
      "Use in templates with ()"
    ],
    "whatIs": "```typescript\ncount = signal(0);\ndouble = computed(() => this.count() * 2);\n\nincrement() { this.count.update(n => n + 1); }\n\n// Template: {{ count() }} {{ double() }}\n```\n\n**Signals** — synchronous reactive values. **computed** — derived automatically.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>signal() · computed() · effect()</h1><p>Angular 16+ reactive primitives</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>signal() · computed() · effect()</h1><p>Angular 16+ reactive primitives</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Angular Signals in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Angular Signals** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Angular Signals when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>signal() · computed() · effect()</h1><p>Angular 16+ reactive primitives</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Angular Signals — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>signal() · computed() · effect()</h1><p>Angular 16+ reactive primitives</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Angular Signals appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Angular Signals without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Angular Signals connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Angular Signals**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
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
        "question": "computed()…",
        "options": [
          "Manual subscribe",
          "Auto-updates when deps change",
          "HTTP only",
          "Routing"
        ],
        "answer": 1
      },
      {
        "question": "Signals introduced Angular…",
        "options": [
          "2",
          "16+",
          "1.0",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Angular Signals?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Angular Signals?",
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
  "ngrx-state-management": {
    "estimatedMinutes": 37,
    "summary": "Centralized state with Redux pattern — Store, Actions, Reducers, Effects, and Selectors.",
    "objectives": [
      "Understand Redux pattern in Angular",
      "Know Store, Actions, Reducers",
      "Use Effects for side effects",
      "Compare NgRx vs component state"
    ],
    "whatIs": "**NgRx** — reactive state management (Redux + RxJS):\n\n```\nComponent dispatches Action → Reducer updates Store → Selectors provide state → Component subscribes\n```\n\nroadmap.sh: NgRx and NGXS for application state management at scale.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Store · Actions · Reducers · Effects</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Store · Actions · Reducers · Effects</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain NgRx State Management in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**NgRx State Management** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for NgRx State Management when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Store · Actions · Reducers · Effects</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### NgRx State Management — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Store · Actions · Reducers · Effects</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "NgRx State Management appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about NgRx State Management without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — NgRx State Management connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **NgRx State Management**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "NgRx based on…",
        "options": [
          "jQuery",
          "Redux pattern",
          "CSS",
          "HTML"
        ],
        "answer": 1
      },
      {
        "question": "Reducer must be…",
        "options": [
          "Async only",
          "Pure function",
          "CSS class",
          "Route"
        ],
        "answer": 1
      },
      {
        "question": "Effects handle…",
        "options": [
          "Side effects like HTTP",
          "CSS only",
          "Templates",
          "Pipes"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of NgRx State Management?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn NgRx State Management?",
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
  "ssr-angular-universal": {
    "estimatedMinutes": 35,
    "summary": "Server-side rendering for faster first paint and SEO — Angular Universal / @angular/ssr.",
    "objectives": [
      "Understand SSR vs CSR",
      "Know Angular Universal benefits",
      "Use @angular/ssr in modern apps",
      "Compare with SSG/Scully"
    ],
    "whatIs": "**CSR** (default) — browser renders everything after JS loads.\n**SSR** — server pre-renders HTML, browser hydrates.\n\n```bash\nng add @angular/ssr\n```\n\nroadmap.sh: Angular Universal — faster first paint, better SEO.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular Universal · @angular/ssr</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular Universal · @angular/ssr</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain SSR with Angular Universal in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**SSR with Angular Universal** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for SSR with Angular Universal when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Angular Universal · @angular/ssr</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### SSR with Angular Universal — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Angular Universal · @angular/ssr</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "SSR with Angular Universal appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about SSR with Angular Universal without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — SSR with Angular Universal connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **SSR with Angular Universal**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "SSR renders HTML…",
        "options": [
          "Only in browser",
          "On server first",
          "In CSS",
          "In Git"
        ],
        "answer": 1
      },
      {
        "question": "Angular Universal is…",
        "options": [
          "CSS framework",
          "SSR tool",
          "Database",
          "Test runner"
        ],
        "answer": 1
      },
      {
        "question": "SEO benefit from…",
        "options": [
          "SSR pre-rendered HTML",
          "More CSS",
          "Git commits",
          "Pipes"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of SSR with Angular Universal?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn SSR with Angular Universal?",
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
  "testing-angular": {
    "estimatedMinutes": 35,
    "summary": "Unit test components and services with Jasmine + Karma — TestBed, mocks, and async testing.",
    "objectives": [
      "Write component spec with TestBed",
      "Test services with mocks",
      "Query DOM in tests",
      "Run ng test"
    ],
    "whatIs": "Angular CLI includes **Jasmine** (assertions) + **Karma** (test runner):\n\n```typescript\ndescribe(\"HeroComponent\", () => {\n  it(\"should create\", () => {\n    TestBed.configureTestingModule({ imports: [HeroComponent] });\n    const fixture = TestBed.createComponent(HeroComponent);\n    expect(fixture.componentInstance).toBeTruthy();\n  });\n});\n```\n\nroadmap.sh: ng test, testing components, services, pipes.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Jasmine + Karma + TestBed</h1><p>ng test</p>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Jasmine + Karma + TestBed</h1><p>ng test</p>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Testing Angular Apps in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Testing Angular Apps** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Testing Angular Apps when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>Jasmine + Karma + TestBed</h1><p>ng test</p>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Testing Angular Apps — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>Jasmine + Karma + TestBed</h1><p>ng test</p>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Testing Angular Apps appears in production websites and is expected knowledge for frontend developers building with ANGULAR.",
    "commonMistakes": "1. **Skipping the example** — reading about Testing Angular Apps without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Testing Angular Apps connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Testing Angular Apps**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "ng test runs…",
        "options": [
          "E2E only",
          "Unit tests via Karma",
          "Deploy",
          "Lint"
        ],
        "answer": 1
      },
      {
        "question": "TestBed…",
        "options": [
          "CSS tool",
          "Configures test Angular module",
          "HTTP client",
          "Router"
        ],
        "answer": 1
      },
      {
        "question": "Jasmine provides…",
        "options": [
          "Routing",
          "describe/it/expect assertions",
          "CSS",
          "HTTP"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Testing Angular Apps?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Testing Angular Apps?",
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
  "angular-deploy": {
    "estimatedMinutes": 31,
    "summary": "Build and deploy Angular apps — ng build, environment config, and hosting on Vercel/Netlify.",
    "objectives": [
      "Run production build",
      "Configure environment files",
      "Deploy static output",
      "Set up CI/CD"
    ],
    "whatIs": "**Angular Deploy (Vercel & Production)** is a core topic in Angular application development. Build and deploy Angular apps — ng build, environment config, and hosting on Vercel/Netlify.\n\n### Mental model\n\nUI = data + render function. When data changes, the framework updates the DOM efficiently. Your lesson code shows the smallest slice of that pattern — master it here before scaling to full apps.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng build → dist/ → Vercel</h1>`,\n})\nexport class AppComponent {}\n\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng build → dist/ → Vercel</h1>`,\n})\nexport class AppComponent {}\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Angular Deploy (Vercel & Production) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Angular Deploy (Vercel & Production)** matters because real Angular application development work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the Sandpack Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Angular Deploy (Vercel & Production) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the angular track.\n\nModify the component template or service and watch the UI react.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nimport { Component } from \"@angular/core\";\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@Component({\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nselector: \"app-root\",\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nstandalone: true,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntemplate: `<h1>ng build → dist/ → Vercel</h1>`,\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "### Angular Deploy (Vercel & Production) — Code Example\n\n```typescript\nimport { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-root\",\n  standalone: true,\n  template: `<h1>ng build → dist/ → Vercel</h1>`,\n})\nexport class AppComponent {}\n```\n\n**How to read this:** Study each line. Change one thing at a time in the Live Demo.",
    "realWorld": "Enterprise Angular apps deploy to cloud with automated CI/CD pipelines.",
    "commonMistakes": "1. **Skipping the example** — reading about Angular Deploy (Vercel & Production) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Angular Deploy (Vercel & Production) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Angular Deploy (Vercel & Production)**. Modify the component template or service and watch the UI react. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Production command…",
        "options": [
          "ng serve",
          "ng build --configuration production",
          "ng new",
          "ng lint"
        ],
        "answer": 1
      },
      {
        "question": "Deploy folder…",
        "options": [
          "node_modules",
          "dist/",
          "src/",
          ".git"
        ],
        "answer": 1
      },
      {
        "question": "environment.prod.ts for…",
        "options": [
          "CSS themes",
          "Production API URLs",
          "Git",
          "Tests"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Angular Deploy (Vercel & Production)?",
        "options": [
          "CSS decoration only",
          "Core angular knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Angular Deploy (Vercel & Production)?",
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
