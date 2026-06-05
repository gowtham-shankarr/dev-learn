import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Angular fundamentals — full teaching depth */
export const ANGULAR_PART1 = {
  "what-is-angular": deep(
    38,
    "Angular is a TypeScript framework for building large single-page applications. This lesson explains components, the CLI, how Angular differs from React, and when teams choose it — so you know exactly what you are learning.",
    [
      "Explain Angular as a framework vs React as a UI library",
      "Describe the component + template + class model",
      "Name built-in Angular features (routing, forms, HTTP)",
      "Run a minimal standalone component in the Live Demo",
    ],
    {
      whatIs: `### What Angular is

**Angular** is a **platform and framework** for building **single-page applications (SPAs)** in **TypeScript**. You do not learn "Angular syntax" as a separate language — you write TypeScript classes and HTML templates, and Angular wires them together.

\`\`\`
Angular app = Components + Services + Router + Forms + HttpClient
Scaffolded and built with Angular CLI (ng)
\`\`\`

### Component mental model

Every screen is a **tree of components**:

\`\`\`
AppComponent
 ├── HeaderComponent
 ├── SidebarComponent
 └── MainComponent
      └── UserListComponent
           └── UserCardComponent (× many)
\`\`\`

Each component has:
| Piece | Role |
|-------|------|
| **Class** | Data + methods (TypeScript) |
| **Template** | HTML with Angular syntax |
| **Selector** | How parent uses it: \`<app-hero>\` |
| **Styles** | Component-scoped CSS |

\`\`\`typescript
@Component({
  selector: "app-root",
  standalone: true,
  template: \`<h1>{{ title }}</h1>\`,
})
export class AppComponent {
  title = "Hello Angular!";
}
\`\`\`

**{{ title }}** is **interpolation** — displays the class property in the view.

### Framework vs library

| | Angular | React |
|---|---------|-------|
| Type | Full **framework** | **UI library** |
| Routing | Built-in Router | React Router (separate) |
| Forms | Template + Reactive | React Hook Form (separate) |
| HTTP | HttpClient built-in | fetch / TanStack Query |
| Opinion | Strong conventions | You choose stack |

Neither is "better" — Angular shines in **large enterprise teams** that want one official way to structure apps.`,
      whyUse: "- **Enterprise scale** — conventions for 50+ developers on one codebase\n- **Batteries included** — router, forms, HTTP, testing scaffolded by CLI\n- **TypeScript first** — types everywhere, fewer runtime surprises\n- **Long-term support** — Google maintains Angular; used internally at Google",
      whenToUse: "**Choose Angular when:** building large internal dashboards, government/banking apps, teams that want enforced structure, long-lived products with many modules.\n\n**Consider React/Next when:** startups, content-heavy sites, maximum npm ecosystem flexibility, hiring pool preference varies by region.",
      steps: [
        { title: "Framework vs language", body: "TypeScript is the language. Angular is the framework that organizes your app." },
        { title: "Read the component", body: "@Component decorator + class + template — this trio repeats in every Angular UI piece." },
        { title: "Trace interpolation", body: "title property in class → {{ title }} in template → text on screen." },
        { title: "CLI workflow", body: "ng new → ng serve (localhost:4200) → develop → ng build → deploy dist/." },
        { title: "Edit Live Demo", body: "Change title string — see view update without full page reload." },
      ],
      example: `\`\`\`typescript
@Component({
  selector: "app-root",
  standalone: true,
  template: \`
    <h1>{{ title }}</h1>
    <p>Built with Angular {{ version }}</p>
  \`,
})
export class AppComponent {
  title = "DevLearn Angular";
  version = 19;
}
\`\`\`

**standalone: true** means no NgModule wrapper — modern Angular default since v17.`,
      realWorld: "Google Admin Console, Microsoft Office web apps, many EU government portals, Deutsche Bank internal tools — Angular's structure helps large teams coordinate.",
      commonMistakes: `1. **Learning Angular before JavaScript/TypeScript** — you need variables, functions, classes, async first
2. **Calling Angular a programming language** — it's a framework; interviews will catch this
3. **Skipping the CLI** — ng generate keeps projects consistent; manual copy-paste drifts from standards
4. **Using AngularJS (1.x) tutorials** — deprecated 2022; learn modern Angular at angular.dev
5. **Expecting zero boilerplate** — enterprise structure has upfront cost; payoff is maintainability`,
      tryIt: `In Live Demo: change title to your name. Add a second property role = "developer" and display it in a <p>. Predict the output before running.`,
      quiz: quiz5([
        q("Angular is written in…", ["Python", "TypeScript", "CSS only", "SQL"], 1),
        q("Angular is best described as a…", ["Database", "Full framework", "Browser", "CSS preprocessor"], 1),
        q("Main UI building block in Angular is…", ["SQL table", "Component", "Git branch", "npm script"], 1),
      ]),
    }
  ),

  "components-and-templates": deep(
    42,
    "Components are Angular's fundamental unit — a TypeScript class paired with an HTML template. This lesson teaches @Component metadata, selectors, interpolation, and composition so you can build real UI pieces.",
    [
      "Create a component with @Component decorator",
      "Use selector to embed child in parent template",
      "Bind class properties to template with {{ }}",
      "Keep logic in class, presentation in template",
    ],
    {
      whatIs: `### Component = class + template + metadata

\`\`\`typescript
@Component({
  selector: "app-hero",
  standalone: true,
  template: \`
    <h2>{{ hero.name }}</h2>
    <p>Power level: {{ hero.power }}</p>
  \`,
  styles: [\`h2 { color: steelblue; font-weight: 600; }\`],
})
export class HeroComponent {
  hero = { name: "Alice", power: 100 };
}
\`\`\`

Parent uses the child via **selector**:

\`\`\`html
<app-hero></app-hero>
\`\`\`

Angular creates HeroComponent instance, runs its template, inserts result into parent's DOM.

### @Component metadata

| Option | Purpose |
|--------|---------|
| selector | CSS selector to activate component |
| template | Inline HTML (or templateUrl for external file) |
| styles | Inline CSS scoped to this component |
| standalone | true = no NgModule needed |
| imports | Other components/directives this template uses |

### One-way data flow (display)

\`\`\`
Class property hero.name  →  {{ hero.name }}  →  "Alice" on screen
\`\`\`

When hero.name changes, Angular **change detection** updates the view.`,
      whyUse: "- **Reuse** — one HeroCard, list of 50 heroes\n- **Encapsulation** — styles don't leak globally (by default)\n- **Testability** — test class logic separately from template\n- **Team workflow** — designers work templates, devs work class",
      whenToUse: "**Every UI piece** is a component — pages, nav bars, modals, form fields. Split when a template section has its own data or could be reused.",
      steps: [
        { title: "@Component decorator", body: "Marks a TypeScript class as an Angular component — required." },
        { title: "Define selector", body: "selector: 'app-hero' → use as <app-hero> in parent HTML." },
        { title: "Write template", body: "HTML + {{ interpolation }} + Angular directives (later lessons)." },
        { title: "Class properties", body: "hero = { name, power } — template reads these directly." },
        { title: "Compose components", body: "App template contains <app-hero> — tree of nested components." },
      ],
      example: `\`\`\`typescript
@Component({
  selector: "app-user-badge",
  standalone: true,
  template: \`
    <span class="badge">{{ user.name }}</span>
    <span class="role">{{ user.role }}</span>
  \`,
  styles: [\`
    .badge { font-weight: bold; }
    .role { color: #64748b; font-size: 0.875rem; }
  \`],
})
export class UserBadgeComponent {
  user = { name: "Bob", role: "Admin" };
}
\`\`\`

**styles** array scopes CSS to this component — .badge won't affect other components.`,
      realWorld: "Design systems at banks and SaaS companies ship component libraries — Button, Card, DataTable — each an Angular @Component consumed across apps.",
      commonMistakes: `1. **Heavy logic in template** — {{ getData().map(...).filter(...) }} runs every change detection cycle; compute in class
2. **Wrong selector** — selector 'app-hero' needs <app-hero>, not <hero> or #app-hero
3. **Global CSS pollution** — use component styles or :host for scoping
4. **Giant single component** — split early; 500-line templates are unmaintainable
5. **Forgetting standalone imports** — child components must be in parent imports: [] array`,
      tryIt: `Add hero.power to template. Add method getLabel() returning hero.name + "'s stats" and call it in template. Watch performance lesson later — keep methods pure.`,
      quiz: quiz5([
        q("A component consists of…", ["SQL + Git", "Class + template + selector", "CSS only", "package.json"], 1),
        q("selector: 'app-hero' is used as…", ["<app-hero>", "#app-hero only", "import hero", "ng serve"], 0),
        q("Template reads data from…", ["MySQL", "Component class properties", "angular.json", "Git remote"], 1),
      ]),
    }
  ),

  "standalone-components": deep(
    40,
    "Modern Angular (17+) uses standalone components by default — no NgModule required. This lesson explains standalone: true, the imports array, and bootstrapApplication so you understand today's Angular projects.",
    [
      "Create standalone: true components",
      "Import dependencies directly on the component",
      "Contrast NgModule apps vs standalone apps",
      "Bootstrap app with bootstrapApplication(AppComponent)",
    ],
    {
      whatIs: `### Before standalone (legacy)

Angular 2–16 often used **NgModules** — containers that declared which components/directives belonged together:

\`\`\`typescript
@NgModule({
  declarations: [HeroComponent],
  imports: [CommonModule],
  exports: [HeroComponent],
})
export class HeroModule {}
\`\`\`

Extra mental overhead — "which module declares what?"

### Standalone (modern default)

\`\`\`typescript
@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, HeroComponent],
  selector: "app-card",
  template: \`
    <app-hero></app-hero>
    <a routerLink="/home">Home</a>
  \`,
})
export class CardComponent {}
\`\`\`

The component **imports what its template needs** directly. No module wrapper.

### Bootstrap

\`\`\`typescript
// main.ts (Angular 17+)
bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient()],
});
\`\`\`

No AppModule.ts in new CLI projects.

### When you still see NgModules

Legacy enterprise apps migrating gradually. New DevLearn-style learning = **standalone only**.`,
      whyUse: "- **Less boilerplate** — fewer files, clearer dependencies\n- **Explicit imports** — open component, see exactly what template uses\n- **Lazy loading simpler** — loadComponent instead of loadChildren modules\n- **Official direction** — angular.dev docs assume standalone",
      whenToUse: "**All new projects** (Angular 17+ CLI defaults standalone). When reading old tutorials, translate NgModule imports to standalone imports: [].",
      steps: [
        { title: "standalone: true", body: "Add to every new @Component — CLI does this automatically with ng generate." },
        { title: "imports array", body: "CommonModule for *ngIf/*ngFor, FormsModule for ngModel, other components." },
        { title: "No declarations array", body: "Unlike NgModule — you don't 'declare' components in a module." },
        { title: "bootstrapApplication", body: "main.ts bootstraps root AppComponent directly." },
        { title: "ng generate flags", body: "ng g c hero --standalone (default) — verify in generated file." },
      ],
      example: `\`\`\`typescript
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: "app-root",
  template: \`
    <p *ngIf="show">Standalone — no NgModule!</p>
    <button (click)="show = !show">Toggle</button>
  \`,
})
export class AppComponent {
  show = true;
}
\`\`\`

**CommonModule** provides *ngIf — must be in imports for standalone component.`,
      realWorld: "Every Angular CLI project since v17, Google's internal migration guides, and angular.dev examples use standalone. Job postings expect familiarity with both during transition period.",
      commonMistakes: `1. **Old NgModule tutorials** — adapt: move imports to component imports: []
2. **Forgetting imports** — *ngIf fails silently or errors without CommonModule
3. **Importing in wrong place** — standalone imports go on @Component, not a separate module
4. **Assuming NgModule is required** — it's not in modern Angular
5. **Mixing patterns chaotically** — pick standalone for new code in same app when possible`,
      tryIt: `Find standalone: true in Live Demo. List what would go in imports: [] if you added *ngFor and a child component.`,
      quiz: quiz5([
        q("Standalone components skip…", ["Templates", "NgModule wrapper", "TypeScript", "HTML"], 1),
        q("Default in Angular 17+ CLI…", ["NgModules only", "Standalone components", "jQuery", "AngularJS"], 1),
        q("*ngIf requires importing…", ["RouterModule", "CommonModule", "HttpClient", "NgRx"], 1),
      ]),
    }
  ),

  "services-dependency-injection": deep(
    45,
    "Services hold shared business logic and data access. Angular's Dependency Injection (DI) creates and injects them automatically — this lesson teaches @Injectable, constructor injection, and why components should stay thin.",
    [
      "Create an @Injectable service with providedIn: 'root'",
      "Inject service via constructor(private svc: MyService)",
      "Move HTTP and business logic out of components",
      "Explain singleton vs component-scoped providers",
    ],
    {
      whatIs: `### Problem: fat components

\`\`\`typescript
// BAD — component does everything
export class UserListComponent {
  users: User[] = [];
  ngOnInit() {
    fetch('/api/users').then(r => r.json()).then(data => this.users = data);
  }
}
\`\`\`

Hard to test, reuse, or swap API implementation.

### Solution: services + DI

\`\`\`typescript
@Injectable({ providedIn: "root" })
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get<User[]>("/api/users");
  }
}

@Component({...})
export class UserListComponent {
  users$ = this.userService.getUsers();

  constructor(private userService: UserService) {}
}
\`\`\`

Angular's **injector** sees constructor(UserService), creates or reuses UserService instance, passes it in.

### providedIn scopes

| Value | Meaning |
|-------|---------|
| 'root' | One instance for entire app (singleton) |
| 'platform' | Shared across multiple Angular apps on page (rare) |
| Component providers: [] | New instance per component instance |

### DI is Angular's superpower

Same pattern for HttpClient, Router, FormBuilder — you **ask in constructor**, Angular **provides**. NestJS copied this pattern for Node.js backends.`,
      whyUse: "- **Separation of concerns** — component = UI, service = data/logic\n- **Testability** — mock UserService in component tests\n- **Reuse** — one AuthService injected in 20 components\n- **Swappable implementations** — provide different service in tests vs prod",
      whenToUse: "**Always** for HTTP calls, auth state, caching, shared utilities. **Inject** in components, other services, pipes (with inject() function in modern Angular).",
      steps: [
        { title: "ng generate service", body: "ng g s user — creates user.service.ts with @Injectable." },
        { title: "providedIn: 'root'", body: "Singleton — one UserService for whole app." },
        { title: "Constructor injection", body: "constructor(private userService: UserService) — private shorthand creates + assigns field." },
        { title: "Delegate from component", body: "Component calls this.userService.getUsers() — no fetch in component." },
        { title: "Test with mock", body: "TestBed provides fake UserService returning test data." },
      ],
      example: `\`\`\`typescript
@Injectable({ providedIn: "root" })
export class CartService {
  private items: CartItem[] = [];

  add(item: CartItem) {
    this.items = [...this.items, item];
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price, 0);
  }
}

@Component({
  selector: "app-cart",
  standalone: true,
  template: \`<p>Total: {{ cart.getTotal() | currency }}</p>\`,
})
export class CartComponent {
  constructor(public cart: CartService) {}
}
\`\`\``,
      realWorld: "Every production Angular app: AuthService, ApiService, NotificationService. Google's internal style guides mandate services for data access. Same DI pattern in NestJS backend.",
      commonMistakes: `1. **HttpClient in component** — move to ApiService immediately
2. **new UserService() manually** — breaks DI; let Angular inject
3. **Circular dependencies** — ServiceA injects B, B injects A; refactor or use forwardRef
4. **Storing UI state in root service carelessly** — global mutable state causes bugs; consider signals/NgRx for complex state
5. **Forgetting providedIn** — service won't be tree-shakable; always use providedIn: 'root' unless component scope needed`,
      tryIt: `Sketch UserService with getUsers() returning mock array. Inject into component and *ngFor over users in template.`,
      quiz: quiz5([
        q("Services use decorator…", ["@Component", "@Injectable", "@Pipe", "@Route"], 1),
        q("providedIn: 'root' creates…", ["New instance per click", "App-wide singleton", "Per-route instance", "No instance"], 1),
        q("Inject service via…", ["constructor parameter", "CSS class", "HTML id", "git push"], 0),
      ]),
    }
  ),
};
