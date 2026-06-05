import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** CSS fundamentals — full teaching depth (part 1) */
export const CSS_PART1 = {
  "what-is-css": deep(
    28,
    "CSS separates presentation from content so every page can share one design system. This lesson explains what CSS does, how rules work, and how it fits with HTML and JavaScript in real projects.",
    [
      "Explain what CSS controls vs HTML and JavaScript",
      "Read a basic selector { property: value; } rule",
      "Name the three layers of frontend (structure, style, behavior)",
      "Open DevTools and find which rule styles an element",
    ],
    {
      whatIs: `### The three layers of the web

| Layer | Job | Example |
|-------|-----|---------|
| **HTML** | Structure & meaning | \`<h1>\`, \`<nav>\`, \`<button>\` |
| **CSS** | Presentation | color, spacing, layout, fonts |
| **JavaScript** | Behavior | clicks, fetch, form validation |

**CSS** = **Cascading Style Sheets**. A stylesheet is a list of **rules**:

\`\`\`css
p {
  color: #334155;
  line-height: 1.6;
}
\`\`\`

- **Selector** (\`p\`) — which elements to style
- **Declaration block** (\`{ ... }\`) — properties and values
- **Cascade** — when rules conflict, specificity + order decide the winner

CSS does not add content to the page. It **visually styles** what HTML already provides. Even React and Tailwind apps compile down to CSS the browser paints.`,
      whyUse: "- **One stylesheet, many pages** — change brand color once\n- **Responsive layouts** — one codebase for phone and desktop\n- **Separation of concerns** — designers and devs work in parallel\n- **Industry requirement** — every frontend role expects CSS literacy",
      whenToUse: "Every website and web app. Learn HTML first (you need elements to style), then CSS before JavaScript frameworks.",
      steps: [
        { title: "Identify structure vs style", body: "Open any site — HTML tags are invisible structure; CSS makes it look designed." },
        { title: "Read one rule", body: "Selector targets elements; each property: value; ends with semicolon." },
        { title: "Open DevTools Styles panel", body: "Right-click text → Inspect → see which file/rule sets color and font." },
        { title: "Edit live in DevTools", body: "Toggle a property off — watch the page change instantly. This is how pros debug." },
        { title: "Try the playground", body: "Change h1 color and body background in the Live Demo CSS panel." },
      ],
      example: `\`\`\`css
/* Global defaults */
body {
  font-family: system-ui, sans-serif;
  color: #1e293b;
  background: #f8fafc;
  line-height: 1.6;
}

h1 {
  color: #2563eb;
  font-size: 2rem;
}
\`\`\`

**How to read this:** \`body\` sets page-wide typography. \`h1\` overrides color and size for headings only.`,
      realWorld: "Stripe, Wikipedia, and this DevLearn app all use CSS (here via Tailwind utilities that generate CSS). No visual website ships without it.",
      commonMistakes: `1. **Inline styles for entire layouts** — unmaintainable at scale
2. **Learning CSS before HTML** — nothing to style yet
3. **Ignoring DevTools** — slowest way to learn
4. **Thinking frameworks replace CSS** — they still output CSS under the hood`,
      tryIt: "In Live Demo: set body background to a light gray, h1 to your brand color, and p to a softer text color. Save the hex values in your notes.",
      quiz: quiz5([
        q("CSS stands for…", ["Computer Style System", "Cascading Style Sheets", "Creative Syntax Sheets", "Content Structure Standard"], 1),
        q("CSS primarily controls…", ["Database queries", "Visual presentation", "Server routing", "Git commits"], 1),
        q("In a rule, the selector…", ["Sets the font file", "Chooses which elements to style", "Runs JavaScript", "Creates HTML tags"], 1),
      ]),
    }
  ),

  "adding-css": deep(
    30,
    "You can add CSS inline, in a <style> block, or via external .css files. This lesson compares all three, explains load order, and shows why production sites use external stylesheets.",
    [
      "Apply inline, internal, and external CSS",
      "Link an external stylesheet with link rel=stylesheet",
      "Choose the right method for demos vs production",
      "Debug a missing stylesheet with Network tab",
    ],
    {
      whatIs: `### Three ways to add CSS

| Method | Syntax | Best for |
|--------|--------|----------|
| **Inline** | \`style="color: red"\` on element | One-off debug, email HTML |
| **Internal** | \`<style>\` in \`<head>\` | Single-page demos, CodePen |
| **External** | \`<link rel="stylesheet" href="styles.css">\` | **Real projects** |

\`\`\`html
<!-- External (recommended) -->
<link rel="stylesheet" href="styles.css">

<!-- Internal -->
<style>
  .card { padding: 1rem; }
</style>

<!-- Inline (avoid for layout) -->
<p style="color: crimson;">Highlighted</p>
\`\`\`

**Load order matters:** later rules override earlier ones when specificity is equal. Multiple \`<link>\` tags cascade in document order.

React/Next import \`./App.css\` — still external CSS, bundled by the build tool.`,
      whyUse: "- **External CSS caches** — faster repeat visits\n- **Single source of truth** — update one file, restyle entire site\n- **Team workflow** — designers hand off .css files\n- **roadmap.sh standard** — external is the professional default",
      whenToUse: "**External** for all production sites. **Internal** for quick prototypes. **Inline** only for dynamic JS-generated styles or email where external sheets are blocked.",
      steps: [
        { title: "Write inline style", body: "Add style attribute on one element — works but does not scale." },
        { title: "Add internal block", body: "Put <style> in <head> — good for single HTML file tutorials." },
        { title: "Link external file", body: "Create styles.css, link with href — browser fetches separately." },
        { title: "Verify in Network tab", body: "Reload page — styles.css should be 200 OK. 404 means wrong path." },
        { title: "Move rules to external", body: "Refactor internal rules into the playground CSS panel (simulates external file)." },
      ],
      example: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <p class="highlight">From external CSS</p>
</body>
</html>
\`\`\`

\`\`\`css
/* styles.css */
.highlight { color: #059669; font-weight: 600; }
\`\`\``,
      realWorld: "Next.js supports global CSS imports and CSS Modules. Angular uses component stylesheets. All compile to linked CSS in the final HTML.",
      commonMistakes: `1. **Wrong href path** — ./styles.css vs /styles.css breaks on deploy
2. **Inline for whole nav** — impossible to theme consistently
3. **Forgetting rel=stylesheet** — link tag loads nothing useful
4. **@import in CSS chains** — slows first paint; prefer <link>`,
      tryIt: "Style .highlight green via the CSS panel. Add a second rule for p font-family. Confirm which method (external simulation) you used in notes.",
      quiz: quiz5([
        q("Best for large websites…", ["Inline only", "External .css file", "No CSS", "Random styles"], 1),
        q("Internal CSS lives in…", ["<body>", "<head> inside <style>", "<footer>", "<img>"], 1),
        q("Inline CSS uses the…", ["class attribute", "style attribute", "id only", "href attribute"], 1),
      ]),
    }
  ),

  "selectors-specificity": deep(
    32,
    "Selectors target HTML elements; specificity decides which rule wins when several match. This lesson covers element, class, ID, combinators, and how to avoid specificity wars.",
    [
      "Write element, class, and ID selectors",
      "Calculate basic specificity (0,1,0 vs 0,0,1)",
      "Use descendant and child combinators",
      "Refactor over-specific selectors to classes",
    ],
    {
      whatIs: `### Selector types

\`\`\`css
p { }              /* element — 0,0,1 */
.btn { }           /* class  — 0,1,0 */
#main { }          /* id     — 1,0,0 */
ul li a { }        /* descendant combinator */
nav > a { }        /* direct child */
\`\`\`

**Specificity score** (inline style beats all normal rules except !important):

| Selector | Score |
|----------|-------|
| Universal \`*\` | 0,0,0 |
| Element | 0,0,1 |
| Class / attribute / pseudo-class | 0,1,0 |
| ID | 1,0,0 |

When scores tie, **later rule in the file wins**.

\`\`\`css
p { color: navy; }
.highlight { color: orange; }  /* wins on class="highlight" */
#title { color: crimson; }      /* wins on id="title" */
\`\`\``,
      whyUse: "Selectors are how you aim CSS. Specificity bugs cause 'my style won't apply' — the #1 beginner frustration on real projects.",
      whenToUse: "**Classes** for reusable components (.btn, .card). **Elements** for resets. **IDs** sparingly — prefer classes for styling. **Combinators** when nav links need different styles than footer links.",
      steps: [
        { title: "Style all paragraphs", body: "p { color: navy; } — lowest specificity, easy to override." },
        { title: "Add a class rule", body: ".highlight { color: orange; } — beats element selector on same property." },
        { title: "Compare ID vs class", body: "#title beats .highlight — refactor IDs to classes in modern CSS." },
        { title: "Use descendant combinator", body: "nav a { } styles only links inside nav, not footer links." },
        { title: "Keep selectors shallow", body: "Avoid .page .sidebar .widget .title chains — brittle when HTML changes." },
      ],
      example: `\`\`\`css
/* Prefer flat, readable selectors */
.card { padding: 1rem; border-radius: 8px; }
.card__title { font-size: 1.25rem; }
nav a { text-decoration: none; color: #2563eb; }
\`\`\``,
      realWorld: "Bootstrap (.btn), Tailwind (.flex), and BEM (.card__title) all rely on predictable class selectors instead of deep nesting.",
      commonMistakes: `1. **ID for every heading** — too specific, hard to override
2. **!important as first fix** — learn specificity first
3. **Overly long selectors** — break when markup refactors
4. **Styling by tag alone in apps** — p {} affects every paragraph globally`,
      tryIt: "Make #title win over .highlight, then refactor #title to .title and compare specificity. Style nav a without affecting footer links.",
      quiz: quiz5([
        q("Highest specificity (normal rules)…", ["element", "class", "id", "universal *"], 2),
        q(".btn targets…", ["All button elements", "Elements with class btn", "ID btn", "Body only"], 1),
        q("nav a is a…", ["ID selector", "Descendant combinator", "Pseudo-class", "Keyframe"], 1),
      ]),
    }
  ),

  "cascade-inheritance": deep(
    28,
    "The cascade resolves conflicting rules; inheritance passes some properties from parent to child. This lesson teaches both so you can debug overridden styles in DevTools.",
    [
      "List cascade steps: origin, specificity, source order",
      "Name properties that inherit (color, font) vs not (margin)",
      "Use inherit and unset on form elements",
      "Read strikethrough rules in DevTools",
    ],
    {
      whatIs: `### The cascade — who wins?

When multiple rules match one element:

1. **Origin** — browser defaults < author stylesheet < !important
2. **Specificity** — higher score wins
3. **Source order** — later rule wins if specificity ties

\`\`\`css
p { color: navy; }
p { color: green; }  /* wins — same specificity, later */
\`\`\`

### Inheritance

Some properties **inherit** from parent to child:

| Inherits | Does NOT inherit |
|----------|------------------|
| color, font-family | margin, padding |
| line-height | width, height |
| visibility (mostly) | border, background |

\`\`\`css
body { color: #1e293b; font-family: Georgia, serif; }
.muted { color: #94a3b8; }  /* overrides inherited color */
button { font: inherit; }   /* forms often need explicit inherit */
\`\`\``,
      whyUse: "Cascade explains strikethrough in DevTools. Inheritance lets you set typography once on body instead of every element.",
      whenToUse: "Set global typography on :root or body. Override locally with classes. Use font: inherit on buttons and inputs.",
      steps: [
        { title: "Set body defaults", body: "font-family and color on body — children inherit automatically." },
        { title: "Override with class", body: ".muted changes color only where applied." },
        { title: "Fix form fonts", body: "button { font: inherit; } — browsers use system UI font by default." },
        { title: "Inspect cascade", body: "DevTools → crossed-out rules lost the cascade battle." },
        { title: "Avoid !important", body: "Fix selector specificity instead — !important creates maintenance debt." },
      ],
      example: `\`\`\`css
body {
  font-family: system-ui, sans-serif;
  color: #1e293b;
  line-height: 1.6;
}
.accent { color: #059669; }
input, button, select { font: inherit; }
\`\`\``,
      realWorld: "Design tokens on :root (--color-text) cascade through var() and inheritance. Dark mode toggles variables on html.dark.",
      commonMistakes: `1. **Expecting margin to inherit** — it does not; children start at 0
2. **!important everywhere** — arms race with libraries
3. **Not reading DevTools** — fastest cascade debugger
4. **Assuming all text properties inherit** — text-decoration behavior varies`,
      tryIt: "Set body color blue, .accent green, button with font: inherit. Tab DevTools and find a overridden rule with strikethrough.",
      quiz: quiz5([
        q("Later rules in the file…", ["Always lose", "Win if specificity is equal", "Never apply", "Only on mobile"], 1),
        q("color property…", ["Never inherits", "Inherits from parent", "Only on div", "Requires !important"], 1),
        q("margin on parent…", ["Auto-inherited by children", "Not inherited", "Doubled on children", "Becomes padding"], 1),
      ]),
    }
  ),

  "box-model": deep(
    32,
    "Every element is a rectangular box: content, padding, border, margin. This lesson teaches the four layers, box-sizing, and the margin-collapse quirk that breaks layouts.",
    [
      "Draw content → padding → border → margin",
      "Use padding for inner spacing, margin for outer",
      "Set box-sizing: border-box on all elements",
      "Inspect the box model diagram in DevTools",
    ],
    {
      whatIs: `### The four layers

\`\`\`
┌─ margin (transparent, outside border)
│ ┌─ border
│ │ ┌─ padding (inside border, background shows)
│ │ │ ┌─ content (width × height)
\`\`\`

\`\`\`css
*, *::before, *::after { box-sizing: border-box; }

.card {
  width: 200px;
  padding: 20px;
  border: 3px solid #2563eb;
  margin: 16px;
  background: #dbeafe;
}
\`\`\`

**content-box (default):** width = content only — padding + border add extra pixels.

**border-box:** width includes padding + border — what you expect when you say width: 200px.`,
      whyUse: "Most layout bugs are box-model bugs — elements wider than parent, unexpected gaps, cards breaking grids. border-box is industry standard.",
      whenToUse: "Always reset to border-box. Padding inside cards and buttons. Margin between sibling sections. Never use margin for centering block elements (use auto or flex).",
      steps: [
        { title: "Add padding", body: "Space inside the border — background color fills padding area." },
        { title: "Add margin", body: "Space outside the border — transparent, collapses vertically between blocks." },
        { title: "Toggle box-sizing", body: "Switch content-box vs border-box — watch total width in DevTools." },
        { title: "Open box model diagram", body: "DevTools Layout panel shows exact pixel layers." },
        { title: "Space siblings with margin", body: "Use margin-bottom on paragraphs, not padding on parent for gap between children." },
      ],
      example: `\`\`\`css
*, *::before, *::after { box-sizing: border-box; }

.box {
  width: 200px;
  padding: 20px;
  border: 3px solid #2563eb;
  margin: 16px;
}
\`\`\``,
      realWorld: "Every CSS framework reset includes border-box. Flex and Grid item sizing assumes predictable box dimensions.",
      commonMistakes: `1. **200px + padding without border-box** — element overflows container
2. **Vertical margin collapse** — adjacent margins merge, surprises beginners
3. **Padding on inline spans** — limited; use inline-block for pill badges
4. **Width 100% + horizontal padding** — can overflow without border-box`,
      tryIt: "Create two .box elements. Toggle box-sizing and note total rendered width. Add margin between them and inspect collapse in DevTools.",
      quiz: quiz5([
        q("Padding is…", ["Outside the border", "Inside the border", "Same as margin", "Only for images"], 1),
        q("border-box means width includes…", ["Only content", "Content + padding + border", "Margin too", "Nothing"], 1),
        q("Space between two cards uses…", ["padding", "margin", "border only", "z-index"], 1),
      ]),
    }
  ),

  "colors": deep(
    28,
    "CSS offers named colors, hex, rgb/rgba, and hsl/hsla — plus alpha for transparency. This lesson shows when to use each format and how to meet contrast requirements.",
    [
      "Write hex and hsl color values",
      "Add transparency with rgba or hsla alpha",
      "Use CSS variables for brand colors",
      "Check contrast for accessible text",
    ],
    {
      whatIs: `### Color formats

| Format | Example | When to use |
|--------|---------|-------------|
| Hex | \`#2563eb\` | Copy from Figma/design tools |
| RGB | \`rgb(37, 99, 235)\` | Readable channels |
| RGBA | \`rgba(0,0,0,0.5)\` | Overlays, shadows |
| HSL | \`hsl(220, 90%, 56%)\` | Lighten/darken by changing L% |
| Named | \`steelblue\` | Quick demos only |

\`\`\`css
:root {
  --primary: #2563eb;
  --primary-dark: hsl(220, 90%, 40%);
}
.badge { background: var(--primary); color: white; }
.overlay { background: rgba(0, 0, 0, 0.5); }
\`\`\`

**WCAG contrast:** body text needs ~4.5:1 ratio against background. Light gray on white often fails.`,
      whyUse: "Color builds brand identity. HSL makes theme variants trivial. Alpha enables overlays without extra HTML elements.",
      whenToUse: "Text, backgrounds, borders, shadows. Store brand palette in :root variables. Use hsl for programmatic light/dark shades.",
      steps: [
        { title: "Set hex from design", body: "Copy #2563eb from Figma into CSS — most common workflow." },
        { title: "Create HSL variant", body: "Same hue, lower lightness = darker shade for hover states." },
        { title: "Add rgba overlay", body: "Semi-transparent black over hero images for readable white text." },
        { title: "Define CSS variables", body: ":root { --primary: ... } then var(--primary) everywhere." },
        { title: "Check contrast", body: "DevTools or WebAIM contrast checker — fix before shipping." },
      ],
      example: `\`\`\`css
:root {
  --primary: #2563eb;
  --text: #1e293b;
  --bg: #f8fafc;
}
body { color: var(--text); background: var(--bg); }
.badge { background: var(--primary); color: #fff; padding: 0.25rem 0.75rem; border-radius: 999px; }
\`\`\``,
      realWorld: "Tailwind maps blue-500 to hex. Dark mode swaps CSS variables. Stripe's brand blue is defined once and reused.",
      commonMistakes: `1. **Low contrast gray text** — fails accessibility audits
2. **Only named colors** — limited palette
3. **Forgetting alpha on overlays** — solid black hides content
4. **Different hex for same brand** — use variables`,
      tryIt: "Create --accent in :root, apply to a badge, add rgba overlay div. Verify text contrast on both backgrounds.",
      quiz: quiz5([
        q("hsl(0, 100%, 50%) is…", ["Blue", "Red", "Green", "Transparent"], 1),
        q("#fff is…", ["Black", "White", "Red", "Gray"], 1),
        q("Alpha controls…", ["Font size", "Opacity/transparency", "Margin", "Z-index"], 1),
      ]),
    }
  ),

  "typography": deep(
    32,
    "Typography controls readability — font stacks, size scale, weight, line-height, and measure. This lesson builds a professional type system with rem units and system fonts.",
    [
      "Set font-family stacks with fallbacks",
      "Use rem for scalable font sizes",
      "Apply line-height 1.5–1.7 for body text",
      "Limit line length with max-width or ch units",
    ],
    {
      whatIs: `### Core typography properties

\`\`\`css
body {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 1rem;       /* relative to root, usually 16px */
  line-height: 1.7;      /* unitless = multiplier */
  color: #334155;
  max-width: 65ch;       /* ~65 characters per line */
}

h1 {
  font-size: 2.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
\`\`\`

| Unit | Relative to |
|------|-------------|
| **rem** | Root html font-size |
| **em** | Parent element font-size |
| **ch** | Width of "0" character — great for measure |

**font-weight:** 400 normal, 500 medium, 700 bold.`,
      whyUse: "Typography is 90% of what users read. Bad line-height and tiny gray text kill engagement. rem respects user browser font settings.",
      whenToUse: "Set body defaults first. Scale headings with rem. Use max-width 60–75ch on article content. Load max 2 font families.",
      steps: [
        { title: "System font stack", body: "system-ui loads instantly — no network request." },
        { title: "rem scale", body: "html { font-size: 16px; } h1 { font-size: 2.25rem; }" },
        { title: "Line-height", body: "1.6–1.7 for paragraphs; tighter (1.2) for large headings." },
        { title: "Limit measure", body: "max-width: 65ch prevents lines too long to read comfortably." },
        { title: "Google Fonts optional", body: "Link font, add to stack, use font-display: swap for performance." },
      ],
      example: `\`\`\`css
body {
  font-family: system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.7;
  max-width: 65ch;
  margin: 0 auto;
  padding: 2rem 1rem;
}
h1 { font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 700; }
\`\`\``,
      realWorld: "Medium, MDN docs, and Stripe docs obsess over typographic scale. This DevLearn app uses Geist/system fonts.",
      commonMistakes: `1. **px-only font sizes** — rem respects user zoom preferences
2. **line-height: 1 on body** — cramped, hard to read
3. **Too many web fonts** — hurts LCP performance
4. **Full-width paragraphs on desktop** — lines too long`,
      tryIt: "Set h1 to 2.5rem, body line-height 1.7, max-width 60ch. Compare readability with and without max-width.",
      quiz: quiz5([
        q("rem is relative to…", ["Parent element", "Root html font-size", "Viewport", "Body only"], 1),
        q("Good body line-height…", ["0.5", "1.6", "5", "50px always"], 1),
        q("font-weight: 700 is…", ["Light", "Bold", "Italic", "Underline"], 1),
      ]),
    }
  ),

  "text-styling": deep(
    26,
    "Text alignment, decoration, transform, and shadow polish UI copy and links. This lesson covers readable patterns and accessible focus states you must not remove.",
    [
      "Use text-align for block content alignment",
      "Style links with hover and focus-visible",
      "Apply text-transform for labels",
      "Keep keyboard focus visible when removing underlines",
    ],
    {
      whatIs: `### Common text properties

\`\`\`css
.hero { text-align: center; }

.nav a {
  text-decoration: none;
  color: #2563eb;
}
.nav a:hover { text-decoration: underline; }
.nav a:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}

.label {
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
}
\`\`\`

**text-align** centers inline content inside a block — not the block itself on the page.

**:focus-visible** shows focus ring for keyboard users, not mouse clicks — modern a11y pattern.`,
      whyUse: "Hierarchy and affordance — users know what's clickable, what's a label, what's hero copy. Bad link styling hurts usability and accessibility.",
      whenToUse: "Center hero headings. Uppercase small labels. Remove nav underlines but restore on hover/focus. Avoid justify on narrow mobile columns.",
      steps: [
        { title: "Center hero text", body: "text-align: center on .hero block." },
        { title: "Style nav links", body: "Remove default underline, add color, restore underline on :hover." },
        { title: "Add focus-visible", body: "Keyboard tab must show clear outline — never outline: none without replacement." },
        { title: "Uppercase labels", body: "text-transform + letter-spacing for small caps feel." },
        { title: "Skip justify on mobile", body: "text-align: justify creates ugly word gaps on narrow screens." },
      ],
      example: `\`\`\`css
.nav a { text-decoration: none; color: #2563eb; }
.nav a:hover { text-decoration: underline; }
.nav a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
.label { text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.75rem; }
\`\`\``,
      realWorld: "GitHub nav removes underlines but keeps color + focus rings. Marketing heroes center copy over gradients.",
      commonMistakes: `1. **outline: none on links** — keyboard users lost
2. **justify everywhere** — rivers of whitespace on mobile
3. **Uppercase long paragraphs** — hard to read
4. **Color-only link distinction** — add underline or bold for colorblind users`,
      tryIt: "Build nav links with hover underline and focus-visible ring. Add uppercase .label above a heading.",
      quiz: quiz5([
        q("text-align: center centers…", ["The page margin", "Inline content in a block", "Only images", "Border"], 1),
        q("text-decoration: none removes…", ["Font", "Underline", "Color", "Padding"], 1),
        q("Accessible links need…", ["No color difference", "Visible focus state", "Same as body text", "JavaScript"], 1),
      ]),
    }
  ),

  "backgrounds": deep(
    30,
    "Backgrounds include solid colors, images, gradients, and multi-layer stacks. This lesson teaches cover/contain, positioning, and keeping text readable over busy backgrounds.",
    [
      "Set background-color and background-image",
      "Build linear-gradient heroes",
      "Use background-size cover and position center",
      "Ensure text contrast over images",
    ],
    {
      whatIs: `### Background properties

\`\`\`css
.hero {
  background-color: #1e293b;
  background-image: linear-gradient(135deg, #2563eb, #7c3aed);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 40vh;
  color: white;
}
\`\`\`

**Shorthand:** \`background: #fff url(bg.jpg) center/cover no-repeat;\`

| Value | Effect |
|-------|--------|
| cover | Fill element, may crop image |
| contain | Fit entire image, may letterbox |
| repeat | Tiles by default — often set no-repeat |

Layer gradients over images: \`background: linear-gradient(...), url(...);\``,
      whyUse: "Hero sections, cards, and textures define visual identity without extra DOM nodes. Gradients load instantly — no HTTP request.",
      whenToUse: "Gradients for marketing heroes. cover for full-bleed photos. Subtle patterns for depth. Dark overlay + white text on photos.",
      steps: [
        { title: "Solid background", body: "background-color on section — simplest layer." },
        { title: "Linear gradient", body: "linear-gradient(135deg, color1, color2) — no image file needed." },
        { title: "Background image", body: "url() with cover and center for photo heroes." },
        { title: "Readable text", body: "Add rgba overlay or text-shadow when image is busy." },
        { title: "Shorthand practice", body: "Combine color, image, position/size, repeat in one background property." },
      ],
      example: `\`\`\`css
.card {
  background: linear-gradient(145deg, #1e40af, #3b82f6);
  color: white;
  padding: 2rem;
  border-radius: 12px;
}
.photo-hero {
  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("hero.jpg") center/cover;
}
\`\`\``,
      realWorld: "Linear and Stripe use gradient heroes. Spotify dark UI relies on background-color + album art layers.",
      commonMistakes: `1. **Huge unoptimized images** — slow LCP
2. **Busy bg, no overlay** — unreadable text
3. **Forgetting no-repeat** — images tile unexpectedly
4. **Fixed background on mobile** — janky scroll on iOS`,
      tryIt: "Create gradient .card. Add second class with image URL + dark gradient overlay for readable white text.",
      quiz: quiz5([
        q("background-size: cover…", ["Tiles image", "Fills element, may crop", "Hides image", "Only for colors"], 1),
        q("linear-gradient creates…", ["Border", "Smooth color transition", "Font", "Shadow"], 1),
        q("background shorthand sets…", ["Only color", "Multiple background properties", "HTML content", "Margin"], 1),
      ]),
    }
  ),

  "display-positioning": deep(
    34,
    "display controls layout mode; position places elements relative to flow, ancestors, or viewport. This lesson covers static through sticky and when to reach for flex instead.",
    [
      "Use display block, inline, inline-block, none",
      "Position absolute inside relative parent",
      "Build fixed nav or floating action button",
      "Apply z-index with non-static position",
    ],
    {
      whatIs: `### display values

| Value | Behavior |
|-------|----------|
| block | Full width, new line |
| inline | Flows with text, no width/height |
| inline-block | Inline flow, accepts width/height |
| none | Removed from layout entirely |
| flex / grid | Modern layout (next lessons) |

### position values

\`\`\`css
.parent { position: relative; }
.badge {
  position: absolute;
  top: -8px; right: -8px;
}
.fab {
  position: fixed;
  bottom: 20px; right: 20px;
}
.sticky-header {
  position: sticky;
  top: 0;
}
\`\`\`

**absolute** positions vs nearest ancestor with position ≠ static.`,
      whyUse: "Badges on cards, modals, sticky headers, dropdowns — all need positioning. display: none is the standard show/hide toggle.",
      whenToUse: "**relative** parent for **absolute** children. **fixed** for viewport UI. **sticky** for section headers. Prefer flex/grid for main layout, position for overlays.",
      steps: [
        { title: "display: none toggle", body: "Removes element from layout — use for menus and modals hidden by default." },
        { title: "relative anchor", body: "Parent position: relative creates positioning context." },
        { title: "absolute badge", body: "top/right offset from parent corner — notification dots." },
        { title: "fixed FAB", body: "Stays on screen while scrolling — cookie banners, chat widgets." },
        { title: "z-index stacking", body: "Only works when position is not static — layer modals above content." },
      ],
      example: `\`\`\`css
.card { position: relative; padding: 2rem; }
.badge {
  position: absolute;
  top: -8px; right: -8px;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  width: 24px; height: 24px;
}
.fab { position: fixed; bottom: 20px; right: 20px; }
\`\`\``,
      realWorld: "Every modal overlay uses fixed + inset: 0. E-commerce cart badges use absolute on relative product cards.",
      commonMistakes: `1. **Absolute without relative parent** — positions vs viewport unexpectedly
2. **z-index without position** — no effect
3. **Fixed on iOS** — address bar scroll quirks
4. **Using float for layout** — legacy; use flex/grid`,
      tryIt: "Add fixed button bottom-right. Put absolute badge on relative card. Set z-index so badge stays above card border.",
      quiz: quiz5([
        q("position: fixed is relative to…", ["Parent only", "Viewport", "First div", "Body margin"], 1),
        q("absolute positions relative to…", ["Always viewport", "Nearest positioned ancestor", "html only", "Random"], 1),
        q("display: none…", ["Hides but keeps space", "Removes from layout", "Makes transparent", "Adds border"], 1),
      ]),
    }
  ),

  "flexbox": deep(
    36,
    "Flexbox lays out items in one dimension — rows or columns. This lesson builds nav bars, centered heroes, and equal columns with justify-content, align-items, and gap.",
    [
      "Create a flex container with display: flex",
      "Align on main axis with justify-content",
      "Align on cross axis with align-items",
      "Use gap and flex-wrap for responsive rows",
    ],
    {
      whatIs: `### Flex container + items

\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;  /* main axis */
  align-items: center;             /* cross axis */
  gap: 1rem;
  padding: 1rem;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.card { flex: 1; min-width: 200px; }
\`\`\`

| Property | Axis |
|----------|------|
| flex-direction: row / column | Defines main axis |
| justify-content | Main axis alignment |
| align-items | Cross axis alignment |
| gap | Space between items (modern) |

**flex: 1** — grow to fill available space equally.`,
      whyUse: "Flexbox replaced float hacks for nav bars, toolbars, card rows, and vertical centering. It's the default layout tool for components.",
      whenToUse: "One-dimensional layouts: nav, button groups, card footers, centering. Use Grid when you need explicit rows AND columns.",
      steps: [
        { title: "display: flex on parent", body: "Children become flex items — parent controls alignment." },
        { title: "space-between nav", body: "Logo left, links right — classic pattern." },
        { title: "Center hero", body: "justify-content: center; align-items: center; min-height: 50vh;" },
        { title: "gap over margins", body: "gap: 1rem — cleaner than margin-right on every child." },
        { title: "flex-wrap", body: "Cards wrap to next row on narrow screens." },
      ],
      example: `\`\`\`css
.nav { display: flex; justify-content: space-between; align-items: center; }
.cards { display: flex; gap: 1rem; flex-wrap: wrap; }
.card { flex: 1 1 200px; padding: 1.5rem; background: #3b82f6; color: white; border-radius: 8px; }
\`\`\``,
      realWorld: "Bootstrap navbar, every React UI toolbar, and this app's sidebar use flexbox internally.",
      commonMistakes: `1. **Flex on children only** — must be on parent container
2. **Default align-items: stretch** — can stretch cards oddly
3. **Flex for full page 2D grid** — CSS Grid is clearer
4. **Forgetting min-width on flex items** — text overflow bugs`,
      tryIt: "Build nav with space-between. Add three equal cards with flex: 1 and gap. Shrink viewport and enable wrap.",
      quiz: quiz5([
        q("justify-content aligns on…", ["Cross axis", "Main axis", "Z axis", "Diagonal"], 1),
        q("display: flex goes on…", ["Each child", "Parent container", "body only", "img only"], 1),
        q("gap replaces…", ["HTML tags", "Margin hacks between flex items", "JavaScript", "Fonts"], 1),
      ]),
    }
  ),

  "css-grid": deep(
    36,
    "CSS Grid defines two-dimensional layouts with rows and columns. This lesson covers fr units, gap, spanning cells, and auto-fit responsive galleries.",
    [
      "Create grid with template-columns and gap",
      "Use fr units for flexible columns",
      "Span cells with grid-column",
      "Build responsive columns with auto-fit minmax",
    ],
    {
      whatIs: `### Grid basics

\`\`\`css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.wide { grid-column: span 2; }

/* Responsive without media query */
.auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
\`\`\`

**1fr** = one fraction of free space — splits remaining width equally.

**grid-template-areas** names regions for readable page layouts:

\`\`\`css
.layout {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 200px 1fr;
}
\`\`\``,
      whyUse: "Grid handles page-level 2D layout in one container — holy grail, dashboards, galleries. No nested flex hacks for rows and columns.",
      whenToUse: "Photo galleries, admin dashboards, form label+input pairs, full page structures. Flexbox inside grid cells for component internals.",
      steps: [
        { title: "display: grid", body: "Container defines both row and column tracks." },
        { title: "repeat(3, 1fr)", body: "Three equal columns — fr splits free space." },
        { title: "Span columns", body: "grid-column: span 2 — featured item twice as wide." },
        { title: "auto-fit minmax", body: "Columns wrap automatically as viewport shrinks." },
        { title: "Combine with flex", body: "Grid for page shell; flex for toolbar inside a cell." },
      ],
      example: `\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.wide { grid-column: span 2; }
.responsive {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
\`\`\``,
      realWorld: "Pinterest-style layouts, CSS Grid on roadmap.sh portfolio project, admin UIs with sidebar + main.",
      commonMistakes: `1. **Grid for single row** — flex is simpler
2. **Fixed px columns on mobile** — use minmax
3. **Ignoring gap** — margin hacks on grid items unnecessary
4. **Not naming areas** — grid-template-areas improves readability`,
      tryIt: "Build 3-column grid, span one cell 2 columns. Replace with auto-fit minmax(150px, 1fr) and resize viewport.",
      quiz: quiz5([
        q("Grid is best for…", ["One row only", "2D rows and columns", "Database", "Animations only"], 1),
        q("1fr means…", ["1 pixel", "One fraction of space", "1 font", "1 frame"], 1),
        q("auto-fit minmax helps…", ["Print styles", "Responsive columns", "SQL queries", "Git"], 1),
      ]),
    }
  ),

  "responsive-design": deep(
    34,
    "Responsive design adapts layouts to screen size with fluid units, media queries, and mobile-first CSS. This lesson builds breakpoints and fluid typography with clamp().",
    [
      "Write min-width media queries mobile-first",
      "Use %, rem, vw, and clamp for fluid sizing",
      "Test layouts in DevTools device mode",
      "Pair CSS with viewport meta tag in HTML",
    ],
    {
      whatIs: `### Mobile-first media queries

\`\`\`css
/* Base = mobile */
.container { padding: 1rem; }
.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }

@media (min-width: 768px) {
  .container { max-width: 720px; margin: 0 auto; }
  .grid { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}

h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }
\`\`\`

**HTML requirement:**

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`

Without viewport meta, mobile browsers zoom out to desktop width.`,
      whyUse: "Most web traffic is mobile. Google ranks mobile-friendly sites. One codebase beats separate m. sites.",
      whenToUse: "Every production site. Common breakpoints: 640, 768, 1024, 1280px. Prefer 3–4 breakpoints, not twenty.",
      steps: [
        { title: "Mobile-first base", body: "Single column, readable padding — default styles." },
        { title: "min-width breakpoints", body: "Add complexity as screen grows — cleaner than max-width desktop-first." },
        { title: "Fluid typography", body: "clamp(min, preferred, max) reduces breakpoint count for headings." },
        { title: "DevTools device toolbar", body: "Test iPhone, iPad widths — catch overflow early." },
        { title: "Hide/show per breakpoint", body: ".sidebar { display: none; } then display: block at 768px." },
      ],
      example: `\`\`\`css
h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }
.grid { grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 600px) {
  .grid { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 900px) {
  .grid { grid-template-columns: repeat(4, 1fr); }
}
\`\`\``,
      realWorld: "roadmap.sh portfolio requires responsive nav. Every SaaS marketing site is mobile-first.",
      commonMistakes: `1. **Desktop-first max-width** — harder to maintain
2. **Missing viewport meta** — mobile shows tiny desktop site
3. **Too many breakpoints** — 3–4 is enough
4. **Horizontal overflow** — fixed widths break mobile; use max-width: 100%`,
      tryIt: "Start 1-column grid. At 600px min-width go 2 columns. Apply clamp to h1. Test in DevTools device mode.",
      quiz: quiz5([
        q("Mobile-first means…", ["Desktop styles first", "Base mobile, enhance larger screens", "No media queries", "Mobile only site"], 1),
        q("@media (min-width: 768px) applies when…", ["Screen narrower than 768", "768px and wider", "Always", "Print only"], 1),
        q("clamp() provides…", ["Fixed px only", "Fluid min-preferred-max sizing", "Database size", "Border width"], 1),
      ]),
    }
  ),
};
