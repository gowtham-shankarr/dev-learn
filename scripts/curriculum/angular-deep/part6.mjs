import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** Angular schematics, guards, lazy load, interceptors, RxJS ops, NgRx, SSR, deploy */
export const ANGULAR_PART6 = {
  "angular-schematics": deep(
    34,
    "Schematics are Angular CLI's code generation engine — every ng generate command runs a schematic that creates files and updates your project consistently.",
    [
      "Explain what schematics are vs manual copy-paste",
      "Use ng generate with flags (--standalone, --skip-tests)",
      "Run library schematics (ng add @angular/material)",
      "Inspect generated files and config changes",
    ],
    {
      whatIs: `### Schematic = template + rules + logic

When you run:

\`\`\`bash
ng generate component user-card --standalone --inline-template --skip-tests
\`\`\`

The CLI runs the **component schematic** which:
1. Creates \`user-card.component.ts\` (and maybe html/scss)
2. May update nearby files
3. Applies naming conventions (prefix, path)

\`\`\`bash
ng add @angular/material   # runs Material setup schematic
ng generate @angular/material:table  # Material table schematic
\`\`\`

Libraries ship **schematic collections** — not just Angular core.

### Why not copy-paste?

Copying old component misses:
- Correct selector prefix (app vs lib prefix)
- spec.ts file
- Updated barrel exports
- Project-specific lint rules

### Custom schematics

Enterprises publish \`@company/ng-schematics\` for standard page layouts, auth guards, API services.`,
      whyUse: "- **Consistency** — same file structure across 50 developers\n- **Speed** — seconds vs manual setup\n- **Library setup** — ng add configures angular.json, styles, providers\n- **Migrations** — ng update runs migration schematics between versions",
      whenToUse: "**Always ng generate** for components, services, pipes, directives. **ng add** when adopting Material, NgRx, SSR.",
      steps: [
        { title: "ng g c with flags", body: "--standalone --inline-style --change-detection=OnPush." },
        { title: "ng g s / ng g p", body: "Service and pipe schematics add providedIn or standalone." },
        { title: "ng add library", body: "Material, Tailwind, SSR — automated setup." },
        { title: "Dry run", body: "ng g c hero --dry-run — preview without writing files." },
        { title: "Read output", body: "Verify CREATE lines — learn what schematic touched." },
      ],
      example: `\`\`\`bash
ng generate component shared/loading-spinner \\
  --standalone \\
  --inline-template \\
  --export \\
  --change-detection=OnPush
\`\`\`

\`--export\` adds to barrel for library projects.`,
      realWorld: "Nx monorepos, Angular Material adoption, company-internal generators — all schematics under the hood.",
      commonMistakes: `1. **Copy-paste components** — drift from team conventions
2. **Wrong schematic collection** — ng g @scope/pkg:name syntax
3. **Skipping --dry-run** on unfamiliar schematic
4. **Manual angular.json edits** — ng add safer for integrations
5. **Ignoring migration schematics** — ng update can break if skipped`,
      tryIt: `Run ng generate component --help. List 3 flags you'd use for a presentational standalone card.`,
      quiz: quiz5([
        q("Schematics are…", ["CSS frameworks", "Code generators with rules", "Databases", "Git hooks"], 1),
        q("ng generate uses…", ["Manual paste", "Schematics", "SQL", "Webpack only"], 1),
        q("ng add @angular/material…", ["Deletes app", "Runs setup schematic", "Only CSS", "Git push"], 1),
      ]),
    }
  ),

  "route-guards": deep(
    38,
    "Route guards control whether navigation is allowed — protect admin routes, confirm unsaved changes, and preload data before a view renders.",
    [
      "Implement CanActivateFn for auth checks",
      "Use CanDeactivate for unsaved form warnings",
      "Return boolean, UrlTree, or Observable",
      "Register guards in route config",
    ],
    {
      whatIs: `### Guard types

| Guard | Question it answers |
|-------|---------------------|
| **canActivate** | Can user enter this route? |
| **canDeactivate** | Can user leave? (unsaved data) |
| **canMatch** | Should this route config match URL? |
| **resolve** | Pre-fetch data before component loads |

### Functional guard (modern)

\`\`\`typescript
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn()) return true;
  return router.createUrlTree(["/login"]);
};
\`\`\`

\`\`\`typescript
{ path: "admin", canActivate: [authGuard], component: AdminComponent }
\`\`\`

Return \`false\` blocks navigation. **UrlTree** redirects to login.

### CanDeactivate example

\`\`\`typescript
export const unsavedGuard: CanDeactivateFn<EditComponent> = (component) => {
  if (!component.isDirty) return true;
  return confirm("Discard unsaved changes?");
};
\`\`\`

### Async guards

Return \`Observable<boolean>\` or \`Promise<boolean>\` when checking server-side permissions.`,
      whyUse: "- **Security** — don't render admin UI before auth check\n- **UX** — warn before losing form data\n- **Data** — resolve user profile before showing page\n- **Interview staple** — senior Angular explains guards clearly",
      whenToUse: "**canActivate** on /admin, /settings. **canDeactivate** on long forms. **resolve** for critical route data (less common with signals + resolver alternatives).",
      steps: [
        { title: "authGuard inject()", body: "inject(AuthService) in functional guard — no class needed." },
        { title: "UrlTree redirect", body: "return router.createUrlTree(['/login']) — cleaner than manual navigate." },
        { title: "Route config", body: "canActivate: [authGuard] on protected routes." },
        { title: "canDeactivate", body: "Component exposes isDirty — guard prompts user." },
        { title: "Test guard", body: "Unit test with TestBed.runInInjectionContext." },
      ],
      example: `\`\`\`typescript
export const roleGuard = (role: string): CanActivateFn => () => {
  const auth = inject(AuthService);
  return auth.hasRole(role) || inject(Router).createUrlTree(["/forbidden"]);
};

{ path: "reports", canActivate: [roleGuard("admin")], component: ReportsComponent }
\`\`\``,
      realWorld: "Banking apps: authGuard + MFA check. SaaS: canDeactivate on document editor. Enterprise: role-based route trees.",
      commonMistakes: `1. **Auth check only in component** — route already loaded, flash of forbidden UI
2. **Guard as component method** — must be CanActivateFn / injectable
3. **Forgetting UrlTree** — manual router.navigate in guard races navigation
4. **Async guard not returning Observable** — navigation hangs
5. **Guard on every route** — parent canActivate protects children`,
      tryIt: `Sketch authGuard returning UrlTree to /login when !isLoggedIn. Which routes need it?`,
      quiz: quiz5([
        q("CanActivate checks…", ["CSS validity", "If user can enter route", "npm version", "Pipe purity"], 1),
        q("CanDeactivate used for…", ["Login page", "Unsaved changes warning", "Currency format", "HTTP GET"], 1),
        q("Redirect in guard via…", ["alert()", "UrlTree from createUrlTree", "innerHTML", "ngModel"], 1),
      ]),
    }
  ),

  "lazy-loading": deep(
    36,
    "Lazy loading splits your app into chunks loaded on demand — users download admin code only when they visit /admin, shrinking initial bundle size.",
    [
      "Configure loadChildren or loadComponent for lazy routes",
      "Explain bundle splitting benefits",
      "Identify features worth lazy loading",
      "Measure bundle size with ng build --stats-json",
    ],
    {
      whatIs: `### Eager vs lazy

**Eager** — all code in initial bundle (slow first load).
**Lazy** — route visited → chunk downloaded → component shown.

\`\`\`typescript
// Standalone lazy component (modern)
{
  path: "admin",
  loadComponent: () =>
    import("./admin/admin-dashboard.component").then(m => m.AdminDashboardComponent),
}

// Lazy route file
{
  path: "reports",
  loadChildren: () =>
    import("./reports/reports.routes").then(m => m.REPORTS_ROUTES),
}
\`\`\`

\`reports.routes.ts\` exports child Routes array — feature isolated.

### Bundle impact

\`\`\`
Initial: home + shell     ~200kb
Lazy admin chunk          +150kb (only if user visits /admin)
\`\`\`

### When to lazy load

| Lazy load | Eager load |
|-----------|------------|
| Admin, reports, settings | Home, login, core shell |
| Rarely used features | Critical path |
| Large chart libraries | Small shared components |`,
      whyUse: "- **Faster first paint** — mobile users on slow networks\n- **Code splitting** — webpack/esbuild automatic chunks\n- **roadmap.sh requirement** — standard senior topic\n- **Scale** — 200-route apps impossible as single bundle",
      whenToUse: "**Lazy** feature areas with own routes. **Don't lazy** tiny pages — chunk overhead not worth it.",
      steps: [
        { title: "loadComponent", body: "Single standalone component lazy import." },
        { title: "loadChildren + routes file", body: "Feature folder with reports.routes.ts." },
        { title: "ng build", body: "Inspect dist/ — separate chunk files per lazy route." },
        { title: "Preloading", body: "withPreloading(PreloadAllModules) — optional background load." },
        { title: "Measure", body: "ng build --stats-json — webpack-bundle-analyzer." },
      ],
      example: `\`\`\`typescript
// app.routes.ts
export const routes: Routes = [
  { path: "", component: HomeComponent },
  {
    path: "admin",
    loadChildren: () => import("./admin/admin.routes").then(m => m.ADMIN_ROUTES),
  },
];
\`\`\``,
      realWorld: "Large ERP Angular apps — finance module lazy, HR module lazy — initial login stays fast.",
      commonMistakes: `1. **Everything eager** — 5MB initial bundle
2. **Lazy loading tiny page** — extra HTTP round trip not worth it
3. **Importing lazy module eagerly elsewhere** — defeats splitting
4. **Wrong path in import()** — build error or empty chunk
5. **No loading indicator** — user waits on slow network with blank outlet`,
      tryIt: `List 3 features you'd lazy load vs keep eager in a dashboard app.`,
      quiz: quiz5([
        q("Lazy loading loads code…", ["On app bootstrap always", "When route is first visited", "Never", "From CSS"], 1),
        q("Modern standalone lazy uses…", ["loadComponent", "href", "ngModel", "NgClass"], 0),
        q("Main benefit…", ["Smaller initial bundle", "More CSS", "Faster Git", "SQL caching"], 0),
      ]),
    }
  ),

  "http-interceptors": deep(
    36,
    "HTTP interceptors sit in the middle of every HttpClient request — attach auth tokens, log errors, and show global loading spinners in one place.",
    [
      "Create HttpInterceptorFn functional interceptor",
      "Clone request to add Authorization header",
      "Register with provideHttpClient(withInterceptors([...]))",
      "Handle errors globally with catchError in interceptor",
    ],
    {
      whatIs: `### Interceptor chain

\`\`\`
Component → HttpClient → Interceptor 1 → Interceptor 2 → Browser fetch → Server
                              ↓
                         clone req + headers
\`\`\`

\`\`\`typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem("token");
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: \`Bearer \${token}\` },
    });
  }
  return next(req);
};

export const appConfig = {
  providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
\`\`\`

**req.clone()** — requests are immutable; never mutate original.

### Error interceptor

\`\`\`typescript
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError(err => {
      if (err.status === 401) inject(Router).navigate(["/login"]);
      return throwError(() => err);
    }),
  );
};
\`\`\`

### Use cases

- Auth Bearer token
- API base URL prefix
- Global loading spinner (finalize operator)
- Request ID logging
- Retry on 503`,
      whyUse: "DRY — without interceptor every service repeats headers. Central 401 → logout. Consistent error toasts.",
      whenToUse: "**Any app with auth API**. **Logging** in production. **Loading UI** for all HTTP. Order interceptors: auth → logging → error.",
      steps: [
        { title: "HttpInterceptorFn", body: "Functional style — inject() inside, return next(req)." },
        { title: "req.clone", body: "setHeaders, setParams — immutable pattern." },
        { title: "withInterceptors", body: "provideHttpClient(withInterceptors([authInterceptor]))." },
        { title: "RxJS in interceptor", body: "next(req).pipe(catchError, finalize)." },
        { title: "Test", body: "HttpClientTestingModule — expect one request with header." },
      ],
      example: `\`\`\`typescript
export const apiPrefixInterceptor: HttpInterceptorFn = (req, next) => {
  const apiReq = req.clone({ url: \`/api/\${req.url}\` });
  return next(apiReq);
};
\`\`\`

Services call \`http.get('users')\` → actual URL \`/api/users\`.`,
      realWorld: "Every JWT SPA — auth interceptor. Enterprise — correlation IDs on every request for distributed tracing.",
      commonMistakes: `1. **Mutating req directly** — ignored; must clone
2. **Forgetting return next(req)** — request hangs
3. **Interceptor in every service** — defeats purpose
4. **Infinite loop** — interceptor calling same HttpClient for token refresh without skip
5. **Storing tokens in interceptor only** — still XSS risk with localStorage`,
      tryIt: `List 3 things you'd handle globally in an interceptor vs in individual services.`,
      quiz: quiz5([
        q("Interceptor runs…", ["Once per app lifetime", "On every HttpClient request", "Only on POST", "Never"], 1),
        q("Modify request via…", ["req.url = x", "req.clone()", "innerHTML", "ngModel"], 1),
        q("Register with…", ["provideHttpClient(withInterceptors(...))", "ngModel", "NgFor", "bootstrapModule"], 0),
      ]),
    }
  ),

  "rxjs-operators": deep(
    40,
    "RxJS operators transform Observable streams — map, filter, switchMap, debounceTime, and catchError compose async logic declaratively in Angular apps.",
    [
      "Chain operators with .pipe()",
      "Use switchMap for nested HTTP (search-as-you-type)",
      "Debounce user input with debounceTime",
      "Handle errors with catchError",
    ],
    {
      whatIs: `### pipe() chains operators

\`\`\`typescript
this.searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  filter(q => q.length >= 2),
  switchMap(query => this.api.search(query)),
  catchError(() => of([])),
).subscribe(results => this.results = results);
\`\`\`

Each operator returns new Observable — original unchanged.

### Essential operators

| Operator | Purpose |
|----------|---------|
| map | Transform each value |
| filter | Keep matching values |
| debounceTime | Wait for pause (search input) |
| distinctUntilChanged | Skip duplicate consecutive |
| switchMap | Switch to inner Observable, cancel previous |
| mergeMap | Concurrent inner Observables |
| catchError | Recover from error |
| tap | Side effect (logging) |
| finalize | Run on complete or error |

### switchMap for HTTP search

\`\`\`
User types "a" → HTTP 1 starts
User types "ab" → HTTP 1 CANCELLED, HTTP 2 starts
\`\`\`

Nested subscribe would fire all requests — race conditions.

### mergeMap vs switchMap

**switchMap** — latest wins (search).
**mergeMap** — all run parallel (save multiple items).`,
      whyUse: "Angular HttpClient, forms, router all Observable-based. Operators avoid callback hell and nested subscribes.",
      whenToUse: "**debounceTime + switchMap** search. **catchError** API fallbacks. **map** transform DTO. **takeUntilDestroyed** cleanup.",
      steps: [
        { title: "map + filter", body: "users$.pipe(map(u => u.name), filter(n => n.startsWith('A')))." },
        { title: "debounceTime", body: "300ms pause on keyup before search fires." },
        { title: "switchMap", body: "Replace inner HTTP when new term arrives." },
        { title: "catchError", body: "return of([]) — UI shows empty not crash." },
        { title: "Avoid nested subscribe", body: "Replace with switchMap/mergeMap/exhaustMap." },
      ],
      example: `\`\`\`typescript
getUserPosts(userId$: Observable<string>) {
  return userId$.pipe(
    switchMap(id => this.http.get<Post[]>(\`/api/users/\${id}/posts\`)),
    catchError(() => of([])),
  );
}
\`\`\``,
      realWorld: "Autocomplete, typeahead, infinite scroll, retry with backoff — operators in every mature Angular codebase.",
      commonMistakes: `1. **Nested subscribe** — subscribe inside subscribe
2. **mergeMap for search** — old responses overwrite new — use switchMap
3. **No catchError** — broken stream stops UI updates
4. **Forgetting unsubscribe** — use async pipe or takeUntilDestroyed
5. **Over-piping** — extract complex pipe to service method`,
      tryIt: `Explain why switchMap beats nested subscribe for search-as-you-type.`,
      quiz: quiz5([
        q("Operators chain with…", [".then()", ".pipe()", ".map() only", ".css()"], 1),
        q("switchMap cancels…", ["All HTTP forever", "Previous inner Observable when new arrives", "CSS", "Routes"], 1),
        q("debounceTime useful for…", ["Search input delay", "CSS animation", "Route config", "NgModule"], 0),
      ]),
    }
  ),

  "ngrx-state-management": deep(
    40,
    "NgRx brings Redux-style predictable state to Angular — actions describe events, reducers update state, effects handle side effects, selectors query the store.",
    [
      "Explain action → reducer → store → selector flow",
      "Know when NgRx beats simple services",
      "Describe Effects for HTTP side effects",
      "Keep reducers pure (immutable updates)",
    ],
    {
      whatIs: `### Redux loop in Angular

\`\`\`
UI dispatches Action { type: '[Users] Load' }
        ↓
    Effect catches → HTTP GET → dispatches LoadSuccess
        ↓
    Reducer (pure) → new state in Store
        ↓
    Selector → component selects users$ from store
        ↓
    UI updates
\`\`\`

\`\`\`typescript
// Action
export const loadUsers = createAction("[Users] Load");

// Reducer
export const usersReducer = createReducer(
  initialState,
  on(loadUsersSuccess, (state, { users }) => ({ ...state, users })),
);

// Component
this.store.dispatch(loadUsers());
users$ = this.store.select(selectAllUsers);
\`\`\`

### When NgRx worth it

| Use NgRx | Use service + signals |
|----------|----------------------|
| 20+ components share cart | 2 components share user name |
| Time-travel debug needed | Simple CRUD app |
| Complex undo/history | Prototype / MVP |

### NGXS alternative

Similar goals, less boilerplate — roadmap.sh mentions both.`,
      whyUse: "- **Predictable** — state changes only via actions\n- **DevTools** — replay actions, debug production bugs\n- **Testability** — pure reducers easy to unit test\n- **Large teams** — single source of truth",
      whenToUse: "**Large SPA** with shared cart, permissions, notifications across modules. **Overkill** for todo app — use signals or BehaviorSubject service.",
      steps: [
        { title: "Actions", body: "createAction describes what happened — '[Cart] Add Item'." },
        { title: "Reducer", body: "Pure function — spread state, never mutate." },
        { title: "Effects", body: "loadUsers$ = createEffect(() => action$.pipe(...HttpClient...))." },
        { title: "Selectors", body: "createSelector memoized derived state." },
        { title: "dispatch + select", body: "Component dispatches actions, selects observables." },
      ],
      example: `\`\`\`typescript
// WRONG reducer — mutation
on(addItem, (state, { item }) => {
  state.items.push(item); // mutates!
  return state;
}),

// RIGHT
on(addItem, (state, { item }) => ({
  ...state,
  items: [...state.items, item],
})),
\`\`\``,
      realWorld: "Large e-commerce Angular apps — cart, checkout, inventory in NgRx. Google uses similar patterns internally at scale.",
      commonMistakes: `1. **NgRx for everything** — massive boilerplate on small apps
2. **Mutable reducer** — breaks time-travel, causes subtle bugs
3. **Storing router/UI fluff in store** — not all state belongs in NgRx
4. **Selecting entire store** — use feature selectors
5. **Effects doing UI** — effects for side effects, not toast directly (debate, but keep separation)`,
      tryIt: `When would you pick NgRx over AuthService + signal? Write two criteria.`,
      quiz: quiz5([
        q("NgRx based on…", ["jQuery", "Redux pattern", "CSS Grid", "HTML forms"], 1),
        q("Reducer must be…", ["Pure function returning new state", "Async only", "CSS class", "Route guard"], 0),
        q("Effects handle…", ["Side effects like HTTP", "Only CSS", "Template parsing", "Pipes only"], 0),
      ]),
    }
  ),

  "ssr-angular-universal": deep(
    38,
    "Server-side rendering (SSR) sends fully-formed HTML from the server before JavaScript loads — faster first paint and better SEO for public pages.",
    [
      "Contrast CSR (client-side) vs SSR",
      "Add SSR with ng add @angular/ssr",
      "Know hydration — browser attaches event listeners to server HTML",
      "Avoid browser-only APIs on server (window, document)",
    ],
    {
      whatIs: `### CSR vs SSR

**CSR (default Angular):**
\`\`\`
Browser → empty shell → download JS → render app → user sees content
\`\`\`

**SSR (@angular/ssr):**
\`\`\`
Browser → server renders HTML with content → user sees page → JS hydrates → interactive
\`\`\`

\`\`\`bash
ng add @angular/ssr
ng build
# dist/my-app/server/ + browser/
\`\`\`

Node server runs Angular on server for each request (or prerender static routes).

### Why SSR

| Benefit | Example |
|---------|---------|
| SEO | Google indexes product pages |
| First paint | User sees content before 2MB JS loads |
| Social previews | og:meta from server HTML |
| Slow devices | Readable content immediately |

### Hydration

Server HTML + client Angular **hydrates** — attaches listeners without full re-render if matching.

### Server safety

\`\`\`typescript
if (typeof window !== "undefined") {
  localStorage.getItem("token");
}
\`\`\`

Or use **PLATFORM_ID** + isPlatformBrowser inject.`,
      whyUse: "Marketing site, blog, e-commerce product pages need SEO. Authenticated dashboard often CSR-only is fine.",
      whenToUse: "**SSR** public indexable pages. **CSR** internal admin behind login. **Hybrid** — SSR shell + client-only dashboard routes.",
      steps: [
        { title: "ng add @angular/ssr", body: "CLI configures server.ts, angular.json." },
        { title: "Build output", body: "browser/ static + server/ Node entry." },
        { title: "Platform check", body: "Guard window/document/localStorage." },
        { title: "Deploy Node", body: "SSR needs server — not just static dist/ (unless prerender)." },
        { title: "Prerender", body: "Static paths at build time — blog posts." },
      ],
      example: `\`\`\`typescript
import { isPlatformBrowser } from "@angular/common";
import { PLATFORM_ID, inject } from "@angular/core";

export class ThemeService {
  private platformId = inject(PLATFORM_ID);

  getTheme() {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem("theme");
    }
    return "light"; // server default
  }
}
\`\`\``,
      realWorld: "Public Angular marketing sites, docs sites, storefronts. Admin dashboards behind auth often skip SSR complexity.",
      commonMistakes: `1. **window in constructor** — crashes on server
2. **SSR for pure admin app** — unnecessary ops cost
3. **Deploying browser-only build** — SSR needs server runtime
4. **Hydration mismatch** — server HTML ≠ client render — bugs
5. **localStorage for auth on SSR** — use cookies for universal access`,
      tryIt: `Which DevLearn pages benefit SSR vs CSR? List 2 each.`,
      quiz: quiz5([
        q("SSR renders HTML…", ["Only in browser after JS", "On server before client JS", "In CSS file", "In Git"], 1),
        q("@angular/ssr added via…", ["ng add @angular/ssr", "ngModel", "NgFor", "ng lint"], 0),
        q("window on server…", ["Always defined", "Not available — guard access", "Same as browser", "Required"], 1),
      ]),
    }
  ),

  "angular-deploy": deep(
    36,
    "Shipping Angular means production build, environment config, and hosting dist/ on Vercel, Netlify, or cloud — never ng serve in production.",
    [
      "Run ng build --configuration production",
      "Configure environment.ts for API URLs",
      "Deploy dist/my-app/browser to static host",
      "Set up CI: test → build → deploy",
    ],
    {
      whatIs: `### Production pipeline

\`\`\`bash
# 1. Test
ng test --watch=false --browsers=ChromeHeadless

# 2. Production build
ng build --configuration production

# 3. Output
dist/my-app/browser/   # static files for CSR
dist/my-app/server/    # if SSR enabled
\`\`\`

### Environment files

\`\`\`typescript
// environment.ts (dev)
export const environment = {
  production: false,
  apiUrl: "http://localhost:3000/api",
};

// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: "https://api.myapp.com",
};
\`\`\`

angular.json fileReplacements swap at build time.

### Static hosting (CSR)

**Vercel / Netlify / Firebase Hosting:**
- Build command: \`ng build --configuration production\`
- Output directory: \`dist/my-app/browser\`
- **SPA redirect:** all routes → index.html (else router 404 on refresh)

\`\`\`json
{ "rewrites": [{ "source": "**", "destination": "/index.html" }] }
\`\`\`

### base href

\`\`\`bash
ng build --base-href /my-app/
\`\`\`

Required if app not served from domain root.`,
      whyUse: "Users need live URL. Production build minifies, tree-shakes, hashes filenames for cache busting.",
      whenToUse: "After tests pass. Separate env per staging/production. CI automates on main branch merge.",
      steps: [
        { title: "Production build", body: "ng build --configuration production — verify dist/ size." },
        { title: "environment.prod.ts", body: "Production API URL — never localhost in prod." },
        { title: "SPA rewrite", body: "Configure host so /dashboard refresh works." },
        { title: "Vercel deploy", body: "Connect GitHub — auto deploy on push." },
        { title: "CI", body: "ng test && ng build in GitHub Actions." },
      ],
      example: `\`\`\`yaml
# GitHub Actions snippet
- run: npm ci
- run: ng test --watch=false --browsers=ChromeHeadlessCI
- run: ng build --configuration production
- uses: actions/upload-artifact@v4
  with:
    name: dist
    path: dist/my-app/browser
\`\`\``,
      realWorld: "Enterprise Angular: Azure Static Web Apps, AWS S3+CloudFront, internal Kubernetes for SSR Node pods.",
      commonMistakes: `1. **ng serve in production** — dev server, insecure, slow
2. **Wrong output folder** — deploy src/ not dist/
3. **Missing SPA rewrite** — 404 on route refresh
4. **localhost API in prod build** — fileReplacements misconfigured
5. **Wrong base href** — assets 404 on subdirectory deploy`,
      tryIt: `Write steps: local ng build → Vercel project settings → live URL with client-side routing working.`,
      quiz: quiz5([
        q("Production command…", ["ng serve", "ng build --configuration production", "ng new", "ng lint only"], 1),
        q("Deploy folder for CSR…", ["src/", "dist/.../browser/", "node_modules/", ".angular/"], 1),
        q("environment.prod.ts sets…", ["CSS theme only", "Production API URLs", "Git remote", "Test runner"], 1),
      ]),
    }
  ),
};
