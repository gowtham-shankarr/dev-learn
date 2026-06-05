import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { CSS_DEEP } from "./css-deep/index.mjs";
import { CSS_GENERATED } from "./deep-content/generated/css.mjs";

/** HTML playground starter for CSS lessons */
const pg = (html, css, js = "") => ({
  playground: "html",
  starterCode: { html, css, js },
});

/** Aligned with https://roadmap.sh/css */
export const _cssLessons = [
  L("what-is-css", "What is CSS?", "css", "base", 1, 20, {
    summary: "CSS (Cascading Style Sheets) separates presentation from content — colors, layout, fonts, and responsive design for every website.",
    objectives: ["Explain what CSS does vs HTML and JavaScript", "Understand separation of content and presentation", "Know the three ways to add CSS", "See a minimal stylesheet in action"],
    whatIs: `**CSS** styles how HTML looks. Per [roadmap.sh/css](https://roadmap.sh/css), CSS describes how elements are displayed — layout, colors, fonts, spacing.

\`\`\`
HTML = structure (what's on the page)
CSS  = presentation (how it looks)
JS   = behavior (interactivity)
\`\`\`

CSS uses **rules**: a **selector** targets elements, **properties** set styles.`,
    whyUse: "- **Separation of concerns** — change design without touching HTML\n- **Consistency** — one stylesheet styles 100 pages\n- **Responsive design** — adapt layout to phone, tablet, desktop\n- **Required skill** — every frontend job expects CSS",
    whenToUse: "Every website uses CSS. Even React/Angular apps import CSS or Tailwind classes that compile to CSS.",
    steps: [
      { title: "HTML provides structure", body: "h1, p, nav — semantic content" },
      { title: "CSS targets elements", body: "p { color: blue; } changes all paragraphs" },
      { title: "Cascade resolves conflicts", body: "More specific rules win; later rules can override" },
      { title: "Browser applies styles", body: "DevTools → Elements → Styles panel shows active rules" },
      { title: "Iterate in playground", body: "Change color and font-size below" },
    ],
    example: `\`\`\`css
/* Selector { property: value; } */
body {
  font-family: system-ui, sans-serif;
  color: #1e293b;
  line-height: 1.6;
}
h1 {
  color: #2563eb;
  font-size: 2rem;
}
\`\`\``,
    realWorld: "Every site from Stripe to Wikipedia uses CSS. This DevLearn app uses Tailwind CSS (utility classes that generate CSS).",
    commonMistakes: "1. **Using inline styles for everything** — hard to maintain\n2. **Learning CSS before HTML** — you need elements to style\n3. **Ignoring DevTools** — fastest way to debug styles",
    tryIt: "Change h1 color to your favorite hex value. Add a background color to body.",
    quiz: [q("CSS stands for…", ["Computer Style System", "Cascading Style Sheets", "Creative Syntax Sheets", "Content Structure Standard"], 1), q("CSS controls…", ["Database queries", "Visual presentation", "Server routing", "Git commits"], 1), q("In frontend, CSS works with…", ["HTML and JavaScript", "Only Python", "SQL only", "Docker only"], 0)],
    ...pg("<h1>Hello CSS</h1>\n<p>CSS controls how this looks.</p>", "body { font-family: system-ui; padding: 2rem; max-width: 600px; margin: 0 auto; }\nh1 { color: #2563eb; }\np { color: #475569; line-height: 1.7; }"),
  }),

  L("adding-css", "Adding CSS (Inline, Internal, External)", "css", "base", 2, 22, {
    summary: "Three ways to apply CSS — inline, internal <style>, and external .css files. External is standard for real projects.",
    objectives: ["Use inline, internal, and external CSS", "Link an external stylesheet", "Know which method to prefer", "Understand roadmap.sh's three CSS types"],
    whatIs: `[roadmap.sh/css](https://roadmap.sh/css) lists three CSS types:

| Type | How | Best for |
|------|-----|----------|
| **Inline** | \`style="color: red"\` on element | Quick one-off debug only |
| **Internal** | \`<style>\` in \`<head>\` | Single-page demos |
| **External** | \`<link rel="stylesheet" href="styles.css">\` | **Production sites** |

External CSS lets you edit one file and update the entire site.`,
    whyUse: "External stylesheets cache in the browser (faster repeat visits). Teams maintain one design system file instead of hunting inline styles.",
    whenToUse: "- **External**: always for real projects\n- **Internal**: CodePen demos, email fallbacks\n- **Inline**: dynamic JS-generated styles, email HTML (limited support elsewhere)",
    steps: [
      { title: "Inline example", body: '<p style="color: crimson;">Red text</p>' },
      { title: "Internal example", body: "<head><style>p { color: navy; }</style></head>" },
      { title: "External link", body: '<link rel="stylesheet" href="styles.css">' },
      { title: "Prefer external", body: "Create styles.css, link from every HTML page" },
      { title: "Avoid inline everywhere", body: "roadmap.sh warns inline is hard to maintain at scale" },
    ],
    example: `\`\`\`html
<!-- External (recommended) -->
<link rel="stylesheet" href="styles.css">

<!-- Internal -->
<style>
  .card { padding: 1rem; border: 1px solid #ccc; }
</style>

<!-- Inline (avoid for layout) -->
<p style="color: #2563eb;">Highlighted</p>
\`\`\``,
    realWorld: "React apps import './App.css'. Next.js uses global CSS + CSS modules. All are external stylesheets under the hood.",
    commonMistakes: "1. **Inline for whole layouts** — unmaintainable\n2. **Multiple conflicting link tags** — order matters\n3. **Wrong href path** — 404 in Network tab means CSS didn't load",
    tryIt: "Add an internal <style> block that makes .highlight green. Then move the rule to the playground CSS panel (simulating external).",
    quiz: [q("Best for large websites…", ["Inline only", "External .css file", "No CSS", "Random styles"], 1), q("Internal CSS goes in…", ["<body>", "<head> inside <style>", "<footer>", "<img>"], 1), q("Inline CSS uses…", ["class attribute", "style attribute", "id only", "href"], 1)],
    ...pg('<p class="highlight">Styled via external CSS panel</p>\n<p>Normal paragraph</p>', ".highlight { color: #059669; font-weight: bold; }\np { font-family: system-ui; padding: 0.5rem; }"),
  }),

  L("selectors-specificity", "Selectors & Specificity", "css", "base", 3, 24, {
    summary: "Target HTML with element, class, ID, and combinator selectors — specificity decides which rule wins.",
    objectives: ["Write element, class, and ID selectors", "Calculate basic specificity", "Use descendant and child combinators", "Avoid over-specific selectors"],
    whatIs: `**Selectors** find elements. **Specificity** picks the winner when rules conflict.

\`\`\`
p { }           /* element — specificity 0,0,1 */
.btn { }        /* class  — 0,1,0 */
#main { }       /* id     — 1,0,0 */
ul li a { }     /* descendant combinator */
\`\`\`

Inline \`style=""\` beats everything except \`!important\`.`,
    whyUse: "Without selectors you cannot style components differently. Specificity bugs cause 'my CSS won't apply' — the #1 beginner frustration.",
    whenToUse: "- **Element**: reset all links\n- **Class**: reusable buttons, cards (.btn-primary)\n- **ID**: one unique element (prefer class in modern CSS)\n- **Combinators**: nav links vs footer links",
    steps: [
      { title: "Element selector", body: "p { color: navy; } — all paragraphs" },
      { title: "Class selector", body: ".error { color: red; } — any element with class" },
      { title: "ID selector", body: "#header { } — unique, high specificity" },
      { title: "Compare specificity", body: "#title beats .highlight beats p" },
      { title: "Keep selectors shallow", body: "Avoid div div div p chains" },
    ],
    example: `\`\`\`css
p { color: navy; }
.highlight { color: orange; font-weight: bold; }
#title { color: crimson; font-size: 2rem; }
nav a { text-decoration: none; }
\`\`\``,
    realWorld: "Bootstrap uses classes (.btn, .container). Tailwind uses utility classes. BEM uses .block__element--modifier.",
    commonMistakes: "1. **IDs for styling** — too specific, hard to override\n2. **!important abuse** — specificity arms race\n3. **Overly long selectors** — fragile when HTML changes",
    tryIt: "Make #title win over .highlight. Then refactor #title to a class with lower specificity.",
    quiz: [q("Highest specificity (normal rules)…", ["element", "class", "id", "universal *"], 2), q(".btn targets…", ["All buttons element", "Elements with class btn", "ID btn", "Body only"], 1), q("nav a is a…", ["ID selector", "Descendant combinator", "Pseudo-class", "Keyframe"], 1)],
    ...pg('<p>Normal</p>\n<p class="highlight">Highlighted</p>\n<p id="title">Unique title</p>', "p { color: navy; }\n.highlight { color: orange; font-weight: bold; }\n#title { color: crimson; font-size: 1.5rem; }"),
  }),

  L("cascade-inheritance", "Cascade & Inheritance", "css", "base", 4, 20, {
    summary: "The cascade resolves conflicting rules. Inheritance passes some properties (color, font) from parent to child.",
    objectives: ["Explain the CSS cascade order", "Know which properties inherit", "Use inherit keyword", "Reset inherited styles when needed"],
    whatIs: `**Cascade** = order rules are applied when multiple match:
1. Origin (browser < author < !important)
2. Specificity
3. Source order (later wins)

**Inheritance**: children inherit \`color\`, \`font-family\`, \`line-height\` from parents. They do NOT inherit \`margin\`, \`padding\`, \`border\`.`,
    whyUse: "Understanding cascade fixes 'why won't my style apply'. Inheritance lets you set body font once instead of every element.",
    whenToUse: "Set typography on body or :root. Override on specific components. Use \`all: unset\` or \`inherit\` to reset form elements.",
    steps: [
      { title: "Set body defaults", body: "body { font-family: system-ui; color: #333; }" },
      { title: "Children inherit color", body: "p, li inherit body color automatically" },
      { title: "Override locally", body: ".muted { color: #94a3b8; }" },
      { title: "Check DevTools", body: "Strikethrough = overridden rule" },
      { title: "Avoid !important", body: "Fix specificity instead" },
    ],
    example: `\`\`\`css
body {
  font-family: Georgia, serif;
  color: #1e293b;
}
.muted { color: #94a3b8; }
button { font: inherit; } /* forms don't inherit font by default */
\`\`\``,
    realWorld: "Design systems set CSS variables on :root — inherited everywhere via var(--color-primary).",
    commonMistakes: "1. **Expecting margin to inherit** — it doesn't\n2. **!important as first fix** — learn specificity first\n3. **Not checking strikethrough rules** in DevTools",
    tryIt: "Set body color to blue. Add .accent that overrides to green. Use font: inherit on button.",
    quiz: [q("Later rules in the file…", ["Always lose", "Win if specificity equal", "Never apply", "Only on mobile"], 1), q("color property…", ["Never inherits", "Inherits from parent", "Only on div", "Requires !important"], 1), q("margin on parent…", ["Auto-inherited by children", "Not inherited", "Doubled on children", "Becomes padding"], 1)],
    ...pg("<body><p>Inherited color</p><p class='muted'>Muted</p><button>Button</button></body>", "body { color: #1e40af; font-family: Georgia, serif; padding: 2rem; }\n.muted { color: #94a3b8; }\nbutton { font: inherit; margin-top: 1rem; }"),
  }),

  L("box-model", "The Box Model", "css", "base", 5, 24, {
    summary: "Every element is a box: content → padding → border → margin. Master box-sizing to fix layout bugs.",
    objectives: ["Draw the four box layers", "Use padding and margin correctly", "Set border and box-sizing", "Fix width overflow with border-box"],
    whatIs: `\`\`\`
┌─ margin (outside spacing)
│ ┌─ border
│ │ ┌─ padding (inside spacing)
│ │ │ ┌─ content (width × height)
\`\`\`

Default \`box-sizing: content-box\` — width excludes padding/border.
\`box-sizing: border-box\` — width includes padding + border (easier layouts).`,
    whyUse: "90% of CSS layout bugs are box model issues — elements wider than expected, collapsing margins, padding breaking grids.",
    whenToUse: "Always set \`* { box-sizing: border-box; }\` in resets. Use margin for space between siblings, padding for space inside a card.",
    steps: [
      { title: "Add padding", body: "Space inside the border — .card { padding: 1rem; }" },
      { title: "Add margin", body: "Space outside — .card { margin: 1rem 0; }" },
      { title: "Add border", body: "border: 1px solid #ccc" },
      { title: "border-box", body: "width: 200px stays 200px total" },
      { title: "Inspect in DevTools", body: "Box Model diagram shows all layers" },
    ],
    example: `\`\`\`css
*, *::before, *::after { box-sizing: border-box; }
.box {
  width: 200px;
  padding: 20px;
  border: 3px solid #2563eb;
  margin: 16px;
  background: #dbeafe;
}
\`\`\``,
    realWorld: "Every CSS framework reset includes border-box. Flexbox/Grid children sizing depends on box model.",
    commonMistakes: "1. **content-box surprises** — 200px + 40px padding = 240px total\n2. **Margin collapse** — adjacent vertical margins merge\n3. **Padding on inline elements** — limited on span, use inline-block",
    tryIt: "Toggle box-sizing between content-box and border-box. Watch total width change in DevTools.",
    quiz: [q("Padding is…", ["Outside the border", "Inside the border", "Same as margin", "Only for images"], 1), q("border-box means width includes…", ["Only content", "Content + padding + border", "Margin too", "Nothing"], 1), q("Space between two cards uses…", ["padding", "margin", "border only", "z-index"], 1)],
    ...pg('<div class="box">Box 1</div>\n<div class="box">Box 2</div>', "*, *::before, *::after { box-sizing: border-box; }\n.box { width: 200px; padding: 20px; border: 3px solid #2563eb; margin: 16px; background: #dbeafe; }"),
  }),

  L("colors", "Colors (Hex, RGB, HSL)", "css", "base", 6, 20, {
    summary: "Set colors with named values, hex, rgb(), rgba(), hsl(), and hsla() — HSL is easiest for design tweaks.",
    objectives: ["Use hex and rgb color values", "Add transparency with alpha", "Use hsl for intuitive adjustments", "Apply color to text and backgrounds"],
    whatIs: `| Format | Example | Notes |
|--------|---------|-------|
| Named | \`red\`, \`steelblue\` | Limited palette |
| Hex | \`#2563eb\` | Most common in design |
| RGB | \`rgb(37, 99, 235)\` | Readable channels |
| RGBA | \`rgba(0,0,0,0.5)\` | Alpha = opacity |
| HSL | \`hsl(220, 90%, 56%)\` | Hue, Saturation, Lightness |`,
    whyUse: "Color builds brand identity. HSL lets you lighten/darken without a color picker — change L% only.",
    whenToUse: "Text color, backgrounds, borders, shadows. Use rgba/hsla for overlays. CSS variables store brand colors.",
    steps: [
      { title: "Hex for brand", body: "#1e40af — copy from Figma" },
      { title: "HSL for variants", body: "Same hue, lower L% = darker shade" },
      { title: "Alpha overlays", body: "background: rgba(0,0,0,0.4)" },
      { title: "Contrast check", body: "WCAG: 4.5:1 ratio for body text" },
      { title: "CSS variables", body: "--primary: #2563eb; color: var(--primary)" },
    ],
    example: `\`\`\`css
:root {
  --primary: #2563eb;
  --primary-dark: hsl(220, 90%, 40%);
}
body { color: #1e293b; background: #f8fafc; }
.badge { background: var(--primary); color: white; }
.overlay { background: rgba(0, 0, 0, 0.5); }
\`\`\``,
    realWorld: "Tailwind palette (blue-500, slate-800) maps to hex. Dark mode toggles CSS variables.",
    commonMistakes: "1. **Low contrast text** — gray on gray fails a11y\n2. **Only using named colors** — limited\n3. **Forgetting alpha** — overlays need rgba/hsla",
    tryIt: "Create --accent in :root. Build a badge with that color. Add a semi-transparent overlay div.",
    quiz: [q("hsl(0, 100%, 50%) is…", ["Blue", "Red", "Green", "Transparent"], 1), q("#fff is…", ["Black", "White", "Red", "Gray"], 1), q("Alpha controls…", ["Font size", "Opacity/transparency", "Margin", "Z-index"], 1)],
    ...pg('<span class="badge">New</span>\n<div class="overlay">Overlay text</div>', ":root { --primary: #2563eb; }\nbody { padding: 2rem; font-family: system-ui; }\n.badge { background: var(--primary); color: white; padding: 0.25rem 0.75rem; border-radius: 999px; }\n.overlay { background: rgba(0,0,0,0.5); color: white; padding: 1rem; margin-top: 1rem; border-radius: 8px; }"),
  }),

  L("typography", "Typography & Fonts", "css", "base", 7, 24, {
    summary: "Control fonts, sizes, weights, line-height, and spacing — typography makes content readable.",
    objectives: ["Set font-family stacks", "Use rem/em for scalable sizes", "Control weight and line-height", "Load Google Fonts"],
    whatIs: `Key properties:
- \`font-family\` — stack: \`'Inter', system-ui, sans-serif\`
- \`font-size\` — prefer \`rem\` (relative to root)
- \`font-weight\` — 400 normal, 700 bold
- \`line-height\` — 1.5–1.7 for body text
- \`letter-spacing\`, \`text-transform\``,
    whyUse: "Bad typography makes great content unreadable. Professional sites limit to 2 font families and use consistent scale.",
    whenToUse: "Set body defaults first. Headings get larger size + bolder weight. Use max-width (~65ch) for readable line length.",
    steps: [
      { title: "System font stack", body: "font-family: system-ui, sans-serif — fast, native" },
      { title: "rem scale", body: "html { font-size: 16px; } h1 { font-size: 2.25rem; }" },
      { title: "line-height", body: "body { line-height: 1.6; }" },
      { title: "Google Fonts", body: "@import or <link> then font-family: 'Roboto'" },
      { title: "Limit fonts", body: "1 body + 1 display font max" },
    ],
    example: `\`\`\`css
body {
  font-family: system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.7;
  color: #334155;
  max-width: 65ch;
}
h1 {
  font-size: 2.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
\`\`\``,
    realWorld: "Medium, Substack, and documentation sites obsess over typography. This app uses Geist/system fonts.",
    commonMistakes: "1. **px only for font-size** — rem respects user zoom\n2. **line-height: 1 on body** — cramped text\n3. **Too many web fonts** — slows page load",
    tryIt: "Set h1 to 2.5rem and line-height 1.2. Add letter-spacing to uppercase labels.",
    quiz: [q("rem is relative to…", ["Parent element", "Root html font-size", "Viewport", "Body only"], 1), q("Good body line-height…", ["0.5", "1.6", "5", "50px always"], 1), q("font-weight: 700 is…", ["Light", "Bold", "Italic", "Underline"], 1)],
    ...pg("<h1>Beautiful Typography</h1>\n<p>Good typography makes content easy to read. Use system fonts for speed and clarity.</p>", "body { font-family: system-ui, sans-serif; color: #334155; line-height: 1.7; max-width: 60ch; margin: 2rem auto; padding: 0 1rem; }\nh1 { font-size: 2.25rem; color: #0f172a; letter-spacing: -0.02em; }"),
  }),

  L("text-styling", "Text Alignment & Decoration", "css", "base", 8, 18, {
    summary: "Align text, add underlines, transform case, and control spacing — polish UI copy and links.",
    objectives: ["Use text-align and vertical-align basics", "Apply text-decoration and text-transform", "Style links without hurting accessibility", "Use text-shadow sparingly"],
    whatIs: `- \`text-align\`: left, center, right, justify
- \`text-decoration\`: underline, line-through, none
- \`text-transform\`: uppercase, capitalize
- \`text-shadow\`: \`1px 1px 2px rgba(0,0,0,0.2)\``,
    whyUse: "Navigation centers, buttons uppercase, links underlined on hover — text styling communicates hierarchy.",
    whenToUse: "Center hero headings. Remove underline from nav links but keep on hover/focus. Uppercase small labels.",
    steps: [
      { title: "text-align", body: ".hero { text-align: center; }" },
      { title: "text-decoration", body: "a { text-decoration: none; } a:hover { text-decoration: underline; }" },
      { title: "text-transform", body: ".label { text-transform: uppercase; letter-spacing: 0.05em; }" },
      { title: "Keep focus visible", body: "a:focus { outline: 2px solid #2563eb; }" },
      { title: "text-shadow", body: "Subtle shadow on hero text over images" },
    ],
    example: `\`\`\`css
.hero { text-align: center; }
.nav a { text-decoration: none; color: #2563eb; }
.nav a:hover { text-decoration: underline; }
.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; }
\`\`\``,
    realWorld: "GitHub removes link underlines in nav but keeps color distinction. Marketing sites center hero copy.",
    commonMistakes: "1. **Removing all focus styles** — keyboard users lost\n2. **justify on narrow screens** — ugly gaps\n3. **uppercase long paragraphs** — hard to read",
    tryIt: "Style nav links: no underline default, underline on hover. Add uppercase .badge label.",
    quiz: [q("text-align: center centers…", ["The page margin", "Inline content in block", "Only images", "Border"], 1), q("text-decoration: none removes…", ["Font", "Underline", "Color", "Padding"], 1), q("Accessible links need…", ["No color difference", "Visible focus state", "Same as body text", "JavaScript"], 1)],
    ...pg('<nav class="nav"><a href="#">Home</a> <a href="#">About</a></nav>\n<p class="label">Featured</p>\n<h2 class="hero">Welcome</h2>', ".nav a { text-decoration: none; color: #2563eb; margin-right: 1rem; }\n.nav a:hover { text-decoration: underline; }\n.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; color: #64748b; }\n.hero { text-align: center; margin-top: 1rem; }"),
  }),

  L("backgrounds", "Backgrounds & Gradients", "css", "intermediate", 9, 22, {
    summary: "Color backgrounds, images, gradients, size, position, and attachment — hero sections and cards.",
    objectives: ["Set background-color and background-image", "Use linear-gradient", "Control background-size and position", "Layer multiple backgrounds"],
    whatIs: `\`\`\`css
.hero {
  background-color: #1e293b;
  background-image: linear-gradient(135deg, #2563eb, #7c3aed);
  background-size: cover;
  background-position: center;
}
\`\`\`

Shorthand: \`background: #fff url(bg.jpg) center/cover no-repeat;\``,
    whyUse: "Hero banners, card textures, and gradients define visual identity without extra HTML images.",
    whenToUse: "Gradients for heroes. background-size: cover for full-bleed images. Repeat patterns for subtle texture.",
    steps: [
      { title: "Solid color", body: "background-color: #f1f5f9" },
      { title: "Linear gradient", body: "linear-gradient(to right, #2563eb, #06b6d4)" },
      { title: "Background image", body: "url('image.jpg') with cover" },
      { title: "Position", body: "background-position: top center" },
      { title: "Contrast text", body: "Ensure readable text over backgrounds" },
    ],
    example: `\`\`\`css
.card {
  background: linear-gradient(145deg, #1e40af, #3b82f6);
  color: white;
  padding: 2rem;
  border-radius: 12px;
}
.pattern {
  background-image: url("data:image/svg+xml,...");
  background-repeat: repeat;
}
\`\`\``,
    realWorld: "Stripe and Linear use gradient heroes. Spotify uses dark backgrounds with album art.",
    commonMistakes: "1. **Huge background images** — optimize file size\n2. **Unreadable text on busy bg** — add overlay\n3. **Forgetting background-repeat** — images tile by default",
    tryIt: "Create a gradient card. Add a second class with background-size: cover on an image URL.",
    quiz: [q("background-size: cover…", ["Tiles image", "Fills element, may crop", "Hides image", "Only for colors"], 1), q("linear-gradient creates…", ["Border", "Smooth color transition", "Font", "Shadow"], 1), q("background shorthand sets…", ["Only color", "Multiple background properties", "HTML content", "Margin"], 1)],
    ...pg('<div class="card"><h2>Gradient Card</h2><p>Beautiful background</p></div>', ".card { background: linear-gradient(135deg, #1e40af, #7c3aed); color: white; padding: 2rem; border-radius: 12px; font-family: system-ui; }"),
  }),

  L("display-positioning", "Display & Positioning", "css", "base", 10, 26, {
    summary: "display controls layout mode. position places elements: static, relative, absolute, fixed, sticky.",
    objectives: ["Use display block, inline, inline-block, none", "Position elements with top/left", "Create fixed nav and sticky headers", "Understand stacking with z-index intro"],
    whatIs: `**display**: block (full width), inline (flows with text), inline-block, flex, grid, none

**position**:
| Value | Behavior |
|-------|----------|
| static | Default flow |
| relative | Offset from normal position |
| absolute | Relative to positioned ancestor |
| fixed | Viewport (stays on scroll) |
| sticky | Hybrid — scrolls until threshold |`,
    whyUse: "Fixed nav bars, modals, badges on cards, tooltips — all need positioning. display: none hides elements (better than visibility for toggles).",
    whenToUse: "- **fixed**: floating action button, cookie banner\n- **absolute**: icon inside button\n- **sticky**: table headers, section nav\n- **relative**: parent for absolute children",
    steps: [
      { title: "display: none", body: "Removes from layout — use for toggles" },
      { title: "position: relative", body: "Parent anchor for absolute child" },
      { title: "position: absolute", body: "top/right inside relative parent" },
      { title: "position: fixed", body: "bottom-right floating button" },
      { title: "z-index", body: "Higher stacks on top (needs position ≠ static)" },
    ],
    example: `\`\`\`css
.parent { position: relative; }
.badge {
  position: absolute;
  top: -8px; right: -8px;
  background: red; color: white;
}
.fab {
  position: fixed;
  bottom: 20px; right: 20px;
}
\`\`\``,
    realWorld: "Every modal overlay uses fixed + high z-index. Notification badges use absolute positioning.",
    commonMistakes: "1. **Absolute without relative parent** — positions vs viewport unexpectedly\n2. **z-index wars** — establish stacking contexts deliberately\n3. **Fixed on mobile** — address bar issues on iOS",
    tryIt: "Add a fixed button bottom-right. Put an absolute badge on a relative card.",
    quiz: [q("position: fixed is relative to…", ["Parent only", "Viewport", "First div", "Body margin"], 1), q("absolute positions relative to…", ["Always viewport", "Nearest positioned ancestor", "html only", "Random"], 1), q("display: none…", ["Hides but keeps space", "Removes from layout", "Makes transparent", "Adds border"], 1)],
    ...pg('<div class="parent">Card <span class="badge">3</span></div>\n<button class="fab">+</button>', ".parent { position: relative; background: #e0f2fe; padding: 2rem; border-radius: 8px; font-family: system-ui; }\n.badge { position: absolute; top: -8px; right: -8px; background: #ef4444; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; }\n.fab { position: fixed; bottom: 20px; right: 20px; width: 48px; height: 48px; border-radius: 50%; background: #2563eb; color: white; border: none; font-size: 24px; cursor: pointer; }"),
  }),

  L("flexbox", "Flexbox", "css", "base", 11, 28, {
    summary: "One-dimensional layouts — nav bars, centered content, equal columns, and card rows with display: flex.",
    objectives: ["Create flex containers and items", "Use justify-content and align-items", "Control flex-direction and gap", "Build a horizontal nav bar"],
    whatIs: `\`\`\`css
.container {
  display: flex;
  gap: 1rem;
  justify-content: center;  /* main axis */
  align-items: center;      /* cross axis */
}
.item { flex: 1; }
\`\`\`

**Main axis**: row (horizontal) or column (vertical) via flex-direction.`,
    whyUse: "Flexbox is the #1 tool for component layout — nav, toolbars, card footers, centering. Simpler than float hacks.",
    whenToUse: "Nav bars, row of cards, vertical centering, space-between headers. Use Grid when you need rows AND columns.",
    steps: [
      { title: "display: flex", body: "Parent becomes flex container" },
      { title: "justify-content", body: "center, space-between, flex-end" },
      { title: "align-items", body: "center vertically in row direction" },
      { title: "gap", body: "Modern spacing between items — prefer over margin hacks" },
      { title: "flex: 1", body: "Items grow to fill space equally" },
    ],
    example: `\`\`\`css
.nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; }
.cards { display: flex; gap: 1rem; flex-wrap: wrap; }
.card { flex: 1; min-width: 200px; padding: 1rem; }
\`\`\``,
    realWorld: "Bootstrap navbar, every React component library toolbar, and this app's sidebar use flexbox.",
    commonMistakes: "1. **Forgetting flex on parent** — children won't flex\n2. **align-items default stretch** — can stretch cards oddly\n3. **Using flex for full page grid** — Grid is better for 2D",
    tryIt: "Build a nav: logo left, links right with space-between. Add three equal cards with flex: 1.",
    quiz: [q("justify-content aligns on…", ["Cross axis", "Main axis", "Z axis", "Diagonal"], 1), q("display: flex goes on…", ["Each child", "Parent container", "body only", "img only"], 1), q("gap replaces…", ["HTML tags", "Margin hacks between flex items", "JavaScript", "Fonts"], 1)],
    ...pg('<nav class="nav"><span>Logo</span><div class="links"><a href="#">Home</a><a href="#">About</a></div></nav>\n<div class="cards"><div class="card">A</div><div class="card">B</div><div class="card">C</div></div>', ".nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #1e293b; color: white; font-family: system-ui; }\n.links a { color: #93c5fd; margin-left: 1rem; text-decoration: none; }\n.cards { display: flex; gap: 1rem; padding: 1rem; }\n.card { flex: 1; padding: 1.5rem; background: #3b82f6; color: white; text-align: center; border-radius: 8px; }"),
  }),

  L("css-grid", "CSS Grid", "css", "base", 12, 28, {
    summary: "Two-dimensional layouts with rows and columns — dashboards, galleries, and full page structures.",
    objectives: ["Create grid with template-columns and rows", "Use fr units and gap", "Span cells with grid-column", "Combine Grid page layout with Flexbox components"],
    whatIs: `\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.sidebar { grid-column: span 1; }
.hero { grid-column: span 2; }
\`\`\`

\`1fr\` = one fraction of available space.`,
    whyUse: "Grid handles page layouts (header, sidebar, main, footer) in one container. No nested flex hacks for 2D.",
    whenToUse: "Photo galleries, dashboards, holy-grail layouts, form label+input pairs. Flexbox inside grid cells for component internals.",
    steps: [
      { title: "display: grid", body: "Container for rows + columns" },
      { title: "template-columns", body: "repeat(3, 1fr) or 200px 1fr" },
      { title: "gap", body: "Row and column gutters" },
      { title: "grid-column span", body: "Item spans multiple columns" },
      { title: "Responsive grid", body: "repeat(auto-fit, minmax(250px, 1fr))" },
    ],
    example: `\`\`\`css
.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}
\`\`\``,
    realWorld: "Pinterest masonry-style layouts, admin dashboards, and CSS Grid on roadmap.sh portfolio project.",
    commonMistakes: "1. **Grid for single row** — flex is simpler\n2. **Fixed px columns on mobile** — use minmax + auto-fit\n3. **Not naming areas** — grid-template-areas helps readability",
    tryIt: "Build a 3-column gallery. Make one cell span 2 columns. Try auto-fit minmax.",
    quiz: [q("Grid is best for…", ["One row only", "2D rows and columns", "Database", "Animations only"], 1), q("1fr means…", ["1 pixel", "One fraction of space", "1 font", "1 frame"], 1), q("auto-fit minmax helps…", ["Print styles", "Responsive columns", "SQL queries", "Git"], 1)],
    ...pg('<div class="grid"><div class="cell">A</div><div class="cell wide">B (wide)</div><div class="cell">C</div><div class="cell">D</div><div class="cell">E</div><div class="cell">F</div></div>', ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding: 2rem; font-family: system-ui; }\n.cell { background: #8b5cf6; color: white; padding: 2rem; text-align: center; border-radius: 8px; }\n.wide { grid-column: span 2; background: #6d28d9; }"),
  }),

  L("responsive-design", "Responsive Design & Media Queries", "css", "intermediate", 13, 26, {
    summary: "Adapt layouts to screen size with media queries, fluid units, and mobile-first CSS.",
    objectives: ["Write min-width media queries", "Use mobile-first approach", "Hide/show elements per breakpoint", "Make typography and grids responsive"],
    whatIs: `\`\`\`css
/* Mobile-first: base styles, then enhance */
.container { padding: 1rem; }

@media (min-width: 768px) {
  .container { max-width: 720px; margin: 0 auto; }
  .sidebar { display: block; }
}

@media (min-width: 1024px) {
  .container { max-width: 960px; }
}
\`\`\`

Pair with HTML viewport meta tag.`,
    whyUse: "60%+ traffic is mobile. Responsive CSS is mandatory — Google ranks mobile-friendly sites higher.",
    whenToUse: "Every production site. Breakpoints at 640px, 768px, 1024px are common. Use clamp() for fluid typography.",
    steps: [
      { title: "Mobile-first base", body: "Single column default" },
      { title: "min-width queries", body: "Add columns at tablet/desktop" },
      { title: "Fluid units", body: "%, vw, rem, clamp()" },
      { title: "Test DevTools", body: "Toggle device toolbar — iPhone, iPad" },
      { title: "Hide sidebar mobile", body: ".sidebar { display: none; } then show at 768px" },
    ],
    example: `\`\`\`css
h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }
.grid { grid-template-columns: 1fr; }
@media (min-width: 768px) {
  .grid { grid-template-columns: 1fr 1fr; }
}
\`\`\``,
    realWorld: "roadmap.sh portfolio project requires responsive nav and contact form. Every SaaS marketing site is mobile-first.",
    commonMistakes: "1. **Desktop-first max-width** — mobile-first is cleaner\n2. **No viewport meta** — mobile renders desktop zoomed out\n3. **Too many breakpoints** — 3–4 is enough",
    tryIt: "Start single-column grid. At 600px min-width, switch to 2 columns. Use clamp on h1.",
    quiz: [q("Mobile-first means…", ["Desktop styles first", "Base mobile, enhance larger screens", "No media queries", "Mobile only site"], 1), q("@media (min-width: 768px) applies when…", ["Screen narrower than 768", "768px and wider", "Always", "Print only"], 1), q("clamp() provides…", ["Fixed px only", "Fluid min-preferred-max sizing", "Database size", "Border width"], 1)],
    ...pg('<h1>Responsive</h1>\n<div class="grid"><div class="cell">1</div><div class="cell">2</div><div class="cell">3</div><div class="cell">4</div></div>', "h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); font-family: system-ui; padding: 1rem; }\n.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; padding: 1rem; }\n.cell { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 8px; }\n@media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } }"),
  }),

  L("css-variables", "CSS Variables (Custom Properties)", "css", "intermediate", 14, 20, {
    summary: "Define reusable values with --name and var() — themes, spacing scales, and dark mode.",
    objectives: ["Declare variables on :root", "Use var() with fallbacks", "Build a simple theme toggle concept", "Scope variables to components"],
    whatIs: `\`\`\`css
:root {
  --primary: #2563eb;
  --spacing: 1rem;
  --radius: 8px;
}
.button {
  background: var(--primary);
  padding: var(--spacing);
  border-radius: var(--radius);
}
\`\`\`

Variables cascade and inherit — override in .dark { --primary: #60a5fa; }`,
    whyUse: "Change entire theme by updating :root. Design tokens in Figma map to CSS variables.",
    whenToUse: "Brand colors, spacing scale, dark mode, component libraries. Prefer over Sass variables for runtime theming.",
    steps: [
      { title: "Define on :root", body: "--color-text: #1e293b;" },
      { title: "Use var()", body: "color: var(--color-text);" },
      { title: "Fallback", body: "var(--missing, #000)" },
      { title: "Dark theme", body: ".dark { --color-bg: #0f172a; }" },
      { title: "Scope locally", body: ".card { --card-padding: 1.5rem; }" },
    ],
    example: `\`\`\`css
:root { --bg: #ffffff; --text: #0f172a; --accent: #2563eb; }
body { background: var(--bg); color: var(--text); }
.btn { background: var(--accent); color: white; padding: 0.5rem 1rem; }
\`\`\``,
    realWorld: "shadcn/ui and this DevLearn app use CSS variables for theming. Dark mode toggles class on html.",
    commonMistakes: "1. **Variables without fallback** — broken if undefined\n2. **Naming chaos** — use --color-, --spacing- prefixes\n3. **Expecting Sass-style math** — use calc() instead",
    tryIt: "Create --accent and use on button. Add .dark class styles that override --bg and --text.",
    quiz: [q("CSS variables start with…", ["$", "--", "@", "#"], 1), q("var(--x, blue) means…", ["Always blue", "Use --x or fallback blue", "Invalid", "Import"], 1), q("Variables are great for…", ["SQL", "Theming and design tokens", "Git", "HTML structure"], 1)],
    ...pg('<button class="btn">Primary</button>\n<p>Themed with CSS variables</p>', ":root { --bg: #f8fafc; --text: #0f172a; --accent: #2563eb; }\nbody { background: var(--bg); color: var(--text); font-family: system-ui; padding: 2rem; }\n.btn { background: var(--accent); color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; }"),
  }),

  L("pseudo-classes-elements", "Pseudo-classes & Pseudo-elements", "css", "intermediate", 15, 22, {
    summary: ":hover, :focus, :nth-child, ::before, ::after — style states and generated content.",
    objectives: ["Style hover and focus states", "Use :nth-child for zebra rows", "Add ::before decorative content", "Style form states :valid :invalid"],
    whatIs: `**Pseudo-classes** (single colon): element state
- \`:hover\`, \`:focus\`, \`:active\`
- \`:nth-child(odd)\`, \`:first-child\`
- \`:not(.excluded)\`

**Pseudo-elements** (double colon): generated parts
- \`::before\`, \`::after\` — decorative content
- \`::placeholder\`, \`::selection\``,
    whyUse: "Interactive UI requires hover/focus. Tables use nth-child for stripes. ::after adds icons without extra HTML.",
    whenToUse: "Buttons, links, form validation states, list styling, tooltips. ::before for required asterisks.",
    steps: [
      { title: ":hover", body: "button:hover { background: darker; }" },
      { title: ":focus-visible", body: "Keyboard focus ring — a11y" },
      { title: ":nth-child", body: "tr:nth-child(even) { background: #f8fafc; }" },
      { title: "::after", body: 'content: "→"; margin-left: 0.25rem;' },
      { title: ":invalid", body: "input:invalid { border-color: red; }" },
    ],
    example: `\`\`\`css
a:hover { color: #1d4ed8; }
tr:nth-child(even) { background: #f1f5f9; }
.link::after { content: " →"; }
input:focus { outline: 2px solid #2563eb; }
\`\`\``,
    realWorld: "Every design system documents hover/focus states. Data tables stripe with nth-child.",
    commonMistakes: "1. **:hover only, no :focus** — keyboard users excluded\n2. **content without ::before/after** — required for generated content\n3. **Overusing ::before** — hurts accessibility if decorative",
    tryIt: "Zebra-stripe a table with nth-child. Add ::after arrow on links. Style input:focus.",
    quiz: [q("::before requires…", ["JavaScript", "content property", "id attribute", "float"], 1), q(":nth-child(even) selects…", ["First row", "Even-numbered siblings", "Last child only", "All divs"], 1), q(":focus-visible helps…", ["Database", "Keyboard accessibility", "Images only", "npm"], 1)],
    ...pg('<table><tr><th>Name</th><th>Score</th></tr><tr><td>Alice</td><td>95</td></tr><tr><td>Bob</td><td>88</td></tr><tr><td>Carol</td><td>92</td></tr></table>\n<a class="link" href="#">Learn more</a>', "table { border-collapse: collapse; width: 100%; font-family: system-ui; margin-bottom: 1rem; }\nth, td { border: 1px solid #e2e8f0; padding: 0.5rem; }\ntr:nth-child(even) { background: #f8fafc; }\n.link { color: #2563eb; text-decoration: none; }\n.link::after { content: ' →'; }\n.link:hover { color: #1d4ed8; }"),
  }),

  L("transitions", "CSS Transitions", "css", "intermediate", 16, 20, {
    summary: "Smooth property changes over time — hover effects, fades, and micro-interactions.",
    objectives: ["Use transition property, duration, timing", "Animate hover state changes", "Choose which properties to transition", "Avoid transitioning layout properties"],
    whatIs: `\`\`\`css
.button {
  background: #2563eb;
  transition: background 0.3s ease, transform 0.2s ease;
}
.button:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}
\`\`\`

Only animates **between two states** — not multi-step (use @keyframes for that).`,
    whyUse: "Transitions feel polished. Instant hover snaps feel cheap. 150–300ms is the sweet spot.",
    whenToUse: "Button hovers, color fades, opacity modals, scale on cards. Transition opacity + transform (GPU-friendly).",
    steps: [
      { title: "Pick property", body: "transition: background 0.3s ease" },
      { title: "Set duration", body: "0.2s snappy, 0.5s slow" },
      { title: "timing-function", body: "ease, ease-out, cubic-bezier" },
      { title: "Define end state", body: ":hover { background: darker; }" },
      { title: "Prefer transform", body: "Smoother than top/left animation" },
    ],
    example: `\`\`\`css
.card {
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.15);
}
\`\`\``,
    realWorld: "Stripe buttons, Apple product cards, and Material Design all use subtle transitions.",
    commonMistakes: "1. **transition: all** — animates everything, performance hit\n2. **Too slow (1s+)** — feels laggy\n3. **Transitioning width/height** — causes layout thrashing",
    tryIt: "Add hover lift + shadow on .card. Transition color on button over 0.25s.",
    quiz: [q("Transitions need…", ["JavaScript loop", "Start and end state", "SQL", "iframe"], 1), q("GPU-friendly properties…", ["width, height", "transform, opacity", "display", "float"], 1), q("0.3s duration is…", ["300 milliseconds", "3 seconds", "30 seconds", "Instant"], 0)],
    ...pg('<button class="btn">Hover me</button>\n<div class="card">Card with hover lift</div>', ".btn { background: #2563eb; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; transition: background 0.25s ease; font-family: system-ui; }\n.btn:hover { background: #1d4ed8; }\n.card { margin-top: 1.5rem; padding: 2rem; background: #f1f5f9; border-radius: 12px; transition: transform 0.3s ease, box-shadow 0.3s ease; }\n.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }"),
  }),

  L("transforms", "CSS Transforms", "css", "intermediate", 17, 20, {
    summary: "Rotate, scale, skew, and translate elements without affecting document flow.",
    objectives: ["Use translate, scale, rotate", "Combine transforms", "Set transform-origin", "Pair with transitions for animation"],
    whatIs: `\`\`\`css
.icon { transform: rotate(45deg); }
.zoom:hover { transform: scale(1.05); }
.slide { transform: translateX(20px); }
.combo { transform: translate(-50%, -50%) rotate(15deg); }
\`\`\`

\`transform-origin\` changes pivot point (default: center).`,
    whyUse: "Center modals with translate(-50%, -50%). Flip cards. Icon animations. Does not trigger layout reflow (unlike margin).",
    whenToUse: "Hover scale on cards, loading spinners (rotate), slide-in panels, 3D flip buttons.",
    steps: [
      { title: "translate", body: "Move without affecting siblings" },
      { title: "scale", body: "1.05 subtle zoom on hover" },
      { title: "rotate", body: "Spin icons, chevrons" },
      { title: "transform-origin", body: "top left for hinge effect" },
      { title: "Combine", body: "Multiple functions in one transform" },
    ],
    example: `\`\`\`css
.badge:hover { transform: scale(1.1); }
.spinner { animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
\`\`\``,
    realWorld: "Hamburger menu → X icon uses rotate. Image galleries zoom with scale on hover.",
    commonMistakes: "1. **Using margin for centering animation** — use transform\n2. **Forgetting transform-origin** — rotation looks wrong\n3. **Scale making text blurry** — subtle values only",
    tryIt: "Hover scale a card to 1.05. Rotate a square 45deg. Center a box with translate.",
    quiz: [q("transform: translateY(-10px) moves…", ["Horizontally", "Up 10px", "Down 10px", "Z-axis only"], 1), q("scale(1.1) makes element…", ["10% smaller", "10% larger", "Invisible", "Circular"], 1), q("Transform affects layout flow…", ["Always reflows page", "No — visual only", "Removes element", "Changes HTML"], 1)],
    ...pg('<div class="box">Hover to scale</div>\n<div class="diamond">◆</div>', ".box { display: inline-block; padding: 2rem; background: #3b82f6; color: white; border-radius: 8px; transition: transform 0.3s; font-family: system-ui; margin: 1rem; }\n.box:hover { transform: scale(1.05); }\n.diamond { display: inline-block; margin: 1rem; font-size: 2rem; color: #8b5cf6; transform: rotate(45deg); }"),
  }),

  L("animations-keyframes", "Animations & @keyframes", "css", "advanced", 18, 24, {
    summary: "Multi-step animations with @keyframes — loaders, attention pulses, and entrance effects.",
    objectives: ["Define @keyframes steps", "Use animation shorthand", "Control iteration and direction", "Build a loading spinner"],
    whatIs: `\`\`\`css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.enter {
  animation: fadeIn 0.6s ease forwards;
}
\`\`\`

Unlike transitions, keyframes define **multiple steps** and can loop.`,
    whyUse: "Loading spinners, skeleton screens, pulse notifications, page entrance — keyframes power UI motion.",
    whenToUse: "Spinners (infinite), one-shot entrances (forwards), attention pulses. Respect prefers-reduced-motion.",
    steps: [
      { title: "Define keyframes", body: "@keyframes name { from {} to {} }" },
      { title: "Apply animation", body: "animation: name 1s ease infinite" },
      { title: "Spinner", body: "rotate 360deg with linear infinite" },
      { title: "forwards fill mode", body: "Keeps end state after animation" },
      { title: "Reduced motion", body: "@media (prefers-reduced-motion: reduce) { animation: none; }" },
    ],
    example: `\`\`\`css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.dot { animation: pulse 1.5s ease infinite; }
\`\`\``,
    realWorld: "Slack loading dots, skeleton UIs on Facebook, YouTube progress shimmer.",
    commonMistakes: "1. **Animations everywhere** — distracting\n2. **Ignoring prefers-reduced-motion** — accessibility fail\n3. **Confusing transition vs animation** — different use cases",
    tryIt: "Create fadeIn on page load. Build a spinning circle loader with border trick.",
    quiz: [q("@keyframes defines…", ["HTML structure", "Multi-step animation", "SQL query", "Font"], 1), q("animation: spin 1s linear infinite…", ["Runs once", "Loops forever", "Never runs", "Only on hover"], 1), q("prefers-reduced-motion respects…", ["Screen size", "User motion sensitivity", "Color theme", "Language"], 1)],
    ...pg('<div class="loader"></div>\n<p class="fade">Animated content</p>', ".loader { width: 40px; height: 40px; border: 4px solid #e2e8f0; border-top-color: #2563eb; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 2rem; }\n@keyframes spin { to { transform: rotate(360deg); } }\n.fade { font-family: system-ui; animation: fadeIn 0.8s ease; }\n@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }"),
  }),

  L("z-index-stacking", "Z-Index & Stacking Context", "css", "advanced", 19, 20, {
    summary: "Control which elements appear on top — modals, dropdowns, and tooltips need stacking context knowledge.",
    objectives: ["Use z-index with positioned elements", "Understand stacking contexts", "Layer modals over content", "Debug z-index conflicts"],
    whatIs: `**z-index** only works on positioned elements (not static).

Stacking contexts isolate layers — a child with z-index: 9999 cannot escape a parent with lower context.

Typical layers:
- Content: 0
- Dropdown: 100
- Sticky header: 200
- Modal overlay: 1000`,
    whyUse: "Dropdown hidden behind card? Modal under sidebar? z-index bugs block shipping UI components.",
    whenToUse: "Modals, tooltips, sticky headers, map markers, toast notifications.",
    steps: [
      { title: "position + z-index", body: "Both required — static ignores z-index" },
      { title: "Establish layers", body: "Document z-index scale in design system" },
      { title: "Modal pattern", body: "Overlay z-index: 1000, content above" },
      { title: "Find stacking context", body: "opacity < 1, transform, filter create new context" },
      { title: "Avoid 99999", body: "Use systematic scale instead" },
    ],
    example: `\`\`\`css
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
}
.dropdown { position: absolute; z-index: 100; }
\`\`\``,
    realWorld: "Radix UI, Headless UI, and Material modals manage z-index and focus trap together.",
    commonMistakes: "1. **z-index without position** — no effect\n2. **99999 arms race** — use layered scale\n3. **New stacking context surprises** — transform on parent traps children",
    tryIt: "Create overlay + modal box. Add dropdown that appears above card but below modal.",
    quiz: [q("z-index works on…", ["position: static only", "Positioned elements", "All elements always", "Text nodes"], 1), q("Higher z-index…", ["Always global top", "Within stacking context", "Hides element", "Changes color"], 1), q("Modal overlays typically use…", ["position: fixed", "display: table", "float: left", "list-style"], 0)],
    ...pg('<div class="card">Card <div class="dropdown">Menu</div></div>\n<div class="overlay"><div class="modal">Modal</div></div>', ".card { position: relative; background: #f1f5f9; padding: 2rem; margin: 2rem; font-family: system-ui; }\n.dropdown { position: absolute; top: 100%; left: 0; background: white; border: 1px solid #e2e8f0; padding: 0.5rem 1rem; z-index: 10; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }\n.overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 100; display: flex; align-items: center; justify-content: center; }\n.modal { background: white; padding: 2rem; border-radius: 12px; z-index: 101; }"),
  }),

  L("css-functions", "CSS Functions (calc, clamp, min, max)", "css", "advanced", 20, 20, {
    summary: "calc(), clamp(), min(), and max() — dynamic values that mix units and create fluid layouts.",
    objectives: ["Use calc() for mixed units", "Build fluid typography with clamp()", "Understand min() and max()", "Combine with CSS variables"],
    whatIs: `\`\`\`css
.sidebar { width: calc(100% - 250px); }
h1 { font-size: clamp(1.5rem, 2vw + 1rem, 3rem); }
.container { width: min(90vw, 1200px); }
padding: max(1rem, env(safe-area-inset-bottom));
\`\`\``,
    whyUse: "Responsive design without dozens of media queries. Sidebar + main = 100% with calc.",
    whenToUse: "Fluid type, responsive gutters, safe-area on notched phones, grid gaps that adapt.",
    steps: [
      { title: "calc()", body: "Mix % and px: calc(50% - 20px)" },
      { title: "clamp(min, preferred, max)", body: "Fluid with bounds" },
      { title: "min()/max()", body: "Pick smaller/larger of values" },
      { title: "Spaces required", body: "calc(100% - 2rem) — + and - need spaces" },
      { title: "With variables", body: "calc(var(--sidebar) + 1rem)" },
    ],
    example: `\`\`\`css
.hero h1 { font-size: clamp(2rem, 5vw, 4rem); }
.layout { width: min(100% - 2rem, 1100px); margin: 0 auto; }
\`\`\``,
    realWorld: "Modern CSS layout articles recommend clamp over 5 breakpoints for typography.",
    commonMistakes: "1. **calc(100%-2rem)** — missing spaces breaks rule\n2. **clamp with same min/max** — pointless\n3. **vw alone for body text** — can become unreadably small",
    tryIt: "Set h1 with clamp(1.5rem, 4vw, 3rem). Center container with min(90%, 800px).",
    quiz: [q("clamp(1rem, 5vw, 3rem) sets…", ["Fixed 1rem", "Fluid size with min/max bounds", "Only viewport width", "Border width"], 1), q("calc(100% - 2rem) needs…", ["No spaces", "Spaces around + and -", "JavaScript", "SQL"], 1), q("min(90vw, 800px) picks…", ["Always 90vw", "Smaller of the two values", "Larger value", "Random"], 1)],
    ...pg("<h1>Fluid Heading</h1>\n<div class='container'><p>Responsive container width</p></div>", "h1 { font-size: clamp(1.5rem, 4vw, 3rem); font-family: system-ui; padding: 1rem; }\n.container { width: min(90%, 800px); margin: 0 auto; padding: 1rem; background: #f1f5f9; border-radius: 8px; }"),
  }),

  L("container-queries", "Container Queries", "css", "advanced", 21, 20, {
    summary: "Style components based on their container size — not just viewport — for truly reusable cards.",
    objectives: ["Set container-type on parent", "Write @container rules", "Build responsive components", "Know container vs media queries"],
    whatIs: `\`\`\`css
.card-wrapper { container-type: inline-size; }
@container (min-width: 400px) {
  .card { display: flex; flex-direction: row; }
}
\`\`\`

Media queries = viewport. Container queries = parent width.`,
    whyUse: "A card in a narrow sidebar vs wide main area needs different layout — viewport media queries cannot know container width.",
    whenToUse: "Reusable components in design systems, dashboard widgets, embeddable cards.",
    steps: [
      { title: "container-type", body: "container-type: inline-size on wrapper" },
      { title: "@container query", body: "@container (min-width: 300px) { }" },
      { title: "Optional name", body: "container-name: sidebar for targeted queries" },
      { title: "Compare media query", body: "Media = screen; container = component" },
      { title: "Browser support", body: "Modern browsers — check caniuse" },
    ],
    example: `\`\`\`css
.wrapper { container-type: inline-size; max-width: 100%; }
@container (min-width: 350px) {
  .card { grid-template-columns: 120px 1fr; }
}
\`\`\``,
    realWorld: "roadmap.sh CSS track lists container queries as a modern skill. Design systems (Material, Polaris) adopt them.",
    commonMistakes: "1. **Forgetting container-type** — queries won't work\n2. **Using for page layout** — media queries still fine for page\n3. **No fallback** — provide base mobile layout",
    tryIt: "Resize the wrapper in DevTools. Card should switch layout at container breakpoint.",
    quiz: [q("Container queries respond to…", ["Viewport only", "Parent container size", "JavaScript", "User font size"], 1), q("container-type: inline-size tracks…", ["Height only", "Width", "Color", "Z-index"], 1), q("@container goes inside…", ["HTML", "CSS stylesheet", "package.json", "SQL"], 1)],
    ...pg('<div class="wrapper"><div class="card"><div class="thumb">IMG</div><div class="body"><h3>Title</h3><p>Description</p></div></div></div>', ".wrapper { container-type: inline-size; width: 100%; max-width: 500px; margin: 2rem auto; resize: horizontal; overflow: auto; border: 2px dashed #cbd5e1; padding: 1rem; }\n.card { display: grid; grid-template-columns: 1fr; gap: 1rem; background: #f8fafc; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.thumb { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 6px; }\n@container (min-width: 350px) { .card { grid-template-columns: 100px 1fr; } }"),
  }),

  L("css-architecture-bem", "CSS Architecture (BEM)", "css", "advanced", 22, 22, {
    summary: "BEM naming — Block__Element--Modifier — keeps large CSS codebases predictable and conflict-free.",
    objectives: ["Name blocks, elements, modifiers", "Avoid deep nesting in CSS", "Compare BEM to utility CSS", "Organize styles for teams"],
    whatIs: `**BEM** = Block Element Modifier

\`\`\`html
<div class="card card--featured">
  <h2 class="card__title">Title</h2>
  <p class="card__body">Text</p>
</div>
\`\`\`

\`\`\`css
.card { }
.card__title { }
.card--featured { }
\`\`\``,
    whyUse: "Global CSS conflicts destroy large projects. BEM makes selector purpose obvious. No .header .nav ul li a chains.",
    whenToUse: "Legacy CSS codebases, teams without CSS-in-JS. Less needed with CSS modules or Tailwind.",
    steps: [
      { title: "Block", body: "Standalone component: .card" },
      { title: "Element", body: "Part of block: .card__title" },
      { title: "Modifier", body: "Variant: .card--featured" },
      { title: "Flat selectors", body: ".card__title { } not .card .title" },
      { title: "Compare Tailwind", body: "Utilities vs semantic BEM classes" },
    ],
    example: `\`\`\`css
.btn { padding: 0.5rem 1rem; border-radius: 6px; }
.btn--primary { background: #2563eb; color: white; }
.btn--danger { background: #ef4444; color: white; }
\`\`\``,
    realWorld: "Yandex created BEM. Many enterprise codebases still use it. Tailwind is the modern alternative.",
    commonMistakes: "1. **BEM on every span** — over-naming\n2. **Mixing BEM with deep nesting** — defeats purpose\n3. **Modifier without block** — .--featured alone is wrong",
    tryIt: "Refactor .box .title to .card and .card__title. Add .card--highlight modifier.",
    quiz: [q("BEM modifier syntax…", [".card_featured", ".card--featured", ".card.featured", "#card-mod"], 1), q("card__title means…", ["Separate block", "Element inside card block", "Global title", "ID"], 1), q("BEM reduces…", ["HTML tags", "Selector conflicts and ambiguity", "JavaScript", "Images"], 1)],
    ...pg('<div class="card card--featured"><h2 class="card__title">Featured</h2><p class="card__body">BEM structure</p></div>', ".card { border: 1px solid #e2e8f0; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.card--featured { border-color: #2563eb; background: #eff6ff; }\n.card__title { margin: 0 0 0.5rem; font-size: 1.25rem; }\n.card__body { margin: 0; color: #475569; }"),
  }),

  L("tailwind-intro", "Tailwind CSS Intro", "css", "advanced", 23, 24, {
    summary: "Utility-first CSS — compose designs with classes like flex, p-4, bg-blue-500 instead of writing custom CSS.",
    objectives: ["Understand utility-first philosophy", "Read common Tailwind classes", "Know when Tailwind vs custom CSS", "See how this app uses Tailwind"],
    whatIs: `Tailwind provides **atomic utility classes**:

\`\`\`html
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  Click me
</button>
\`\`\`

No custom .btn CSS file — classes map to CSS properties. This DevLearn app uses Tailwind v4.`,
    whyUse: "Fast prototyping, consistent design tokens, no naming fatigue, tiny production CSS (PurgeCSS).",
    whenToUse: "React/Next.js apps, startups, design systems with constraints. Less ideal for hand-written static HTML emails.",
    steps: [
      { title: "Utility classes", body: "p-4 = padding, text-xl = font size" },
      { title: "Responsive prefixes", body: "md:flex lg:grid" },
      { title: "State variants", body: "hover:, focus:, dark:" },
      { title: "Config theme", body: "tailwind.config extends colors" },
      { title: "When to @apply", body: "Sparingly — prefer utilities in HTML" },
    ],
    example: `\`\`\`html
<div class="flex gap-4 p-6 bg-slate-900 text-white rounded-xl">
  <h1 class="text-2xl font-bold">Tailwind Card</h1>
</div>
\`\`\``,
    realWorld: "Vercel, GitHub Copilot UI, and thousands of Next.js startups use Tailwind. This learning platform is built with it.",
    commonMistakes: "1. **Long unreadable class strings** — extract components\n2. **Fighting Tailwind with custom CSS** — use theme extension\n3. **No Purge/content config** — huge CSS in production",
    tryIt: "Recreate a blue button using utility classes in the HTML panel (simulate Tailwind naming).",
    quiz: [q("Tailwind is…", ["A JavaScript framework", "Utility-first CSS", "A database", "HTML replacement"], 1), q("hover:bg-blue-700 means…", ["Always blue", "Darker blue on hover", "Remove background", "Mobile only"], 1), q("This DevLearn app uses…", ["Only inline CSS", "Tailwind CSS", "No CSS", "Flash"], 1)],
    ...pg('<div class="card"><h1>Utility Card</h1><button class="btn">Action</button></div>', "/* Simulating Tailwind utilities with plain CSS */\n.card { display: flex; flex-direction: column; gap: 1rem; padding: 1.5rem; background: #0f172a; color: white; border-radius: 12px; font-family: system-ui; max-width: 320px; margin: 2rem; }\n.card h1 { font-size: 1.5rem; font-weight: 700; margin: 0; }\n.btn { background: #3b82f6; color: white; font-weight: 600; padding: 0.5rem 1rem; border: none; border-radius: 6px; cursor: pointer; }\n.btn:hover { background: #1d4ed8; }"),
  }),

  L("css-accessibility", "CSS & Accessibility", "css", "advanced", 24, 22, {
    summary: "Focus styles, color contrast, motion preferences, and screen reader utilities — CSS affects a11y.",
    objectives: ["Style :focus-visible properly", "Meet WCAG contrast ratios", "Respect prefers-reduced-motion", "Use visually-hidden pattern"],
    whatIs: `- **Contrast**: 4.5:1 for normal text, 3:1 for large text
- **:focus-visible**: keyboard focus ring without mouse click ring
- **prefers-reduced-motion**: disable animations
- **.sr-only**: hide visually, keep for screen readers`,
    whyUse: "15%+ users have disabilities. Legal requirements (ADA, EAA). Good a11y improves UX for everyone.",
    whenToUse: "Every interactive component. Check contrast with DevTools or WebAIM. Never outline: none without replacement.",
    steps: [
      { title: "Focus ring", body: ":focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }" },
      { title: "Contrast check", body: "Light gray text on white often fails" },
      { title: "Reduced motion", body: "@media (prefers-reduced-motion: reduce) { * { animation: none; } }" },
      { title: "sr-only class", body: "Screen reader only text" },
      { title: "Target size", body: "44×44px minimum touch targets" },
    ],
    example: `\`\`\`css
:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}
\`\`\``,
    realWorld: "Government sites, banks, and Shopify themes must pass WCAG audits. Lighthouse accessibility score checks contrast.",
    commonMistakes: "1. **outline: none** — keyboard trap\n2. **Color alone for errors** — add icon/text\n3. **Tiny click targets** — mobile frustration",
    tryIt: "Tab through buttons — ensure visible focus. Add .sr-only label for icon button.",
    quiz: [q("WCAG contrast for body text…", ["1:1", "4.5:1 minimum", "No requirement", "20:1 only"], 1), q(":focus-visible shows focus for…", ["Mouse clicks only", "Keyboard navigation", "Print", "Images"], 1), q("prefers-reduced-motion helps users who…", ["Want more animation", "Are sensitive to motion", "Use large fonts", "Disable CSS"], 1)],
    ...pg('<button class="icon-btn" aria-label="Search"><span aria-hidden="true">🔍</span></button>\n<button class="text-btn">Tab to me</button>', ".icon-btn, .text-btn { padding: 0.75rem 1.25rem; margin: 0.5rem; font-size: 1rem; cursor: pointer; border-radius: 6px; border: 2px solid #2563eb; background: white; }\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 3px; }\n.text-btn { background: #2563eb; color: white; border-color: #2563eb; }"),
  }),

  L("css-performance", "CSS Performance", "css", "advanced", 25, 20, {
    summary: "Fast CSS — minimize file size, avoid expensive selectors, prefer transform/opacity animations.",
    objectives: ["Reduce CSS bundle size", "Avoid layout-thrashing properties", "Use content-visibility", "Critical CSS concept"],
    whatIs: `Performance tips:
- **Purge** unused CSS (Tailwind content paths)
- **Avoid** \`transition: all\` and animating width/height
- **Prefer** transform + opacity (compositor layer)
- **content-visibility: auto** — skip off-screen render
- **Limit** web fonts and @import chains`,
    whyUse: "CSS blocks rendering if in head. Huge stylesheets slow mobile. jank from layout animations hurts Core Web Vitals.",
    whenToUse: "Production builds, Lighthouse performance audits, mobile-first markets.",
    steps: [
      { title: "Audit bundle", body: "Coverage tab in DevTools — unused bytes" },
      { title: "GPU animations", body: "transform and opacity only" },
      { title: "Reduce specificity", body: "Faster matching, easier overrides" },
      { title: "Font display", body: "font-display: swap prevents invisible text" },
      { title: "Split critical CSS", body: "Above-fold inline or priority load" },
    ],
    example: `\`\`\`css
.offscreen-section { content-visibility: auto; contain-intrinsic-size: 0 500px; }
.animate { transition: transform 0.3s, opacity 0.3s; }
/* Avoid: transition: all 0.3s; */
\`\`\``,
    realWorld: "Google PageSpeed flags unused CSS. Shopify themes optimize critical CSS for LCP.",
    commonMistakes: "1. **@import chains** — serial loading delay\n2. **Animating top/left** — layout every frame\n3. **Huge global CSS** — split per route in Next.js",
    tryIt: "Change transition from 'all' to specific properties. Add content-visibility on a long section.",
    quiz: [q("GPU-friendly animations use…", ["width and height", "transform and opacity", "display", "float"], 1), q("PurgeCSS removes…", ["HTML tags", "Unused CSS classes", "JavaScript", "Images"], 1), q("content-visibility: auto helps…", ["Database", "Skip rendering off-screen content", "Fonts", "Git"], 1)],
    ...pg('<section class="heavy">Heavy content section</section>', ".heavy { content-visibility: auto; contain-intrinsic-size: 0 400px; padding: 2rem; background: #f1f5f9; margin: 2rem; font-family: system-ui; min-height: 400px; }\n.box { transition: transform 0.3s, opacity 0.3s; }\n.box:hover { transform: scale(1.02); }"),
  }),

  L("print-styles", "Print Styles", "css", "advanced", 26, 16, {
    summary: "@media print — hide nav, expand content, optimize typography for paper and PDF.",
    objectives: ["Write @media print rules", "Hide non-essential UI", "Adjust colors for print", "Page break control"],
    whatIs: `\`\`\`css
@media print {
  nav, .sidebar, .ads { display: none !important; }
  body { font-size: 12pt; color: #000; background: #fff; }
  a[href]::after { content: " (" attr(href) ")"; }
}
\`\`\``,
    whyUse: "Users print receipts, articles, documentation. Good print CSS = professional output.",
    whenToUse: "Blogs, invoices, documentation, legal pages. Test with Print Preview (Cmd+P).",
    steps: [
      { title: "@media print", body: "Separate block at end of CSS" },
      { title: "Hide chrome", body: "nav, footer ads, buttons" },
      { title: "Black on white", body: "Save ink, improve clarity" },
      { title: "page-break-inside", body: "Avoid splitting tables awkwardly" },
      { title: "Show URLs", body: "Optional a[href]::after for links" },
    ],
    example: `\`\`\`css
@media print {
  .no-print { display: none; }
  main { max-width: 100%; }
  h1 { font-size: 18pt; }
}
\`\`\``,
    realWorld: "Wikipedia, MDN, and government PDF exports rely on print stylesheets.",
    commonMistakes: "1. **Dark mode colors print** — unreadable on paper\n2. **Background images waste ink** — print-color-adjust or remove\n3. **Forgetting to hide nav** — wastes pages",
    tryIt: "Add .no-print to a nav element. Write @media print to hide it and set body to 12pt.",
    quiz: [q("@media print styles apply when…", ["Screen < 768px", "Printing or PDF", "Dark mode", "Hover"], 1), q("Typically hidden when printing…", ["Article text", "Navigation bars", "Headings", "Paragraphs"], 1), q("Print styles often use…", ["vw units only", "pt and physical units", "JavaScript", "Flexbox ban"], 1)],
    ...pg('<nav class="no-print">Site Nav</nav>\n<main><h1>Article</h1><p>Print-friendly content here.</p></main>', "nav { background: #1e293b; color: white; padding: 1rem; font-family: system-ui; }\nmain { padding: 2rem; max-width: 600px; font-family: Georgia, serif; }\n@media print { .no-print { display: none; } body { font-size: 12pt; } main { max-width: 100%; } }"),
  }),
];

export const cssLessons = applyAllDeepOverrides(_cssLessons, CSS_GENERATED, CSS_DEEP);
