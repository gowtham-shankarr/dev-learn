import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { ANGULAR_GENERATED } from "./deep-content/generated/angular.mjs";
import { ANGULAR_DEEP } from "./angular-deep/index.mjs";

/** Default standalone Angular component for sandpack */
const ng = (_title, template, classBody = "") =>
  `import { Component } from "@angular/core";\n@Component({\n  selector: "app-root",\n  standalone: true,\n  template: \`${template}\`,\n})\nexport class AppComponent {${classBody ? `\n  ${classBody.trim()}\n` : ""}}`;

const sandpack = (code) => ({
  playground: "sandpack-angular",
  sandpackTemplate: "angular",
  sandpackFiles: { "/src/app.component.ts": code },
});

/** Aligned with https://roadmap.sh/angular */
export const _angularLessons = [
  L("what-is-angular", "What is Angular?", "angular", "base", 1, 22, {
    summary: "Angular is a TypeScript-based framework for building scalable single-page applications — not a language, but a full platform.",
    objectives: ["Explain what Angular is vs React/Vue", "Understand component-based architecture", "Know when Angular fits a project", "See a minimal Angular component"],
    whatIs: `**Angular** is a **platform and framework** for building client applications in **HTML + TypeScript**. Per [roadmap.sh/angular](https://roadmap.sh/angular), Angular is written in TypeScript and ships as libraries you import.

\`\`\`
Angular app = Components + Services + Routing + Forms + HTTP
All organized with TypeScript + Angular CLI
\`\`\`

Angular is a **full framework** (routing, forms, HTTP built-in) vs React which is a UI library.`,
    whyUse: "- **Enterprise scale** — structure for large teams\n- **Batteries included** — router, forms, HTTP client\n- **TypeScript first** — type safety everywhere\n- **Google-backed** — long-term support, used at Google",
    whenToUse: "**Angular when:** large enterprise apps, teams wanting conventions, long-lived internal tools.\n\n**Consider React/Next when:** startups, content sites, maximum ecosystem flexibility.",
    steps: [
      { title: "Understand the platform", body: "Angular = framework, TypeScript = language it uses" },
      { title: "Component model", body: "UI = tree of components with template + class" },
      { title: "CLI workflow", body: "ng new → ng serve → develop → ng build" },
      { title: "Compare to React", body: "Angular enforces more structure; React is more flexible" },
      { title: "Run first component", body: "See selector, template, class in Live Demo" },
    ],
    example: `\`\`\`typescript
@Component({
  selector: "app-root",
  standalone: true,
  template: \`<h1>{{ title }}</h1>\`,
})
export class AppComponent {
  title = "Hello Angular!";
}
\`\`\``,
    realWorld: "Google Admin, Microsoft Office online, many banking and government enterprise dashboards.",
    commonMistakes: "1. **Learning Angular before JS/TS** — learn fundamentals first\n2. **Expecting it to be a language** — it's a framework\n3. **Ignoring CLI** — ng commands are core workflow",
    tryIt: "Change the title property in the Live Demo and see interpolation update.",
    quiz: [q("Angular is written in…", ["Python", "TypeScript", "CSS", "SQL"], 1), q("Angular is a…", ["Database", "Full framework", "Browser", "CSS preprocessor"], 1), q("Main building block is…", ["Database table", "Component", "Git branch", "npm script"], 1)],
    ...sandpack(ng("Hello Angular!", `<h1>{{ title }}</h1>`, `\n  title = "Hello Angular!";\n`)),
  }),

  L("angularjs-vs-angular", "AngularJS vs Angular", "angular", "base", 2, 18, {
    summary: "AngularJS (1.x) is legacy — ended Jan 2022. Modern Angular (2+) is completely different. Learn the right one.",
    objectives: ["Distinguish AngularJS from modern Angular", "Know why AngularJS is deprecated", "Use correct docs (angular.dev)", "Avoid outdated tutorials"],
    whatIs: `| | AngularJS (1.x) | Modern Angular (2+) |
|--|-----------------|---------------------|
| Status | **Deprecated** (2022) | Active |
| Language | JavaScript | **TypeScript** |
| Architecture | Controllers + $scope | **Components** |
| CLI | None | **Angular CLI** |
| Docs | angularjs.org | **angular.dev** |`,
    whyUse: "Avoid wasting time on AngularJS tutorials. Job postings mean modern Angular unless they say 'AngularJS' explicitly.",
    whenToUse: "Always learn **modern Angular** (v17+). Only touch AngularJS for legacy maintenance.",
    steps: [
      { title: "Check version", body: "package.json @angular/core — 17, 18, 19+" },
      { title: "Use angular.dev", body: "Official modern docs — not angular.io legacy redirects" },
      { title: "Components not controllers", body: "No $scope — use component class properties" },
      { title: "CLI required", body: "ng new, ng generate — standard workflow" },
      { title: "Standalone default", body: "Modern apps skip NgModules" },
    ],
    realWorld: "Companies still on AngularJS need migration projects. New projects use Angular 17+ with standalone components.",
    commonMistakes: "1. **Google 'Angular tutorial'** — check publish date\n2. **Using angular.js CDN** — that's AngularJS\n3. **Controllers pattern** — obsolete in modern Angular",
    tryIt: "Search npm for @angular/core version in any modern project — should be 17+.",
    quiz: [q("AngularJS support ended…", ["2020", "2022", "Never", "2026"], 1), q("Modern Angular uses…", ["Controllers + $scope", "TypeScript components", "PHP", "jQuery only"], 1), q("Official modern docs at…", ["angularjs.org", "angular.dev", "jquery.com", "react.dev"], 1)],
    ...sandpack(ng("Modern Angular", `<h1>Angular 17+</h1><p>Component-based, TypeScript, CLI</p>`)),
  }),

  L("angular-cli-setup", "Angular CLI Setup", "angular", "base", 3, 24, {
    summary: "Install Angular CLI globally or per-project — scaffold, serve, build, and generate code.",
    objectives: ["Install @angular/cli", "Create a new project with ng new", "Run ng serve for dev", "Understand project structure"],
    whatIs: `**Angular CLI** — command-line tool for Angular development:

\`\`\`bash
npm install -g @angular/cli   # or use npx
ng new my-app                 # scaffold project
cd my-app && ng serve         # dev server localhost:4200
ng build                      # production build
\`\`\`

Generated structure: \`src/app/\` components, \`angular.json\` config, \`tsconfig.json\` types.`,
    whyUse: "CLI generates best-practice structure, runs tests, optimizes builds. Every Angular job uses CLI.",
    whenToUse: "**ng new** for every new app. **ng generate** for components, services, pipes.",
    steps: [
      { title: "Install CLI", body: "npm install -g @angular/cli (or npx ng)" },
      { title: "Create project", body: "ng new my-app — choose standalone, SCSS, routing" },
      { title: "Serve", body: "ng serve — hot reload at localhost:4200" },
      { title: "Explore structure", body: "src/app/app.component.ts — root component" },
      { title: "Build", body: "ng build — output to dist/" },
    ],
    realWorld: "Enterprise Angular teams standardize on CLI schematics for consistent project layout.",
    commonMistakes: "1. **Manual setup without CLI** — painful and non-standard\n2. **Wrong Node version** — check Angular version requirements\n3. **Skipping routing flag** — harder to add later",
    tryIt: "Memorize: ng new, ng serve, ng build, ng generate component.",
    quiz: [q("Create new Angular app…", ["npm init", "ng new", "git clone only", "index.html"], 1), q("Dev server default port…", ["3000", "4200", "8080", "5000"], 1), q("Production output folder…", ["src", "dist", "node_modules", "public"], 1)],
    ...sandpack(ng("CLI Workflow", `<h1>ng serve → develop → ng build</h1>`)),
  }),

  L("ng-cli-commands", "ng CLI Commands (serve, build, generate, test)", "angular", "base", 4, 22, {
    summary: "Master essential CLI commands — ng serve, ng build, ng generate, ng test — from roadmap.sh Angular track.",
    objectives: ["Use ng serve for development", "Build for production with ng build", "Generate components with ng g c", "Run unit tests with ng test"],
    whatIs: `| Command | Purpose |
|---------|---------|
| \`ng serve\` | Dev server + watch rebuild |
| \`ng build\` | Compile to dist/ (production with --configuration production) |
| \`ng generate component hero\` | Create component files |
| \`ng generate service api\` | Create injectable service |
| \`ng test\` | Run Karma/Jasmine unit tests |
| \`ng e2e\` | End-to-end tests (Playwright/Cypress in modern setups) |`,
    whyUse: "roadmap.sh lists each CLI command as a core skill. Memorize the workflow for interviews and daily dev.",
    whenToUse: "Daily development cycle: serve → code → test → build → deploy.",
    steps: [
      { title: "ng serve", body: "Starts dev server, watches file changes" },
      { title: "ng build", body: "Production build with tree-shaking and AOT compilation" },
      { title: "ng g c name", body: "Shorthand for ng generate component" },
      { title: "ng g s name", body: "Generate service in src/app" },
      { title: "ng test", body: "Runs Jasmine specs in Chrome via Karma" },
    ],
    realWorld: "CI pipelines run ng test && ng build --configuration production before deploy.",
    commonMistakes: "1. **Deploying ng serve output** — use ng build\n2. **Manual file creation** — use ng generate for consistency\n3. **Skipping tests in CI**",
    tryIt: "List the 5 commands you'd run from cloning a repo to deploying.",
    quiz: [q("ng g c hero creates…", ["Database", "A component", "CSS file only", "package.json"], 1), q("Production build uses…", ["ng serve", "ng build", "ng new", "npm start only"], 1), q("Unit tests via…", ["ng test", "ng deploy", "ng lint only", "git test"], 0)],
    ...sandpack(ng("CLI Commands", `<h1>ng serve · ng build · ng g · ng test</h1>`)),
  }),

  L("angular-schematics", "Angular Schematics", "angular", "intermediate", 5, 20, {
    summary: "Schematics are code generators that transform projects — ng generate uses them under the hood.",
    objectives: ["Understand what schematics are", "Use ng generate with schematics", "Know schematic collections", "Customize generation with flags"],
    whatIs: `**Schematics** = template-based code generators with logic.

\`\`\`bash
ng generate component hero --standalone --inline-template
ng generate @angular/material:table
\`\`\`

Every \`ng generate\` runs a schematic that creates files and updates module/imports.`,
    whyUse: "Consistent code across teams. Libraries (Material, NgRx) ship schematics for setup.",
    whenToUse: "Always prefer ng generate over copy-paste. Use library schematics for Material tables, etc.",
    steps: [
      { title: "Run ng generate", body: "ng generate component hero — creates files + updates imports" },
      { title: "Pass flags", body: "--standalone, --inline-template, --skip-tests as needed" },
      { title: "Use library schematics", body: "ng add @angular/material runs setup schematic" },
      { title: "Inspect output", body: "Check created files and angular.json changes" },
      { title: "Avoid manual copy", body: "Schematics keep project structure consistent" },
    ],
    realWorld: "Companies publish internal schematic collections for company-standard components.",
    commonMistakes: "1. **Copy-pasting components** — misses schematic updates\n2. **Wrong collection** — specify @scope/package:schematic",
    tryIt: "What flags would you pass to generate a standalone component with inline styles?",
    quiz: [q("Schematics are…", ["CSS frameworks", "Code generators", "Databases", "Git hooks"], 1), q("ng generate uses…", ["Manual copy", "Schematics", "Python", "SQL"], 1), q("Material library provides…", ["Only CSS", "Schematics for components", "Database ORM", "Git"], 1)],
    ...sandpack(ng("Schematics", `<h1>ng generate = schematic templates</h1>`)),
  }),

  L("components-and-templates", "Components & Templates", "angular", "base", 6, 26, {
    summary: "Components are the building blocks — TypeScript class + HTML template + CSS + selector.",
    objectives: ["Create a component with @Component", "Write inline and external templates", "Use selector in parent template", "Understand component metadata"],
    whatIs: `Every Angular UI piece is a **component**:

\`\`\`typescript
@Component({
  selector: "app-hero",
  standalone: true,
  template: \`<h2>{{ hero.name }}</h2>\`,
  styles: [\`h2 { color: steelblue; }\`],
})
export class HeroComponent {
  hero = { name: "Alice" };
}
\`\`\`

Use in parent: \`<app-hero></app-hero>\``,
    whyUse: "roadmap.sh: Components are the main building block — template + class + selector + styles.",
    whenToUse: "Every UI element — pages, buttons, cards, forms — is a component.",
    steps: [
      { title: "@Component decorator", body: "Marks class as Angular component" },
      { title: "selector", body: "CSS selector to use in templates — app-hero" },
      { title: "template", body: "HTML with Angular syntax — or templateUrl for external file" },
      { title: "Class properties", body: "hero.name available in template via {{ }}" },
      { title: "Compose", body: "Nest components in parent templates" },
    ],
    realWorld: "Google Admin has hundreds of components — each feature area is component tree.",
    commonMistakes: "1. **Logic in template** — keep templates simple, logic in class\n2. **Wrong selector** — must match usage in HTML",
    tryIt: "Add a second property to the component and display it in the template.",
    quiz: [q("Component consists of…", ["SQL + CSS", "Class + template + selector", "Git only", "npm only"], 1), q("selector: 'app-hero' used as…", ["<app-hero>", "#app-hero only", ".app-hero only", "import"], 0), q("Template data from…", ["Database directly", "Component class properties", "CSS", "Git"], 1)],
    ...sandpack(ng("Hero", `<h2>{{ hero.name }}</h2><p>Power: {{ hero.power }}</p>`, `\n  hero = { name: "Alice", power: 100 };\n`)),
  }),

  L("standalone-components", "Standalone Components", "angular", "base", 7, 24, {
    summary: "Modern Angular uses standalone components — no NgModule required. Default in Angular 17+.",
    objectives: ["Create standalone: true components", "Import dependencies directly", "Bootstrap with bootstrapApplication", "Understand NgModule vs standalone"],
    whatIs: `**Standalone components** (Angular 14+, default 17+):

\`\`\`typescript
@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: "app-card",
  template: \`<a routerLink="/home">Home</a>\`,
})
export class CardComponent {}
\`\`\`

No \`@NgModule\` wrapper — import what you need directly in the component.`,
    whyUse: "Simpler mental model. Less boilerplate. roadmap.sh highlights standalone as modern approach.",
    whenToUse: "**All new projects** use standalone. Legacy apps may still have NgModules — migrate gradually.",
    steps: [
      { title: "standalone: true", body: "Add to @Component metadata" },
      { title: "imports array", body: "Import CommonModule, forms, other components" },
      { title: "bootstrapApplication", body: "main.ts bootstraps standalone AppComponent" },
      { title: "ng g --standalone", body: "CLI generates standalone by default" },
      { title: "Skip NgModule", body: "No app.module.ts in new projects" },
    ],
    realWorld: "All Angular docs and new CLI projects use standalone. NgModules are legacy pattern.",
    commonMistakes: "1. **Old tutorials with NgModule** — adapt to standalone\n2. **Forgetting imports** — standalone must import CommonModule for *ngIf",
    tryIt: "Identify standalone: true in the Live Demo component metadata.",
    quiz: [q("Standalone components skip…", ["Templates", "NgModule", "TypeScript", "HTML"], 1), q("Default in Angular 17+…", ["NgModules only", "Standalone", "jQuery", "PHP"], 1), q("Import dependencies in…", ["imports array on component", "package.json only", "CSS file", "Git"], 0)],
    ...sandpack(ng("Standalone", `<h1>standalone: true</h1><p>No NgModule needed</p>`)),
  }),

  L("template-syntax-interpolation", "Template Syntax & Interpolation", "angular", "base", 8, 22, {
    summary: "Use {{ }} interpolation and template expressions to display component data in the view.",
    objectives: ["Use double-curlies interpolation", "Write template expressions", "Bind to component methods", "Understand one-way data flow to view"],
    whatIs: `**Interpolation** — \`{{ expression }}\` displays component data:

\`\`\`html
<h1>{{ title }}</h1>
<p>{{ getGreeting() }}</p>
<p>2 + 2 = {{ 2 + 2 }}</p>
\`\`\`

Angular evaluates the expression and updates the DOM when data changes.`,
    whyUse: "roadmap.sh Templates section: interpolation is the most basic binding — display dynamic text.",
    whenToUse: "Displaying strings, numbers, results of methods. For HTML attributes use property binding [].",
    steps: [
      { title: "Basic interpolation", body: "{{ name }} — displays property" },
      { title: "Expressions", body: "{{ price * 1.2 }} — math in template" },
      { title: "Method calls", body: "{{ formatDate(d) }} — keep methods pure/fast" },
      { title: "Pipes in interpolation", body: "{{ date | date:'short' }}" },
      { title: "Avoid complex logic", body: "Heavy logic belongs in class, not template" },
    ],
    realWorld: "Every Angular template uses interpolation for headings, labels, dynamic text.",
    commonMistakes: "1. **Side effects in methods** — getData() called every change detection cycle\n2. **HTML in strings** — use innerHTML binding carefully (XSS)",
    tryIt: "Add {{ 10 * 5 }} and a method call to the template.",
    quiz: [q("Interpolation syntax…", ["[[ ]]", "{{ }}", "<% %>", "${}"], 1), q("Interpolation direction…", ["View to model", "Component to view", "Database to server", "CSS to HTML"], 1), q("Heavy logic should be in…", ["Template", "Component class", "CSS", "package.json"], 1)],
    ...sandpack(ng("Interpolation", `<h1>{{ title }}</h1><p>Total: {{ price * qty }}</p>`, `\n  title = "Order Summary";\n  price = 9.99;\n  qty = 3;\n`)),
  }),

  L("data-binding", "Data Binding (Property, Event, Two-way)", "angular", "base", 9, 26, {
    summary: "Property binding [], event binding (), and two-way [(ngModel)] — sync view and model.",
    objectives: ["Use property binding [prop]", "Use event binding (event)", "Apply two-way binding with ngModel", "Understand binding direction"],
    whatIs: `| Binding | Syntax | Direction |
|---------|--------|-----------|
| Interpolation | \`{{ }}\` | Component → View |
| Property | \`[disabled]="isDisabled"\` | Component → View |
| Event | \`(click)="save()"\` | View → Component |
| Two-way | \`[(ngModel)]="name"\` | Both ways |`,
    whyUse: "roadmap.sh: property, event, and data binding keep view and model in sync.",
    whenToUse: "**[prop]** for element properties. **(click)** for user actions. **[(ngModel)]** for form inputs (import FormsModule).",
    steps: [
      { title: "Property binding", body: "[disabled]='!isValid' — set DOM property" },
      { title: "Event binding", body: "(click)='onSave()' — handle clicks" },
      { title: "Two-way", body: "[(ngModel)]='name' — input syncs both ways" },
      { title: "Combine", body: "Button (click) with [disabled] binding" },
      { title: "Import FormsModule", body: "Required for ngModel in standalone: imports: [FormsModule]" },
    ],
    realWorld: "Forms, toggles, buttons, dynamic attributes — all use these three binding types.",
    commonMistakes: "1. **disabled='isDisabled'** — string not boolean; use [disabled]\n2. **Forgetting FormsModule** for ngModel",
    tryIt: "Add an input with two-way binding and a button that clears it on click.",
    quiz: [q("[property] binding sets…", ["CSS class only", "DOM property from component", "Database", "Git"], 1), q("(click) listens for…", ["Property change", "User events", "HTTP", "Routing"], 1), q("Two-way binding syntax…", ["{{}}", "[()]", "[()]", "[(ngModel)]"], 3)],
    ...sandpack(`import { Component } from "@angular/core";\nimport { FormsModule } from "@angular/forms";\n@Component({\n  selector: "app-root",\n  standalone: true,\n  imports: [FormsModule],\n  template: \`\n    <input [(ngModel)]="name" placeholder="Name">\n    <p>Hello, {{ name || 'stranger' }}!</p>\n    <button (click)="name=''">Clear</button>\n  \`,\n})\nexport class AppComponent { name = ""; }`),
  }),

  L("template-reference-variables", "Template Reference Variables", "angular", "base", 10, 20, {
    summary: "Use #ref variables to reference DOM elements or components within a template.",
    objectives: ["Declare #ref on elements", "Pass refs to methods", "Access component instances", "Use with ViewChild pattern"],
    whatIs: `**Template reference variable** — \`#name\` creates a reference:

\`\`\`html
<input #nameInput value="Alice">
<button (click)="greet(nameInput.value)">Greet</button>
<p #msg></p>
\`\`\`

\`#nameInput\` refers to the input element — access .value, .focus(), etc.`,
    whyUse: "roadmap.sh: reference vars pass data between parts of a template without extra class properties.",
    whenToUse: "Focus management, reading input values on submit, referencing child components.",
    commonMistakes: "1. **Same # name twice** — must be unique per template\n2. **Using before init** — element must exist in template",
    tryIt: "Add #box to a div and log its textContent on button click.",
    quiz: [q("Template ref declared with…", ["@", "#", "$", "%"], 1), q("Ref gives access to…", ["npm", "DOM element or component", "Database", "Git"], 1), q("Use case…", ["SQL queries", "Focus input, read values", "CSS only", "Routing only"], 1)],
    ...sandpack(ng("Refs", `<input #nameInput value="Bob">\n<button (click)="greet(nameInput.value)">Greet</button>\n<p>{{ message }}</p>`, `\n  message = "";\n  greet(v: string) { this.message = "Hi, " + v; }\n`)),
  }),

  L("input-output", "@Input() and @Output()", "angular", "intermediate", 11, 26, {
    summary: "Parent-child communication — @Input() receives data, @Output() emits events with EventEmitter.",
    objectives: ["Pass data to child with @Input", "Emit events with @Output and EventEmitter", "Use in parent template", "Type inputs and outputs"],
    whatIs: `\`\`\`typescript
// child.component.ts
@Input() label = "Click";
@Output() clicked = new EventEmitter<string>();

onClick() { this.clicked.emit("clicked!"); }

// parent template
<app-button [label]="btnText" (clicked)="handleClick($event)">
\`\`\``,
    whyUse: "roadmap.sh: Input/Output is how components compose — reusable child components with parent control.",
    whenToUse: "**@Input** when child displays parent data. **@Output** when child notifies parent of actions.",
    steps: [
      { title: "@Input() prop", body: "Child receives value from parent [prop]" },
      { title: "@Output() event", body: "Child emits via EventEmitter" },
      { title: "Parent binding", body: "[label]='text' (clicked)='handler($event)'" },
      { title: "Type EventEmitter", body: "new EventEmitter<number>()" },
      { title: "Required inputs", body: "@Input({ required: true }) in Angular 16+" },
    ],
    realWorld: "Design systems — Button, Card, Modal components all use Input/Output.",
    commonMistakes: "1. **Mutating @Input in child** — treat as read-only\n2. **Forgetting $event** in parent handler",
    tryIt: "Design a child component with @Input title and @Output close event.",
    quiz: [q("@Input passes data…", ["Child to parent", "Parent to child", "To database", "To CSS"], 1), q("@Output uses…", ["EventEmitter", "localStorage", "fetch", "CSS"], 0), q("Parent listens with…", ["[event]", "(event)", "{{event}}", "#event"], 1)],
    ...sandpack(ng("I/O", `<app-child [count]="n" (increment)="n=$event"></app-child><p>Parent count: {{ n }}</p>`, `\n  n = 0;\n`)),
  }),

  L("structural-directives", "Structural Directives (*ngIf, *ngFor)", "angular", "base", 12, 26, {
    summary: "Change DOM structure with *ngIf, *ngFor, and *ngSwitch — roadmap.sh built-in directives.",
    objectives: ["Show/hide with *ngIf", "Loop with *ngFor", "Switch with *ngSwitch", "Use trackBy for performance"],
    whatIs: `**Structural directives** change the DOM layout:

\`\`\`html
<p *ngIf="isLoggedIn">Welcome back!</p>
<ul>
  <li *ngFor="let item of items; trackBy: trackById">{{ item.name }}</li>
</ul>
<div [ngSwitch]="status">
  <p *ngSwitchCase="'loading'">Loading...</p>
  <p *ngSwitchDefault>Done</p>
</div>
\`\`\``,
    whyUse: "Conditional UI and lists — every Angular app uses *ngIf and *ngFor daily.",
    whenToUse: "**ngIf** for show/hide. **ngFor** for lists. **ngSwitch** for multiple discrete states.",
    steps: [
      { title: "*ngIf", body: "Element added/removed from DOM based on condition" },
      { title: "else template", body: "*ngIf='x; else noData' with ng-template" },
      { title: "*ngFor", body: "let item of items — loop collection" },
      { title: "trackBy", body: "trackBy: fn — avoid re-rendering entire list" },
      { title: "Import CommonModule", body: "Provides NgIf, NgFor directives" },
    ],
    realWorld: "Product lists, nav menus, permission-gated UI — all structural directives.",
    commonMistakes: "1. **ngIf vs hidden** — ngIf removes from DOM; [hidden] keeps it\n2. **No trackBy on large lists** — performance issues",
    tryIt: "Add *ngFor over an array and *ngIf to show empty state.",
    quiz: [q("*ngIf…", ["Styles element", "Adds/removes DOM", "Fetches HTTP", "Routes"], 1), q("*ngFor syntax…", ["*ngFor='item of items'", "*ngFor='let item of items'", "*loop='items'", "*each='items'"], 1), q("trackBy improves…", ["CSS", "List rendering performance", "Git", "SQL"], 1)],
    ...sandpack(`import { Component } from "@angular/core";\nimport { CommonModule } from "@angular/common";\n@Component({\n  selector: "app-root",\n  standalone: true,\n  imports: [CommonModule],\n  template: \`\n    <ul><li *ngFor="let s of skills">{{ s }}</li></ul>\n    <p *ngIf="skills.length === 0">No skills yet</p>\n  \`,\n})\nexport class AppComponent { skills = ["HTML", "CSS", "Angular"]; }`),
  }),

  L("builtin-directives", "Attribute Directives (NgClass, NgStyle, ngModel)", "angular", "intermediate", 13, 22, {
    summary: "NgClass, NgStyle, and NgModel — change element appearance and two-way form binding.",
    objectives: ["Toggle classes with [ngClass]", "Set styles with [ngStyle]", "Use ngModel for forms", "Combine with structural directives"],
    whatIs: `**Attribute directives** change element behavior/appearance:

\`\`\`html
<div [ngClass]="{ active: isActive, disabled: !enabled }">...</div>
<p [ngStyle]="{ color: error ? 'red' : 'green' }">Status</p>
<input [(ngModel)]="email" name="email">
\`\`\``,
    whyUse: "roadmap.sh built-in directives: NgClass, NgStyle, NgModel for dynamic UI.",
    whenToUse: "**ngClass** dynamic CSS classes. **ngStyle** inline styles. **ngModel** simple two-way forms.",
    realWorld: "Validation states, theme toggles, form inputs in template-driven forms.",
    commonMistakes: "1. **ngClass vs class binding** — ngClass for object/map of classes\n2. **ngModel without name** — required in forms",
    tryIt: "Toggle a class with a button using [ngClass].",
    quiz: [q("[ngClass] accepts…", ["Only string", "Object of class: boolean", "SQL query", "Route"], 1), q("NgModel requires…", ["FormsModule", "RouterModule", "HttpClient", "NgRx"], 0), q("NgStyle sets…", ["Routes", "Inline styles", "Database", "Git"], 1)],
    ...sandpack(`import { Component } from "@angular/core";\nimport { CommonModule } from "@angular/common";\n@Component({\n  selector: "app-root",\n  standalone: true,\n  imports: [CommonModule],\n  template: \`<p [ngClass]="{ highlight: active }">Toggle me</p>\n<button (click)="active=!active">Toggle</button>\`,\n})\nexport class AppComponent { active = false; }`),
  }),

  L("pipes-builtin", "Built-in Pipes", "angular", "intermediate", 14, 22, {
    summary: "Transform display values with DatePipe, CurrencyPipe, UpperCasePipe, AsyncPipe, and more.",
    objectives: ["Use pipe syntax in templates", "Apply DatePipe and CurrencyPipe", "Chain pipes", "Use AsyncPipe with Observables"],
    whatIs: `**Pipes** transform values in templates:

\`\`\`html
{{ today | date:'mediumDate' }}
{{ price | currency:'USD' }}
{{ name | uppercase }}
{{ user$ | async }}
\`\`\`

Common pipes: DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, DecimalPipe, PercentPipe, AsyncPipe.`,
    whyUse: "roadmap.sh: pipes format data for display without changing the source value.",
    whenToUse: "Formatting dates, currency, text case. **AsyncPipe** subscribes to Observables automatically.",
    steps: [
      { title: "Pipe syntax", body: "value | pipeName:arg1:arg2" },
      { title: "DatePipe", body: "date:'short', 'mediumDate', custom format" },
      { title: "CurrencyPipe", body: "currency:'EUR':'symbol'" },
      { title: "AsyncPipe", body: "observable$ | async — auto subscribe/unsubscribe" },
      { title: "Chain pipes", body: "{{ name | lowercase | slice:0:10 }}" },
    ],
    realWorld: "E-commerce prices, localized dates, async data from HTTP observables.",
    commonMistakes: "1. **Impure pipes** — run every change detection; avoid heavy logic\n2. **Forgetting async pipe unsubscribe** — AsyncPipe handles it",
    tryIt: "Display a date and number with date and currency pipes.",
    quiz: [q("Pipe syntax…", ["{{ pipe(value) }}", "{{ value | pipe }}", "{{ value -> pipe }}", "{{ value.pipe }}"], 1), q("AsyncPipe works with…", ["Strings only", "Observables/Promises", "CSS", "Routes"], 1), q("CurrencyPipe formats…", ["Dates", "Money values", "Routes", "HTTP"], 1)],
    ...sandpack(`import { Component } from "@angular/core";\nimport { CommonModule, CurrencyPipe, DatePipe } from "@angular/common";\n@Component({\n  selector: "app-root",\n  standalone: true,\n  imports: [CommonModule, CurrencyPipe, DatePipe],\n  template: \`<p>{{ today | date:'mediumDate' }}</p>\n<p>{{ price | currency:'USD' }}</p>\`,\n})\nexport class AppComponent { today = new Date(); price = 49.99; }`),
  }),

  L("custom-pipes", "Custom Pipes", "angular", "intermediate", 15, 22, {
    summary: "Create reusable transform functions — @Pipe decorator with pure and impure pipes.",
    objectives: ["Create a custom pipe", "Register in component imports", "Understand pure vs impure", "Use PipeTransform interface"],
    whatIs: `\`\`\`typescript
@Pipe({ name: "truncate", standalone: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 20): string {
    return value.length > limit ? value.slice(0, limit) + "…" : value;
  }
}
// Template: {{ longText | truncate:50 }}
\`\`\``,
    whyUse: "roadmap.sh: custom pipes — reusable formatting declared once, used everywhere.",
    whenToUse: "App-specific formatting — truncate, highlight, relative time not in built-ins.",
    commonMistakes: "1. **Heavy impure pipes** — slow change detection\n2. **Not standalone** — must import pipe in component",
    tryIt: "Design a pipe that reverses a string.",
    quiz: [q("Custom pipe implements…", ["PipeTransform", "Component", "Service", "Module"], 0), q("Pure pipe runs when…", ["Always every CD cycle", "Input reference changes", "Never", "On HTTP only"], 1), q("Declare with…", ["@Pipe", "@Component", "@Input", "@Route"], 0)],
    ...sandpack(ng("Custom Pipe", `<p>{{ 'Hello Angular' | uppercase }}</p><p>Use @Pipe to build truncate, reverse, etc.</p>`)),
  }),

  L("services-dependency-injection", "Services & Dependency Injection", "angular", "base", 16, 28, {
    summary: "Services hold shared logic and data — Angular DI injects them into components automatically.",
    objectives: ["Create an @Injectable service", "Inject via constructor", "Understand providedIn root", "Separate data access from components"],
    whatIs: `\`\`\`typescript
@Injectable({ providedIn: "root" })
export class UserService {
  getUsers() { return [{ id: 1, name: "Alice" }]; }
}

@Component({...})
export class UserListComponent {
  constructor(private userService: UserService) {}
  users = this.userService.getUsers();
}
\`\`\`

**DI** — Angular creates and injects service instances automatically.`,
    whyUse: "roadmap.sh: Services abstract data access. Components focus on presentation. DI is fundamental to Angular.",
    whenToUse: "**Service** for HTTP calls, shared state, business logic. **Inject** in any component, pipe, or other service.",
    steps: [
      { title: "@Injectable()", body: "Marks class as injectable service" },
      { title: "providedIn: 'root'", body: "Singleton service for entire app" },
      { title: "Constructor inject", body: "constructor(private svc: MyService)" },
      { title: "ng generate service", body: "ng g s api — CLI creates service file" },
      { title: "Don't fetch in component", body: "Delegate to service" },
    ],
    realWorld: "Every Angular app has services for API, auth, state. NestJS uses same DI pattern on server.",
    commonMistakes: "1. **HTTP in component** — move to service\n2. **Multiple instances** — check providedIn scope",
    tryIt: "Sketch a UserService with getUsers() injected into a component.",
    quiz: [q("Services use decorator…", ["@Component", "@Injectable", "@Pipe", "@Route"], 1), q("providedIn: 'root' means…", ["Per component instance", "App-wide singleton", "Per route", "Never provided"], 1), q("Inject via…", ["Constructor", "CSS", "HTML attribute", "Git"], 0)],
    ...sandpack(ng("DI", `<h1>Services + DI</h1><p>constructor(private api: ApiService)</p>`)),
  }),

  L("routing-navigation", "Routing & Navigation", "angular", "intermediate", 17, 28, {
    summary: "Build SPAs with RouterModule — routes, router-outlet, routerLink, and route parameters.",
    objectives: ["Configure routes array", "Use router-outlet", "Navigate with routerLink", "Read route params"],
    whatIs: `\`\`\`typescript
const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "users/:id", component: UserDetailComponent },
];

// Template
<a routerLink="/users/1">User 1</a>
<router-outlet></router-outlet>
\`\`\``,
    whyUse: "roadmap.sh Routing: SPAs with multiple views, no full page reload. Core Angular feature.",
    whenToUse: "Any multi-page SPA. router-outlet marks where routed component renders.",
    steps: [
      { title: "Define routes", body: "path + component or loadChildren" },
      { title: "router-outlet", body: "Placeholder for active route component" },
      { title: "routerLink", body: "Declarative navigation — <a routerLink='/about'>" },
      { title: "Route params", body: "ActivatedRoute.snapshot.paramMap.get('id')" },
      { title: "Router.navigate", body: "Programmatic: this.router.navigate(['/users', id])" },
    ],
    realWorld: "Every Angular SPA — admin dashboards, e-commerce, internal tools.",
    commonMistakes: "1. **Missing router-outlet** — routed component won't display\n2. **routerLink vs href** — href causes full page reload",
    tryIt: "Define 3 routes: home, about, contact with routerLink nav.",
    quiz: [q("router-outlet…", ["Fetches HTTP", "Renders active route component", "Styles CSS", "Runs tests"], 1), q("routerLink vs href…", ["Same thing", "routerLink = SPA navigation", "href required", "Neither works"], 1), q("Route params syntax…", ["/users#id", "/users/:id", "/users?id", "/users.$id"], 1)],
    ...sandpack(ng("Routing", `<nav><a routerLink="/">Home</a> | <a routerLink="/about">About</a></nav>\n<router-outlet></router-outlet>`)),
  }),

  L("route-guards", "Route Guards", "angular", "intermediate", 18, 24, {
    summary: "Control route access with CanActivate, CanDeactivate, CanMatch — auth and unsaved changes.",
    objectives: ["Implement CanActivate guard", "Block unauthorized routes", "Use CanDeactivate for unsaved forms", "Register guards in routes"],
    whatIs: `**Route guards** — interfaces that return boolean/UrlTree to allow or block navigation:

| Guard | Purpose |
|-------|---------|
| CanActivate | Allow entering route? (auth check) |
| CanDeactivate | Allow leaving? (unsaved changes) |
| CanMatch | Should route match? |
| Resolve | Pre-fetch data before route激活 |`,
    whyUse: "roadmap.sh: Route guards — protect admin routes, confirm before leaving forms.",
    whenToUse: "**CanActivate** for login-required pages. **CanDeactivate** for 'you have unsaved changes'.",
    commonMistakes: "1. **Guard as component method** — must be injectable implementing interface\n2. **Async guard without Observable** — return Observable<boolean>",
    tryIt: "Design authGuard that checks isLoggedIn before /admin route.",
    quiz: [q("CanActivate checks…", ["CSS", "If user can enter route", "HTTP headers", "Pipes"], 1), q("CanDeactivate used for…", ["Login", "Unsaved changes warning", "Date format", "Currency"], 1), q("Guard returns…", ["Only string", "boolean or UrlTree or Observable", "CSS class", "HTML"], 1)],
    ...sandpack(ng("Guards", `<h1>Route Guards</h1><p>CanActivate · CanDeactivate · CanMatch</p>`)),
  }),

  L("lazy-loading", "Lazy Loading Routes", "angular", "advanced", 19, 24, {
    summary: "Load feature modules on demand — faster initial load by splitting bundles per route.",
    objectives: ["Configure loadChildren", "Split feature areas into lazy chunks", "Measure bundle size improvement", "Use standalone lazy components"],
    whatIs: `\`\`\`typescript
{
  path: "admin",
  loadChildren: () => import("./admin/admin.routes")
    .then(m => m.ADMIN_ROUTES),
}
\`\`\`

Admin code downloads only when user visits /admin — smaller initial bundle.`,
    whyUse: "roadmap.sh Lazy loading: improves load time by async bundle splitting.",
    whenToUse: "Large apps — lazy load admin, reports, settings features rarely visited on startup.",
    commonMistakes: "1. **Eagerly importing everything** — huge initial bundle\n2. **Lazy loading tiny features** — overhead not worth it",
    tryIt: "Identify 3 features in an app you'd lazy load vs eager load.",
    quiz: [q("Lazy loading loads code…", ["On app start always", "When route is visited", "Never", "From CSS"], 1), q("Configured with…", ["loadChildren", "lazyModule CSS", "ngLazy", "href"], 0), q("Benefit…", ["Smaller initial bundle", "Faster CSS", "More Git commits", "SQL"], 0)],
    ...sandpack(ng("Lazy Load", `<h1>loadChildren: () => import('./feature')</h1>`)),
  }),

  L("template-driven-forms", "Template-Driven Forms", "angular", "intermediate", 20, 26, {
    summary: "Simple forms with ngModel, template references, and built-in validation directives.",
    objectives: ["Build form with ngModel", "Add required, minlength validation", "Use template ref to check form.valid", "Handle ngSubmit"],
    whatIs: `\`\`\`html
<form #f="ngForm" (ngSubmit)="onSubmit(f)">
  <input name="email" ngModel required email>
  <button [disabled]="f.invalid">Submit</button>
</form>
\`\`\`

Angular creates FormControl objects implicitly from template.`,
    whyUse: "roadmap.sh Template-driven forms: simplest approach, good for basic forms.",
    whenToUse: "Simple login, search, contact forms. **Reactive forms** for complex dynamic forms.",
    commonMistakes: "1. **Missing name attribute** — ngModel requires name\n2. **No form reference** — can't check .valid",
    tryIt: "Build a form with email (required) and submit disabled when invalid.",
    quiz: [q("Template-driven uses…", ["FormGroup in class", "ngModel in template", "SQL", "Router"], 1), q("ngModel requires…", ["name attribute", "id only", "class only", "routerLink"], 0), q("Check validity via…", ["#f='ngForm'", "CSS", "HTTP", "Pipe"], 0)],
    ...sandpack(`import { Component } from "@angular/core";\nimport { FormsModule } from "@angular/forms";\nimport { CommonModule } from "@angular/common";\n@Component({\n  selector: "app-root",\n  standalone: true,\n  imports: [FormsModule, CommonModule],\n  template: \`<form #f="ngForm" (ngSubmit)="submitted=true">\n  <input name="email" ngModel required email placeholder="Email">\n  <button [disabled]="f.invalid">Go</button></form>\n<p *ngIf="submitted">Submitted!</p>\`,\n})\nexport class AppComponent { submitted = false; }`),
  }),

  L("reactive-forms", "Reactive Forms", "angular", "intermediate", 21, 28, {
    summary: "Model-driven forms with FormGroup, FormControl, FormBuilder — scalable and testable.",
    objectives: ["Create FormGroup with FormBuilder", "Bind with formControlName", "Add validators", "Handle dynamic form arrays"],
    whatIs: `\`\`\`typescript
form = this.fb.group({
  email: ["", [Validators.required, Validators.email]],
  password: ["", Validators.minLength(8)],
});

// Template
<form [formGroup]="form" (ngSubmit)="save()">
  <input formControlName="email">
</form>
\`\`\``,
    whyUse: "roadmap.sh Reactive forms: FormGroup + FormControl — better for complex validation and dynamic fields.",
    whenToUse: "Multi-step wizards, dynamic fields, unit testing form logic.",
    commonMistakes: "1. **Mixing ngModel + reactive** on same form\n2. **Not unsubscribing valueChanges** in edge cases",
    tryIt: "Create FormGroup with email and password validators.",
    quiz: [q("Reactive forms use…", ["ngModel only", "FormGroup + formControlName", "SQL", "Router only"], 1), q("FormBuilder injected as…", ["Component", "Service via DI", "Pipe", "Directive only"], 1), q("Validators.required is…", ["CSS", "Built-in validator", "Route guard", "Pipe"], 1)],
    ...sandpack(ng("Reactive", `<h1>FormGroup + FormBuilder</h1><p>formControlName="email"</p>`)),
  }),

  L("http-client", "HTTP Client", "angular", "intermediate", 22, 26, {
    summary: "Fetch data with HttpClient — GET, POST, Observables, and typed responses.",
    objectives: ["Inject HttpClient", "Make GET and POST requests", "Type response with generics", "Handle errors with catchError"],
    whatIs: `\`\`\`typescript
@Injectable({ providedIn: "root" })
export class ApiService {
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get<User[]>("/api/users");
  }
}
\`\`\`

Returns **Observable** — subscribe in component or use async pipe.`,
    whyUse: "roadmap.sh Services: remote API calls live in services using HttpClient.",
    whenToUse: "All server communication. Import provideHttpClient() in app config.",
    commonMistakes: "1. **Forgetting to subscribe** — Observable won't execute\n2. **HttpClient in component** — use service",
    tryIt: "Sketch ApiService with getUsers(): Observable<User[]>.",
    quiz: [q("HttpClient returns…", ["Promise only", "Observable", "string always", "CSS"], 1), q("HTTP calls belong in…", ["Component template", "Service", "CSS file", "Git"], 1), q("Provide HttpClient with…", ["provideHttpClient()", "ngModel", "routerLink", "NgFor"], 0)],
    ...sandpack(ng("HTTP", `<h1>HttpClient.get&lt;User[]&gt;('/api/users')</h1>`)),
  }),

  L("http-interceptors", "HTTP Interceptors", "angular", "advanced", 23, 22, {
    summary: "Intercept every HTTP request/response — attach auth tokens, log errors, show loading spinners.",
    objectives: ["Create HttpInterceptor", "Attach Authorization header", "Handle global errors", "Register with provideHttpClient"],
    whatIs: `\`\`\`typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem("token");
  if (token) {
    req = req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } });
  }
  return next(req);
};
\`\`\``,
    whyUse: "DRY — don't add auth header in every service method.",
    whenToUse: "Auth tokens, global error toasts, request logging, loading indicators.",
    commonMistakes: "1. **Mutating original request** — use req.clone()\n2. **Forgetting to return next(req)**",
    tryIt: "List 3 things you'd handle in a global HTTP interceptor.",
    quiz: [q("Interceptor runs…", ["Once per app", "On every HTTP request", "Only on GET", "Never"], 1), q("Clone request because…", ["Requests are immutable", "CSS", "Routing", "Pipes"], 0), q("Functional interceptor type…", ["HttpInterceptorFn", "NgModule", "Pipe", "Directive"], 0)],
    ...sandpack(ng("Interceptors", `<h1>Auth token · Error handling · Logging</h1>`)),
  }),

  L("rxjs-observables", "RxJS Observables", "angular", "intermediate", 24, 28, {
    summary: "Angular uses RxJS Observables for async — HTTP, events, forms. Subscribe or use async pipe.",
    objectives: ["Understand Observable vs Promise", "Subscribe and unsubscribe", "Use async pipe in templates", "Know Observable lifecycle"],
    whatIs: `**Observable** — stream of values over time:

\`\`\`typescript
const obs$ = this.http.get<User[]>("/api/users");
obs$.subscribe(users => console.log(users));

// Or in template
users$ | async
\`\`\`

roadmap.sh RxJS: reactive programming for async, callbacks, events.`,
    whyUse: "HttpClient, Router events, FormControl.valueChanges all return Observables.",
    whenToUse: "Subscribe in component (remember unsubscribe) OR prefer async pipe in template.",
    steps: [
      { title: "Observable stream", body: "Can emit 0, 1, or many values over time" },
      { title: "Subscribe", body: "subscription = obs$.subscribe(data => ...)" },
      { title: "Unsubscribe", body: "ngOnDestroy: subscription.unsubscribe()" },
      { title: "async pipe", body: "Auto sub/unsub in template" },
      { title: "Lifecycle", body: "Creation → Subscription → Execution → Teardown" },
    ],
    realWorld: "Angular is built on RxJS — every senior Angular dev must know Observables.",
    commonMistakes: "1. **Memory leaks** — not unsubscribing\n2. **Nested subscribe** — use switchMap instead",
    tryIt: "When to use async pipe vs manual subscribe?",
    quiz: [q("Observable can emit…", ["Only one value ever", "Multiple values over time", "Only CSS", "Only routes"], 1), q("async pipe handles…", ["Subscribe + unsubscribe", "HTTP only", "Routing", "Forms only"], 0), q("HttpClient returns…", ["Observable", "DOM element", "CSS class", "Route"], 0)],
    ...sandpack(ng("RxJS", `<h1>Observable → subscribe → async pipe</h1>`)),
  }),

  L("rxjs-operators", "RxJS Operators", "angular", "advanced", 25, 26, {
    summary: "Transform streams with map, filter, switchMap, debounceTime, catchError — essential operators.",
    objectives: ["Use pipe() with operators", "Apply map and filter", "Use switchMap for HTTP", "Handle errors with catchError"],
    whatIs: `\`\`\`typescript
this.searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(q => this.api.search(q)),
  catchError(err => of([])),
).subscribe(results => this.results = results);
\`\`\`

**Pipeable operators** chain with .pipe(). **switchMap** cancels previous HTTP when new search term arrives.`,
    whyUse: "roadmap.sh RxJS Operators: compose async logic declaratively — core Angular skill.",
    whenToUse: "**debounceTime** search inputs. **switchMap** nested HTTP. **catchError** global error recovery.",
    commonMistakes: "1. **Nested subscribe hell** — use switchMap/mergeMap\n2. **mergeMap vs switchMap** — switchMap cancels previous",
    tryIt: "Explain why switchMap is better than nested subscribe for search-as-you-type.",
    quiz: [q("Operators chain with…", [".then()", ".pipe()", ".map() only", ".css()"], 1), q("switchMap cancels…", ["All HTTP forever", "Previous inner Observable", "CSS", "Routes"], 1), q("debounceTime used for…", ["Search input delay", "CSS animation", "Routing", "Forms module"], 0)],
    ...sandpack(ng("Operators", `<h1>map · filter · switchMap · debounceTime · catchError</h1>`)),
  }),

  L("lifecycle-hooks", "Lifecycle Hooks", "angular", "intermediate", 26, 24, {
    summary: "Tap into component lifecycle — ngOnInit, ngOnDestroy, ngOnChanges, and when to use each.",
    objectives: ["Use ngOnInit for setup", "Clean up in ngOnDestroy", "React to @Input changes with ngOnChanges", "Know hook execution order"],
    whatIs: `| Hook | When |
|------|------|
| ngOnChanges | @Input values change |
| ngOnInit | After first ngOnChanges — fetch data here |
| ngDoCheck | Custom change detection |
| ngOnDestroy | Before component destroyed — unsubscribe |
| ngAfterViewInit | After view initialized — DOM access |`,
    whyUse: "roadmap.sh Lifecycle hooks: initialize data, react to input changes, cleanup subscriptions.",
    whenToUse: "**ngOnInit** for API fetch. **ngOnDestroy** for unsubscribe. **ngAfterViewInit** for ViewChild DOM.",
    commonMistakes: "1. **Constructor for HTTP** — use ngOnInit\n2. **Forgetting ngOnDestroy cleanup**",
    tryIt: "List what you'd do in ngOnInit vs ngOnDestroy for a component subscribing to route params.",
    quiz: [q("Fetch data in…", ["constructor", "ngOnInit", "ngOnDestroy", "CSS"], 1), q("Unsubscribe in…", ["ngOnInit", "ngOnDestroy", "template", "pipe"], 1), q("ngOnChanges fires when…", ["@Input changes", "Route changes only", "CSS loads", "HTTP fails"], 0)],
    ...sandpack(ng("Lifecycle", `<h1>ngOnInit · ngOnDestroy · ngOnChanges</h1>`)),
  }),

  L("change-detection", "Change Detection", "angular", "advanced", 27, 24, {
    summary: "How Angular updates the DOM when data changes — default vs OnPush strategy.",
    objectives: ["Understand default change detection", "Use ChangeDetectionStrategy.OnPush", "Trigger marksForCheck when needed", "Avoid unnecessary re-renders"],
    whatIs: `Angular walks the component tree checking if data changed → updates DOM.

\`\`\`typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
})
\`\`\`

**OnPush** — only checks when @Input reference changes or events fire in component — faster for large apps.`,
    whyUse: "roadmap.sh Change detection: performance optimization for large component trees.",
    whenToUse: "**Default** for most components. **OnPush** for pure presentational components with immutable inputs.",
    commonMistakes: "1. **Mutating @Input object with OnPush** — won't detect change\n2. **Heavy logic in template** — runs every CD cycle",
    tryIt: "When would OnPush NOT detect a change?",
    quiz: [q("Default CD checks…", ["Only once", "Component tree on events/async", "Never", "CSS only"], 1), q("OnPush checks when…", ["@Input ref changes or events", "Always every second", "Never", "HTTP only"], 0), q("Mutating input object with OnPush…", ["Always detected", "May NOT trigger update", "Deletes component", "Runs tests"], 1)],
    ...sandpack(ng("Change Detection", `<h1>Default vs OnPush</h1>`)),
  }),

  L("angular-signals", "Angular Signals", "angular", "intermediate", 28, 26, {
    summary: "Modern reactive primitives — signal(), computed(), effect() for fine-grained reactivity in Angular 16+.",
    objectives: ["Create and update signals", "Use computed for derived state", "Compare signals vs Observables", "Use in templates with ()"],
    whatIs: `\`\`\`typescript
count = signal(0);
double = computed(() => this.count() * 2);

increment() { this.count.update(n => n + 1); }

// Template: {{ count() }} {{ double() }}
\`\`\`

**Signals** — synchronous reactive values. **computed** — derived automatically.`,
    whyUse: "Simpler than Observables for local UI state. Angular's future direction alongside RxJS.",
    whenToUse: "**Signals** for component state. **Observables** for async streams (HTTP, events).",
    commonMistakes: "1. **Forgetting () in template** — count not count\n2. **Replacing all RxJS with signals** — HTTP still Observables",
    tryIt: "Create a signal counter with computed double value.",
    quiz: [q("Read signal in template…", ["{{ count }}", "{{ count() }}", "{{ signal.count }}", "{{ $count }}"], 1), q("computed()…", ["Manual subscribe", "Auto-updates when deps change", "HTTP only", "Routing"], 1), q("Signals introduced Angular…", ["2", "16+", "1.0", "Never"], 1)],
    ...sandpack(ng("Signals", `<h1>signal() · computed() · effect()</h1><p>Angular 16+ reactive primitives</p>`)),
  }),

  L("ngrx-state-management", "NgRx State Management", "angular", "advanced", 29, 28, {
    summary: "Centralized state with Redux pattern — Store, Actions, Reducers, Effects, and Selectors.",
    objectives: ["Understand Redux pattern in Angular", "Know Store, Actions, Reducers", "Use Effects for side effects", "Compare NgRx vs component state"],
    whatIs: `**NgRx** — reactive state management (Redux + RxJS):

\`\`\`
Component dispatches Action → Reducer updates Store → Selectors provide state → Component subscribes
\`\`\`

roadmap.sh: NgRx and NGXS for application state management at scale.`,
    whyUse: "Large apps with shared state across many components — predictable, debuggable, time-travel devtools.",
    whenToUse: "**NgRx** when many components share complex state. **Signals/service** for simpler apps.",
    commonMistakes: "1. **NgRx for everything** — overkill for small apps\n2. **Mutable state in reducer** — always return new object",
    tryIt: "When would you pick NgRx over a simple BehaviorSubject service?",
    quiz: [q("NgRx based on…", ["jQuery", "Redux pattern", "CSS", "HTML"], 1), q("Reducer must be…", ["Async only", "Pure function", "CSS class", "Route"], 1), q("Effects handle…", ["Side effects like HTTP", "CSS only", "Templates", "Pipes"], 0)],
    ...sandpack(ng("NgRx", `<h1>Store · Actions · Reducers · Effects</h1>`)),
  }),

  L("ssr-angular-universal", "SSR with Angular Universal", "angular", "advanced", 30, 26, {
    summary: "Server-side rendering for faster first paint and SEO — Angular Universal / @angular/ssr.",
    objectives: ["Understand SSR vs CSR", "Know Angular Universal benefits", "Use @angular/ssr in modern apps", "Compare with SSG/Scully"],
    whatIs: `**CSR** (default) — browser renders everything after JS loads.
**SSR** — server pre-renders HTML, browser hydrates.

\`\`\`bash
ng add @angular/ssr
\`\`\`

roadmap.sh: Angular Universal — faster first paint, better SEO.`,
    whyUse: "SEO-critical pages, slow devices, social media link previews need server-rendered HTML.",
    whenToUse: "**SSR** for public marketing + app shell. **CSR** fine for authenticated dashboards.",
    commonMistakes: "1. **window in ngOnInit** — not available on server\n2. **SSR for admin-only apps** — often unnecessary",
    tryIt: "Which DevLearn pages benefit from SSR vs pure CSR?",
    quiz: [q("SSR renders HTML…", ["Only in browser", "On server first", "In CSS", "In Git"], 1), q("Angular Universal is…", ["CSS framework", "SSR tool", "Database", "Test runner"], 1), q("SEO benefit from…", ["SSR pre-rendered HTML", "More CSS", "Git commits", "Pipes"], 0)],
    ...sandpack(ng("SSR", `<h1>Angular Universal · @angular/ssr</h1>`)),
  }),

  L("testing-angular", "Testing Angular Apps", "angular", "advanced", 31, 26, {
    summary: "Unit test components and services with Jasmine + Karma — TestBed, mocks, and async testing.",
    objectives: ["Write component spec with TestBed", "Test services with mocks", "Query DOM in tests", "Run ng test"],
    whatIs: `Angular CLI includes **Jasmine** (assertions) + **Karma** (test runner):

\`\`\`typescript
describe("HeroComponent", () => {
  it("should create", () => {
    TestBed.configureTestingModule({ imports: [HeroComponent] });
    const fixture = TestBed.createComponent(HeroComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
\`\`\`

roadmap.sh: ng test, testing components, services, pipes.`,
    whyUse: "Regression safety. Refactor confidence. Required in enterprise CI pipelines.",
    whenToUse: "Test services (easy), components (TestBed), pipes (pure functions). E2E with Playwright/Cypress.",
    commonMistakes: "1. **Testing implementation not behavior** — test user-visible outcomes\n2. **Not resetting TestBed** between tests",
    tryIt: "What would you test in a UserService vs UserComponent?",
    quiz: [q("ng test runs…", ["E2E only", "Unit tests via Karma", "Deploy", "Lint"], 1), q("TestBed…", ["CSS tool", "Configures test Angular module", "HTTP client", "Router"], 1), q("Jasmine provides…", ["Routing", "describe/it/expect assertions", "CSS", "HTTP"], 1)],
    ...sandpack(ng("Testing", `<h1>Jasmine + Karma + TestBed</h1><p>ng test</p>`)),
  }),

  L("angular-deploy", "Angular Deploy (Vercel & Production)", "angular", "advanced", 32, 22, {
    summary: "Build and deploy Angular apps — ng build, environment config, and hosting on Vercel/Netlify.",
    objectives: ["Run production build", "Configure environment files", "Deploy static output", "Set up CI/CD"],
    whatIs: `\`\`\`bash
ng build --configuration production
# Output: dist/my-app/browser/ (SSR: dist/my-app/server/)
\`\`\`

Deploy \`dist/\` to Vercel, Netlify, Firebase Hosting, or any static host.`,
    whyUse: "Ship your Angular app to users. Production build optimizes, minifies, tree-shakes.",
    whenToUse: "After ng test passes. Configure environment.ts for API URLs per environment.",
    steps: [
      { title: "Production build", body: "ng build --configuration production" },
      { title: "Environment files", body: "environment.prod.ts — API URLs" },
      { title: "Deploy dist/", body: "Vercel: connect repo, output dist/my-app/browser" },
      { title: "CI pipeline", body: "ng test && ng build on every PR" },
      { title: "SSR deploy", body: "Node server for @angular/ssr output" },
    ],
    realWorld: "Enterprise Angular apps deploy to cloud with automated CI/CD pipelines.",
    commonMistakes: "1. **Deploying ng serve** — dev server not for production\n2. **Wrong base href** — breaks routing on static hosts",
    tryIt: "List steps from ng build to live URL on Vercel.",
    quiz: [q("Production command…", ["ng serve", "ng build --configuration production", "ng new", "ng lint"], 1), q("Deploy folder…", ["node_modules", "dist/", "src/", ".git"], 1), q("environment.prod.ts for…", ["CSS themes", "Production API URLs", "Git", "Tests"], 1)],
    ...sandpack(ng("Deploy", `<h1>ng build → dist/ → Vercel</h1>`)),
  }),
];

export const angularLessons = applyAllDeepOverrides(_angularLessons, ANGULAR_GENERATED, ANGULAR_DEEP);
