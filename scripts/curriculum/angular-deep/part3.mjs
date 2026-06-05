import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Angular directives, HTTP, RxJS, lifecycle */
export const ANGULAR_PART3 = {
  "structural-directives": deep(
    42,
    "Structural directives change the DOM layout — *ngIf adds or removes elements, *ngFor loops collections. This lesson teaches the three core directives every Angular developer uses daily.",
    [
      "Show and hide UI with *ngIf and else templates",
      "Render lists with *ngFor and trackBy",
      "Use ngSwitch for multiple discrete states",
      "Import CommonModule in standalone components",
    ],
    {
      whatIs: `### Structural vs attribute directives

**Structural directives** change **which elements exist** in the DOM.
**Attribute directives** change **how elements look or behave** (NgClass — different lesson).

Angular rewrites structural directive syntax:

\`\`\`html
<p *ngIf="isLoggedIn">Welcome back!</p>
\`\`\`

Becomes roughly:

\`\`\`html
<ng-template [ngIf]="isLoggedIn">
  <p>Welcome back!</p>
</ng-template>
\`\`\`

The \`*\` is syntactic sugar.

### *ngIf — conditional DOM

\`\`\`html
<p *ngIf="user; else guest">Hello, {{ user.name }}</p>
<ng-template #guest><p>Please log in</p></ng-template>
\`\`\`

| isLoggedIn | DOM result |
|------------|------------|
| true | <p> exists |
| false | <p> removed entirely (not just hidden) |

**[hidden]="!show"** keeps element in DOM with CSS display:none — different from *ngIf.

### *ngFor — lists

\`\`\`html
<li *ngFor="let item of items; let i = index; trackBy: trackById">
  {{ i + 1 }}. {{ item.name }}
</li>
\`\`\`

\`\`\`typescript
trackById(_index: number, item: { id: number }) {
  return item.id;
}
\`\`\`

**trackBy** tells Angular how to identify items — prevents destroying/recreating every <li> when array reference changes but ids are same.

### *ngSwitch

\`\`\`html
<div [ngSwitch]="status">
  <p *ngSwitchCase="'loading'">Loading…</p>
  <p *ngSwitchCase="'error'">Something failed</p>
  <p *ngSwitchDefault>Ready</p>
</div>
\`\`\`

Cleaner than chained *ngIf for 3+ discrete states.`,
      whyUse: "- **Conditional UI** — auth gates, empty states, loading spinners\n- **Lists** — products, users, nav items — every app has collections\n- **Performance** — trackBy on large lists avoids DOM thrashing\n- **Readable templates** — *ngIf clearer than manual createElement",
      whenToUse: "**ngIf** when element should not exist (unauthorized content, empty cart message). **ngFor** for any list. **ngSwitch** for status enums (loading | error | success). Import **CommonModule** in standalone components.",
      steps: [
        { title: "Import CommonModule", body: "standalone: true, imports: [CommonModule] — provides NgIf, NgFor, NgSwitch." },
        { title: "*ngIf basic", body: "Toggle boolean in component — element appears/disappears from DOM." },
        { title: "else template", body: "*ngIf='items.length; else empty' with ng-template #empty." },
        { title: "*ngFor loop", body: "let item of items — display property in template." },
        { title: "Add trackBy", body: "Pass function returning unique id — inspect DOM when list updates." },
      ],
      example: `\`\`\`typescript
@Component({
  standalone: true,
  imports: [CommonModule],
  template: \`
    <ul>
      <li *ngFor="let skill of skills; trackBy: trackBySkill">{{ skill }}</li>
    </ul>
    <p *ngIf="skills.length === 0">Add your first skill</p>
  \`,
})
export class SkillsComponent {
  skills = ["HTML", "CSS", "Angular"];

  trackBySkill(_i: number, skill: string) {
    return skill;
  }
}
\`\`\``,
      realWorld: "E-commerce product grids, admin user tables, permission-based nav — *ngFor and *ngIf are in virtually every Angular template.",
      commonMistakes: `1. **ngIf vs hidden** — ngIf removes from DOM; hidden keeps it (screen readers, performance differ)
2. **No trackBy on 100+ items** — entire list re-renders on small data change
3. **ngFor without 'let'** — syntax *ngFor="item of items" is wrong; need let item
4. **Mutating array in place without signal/change detection** — sometimes need new array reference
5. **Logic in *ngFor template** — filter in component, not *ngFor="let x of items.filter(...)" every CD cycle`,
      tryIt: `Build skills array. Show list with *ngFor. Add *ngIf empty state. Toggle skills to [] and back. Add trackBy function.`,
      quiz: quiz5([
        q("*ngIf when false…", ["Hides with CSS", "Removes element from DOM", "Fetches HTTP", "Routes away"], 1),
        q("*ngFor correct syntax…", ["*ngFor='item of items'", "*ngFor='let item of items'", "*loop='items'", "*each items"], 1),
        q("trackBy improves…", ["Git commits", "List re-render performance", "SQL queries", "Routing"], 1),
      ]),
    }
  ),

  "http-client": deep(
    44,
    "HttpClient is Angular's built-in HTTP API — typed GET/POST, Observables, and interceptors. This lesson teaches the service-layer pattern every Angular app uses for server communication.",
    [
      "Inject HttpClient in a service, not a component",
      "Make typed GET and POST requests",
      "Return Observable and subscribe or use async pipe",
      "Register provideHttpClient() in app config",
    ],
    {
      whatIs: `### HttpClient basics

\`\`\`typescript
@Injectable({ providedIn: "root" })
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get<User[]>("/api/users");
  }

  createUser(user: CreateUserDto) {
    return this.http.post<User>("/api/users", user);
  }
}
\`\`\`

**Returns Observable** — request executes when something subscribes (or async pipe subscribes).

### App setup (standalone)

\`\`\`typescript
// app.config.ts
export const appConfig = {
  providers: [provideHttpClient()],
};
\`\`\`

### Component consumption

\`\`\`typescript
@Component({
  template: \`
    <ul>
      <li *ngFor="let u of users$ | async">{{ u.name }}</li>
    </ul>
  \`,
})
export class UserListComponent {
  users$ = this.userService.getUsers();
  constructor(private userService: UserService) {}
}
\`\`\`

**async pipe** subscribes, displays data, unsubscribes on destroy — preferred over manual subscribe in templates.

### Typed responses

\`\`\`typescript
interface User { id: number; name: string; }
this.http.get<User[]>("/api/users"); // Observable<User[]>
\`\`\`

Generics catch typos at compile time.

### Error handling

\`\`\`typescript
import { catchError, of } from "rxjs";

getUsers() {
  return this.http.get<User[]>("/api/users").pipe(
    catchError(err => {
      console.error(err);
      return of([]); // fallback empty array
    }),
  );
}
\`\`\``,
      whyUse: "- **Centralized API layer** — one UserService, many components\n- **Typed contracts** — User interface matches backend\n- **Observable integration** — pipes with RxJS operators\n- **Interceptors** — auth headers globally (next lesson)",
      whenToUse: "**Always** put HttpClient in services. **async pipe** in templates for display. **subscribe in component** when you need side effects (navigate after POST). Never fetch in templates.",
      steps: [
        { title: "provideHttpClient", body: "Add to app.config.ts providers — required once per app." },
        { title: "ApiService", body: "ng g s api — inject HttpClient in service constructor." },
        { title: "Typed GET", body: "http.get<User[]>('/api/users') — define User interface." },
        { title: "async pipe", body: "users$ | async in template — no manual subscribe." },
        { title: "catchError", body: "pipe(catchError(...)) — don't let HTTP errors crash app silently." },
      ],
      example: `\`\`\`typescript
// POST then navigate
onSave() {
  this.api.createUser(this.form.value).subscribe({
    next: user => this.router.navigate(["/users", user.id]),
    error: err => this.errorMsg = "Save failed",
  });
}
\`\`\`

Use object form of subscribe for next/error handlers — clearer than two arguments.`,
      realWorld: "Every Angular SPA talks to REST APIs via HttpClient — internal microservices, Firebase wrappers, GraphQL via HttpClient POST. NestJS backends pair naturally with Angular frontends.",
      commonMistakes: `1. **HttpClient in component** — untestable, duplicated across components
2. **Forgetting to subscribe** — Observable lazy; no subscribe = no HTTP request
3. **Double subscribe** — async pipe + manual subscribe on same Observable wastes requests; use shareReplay if needed
4. **No error handling** — unhandled errors break UI silently
5. **Hardcoded URLs** — use environment.apiUrl for dev vs prod`,
      tryIt: `Sketch UserService with getUsers() returning Observable. Template uses users$ | async. Add catchError returning empty array.`,
      quiz: quiz5([
        q("HttpClient returns…", ["Promise only", "Observable", "DOM element", "string always"], 1),
        q("HTTP calls belong in…", ["Component template", "Injectable service", "CSS file", "angular.json"], 1),
        q("provideHttpClient() goes in…", ["Component template", "App config providers", "index.html", "Git"], 1),
      ]),
    }
  ),

  "rxjs-observables": deep(
    46,
    "Angular is built on RxJS Observables — async streams for HTTP, forms, and router events. This lesson explains Observable vs Promise, subscribe/unsubscribe, and the async pipe.",
    [
      "Contrast Observable (many values over time) vs Promise (one value)",
      "Subscribe to Observables and clean up in ngOnDestroy",
      "Use async pipe in templates for automatic subscription",
      "Explain when Observables execute (on subscribe)",
    ],
    {
      whatIs: `### Observable = stream over time

\`\`\`
Promise:  --------| (one value, then done)
Observable: --a--b--c--| (zero or many values over time)
\`\`\`

\`\`\`typescript
import { Observable, of, interval } from "rxjs";

const users$ = this.http.get<User[]>("/api/users"); // cold Observable
users$.subscribe(users => console.log(users));

const ticks$ = interval(1000); // emits 0, 1, 2… every second
\`\`\`

**$ suffix** — convention for Observable variables (users$, route$).

### Cold vs hot

**Cold** (HttpClient): each subscriber triggers **new HTTP request**.
**Hot** (shared subject): subscribers share same stream.

### Subscribe lifecycle

\`\`\`typescript
export class SearchComponent implements OnInit, OnDestroy {
  private sub?: Subscription;

  ngOnInit() {
    this.sub = this.route.paramMap.subscribe(params => {
      this.id = params.get("id");
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
\`\`\`

### async pipe (preferred in templates)

\`\`\`html
<p *ngIf="user$ | async as user">{{ user.name }}</p>
\`\`\`

Subscribes on init, unsubscribes on destroy — no memory leak.

### Observable vs Promise

| | Observable | Promise |
|---|------------|---------|
| Values | 0, 1, or many | Exactly 1 |
| Lazy | Waits for subscribe | Runs immediately |
| Cancel | unsubscribe() | not really |
| Angular HTTP | Yes | fetch() alternative |

Angular chose Observables because **streams** model HTTP, keystrokes, WebSockets naturally.`,
      whyUse: "- **HttpClient** returns Observable\n- **Router.events**, **FormControl.valueChanges** are Observables\n- **Operators** (map, switchMap) compose async logic\n- **Senior Angular** requires RxJS fluency",
      whenToUse: "**async pipe** for template display. **subscribe in component** for side effects (navigate, show toast). **operators in service** for transforming streams. **signals** for sync UI state (different tool).",
      steps: [
        { title: "Observable mental model", body: "Stream that can emit multiple values — not just one like Promise." },
        { title: "Subscribe", body: "obs$.subscribe(data => ...) — execution starts here for cold Observables." },
        { title: "Unsubscribe", body: "ngOnDestroy + subscription.unsubscribe() — prevent memory leaks." },
        { title: "async pipe", body: "users$ | async — Angular manages subscription lifecycle." },
        { title: "HttpClient tie-in", body: "getUsers() returns Observable — no request until subscribe or async pipe." },
      ],
      example: `\`\`\`typescript
// Component with both patterns
users$ = this.api.getUsers(); // template: users$ | async

ngOnInit() {
  // Side effect — manual subscribe OK
  this.api.saveLog("page-view").subscribe();
}
\`\`\`

Rule: **display data** → async pipe. **fire-and-forget side effect** → subscribe with care.`,
      realWorld: "Search-as-you-type (valueChanges + switchMap), paginated lists, WebSocket dashboards, polling — all Observable patterns in production Angular.",
      commonMistakes: `1. **Memory leaks** — subscribe without unsubscribe in long-lived components
2. **Nested subscribe** — subscribe inside subscribe; use switchMap/mergeMap instead
3. **Forgetting Observables are lazy** — defining getUsers() doesn't fetch; subscribing does
4. **async pipe + manual subscribe** on same stream — double HTTP requests for cold Observables
5. **Replacing all RxJS with signals** — HTTP and event streams stay Observable`,
      tryIt: `Explain aloud: why users$ | async is safer than subscribe in ngOnInit for a user list. When would manual subscribe be correct?`,
      quiz: quiz5([
        q("Observable can emit…", ["Only one value ever", "Multiple values over time", "Only CSS", "Only routes"], 1),
        q("HttpClient Observable executes when…", ["File saved", "Something subscribes", "CSS loads", "Route defined"], 1),
        q("async pipe automatically…", ["Subscribes and unsubscribes", "Deletes component", "Runs SQL", "Styles CSS"], 0),
      ]),
    }
  ),

  "lifecycle-hooks": deep(
    40,
    "Lifecycle hooks let you run code at specific moments — ngOnInit for setup, ngOnDestroy for cleanup, ngOnChanges when inputs change. This lesson maps when to use each hook.",
    [
      "Use ngOnInit for initialization logic (not constructor)",
      "Clean up subscriptions in ngOnDestroy",
      "React to @Input changes with ngOnChanges",
      "Know hook order: OnChanges → OnInit → AfterViewInit → OnDestroy",
    ],
    {
      whatIs: `### Component lifecycle

\`\`\`
create → ngOnChanges → ngOnInit → ngDoCheck →
ngAfterContentInit → ngAfterContentChecked →
ngAfterViewInit → ngAfterViewChecked →
(updates repeat) → ngOnDestroy
\`\`\`

You use **4 hooks** for 95% of real work:

| Hook | When | Use for |
|------|------|---------|
| **ngOnChanges** | @Input() values change | React to new input data |
| **ngOnInit** | After first ngOnChanges | Fetch data, setup |
| **ngAfterViewInit** | View + child views ready | DOM access via ViewChild |
| **ngOnDestroy** | Before destroy | Unsubscribe, timers |

### ngOnInit — setup

\`\`\`typescript
export class UserComponent implements OnInit {
  constructor(private api: UserService) {} // DI only — keep thin

  ngOnInit() {
    this.users$ = this.api.getUsers(); // fetch here, not constructor
  }
}
\`\`\`

**Constructor** — dependency injection only. **ngOnInit** — initialization (inputs are set).

### ngOnDestroy — cleanup

\`\`\`typescript
private destroy$ = new Subject<void>();

ngOnInit() {
  this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe(...);
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
\`\`\`

**takeUntil(destroy$)** — modern pattern vs manual Subscription.

### ngOnChanges — input changes

\`\`\`typescript
@Input() userId!: string;

ngOnChanges(changes: SimpleChanges) {
  if (changes["userId"]) {
    this.loadUser(this.userId);
  }
}
\`\`\`

Fires before ngOnInit on first change too.`,
      whyUse: "- **Correct timing** — fetch when inputs ready, not too early\n- **Prevent leaks** — unsubscribe timers, sockets, subscriptions\n- **React to parent** — reload when @Input id changes\n- **DOM access** — ViewChild valid after ngAfterViewInit",
      whenToUse: "**ngOnInit** default for setup. **ngOnDestroy** whenever you subscribe manually. **ngOnChanges** when @Input drives data load. **ngAfterViewInit** for chart libraries needing DOM element.",
      steps: [
        { title: "Thin constructor", body: "Only inject dependencies — no HTTP in constructor." },
        { title: "ngOnInit fetch", body: "Load data, set up Observables, initialize state." },
        { title: "ngOnDestroy cleanup", body: "unsubscribe or takeUntil pattern — mandatory for manual subs." },
        { title: "ngOnChanges", body: "Log SimpleChanges when @Input updates — reload dependent data." },
        { title: "AfterViewInit", body: "ViewChild element available — init third-party DOM library." },
      ],
      example: `\`\`\`typescript
@Component({...})
export class ProfileComponent implements OnInit, OnDestroy {
  @Input({ required: true }) userId!: string;
  user$?: Observable<User>;
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.load();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes["userId"] && !changes["userId"].firstChange) {
      this.load();
    }
  }

  load() {
    this.user$ = this.api.getUser(this.userId);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
\`\`\``,
      realWorld: "Every component that subscribes to route params, polls APIs, or wraps chart/map libraries uses these hooks — code review will flag missing ngOnDestroy.",
      commonMistakes: `1. **HTTP in constructor** — @Input not set yet; use ngOnInit
2. **No ngOnDestroy** — memory leaks in SPAs users keep open for hours
3. **Heavy work in ngDoCheck** — runs very often; avoid
4. **ViewChild in ngOnInit** — undefined until ngAfterViewInit
5. **Implementing every hook** — only implement interfaces you actually use`,
      tryIt: `List what you'd put in ngOnInit vs ngOnDestroy for a component subscribing to route.paramMap. Why not constructor?`,
      quiz: quiz5([
        q("Fetch API data in…", ["constructor", "ngOnInit", "ngOnDestroy", "template"], 1),
        q("Unsubscribe in…", ["ngOnInit", "ngOnDestroy", "constructor", "CSS"], 1),
        q("ngOnChanges fires when…", ["@Input value changes", "Only on destroy", "CSS loads", "npm install"], 0),
      ]),
    }
  ),
};
