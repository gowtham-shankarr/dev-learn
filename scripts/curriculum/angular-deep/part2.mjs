import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Angular intermediate core — full teaching depth */
export const ANGULAR_PART2 = {
  "input-output": deep(
    40,
    "@Input() and @Output() are how parent and child components communicate. This lesson teaches passing data down, emitting events up, and building reusable component libraries.",
    [
      "Pass data to child with @Input() and property binding",
      "Emit events from child with @Output() and EventEmitter",
      "Handle child events in parent with (event)=\"handler($event)\"",
      "Treat @Input values as read-only in child components",
    ],
    {
      whatIs: `### Parent-child communication

\`\`\`
ParentComponent
  │  [label]="text"     ← @Input (data down)
  │  (clicked)="onClick($event)"  ← @Output (events up)
  ▼
ChildComponent (ButtonComponent)
\`\`\`

### Child component

\`\`\`typescript
@Component({
  selector: "app-button",
  standalone: true,
  template: \`
    <button (click)="handleClick()">{{ label }}</button>
  \`,
})
export class ButtonComponent {
  @Input() label = "Click me";
  @Input({ required: true }) variant!: "primary" | "danger";
  @Output() clicked = new EventEmitter<string>();

  handleClick() {
    this.clicked.emit("button was clicked");
  }
}
\`\`\`

### Parent template

\`\`\`html
<app-button
  [label]="saveLabel"
  variant="primary"
  (clicked)="onSave($event)">
</app-button>
\`\`\`

| Syntax | Direction | Meaning |
|--------|-----------|---------|
| [label]="expr" | Parent → Child | Set @Input property |
| (clicked)="fn($event)" | Child → Parent | Listen to @Output event |
| $event | — | Payload from EventEmitter |

### React comparison

React: \`<Button label={text} onClick={onSave} />\`
Angular: \`<app-button [label]="text" (clicked)="onSave($event)">\``,
      whyUse: "- **Reusable components** — Button, Modal, Card work in any parent context\n- **Design systems** — same API across apps\n- **Clear data flow** — props down, events up (like React)\n- **Type safety** — @Input({ required: true }) catches missing props at compile time",
      whenToUse: "**@Input** when child displays parent data (title, user, isOpen). **@Output** when child notifies parent (clicked, closed, submitted). **Avoid** deep prop drilling across 5+ levels — use service or state management instead.",
      steps: [
        { title: "Define @Input", body: "@Input() label = 'default' — parent can override with [label]." },
        { title: "Define @Output", body: "@Output() saved = new EventEmitter<void>() — child calls .emit()." },
        { title: "Parent property binding", body: "[count]=\"parentCount\" passes current value to child." },
        { title: "Parent event binding", body: "(increment)=\"parentCount = parentCount + 1\" handles child event." },
        { title: "Read-only inputs", body: "Child should not mutate @Input object properties — emit event asking parent to change." },
      ],
      example: `\`\`\`typescript
// counter-child.component.ts
@Output() increment = new EventEmitter<number>();

onAdd() {
  this.increment.emit(this.step);
}

// parent template
<app-counter-child [step]="1" (increment)="total = total + $event"></app-counter-child>
<p>Total: {{ total }}</p>
\`\`\``,
      realWorld: "Angular Material: <mat-button>, dialogs, tables — all Input/Output APIs. Internal design systems at enterprises expose dozens of reusable components this way.",
      commonMistakes: `1. **Mutating @Input in child** — parent won't detect change with OnPush; emit event instead
2. **Forgetting $event** — (clicked)="save()" loses emitted payload
3. **Two-way binding confusion** — [(ngModel)] is special sugar; @Input/@Output are explicit one-way + events
4. **EventEmitter not generic** — new EventEmitter<number>() for typed payloads
5. **Deep nesting** — 6 levels of @Input drilling; refactor with service or NgRx`,
      tryIt: `Design StarRatingComponent: @Input() rating, @Output() ratingChange. Parent displays and updates rating on star click.`,
      quiz: quiz5([
        q("@Input() passes data…", ["Child to parent", "Parent to child", "To database", "To CSS file"], 1),
        q("@Output() typically uses…", ["EventEmitter", "localStorage", "HttpClient", "NgModule"], 0),
        q("Parent listens to child event with…", ["[event]", "(event)", "{{event}}", "*event"], 1),
      ]),
    }
  ),

  "routing-navigation": deep(
    44,
    "Angular Router turns your app into a multi-view SPA without full page reloads. This lesson teaches routes, router-outlet, routerLink, and route parameters — the navigation backbone of every Angular app.",
    [
      "Configure a Routes array with path and component",
      "Place router-outlet where routed views render",
      "Navigate with routerLink and Router.navigate()",
      "Read route params with ActivatedRoute",
    ],
    {
      whatIs: `### SPA navigation

Traditional links (\`<a href="/about">\`) reload the entire page. Angular **Router** swaps components client-side — faster, preserves app state.

\`\`\`typescript
// app.routes.ts
export const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "about", component: AboutComponent },
  { path: "users/:id", component: UserDetailComponent },
  { path: "**", component: NotFoundComponent },
];
\`\`\`

\`\`\`typescript
// app.config.ts
export const appConfig = {
  providers: [provideRouter(routes)],
};
\`\`\`

### Template

\`\`\`html
<nav>
  <a routerLink="/">Home</a>
  <a routerLink="/about">About</a>
  <a [routerLink]="['/users', userId]">My Profile</a>
</nav>

<router-outlet></router-outlet>
\`\`\`

**router-outlet** is a placeholder — Angular renders the active route's component there.

### Route parameters

\`\`\`typescript
constructor(private route: ActivatedRoute) {}

ngOnInit() {
  const id = this.route.snapshot.paramMap.get("id");
  // or reactive: this.route.paramMap.subscribe(...)
}
\`\`\`

URL /users/42 → param id = "42".`,
      whyUse: "- **SPA UX** — instant view switches, no white flash reload\n- **Bookmarkable URLs** — /users/42 is shareable\n- **Lazy loading** — load feature code only when route visited\n- **Guards** — protect /admin before rendering (next lessons)",
      whenToUse: "**Any multi-page app** — dashboards, settings, user profiles. Single-page marketing site might use one route; most apps need 5+ routes.",
      steps: [
        { title: "Define routes", body: "path string + component (or loadChildren for lazy)." },
        { title: "provideRouter", body: "Register routes in app.config.ts providers." },
        { title: "router-outlet", body: "Exactly one main outlet in app shell (nested outlets possible later)." },
        { title: "routerLink", body: "Declarative nav — Angular handles click without page reload." },
        { title: "Programmatic nav", body: "constructor(private router: Router) {} this.router.navigate(['/users', id]);" },
      ],
      example: `\`\`\`typescript
// Navigate after form save
async onSave() {
  await this.api.save(this.form.value);
  this.router.navigate(["/users", this.userId]);
}

// Template active link styling
<a routerLink="/about" routerLinkActive="active">About</a>
\`\`\`

**routerLinkActive** adds CSS class when route matches — standard nav pattern.`,
      realWorld: "Every Angular enterprise app: /dashboard, /reports, /settings, /users/:id. Same Router API whether app has 5 or 500 routes.",
      commonMistakes: `1. **Missing router-outlet** — route changes but nothing visible
2. **href instead of routerLink** — full page reload defeats SPA
3. **Wrong path order** — catch-all ** must be last route
4. **Forgetting RouterModule/RouterLink import** — standalone needs RouterLink in imports: []
5. **Subscribing paramMap without unsubscribe** — use switchMap + async pipe or takeUntilDestroyed`,
      tryIt: `Define routes: '', 'about', 'contact'. Add nav with routerLink. Add router-outlet. Click links — only outlet content changes.`,
      quiz: quiz5([
        q("router-outlet renders…", ["CSS", "Active route component", "HTTP response", "package.json"], 1),
        q("routerLink vs href…", ["Same behavior", "routerLink = client-side SPA nav", "href is required", "Neither works"], 1),
        q("Route param /users/:id — read id via…", ["CSS", "ActivatedRoute paramMap", "ngModel", "FormBuilder"], 1),
      ]),
    }
  ),

  "reactive-forms": deep(
    46,
    "Reactive forms model form state in TypeScript with FormGroup and FormControl — scalable, testable, and the standard for complex Angular forms.",
    [
      "Build FormGroup with FormBuilder.group()",
      "Bind inputs with formControlName in template",
      "Add Validators.required, Validators.email, etc.",
      "Read form.value and form.valid on submit",
    ],
    {
      whatIs: `### Two form approaches in Angular

| | Template-driven | Reactive |
|---|-----------------|----------|
| Model location | Angular creates controls from template | You define FormGroup in class |
| Best for | Simple forms | Complex/dynamic forms |
| Testability | Harder | Easy — test FormGroup in isolation |
| Syntax | ngModel | formControlName |

### Reactive form setup

\`\`\`typescript
@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="email" type="email">
      <input formControlName="password" type="password">
      <p *ngIf="form.get('email')?.hasError('email')">Invalid email</p>
      <button [disabled]="form.invalid">Sign in</button>
    </form>
  \`,
})
export class LoginComponent {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(8)]],
  });

  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
\`\`\`

### Mental model

\`\`\`
FormGroup (entire form)
 ├── FormControl ('email')
 └── FormControl ('password')
\`\`\`

Each control has .value, .valid, .errors, .valueChanges (Observable).`,
      whyUse: "- **Complex validation** — cross-field rules, dynamic fields\n- **Unit tests** — test validator logic without DOM\n- **Dynamic forms** — add/remove FormArray controls at runtime\n- **Industry standard** — enterprise Angular apps use reactive for wizards and admin forms",
      whenToUse: "**Reactive** for login, registration, multi-step wizards, admin CRUD. **Template-driven** for quick search box with ngModel. **Never mix** ngModel and formControlName on same form group.",
      steps: [
        { title: "Import ReactiveFormsModule", body: "In standalone component imports: [ReactiveFormsModule]." },
        { title: "FormBuilder.group", body: "fb.group({ email: ['', Validators.required] }) — second element is sync validators." },
        { title: "[formGroup] binding", body: "Bind <form> to component's form property." },
        { title: "formControlName", body: "Each input maps to a key in FormGroup." },
        { title: "Submit guard", body: "if (this.form.invalid) return; — disable button with [disabled]=\"form.invalid\"." },
      ],
      example: `\`\`\`typescript
// Access single control
const email = this.form.get("email");
email?.setValue("test@test.com");
email?.markAsTouched(); // show validation errors

// Listen to changes
this.form.get("password")?.valueChanges.subscribe(val => {
  console.log("Password length:", val.length);
});
\`\`\``,
      realWorld: "Banking login flows, SaaS onboarding wizards, admin panels editing records — reactive forms dominate because validation logic lives in testable TypeScript.",
      commonMistakes: `1. **Mixing ngModel + reactive** on same form — unpredictable state
2. **Forgetting ReactiveFormsModule import** — formControlName won't work
3. **Not checking form.invalid before submit** — sends bad data to API
4. **Subscribing valueChanges without cleanup** — use takeUntilDestroyed()
5. **Validators in template** — put validators in FormBuilder, not HTML attributes`,
      tryIt: `Build login FormGroup: email (required + email), password (required, min 8). Show error when invalid + touched. Log form.value on valid submit.`,
      quiz: quiz5([
        q("Reactive forms use…", ["ngModel only", "FormGroup + formControlName", "SQL queries", "routerLink"], 1),
        q("FormBuilder is injected via…", ["CSS", "Angular DI", "localStorage", "Git"], 1),
        q("Validators.required is…", ["Built-in sync validator", "Route guard", "HTTP interceptor", "Pipe"], 0),
      ]),
    }
  ),

  "angular-signals": deep(
    42,
    "Signals are Angular's modern reactive primitive for synchronous UI state. This lesson teaches signal(), computed(), effect(), and how they complement RxJS Observables.",
    [
      "Create state with signal(initialValue)",
      "Derive values with computed(() => ...)",
      "Update with set() and update()",
      "Read signals in templates with name() syntax",
    ],
    {
      whatIs: `### Why signals?

**Observables** excel at async streams (HTTP, WebSocket). **Signals** excel at **synchronous UI state** with fine-grained updates:

\`\`\`typescript
export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);
  label = computed(() => \`Count is \${this.count()}\`);

  increment() {
    this.count.update(n => n + 1);
  }

  reset() {
    this.count.set(0);
  }
}
\`\`\`

\`\`\`html
<p>{{ count() }}</p>
<p>Double: {{ double() }}</p>
<button (click)="increment()">+1</button>
\`\`\`

### Key APIs

| API | Purpose |
|-----|---------|
| signal(0) | Writable reactive value |
| .set(x) | Replace value |
| .update(fn) | Update based on previous |
| computed(() => ...) | Derived value — auto recalculates |
| effect(() => ...) | Side effect when signals change (use sparingly) |

### Read with ()

In class: \`this.count()\` — call signal like function.
In template: \`{{ count() }}\` — **not** {{ count }}.

### Signals vs Observables

| | Signals | Observables |
|---|---------|-------------|
| Sync/async | Synchronous | Async streams |
| HTTP | No — use HttpClient Observable | Yes |
| Template | count() | users$ \\| async |
| Multi-value | Current value only | Many emissions |

Angular's future: **signals for local UI state**, **RxJS for async**. Both coexist.`,
      whyUse: "- **Simpler mental model** than BehaviorSubject for UI toggles, counts, filters\n- **Fine-grained updates** — only affected template parts re-render\n- **computed()** — no manual sync when dependencies change\n- **Official direction** — Angular team investing heavily in signals API",
      whenToUse: "**Signals** for component UI state: modal open, selected tab, cart count, theme. **Observables** for HttpClient, Router events, FormControl.valueChanges. **Don't replace all RxJS** — HTTP stays Observable.",
      steps: [
        { title: "signal()", body: "count = signal(0) — creates writable signal." },
        { title: "Read in template", body: "{{ count() }} — parentheses required." },
        { title: "update()", body: "count.update(n => n + 1) — functional update like React setState." },
        { title: "computed()", body: "double = computed(() => count() * 2) — derived automatically." },
        { title: "Compare to useState", body: "React useState is closest analogy — signals are Angular's version." },
      ],
      example: `\`\`\`typescript
selectedTab = signal<"profile" | "settings">("profile");

isProfile = computed(() => this.selectedTab() === "profile");

selectTab(tab: "profile" | "settings") {
  this.selectedTab.set(tab);
}
\`\`\`

\`\`\`html
<button [class.active]="isProfile()" (click)="selectTab('profile')">Profile</button>
<ng-container *ngIf="selectedTab() === 'profile'">...</ng-container>
\`\`\``,
      realWorld: "Angular 17+ docs use signals in examples. New Angular code at Google increasingly uses signals for component state while keeping RxJS for HTTP and complex streams.",
      commonMistakes: `1. **{{ count }} without ()** — displays function object, not value
2. **Mutating signal value in place** — users.push(x) on signal array won't notify; use update() returning new array
3. **Replacing HttpClient with signals** — HTTP is async Observable territory
4. **effect() everywhere** — prefer computed() for derived state; effects for logging/analytics
5. **Ignoring RxJS entirely** — senior Angular still requires Observable fluency`,
      tryIt: `Create signal counter with computed isEven and computed message. Increment button. Display all three in template with ().`,
      quiz: quiz5([
        q("Read signal in template…", ["{{ count }}", "{{ count() }}", "{{ signal.count }}", "{{ $count }}"], 1),
        q("computed() recalculates when…", ["Never", "Dependency signals change", "HTTP completes only", "Route changes only"], 1),
        q("HttpClient responses should use…", ["signals only", "Observables (often with async pipe)", "CSS", "NgModule"], 1),
      ]),
    }
  ),
};
