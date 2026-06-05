import { q } from "../helper.mjs";
import { deep, quiz5 } from "../js-deep/build-lesson.mjs";

/** HTML fundamentals — part 1 (lessons 1–13) */
export const HTML_PART1 = {
  "what-is-html": deep(
    22,
    "HTML is the standard markup language for web pages. It defines structure and meaning — not colors or behavior. This lesson explains what HTML is, how it fits with CSS and JavaScript, and why every web developer starts here.",
    [
      "Define HTML and explain what markup means",
      "Distinguish HTML from CSS and JavaScript",
      "Describe how browsers turn HTML into a page",
      "Identify HTML's role in modern frameworks like React",
    ],
    {
      whatIs: `### What HTML is

**HTML** (HyperText Markup Language) is the standard language for documents displayed in web browsers. It uses **elements** — tags with optional **attributes** — to describe structure:

\`\`\`html
<h1>Welcome</h1>
<p>This is a paragraph with a <a href="/about">link</a>.</p>
\`\`\`

**HyperText** means documents link to each other. **Markup** means you wrap content in tags that give it meaning.

### The three layers of every webpage

| Layer | Job | Example |
|-------|-----|---------|
| **HTML** | Structure & content | headings, paragraphs, forms |
| **CSS** | Presentation | colors, layout, fonts |
| **JavaScript** | Behavior | clicks, API calls, animations |

HTML is **not** a programming language — it describes document structure. Browsers parse HTML into the **DOM** (Document Object Model), a tree of objects JavaScript can read and change.

### How a page loads

1. Browser requests a URL
2. Server returns an HTML document
3. Parser builds the DOM tree
4. CSS styles the tree; JavaScript adds interactivity`,
      whyUse: "- Every website outputs HTML — Google, Amazon, this app\n- Frameworks (React, Vue) compile **to** HTML in the browser\n- SEO and accessibility start with semantic HTML\n- You cannot style or script what you never marked up",
      whenToUse: "Always the first layer: text, images, navigation, forms, and semantic regions — before CSS styling or JS logic.",
      steps: [
        { title: "View source on any site", body: "Right-click → View Page Source. Spot tags like html, head, body, div." },
        { title: "Read the three-layer diagram", body: "HTML = bones, CSS = skin, JS = muscles. Each has a separate job." },
        { title: "Run the starter document", body: "Open Live Demo — change the h1 text and add a second paragraph." },
        { title: "Trace browser parsing", body: "Open DevTools → Elements tab. The tree you see **is** the DOM from HTML." },
        { title: "Connect to frameworks", body: "React JSX still becomes <div>, <button>, <p> in the DOM." },
      ],
      example: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My Page</title>
</head>
<body>
  <h1>Hello Web</h1>
  <p>HTML structures this content.</p>
</body>
</html>
\`\`\`

Every tag has a **purpose**. \`<h1>\` is a main heading; \`<p>\` is a paragraph — not just "big text" (that's CSS).`,
      realWorld: "Wikipedia, GitHub, and WordPress all serve HTML documents. React and Next.js render HTML strings into the browser. Email clients parse a restricted subset of HTML.",
      commonMistakes: `1. **Thinking HTML controls colors** — use CSS
2. **Skipping HTML to learn React first** — JSX is still HTML elements underneath
3. **Using tables for page layout** — outdated; use CSS Grid/Flexbox
4. **Treating tags as optional decoration** — they carry meaning for SEO and screen readers`,
      tryIt: "Change the h1 text to your name. Add a second paragraph describing what you want to learn. View the Elements tab in DevTools.",
      quiz: quiz5([
        q("HTML primarily defines…", ["Database schema", "Content and structure", "Server routing", "Git history"], 1),
        q("HTML works together with…", ["CSS and JavaScript", "Only Python", "SQL only", "Docker only"], 0),
        q("Browsers build a ___ from HTML", ["PDF", "DOM tree", "SQL table", "Git repo"], 1),
      ]),
    }
  ),

  "document-structure": deep(
    24,
    "Every valid HTML page shares the same skeleton: DOCTYPE, html, head, and body. This lesson teaches you to write a correct HTML5 document and understand what belongs where.",
    [
      "Write a valid HTML5 document from scratch",
      "Explain the purpose of DOCTYPE, html, head, and body",
      "Place metadata in head and visible content in body",
      "Validate document structure with browser DevTools",
    ],
    {
      whatIs: `### The HTML5 skeleton

Every page follows this structure:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- metadata: title, charset, CSS links -->
  </head>
  <body>
    <!-- everything the user sees -->
  </body>
</html>
\`\`\`

| Part | Role |
|------|------|
| \`<!DOCTYPE html>\` | Tells browser to use modern **standards mode** |
| \`<html lang="en">\` | Root element; \`lang\` helps screen readers and SEO |
| \`<head>\` | Invisible metadata — title, charset, CSS, SEO |
| \`<body>\` | All visible content |

### Tags come in pairs (mostly)

\`\`\`html
<p>Opening tag, content, closing tag.</p>
<img src="photo.jpg" alt="Photo">  <!-- void element: no closing tag -->
\`\`\`

**Nesting rule:** inner tags must close before outer tags:
\`\`\`html
<p><strong>Correct</strong></p>
<p><strong>Wrong</p></strong>  <!-- invalid -->
\`\`\``,
      whyUse: "- Invalid structure causes quirks mode, broken layouts, and accessibility failures\n- CSS cannot style elements that don't exist\n- JavaScript cannot click a button never created in HTML",
      whenToUse: "Every \`.html\` file. Always start line 1 with \`<!DOCTYPE html>\`.",
      steps: [
        { title: "Create index.html", body: "New file ending in .html in your editor." },
        { title: "Add DOCTYPE and html", body: '<!DOCTYPE html> then <html lang="en">' },
        { title: "Add head section", body: "charset meta and <title> for the browser tab label." },
        { title: "Add body section", body: "Put h1 and p — all visible UI lives here." },
        { title: "Preview in browser", body: "Open file or use Live Server. Check Elements tab matches your markup." },
      ],
      example: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Portfolio</title>
</head>
<body>
  <h1>Jane Developer</h1>
  <p>Web developer based in London.</p>
</body>
</html>
\`\`\`

The \`<title>\` appears in the browser tab and search results — not on the page itself.`,
      realWorld: "View source on Wikipedia — always find DOCTYPE, html, head, body. Single-page apps still ship an index.html shell.",
      commonMistakes: `1. **Missing DOCTYPE** — browser may enter quirks mode with inconsistent rendering
2. **Visible content in head** — only metadata belongs there
3. **Multiple h1 tags** — one per page is best practice for SEO outline
4. **Forgetting lang attribute** — hurts accessibility and translation tools`,
      tryIt: "Change the title to your name. Add viewport meta for mobile. Add a second paragraph in body.",
      quiz: quiz5([
        q("Visible content belongs in…", ["<head>", "<body>", "<!DOCTYPE>", "<meta>"], 1),
        q("<!DOCTYPE html> tells the browser…", ["Load CSS first", "Use HTML5 standards mode", "Run JavaScript", "Connect SQL"], 1),
        q("<title> text appears in…", ["Page body", "Browser tab", "Footer only", "Console"], 1),
      ]),
    }
  ),

  "head-body-meta": deep(
    24,
    "The head holds invisible metadata that browsers, search engines, and social platforms read. The body holds everything users see. This lesson covers essential meta tags every page needs.",
    [
      "Use charset and viewport meta tags correctly",
      "Write descriptive title and description tags",
      "Know what belongs in head vs body",
      "Link external CSS from the head",
    ],
    {
      whatIs: `### Head vs body

\`\`\`html
<head>
  <!-- NOT displayed — instructions for browser & search engines -->
</head>
<body>
  <!-- DISPLAYED — what users see -->
</body>
\`\`\`

### Essential head tags

| Tag | Purpose |
|-----|---------|
| \`<meta charset="UTF-8">\` | Character encoding — supports emoji, accents, all languages |
| \`<meta name="viewport" content="width=device-width, initial-scale=1">\` | Mobile responsive scaling |
| \`<meta name="description" content="…">\` | SEO snippet in search results |
| \`<title>…</title>\` | Browser tab + search result title |
| \`<link rel="stylesheet" href="style.css">\` | External CSS |

\`\`\`html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Learn web development step by step">
  <title>DevLearn — Web Development</title>
  <link rel="stylesheet" href="styles.css">
</head>
\`\`\`

Put \`charset\` as early as possible in \`<head>\` so the browser knows how to decode the rest of the file.`,
      whyUse: "- Missing charset breaks emoji and accented characters\n- Missing viewport makes mobile sites render tiny (desktop zoomed out)\n- Title and description directly affect Google click-through rates",
      whenToUse: "Every page: charset + viewport. Unique title and description per URL for public pages.",
      steps: [
        { title: "Add charset UTF-8", body: "First meta in head — supports worldwide characters." },
        { title: "Add viewport meta", body: "width=device-width, initial-scale=1 — required for mobile." },
        { title: "Write unique title", body: "50–60 characters, describes this specific page." },
        { title: "Add description", body: "150–160 character summary for search snippets." },
        { title: "Inspect in DevTools", body: "Elements tab → expand <head> — verify all tags present." },
      ],
      example: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Step-by-step HTML tutorials for beginners">
  <title>Head & Meta — DevLearn</title>
</head>
<body>
  <h1>Check the head in DevTools</h1>
</body>
</html>
\`\`\``,
      realWorld: "Google Search Console flags missing viewport. Lighthouse SEO audit checks meta description. iOS Safari ignores viewport on some older patterns.",
      commonMistakes: `1. **Blocking scripts in head without defer** — delays first paint
2. **Same title on every page** — bad for SEO and user tabs
3. **Meta keywords tag** — ignored by Google since 2009
4. **Putting large visible content in head** — invalid and hidden from users`,
      tryIt: "Add viewport and description meta to the starter page. Change title to describe this lesson. Inspect head in DevTools.",
      quiz: quiz5([
        q("viewport meta enables…", ["Print styles", "Mobile responsive scaling", "SQL queries", "Video autoplay"], 1),
        q("charset UTF-8 supports…", ["ASCII only", "Emoji and international characters", "Videos only", "Git commits"], 1),
        q("External CSS is linked in…", ["<body> only", "<head>", "<footer>", "<img>"], 1),
      ]),
    }
  ),

  "headings-paragraphs": deep(
    22,
    "Headings (h1–h6) create the document outline; paragraphs (p) wrap text blocks. This lesson teaches correct hierarchy for readability, SEO, and screen readers.",
    [
      "Use h1–h6 in logical descending order",
      "Write paragraphs with the p element",
      "Build a readable page outline",
      "Explain why headings are not just for font size",
    ],
    {
      whatIs: `### Headings define outline

\`\`\`html
<h1>Chocolate Cake Recipe</h1>      <!-- page topic — one per page -->
<p>A rich, moist cake perfect for birthdays.</p>

<h2>Ingredients</h2>                  <!-- major section -->
<p>Flour, cocoa, eggs, butter.</p>

<h2>Steps</h2>
<h3>Prepare batter</h3>               <!-- subsection under Steps -->
<p>Mix dry then wet ingredients.</p>
\`\`\`

| Tag | Typical use |
|-----|-------------|
| \`<h1>\` | Page title (one per page) |
| \`<h2>\` | Major sections |
| \`<h3>\`–\`<h6>\` | Nested subsections |

### Paragraphs

\`\`\`html
<p>First paragraph of text.</p>
<p>Second paragraph — browsers add space between p elements.</p>
\`\`\`

Do **not** use headings just to make text big — that's CSS (\`font-size\`). Headings carry **semantic meaning** for assistive technology and search engines.`,
      whyUse: "- Screen readers let users jump between headings\n- Google uses heading hierarchy to understand page topics\n- Clear outline helps all readers scan long content",
      whenToUse: "h1: page title. h2: major sections. h3+: nested topics. p: any normal prose text.",
      steps: [
        { title: "One h1 per page", body: "Main topic — your name on a portfolio, recipe name on a recipe page." },
        { title: "h2 for sections", body: "Don't skip from h1 to h4 — maintain logical levels." },
        { title: "Nest h3 under h2", body: "Subsections belong under their parent section heading." },
        { title: "Wrap prose in p", body: "Don't leave bare text nodes floating in body." },
        { title: "Check accessibility tree", body: "DevTools → Accessibility — verify heading list makes sense." },
      ],
      example: `\`\`\`html
<h1>About Me</h1>
<p>Hi, I'm Alex. I build websites.</p>

<h2>Skills</h2>
<p>HTML, CSS, JavaScript, and React.</p>

<h2>Hobbies</h2>
<p>Hiking, reading, and open-source.</p>
\`\`\``,
      realWorld: "BBC News: h1 headline, h2 section breaks. MDN documentation uses strict heading hierarchy across thousands of pages.",
      commonMistakes: `1. **Multiple h1 tags** — confuses SEO outline (one h1 is best practice)
2. **Skipping levels** (h1 → h4) — breaks screen reader navigation
3. **Using h2 for font size** — use CSS instead
4. **br tags instead of p** — br is for line breaks inside text, not paragraphs`,
      tryIt: "Create an About Me page: h1 with your name, h2 sections for Skills and Hobbies, paragraphs under each.",
      quiz: quiz5([
        q("Best practice: how many h1 per page?", ["Unlimited", "One", "Exactly three", "None"], 1),
        q("h2 typically marks…", ["Page title", "Major sections", "Metadata", "Images"], 1),
        q("Normal body text should use…", ["<p>", "<h6> only", "<br> only", "<table>"], 0),
      ]),
    }
  ),

  "text-formatting": deep(
    22,
    "HTML provides semantic inline tags for emphasis, importance, code, and scientific notation. This lesson covers strong, em, mark, code, pre, sub, sup, br, and hr — and when to prefer them over plain styling.",
    [
      "Use strong and em for importance and emphasis",
      "Display inline and block code with code and pre",
      "Apply sub and sup for formulas",
      "Avoid br chains for paragraph spacing",
    ],
    {
      whatIs: `### Semantic inline formatting

| Tag | Meaning | Visual default |
|-----|---------|----------------|
| \`<strong>\` | Important / urgent | bold |
| \`<em>\` | Emphasized / stressed | italic |
| \`<mark>\` | Highlighted / referenced | yellow background |
| \`<code>\` | Inline code fragment | monospace |
| \`<pre>\` | Preformatted block | preserves whitespace |
| \`<sub>\` / \`<sup>\` | Subscript / superscript | smaller, offset |
| \`<br>\` | Line break within text | new line |
| \`<hr>\` | Thematic break | horizontal rule |

\`\`\`html
<p><strong>Warning:</strong> Do not delete production data.</p>
<p>I <em>really</em> need to learn <code>git commit</code>.</p>
<p>Water: H<sub>2</sub>O. Area: m<sup>2</sup></p>

<pre><code>function hello() {
  return "Hi";
}</code></pre>
\`\`\`

**Prefer semantic tags** over \`<b>\` and \`<i>\` — screen readers announce meaning, not just style.`,
      whyUse: "- Semantic tags convey meaning to assistive technology\n- Search engines understand emphasized vs normal text\n- code/pre give correct monospace rendering without extra CSS",
      whenToUse: "strong for warnings and key terms. em for vocal stress. code for API names. pre for multi-line snippets. sub/sup for chemistry and math.",
      steps: [
        { title: "strong vs b", body: "Use <strong> — it means 'important', not just bold." },
        { title: "em vs i", body: "Use <em> for emphasis — screen readers change tone." },
        { title: "Inline code", body: "Wrap function names: <code>fetch()</code>" },
        { title: "Block code", body: "Nest <code> inside <pre> for multi-line snippets." },
        { title: "Spacing", body: "Use CSS margin on p — not multiple <br> tags." },
      ],
      example: `\`\`\`html
<article>
  <p><strong>Note:</strong> Always validate user input.</p>
  <p>The <code>fetch()</code> API returns a <em>Promise</em>.</p>
  <p>E = mc<sup>2</sup></p>
  <pre><code>console.log('Hello, world');</code></pre>
</article>
\`\`\``,
      realWorld: "MDN wraps API names in <code>. Legal pages use <strong> for liability clauses. GitHub README renders pre/code blocks from markdown.",
      commonMistakes: `1. **b/i instead of strong/em** — loses semantic meaning
2. **br for vertical spacing** — use CSS margin/padding on p
3. **pre without code** — works but code inside pre is the standard pattern
4. **mark for everything** — reserve for search highlights or key terms`,
      tryIt: "Add a warning with strong, emphasize a word with em, and show a code snippet in pre/code.",
      quiz: quiz5([
        q("<strong> indicates…", ["Italic style", "Important content", "A hyperlink", "An image"], 1),
        q("<pre> preserves…", ["Link URLs", "Whitespace and line breaks", "Table borders", "Form data"], 1),
        q("For paragraph spacing, prefer…", ["Multiple br tags", "CSS on p elements", "hr tags", "Tables"], 1),
      ]),
    }
  ),

  "links": deep(
    24,
    "The anchor element connects the web — external sites, internal pages, same-page jumps, email, and phone links. This lesson covers href patterns, security, and accessible link text.",
    [
      "Create external, internal, and anchor links",
      "Open external links safely with rel=noopener",
      "Write descriptive link text for accessibility",
      "Use mailto and tel link schemes",
    ],
    {
      whatIs: `### The anchor element

\`\`\`html
<a href="https://developer.mozilla.org">MDN Docs</a>
<a href="about.html">About page</a>
<a href="#pricing">Jump to pricing</a>
<a href="mailto:hi@example.com">Email us</a>
<a href="tel:+15551234567">Call us</a>
\`\`\`

| Link type | href pattern |
|-----------|--------------|
| External | Full URL with https:// |
| Internal | Relative path: about.html, ../index.html |
| Anchor | #section-id matching element id |
| Email | mailto:address |
| Phone | tel:+number |

### Opening in new tab (security)

\`\`\`html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  External site
</a>
\`\`\`

\`rel="noopener noreferrer"\` prevents the new page from accessing \`window.opener\` — a security risk called **tab nabbing**.`,
      whyUse: "- Navigation is the backbone of the web\n- Descriptive links help screen reader users who hear link lists out of context\n- Proper rel attributes protect users from security exploits",
      whenToUse: "Nav menus, CTAs, breadcrumbs, in-article references, download links, footers.",
      steps: [
        { title: "External link", body: 'href="https://..." with full protocol.' },
        { title: "Internal link", body: 'href="page.html" — relative to current file location.' },
        { title: "Anchor link", body: 'href="#contact" matches <section id="contact">.' },
        { title: "New tab safety", body: 'target="_blank" rel="noopener noreferrer" always together.' },
        { title: "Descriptive text", body: '"Read the HTML tutorial" — not "click here".' },
      ],
      example: `\`\`\`html
<nav>
  <a href="https://roadmap.sh/html" target="_blank" rel="noopener noreferrer">
    HTML Roadmap
  </a>
  <a href="#pricing">Pricing</a>
</nav>

<main>
  <section id="pricing">
    <h2>Pricing</h2>
    <p>Plans start at $9/month.</p>
  </section>
</main>
\`\`\``,
      realWorld: "Every nav bar and Google search result is a link. MDN uses millions of internal anchor links for documentation cross-references.",
      commonMistakes: `1. **"Click here" link text** — meaningless out of context for screen readers
2. **target="_blank" without rel=noopener** — security vulnerability
3. **Broken relative paths** — check Network tab for 404s
4. **Empty href="#"** — use button for in-page actions instead`,
      tryIt: "Add an external link with target=_blank and rel=noopener. Add a same-page jump link to a section with matching id.",
      quiz: quiz5([
        q("The href attribute goes on…", ["<img>", "<a>", "<p>", "<h1>"], 1),
        q("target='_blank' opens the link in…", ["Same tab", "A new tab", "Downloads folder", "Email client"], 1),
        q("Anchor links use href like…", ["#section-id", "class=section", "src=section", "alt=section"], 0),
      ]),
    }
  ),

  "images-figure": deep(
    24,
    "Images are embedded with img — always include alt text. The figure and figcaption elements group images with captions semantically. This lesson covers accessibility, performance, and layout basics.",
    [
      "Embed images with src, alt, and dimensions",
      "Write meaningful alt text for accessibility",
      "Use figure and figcaption for captioned images",
      "Apply loading=lazy for below-fold images",
    ],
    {
      whatIs: `### The img element

\`\`\`html
<img src="photo.jpg" alt="Sunset over mountains" width="400" height="300">
\`\`\`

| Attribute | Purpose |
|-----------|---------|
| \`src\` | Image URL (relative or absolute) |
| \`alt\` | Text description — **required** for accessibility |
| \`width\` / \`height\` | Reserve space — prevents layout shift |
| \`loading="lazy"\` | Defer loading until near viewport |

### figure + figcaption

\`\`\`html
<figure>
  <img src="chart.png" alt="Sales grew 40% in Q4">
  <figcaption>Q4 2025 sales chart</figcaption>
</figure>
\`\`\`

**alt rules:**
- Describe the image content for screen readers
- Use \`alt=""\` only for purely decorative images
- Never omit alt on content images`,
      whyUse: "- alt text serves blind users and appears when images fail to load\n- width/height prevent Cumulative Layout Shift (CLS)\n- figure groups image + caption for semantic meaning",
      whenToUse: "Product photos, heroes, charts, avatars. figure when the image has a caption. lazy for below-fold images.",
      steps: [
        { title: "Always set alt", body: "Describe what the image shows — not 'image' or filename." },
        { title: "Set dimensions", body: "width and height in HTML or CSS — stops page jumping on load." },
        { title: "Use figure", body: "Wrap image + figcaption when caption adds context." },
        { title: "Decorative images", body: 'alt="" — screen reader skips, no redundant noise.' },
        { title: "Optimize files", body: "Compress images; prefer WebP; use loading=lazy below fold." },
      ],
      example: `\`\`\`html
<img
  src="https://picsum.photos/400/200"
  alt="Random landscape photograph"
  width="400"
  height="200"
  loading="lazy">

<figure>
  <img src="avatar.jpg" alt="Jane Developer portrait" width="200">
  <figcaption>Jane — Full-stack developer</figcaption>
</figure>
\`\`\``,
      realWorld: "Amazon product pages have descriptive alt on every image. Google Image Search uses alt text. News sites use figure for photo credits.",
      commonMistakes: `1. **Missing or useless alt** ("image1.jpg") — accessibility failure
2. **Huge unoptimized files** — slow pages, bad Core Web Vitals
3. **Using images for text** — real text is searchable and accessible
4. **Lazy-loading above-fold hero** — hurts Largest Contentful Paint`,
      tryIt: "Add an image with descriptive alt. Wrap it in figure with figcaption. Set width and height.",
      quiz: quiz5([
        q("alt text is primarily for…", ["CSS styling", "Accessibility and fallback", "Link URLs", "Font selection"], 1),
        q("figcaption belongs inside…", ["<nav>", "<figure>", "<head>", "<table>"], 1),
        q("loading='lazy' defers…", ["CSS loading", "Off-screen image loading", "Form submission", "JavaScript"], 1),
      ]),
    }
  ),

  "lists": deep(
    22,
    "HTML lists structure grouped content — unordered bullets, ordered numbers, and description lists for term-definition pairs. Nav menus and tutorials rely on lists daily.",
    [
      "Build unordered lists with ul and li",
      "Build ordered lists with ol and li",
      "Create description lists with dl, dt, and dd",
      "Nest lists correctly for sub-items",
    ],
    {
      whatIs: `### Three list types

**Unordered** — order doesn't matter:
\`\`\`html
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
\`\`\`

**Ordered** — sequence matters:
\`\`\`html
<ol>
  <li>Preheat oven to 180°C</li>
  <li>Mix dry ingredients</li>
  <li>Bake for 25 minutes</li>
</ol>
\`\`\`

**Description** — term + definition:
\`\`\`html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets</dd>
</dl>
\`\`\`

### Nesting

\`\`\`html
<ul>
  <li>Fruits
    <ul>
      <li>Apple</li>
      <li>Banana</li>
    </ul>
  </li>
</ul>
\`\`\``,
      whyUse: "- Screen readers announce 'list, 3 items' — structure aids navigation\n- Search engines understand grouped related content\n- Nav bars conventionally use ul > li > a",
      whenToUse: "ul: features, tags, nav items. ol: steps, rankings, tutorials. dl: glossaries, metadata pairs.",
      steps: [
        { title: "Choose list type", body: "Order matters? ol. Term definitions? dl. Everything else? ul." },
        { title: "li as direct child", body: "Only li elements directly inside ul/ol — not div wrappers." },
        { title: "Nest for hierarchy", body: "Place ul/ol inside li for sub-lists." },
        { title: "Nav pattern", body: "ul > li > a — remove bullets with CSS list-style: none." },
        { title: "Style with CSS", body: "Don't use br or manual bullets — use real list markup." },
      ],
      example: `\`\`\`html
<h2>Recipe Steps</h2>
<ol>
  <li>Preheat oven</li>
  <li>Mix batter</li>
  <li>Bake 25 minutes</li>
</ol>

<h2>Ingredients</h2>
<ul>
  <li>Flour</li>
  <li>Eggs</li>
</ul>
\`\`\``,
      realWorld: "Google search results are ordered lists. Wikipedia table of contents uses nested ul. Site footers group links in ul/li.",
      commonMistakes: `1. **Manual bullets with br** — not a real list, bad for accessibility
2. **ol when order doesn't matter** — semantic mismatch
3. **li not direct child of ul/ol** — invalid in strict parsing
4. **Using lists for layout** — use CSS Grid/Flexbox instead`,
      tryIt: "Build a recipe page: ol for steps, ul for ingredients, dl for cooking terms.",
      quiz: quiz5([
        q("ul displays items with…", ["Numbers", "Bullets", "Table cells", "Form fields"], 1),
        q("dl pairs use…", ["li only", "dt and dd", "th and td", "h1 and p"], 1),
        q("Recipe steps should use…", ["<ul>", "<ol>", "<table>", "<iframe>"], 1),
      ]),
    }
  ),

  "tables": deep(
    22,
    "Tables display tabular data — pricing, schedules, comparisons. This lesson teaches semantic table structure with thead, tbody, th, and td, and when tables are the wrong tool.",
    [
      "Build tables with thead, tbody, tr, th, and td",
      "Use th for column and row headers",
      "Add caption to describe table purpose",
      "Recognize when not to use tables",
    ],
    {
      whatIs: `### Semantic table structure

\`\`\`html
<table>
  <caption>Team Members</caption>
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alice</td>
      <td>Developer</td>
    </tr>
    <tr>
      <td>Bob</td>
      <td>Designer</td>
    </tr>
  </tbody>
</table>
\`\`\`

| Element | Role |
|---------|------|
| \`<table>\` | Container |
| \`<caption>\` | Table title (first child) |
| \`<thead>\` | Header row group |
| \`<tbody>\` | Data row group |
| \`<tr>\` | Table row |
| \`<th>\` | Header cell — bold by default |
| \`<td>\` | Data cell |

**scope="col"** on th tells screen readers which column the header labels.`,
      whyUse: "- Correct semantics let screen readers navigate by row/column\n- Tables make comparative data scannable\n- caption gives context before data is read aloud",
      whenToUse: "Pricing grids, sports scores, schedules, scientific data. **Never** for page layout — use CSS Grid or Flexbox.",
      steps: [
        { title: "Start with table", body: "Wrap everything in <table>." },
        { title: "Add caption", body: "First child — describes what the table contains." },
        { title: "thead for headers", body: "th with scope=col in header row." },
        { title: "tbody for data", body: "td cells in body rows." },
        { title: "Style with CSS", body: "border-collapse: collapse; padding on th/td." },
      ],
      example: `\`\`\`html
<table>
  <caption>Movie Ratings</caption>
  <thead>
    <tr><th scope="col">Title</th><th scope="col">Year</th><th scope="col">Rating</th></tr>
  </thead>
  <tbody>
    <tr><td>Inception</td><td>2010</td><td>8.8</td></tr>
    <tr><td>Arrival</td><td>2016</td><td>7.9</td></tr>
  </tbody>
</table>
\`\`\``,
      realWorld: "Airline schedules, Stripe pricing tables, Wikipedia data tables, spreadsheet exports to HTML.",
      commonMistakes: `1. **Tables for page layout** — outdated, terrible for accessibility
2. **td instead of th for headers** — screen readers can't identify columns
3. **Missing caption** — users don't know what data represents
4. **Nested tables for layout** — email legacy pattern, not for web pages`,
      tryIt: "Create a 3-column movie table: Title, Year, Rating — with at least 5 rows and a caption.",
      quiz: quiz5([
        q("th is used for…", ["Regular data cells", "Header cells", "Images", "Links only"], 1),
        q("Tables should NOT be used for…", ["Pricing data", "Entire page layout", "Sports scores", "Schedules"], 1),
        q("Each horizontal row uses…", ["<tr>", "<td>", "<th>", "<table>"], 0),
      ]),
    }
  ),

  "forms-inputs": deep(
    26,
    "Forms collect user input — logins, signups, search, checkout. This lesson covers form structure, input types, labels, and the name attribute that makes data submittable.",
    [
      "Build forms with proper label associations",
      "Use appropriate input types (email, password, etc.)",
      "Add select, textarea, checkbox, and radio inputs",
      "Understand action, method, and name attributes",
    ],
    {
      whatIs: `### Basic form anatomy

\`\`\`html
<form action="/signup" method="POST">
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>

  <label for="pass">Password:</label>
  <input type="password" id="pass" name="password" required minlength="8">

  <button type="submit">Sign Up</button>
</form>
\`\`\`

| Attribute | Purpose |
|-----------|---------|
| \`action\` | URL that receives form data |
| \`method\` | GET (search) or POST (sensitive data) |
| \`name\` | Field name sent to server — **required for submission** |
| \`for\` / \`id\` | Links label to input — click label focuses input |

### Common input types

\`text\`, \`email\`, \`password\`, \`number\`, \`date\`, \`checkbox\`, \`radio\`, \`file\`, \`hidden\`

\`\`\`html
<textarea name="bio" rows="4" placeholder="Tell us about yourself"></textarea>

<select name="country">
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
</select>
\`\`\``,
      whyUse: "- Every auth, checkout, and contact flow starts with HTML forms\n- Correct labels are legally required for accessibility (WCAG)\n- Right input types trigger correct mobile keyboards and validation",
      whenToUse: "Login, signup, search bars, settings panels, surveys. React forms still render these same elements.",
      steps: [
        { title: "Wrap in form", body: "action + method attributes for server submission." },
        { title: "Label every input", body: "for attribute matches input id — never rely on placeholder alone." },
        { title: "Choose input type", body: "email for emails, password for secrets, number for quantities." },
        { title: "Add name attribute", body: "Without name, data won't appear in form submission." },
        { title: "Submit button", body: '<button type="submit"> — not type="button".' },
      ],
      example: `\`\`\`html
<form>
  <div>
    <label for="name">Full name</label>
    <input type="text" id="name" name="name" required>
  </div>
  <div>
    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>
  </div>
  <label>
    <input type="checkbox" name="agree" required>
    I agree to the terms
  </label>
  <button type="submit">Create account</button>
</form>
\`\`\``,
      realWorld: "Gmail login, Amazon checkout, Google search — all HTML forms underneath React or vanilla JS.",
      commonMistakes: `1. **Labels not linked to inputs** — click target and screen reader fail
2. **Placeholder as only label** — disappears on typing, not read as label
3. **Missing name attribute** — field ignored on submit
4. **type=text for email** — loses free validation and mobile keyboard`,
      tryIt: "Build a signup form: name, email, password, agree checkbox, and submit button — all with linked labels.",
      quiz: quiz5([
        q("label for='x' must match input…", ["class", "id", "type", "style"], 1),
        q("type='email' provides…", ["Video playback", "Built-in format validation", "SQL connection", "CSS styling"], 1),
        q("Submit button should have type…", ["button", "submit", "reset", "hidden"], 1),
      ]),
    }
  ),

  "form-validation": deep(
    24,
    "Browsers validate forms natively before JavaScript runs — required fields, patterns, min/max, and input types. This lesson teaches HTML5 constraint attributes and when to add a JS layer.",
    [
      "Apply required, minlength, and maxlength",
      "Validate formats with type and pattern",
      "Style :valid and :invalid states with CSS",
      "Know when JavaScript validation is still needed",
    ],
    {
      whatIs: `### Built-in validation attributes

| Attribute | Effect |
|-----------|--------|
| \`required\` | Field must have a value |
| \`minlength\` / \`maxlength\` | Text length bounds |
| \`min\` / \`max\` / \`step\` | Number/date bounds |
| \`pattern="[A-Za-z]+"\` | Custom regex validation |
| \`type="email"\` | Must look like an email |
| \`type="url"\` | Must look like a URL |

\`\`\`html
<input type="text" required minlength="3" pattern="[A-Za-z]+" title="Letters only">
<input type="number" min="1" max="120" step="1">
<input type="email" required>
\`\`\`

Browser blocks submit and shows a tooltip when constraints fail.

### CSS validation states

\`\`\`css
input:invalid { border-color: #ef4444; }
input:valid { border-color: #22c55e; }
\`\`\`

Use \`title\` on inputs to customize the pattern error message.`,
      whyUse: "- Free validation without writing JavaScript\n- Works even if JS fails to load\n- Correct first line of defense — add JS for async checks (username taken)",
      whenToUse: "Every form. Combine HTML5 constraints + JavaScript for server-side style rules.",
      steps: [
        { title: "Add required", body: "Empty field blocks form submission." },
        { title: "Use type=email", body: "Browser checks for @ symbol and domain shape." },
        { title: "Add pattern", body: "Regex for usernames, phone formats, postal codes." },
        { title: "Style states", body: "input:invalid and input:valid for visual feedback." },
        { title: "JS layer", body: "checkValidity() and setCustomValidity() for custom messages." },
      ],
      example: `\`\`\`html
<form>
  <label>Username (letters only, 3+ chars)</label>
  <input type="text" required minlength="3" pattern="[A-Za-z]+" title="Letters only">

  <label>Age (1–120)</label>
  <input type="number" min="1" max="120">

  <button type="submit">Submit</button>
</form>
\`\`\``,
      realWorld: "MDN forms guide demonstrates native validation. Most SPAs keep required on inputs before React Hook Form takes over.",
      commonMistakes: `1. **Only JavaScript validation** — fails for no-JS users and before JS loads
2. **Overly strict pattern regex** — test with real user input
3. **No user-friendly error message** — add title attribute on pattern inputs
4. **Relying on client validation alone** — always validate on server too`,
      tryIt: "Add pattern for letters-only username. Style :invalid with red border and :valid with green.",
      quiz: quiz5([
        q("required prevents…", ["CSS loading", "Submitting empty fields", "Image display", "Link clicks"], 1),
        q("type='email' checks…", ["Image dimensions", "Email-like format", "Password strength", "SQL syntax"], 1),
        q("pattern attribute uses…", ["JSON", "Regular expressions", "CSS selectors", "HTML comments"], 1),
      ]),
    }
  ),

  "semantic-html": deep(
    24,
    "Semantic elements describe page regions by meaning — header, nav, main, article, section, aside, footer. This lesson replaces div soup with landmarks that help users, search engines, and your future self.",
    [
      "Use landmark elements for page regions",
      "Apply one main element per page",
      "Choose article vs section correctly",
      "Add a skip navigation link",
    ],
    {
      whatIs: `### Landmark elements

\`\`\`html
<body>
  <header>
    <h1>My Blog</h1>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
  </header>

  <main id="main">
    <article>
      <h2>Post Title</h2>
      <p>Self-contained blog post content…</p>
    </article>
  </main>

  <aside>
    <h2>Related links</h2>
  </aside>

  <footer>
    <p>&copy; 2025 My Blog</p>
  </footer>
</body>
\`\`\`

| Element | Meaning |
|---------|---------|
| \`<header>\` | Introductory content, logo bar |
| \`<nav>\` | Navigation links |
| \`<main>\` | Primary content — **one per page** |
| \`<article>\` | Self-contained content (blog post, card) |
| \`<section>\` | Thematic grouping with heading |
| \`<aside>\` | Sidebar, tangentially related |
| \`<footer>\` | Footer info for section or page |`,
      whyUse: "- Screen readers offer 'jump to navigation' and 'jump to main content'\n- Google understands article as primary content\n- Code is self-documenting — easier maintenance",
      whenToUse: "Every page layout. One <main>. Nav inside <header> is the common pattern.",
      steps: [
        { title: "Sketch regions", body: "Draw header, nav, main, footer on paper before coding." },
        { title: "Replace div.header", body: "Use <header> — same styling, better meaning." },
        { title: "One main", body: "Single primary content area per page." },
        { title: "article vs section", body: "article = standalone (could be syndicated); section = grouped theme." },
        { title: "Skip link", body: '<a href="#main" class="skip">Skip to content</a> for keyboard users.' },
      ],
      example: `\`\`\`html
<a href="#main" class="skip">Skip to content</a>
<header><h1>DevLearn</h1></header>
<main id="main">
  <article>
    <h2>Semantic HTML</h2>
    <p>Meaningful tags improve accessibility and SEO.</p>
  </article>
</main>
<footer><p>&copy; 2025</p></footer>
\`\`\``,
      realWorld: "MDN, GitHub, and news sites use landmarks. Lighthouse accessibility checks for main and heading structure.",
      commonMistakes: `1. **div soup** — div for everything when semantic tags fit
2. **Multiple main elements** — confuses assistive technology
3. **section without heading** — section should have h2–h6 child
4. **nav for every link group** — reserve nav for major navigation`,
      tryIt: "Build a page with header, nav, main, article, and footer. Add a skip-to-content link.",
      quiz: quiz5([
        q("<main> should appear…", ["Many times per page", "Once per page", "Only in footer", "Never"], 1),
        q("<nav> is intended for…", ["Random divs", "Navigation links", "Images only", "CSS files"], 1),
        q("Semantic HTML primarily helps…", ["npm installs", "Screen readers and SEO", "Git versioning", "Docker builds"], 1),
      ]),
    }
  ),

  "div-span-display": deep(
    22,
    "div and span are generic containers with no semantic meaning. Block elements stack vertically; inline elements flow in text lines. This lesson teaches when generics are appropriate and when semantic tags win.",
    [
      "Distinguish block and inline display behavior",
      "Use div for block-level grouping",
      "Use span for inline text hooks",
      "Prefer semantic elements when meaning exists",
    ],
    {
      whatIs: `### Block vs inline

**Block elements** start on a new line and take full available width:
\`div\`, \`p\`, \`h1\`–\`h6\`, \`ul\`, \`section\`, \`article\`

**Inline elements** flow within a line of text:
\`span\`, \`a\`, \`strong\`, \`em\`, \`code\`

\`\`\`html
<div class="card">
  <p>Only <span class="highlight">2 left</span> in stock!</p>
</div>
\`\`\`

### div and span — no semantics

| Element | Display | Use when |
|---------|---------|----------|
| \`<div>\` | block | No semantic tag fits — layout wrapper |
| \`<span>\` | inline | Style part of a sentence |

\`\`\`html
<!-- Prefer semantic when possible -->
<article>
  <h2>Product</h2>
  <p>Price: <span class="price">$29</span></p>
</article>
\`\`\``,
      whyUse: "- div/span are CSS hooks when no semantic element applies\n- Understanding display types explains layout bugs\n- Semantic-first approach improves accessibility",
      whenToUse: "div: card wrappers, grid items, layout containers. span: highlight one word, wrap icon + text. Prefer article, section, nav when meaning fits.",
      steps: [
        { title: "Identify block elements", body: "p, div, h1 — each starts a new line." },
        { title: "Identify inline elements", body: "span, a, strong — sit on the same line." },
        { title: "div for grouping", body: "Wrap related blocks for CSS Grid/Flexbox." },
        { title: "span for inline", body: "Color or bold one word without breaking the line." },
        { title: "Semantic first", body: "Ask: is this navigation? article? header? — use that tag." },
      ],
      example: `\`\`\`html
<div class="product-card">
  <h2>Wireless Mouse</h2>
  <p>Price: <span class="sale">$24.99</span> <span class="was">$39.99</span></p>
  <p>Rating: <span class="stars">★★★★☆</span></p>
</div>
\`\`\``,
      realWorld: "React components often return div wrappers. CSS frameworks use .container divs. span wraps dynamic values in templates.",
      commonMistakes: `1. **div soup instead of semantic tags** — harder to maintain and less accessible
2. **div inside p** — invalid HTML (p only allows phrasing content)
3. **span for block layout** — use div or semantic block element
4. **Nested interactive elements** — don't put button inside a`,
      tryIt: "Wrap content in div.card. Highlight a word with span. Add CSS to style both.",
      quiz: quiz5([
        q("div is a…", ["Inline-only element", "Block container", "Image tag", "Form control"], 1),
        q("span is used for…", ["Full-page layout", "Inline text grouping", "Table rows", "List bullets"], 1),
        q("A p element inside another p is…", ["Valid", "Invalid HTML", "Required", "Semantic best practice"], 1),
      ]),
    }
  ),
};
