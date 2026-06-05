import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** HTML intermediate & advanced — part 2 (lessons 14–26) */
export const HTML_PART2 = {
  "attributes-class-id": deep(
    22,
    "Global attributes like class, id, title, and hidden connect HTML to CSS, JavaScript, and accessibility. This lesson explains when to use class vs id and how attributes hook into the rest of your stack.",
    [
      "Use class for reusable styling and JS hooks",
      "Use id for unique page identifiers",
      "Apply title for tooltips and form hints",
      "Follow HTML attribute naming conventions",
    ],
    {
      whatIs: `### Key global attributes

| Attribute | Cardinality | Primary use |
|-----------|-------------|-------------|
| \`class\` | Many elements can share | CSS selectors, JS queries |
| \`id\` | **Unique per page** | Anchor targets, label association, ARIA |
| \`title\` | Any element | Tooltip on hover |
| \`lang\` | Usually on \`<html>\` | Language for screen readers |
| \`hidden\` | Any element | Hide from display and accessibility tree |

\`\`\`html
<button class="btn btn--primary" id="submit-btn" title="Save your changes">
  Save
</button>

<section id="pricing">
  <h2>Pricing</h2>
</section>

<a href="#pricing">Jump to pricing</a>
\`\`\`

### class vs id in CSS

\`\`\`css
.btn { padding: 0.5rem 1rem; }      /* class — reusable */
#submit-btn { font-weight: bold; }   /* id — unique, higher specificity */
\`\`\`

**Rule of thumb:** style with **class**, reserve **id** for uniqueness (anchors, form labels).`,
      whyUse: "- class enables design systems — one .btn class, many buttons\n- id links labels to inputs and anchor links to sections\n- Consistent naming makes CSS and JS maintainable",
      whenToUse: "class for any repeated pattern. id when exactly one element needs a unique hook per page.",
      steps: [
        { title: "Add classes", body: 'class="btn primary" — space-separated, multiple allowed.' },
        { title: "Add unique id", body: 'id="hero" — one per page, used in href="#hero".' },
        { title: "Link form labels", body: 'label for="email" + input id="email".' },
        { title: "title tooltips", body: "Brief hint on hover — not a replacement for visible labels." },
        { title: "Naming convention", body: "Lowercase, hyphens: btn-primary, not btnPrimary in HTML." },
      ],
      example: `\`\`\`html
<nav>
  <a href="#about" class="nav-link">About</a>
  <a href="#contact" class="nav-link">Contact</a>
</nav>

<section id="about">
  <h2>About</h2>
</section>

<label for="email">Email</label>
<input type="email" id="email" class="input-field">
\`\`\``,
      realWorld: "Bootstrap and Tailwind are class-based. Skip links target #main. Every accessible form pairs label for with input id.",
      commonMistakes: `1. **Duplicate ids** — invalid HTML, breaks getElementById and anchors
2. **Styling with ids** — hard to reuse, specificity wars with CSS
3. **Spaces in id** — use hyphens: user-profile not user profile
4. **CamelCase in HTML attributes** — use lowercase: data-user-id not data-userId`,
      tryIt: "Style multiple buttons with a shared class. Add a unique id for an anchor link target.",
      quiz: quiz5([
        q("class can appear on…", ["One element only", "Many elements", "Only div", "Only in CSS files"], 1),
        q("id must be…", ["Repeated freely", "Unique per page", "In footer only", "Uppercase"], 1),
        q("#pricing in CSS selects by…", ["Tag name", "id", "class", "Attribute only"], 1),
      ]),
    }
  ),

  "data-attributes": deep(
    22,
    "data-* attributes store custom metadata in valid HTML. JavaScript reads them through the dataset API — a clean pattern for behavior without invalid attributes or inline onclick handlers.",
    [
      "Write valid data-* attributes in HTML",
      "Read values with element.dataset in JavaScript",
      "Convert kebab-case names to camelCase in dataset",
      "Use data attributes for testing hooks",
    ],
    {
      whatIs: `### data-* syntax

Any attribute starting with \`data-\` is valid in HTML5:

\`\`\`html
<button data-action="delete" data-item-id="42">Delete</button>
<div data-state="collapsed" data-count="3">Toggle</div>
\`\`\`

### dataset API

HTML \`data-item-id\` becomes JavaScript \`dataset.itemId\`:

\`\`\`javascript
const btn = document.querySelector('button');
btn.dataset.action;   // "delete"
btn.dataset.itemId;   // "42" — always a string!

btn.dataset.count = '5'; // updates data-count="5"
\`\`\`

### CSS attribute selectors (optional)

\`\`\`css
[data-state="open"] { display: block; }
[data-state="collapsed"] { display: none; }
\`\`\``,
      whyUse: "- Valid HTML5 — unlike random custom attributes\n- Separates data from behavior — JS reads dataset instead of parsing classes\n- Testing libraries use data-testid for stable selectors",
      whenToUse: "Toggle states, record IDs, i18n keys, analytics flags. React Testing Library encourages data-testid.",
      steps: [
        { title: "Name attributes", body: "data-product-id, data-action — lowercase, hyphens." },
        { title: "Read in JS", body: "element.dataset.productId — note camelCase conversion." },
        { title: "Remember strings", body: "dataset values are always strings — parseInt for numbers." },
        { title: "Update from JS", body: "element.dataset.count = '10' updates the HTML attribute." },
        { title: "Avoid huge payloads", body: "Don't store large JSON — use JS objects for big data." },
      ],
      example: `\`\`\`html
<ul>
  <li data-priority="high">Fix login bug</li>
  <li data-priority="low">Update readme</li>
</ul>
\`\`\`

\`\`\`javascript
document.querySelectorAll('[data-priority="high"]')
  .forEach(el => el.style.fontWeight = 'bold');
\`\`\``,
      realWorld: "Bootstrap 5 uses data-bs-toggle. Cypress and Testing Library use data-testid. Chart.js reads data-values from canvas.",
      commonMistakes: `1. **Invalid custom attrs** (foo="bar") — not valid HTML5
2. **Forgetting dataset returns strings** — parse numbers and booleans
3. **Storing secrets in data attributes** — visible in DOM and source
4. **Huge JSON blobs** — slows DOM, hard to debug`,
      tryIt: "Add data-count to a button. Use JavaScript to increment and display the count on each click.",
      quiz: quiz5([
        q("data-user-id becomes dataset…", ["user-id", "userId", "userid", "UserId"], 1),
        q("data-* attributes are…", ["Invalid HTML5", "Valid custom metadata", "CSS-only", "SQL fields"], 1),
        q("dataset values are always…", ["Numbers", "Strings", "Booleans", "DOM nodes"], 1),
      ]),
    }
  ),

  "linking-css": deep(
    22,
    "HTML connects to CSS three ways: external stylesheets, internal style blocks, and inline style attributes. This lesson explains each method, load order, and which to use in real projects.",
    [
      "Link external CSS with link rel=stylesheet",
      "Write internal styles in a style element",
      "Know when inline styles are acceptable",
      "Understand CSS cascade and load order",
    ],
    {
      whatIs: `### Three ways to add CSS

**1. External (recommended for production)**
\`\`\`html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
\`\`\`

**2. Internal (fine for demos and single pages)**
\`\`\`html
<head>
  <style>
    h1 { color: navy; }
  </style>
</head>
\`\`\`

**3. Inline (one-off exceptions only)**
\`\`\`html
<p style="color: crimson; margin-top: 1rem;">Highlighted</p>
\`\`\`

### Cascade order

Later rules override earlier ones. Typical load order:
1. Browser defaults
2. External stylesheet
3. Internal \`<style>\`
4. Inline \`style=""\` (highest specificity for that element)`,
      whyUse: "- External CSS caches across pages — faster repeat visits\n- Separation of concerns — HTML structure, CSS presentation\n- Teams can work on styles without touching markup",
      whenToUse: "External for all real projects. Internal for quick prototypes. Inline for email HTML or dynamic one-offs.",
      steps: [
        { title: "External link", body: '<link rel="stylesheet" href="styles.css"> in head.' },
        { title: "Verify path", body: "Wrong href = unstyled page. Check Network tab for 404." },
        { title: "Internal block", body: "<style> in head for small demos." },
        { title: "Inline sparingly", body: "Dynamic values from JS or email templates." },
        { title: "DevLearn pattern", body: "Playground separates HTML and CSS panels — mimics external CSS." },
      ],
      example: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="stylesheet" href="main.css">
  <style>.badge { font-size: 0.75rem; }</style>
</head>
<body>
  <h1 class="title" style="color: crimson;">Title</h1>
</body>
</html>
\`\`\``,
      realWorld: "Every professional site uses external CSS. React imports .css files bundled by Vite/webpack. Email HTML requires inline styles.",
      commonMistakes: `1. **Wrong href path** — most common "CSS not working" bug
2. **Inline for entire design** — unmaintainable
3. **style in body** — works in HTML5 but head is conventional
4. **Forgetting rel=stylesheet** — link won't apply as CSS`,
      tryIt: "Style h1 in the CSS panel. Add one inline style on a paragraph and observe specificity.",
      quiz: quiz5([
        q("Best approach for large sites…", ["Inline only", "External .css file", "No CSS", "Images"], 1),
        q("link rel for stylesheets is…", ["script", "stylesheet", "icon", "manifest"], 1),
        q("Internal CSS uses…", ["<style> in head", "<css> element", "href attribute", "src attribute"], 0),
      ]),
    }
  ),

  "audio-video": deep(
    22,
    "Native video and audio elements embed media without Flash. This lesson covers controls, multiple source formats, poster images, track captions, and accessibility requirements.",
    [
      "Embed video with controls and source elements",
      "Add poster thumbnails and fallback text",
      "Embed audio with the audio element",
      "Provide captions with track kind=captions",
    ],
    {
      whatIs: `### video element

\`\`\`html
<video controls width="400" poster="thumbnail.jpg">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  <p>Your browser cannot play this video.
     <a href="movie.mp4">Download instead</a>.
  </p>
</video>
\`\`\`

| Attribute | Purpose |
|-----------|---------|
| \`controls\` | Show play/pause/volume UI |
| \`poster\` | Image shown before playback |
| \`width\` / \`height\` | Dimensions — prevents layout shift |
| \`autoplay\` | Auto-start (often blocked; bad for a11y) |
| \`muted\` | Required for autoplay in most browsers |
| \`loop\` | Repeat playback |

### audio element

\`\`\`html
<audio controls src="podcast.mp3"></audio>
\`\`\`

### Captions (accessibility)

\`\`\`html
<video controls>
  <source src="lecture.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
</video>
\`\`\``,
      whyUse: "- Native playback in all modern browsers — no plugins\n- Captions required for deaf users and often legally mandated\n- Self-hosted media gives you control vs third-party embeds",
      whenToUse: "Course videos, podcasts, product demos. Always include controls unless muted background loop.",
      steps: [
        { title: "Add controls", body: "Users must control playback — don't autoplay with sound." },
        { title: "Multiple sources", body: "MP4 + WebM for broader browser support." },
        { title: "Poster image", body: "Thumbnail before user presses play." },
        { title: "Fallback content", body: "Text inside video tag for unsupported browsers." },
        { title: "Captions track", body: "WebVTT file with kind=captions for subtitles." },
      ],
      example: `\`\`\`html
<video controls width="320" poster="https://picsum.photos/320/180">
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
  <p>Video not supported in your browser.</p>
</video>

<audio controls>
  <source src="podcast.mp3" type="audio/mpeg">
</audio>
\`\`\``,
      realWorld: "Coursera and Khan Academy self-host video. Spotify web player uses audio APIs. YouTube often uses iframe embed instead of raw video tag.",
      commonMistakes: `1. **Autoplay with sound** — blocked by browsers, annoys users
2. **No fallback text** — older browsers show nothing
3. **Missing captions** — WCAG failure for educational content
4. **Huge uncompressed video files** — compress and offer multiple resolutions`,
      tryIt: "Add a video with controls and poster. Add an audio element below it.",
      quiz: quiz5([
        q("controls attribute adds…", ["SQL queries", "Playback UI", "CSS grid", "Form validation"], 1),
        q("source element specifies…", ["Font family", "Media file and MIME type", "Page title", "Link color"], 1),
        q("track kind=captions provides…", ["Background music", "Subtitles for accessibility", "Navigation", "Tables"], 1),
      ]),
    }
  ),

  "iframes": deep(
    20,
    "iframes embed another HTML document inside your page — YouTube videos, maps, payment widgets. This lesson covers security (sandbox, rel), accessibility (title), and responsive embedding.",
    [
      "Embed external content with iframe",
      "Set title for screen reader accessibility",
      "Apply sandbox for untrusted embeds",
      "Make iframes responsive with CSS wrappers",
    ],
    {
      whatIs: `### Basic iframe

\`\`\`html
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Tutorial: HTML basics"
  width="560"
  height="315"
  loading="lazy"
  allowfullscreen>
</iframe>
\`\`\`

| Attribute | Purpose |
|-----------|---------|
| \`src\` | URL of embedded document |
| \`title\` | **Required** — describes content for screen readers |
| \`sandbox\` | Restrict scripts, forms, popups in untrusted embeds |
| \`loading="lazy"\` | Defer loading until near viewport |
| \`allowfullscreen\` | Permit fullscreen button |

### Responsive wrapper

\`\`\`html
<div style="position:relative;padding-bottom:56.25%;height:0;">
  <iframe src="..." title="Video"
    style="position:absolute;top:0;left:0;width:100%;height:100%;">
  </iframe>
</div>
\`\`\`

16:9 aspect ratio: padding-bottom = 9/16 = 56.25%`,
      whyUse: "- Embed third-party content without hosting it yourself\n- Sandboxed iframes isolate untrusted code\n- Maps, videos, and widgets are iframe-native",
      whenToUse: "YouTube/Vimeo, Google Maps, CodePen demos, Stripe payment elements. Not for same-origin app routing.",
      steps: [
        { title: "Get embed URL", body: "YouTube Share → Embed — copy src URL." },
        { title: "Always set title", body: "Describe what the iframe contains — WCAG requirement." },
        { title: "Consider sandbox", body: 'sandbox="allow-scripts" for untrusted widgets.' },
        { title: "Responsive sizing", body: "Wrapper div with aspect-ratio or padding hack." },
        { title: "Lazy load", body: "loading=lazy for below-fold embeds." },
      ],
      example: `\`\`\`html
<iframe
  src="https://www.openstreetmap.org/export/embed.html"
  title="Map of city center"
  width="100%"
  height="300"
  style="border:1px solid #ccc;border-radius:8px;">
</iframe>
\`\`\``,
      realWorld: "YouTube embeds on blogs. Figma design embeds. Google reCAPTCHA runs in a sandboxed iframe.",
      commonMistakes: `1. **Missing title** — screen reader users hear "frame" with no context
2. **HTTP src on HTTPS page** — mixed content blocked by browser
3. **Fixed tiny size on mobile** — use responsive wrapper
4. **Embedding your own app pages** — use client-side routing instead`,
      tryIt: "Embed a map or video iframe with a descriptive title. Make width 100% for mobile.",
      quiz: quiz5([
        q("iframe title is for…", ["CSS only", "Screen reader accessibility", "SQL queries", "Font loading"], 1),
        q("iframe embeds…", ["A database", "An external HTML document", "A CSS file", "A Git repository"], 1),
        q("sandbox attribute…", ["Adds colors", "Restricts iframe capabilities", "Removes border", "Autoplays video"], 1),
      ]),
    }
  ),

  "accessibility": deep(
    26,
    "Accessible HTML works for everyone — keyboard users, screen reader users, low vision, and motor impairments. This lesson teaches semantic HTML first, then ARIA attributes when native HTML isn't enough.",
    [
      "Prioritize semantic HTML over ARIA",
      "Apply aria-label and aria-describedby correctly",
      "Hide decorative content with aria-hidden",
      "Test navigation with keyboard only",
    ],
    {
      whatIs: `### The first rule of ARIA

**Don't use ARIA if native HTML already solves it.**

| Need | Use native HTML | Not |
|------|-----------------|-----|
| Button | \`<button>\` | \`<div onclick>\` |
| Link | \`<a href>\` | \`<span onclick>\` |
| Form label | \`<label for>\` | aria-label on every input |
| Heading | \`<h1>\`–\`<h6>\` | role="heading" |

### When ARIA helps

\`\`\`html
<!-- Icon-only button needs accessible name -->
<button aria-label="Close dialog">×</button>

<!-- Decorative icon hidden from screen readers -->
<button aria-label="Search">
  <span aria-hidden="true">🔍</span>
</button>

<!-- Error linked to input -->
<input id="email" aria-describedby="err" aria-invalid="true">
<p id="err">Email is required.</p>
\`\`\`

### Keyboard testing

Tab through your page. Every interactive element must be reachable and show a visible focus outline.`,
      whyUse: "- 15%+ of users have disabilities — larger with temporary impairments\n- WCAG compliance is legally required in many countries\n- Accessible sites are better for everyone — clear labels, keyboard nav, captions",
      whenToUse: "Icon-only buttons, live regions, modals, custom widgets, form error messages.",
      steps: [
        { title: "Semantic HTML audit", body: "Replace div buttons with <button>. Link all form labels." },
        { title: "aria-label", body: "When visible text can't describe the control (icon buttons)." },
        { title: "aria-describedby", body: "Link hints and errors to inputs by id." },
        { title: "aria-hidden", body: "Hide decorative emoji/icons from assistive tech." },
        { title: "Keyboard test", body: "Unplug mouse — Tab, Enter, Space through entire page." },
      ],
      example: `\`\`\`html
<nav aria-label="Main navigation">
  <a href="/">Home</a>
  <a href="/about">About</a>
</nav>

<button aria-label="Search site">
  <span aria-hidden="true">🔍</span>
</button>

<label for="email">Email</label>
<input id="email" type="email" aria-describedby="hint" required>
<p id="hint">We never share your email.</p>
\`\`\``,
      realWorld: "WCAG 2.1 required for US federal sites and EU public sector. Lighthouse accessibility audit in Chrome DevTools.",
      commonMistakes: `1. **div/span as buttons** — no keyboard support by default
2. **Redundant aria-label on labeled inputs** — confuses screen readers
3. **Removing focus outlines with CSS** — keyboard users lost
4. **aria-hidden on focusable elements** — traps keyboard users`,
      tryIt: "Create an icon-only button with aria-label. Link a hint paragraph to an input with aria-describedby.",
      quiz: quiz5([
        q("First accessibility step is…", ["Add ARIA everywhere", "Use semantic HTML", "Remove all CSS", "Use tables for layout"], 1),
        q("aria-hidden='true'…", ["Shows to everyone", "Hides from assistive technology", "Deletes the element", "Adds a link"], 1),
        q("Icon-only buttons need…", ["Nothing extra", "aria-label or visible text", "An iframe", "A table"], 1),
      ]),
    }
  ),

  "meta-seo": deep(
    24,
    "HTML head metadata shapes how search engines and social platforms present your pages. This lesson covers title, description, Open Graph, canonical URLs, and heading structure for SEO.",
    [
      "Write unique title and meta description per page",
      "Add Open Graph tags for social sharing",
      "Use canonical link to prevent duplicate content",
      "Structure headings for search engine understanding",
    ],
    {
      whatIs: `### Core SEO tags

\`\`\`html
<head>
  <title>Learn HTML — DevLearn</title>
  <meta name="description" content="Step-by-step HTML tutorials for beginners">
  <link rel="canonical" href="https://example.com/html">
</head>
\`\`\`

| Tag | Where it appears |
|-----|------------------|
| \`<title>\` | Browser tab + Google blue link |
| \`meta description\` | Google gray snippet below title |
| \`link canonical\` | Tells Google the preferred URL |

### Open Graph (social sharing)

\`\`\`html
<meta property="og:title" content="Learn HTML">
<meta property="og:description" content="Beginner-friendly tutorials">
<meta property="og:image" content="https://example.com/og-image.jpg">
<meta property="og:url" content="https://example.com/html">
\`\`\`

Controls preview cards on Slack, Discord, Twitter/X, LinkedIn.

### On-page SEO

- One \`<h1>\` with clear topic
- Logical h2/h3 hierarchy
- Semantic \`<main>\`, \`<article>\`
- Descriptive alt text on images`,
      whyUse: "- Title + description directly affect click-through from search\n- og:image prevents ugly blank previews when links are shared\n- Canonical prevents duplicate-content penalties",
      whenToUse: "Every public page. Unique metadata per URL. og: tags on anything users might share.",
      steps: [
        { title: "Unique title", body: "50–60 chars, includes page topic and site name." },
        { title: "Meta description", body: "150–160 chars — pitch why someone should click." },
        { title: "og: tags", body: "title, description, image (1200×630 recommended), url." },
        { title: "Canonical link", body: "When same content exists at multiple URLs." },
        { title: "Heading audit", body: "One h1, logical h2 sections, keywords used naturally." },
      ],
      example: `\`\`\`html
<head>
  <title>HTML Forms Tutorial | DevLearn</title>
  <meta name="description" content="Master HTML forms, inputs, and validation step by step.">
  <meta property="og:title" content="HTML Forms Tutorial">
  <meta property="og:image" content="https://devlearn.app/og/forms.png">
  <link rel="canonical" href="https://devlearn.app/html/forms">
</head>
\`\`\``,
      realWorld: "Marketing teams A/B test titles. Next.js Metadata API generates these tags. Missing og:image = broken-looking Slack previews.",
      commonMistakes: `1. **Same title on every page** — missed ranking opportunity
2. **Keyword stuffing** — Google penalizes unnatural text
3. **Missing og:image** — social shares show no preview image
4. **Multiple h1 tags** — weakens topical signal`,
      tryIt: "Write title and description for a portfolio page. Add og:title and og:description.",
      quiz: quiz5([
        q("Meta description appears in…", ["Browser tab only", "Search result snippets", "Page footer", "Console log"], 1),
        q("og: tags control…", ["Print layout", "Social sharing previews", "Form validation", "Table borders"], 1),
        q("Multiple h1 tags per page…", ["Help SEO", "Weaken topical clarity", "Are required", "Replace title tag"], 1),
      ]),
    }
  ),

  "comments-entities": deep(
    18,
    "HTML comments hide notes from rendered output. Entities encode reserved characters and special symbols. This lesson covers both — and the security trap of comments in production.",
    [
      "Write HTML comments with correct syntax",
      "Use common entities like &lt; &amp; &copy;",
      "Display angle brackets in text safely",
      "Avoid nesting comments and leaking secrets",
    ],
    {
      whatIs: `### Comments

\`\`\`html
<!-- This text is NOT displayed in the browser -->
<!-- Section: main navigation -->
<nav>...</nav>
\`\`\`

Comments appear in **View Source** — users and competitors can read them.

### HTML entities

Reserved characters and symbols use **entities**:

| Entity | Character | Use |
|--------|-----------|-----|
| \`&lt;\` | < | Display less-than in text |
| \`&gt;\` | > | Display greater-than |
| \`&amp;\` | & | Ampersand (must escape in text) |
| \`&copy;\` | © | Copyright symbol |
| \`&nbsp;\` | non-breaking space | Prevent line break |
| \`&quot;\` | " | Quote in attributes |

\`\`\`html
<p>Copyright &copy; 2025 DevLearn</p>
<p>Show the tag: &lt;p&gt;paragraph&lt;/p&gt;</p>
\`\`\`

With \`<meta charset="UTF-8">\`, you can often type © and emoji directly — entities still work everywhere.`,
      whyUse: "- Comments document template sections for developers\n- Entities display < and > in tutorials without browser parsing them as tags\n- &amp; in URLs and text prevents parsing errors",
      whenToUse: "Comments for dev notes — remove sensitive info before production. Entities in copy, code tutorials, and attributes.",
      steps: [
        { title: "Comment syntax", body: "<!-- note --> — no nested comments allowed." },
        { title: "Not visible", body: "Comments never appear on the rendered page." },
        { title: "View source risk", body: "Anyone can read comments — never put API keys there." },
        { title: "Entity for brackets", body: "&lt;code&gt; shows literal <code> in text." },
        { title: "UTF-8 alternative", body: "With UTF-8 charset, © and 🎉 work as literal characters." },
      ],
      example: `\`\`\`html
<!-- Main content section -->
<main>
  <h1>HTML Entities</h1>
  <p>Copyright &copy; 2025</p>
  <p>The &lt;img&gt; tag embeds images.</p>
</main>
\`\`\``,
      realWorld: "WordPress themes use HTML comment markers for template regions. Legal footers use &copy;. MDN tutorials use entities to show tag syntax.",
      commonMistakes: `1. **Nested comments** — <!-- outer <!-- inner --> --> is invalid
2. **API keys in comments** — visible in source, security leak
3. **&nbsp; for layout spacing** — use CSS margin/padding
4. **Forgetting &amp; in text** — bare & can break parsing in strict mode`,
      tryIt: "Add a comment labeling a section. Display a tag name like <p> using entities in paragraph text.",
      quiz: quiz5([
        q("&lt; displays the character…", [">", "<", "&", "/"], 1),
        q("HTML comments appear…", ["On the rendered page", "In source code only", "In CSS files", "In the URL bar"], 1),
        q("&copy; renders as…", ["<", "©", ">", "A space"], 1),
      ]),
    }
  ),

  "html5-apis": deep(
    24,
    "HTML5 brought browser APIs accessed through JavaScript — localStorage, sessionStorage, geolocation, and more. This lesson introduces persistence and permissions from the HTML/JS boundary.",
    [
      "Store and retrieve data with localStorage",
      "Compare localStorage vs sessionStorage scope",
      "Understand geolocation permission model",
      "Serialize objects with JSON.stringify",
    ],
    {
      whatIs: `### Web Storage API

Both use the same API — difference is **lifetime**:

\`\`\`javascript
// Persists after browser closes (same origin)
localStorage.setItem('theme', 'dark');
localStorage.getItem('theme');  // "dark"
localStorage.removeItem('theme');

// Clears when tab closes
sessionStorage.setItem('draft', 'Hello');
\`\`\`

**Rule:** values are always **strings**. Store objects with JSON:

\`\`\`javascript
const user = { name: 'Alice', score: 42 };
localStorage.setItem('user', JSON.stringify(user));
const parsed = JSON.parse(localStorage.getItem('user'));
\`\`\`

### Geolocation API

\`\`\`javascript
if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition(
    pos => console.log(pos.coords.latitude, pos.coords.longitude),
    err => console.error(err.message)
  );
}
\`\`\`

Requires **user permission** — browser shows a prompt.`,
      whyUse: "- Save preferences without a server (theme, language)\n- Draft form data survives page refresh\n- Location powers maps, delivery, and local search features",
      whenToUse: "Theme toggle, UI state, draft content. Never store passwords or tokens in localStorage — not secure.",
      steps: [
        { title: "localStorage basics", body: "setItem, getItem, removeItem, clear." },
        { title: "sessionStorage", body: "Same API — data dies when tab closes." },
        { title: "JSON pattern", body: "JSON.stringify on save, JSON.parse on read." },
        { title: "Geolocation", body: "Feature-detect first; handle permission denied." },
        { title: "Security mindset", body: "localStorage is plain text — any script on the page can read it." },
      ],
      example: `\`\`\`javascript
// Save on button click
document.getElementById('save').onclick = () => {
  const name = document.getElementById('name').value;
  localStorage.setItem('username', name);
};

// Load on page open
const saved = localStorage.getItem('username');
if (saved) console.log('Welcome back,', saved);
\`\`\``,
      realWorld: "DevLearn saves progress in localStorage. Dark mode toggles on GitHub and Twitter. Maps apps use geolocation.",
      commonMistakes: `1. **Storing JWT tokens in localStorage** — XSS can steal them; prefer httpOnly cookies
2. **Forgetting JSON.parse** — objects become "[object Object]" strings
3. **Quota exceeded** — ~5MB per origin; handle errors
4. **No feature detection** — private browsing may block storage`,
      tryIt: "Save a name to localStorage on button click. Display the saved value when the page loads.",
      quiz: quiz5([
        q("localStorage persists…", ["Until tab closes only", "After browser restart", "Never", "One second"], 1),
        q("sessionStorage clears when…", ["Page scrolls", "Tab closes", "CSS loads", "Year changes"], 1),
        q("To store objects, use…", ["SQL", "JSON.stringify", "HTML comments", "iframe"], 1),
      ]),
    }
  ),

  "html-performance": deep(
    22,
    "HTML choices affect page speed — lazy images, script loading strategies, preload hints, and lean DOM. This lesson connects markup decisions to Core Web Vitals and user experience.",
    [
      "Apply loading=lazy to below-fold images",
      "Use defer and async on script tags correctly",
      "Preload critical fonts and hero images",
      "Keep the DOM lean for faster rendering",
    ],
    {
      whatIs: `### Image performance

\`\`\`html
<!-- Hero — load immediately, set dimensions -->
<img src="hero.jpg" width="1200" height="600" fetchpriority="high" alt="Hero">

<!-- Below fold — defer loading -->
<img src="footer.jpg" loading="lazy" width="400" height="200" alt="Footer image">
\`\`\`

\`width\` and \`height\` reserve space → prevents **Cumulative Layout Shift (CLS)**.

### Script loading

\`\`\`html
<!-- defer: download parallel, execute after HTML parsed -->
<script src="app.js" defer></script>

<!-- async: download parallel, execute immediately when ready -->
<script src="analytics.js" async></script>
\`\`\`

| Strategy | When to use |
|----------|-------------|
| \`defer\` | App code that needs DOM ready |
| \`async\` | Independent scripts (analytics) |
| End of body | Legacy pattern, still works |

### Resource hints

\`\`\`html
<link rel="preload" href="font.woff2" as="font" crossorigin>
<link rel="preconnect" href="https://api.example.com">
\`\`\``,
      whyUse: "- Core Web Vitals (LCP, CLS, INP) affect Google ranking and UX\n- Lazy images save bandwidth on long pages\n- Blocking scripts in head delay first paint",
      whenToUse: "Below-fold images: lazy. App JS: defer. Analytics: async. Critical fonts/hero: preload.",
      steps: [
        { title: "Lazy below-fold", body: "loading=lazy on images not visible on first screen." },
        { title: "Set dimensions", body: "width/height on every img — prevents layout jump." },
        { title: "Defer app scripts", body: "defer in head or scripts before </body>." },
        { title: "Preload critical assets", body: "Hero image, primary font, key CSS." },
        { title: "Audit DOM size", body: "Fewer nodes = faster render and interaction." },
      ],
      example: `\`\`\`html
<head>
  <link rel="preload" href="/fonts/inter.woff2" as="font" crossorigin>
</head>
<body>
  <img src="hero.webp" width="1200" height="600" fetchpriority="high" alt="Product">
  <img src="gallery-1.webp" loading="lazy" width="300" height="200" alt="Gallery">
  <script src="app.js" defer></script>
</body>
\`\`\``,
      realWorld: "Google PageSpeed Insights recommendations. Next.js Image component automates lazy loading and sizing.",
      commonMistakes: `1. **Scripts in head without defer** — blocks rendering
2. **Lazy-loading above-fold hero** — hurts Largest Contentful Paint
3. **Missing width/height** — layout shift penalties
4. **5000+ DOM nodes** — slow interaction, especially on mobile`,
      tryIt: "Add loading=lazy to an image. Set width and height. Add a defer script tag in head.",
      quiz: quiz5([
        q("loading=lazy defers…", ["CSS parsing", "Off-screen image loading", "Form submission", "Link clicks"], 1),
        q("defer scripts execute…", ["Before any HTML", "After HTML is parsed", "Never", "Only on mobile"], 1),
        q("width/height on img helps prevent…", ["Broken links", "Layout shift (CLS)", "SQL errors", "Comment leaks"], 1),
      ]),
    }
  ),

  "microdata-schema": deep(
    22,
    "Structured data helps search engines show rich results — stars, prices, course info. This lesson introduces JSON-LD in script tags and schema.org vocabulary.",
    [
      "Explain structured data and rich snippets",
      "Write JSON-LD blocks with schema.org types",
      "Choose appropriate @type for content",
      "Validate markup with Google Rich Results Test",
    ],
    {
      whatIs: `### JSON-LD structured data

Place a JSON object in a script tag — browsers ignore it; search engines read it:

\`\`\`html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Learn HTML",
  "description": "Beginner HTML tutorials",
  "provider": {
    "@type": "Organization",
    "name": "DevLearn"
  }
}
</script>
\`\`\`

### Common @type values

| @type | Use for |
|-------|---------|
| \`Person\` | Author, profile |
| \`Article\` | Blog posts, news |
| \`Product\` | E-commerce items |
| \`Course\` | Educational content |
| \`FAQPage\` | FAQ sections |
| \`LocalBusiness\` | Store listings |

Google may show **rich snippets** — star ratings, prices, event dates — when schema matches visible page content.`,
      whyUse: "- Rich results increase click-through rates in search\n- E-commerce Product schema shows price and availability\n- Course schema can show provider and description in results",
      whenToUse: "Product pages, recipes, events, courses, FAQs, local business pages.",
      steps: [
        { title: "Choose @type", body: "Match your content — Product, Article, Course, etc." },
        { title: "JSON-LD in head", body: 'script type="application/ld+json"' },
        { title: "Required properties", body: "Check schema.org for mandatory fields per type." },
        { title: "Match visible content", body: "Schema must reflect what users actually see." },
        { title: "Validate", body: "Google Rich Results Test — search.google.com/test/rich-results" },
      ],
      example: `\`\`\`html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Jane Developer",
  "jobTitle": "Frontend Developer",
  "url": "https://janedev.example.com"
}
</script>
<h1>Jane Developer</h1>
<p>Frontend Developer</p>
\`\`\``,
      realWorld: "Amazon product pages, recipe blogs, and event sites use schema. Google penalizes misleading or mismatched structured data.",
      commonMistakes: `1. **Invalid JSON** — trailing commas, unquoted keys break parsing
2. **Schema doesn't match page** — manual action from Google
3. **Wrong @type** — Course schema on a product page
4. **Fake reviews in schema** — policy violation`,
      tryIt: "Add JSON-LD Person schema with your name and jobTitle. Ensure it matches visible h1 text.",
      quiz: quiz5([
        q("JSON-LD is placed in…", ["Visible paragraph", "script type=application/ld+json", "CSS file", "footer only"], 1),
        q("schema.org helps…", ["Git versioning", "Search engine rich results", "Docker deploys", "Font loading"], 1),
        q("@type describes…", ["CSS class name", "Entity category", "Font weight", "Border color"], 1),
      ]),
    }
  ),

  "web-components": deep(
    24,
    "Web Components let you define reusable custom HTML tags with encapsulated behavior — no framework required. This lesson introduces custom elements, Shadow DOM, and when they complement React.",
    [
      "Define a custom element with customElements.define",
      "Understand connectedCallback lifecycle",
      "Explain Shadow DOM style encapsulation",
      "Know when Web Components beat frameworks",
    ],
    {
      whatIs: `### Custom elements

\`\`\`javascript
class GreetingCard extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<p>Hello from <strong>Web Component</strong>!</p>';
  }
}
customElements.define('greeting-card', GreetingCard);
\`\`\`

\`\`\`html
<greeting-card></greeting-card>
\`\`\`

**Naming rule:** custom element tags **must contain a hyphen** (\`greeting-card\`, not \`greetingcard\`) to avoid clashing with built-in elements.

### Shadow DOM (advanced)

\`\`\`javascript
connectedCallback() {
  const shadow = this.attachShadow({ mode: 'open' });
  shadow.innerHTML = \`
    <style>p { color: green; }</style>
    <p>Styles don't leak out!</p>
  \`;
}
\`\`\`

Styles inside Shadow DOM don't affect the rest of the page — true encapsulation.

### vs React components

| | Web Components | React |
|--|----------------|-------|
| Runtime | Native browser | JavaScript library |
| Works in | Any framework | React apps |
| SSR | Complex | Built into Next.js |`,
      whyUse: "- Framework-agnostic — use in React, Angular, or vanilla HTML\n- Design system primitives shared across teams\n- Browser-native — no build step for simple widgets",
      whenToUse: "Embeddable widgets, design system atoms, cross-framework libraries. Not for typical app pages (use React).",
      steps: [
        { title: "Extend HTMLElement", body: "class MyElement extends HTMLElement" },
        { title: "connectedCallback", body: "Runs when element is added to DOM — set up UI here." },
        { title: "define with hyphen", body: "customElements.define('my-widget', MyElement)" },
        { title: "Use in HTML", body: "<my-widget></my-widget> — works like built-in tags." },
        { title: "Shadow DOM optional", body: "Add when you need style encapsulation." },
      ],
      example: `\`\`\`html
<user-badge name="Alice"></user-badge>

<script>
class UserBadge extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name') || 'Guest';
    this.innerHTML = \`<span class="badge">👤 \${name}</span>\`;
  }
}
customElements.define('user-badge', UserBadge);
</script>
\`\`\``,
      realWorld: "GitHub include-fragment, YouTube player elements, Adobe Spectrum Web Components, Salesforce Lightning.",
      commonMistakes: `1. **No hyphen in tag name** — customElements.define will throw or behave unexpectedly
2. **Conflicting with future built-ins** — hyphen rule prevents this
3. **Ignoring SSR/hydration** — custom elements need care in Next.js
4. **Reinventing React** — use frameworks for complex stateful UIs`,
      tryIt: "Define a custom element that shows a greeting. Use it in HTML with your name as an attribute.",
      quiz: quiz5([
        q("Custom element names must include…", ["An underscore", "A hyphen", "CamelCase only", "A dot"], 1),
        q("customElements.define registers…", ["A CSS class", "A new HTML tag", "A SQL table", "An npm package"], 1),
        q("Shadow DOM provides…", ["Database storage", "Style encapsulation", "Git integration", "Image compression"], 1),
      ]),
    }
  ),

  "html-email": deep(
    20,
    "HTML email is a different world — table layouts, inline CSS only, no JavaScript. This lesson explains why email HTML looks nothing like modern web pages and how tools like MJML help.",
    [
      "List email HTML limitations vs web HTML",
      "Build layout with nested tables",
      "Apply inline styles on every element",
      "Know testing tools and compilers",
    ],
    {
      whatIs: `### Why email HTML is different

Email clients (Gmail, Outlook, Apple Mail) strip or ignore modern CSS:

| Web HTML | Email HTML |
|----------|------------|
| Flexbox, Grid | **Tables for layout** |
| External CSS | **Inline style="" only** |
| JavaScript | **Stripped entirely** |
| Semantic tags | Limited support in Outlook |

\`\`\`html
<table width="100%" style="background:#f4f4f4;font-family:Arial,sans-serif;">
  <tr>
    <td style="padding:20px;">
      <table width="600" style="background:#ffffff;margin:0 auto;">
        <tr>
          <td style="padding:32px;">
            <h1 style="color:#333333;margin:0 0 16px;">Welcome!</h1>
            <p style="color:#666666;line-height:1.6;">
              Thanks for signing up.
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
\`\`\`

Every visual property needs an inline \`style=""\` attribute.`,
      whyUse: "- Newsletters, password resets, receipts, marketing campaigns all need email HTML\n- Understanding constraints prevents broken layouts in Outlook\n- Tools compile modern syntax to email-safe HTML",
      whenToUse: "Transactional email (Stripe, GitHub notifications). Marketing (Mailchimp). Use React Email or MJML — not your website's CSS.",
      steps: [
        { title: "Table layout", body: "Nested tables for columns — not div + flexbox." },
        { title: "Inline everything", body: 'style="padding:16px;color:#333" on each element.' },
        { title: "No JavaScript", body: "All clients strip script tags." },
        { title: "Absolute image URLs", body: "src must be full https:// URL — relative paths break." },
        { title: "Test clients", body: "Litmus or Email on Acid — Gmail vs Outlook render wildly differently." },
      ],
      example: `\`\`\`html
<table width="100%" style="background:#f1f5f9;">
  <tr><td style="padding:24px;">
    <table width="600" style="background:#fff;margin:0 auto;border-radius:8px;">
      <tr><td style="padding:32px;">
        <h1 style="color:#1e293b;font-size:24px;">Password Reset</h1>
        <p style="color:#475569;">Click the button below to reset your password.</p>
        <a href="https://example.com/reset" style="display:inline-block;background:#2563eb;color:#fff;padding:12px 24px;text-decoration:none;border-radius:4px;">Reset Password</a>
      </td></tr>
    </table>
  </td></tr>
</table>
\`\`\``,
      realWorld: "Stripe receipts, GitHub notification emails, Substack newsletters. React Email and MJML compile component syntax to table-based HTML.",
      commonMistakes: `1. **Flexbox/Grid in email** — breaks in Outlook
2. **External stylesheets** — stripped by Gmail
3. **Background images** — limited Outlook support
4. **Copying website HTML** — won't render in email clients`,
      tryIt: "Build a simple welcome email with nested tables and inline styles on every element.",
      quiz: quiz5([
        q("Email layout typically uses…", ["CSS Grid", "Nested tables", "JavaScript", "Web Components"], 1),
        q("Email clients generally ignore…", ["Tables", "JavaScript", "Inline styles", "Images"], 1),
        q("Email CSS should be…", ["External stylesheet only", "Mostly inline on elements", "In a JS file", "Omitted entirely"], 1),
      ]),
    }
  ),
};
