import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Angular forms, binding, CD, testing */
export const ANGULAR_PART4 = {
  "data-binding": deep(
    40,
    "Angular data binding connects your component class to the template — interpolation, property binding, event binding, and two-way ngModel. This lesson teaches all four directions with clear syntax.",
    [
      "Use {{ }} interpolation for display",
      "Bind DOM properties with [property]=\"expression\"",
      "Handle user actions with (event)=\"handler()\"",
      "Apply two-way binding with [(ngModel)] and FormsModule",
    ],
    {
      whatIs: `### Four binding types

| Type | Syntax | Direction | Example |
|------|--------|-----------|---------|
| Interpolation | \`{{ expr }}\` | Class → View | \`{{ title }}\` |
| Property | \`[prop]="expr"\` | Class → View | \`[disabled]="!valid"\` |
| Event | \`(event)="fn()"\` | View → Class | \`(click)="save()"\` |
| Two-way | \`[(ngModel)]="field"\` | Both | \`[(ngModel)]="name"\` |

### Property vs attribute

\`\`\`html
<!-- WRONG — sets attribute "disabled" to string "isDisabled" -->
<button disabled="isDisabled">Save</button>

<!-- RIGHT — sets DOM property disabled to boolean -->
<button [disabled]="!isValid">Save</button>
\`\`\`

### Event binding

\`\`\`html
<button (click)="count = count + 1">Increment</button>
<input (keyup.enter)="search()">
\`\`\`

**$event** — pass event object: \`(click)="onClick($event)"\`

### Two-way binding banana in a box

\`\`\`html
<input [(ngModel)]="name">
\`\`\`

Shorthand for:

\`\`\`html
<input [ngModel]="name" (ngModelChange)="name = $event">
\`\`\`

Requires **FormsModule** in standalone imports.

\`\`\`typescript
@Component({
  imports: [FormsModule],
  template: \`<input [(ngModel)]="email"> <p>{{ email }}</p>\`,
})
export class AppComponent { email = ""; }
\`\`\``,
      whyUse: "- **Sync view and model** — button states, form inputs, live previews\n- **Declarative UI** — template shows data flow clearly\n- **Foundation** — every directive and component builds on binding\n- **Forms** — ngModel starts template-driven forms; reactive uses different syntax",
      whenToUse: "**Interpolation** for text display. **[prop]** for DOM properties (disabled, src, href). **(click)** for user actions. **[(ngModel)]** for simple two-way form fields — reactive forms use formControlName instead.",
      steps: [
        { title: "Interpolation", body: "{{ title }} — display string/number from class." },
        { title: "Property binding", body: "[disabled]='!formValid' — boolean DOM property." },
        { title: "Event binding", body: "(click)='onSave()' — run method on user action." },
        { title: "Import FormsModule", body: "Required for [(ngModel)] in standalone component." },
        { title: "Combine bindings", body: "Input [(ngModel)] + button (click) clearing value — full mini form." },
      ],
      example: `\`\`\`html
<img [src]="imageUrl" [alt]="title">
<button [disabled]="saving" (click)="save()">
  {{ saving ? 'Saving…' : 'Save' }}
</button>
\`\`\`

Interpolation inside button text updates when saving toggles.`,
      realWorld: "Toggle buttons, live search inputs, image galleries with [src], wizard step buttons with [disabled] — binding is in every Angular template.",
      commonMistakes: `1. **disabled="isDisabled"** without [] — always disabled string attribute
2. **Forgetting FormsModule** for ngModel — template error
3. **Mixing [(ngModel)] and formControlName** on same form — pick one form approach
4. **Side effects in interpolation** — {{ loadData() }} calls every change detection
5. **href on routerLink routes** — use routerLink for SPA navigation`,
      tryIt: `Add input with [(ngModel)] and button (click) that clears it. Add [disabled] on button when input empty.`,
      quiz: quiz5([
        q("[disabled]=\"!valid\" sets…", ["HTML attribute string", "DOM boolean property", "Database", "Route"], 1),
        q("(click) handles…", ["Property changes", "User events", "HTTP only", "CSS"], 1),
        q("Two-way binding syntax…", ["{{}}", "[()]", "[(ngModel)]", "(())"], 2),
      ]),
    }
  ),

  "template-driven-forms": deep(
    38,
    "Template-driven forms let Angular create FormControls from the template using ngModel — ideal for simple forms with built-in validation directives.",
    [
      "Build form with #f=\"ngForm\" template reference",
      "Add validation with required, email, minlength",
      "Disable submit with [disabled]=\"f.invalid\"",
      "Handle (ngSubmit) with form values",
    ],
    {
      whatIs: `### Template-driven model

Angular reads your HTML and **creates FormControl objects implicitly**:

\`\`\`html
<form #loginForm="ngForm" (ngSubmit)="onSubmit(loginForm)">
  <input
    name="email"
    ngModel
    required
    email
    #email="ngModel"
  >
  <div *ngIf="email.invalid && email.touched">
    Valid email required
  </div>

  <input name="password" type="password" ngModel required minlength="8">

  <button type="submit" [disabled]="loginForm.invalid">Sign in</button>
</form>
\`\`\`

### Key requirements

1. **name** attribute on each ngModel input — required
2. **FormsModule** imported in component
3. **#f="ngForm"** on form — access .valid, .value

### Validation states

| Property | Meaning |
|----------|---------|
| .valid / .invalid | Passes validators? |
| .touched | User focused and left field |
| .dirty | User changed value |
| .errors | { required: true } etc. |

Show errors when **invalid && touched** — don't flash errors before user types.

### vs Reactive forms

Template-driven = quick, declarative, good for login/contact.
Reactive = FormGroup in class, better for complex dynamic forms.`,
      whyUse: "- **Fast to build** — login, search, newsletter signup\n- **Built-in validators** — required, email, minlength as HTML attributes\n- **ngForm state** — .valid without writing TypeScript validators\n- **Learning path** — understand forms before reactive complexity",
      whenToUse: "**Simple forms** (< 5 fields, static structure). **Reactive** when dynamic fields, cross-field validation, or heavy unit testing of form logic.",
      steps: [
        { title: "FormsModule", body: "imports: [FormsModule, CommonModule] for ngModel and *ngIf errors." },
        { title: "ngForm reference", body: "#f='ngForm' on <form> — f.valid, f.value on submit." },
        { title: "name + ngModel", body: "Every input needs name='email' with ngModel." },
        { title: "Field reference", body: "#email='ngModel' — check email.invalid, email.touched." },
        { title: "ngSubmit", body: "(ngSubmit)='onSubmit(f)' — f.value has all fields." },
      ],
      example: `\`\`\`typescript
onSubmit(form: NgForm) {
  if (form.invalid) return;
  console.log(form.value); // { email: '...', password: '...' }
  this.auth.login(form.value);
}
\`\`\``,
      realWorld: "Quick admin login pages, marketing site contact forms, internal tool simple CRUD — template-driven still common for small forms.",
      commonMistakes: `1. **Missing name on ngModel input** — control not registered on form
2. **No template ref #f="ngForm"** — can't check validity
3. **Showing errors immediately** — use touched/dirty guard
4. **Mixing reactive FormGroup on same form** — pick one approach
5. **Forgetting type="button"** on non-submit buttons — accidental form submit`,
      tryIt: `Build email + password form. required + email validator. Submit disabled when invalid. Show error only when touched.`,
      quiz: quiz5([
        q("Template-driven uses…", ["FormGroup in class only", "ngModel in template", "SQL", "Router only"], 1),
        q("ngModel input requires…", ["name attribute", "id only", "routerLink", "HTTP"], 0),
        q("Form validity via…", ["#f='ngForm'", "CSS only", "Git", "Pipe"], 0),
      ]),
    }
  ),

  "change-detection": deep(
    40,
    "Change detection is how Angular updates the DOM when data changes. This lesson explains default checking, OnPush strategy, and performance implications for large apps.",
    [
      "Explain default change detection checking component tree",
      "Use ChangeDetectionStrategy.OnPush for performance",
      "Know when OnPush misses mutations (immutable inputs)",
      "Avoid heavy logic in templates that runs every CD cycle",
    ],
    {
      whatIs: `### What triggers update?

When state changes (click, HTTP response, setTimeout), Angular runs **change detection** — walks component tree asking "did data change?" → updates DOM.

\`\`\`typescript
@Component({
  changeDetection: ChangeDetectionStrategy.Default,
})
\`\`\`

**Default** — check component and children when **any** async event fires in app (zone.js).

### OnPush — check less

\`\`\`typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
})
\`\`\`

OnPush checks component only when:
1. **@Input reference** changes (not deep mutation)
2. **Event** originates in component or children
3. **async pipe** emits new value
4. **markForCheck()** called manually

\`\`\`typescript
@Input() user!: User;

// OnPush WON'T detect this:
this.user.name = "Bob"; // mutates same object

// OnPush WILL detect:
this.user = { ...this.user, name: "Bob" }; // new reference
\`\`\`

### Performance mental model

\`\`\`html
<!-- Runs every CD cycle on parent AND children -->
<p>{{ items.filter(i => i.active).map(i => i.name).join() }}</p>
\`\`\`

Move to computed property, pipe, or memoized getter.

### Zone.js

Angular patches async APIs (setTimeout, Promise, events) to know when to run CD. Signals + zoneless Angular (future) change this — OnPush still matters.`,
      whyUse: "- **Large apps** — 500 components, default CD can lag\n- **Presentational components** — OnPush + immutable inputs = fast\n- **Interview topic** — senior Angular expects CD explanation\n- **Debug ghost bugs** — UI not updating often OnPush + mutation",
      whenToUse: "**Default** for most leaf components while learning. **OnPush** for pure display components (cards, list items) receiving immutable @Input. **Signals** increasingly reduce CD overhead for local state.",
      steps: [
        { title: "Default CD", body: "Click button → Angular checks tree → updates {{ }} bindings." },
        { title: "Profile heavy template", body: "console.log in template method — see how often it runs." },
        { title: "Switch OnPush", body: "changeDetection: OnPush — mutation stops updating until new reference." },
        { title: "Immutable update", body: "Spread operator new object — OnPush detects change." },
        { title: "async pipe", body: "OnPush component with users$ | async — pipe triggers check." },
      ],
      example: `\`\`\`typescript
@Component({
  selector: "app-user-row",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<span>{{ user.name }}</span>\`,
})
export class UserRowComponent {
  @Input({ required: true }) user!: User;
}
\`\`\`

Parent must pass new user object reference when data changes.`,
      realWorld: "Large Angular dashboards enable OnPush on table rows, chart components, design system primitives — 10x fewer checks on big trees.",
      commonMistakes: `1. **Mutating @Input with OnPush** — UI stale; use immutable patterns
2. **Heavy template expressions** — runs every CD cycle
3. **OnPush everywhere without understanding** — confusing bugs for beginners
4. **Async data without async pipe or markForCheck** — OnPush won't update
5. **Calling markForCheck everywhere** — defeats purpose of OnPush`,
      tryIt: `Explain why OnPush component won't update when parent mutates array with .push() but will update when parent assigns new array.`,
      quiz: quiz5([
        q("Default CD runs when…", ["Never", "Async events trigger zone", "Only manual", "CSS changes"], 1),
        q("OnPush detects @Input when…", ["Reference changes", "Always on timer", "Never", "HTTP only"], 0),
        q("Mutating input object with OnPush…", ["Always updates UI", "May NOT update UI", "Deletes app", "Runs tests"], 1),
      ]),
    }
  ),

  "testing-angular": deep(
    42,
    "Angular ships with Jasmine + Karma (or Jest) for unit testing components and services. This lesson teaches TestBed, mocking services, and testing components in isolation.",
    [
      "Configure TestBed for component testing",
      "Mock services with jasmine.createSpyObj",
      "Query DOM with fixture.debugElement",
      "Test component class logic without full e2e",
    ],
    {
      whatIs: `### Testing pyramid for Angular

\`\`\`
        /  e2e (few)  \\        Playwright/Cypress — full browser
       / unit (many) \\        TestBed — components + services
\`\`\`

### Component test setup

\`\`\`typescript
describe("UserListComponent", () => {
  let fixture: ComponentFixture<UserListComponent>;
  let component: UserListComponent;
  let mockApi: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    mockApi = jasmine.createSpyObj("UserService", ["getUsers"]);
    mockApi.getUsers.and.returnValue(of([{ id: 1, name: "Alice" }]));

    await TestBed.configureTestingModule({
      imports: [UserListComponent], // standalone
      providers: [{ provide: UserService, useValue: mockApi }],
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // trigger initial CD
  });

  it("should list users", () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain("Alice");
  });
});
\`\`\`

### What TestBed does

Creates isolated Angular module environment — real component, mocked dependencies, no full app bootstrap.

### Service testing (simpler)

\`\`\`typescript
it("getUsers calls HTTP", () => {
  const http = TestBed.inject(HttpTestingController);
  service.getUsers().subscribe();
  const req = http.expectOne("/api/users");
  req.flush([{ id: 1, name: "Bob" }]);
});
\`\`\`

Use **HttpTestingController** — no real network.

### CLI

\`\`\`bash
ng test          # Karma/Jasmine watch mode
ng test --watch=false  # CI single run
\`\`\``,
      whyUse: "- **Confidence** — refactor without breaking UI\n- **CI requirement** — ng test in pipeline before deploy\n- **Mock dependencies** — test component without real API\n- **Hiring** — Angular roles expect TestBed familiarity",
      whenToUse: "**Unit test** every service and complex component. **e2e** critical user flows (login, checkout). **Don't** e2e everything — slow and flaky.",
      steps: [
        { title: "TestBed.configureTestingModule", body: "Import standalone component, provide mocks." },
        { title: "createComponent", body: "fixture = TestBed.createComponent(MyComponent)." },
        { title: "detectChanges", body: "fixture.detectChanges() — run change detection for initial render." },
        { title: "Query DOM", body: "fixture.nativeElement or debugElement.query(By.css('button'))." },
        { title: "ng test", body: "Run CLI — green tests before PR merge." },
      ],
      example: `\`\`\`typescript
it("click increments", () => {
  const btn = fixture.nativeElement.querySelector("button");
  btn.click();
  fixture.detectChanges();
  expect(component.count).toBe(1);
});
\`\`\`

Simulate user click, detectChanges, assert state.`,
      realWorld: "Enterprise Angular CI: ng test --watch=false && ng build --configuration production on every PR. Google-scale apps have thousands of component specs.",
      commonMistakes: `1. **No detectChanges after action** — DOM stale in test
2. **Real HTTP in unit tests** — use HttpTestingController
3. **Testing implementation details** — test user-visible behavior
4. **Huge e2e suite only** — slow feedback loop
5. **Not mocking services** — tests depend on backend running`,
      tryIt: `Write pseudocode TestBed setup for a component that injects ApiService and displays users from getUsers().`,
      quiz: quiz5([
        q("TestBed creates…", ["Real production app", "Isolated test environment", "CSS file", "Git repo"], 1),
        q("fixture.detectChanges()…", ["Deletes component", "Runs change detection", "Deploys app", "Runs e2e"], 1),
        q("Mock HTTP with…", ["HttpTestingController", "ng serve", "routerLink", "ngModel"], 0),
      ]),
    }
  ),
};
