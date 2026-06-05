import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Angular CLI, templates, attribute directives, pipes */
export const ANGULAR_PART5 = {
  "angularjs-vs-angular": deep(
    32,
    "AngularJS (1.x) is dead — modern Angular (2+) is a completely different framework. This lesson ensures you learn the right technology and avoid outdated tutorials.",
    [
      "Distinguish AngularJS from modern Angular",
      "Identify deprecated patterns (controllers, $scope)",
      "Use angular.dev for current documentation",
      "Verify @angular/core version 17+ in projects",
    ],
    {
      whatIs: `### Two different frameworks, similar names

**AngularJS** (1.x) — 2010–2022, JavaScript, controllers + \`$scope\`, no CLI.
**Modern Angular** (2+) — TypeScript, components, CLI, standalone — what you learn here.

| | AngularJS 1.x | Modern Angular 17+ |
|---|---------------|---------------------|
| Status | **End of life Jan 2022** | Active |
| Language | JavaScript | **TypeScript** |
| Unit | Controller + $scope | **@Component** |
| Tooling | Manual | **Angular CLI** |
| Docs | angularjs.org | **angular.dev** |

\`\`\`javascript
// AngularJS (DO NOT learn for new projects)
function TodoCtrl($scope) {
  $scope.todos = [];
  $scope.add = function() { ... };
}
\`\`\`

\`\`\`typescript
// Modern Angular
@Component({ selector: "app-todo", standalone: true, template: \`...\` })
export class TodoComponent {
  todos: Todo[] = [];
  add() { ... }
}
\`\`\`

When a job says **"Angular"** they mean modern unless they explicitly say **AngularJS**.`,
      whyUse: "Hours wasted on wrong tutorials is the main risk. Migration projects exist but new learning = modern Angular only.",
      whenToUse: "**Learn modern Angular** for all new work. **AngularJS** only if hired to maintain legacy app — then plan migration.",
      steps: [
        { title: "Check package.json", body: "`@angular/core` version ^19 = modern. angular.js CDN script tag = AngularJS." },
        { title: "Bookmark angular.dev", body: "Official docs — not random 2016 blog posts." },
        { title: "Reject controllers", body: "No $scope, no ng-controller — components only." },
        { title: "CLI workflow", body: "ng new, ng generate — AngularJS had none." },
        { title: "Standalone default", body: "New projects skip NgModules — another modern vs legacy signal." },
      ],
      example: `Quick check when opening any "Angular" repo:

\`\`\`bash
cat package.json | grep @angular/core
# Modern: "@angular/core": "^18.0.0" or higher
\`\`\``,
      realWorld: "Banks and governments ran AngularJS for years — migration to Angular 12+ is a multi-million dollar industry. New greenfield apps use Angular 17+ standalone.",
      commonMistakes: `1. **YouTube tutorial from 2015** — likely AngularJS
2. **angular.js script tag** — that's 1.x, not modern
3. **"Angular" on resume without version** — interviewers will ask which
4. **Copying NgModule-only patterns** — adapt to standalone
5. **angular.io only** — redirects to angular.dev for modern content`,
      tryIt: `Open angular.dev. Find "Standalone components" guide. Write one sentence explaining why it's not AngularJS.`,
      quiz: quiz5([
        q("AngularJS support ended…", ["2020", "January 2022", "Never", "2026"], 1),
        q("Modern Angular uses…", ["$scope controllers", "TypeScript components", "PHP", "jQuery"], 1),
        q("Official modern docs…", ["angularjs.org", "angular.dev", "jquery.com", "react.dev"], 1),
      ]),
    }
  ),

  "angular-cli-setup": deep(
    36,
    "Angular CLI scaffolds, serves, and builds your app — it's the standard workflow for every professional Angular developer. This lesson walks through install, ng new, and project structure.",
    [
      "Install @angular/cli globally or via npx",
      "Create a project with ng new",
      "Run ng serve and open localhost:4200",
      "Navigate src/app and angular.json",
    ],
    {
      whatIs: `### Angular CLI = your project command center

\`\`\`bash
# Install (or skip global — use npx)
npm install -g @angular/cli

# Create app (interactive prompts)
ng new my-dashboard
# ✔ Standalone? Yes
# ✔ Routing? Yes
# ✔ Styles? SCSS

cd my-dashboard
ng serve
# → http://localhost:4200
\`\`\`

### Key generated files

\`\`\`
my-dashboard/
├── angular.json      # build/serve/test config
├── package.json      # @angular/core version
├── src/
│   ├── main.ts       # bootstrapApplication(AppComponent)
│   ├── app/
│   │   ├── app.component.ts
│   │   ├── app.config.ts   # providers (router, http)
│   │   └── app.routes.ts
│   └── index.html
└── tsconfig.json
\`\`\`

**ng serve** — dev server with hot reload (like Next.js dev).
**ng build** — compiles TypeScript, bundles, outputs to \`dist/\`.`,
      whyUse: "- **Standard structure** — every Angular team expects CLI layout\n- **Generators** — ng g c, ng g s create boilerplate correctly\n- **Optimized builds** — AOT compilation, tree-shaking in production\n- **Interview baseline** — 'how do you start an Angular project?' → ng new",
      whenToUse: "**ng new** every new app. Never hand-craft angular.json from scratch unless you deeply know why.",
      steps: [
        { title: "Install CLI", body: "node -v (18+), npm install -g @angular/cli, ng version." },
        { title: "ng new", body: "Choose standalone + routing + SCSS — defaults match modern best practice." },
        { title: "ng serve", body: "Dev server port 4200 — edit app.component.ts, browser auto-refreshes." },
        { title: "Explore app.config.ts", body: "provideRouter, provideHttpClient registered here." },
        { title: "ng build", body: "Creates dist/ — this folder deploys, not src/." },
      ],
      example: `\`\`\`bash
ng new devlearn-demo --routing --style=scss
cd devlearn-demo
ng serve --open
ng build --configuration production
\`\`\`

Production build minifies and tree-shakes — never deploy ng serve output.`,
      realWorld: "Every enterprise Angular repo starts with CLI. Internal company schematics extend ng generate for standard components.",
      commonMistakes: `1. **Manual project without CLI** — missing angular.json optimizations
2. **Wrong Node version** — Angular 19 needs Node 18.19+; check angular.dev version guide
3. **Skipping --routing** — painful to add router config later
4. **Deploying src/ folder** — deploy dist/ only
5. **Global CLI version mismatch** — npx @angular/cli@latest new app pins local version`,
      tryIt: `Memorize four commands: ng new, ng serve, ng build, ng generate component. Write what each outputs.`,
      quiz: quiz5([
        q("Create new Angular app…", ["npm init only", "ng new", "index.html", "git init only"], 1),
        q("Dev server default port…", ["3000", "4200", "8080", "5000"], 1),
        q("Production files in…", ["src/", "dist/", "node_modules/", ".git/"], 1),
      ]),
    }
  ),

  "ng-cli-commands": deep(
    34,
    "Daily Angular development revolves around a handful of CLI commands. This lesson maps ng serve, build, generate, and test to the workflow you'll use from day one through CI/CD.",
    [
      "Run ng serve for development with hot reload",
      "Build production bundles with ng build",
      "Generate components and services with ng g",
      "Run unit tests with ng test",
    ],
    {
      whatIs: `### Command reference

| Command | What it does |
|---------|--------------|
| \`ng serve\` | Dev server, watches files, rebuilds on save |
| \`ng build\` | Compile to dist/ |
| \`ng build --configuration production\` | Minified, AOT, optimized |
| \`ng generate component hero\` | New component + files |
| \`ng g c hero\` | Shorthand |
| \`ng g s api\` | New service |
| \`ng g p truncate\` | New pipe |
| \`ng test\` | Jasmine unit tests (Karma or Vitest) |
| \`ng lint\` | ESLint check |

### Daily loop

\`\`\`
ng serve → edit code → ng test (optional) → ng build → deploy dist/
\`\`\`

### Generate example

\`\`\`bash
ng g c features/user-card --standalone --inline-template
# creates user-card.component.ts (+ spec, maybe html/scss)
\`\`\`

CLI updates imports if configured — less manual wiring than copy-paste.`,
      whyUse: "Interviewers ask CLI commands. CI runs ng test && ng build. Consistency across team members.",
      whenToUse: "**serve** while coding. **generate** for every new artifact. **build** before deploy. **test** before merge.",
      steps: [
        { title: "ng serve", body: "Start of day — keep running in terminal tab." },
        { title: "ng g c / ng g s", body: "New feature — generate, don't copy-paste old component." },
        { title: "ng build --configuration production", body: "Verify build passes before PR." },
        { title: "ng test --watch=false", body: "CI mode — single run, exit code for pipeline." },
        { title: "ng --help", body: "Discover flags: ng generate component --help." },
      ],
      example: `\`\`\`bash
# Clone → install → dev
npm install
ng serve

# CI pipeline (pseudo)
ng test --watch=false --browsers=ChromeHeadless
ng build --configuration production
\`\`\``,
      realWorld: "GitHub Actions on Angular repos: checkout → npm ci → ng test → ng build → upload dist/ artifact → deploy.",
      commonMistakes: `1. **Deploy ng serve** — dev server, not production
2. **Manual file creation** — wrong selector prefix, missing spec
3. **Skipping ng test in CI** — regressions ship to prod
4. **ng build without production flag** — larger, unoptimized bundles
5. **Forgetting ng g shorthand** — ng g c vs typing generate component`,
      tryIt: `List 5 commands from cloning a repo to live production URL.`,
      quiz: quiz5([
        q("ng g c hero creates…", ["SQL table", "Component files", "Only CSS", "Docker image"], 1),
        q("Production deploy uses…", ["ng serve", "ng build", "ng new", "ng lint only"], 1),
        q("Unit tests via…", ["ng test", "ng deploy", "ng e2e only", "git test"], 0),
      ]),
    }
  ),

  "template-syntax-interpolation": deep(
    34,
    "Interpolation {{ }} displays component data in the template — the simplest one-way binding and the first syntax every Angular developer learns.",
    [
      "Display properties with {{ expression }}",
      "Call component methods in templates (carefully)",
      "Use expressions for simple formatting",
      "Understand one-way data flow from class to view",
    ],
    {
      whatIs: `### Interpolation syntax

\`\`\`html
<h1>{{ title }}</h1>
<p>Total: {{ price * quantity }}</p>
<p>{{ formatDate(createdAt) }}</p>
<p>User: {{ user?.name ?? 'Guest' }}</p>
\`\`\`

Angular evaluates the **expression** inside \`{{ }}\` and converts result to string in the DOM.

### Expression rules

Allowed: math, ternary, property access, method calls, pipe chain.
Not allowed: assignments (\`x = 1\`), \`new\`, \`import\`, \`console.log\`.

### One-way flow

\`\`\`
Component class (source of truth)
       ↓
  {{ expression }}
       ↓
   DOM text node
\`\`\`

User typing in input does **not** update \`title\` via interpolation — need event binding or ngModel.

### Pipes in interpolation

\`\`\`html
{{ birthday | date:'mediumDate' }}
{{ price | currency:'USD' }}
\`\`\``,
      whyUse: "Every heading, label, dynamic text uses interpolation. Foundation before property/event binding.",
      whenToUse: "**Display** strings, numbers, booleans. For **attributes** use [property] binding. For **user input** use (event) or ngModel.",
      steps: [
        { title: "Basic display", body: "{{ title }} — bind class property." },
        { title: "Math in template", body: "{{ price * 1.2 }} — keep simple; complex math in class." },
        { title: "Optional chaining", body: "{{ user?.email }} — safe if user null." },
        { title: "Method calls", body: "{{ getLabel() }} — works but runs every change detection; prefer computed/signal." },
        { title: "Pipe chain", body: "{{ name | lowercase | slice:0:10 }}." },
      ],
      example: `\`\`\`typescript
@Component({
  template: \`
    <h1>{{ title }}</h1>
    <p>Items: {{ items.length }}</p>
    <p>Tax incl.: {{ (price * 1.2) | currency:'EUR' }}</p>
  \`,
})
export class OrderComponent {
  title = "Checkout";
  price = 49.99;
  items = [{ id: 1 }, { id: 2 }];
}
\`\`\``,
      realWorld: "Dashboard headers, order summaries, user greetings — interpolation everywhere alongside pipes.",
      commonMistakes: `1. **Heavy getData() in {{ }}** — called every CD cycle; use pipe async or signal
2. **HTML injection via interpolation** — {{ }} escapes HTML; use [innerHTML] carefully (XSS)
3. **Expecting two-way** — interpolation is display only
4. **Complex logic in template** — move to getter, computed, or pipe
5. **Forgetting optional chaining** — runtime error if null`,
      tryIt: `Add {{ price * qty }}, optional user?.name, and date pipe on new Date().`,
      quiz: quiz5([
        q("Interpolation syntax…", ["[[ ]]", "{{ }}", "<% %>", "${}"], 1),
        q("Interpolation direction…", ["View to model", "Class to view", "HTTP to DB", "CSS to JS"], 1),
        q("Heavy logic belongs in…", ["Template", "Component class or pipe", "index.html", "Git"], 1),
      ]),
    }
  ),

  "template-reference-variables": deep(
    30,
    "Template reference variables (#ref) give you handles to DOM elements and components inside a template — useful for forms, focus, and passing values without extra class properties.",
    [
      "Declare #ref on elements and components",
      "Pass element values to methods",
      "Use #f=\"ngForm\" for form state",
      "Access ViewChild for parent-child DOM queries",
    ],
    {
      whatIs: `### #variable syntax

\`\`\`html
<input #emailInput type="email" value="alice@test.com">
<button (click)="send(emailInput.value)">Send</button>

<form #loginForm="ngForm" (ngSubmit)="submit(loginForm)">
  <input name="user" ngModel>
</form>

<app-child #childRef></app-child>
<button (click)="childRef.refresh()">Refresh child</button>
\`\`\`

| Reference | Points to |
|-----------|-----------|
| #emailInput | HTMLInputElement |
| #loginForm="ngForm" | NgForm directive instance |
| #childRef | Child component instance |

### ngForm reference

\`\`\`html
<form #f="ngForm">
  <button [disabled]="f.invalid">Submit</button>
</form>
\`\`\`

Access .valid, .value without FormGroup in class.

### ViewChild (class side)

\`\`\`typescript
@ViewChild("emailInput") emailEl?: ElementRef<HTMLInputElement>;

ngAfterViewInit() {
  this.emailEl?.nativeElement.focus();
}
\`\`\`

Template ref for same-template use; ViewChild when class needs access.`,
      whyUse: "- **Forms** — ngForm validity without reactive FormGroup\n- **Focus management** — autofocus input on modal open\n- **Call child methods** — #childRef without @Output event",
      whenToUse: "**#ref in template** for same-template logic. **ViewChild** when component class needs DOM after view init. **Don't overuse** — prefer data binding when possible.",
      steps: [
        { title: "Element ref", body: "#inp on input — use inp.value in (click) handler." },
        { title: "ngForm ref", body: "#f='ngForm' — f.invalid, f.value on submit." },
        { title: "Component ref", body: "#modal on app-modal — call modal.open()." },
        { title: "ViewChild", body: "@ViewChild('inp') in class — available ngAfterViewInit." },
        { title: "Export as", body: "#item='ngModel' — reference directive instance on input." },
      ],
      example: `\`\`\`html
<input #q type="search" (keyup.enter)="search(q.value)">
<p *ngIf="q.value.length < 3">Type 3+ characters</p>
\`\`\`

No extra searchText property needed if only used on submit.`,
      realWorld: "Login form validity, focus trap in modals, calling refresh() on child table component.",
      commonMistakes: `1. **ViewChild in ngOnInit** — undefined until ngAfterViewInit
2. **Same ref name twice** — duplicate #foo in one template errors
3. **Overusing refs** — extra state in class often clearer
4. **Forgetting ngForm export** — #f without ="ngForm" is just ElementRef
5. **Direct DOM manipulation** — prefer binding; refs for focus/scroll exceptions`,
      tryIt: `Form with #f="ngForm", input #email="ngModel", show error when email.invalid && email.touched.`,
      quiz: quiz5([
        q("#myInput creates…", ["CSS class", "Template reference variable", "Route param", "HTTP header"], 1),
        q("#f='ngForm' gives access to…", ["Form validity state", "Git status", "Router", "Pipe"], 0),
        q("ViewChild available in…", ["ngOnInit always", "ngAfterViewInit", "constructor", "CSS"], 1),
      ]),
    }
  ),

  "builtin-directives": deep(
    36,
    "Attribute directives change element appearance and behavior — NgClass, NgStyle, and ngModel are the built-in directives you use alongside structural *ngIf and *ngFor.",
    [
      "Toggle CSS classes with [ngClass]",
      "Set inline styles with [ngStyle]",
      "Use [(ngModel)] for two-way form binding",
      "Import FormsModule or NgClass from @angular/common",
    ],
    {
      whatIs: `### Attribute vs structural

**Structural** (*ngIf) — adds/removes DOM nodes.
**Attribute** (ngClass) — changes existing element.

### NgClass

\`\`\`html
<div [ngClass]="{ active: isActive, error: hasError }">...</div>
<div [ngClass]="isActive ? 'on' : 'off'">...</div>
<div class="base" [class.highlight]="selected">...</div>
\`\`\`

\`[class.foo]="bool"\` — single class shorthand often enough.

### NgStyle

\`\`\`html
<p [ngStyle]="{ color: error ? 'red' : 'green', fontSize: '14px' }">Status</p>
\`\`\`

Prefer CSS classes over NgStyle when possible — easier to maintain.

### ngModel (two-way)

\`\`\`html
<input [(ngModel)]="email" name="email">
\`\`\`

Requires **FormsModule** in standalone imports.

\`\`\`typescript
imports: [FormsModule, CommonModule]
\`\`\``,
      whyUse: "Dynamic validation states, theme toggles, tab highlights, simple form inputs — daily UI work.",
      whenToUse: "**ngClass** multiple conditional classes. **[class.x]** single toggle. **ngModel** simple forms. **Reactive forms** for complex — formControlName instead of ngModel.",
      steps: [
        { title: "ngClass object", body: "{ active: isOn } — keys are class names." },
        { title: "class shorthand", body: "[class.active]='isOn' — preferred for one class." },
        { title: "ngStyle", body: "Dynamic color/width — sparingly." },
        { title: "ngModel setup", body: "FormsModule + name attribute on input." },
        { title: "Combine", body: "[ngClass] on input showing valid/invalid state." },
      ],
      example: `\`\`\`html
<button
  [ngClass]="{ 'btn-primary': !saving, 'btn-loading': saving }"
  [disabled]="saving"
  (click)="save()">
  Save
</button>
\`\`\``,
      realWorld: "Form field error borders, active nav tab, disabled button states — NgClass in every admin UI.",
      commonMistakes: `1. **ngModel without name** — required in forms
2. **ngModel + reactive FormGroup** — don't mix on same form
3. **NgStyle for everything** — use CSS classes
4. **Forgetting FormsModule** — ngModel won't work
5. **ngClass string typo** — object keys must match CSS class names exactly`,
      tryIt: `Toggle [ngClass] highlight on paragraph with button. Add [(ngModel)] input with FormsModule.`,
      quiz: quiz5([
        q("[ngClass] accepts object of…", ["HTTP headers", "class: boolean pairs", "routes", "SQL"], 1),
        q("ngModel requires…", ["FormsModule", "RouterModule only", "NgRx", "HttpClient"], 0),
        q("NgStyle sets…", ["Routes", "Inline styles", "Database", "Git branches"], 1),
      ]),
    }
  ),

  "pipes-builtin": deep(
    34,
    "Pipes transform displayed values without changing the source data — dates, currency, uppercase, and AsyncPipe for Observables.",
    [
      "Use pipe syntax {{ value | pipeName }}",
      "Apply DatePipe, CurrencyPipe, DecimalPipe",
      "Chain multiple pipes",
      "Use async pipe for Observables in templates",
    ],
    {
      whatIs: `### Pipe syntax

\`\`\`html
{{ today | date:'mediumDate' }}
{{ price | currency:'USD':'symbol' }}
{{ name | uppercase }}
{{ ratio | percent:'1.1-2' }}
{{ users$ | async }}
\`\`\`

**value | pipe:arg1:arg2** — pipe receives value + optional args.

### Common built-in pipes

| Pipe | Example |
|------|---------|
| DatePipe | date:'short', 'yyyy-MM-dd' |
| CurrencyPipe | currency:'EUR' |
| UpperCasePipe | uppercase |
| LowerCasePipe | lowercase |
| DecimalPipe | number:'1.2-2' |
| PercentPipe | percent |
| AsyncPipe | observable$ \\| async |
| JsonPipe | object \\| json (debug) |

### AsyncPipe — critical

\`\`\`html
<ul>
  <li *ngFor="let u of users$ | async">{{ u.name }}</li>
</ul>
\`\`\`

Subscribes, unwraps latest value, unsubscribes on destroy — no manual subscribe in component.

### Chain pipes

\`\`\`html
{{ message | lowercase | slice:0:50 }}
\`\`\`

Left to right: lowercase first, then slice.`,
      whyUse: "Format for display locale-aware. Keep source data raw in component. AsyncPipe prevents subscription leaks.",
      whenToUse: "**Date/Currency** in e-commerce. **async** for HttpClient Observables. **json** pipe only debugging.",
      steps: [
        { title: "Date + currency", body: "new Date() and 99.99 with pipes in template." },
        { title: "Import for standalone", body: "DatePipe, CurrencyPipe in imports: [] if not using CommonModule." },
        { title: "AsyncPipe", body: "users$ | async — remove manual subscribe." },
        { title: "Chain", body: "name | lowercase | slice:0:10." },
        { title: "Pure default", body: "Built-in pipes pure — only re-run when input reference changes." },
      ],
      example: `\`\`\`typescript
@Component({
  imports: [CommonModule, AsyncPipe, CurrencyPipe, DatePipe],
  template: \`
    <p>Order date: {{ orderedAt | date:'medium' }}</p>
    <p>Total: {{ total | currency:'USD' }}</p>
    <p *ngIf="profile$ | async as p">Hello, {{ p.name }}</p>
  \`,
})
export class ReceiptComponent {
  orderedAt = new Date();
  total = 149.5;
  profile$ = this.api.getProfile();
}
\`\`\``,
      realWorld: "E-commerce receipts, localized dashboards, async user menu from API — pipes daily.",
      commonMistakes: `1. **Manual subscribe instead of async pipe** — leak risk
2. **Transforming in component** — duplicate logic; use pipe or shared formatter
3. **Impure custom pipes** — run every CD; expensive
4. **Wrong date format string** — check DatePipe docs
5. **async pipe twice on same Observable** — two subscriptions; use *ngIf="data$ | async as data"`,
      tryIt: `Display date, currency, and users$ | async in list. Chain lowercase + slice on long string.`,
      quiz: quiz5([
        q("Pipe syntax…", ["pipe(value)", "value | pipe", "value -> pipe", "pipe.value"], 1),
        q("AsyncPipe works with…", ["Strings only", "Observables", "CSS files", "Routes only"], 1),
        q("CurrencyPipe formats…", ["Dates", "Money", "Routes", "HTTP status"], 1),
      ]),
    }
  ),

  "custom-pipes": deep(
    32,
    "Custom pipes let you extract reusable display logic — truncate, highlight, relative time — into a @Pipe class used across templates.",
    [
      "Create @Pipe with name and standalone: true",
      "Implement PipeTransform transform() method",
      "Import pipe in component imports array",
      "Understand pure vs impure pipes",
    ],
    {
      whatIs: `### Custom pipe anatomy

\`\`\`typescript
import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "truncate",
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 30, suffix = "…"): string {
    if (!value) return "";
    return value.length > limit
      ? value.slice(0, limit) + suffix
      : value;
  }
}
\`\`\`

\`\`\`html
<p>{{ longBio | truncate:80 }}</p>
\`\`\`

### Register in component

\`\`\`typescript
@Component({
  imports: [TruncatePipe],
  template: \`{{ text | truncate:50 }}\`,
})
\`\`\`

### Pure (default) vs impure

| | Pure | Impure |
|---|------|--------|
| Runs when | Input reference changes | Every change detection |
| Performance | Good | Can be slow |
| Use | String/number transform | Rare — stateful transforms |

\`@Pipe({ pure: false })\` — use sparingly.

### CLI

\`\`\`bash
ng g p truncate --standalone
\`\`\``,
      whyUse: "DRY formatting logic. Test transform() as pure function. Share across feature components.",
      whenToUse: "**Custom pipe** for app-specific display rules. **Built-in** for dates/currency. **Method in component** if only used once.",
      steps: [
        { title: "@Pipe decorator", body: "name: 'truncate' — template uses | truncate." },
        { title: "transform()", body: "First arg: value. Rest: pipe arguments." },
        { title: "standalone + imports", body: "Add pipe to component imports: [TruncatePipe]." },
        { title: "Unit test", body: "Test pipe class directly — no TestBed needed." },
        { title: "Stay pure", body: "Default pure: true — no internal mutable state." },
      ],
      example: `\`\`\`typescript
@Pipe({ name: "reverse", standalone: true })
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    return value.split("").reverse().join("");
  }
}
// {{ 'Angular' | reverse }} → ralgnA
\`\`\``,
      realWorld: "Highlight search terms, format employee IDs, mask credit cards — custom pipes in design systems.",
      commonMistakes: `1. **Impure pipe doing heavy work** — slows entire app
2. **Not standalone / not imported** — pipe unknown in template
3. **Side effects in transform** — pipes should be pure functions
4. **Duplicating built-ins** — don't reinvent date pipe
5. **Stateful pipe** — anti-pattern; use service + signal`,
      tryIt: `Design TruncatePipe(limit). Test transform('hello world', 5) returns 'hello…'.`,
      quiz: quiz5([
        q("Custom pipe implements…", ["PipeTransform", "Component", "HttpInterceptor", "Route"], 0),
        q("Pure pipe runs when…", ["Every CD cycle always", "Input to transform changes", "Never", "HTTP only"], 1),
        q("Declare with…", ["@Pipe", "@Input", "@Injectable only", "@Route"], 0),
      ]),
    }
  ),
};
