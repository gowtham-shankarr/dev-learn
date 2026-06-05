import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** CSS intermediate & advanced — full teaching depth (part 2) */
export const CSS_PART2 = {
  "css-variables": deep(
    30,
    "CSS custom properties (--name) store reusable values that cascade and update at runtime — perfect for themes, spacing scales, and dark mode without Sass.",
    [
      "Declare variables on :root and scoped blocks",
      "Use var() with fallback values",
      "Override variables for dark theme",
      "Combine variables with calc()",
    ],
    {
      whatIs: `### Custom properties vs Sass variables

\`\`\`css
:root {
  --color-primary: #2563eb;
  --color-text: #0f172a;
  --color-bg: #ffffff;
  --spacing-md: 1rem;
  --radius: 8px;
}

.button {
  background: var(--color-primary);
  color: white;
  padding: var(--spacing-md);
  border-radius: var(--radius);
}

.dark {
  --color-text: #f1f5f9;
  --color-bg: #0f172a;
}
\`\`\`

**CSS variables cascade and inherit** — change on \`.dark\` and all descendants update. Sass variables compile away; CSS variables work in the browser at runtime.

**Fallback:** \`var(--missing, blue)\` uses blue if undefined.`,
      whyUse: "- **Theme switching** — toggle class, update dozens of colors\n- **Design tokens** — Figma → CSS pipeline\n- **DRY spacing** — one scale for padding/margin\n- **Runtime updates** — JS can set document.documentElement.style",
      whenToUse: "Brand palettes, dark mode, component-scoped tokens (.card { --card-padding: 1.5rem; }). Prefer over hard-coded hex in large codebases.",
      steps: [
        { title: "Define on :root", body: "Global tokens: colors, spacing, radius — naming convention --color-, --spacing-." },
        { title: "Consume with var()", body: "Replace hex in components with var(--color-primary)." },
        { title: "Add fallbacks", body: "var(--accent, #2563eb) — safe if variable missing." },
        { title: "Dark theme override", body: "html.dark { --color-bg: #0f172a; } — no duplicate rules." },
        { title: "Scope locally", body: ".card { --card-bg: #f8fafc; background: var(--card-bg); }" },
      ],
      example: `\`\`\`css
:root {
  --bg: #f8fafc;
  --text: #0f172a;
  --accent: #2563eb;
}
body { background: var(--bg); color: var(--text); }
.btn { background: var(--accent); color: #fff; padding: 0.5rem 1rem; border: none; border-radius: 6px; }
html.dark { --bg: #0f172a; --text: #f1f5f9; --accent: #60a5fa; }
\`\`\``,
      realWorld: "shadcn/ui and this DevLearn app theme via CSS variables. Dark mode toggles class on html element.",
      commonMistakes: `1. **No fallback on var()** — broken color if typo in name
2. **Chaotic naming** — use consistent prefixes
3. **Expecting Sass math** — use calc(var(--spacing) * 2)
4. **Redefining everywhere** — centralize on :root`,
      tryIt: "Define --accent on :root, style button. Add html.dark overrides for --bg and --text. Toggle class in DevTools.",
      quiz: quiz5([
        q("CSS variables start with…", ["$", "--", "@", "#"], 1),
        q("var(--x, blue) means…", ["Always blue", "Use --x or fallback blue", "Invalid", "Import"], 1),
        q("Variables are great for…", ["SQL", "Theming and design tokens", "Git", "HTML structure"], 1),
      ]),
    }
  ),

  "pseudo-classes-elements": deep(
    32,
    "Pseudo-classes target element states; pseudo-elements style generated parts of an element. This lesson covers :hover, :focus-visible, :nth-child, and ::before/::after.",
    [
      "Style :hover, :focus, and :focus-visible",
      "Use :nth-child for zebra tables",
      "Add decorative ::after content",
      "Style form :valid and :invalid states",
    ],
    {
      whatIs: `### Pseudo-classes (single colon) — state

\`\`\`css
a:hover { color: #1d4ed8; }
button:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
tr:nth-child(even) { background: #f8fafc; }
input:invalid { border-color: #ef4444; }
li:not(.skip) { margin-bottom: 0.5rem; }
\`\`\`

### Pseudo-elements (double colon) — generated parts

\`\`\`css
.required-label::after {
  content: " *";
  color: #ef4444;
}
.link::after { content: " →"; }
::selection { background: #bfdbfe; }
\`\`\`

**::before/::after require content** — even \`content: ""\` for decorative boxes.`,
      whyUse: "Interactive UI needs state styling. Tables stripe with nth-child. Icons and arrows without extra HTML nodes.",
      whenToUse: "Buttons, links, forms, data tables, tooltips. Always pair :hover with :focus-visible for accessibility.",
      steps: [
        { title: "Hover states", body: "Darken background or underline links on :hover." },
        { title: "Focus-visible", body: "Keyboard focus ring — not on mouse click in supporting browsers." },
        { title: "Zebra stripes", body: "tr:nth-child(even) — alternating row backgrounds." },
        { title: "::after arrows", body: "content: ' →' on .link — decorative, aria-hidden on icon if needed." },
        { title: "Form validation", body: ":invalid border color — pair with visible error text, not color alone." },
      ],
      example: `\`\`\`css
a:hover { color: #1d4ed8; }
a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
tr:nth-child(even) { background: #f1f5f9; }
.link::after { content: " →"; }
\`\`\``,
      realWorld: "Design systems document hover/focus for every component. GitHub tables use nth-child striping.",
      commonMistakes: `1. **:hover only, no :focus** — keyboard users excluded
2. **::before without content** — rule does nothing
3. **Color-only :invalid** — add text for screen readers
4. **Overusing generated content** — critical info belongs in HTML`,
      tryIt: "Zebra-stripe a table with nth-child. Add ::after arrow on links. Style :focus-visible on buttons.",
      quiz: quiz5([
        q("::before requires…", ["JavaScript", "content property", "id attribute", "float"], 1),
        q(":nth-child(even) selects…", ["First row", "Even-numbered siblings", "Last child only", "All divs"], 1),
        q(":focus-visible helps…", ["Database", "Keyboard accessibility", "Images only", "npm"], 1),
      ]),
    }
  ),

  "transitions": deep(
    28,
    "Transitions animate property changes between two states over time — hover effects, fades, and micro-interactions without @keyframes.",
    [
      "Set transition-property, duration, timing-function",
      "Animate hover color and transform",
      "Avoid transition: all for performance",
      "Prefer transform and opacity over width/height",
    ],
    {
      whatIs: `### How transitions work

\`\`\`css
.button {
  background: #2563eb;
  transition: background 0.25s ease, transform 0.2s ease;
}
.button:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

.card {
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.15);
}
\`\`\`

Transitions need **start state** and **end state** — they interpolate between them. Duration sweet spot: **150–300ms**.

| timing-function | Feel |
|-----------------|------|
| ease | Default, natural |
| ease-out | Fast start, slow end — good for entrances |
| cubic-bezier(...) | Custom curves |`,
      whyUse: "Subtle motion feels polished. Instant hover snaps feel cheap. GPU-friendly properties (transform, opacity) stay smooth.",
      whenToUse: "Button hovers, card lifts, modal fades, menu slides. Pair with :hover and :focus-visible end states.",
      steps: [
        { title: "Pick specific properties", body: "transition: background 0.25s — not transition: all." },
        { title: "Set duration", body: "0.2s snappy UI, 0.5s+ feels sluggish." },
        { title: "Define end state", body: ":hover or .is-open class changes properties." },
        { title: "Use transform", body: "translateY lift instead of animating top/margin." },
        { title: "Respect reduced motion", body: "@media (prefers-reduced-motion: reduce) { transition: none; }" },
      ],
      example: `\`\`\`css
.btn {
  background: #2563eb;
  transition: background 0.25s ease, transform 0.2s ease;
}
.btn:hover { background: #1d4ed8; transform: translateY(-2px); }
.card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }
\`\`\``,
      realWorld: "Stripe buttons, Material ripple-adjacent hovers, Apple product cards use subtle transitions.",
      commonMistakes: `1. **transition: all** — animates everything, janky
2. **Too slow (1s+)** — feels laggy
3. **Width/height transitions** — layout thrashing each frame
4. **No reduced-motion fallback** — accessibility issue`,
      tryIt: "Add hover lift + shadow on .card with 0.3s transition. Transition button background over 0.25s.",
      quiz: quiz5([
        q("Transitions need…", ["JavaScript loop", "Start and end state", "SQL", "iframe"], 1),
        q("GPU-friendly properties…", ["width, height", "transform, opacity", "display", "float"], 1),
        q("0.3s duration is…", ["300 milliseconds", "3 seconds", "30 seconds", "Instant"], 0),
      ]),
    }
  ),

  "transforms": deep(
    28,
    "Transform moves, scales, rotates, and skews elements visually without changing document flow — ideal for hovers, spinners, and centered modals.",
    [
      "Use translate, scale, and rotate",
      "Combine multiple transform functions",
      "Set transform-origin for pivot point",
      "Pair transforms with transitions",
    ],
    {
      whatIs: `### Transform functions

\`\`\`css
.center {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}

.card:hover { transform: scale(1.05); }
.icon { transform: rotate(45deg); }
.chevron { transform: rotate(90deg); transform-origin: center; }
\`\`\`

**Does not reflow** — siblings stay put. GPU compositor often handles transform + opacity.

\`\`\`css
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner { animation: spin 1s linear infinite; }
\`\`\`

**transform-origin:** top left, center, 50% 100% — changes rotation/scale pivot.`,
      whyUse: "Center modals without margin hacks. Hover zoom on cards. Loading spinners. Smoother than animating top/left/margin.",
      whenToUse: "Micro-interactions, icon animation, slide-in panels (translateX), 3D flip effects (rotateY with perspective).",
      steps: [
        { title: "translate for movement", body: "translateY(-4px) lifts card — no layout shift." },
        { title: "scale on hover", body: "scale(1.05) subtle zoom — avoid extreme values (blurry text)." },
        { title: "rotate icons", body: "Chevron, hamburger-to-X menu animations." },
        { title: "transform-origin", body: "top left for door-hinge rotation effect." },
        { title: "Combine functions", body: "transform: translate(-50%, -50%) scale(1.1) — order matters." },
      ],
      example: `\`\`\`css
.box { transition: transform 0.3s; }
.box:hover { transform: scale(1.05); }
.diamond { display: inline-block; transform: rotate(45deg); }
.modal-center {
  position: fixed;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
\`\`\``,
      realWorld: "Image gallery zoom, hamburger menu icons, map pin animations use transform.",
      commonMistakes: `1. **Margin for hover move** — causes layout jump
2. **Wrong transform-origin** — rotation looks off-center
3. **Large scale values** — blurry text on cards
4. **Forgetting will-change sparingly** — overuse hurts memory`,
      tryIt: "Hover scale card to 1.05. Rotate a square 45deg. Center a box with translate(-50%, -50%).",
      quiz: quiz5([
        q("transform: translateY(-10px) moves…", ["Horizontally", "Up 10px", "Down 10px", "Z-axis only"], 1),
        q("scale(1.1) makes element…", ["10% smaller", "10% larger", "Invisible", "Circular"], 1),
        q("Transform affects layout flow…", ["Always reflows page", "No — visual only", "Removes element", "Changes HTML"], 1),
      ]),
    }
  ),

  "animations-keyframes": deep(
    32,
    "Animations run multi-step motion defined by @keyframes — loaders, pulses, and entrance effects that transitions cannot express.",
    [
      "Define @keyframes with from/to or percentages",
      "Apply animation shorthand with duration and iteration",
      "Use animation-fill-mode: forwards",
      "Respect prefers-reduced-motion",
    ],
    {
      whatIs: `### @keyframes + animation

\`\`\`css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.enter {
  animation: fadeIn 0.6s ease forwards;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
.loader {
  animation: spin 0.8s linear infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
\`\`\`

| Property | Purpose |
|----------|---------|
| animation-duration | How long one cycle runs |
| animation-iteration-count | infinite for spinners |
| animation-fill-mode | forwards keeps end state |
| animation-direction | alternate for bounce |`,
      whyUse: "Loading spinners, skeleton shimmer, notification pulse, page entrance — keyframes power UI motion beyond two-state transitions.",
      whenToUse: "Infinite loops (spinners), one-shot entrances (forwards), attention pulses. Always provide reduced-motion fallback.",
      steps: [
        { title: "Write keyframes", body: "@keyframes name { from {} to {} } or 0%, 50%, 100%." },
        { title: "Apply animation", body: "animation: name duration timing-function count;" },
        { title: "Spinner pattern", body: "Border trick + rotate 360deg linear infinite." },
        { title: "forwards fill", body: "Keeps opacity: 1 after fadeIn completes." },
        { title: "Reduced motion", body: "@media (prefers-reduced-motion: reduce) { animation: none; }" },
      ],
      example: `\`\`\`css
@keyframes spin { to { transform: rotate(360deg); } }
.loader {
  width: 40px; height: 40px;
  border: 4px solid #e2e8f0;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.fade { animation: fadeIn 0.8s ease; }
\`\`\``,
      realWorld: "Slack loading dots, YouTube progress shimmer, skeleton screens on social apps.",
      commonMistakes: `1. **Animations everywhere** — distracting UX
2. **Ignoring prefers-reduced-motion** — vestibular disorders
3. **Confusing with transitions** — transitions = 2 states; keyframes = many steps
4. **Heavy properties in keyframes** — prefer transform/opacity`,
      tryIt: "Build spinning loader with border trick. Add fadeIn on paragraph. Add reduced-motion media query.",
      quiz: quiz5([
        q("@keyframes defines…", ["HTML structure", "Multi-step animation", "SQL query", "Font"], 1),
        q("animation: spin 1s linear infinite…", ["Runs once", "Loops forever", "Never runs", "Only on hover"], 1),
        q("prefers-reduced-motion respects…", ["Screen size", "User motion sensitivity", "Color theme", "Language"], 1),
      ]),
    }
  ),

  "z-index-stacking": deep(
    28,
    "z-index controls paint order within stacking contexts — essential for modals, dropdowns, and tooltips. Without context knowledge, z-index: 9999 still hides behind parents.",
    [
      "Apply z-index only on positioned elements",
      "Define a z-index scale for your design system",
      "Build modal overlay pattern",
      "Identify what creates new stacking contexts",
    ],
    {
      whatIs: `### z-index basics

\`\`\`css
.dropdown {
  position: absolute;
  z-index: 100;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
}
.modal {
  position: relative;
  z-index: 1001;
}
\`\`\`

**z-index ignored on position: static.**

### Stacking contexts

New context created by: \`opacity < 1\`, \`transform\`, \`filter\`, \`isolation: isolate\`, positioned element with z-index.

Child z-index: 9999 **cannot escape** parent's lower context.

**Suggested scale:**
- Content: 0
- Dropdown: 100
- Sticky header: 200
- Modal: 1000
- Toast: 1100`,
      whyUse: "Dropdown behind card? Modal under sidebar? Stacking bugs block shipping UI. Systematic z-index scales prevent 99999 arms races.",
      whenToUse: "Modals, tooltips, sticky headers, map markers, toast notifications, nested menus.",
      steps: [
        { title: "position + z-index", body: "Both required — static elements ignore z-index." },
        { title: "Document scale", body: "Write z-index tokens in design system — modal: 1000." },
        { title: "Modal pattern", body: "Fixed overlay + centered dialog above content." },
        { title: "Find trapping context", body: "Parent with transform creates context — child cannot beat outside sibling." },
        { title: "Avoid 99999", body: "Increment scale — toast above modal above dropdown." },
      ],
      example: `\`\`\`css
.overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.4);
  z-index: 1000;
  display: flex; align-items: center; justify-content: center;
}
.modal { background: white; padding: 2rem; border-radius: 12px; z-index: 1001; }
\`\`\``,
      realWorld: "Radix UI, Headless UI, Material manage z-index + focus trap together.",
      commonMistakes: `1. **z-index without position** — no effect
2. **99999 everywhere** — unmaintainable
3. **Transform on parent** — traps high z-index children
4. **Multiple fixed overlays** — document order matters within same context`,
      tryIt: "Create overlay z-index 100 and modal 101. Add dropdown on card z-index 10 — verify modal covers both.",
      quiz: quiz5([
        q("z-index works on…", ["position: static only", "Positioned elements", "All elements always", "Text nodes"], 1),
        q("Higher z-index…", ["Always global top", "Within stacking context", "Hides element", "Changes color"], 1),
        q("Modal overlays typically use…", ["position: fixed", "display: table", "float: left", "list-style"], 0),
      ]),
    }
  ),

  "css-functions": deep(
    28,
    "calc(), clamp(), min(), and max() compute dynamic CSS values — fluid typography and layouts with fewer media queries.",
    [
      "Use calc() to mix units safely",
      "Build fluid type with clamp()",
      "Center containers with min()",
      "Combine functions with CSS variables",
    ],
    {
      whatIs: `### Essential CSS functions

\`\`\`css
.sidebar-layout {
  width: calc(100% - 250px);
}

h1 {
  font-size: clamp(1.5rem, 2vw + 1rem, 3rem);
}

.container {
  width: min(90vw, 1200px);
  margin: 0 auto;
}

.section {
  padding: max(1rem, env(safe-area-inset-bottom));
}
\`\`\`

**calc() spacing rule:** spaces around + and - required: \`calc(100% - 2rem)\` not \`calc(100%-2rem)\`.

**clamp(min, preferred, max)** — fluid value bounded — reduces breakpoint sprawl for headings.`,
      whyUse: "Responsive sidebar + main = 100% with calc. Fluid typography without 5 media queries. Safe-area for notched phones.",
      whenToUse: "Fluid headings, responsive gutters, max-width containers, grid gaps that adapt, combining var(--sidebar) + 1rem.",
      steps: [
        { title: "calc() mixed units", body: "calc(50% - 20px) — percentage minus fixed gutter." },
        { title: "clamp for headings", body: "clamp(1.5rem, 4vw, 3rem) — scales smoothly with bounds." },
        { title: "min() for containers", body: "min(100% - 2rem, 1100px) — centered readable width." },
        { title: "Spaces in calc", body: "Missing spaces break the entire declaration." },
        { title: "With variables", body: "calc(var(--sidebar-width) + 1rem)" },
      ],
      example: `\`\`\`css
h1 { font-size: clamp(1.5rem, 4vw, 3rem); }
.container { width: min(90%, 800px); margin: 0 auto; padding: 1rem; }
.main { width: calc(100% - var(--sidebar, 200px)); }
\`\`\``,
      realWorld: "Modern CSS layout articles recommend clamp over many breakpoints. iOS safe-area uses env() with max().",
      commonMistakes: `1. **calc(100%-2rem)** — missing spaces breaks rule
2. **clamp with min === max** — pointless
3. **vw-only body text** — too small on mobile without clamp min
4. **Division in old browsers** — calc(a / b) needs space around /`,
      tryIt: "Set h1 clamp(1.5rem, 4vw, 3rem). Container min(90%, 800px). calc(100% - 2rem) on inner box.",
      quiz: quiz5([
        q("clamp(1rem, 5vw, 3rem) sets…", ["Fixed 1rem", "Fluid size with min/max bounds", "Only viewport width", "Border width"], 1),
        q("calc(100% - 2rem) needs…", ["No spaces", "Spaces around + and -", "JavaScript", "SQL"], 1),
        q("min(90vw, 800px) picks…", ["Always 90vw", "Smaller of the two values", "Larger value", "Random"], 1),
      ]),
    }
  ),

  "container-queries": deep(
    28,
    "Container queries style components based on parent width — not viewport — so cards adapt in sidebars and main columns alike.",
    [
      "Set container-type on wrapper",
      "Write @container min-width rules",
      "Compare container vs media queries",
      "Provide base layout fallback",
    ],
    {
      whatIs: `### Container vs media queries

**Media query** — viewport width:
\`\`\`css
@media (min-width: 768px) { .card { display: flex; } }
\`\`\`

**Container query** — parent wrapper width:
\`\`\`css
.card-wrapper {
  container-type: inline-size;
  container-name: card;
}

@container card (min-width: 400px) {
  .card { display: flex; flex-direction: row; }
}
\`\`\`

Same .card component **layout changes** when wrapper is narrow (sidebar) vs wide (main) — viewport query cannot know that.`,
      whyUse: "Truly reusable components in design systems. Dashboard widgets, embeddable cards, split-view layouts.",
      whenToUse: "Component libraries, sidebar + main with same card markup, responsive without prop-drilling breakpoint classes.",
      steps: [
        { title: "container-type", body: "container-type: inline-size on wrapper — enables width queries." },
        { title: "@container rule", body: "@container (min-width: 350px) { .card { grid-template-columns: 1fr 1fr; } }" },
        { title: "Named containers", body: "container-name: sidebar — target @container sidebar (...)." },
        { title: "Base mobile layout", body: "Default single column — container query enhances." },
        { title: "Check support", body: "Modern browsers — provide sensible default for older." },
      ],
      example: `\`\`\`css
.wrapper { container-type: inline-size; max-width: 500px; }
.card { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@container (min-width: 350px) {
  .card { grid-template-columns: 100px 1fr; }
}
\`\`\``,
      realWorld: "roadmap.sh CSS track lists container queries. Material and Polaris design systems adopt component queries.",
      commonMistakes: `1. **Forgetting container-type** — @container never fires
2. **Using for page layout** — media queries still fine for page shell
3. **No default layout** — component broken in unsupported browsers
4. **container-type on every ancestor** — only on direct wrapper needed`,
      tryIt: "Wrap card in .wrapper with container-type. Switch to 2-column layout at 350px container width. Resize wrapper in DevTools.",
      quiz: quiz5([
        q("Container queries respond to…", ["Viewport only", "Parent container size", "JavaScript", "User font size"], 1),
        q("container-type: inline-size tracks…", ["Height only", "Width", "Color", "Z-index"], 1),
        q("@container goes in…", ["HTML", "CSS stylesheet", "package.json", "SQL"], 1),
      ]),
    }
  ),

  "css-architecture-bem": deep(
    30,
    "BEM (Block Element Modifier) names CSS classes predictably — Block__Element--Modifier — reducing conflicts in large stylesheets.",
    [
      "Name blocks, elements, and modifiers correctly",
      "Write flat selectors without deep nesting",
      "Compare BEM to utility-first CSS",
      "Organize CSS files for team projects",
    ],
    {
      whatIs: `### BEM naming

\`\`\`html
<article class="card card--featured">
  <h2 class="card__title">Title</h2>
  <p class="card__body">Text</p>
  <button class="card__button card__button--primary">Go</button>
</article>
\`\`\`

\`\`\`css
.card { border: 1px solid #e2e8f0; border-radius: 8px; }
.card--featured { border-color: #2563eb; background: #eff6ff; }
.card__title { font-size: 1.25rem; margin: 0; }
.card__button--primary { background: #2563eb; color: white; }
\`\`\`

| Part | Pattern | Meaning |
|------|---------|---------|
| Block | \`.card\` | Standalone component |
| Element | \`.card__title\` | Part of block |
| Modifier | \`.card--featured\` | Variant of block |

**No nesting:** \`.card__title\` not \`.card .title\`.`,
      whyUse: "Global CSS conflicts destroy large projects. BEM makes grep and code review easy. Flat specificity avoids override wars.",
      whenToUse: "Legacy CSS codebases, teams without CSS Modules. Less critical with Tailwind or scoped CSS-in-JS.",
      steps: [
        { title: "Identify block", body: "Standalone reusable component — .card, .nav, .btn." },
        { title: "Name elements", body: "Double underscore: .card__title — belongs to card only." },
        { title: "Add modifiers", body: "Double hyphen: .btn--primary, .card--featured." },
        { title: "Flat CSS", body: "One class per selector — no .card .header .title chains." },
        { title: "Compare Tailwind", body: "Utilities in HTML vs semantic BEM classes — both valid tradeoffs." },
      ],
      example: `\`\`\`css
.btn { padding: 0.5rem 1rem; border-radius: 6px; border: none; cursor: pointer; }
.btn--primary { background: #2563eb; color: white; }
.btn--danger { background: #ef4444; color: white; }
\`\`\``,
      realWorld: "Yandex created BEM. Enterprise sites still use it. Tailwind is the modern alternative for many startups.",
      commonMistakes: `1. **BEM on every span** — over-naming
2. **Deep nesting with BEM** — defeats flat specificity goal
3. **Modifier alone** — .--featured invalid without block
4. **Mixing BEM with !important** — architecture broken`,
      tryIt: "Refactor .box .title to .card and .card__title. Add .card--highlight modifier with distinct border.",
      quiz: quiz5([
        q("BEM modifier syntax…", [".card_featured", ".card--featured", ".card.featured", "#card-mod"], 1),
        q("card__title means…", ["Separate block", "Element inside card block", "Global title", "ID"], 1),
        q("BEM reduces…", ["HTML tags", "Selector conflicts and ambiguity", "JavaScript", "Images"], 1),
      ]),
    }
  ),

  "tailwind-intro": deep(
    32,
    "Tailwind CSS is utility-first — compose designs with classes like flex, p-4, and bg-blue-500 instead of writing custom CSS files for every component.",
    [
      "Explain utility-first vs semantic CSS",
      "Read common Tailwind class patterns",
      "Use responsive and state prefixes",
      "Know when Tailwind vs custom CSS",
    ],
    {
      whatIs: `### Utility-first philosophy

Instead of writing custom CSS:

\`\`\`css
.btn-primary { background: #3b82f6; padding: 0.5rem 1rem; border-radius: 0.375rem; }
\`\`\`

You compose utilities in HTML:

\`\`\`html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded">
  Click me
</button>
\`\`\`

| Utility | Maps to |
|---------|---------|
| p-4 | padding: 1rem |
| flex | display: flex |
| gap-4 | gap: 1rem |
| text-xl | font-size: 1.25rem |
| md:flex | flex at md breakpoint |

**This DevLearn app uses Tailwind v4** — utilities generate optimized CSS at build time.`,
      whyUse: "Fast prototyping, consistent design tokens, no naming fatigue, small production CSS when content paths configured.",
      whenToUse: "React/Next.js apps, startups, design-constrained systems. Less ideal for hand-coded email HTML.",
      steps: [
        { title: "Read utility mapping", body: "p-4 = padding, rounded-lg = border-radius — check docs once, then muscle memory." },
        { title: "Responsive prefixes", body: "md:grid lg:grid-cols-3 — mobile-first breakpoints." },
        { title: "State variants", body: "hover:bg-blue-700 focus:ring-2 dark:bg-slate-900" },
        { title: "Extract components", body: "Long class strings → React/Vue components, not @apply spam." },
        { title: "Configure theme", body: "Extend colors/spacing in tailwind.config — match brand." },
      ],
      example: `\`\`\`html
<div class="flex flex-col gap-4 p-6 bg-slate-900 text-white rounded-xl max-w-sm">
  <h1 class="text-2xl font-bold">Tailwind Card</h1>
  <p class="text-slate-300">Utility classes compose the layout.</p>
  <button class="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded font-semibold">
    Action
  </button>
</div>
\`\`\``,
      realWorld: "Vercel, GitHub Copilot UI, thousands of Next.js startups. This learning platform is built with Tailwind.",
      commonMistakes: `1. **200-character class strings** — extract to components
2. **Fighting utilities with custom CSS** — extend theme instead
3. **Missing content config** — ships huge CSS in production
4. **@apply everywhere** — loses utility benefits`,
      tryIt: "Recreate a blue button and dark card using utility-style class names in HTML + matching CSS in playground.",
      quiz: quiz5([
        q("Tailwind is…", ["A JavaScript framework", "Utility-first CSS", "A database", "HTML replacement"], 1),
        q("hover:bg-blue-700 means…", ["Always blue", "Darker blue on hover", "Remove background", "Mobile only"], 1),
        q("This DevLearn app uses…", ["Only inline CSS", "Tailwind CSS", "No CSS", "Flash"], 1),
      ]),
    }
  ),

  "css-accessibility": deep(
    32,
    "CSS affects accessibility — focus rings, color contrast, motion preferences, and screen-reader-only text. Good styles include everyone.",
    [
      "Style :focus-visible without removing keyboard access",
      "Meet WCAG contrast ratios",
      "Respect prefers-reduced-motion",
      "Apply sr-only pattern for hidden labels",
    ],
    {
      whatIs: `### CSS accessibility essentials

**Contrast (WCAG AA):**
- Normal text: **4.5:1** minimum vs background
- Large text (18px+ bold or 24px+): **3:1**

\`\`\`css
:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

.sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
\`\`\`

Never \`outline: none\` without a visible replacement.`,
      whyUse: "15%+ users have disabilities. Legal requirements (ADA, EAA). Focus and contrast failures fail Lighthouse audits.",
      whenToUse: "Every button, link, input. Check contrast before ship. Disable animations for reduced-motion users.",
      steps: [
        { title: "Focus-visible ring", body: "Tab through page — every interactive element must show focus." },
        { title: "Contrast audit", body: "DevTools color picker shows contrast ratio — fix gray-on-gray." },
        { title: "Reduced motion", body: "Wrap animations in prefers-reduced-motion media query." },
        { title: "sr-only labels", body: "Icon buttons need aria-label or sr-only text." },
        { title: "Touch targets", body: "Min 44×44px clickable area on mobile." },
      ],
      example: `\`\`\`css
button:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}
.error { color: #b91c1c; } /* pair with icon + text, not color alone */
@media (prefers-reduced-motion: reduce) {
  .animate { animation: none; }
}
\`\`\``,
      realWorld: "Government sites, banks, Shopify themes pass WCAG audits. Lighthouse accessibility score checks contrast and focus.",
      commonMistakes: `1. **outline: none globally** — keyboard trap
2. **Color-only errors** — colorblind users miss them
3. **Tiny click targets** — mobile frustration
4. **Parallax ignoring reduced motion** — vestibular issues`,
      tryIt: "Tab through buttons — add :focus-visible ring. Add sr-only text for icon button. Test contrast on text-btn.",
      quiz: quiz5([
        q("WCAG contrast for body text…", ["1:1", "4.5:1 minimum", "No requirement", "20:1 only"], 1),
        q(":focus-visible shows focus for…", ["Mouse clicks only", "Keyboard navigation", "Print", "Images"], 1),
        q("prefers-reduced-motion helps users who…", ["Want more animation", "Are sensitive to motion", "Use large fonts", "Disable CSS"], 1),
      ]),
    }
  ),

  "css-performance": deep(
    28,
    "Fast CSS means smaller bundles, cheaper selectors, and GPU-friendly animations — directly impacting Core Web Vitals and mobile users.",
    [
      "Audit unused CSS with DevTools Coverage",
      "Animate transform and opacity only",
      "Use content-visibility for long pages",
      "Avoid @import chains and huge global CSS",
    ],
    {
      whatIs: `### Performance checklist

\`\`\`css
/* Good — specific properties */
.card {
  transition: transform 0.3s, opacity 0.3s;
}
.card:hover { transform: scale(1.02); }

/* Bad — layout thrashing */
.bad { transition: all 0.3s; width: 100px; }
.bad:hover { width: 200px; }

/* Skip off-screen render cost */
.section {
  content-visibility: auto;
  contain-intrinsic-size: 0 500px;
}
\`\`\`

| Technique | Benefit |
|-----------|---------|
| Purge unused CSS | Smaller download |
| transform/opacity animations | Compositor thread |
| font-display: swap | Text visible during font load |
| Split CSS per route | Faster first paint |`,
      whyUse: "CSS blocks rendering. Unused Tailwind/CSS bloat hurts mobile. Layout animations cause jank — bad LCP and INP scores.",
      whenToUse: "Production builds, Lighthouse audits, pages with long scroll content, animation-heavy marketing sites.",
      steps: [
        { title: "Coverage tab", body: "DevTools → Coverage — red = unused CSS bytes to eliminate." },
        { title: "GPU animations", body: "Only transform and opacity in transitions/keyframes." },
        { title: "No transition: all", body: "Lists every property — accidental layout animation." },
        { title: "font-display: swap", body: "@font-face { font-display: swap; } — visible text faster." },
        { title: "content-visibility", body: "Long FAQ sections skip render until near viewport." },
      ],
      example: `\`\`\`css
.animate {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.animate:hover { transform: translateY(-2px); }
.long-page-section {
  content-visibility: auto;
  contain-intrinsic-size: 0 400px;
}
\`\`\``,
      realWorld: "Google PageSpeed flags unused CSS. Shopify themes optimize critical CSS for LCP. Next.js can split CSS per route.",
      commonMistakes: `1. **@import in CSS** — serial loading delay
2. **Animating top/left/width** — layout every frame
3. **Huge global CSS file** — one bundle for entire app
4. **Missing Tailwind content paths** — megabyte CSS in prod`,
      tryIt: "Replace transition: all with transform + opacity. Add content-visibility: auto on a tall section.",
      quiz: quiz5([
        q("GPU-friendly animations use…", ["width and height", "transform and opacity", "display", "float"], 1),
        q("PurgeCSS removes…", ["HTML tags", "Unused CSS classes", "JavaScript", "Images"], 1),
        q("content-visibility: auto helps…", ["Database", "Skip rendering off-screen content", "Fonts", "Git"], 1),
      ]),
    }
  ),

  "print-styles": deep(
    24,
    "@media print styles optimize pages for paper and PDF — hide navigation, expand content, and save ink with sensible typography.",
    [
      "Write @media print rule blocks",
      "Hide nav, ads, and interactive chrome",
      "Adjust colors for black-on-white output",
      "Control page breaks on tables and headings",
    ],
    {
      whatIs: `### Print stylesheet pattern

\`\`\`css
@media print {
  nav, .sidebar, .ads, .no-print {
    display: none !important;
  }

  body {
    font-size: 12pt;
    color: #000;
    background: #fff;
  }

  main { max-width: 100%; }

  a[href^="http"]::after {
    content: " (" attr(href) ")";
    font-size: 0.8em;
  }

  h1, h2, h3 {
    page-break-after: avoid;
  }

  tr, img {
    page-break-inside: avoid;
  }
}
\`\`\`

**print-color-adjust** — control whether backgrounds print (often disabled to save ink).`,
      whyUse: "Users print invoices, articles, documentation. Professional output without nav clutter and dark backgrounds wasting ink.",
      whenToUse: "Blogs, docs, invoices, legal pages. Test with Print Preview (Cmd+P / Ctrl+P).",
      steps: [
        { title: "@media print block", body: "Place at end of CSS — overrides screen styles." },
        { title: "Hide chrome", body: ".no-print, nav, footer buttons — display: none." },
        { title: "Black on white", body: "color: #000; background: #fff; — readable on paper." },
        { title: "Page breaks", body: "page-break-inside: avoid on tr and figures." },
        { title: "Optional URLs", body: "Show href after external links for printed reference." },
      ],
      example: `\`\`\`css
@media print {
  .no-print { display: none; }
  body { font-size: 12pt; color: #000; background: #fff; }
  main { max-width: 100%; padding: 0; }
  h1 { font-size: 18pt; }
}
\`\`\``,
      realWorld: "Wikipedia, MDN, and government PDF exports rely on print CSS. Receipt pages hide site navigation.",
      commonMistakes: `1. **Dark theme colors print** — unreadable on white paper
2. **Background images waste ink** — remove or use print-color-adjust
3. **Nav prints on every page** — hide with .no-print
4. **Forgetting page-break rules** — tables split awkwardly`,
      tryIt: "Add .no-print to nav. Write @media print hiding nav and setting body 12pt black text. Preview with Print dialog.",
      quiz: quiz5([
        q("@media print styles apply when…", ["Screen < 768px", "Printing or PDF", "Dark mode", "Hover"], 1),
        q("Typically hidden when printing…", ["Article text", "Navigation bars", "Headings", "Paragraphs"], 1),
        q("Print styles often use…", ["vw units only", "pt and physical units", "JavaScript", "Flexbox ban"], 1),
      ]),
    }
  ),
};
