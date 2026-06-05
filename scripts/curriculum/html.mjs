import { L, q } from "./helper.mjs";
import { applyAllDeepOverrides } from "./deep-content/merge.mjs";
import { HTML_GENERATED } from "./deep-content/generated/html.mjs";
import { HTML_DEEP } from "./html-deep/index.mjs";

const pg = (html, css = "", js = "") => ({
  playground: "html",
  starterCode: { html, css, js },
});

/** Aligned with https://roadmap.sh/html */
export const _htmlLessons = [
  L("what-is-html", "What is HTML?", "html", "base", 1, 18, {
    summary: "HTML is the standard markup language for web pages — it defines structure and content, not appearance.",
    objectives: ["Explain what HTML is", "Distinguish HTML from CSS and JavaScript", "Understand tags and attributes", "Know HTML's role in frontend development"],
    whatIs: `**HTML** (HyperText Markup Language) is the standard markup for documents displayed in browsers. Per [roadmap.sh/html](https://roadmap.sh/html), HTML defines **content and structure** using **elements** (tags + attributes).

\`\`\`
HTML  → structure (headings, paragraphs, links)
CSS   → presentation (colors, layout)
JS    → behavior (interactivity)
\`\`\`

HTML is **not** a programming language — it describes document structure.`,
    whyUse: "Every webpage — Google, Amazon, this app — outputs HTML. Browsers only render what HTML (or frameworks that generate HTML) provides.",
    whenToUse: "Always the first layer: text, images, forms, navigation, semantic regions before CSS styling or JS logic.",
    steps: [
      { title: "Browser requests page", body: "Server returns HTML document" },
      { title: "Parser builds DOM", body: "Tree of elements from tags" },
      { title: "CSS styles DOM", body: "Separate stylesheet linked in head" },
      { title: "JS manipulates DOM", body: "Adds interactivity after parse" },
      { title: "View source", body: "Right-click → View Page Source on any site" },
    ],
    example: `\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head><title>My Page</title></head>
<body>
  <h1>Hello Web</h1>
  <p>HTML structures this content.</p>
</body>
</html>
\`\`\``,
    realWorld: "React and Angular compile to HTML in the browser. WordPress, Shopify, and Wikipedia all serve HTML documents.",
    commonMistakes: "1. **Thinking HTML is CSS** — colors are CSS\n2. **Skipping HTML for React** — JSX still becomes HTML elements\n3. **Using tables for layout** — use CSS Grid/Flexbox",
    tryIt: "Change the h1 text. Add a second paragraph describing what you want to learn.",
    quiz: [q("HTML defines…", ["Database schema", "Content and structure", "Server routing", "Git history"], 1), q("HTML works with…", ["CSS and JavaScript", "Only Python", "SQL only", "Docker only"], 0), q("HTML elements use…", ["Tags and attributes", "Only CSS classes", "npm packages", "SQL queries"], 0)],
    ...pg("<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>Hello HTML</title></head>\n<body>\n  <h1>Hello Web</h1>\n  <p>HTML structures content. CSS styles it. JS makes it interactive.</p>\n</body>\n</html>", "body { font-family: system-ui; padding: 2rem; max-width: 600px; margin: 0 auto; line-height: 1.6; }\nh1 { color: #ea580c; }"),
  }),

  L("document-structure", "HTML Document Structure", "html", "base", 2, 20, {
    summary: "Every webpage shares the same HTML skeleton — DOCTYPE, html, head, and body.",
    objectives: ["Write a valid HTML5 document", "Know what head vs body contains", "Understand DOCTYPE purpose", "Create a page that passes browser validation"],
    whatIs: `Every page starts with the same skeleton. Tags almost always come in **pairs**: \`<tag>\` and \`</tag>\`.

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head><!-- metadata --></head>
  <body><!-- visible content --></body>
</html>
\`\`\``,
    whyUse: "HTML is the foundation. CSS cannot style what does not exist. JavaScript cannot click a button that was never created.",
    whenToUse: "Every .html file. Always start with <!DOCTYPE html> on line 1.",
    steps: [
      { title: "Create index.html", body: "New file ending in .html" },
      { title: "Add DOCTYPE and html", body: '<!DOCTYPE html> then <html lang="en">' },
      { title: "Add head", body: "charset meta and <title> for browser tab" },
      { title: "Add body", body: "All visible content inside <body>" },
      { title: "Preview", body: "Open with Live Server" },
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
\`\`\``,
    realWorld: "View source on Wikipedia — always find DOCTYPE, html, head, body. React apps output this via index.html.",
    commonMistakes: "1. **Missing DOCTYPE** — quirks mode\n2. **Content outside body**\n3. **Multiple h1 tags** — one per page for SEO",
    tryIt: "Change the title to your name. Add viewport meta for mobile.",
    quiz: [q("Visible content goes in…", ["<head>", "<body>", "<!DOCTYPE>", "<meta>"], 1), q("<!DOCTYPE html> declares…", ["CSS file", "HTML5 document", "JavaScript module", "Database"], 1), q("<title> appears in…", ["Page body", "Browser tab", "Footer", "Console"], 1)],
    ...pg("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>My first HTML page.</p>\n</body>\n</html>", "body { font-family: Georgia, serif; max-width: 600px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }\nh1 { color: #1e40af; }"),
  }),

  L("head-body-meta", "Head, Body & Meta Tags", "html", "base", 3, 20, {
    summary: "The head holds invisible metadata — charset, viewport, SEO description. The body holds everything users see.",
    objectives: ["Use essential meta tags", "Add viewport for mobile", "Write descriptive title tags", "Know what belongs in head vs body"],
    whatIs: `**<head>** — metadata (not displayed):
- \`<meta charset="UTF-8">\` — character encoding
- \`<meta name="viewport" content="width=device-width, initial-scale=1">\` — mobile scaling
- \`<meta name="description" content="...">\` — SEO snippet
- \`<link rel="stylesheet" href="style.css">\` — CSS

**<body>** — all visible UI`,
    whyUse: "Missing charset breaks emoji/accents. Missing viewport makes mobile sites tiny. Meta description affects Google click-through.",
    whenToUse: "Every page needs charset + viewport. Unique title and description per page for SEO.",
    steps: [
      { title: "charset UTF-8", body: "First child of head — supports all characters" },
      { title: "viewport meta", body: "width=device-width, initial-scale=1" },
      { title: "title", body: "Unique per page, 50-60 chars" },
      { title: "description", body: "150-160 char summary for search results" },
      { title: "link CSS", body: '<link rel="stylesheet" href="styles.css">' },
    ],
    example: `\`\`\`html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Learn web development step by step">
  <title>DevLearn — Web Development</title>
  <link rel="stylesheet" href="styles.css">
</head>
\`\`\``,
    realWorld: "Google Search Console flags missing viewport. Lighthouse SEO audit checks meta description.",
    commonMistakes: "1. **Scripts blocking head** — use defer\n2. **Same title on every page** — bad SEO\n3. **Meta keywords tag** — ignored by Google since 2009",
    tryIt: "Add viewport and description meta. Change title to describe this lesson.",
    quiz: [q("viewport meta is for…", ["Print styles", "Mobile responsive scaling", "SQL", "Images only"], 1), q("charset UTF-8 supports…", ["ASCII only", "Emoji and accents", "Videos", "CSS"], 1), q("CSS link goes in…", ["<body> only", "<head>", "<footer>", "<img>"], 1)],
    ...pg("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Learn HTML head and meta tags\">\n  <title>Head & Meta</title>\n</head>\n<body><h1>Check the &lt;head&gt; in DevTools Elements tab</h1></body>\n</html>", "body { font-family: system-ui; padding: 2rem; }"),
  }),

  L("headings-paragraphs", "Headings & Paragraphs", "html", "base", 4, 18, {
    summary: "Use h1–h6 for document outline and p for text blocks — the building blocks of every page.",
    objectives: ["Use heading hierarchy h1→h6 correctly", "Write semantic paragraphs with p", "Create a readable page outline", "Understand SEO impact of headings"],
    whatIs: `**Headings** (\`<h1>\`–\`<h6>\`) define page outline.\n**Paragraphs** (\`<p>\`) wrap text blocks.\n\n\`<h1>\` = most important (one per page). Never use headings just for big text — that's CSS.`,
    whyUse: "Screen readers navigate by headings. Google uses headings to understand topics.",
    whenToUse: "h1: page title. h2: major sections. h3: subsections. p: normal text.",
    steps: [
      { title: "One h1", body: "Main topic per page" },
      { title: "h2 sections", body: "Don't skip h1 → h4" },
      { title: "Nest logically", body: "h3 under h2" },
      { title: "Wrap text in p", body: "Not raw text in body" },
      { title: "Check outline", body: "DevTools accessibility tree" },
    ],
    example: `\`\`\`html
<h1>Chocolate Cake Recipe</h1>
<p>A rich, moist cake perfect for birthdays.</p>
<h2>Ingredients</h2>
<p>Flour, cocoa, eggs, butter.</p>
<h2>Steps</h2>
<h3>Prepare batter</h3>
<p>Mix dry then wet ingredients.</p>
\`\`\``,
    realWorld: "BBC News: h1 headline, h2 section breaks. MDN uses strict hierarchy across thousands of pages.",
    commonMistakes: "1. **Multiple h1s** 2. **Skipping levels** 3. **h2 for font size only**",
    tryIt: "Create About Me: h1 name, h2 Skills + Hobbies sections with paragraphs.",
    quiz: [q("How many h1 per page?", ["Unlimited", "One (best practice)", "Three", "None"], 1), q("h2 is for…", ["Smallest text", "Major sections", "Metadata", "Images"], 1), q("Normal text uses…", ["<div> only", "<p>", "<h6>", "<br> only"], 1)],
    ...pg("<h1>Page Title</h1>\n<p>Introduction paragraph.</p>\n<h2>Section One</h2>\n<p>Details about section one.</p>\n<h2>Section Two</h2>\n<p>Details about section two.</p>", "h1 { border-bottom: 2px solid #333; padding-bottom: 0.5rem; }\nh2 { color: #555; margin-top: 1.5rem; }\np { line-height: 1.7; }"),
  }),

  L("text-formatting", "Text Formatting Tags", "html", "base", 5, 18, {
    summary: "strong, em, mark, code, sub, sup, br, and hr — semantic inline text formatting.",
    objectives: ["Use strong and em for importance/emphasis", "Mark highlighted text", "Display code with code and pre", "Use sub/sup for formulas"],
    whatIs: `| Tag | Purpose |
|-----|---------|
| \`<strong>\` | Important (bold) |
| \`<em>\` | Emphasis (italic) |
| \`<mark>\` | Highlighted text |
| \`<code>\` | Inline code |
| \`<pre>\` | Preformatted block |
| \`<sub>\` / \`<sup>\` | Subscript / superscript |
| \`<br>\` | Line break (use sparingly) |
| \`<hr>\` | Thematic break |`,
    whyUse: "Semantic tags convey meaning to screen readers and search engines — not just visual style.",
    whenToUse: "strong for warnings, em for stress, code for variable names, pre for code blocks, sub/sup for H₂O and x².",
    steps: [
      { title: "strong vs b", body: "Prefer <strong> — has meaning" },
      { title: "em vs i", body: "Prefer <em> for emphasis" },
      { title: "code", body: '<code>const x = 1;</code>' },
      { title: "pre + code", body: "Multi-line code blocks" },
      { title: "Avoid br soup", body: "Use p for paragraphs, not br br br" },
    ],
    example: `\`\`\`html
<p><strong>Warning:</strong> Do not delete production data.</p>
<p>I <em>really</em> need to learn <code>git commit</code>.</p>
<p>Water: H<sub>2</sub>O. Area: m<sup>2</sup></p>
<pre><code>function hello() {
  return "Hi";
}</code></pre>
\`\`\``,
    realWorld: "Documentation sites wrap API names in <code>. Legal pages use <strong> for liability text.",
    commonMistakes: "1. **b/i instead of strong/em** — loses semantics\n2. **br for spacing** — use CSS margin\n3. **pre without code** — still works but code is standard",
    tryIt: "Add a warning with strong, emphasize a word with em, show a code snippet in pre.",
    quiz: [q("<strong> means…", ["Italic", "Important", "Link", "Image"], 1), q("<pre> preserves…", ["Colors", "Whitespace and line breaks", "Links", "Forms"], 1), q("Prefer <br> over <p> for…", ["Never — use p for paragraphs", "Always", "Headings", "Tables"], 0)],
    ...pg("<p><strong>Note:</strong> Learn semantic tags, not just bold/italic.</p>\n<p>The <code>fetch()</code> API is <em>essential</em> for web apps.</p>\n<p>E = mc<sup>2</sup></p>\n<pre><code>console.log('Hello');</code></pre>", "code { background: #f1f5f9; padding: 0.15rem 0.4rem; border-radius: 4px; font-family: monospace; }\npre { background: #1e293b; color: #e2e8f0; padding: 1rem; border-radius: 8px; overflow-x: auto; }"),
  }),

  L("links", "Links & Anchors", "html", "base", 6, 20, {
    summary: "Navigate with <a href> — external URLs, internal pages, same-page anchors, email, and phone links.",
    objectives: ["Create external and internal links", "Use anchor links (#section)", "Open external links safely", "Write descriptive link text"],
    whatIs: `**Anchor** \`<a href="...">\` connects the web.

\`\`\`html
<a href="https://developer.mozilla.org">MDN</a>
<a href="about.html">About</a>
<a href="#contact">Jump to contact</a>
<a href="mailto:hi@example.com">Email us</a>
\`\`\``,
    whyUse: "The web is a network of linked documents. Navigation, SEO, and UX depend on proper links.",
    whenToUse: "Nav menus, CTAs, breadcrumbs, in-article references, download links.",
    steps: [
      { title: "External", body: 'href="https://..."' },
      { title: "Internal", body: 'href="page.html" relative path' },
      { title: "Anchor", body: 'href="#id" matches element id' },
      { title: "New tab", body: 'target="_blank" rel="noopener noreferrer"' },
      { title: "Descriptive text", body: '"Read the HTML tutorial" not "click here"' },
    ],
    example: `\`\`\`html
<nav>
  <a href="https://roadmap.sh/html" target="_blank" rel="noopener">HTML Roadmap</a>
  <a href="#pricing">Pricing</a>
</nav>
<section id="pricing"><h2>Pricing</h2></section>
\`\`\``,
    realWorld: "Every nav bar, footer, and Google search result is a link. rel=noopener prevents tab-nabbing.",
    commonMistakes: "1. **'Click here'** — bad for screen readers\n2. **Missing rel on target=_blank** — security risk\n3. **Broken relative paths** — check Network 404s",
    tryIt: "Add external link with target=_blank. Add same-page jump link to a section.",
    quiz: [q("href goes on…", ["<img>", "<a>", "<p>", "<h1>"], 1), q("target='_blank' opens…", ["Download", "New tab", "Email", "Same page"], 1), q("Anchor link uses…", ["#id", "class only", "src", "alt"], 0)],
    ...pg('<nav>\n  <a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a>\n  <a href="#contact">Contact</a>\n</nav>\n<section id="contact"><h2>Contact</h2><p>hello@example.com</p></section>', "nav a { margin-right: 1rem; color: #2563eb; }\nnav a:hover { text-decoration: underline; }"),
  }),

  L("images-figure", "Images & Figure", "html", "base", 7, 20, {
    summary: "Display images with img — src, alt, width. Wrap captions with figure and figcaption.",
    objectives: ["Embed images with img", "Write meaningful alt text", "Use figure/figcaption", "Choose relative vs absolute URLs"],
    whatIs: `\`\`\`html
<img src="photo.jpg" alt="Sunset over mountains" width="400">

<figure>
  <img src="chart.png" alt="Sales grew 40% in Q4">
  <figcaption>Q4 2025 sales chart</figcaption>
</figure>
\`\`\`

**alt** is required for accessibility. Empty alt="" for decorative images only.`,
    whyUse: "Images communicate faster than text. alt text serves blind users and SEO. figure groups image + caption semantically.",
    whenToUse: "Product photos, heroes, icons, charts, avatars. figure for content images with captions.",
    steps: [
      { title: "img basics", body: "src + alt always" },
      { title: "Dimensions", body: "width/height prevents layout shift" },
      { title: "figure", body: "Image + figcaption together" },
      { title: "Decorative", body: 'alt="" — screen reader skips' },
      { title: "Optimize", body: "Compress images, use WebP, loading=lazy" },
    ],
    example: `\`\`\`html
<img src="https://picsum.photos/400/200" alt="Random landscape" width="400" loading="lazy">
<figure>
  <img src="avatar.jpg" alt="Jane Developer portrait">
  <figcaption>Jane — Full-stack developer</figcaption>
</figure>
\`\`\``,
    realWorld: "Amazon has 10+ images per product with descriptive alt. Instagram feed is images in linked cards.",
    commonMistakes: "1. **Missing alt** 2. **Huge unoptimized files** 3. **Using images for text** — use real text",
    tryIt: "Add an image with descriptive alt. Wrap it in figure with figcaption.",
    quiz: [q("alt is for…", ["CSS width", "Accessibility description", "Link URL", "Font"], 1), q("figcaption goes inside…", ["<nav>", "<figure>", "<head>", "<table>"], 1), q("loading='lazy' helps…", ["SEO titles", "Defer off-screen image load", "Forms", "Git"], 1)],
    ...pg('<img src="https://picsum.photos/350/200" alt="Scenic landscape photograph" width="350">\n<figure>\n  <img src="https://picsum.photos/200/200" alt="Portrait placeholder" width="200">\n  <figcaption>Photo caption here</figcaption>\n</figure>', "img { border-radius: 8px; margin: 0.5rem 0; display: block; }\nfigcaption { font-size: 0.875rem; color: #64748b; margin-top: 0.25rem; }"),
  }),

  L("lists", "Lists (ul, ol, dl)", "html", "base", 8, 18, {
    summary: "Unordered bullets, ordered numbers, description lists, and nested lists — nav menus and structured content.",
    objectives: ["Create ul and ol lists", "Build description lists with dl/dt/dd", "Nest lists correctly", "Use lists for navigation"],
    whatIs: `- \`<ul>\` + \`<li>\` — bullets, order doesn't matter
- \`<ol>\` + \`<li>\` — numbers, order matters
- \`<dl>\` + \`<dt>\` + \`<dd>\` — term + definition pairs`,
    whyUse: "Screen readers announce 'list, 3 items'. Search engines understand grouped content. Nav bars use ul/li.",
    whenToUse: "ul: features, tags, nav. ol: steps, rankings. dl: glossaries, metadata key-value pairs.",
    steps: [
      { title: "ul", body: "<ul><li>Item</li></ul>" },
      { title: "ol", body: "Recipe steps, tutorials" },
      { title: "dl", body: "<dt>Term</dt><dd>Definition</dd>" },
      { title: "Nest", body: "ul inside li for sub-items" },
      { title: "Nav pattern", body: "ul > li > a with CSS list-style: none" },
    ],
    example: `\`\`\`html
<ul><li>HTML</li><li>CSS</li></ul>
<ol><li>Preheat oven</li><li>Mix batter</li></ol>
<dl>
  <dt>HTML</dt><dd>HyperText Markup Language</dd>
  <dt>CSS</dt><dd>Cascading Style Sheets</dd>
</dl>
\`\`\``,
    realWorld: "Google results are ordered lists. Wikipedia TOC is nested ul. Footer columns use ul/li.",
    commonMistakes: "1. **br instead of li** 2. **ol for unordered** 3. **li not direct child of ul/ol**",
    tryIt: "Recipe page: ol for steps, ul for ingredients, dl for cooking terms.",
    quiz: [q("ul shows…", ["Numbers", "Bullets", "Table rows", "Forms"], 1), q("dl uses…", ["li only", "dt and dd", "th and td", "h1 and p"], 1), q("Recipe steps need…", ["<ul>", "<ol>", "<table>", "<iframe>"], 1)],
    ...pg("<h2>Skills</h2>\n<ul><li>HTML</li><li>CSS</li><li>JS</li></ul>\n<h2>Steps</h2>\n<ol><li>Learn HTML</li><li>Learn CSS</li></ol>\n<h2>Glossary</h2>\n<dl><dt>DOM</dt><dd>Document Object Model</dd></dl>", "ul li::marker { color: #3b82f6; }\ndl dt { font-weight: bold; }\ndl dd { margin-left: 0; color: #64748b; }"),
  }),

  L("tables", "Tables", "html", "base", 9, 18, {
    summary: "Display tabular data with table, thead, tbody, th, td — pricing, schedules, and comparisons.",
    objectives: ["Build semantic data tables", "Use th for headers", "Group with thead/tbody", "Know when NOT to use tables"],
    whatIs: `\`\`\`html
<table>
  <thead><tr><th>Product</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Keyboard</td><td>$49</td></tr>
  </tbody>
</table>
\`\`\``,
    whyUse: "Tables make data scannable. Correct for pricing, scores, schedules — not page layout.",
    whenToUse: "Data grids yes. Page layout no — use CSS Grid/Flexbox.",
    steps: [
      { title: "table wrapper", body: "Contains thead + tbody" },
      { title: "th headers", body: 'scope="col" for accessibility' },
      { title: "td data", body: "Regular cells" },
      { title: "caption", body: "<caption> describes table" },
      { title: "Style CSS", body: "border-collapse: collapse" },
    ],
    example: `\`\`\`html
<table>
  <caption>Team Members</caption>
  <thead><tr><th scope="col">Name</th><th scope="col">Role</th></tr></thead>
  <tbody><tr><td>Alice</td><td>Dev</td></tr></tbody>
</table>
\`\`\``,
    realWorld: "Airline schedules, Stripe pricing, Wikipedia data tables.",
    commonMistakes: "1. **Tables for layout** 2. **td instead of th for headers** 3. **No caption**",
    tryIt: "3-column movie table: Title, Year, Rating — 5 rows.",
    quiz: [q("th is for…", ["Data", "Headers", "Footer only", "Images"], 1), q("Tables should NOT…", ["Show pricing", "Layout entire page", "Show scores", "Show schedules"], 1), q("Rows use…", ["<tr>", "<td>", "<th>", "<table>"], 0)],
    ...pg("<table>\n  <thead><tr><th>Name</th><th>Role</th><th>City</th></tr></thead>\n  <tbody>\n    <tr><td>Alice</td><td>Designer</td><td>London</td></tr>\n    <tr><td>Bob</td><td>Developer</td><td>Paris</td></tr>\n  </tbody>\n</table>", "table { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #ccc; padding: 0.75rem; }\nth { background: #f1f5f9; }"),
  }),

  L("forms-inputs", "Forms & Inputs", "html", "base", 10, 22, {
    summary: "Collect user data — text, email, password, checkbox, radio, select, textarea, and submit.",
    objectives: ["Build forms with labels", "Use correct input types", "Pair label for/id", "Add required fields"],
    whatIs: `\`\`\`html
<form>
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>
  <button type="submit">Send</button>
</form>
\`\`\``,
    whyUse: "Login, signup, search, checkout, contact — every data submission starts with HTML forms.",
    whenToUse: "Auth pages, contact forms, settings, surveys. React forms still render these elements.",
    steps: [
      { title: "form wrapper", body: 'action + method (POST for sensitive)' },
      { title: "label + input", body: "Matching for and id" },
      { title: "input types", body: "email, password, number, date, file" },
      { title: "select/textarea", body: "Dropdowns and long text" },
      { title: "name attribute", body: "Required for form submission" },
    ],
    example: `\`\`\`html
<label for="pass">Password:</label>
<input type="password" id="pass" name="password" required minlength="8">
<label><input type="checkbox" name="agree"> I agree</label>
\`\`\``,
    realWorld: "Gmail login, Amazon checkout — HTML forms underneath React.",
    commonMistakes: "1. **Labels not linked** 2. **Placeholder as label** 3. **Missing name** 4. **type=text for email**",
    tryIt: "Signup form: name, email, password, agree checkbox, submit.",
    quiz: [q("label for='x' matches input…", ["class", "id", "type", "style"], 1), q("type='email' gives…", ["Free validation", "Video", "CSS", "SQL"], 0), q("Submit button type…", ["button", "submit", "reset", "hidden"], 1)],
    ...pg('<form>\n  <div><label for="name">Name:</label><br><input type="text" id="name" required></div>\n  <div><label for="email">Email:</label><br><input type="email" id="email" required></div>\n  <div><label for="pass">Password:</label><br><input type="password" id="pass" required></div>\n  <button type="submit">Sign Up</button>\n</form>', "form { max-width: 320px; font-family: system-ui; }\ninput { width: 100%; padding: 0.5rem; margin: 0.5rem 0 1rem; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }\nbutton { background: #2563eb; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 4px; cursor: pointer; }", "document.querySelector('form').addEventListener('submit', e => { e.preventDefault(); alert('Submitted (demo)'); });"),
  }),

  L("form-validation", "HTML Form Validation", "html", "intermediate", 11, 20, {
    summary: "Native browser validation — required, minlength, pattern, type=email — before JavaScript.",
    objectives: ["Use required and minlength", "Validate with pattern regex", "Show validation states", "Know when to add JS validation"],
    whatIs: `Built-in constraints:
- \`required\` — must fill
- \`minlength\` / \`maxlength\`
- \`min\` / \`max\` / \`step\` (numbers)
- \`pattern="[A-Za-z]+"\` — regex
- \`type="email"\` / \`type="url"\` — format checks`,
    whyUse: "Free validation without JavaScript. Works offline. Good first line — add JS for custom rules.",
    whenToUse: "Every form. Combine HTML5 validation + JS for async checks (username taken).",
    steps: [
      { title: "required", body: "Empty field blocks submit" },
      { title: "type=email", body: "Must contain @" },
      { title: "pattern", body: "Custom regex on text inputs" },
      { title: ":invalid CSS", body: "input:invalid { border-color: red; }" },
      { title: "JS layer", body: "checkValidity(), setCustomValidity()" },
    ],
    example: `\`\`\`html
<input type="text" required minlength="3" pattern="[A-Za-z]+" title="Letters only">
<input type="number" min="1" max="100" step="1">
\`\`\``,
    realWorld: "MDN forms guide. Most SPAs still use required on inputs before JS frameworks take over.",
    commonMistakes: "1. **Only JS validation** — misses no-JS users\n2. **Bad regex in pattern** — test thoroughly\n3. **No error messages** — title attribute helps",
    tryIt: "Add pattern for phone format. Style :invalid with red border.",
    quiz: [q("required prevents…", ["CSS", "Empty submission", "Images", "Links"], 1), q("type='email' validates…", ["Image size", "Email format", "Password strength", "SQL"], 1), q("pattern uses…", ["JSON", "Regular expression", "CSS", "HTML entities"], 1)],
    ...pg('<form>\n  <label>Username (letters only, 3+ chars):</label>\n  <input type="text" required minlength="3" pattern="[A-Za-z]+" title="Letters only">\n  <label>Age (1-120):</label>\n  <input type="number" min="1" max="120">\n  <button type="submit">Validate</button>\n</form>', "input { display: block; margin: 0.5rem 0 1rem; padding: 0.5rem; border: 2px solid #ccc; border-radius: 4px; }\ninput:invalid { border-color: #ef4444; }\ninput:valid { border-color: #22c55e; }\nbutton { padding: 0.5rem 1rem; background: #2563eb; color: white; border: none; border-radius: 4px; }"),
  }),

  L("semantic-html", "Semantic HTML", "html", "base", 12, 20, {
    summary: "header, nav, main, article, section, aside, footer — meaningful structure instead of div soup.",
    objectives: ["Use landmark regions", "Replace generic divs", "Improve SEO and a11y", "Add skip navigation link"],
    whatIs: `Semantic tags describe **meaning**:
- \`<header>\` — intro / logo bar
- \`<nav>\` — navigation
- \`<main>\` — primary content (one per page)
- \`<article>\` — self-contained content
- \`<section>\` — thematic group
- \`<aside>\` — sidebar
- \`<footer>\` — footer info`,
    whyUse: "Screen readers offer 'jump to navigation'. Google understands article as main content. Self-documenting code.",
    whenToUse: "Every page. One <main>. Nav inside header is common pattern.",
    steps: [
      { title: "Sketch regions", body: "header, nav, main, footer" },
      { title: "Replace div.header", body: "Use <header>" },
      { title: "One main", body: "Single primary content area" },
      { title: "article vs section", body: "article = standalone; section = grouping" },
      { title: "Skip link", body: '<a href="#main">Skip to content</a>' },
    ],
    example: `\`\`\`html
<header><h1>Blog</h1><nav><a href="/">Home</a></nav></header>
<main id="main">
  <article><h2>Post Title</h2><p>Content...</p></article>
</main>
<footer><p>&copy; 2025</p></footer>
\`\`\``,
    realWorld: "MDN, GitHub, NYT use landmarks. Lighthouse checks for main and headings.",
    commonMistakes: "1. **div soup** 2. **Multiple main** 3. **section without heading**",
    tryIt: "Build header/nav/main/article/footer page. Add skip link.",
    quiz: [q("<main> appears…", ["Many times", "Once per page", "In footer", "Never"], 1), q("<nav> is for…", ["Any div", "Navigation links", "Images", "CSS"], 1), q("Semantic HTML helps…", ["npm only", "Screen readers and SEO", "Git", "Docker"], 1)],
    ...pg("<a href='#main' class='skip'>Skip to content</a>\n<header><h1>My Blog</h1><nav><a href='#'>Home</a> | <a href='#'>About</a></nav></header>\n<main id='main'><article><h2>First Post</h2><p>Semantic HTML content.</p></article></main>\n<footer><p>&copy; 2025</p></footer>", ".skip { position: absolute; left: -9999px; }\n.skip:focus { left: 1rem; top: 1rem; background: #2563eb; color: white; padding: 0.5rem; }\nheader, footer { background: #1e293b; color: white; padding: 1rem 2rem; }\nnav a { color: #93c5fd; margin-right: 1rem; }\nmain { max-width: 700px; margin: 2rem auto; padding: 0 1rem; }"),
  }),

  L("div-span-display", "div, span & Block vs Inline", "html", "base", 13, 18, {
    summary: "div and span are generic containers — block vs inline display affects layout. Use semantic tags when possible.",
    objectives: ["Distinguish block and inline elements", "Use div for block grouping", "Use span for inline styling hooks", "Prefer semantic tags over div"],
    whatIs: `**Block** (div, p, h1): starts new line, full width
**Inline** (span, a, strong): flows in text line

\`\`\`html
<div class="card">
  <p>Text with <span class="highlight">highlighted</span> word.</p>
</div>
\`\`\``,
    whyUse: "div/span have no semantic meaning — use when no better tag exists. CSS hooks for layout wrappers.",
    whenToUse: "div: layout wrappers, card containers. span: style part of sentence. Prefer article, section, nav when meaning fits.",
    steps: [
      { title: "Block elements", body: "p, div, h1 — stack vertically" },
      { title: "Inline elements", body: "span, a, em — sit in line" },
      { title: "div wrapper", body: "Group blocks for CSS Grid/Flex" },
      { title: "span inline", body: "Color one word without breaking line" },
      { title: "Semantic first", body: "Don't div everything" },
    ],
    example: `\`\`\`html
<article>
  <h2>Title</h2>
  <p>Price: <span class="price">$29</span></p>
</article>
\`\`\``,
    realWorld: "React components often return div wrappers. CSS frameworks use .container divs.",
    commonMistakes: "1. **div soup instead of semantic** 2. **div inside p** — invalid HTML 3. **span for block layout**",
    tryIt: "Wrap content in div.card. Highlight a word with span.",
    quiz: [q("div is…", ["Inline only", "Block container", "Image tag", "Form"], 1), q("span is for…", ["Page layout", "Inline text grouping", "Tables", "Lists"], 1), q("p inside p is…", ["Valid", "Invalid HTML", "Required", "Semantic"], 1)],
    ...pg('<div class="card">\n  <h2>Product</h2>\n  <p>Only <span class="highlight">2 left</span> in stock!</p>\n</div>', ".card { border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 8px; max-width: 300px; font-family: system-ui; }\n.highlight { color: #ef4444; font-weight: bold; }"),
  }),

  L("attributes-class-id", "Attributes, class & id", "html", "base", 14, 18, {
    summary: "Global attributes — class, id, title, lang, hidden — hook CSS, JS, and accessibility.",
    objectives: ["Use class for reusable hooks", "Use id for unique anchors", "Apply title tooltips", "Follow case sensitivity rules"],
    whatIs: `| Attribute | Purpose |
|-----------|---------|
| \`class\` | Reusable identifier (many per page) |
| \`id\` | Unique identifier (one per page) |
| \`title\` | Tooltip text |
| \`lang\` | Language on html element |
| \`hidden\` | Hide element |`,
    whyUse: "class → CSS (.btn) and querySelector. id → anchor links (#contact) and ARIA references.",
    whenToUse: "class for styling groups. id for unique elements and form label association.",
    steps: [
      { title: "class", body: 'class="btn primary" — multiple classes' },
      { title: "id", body: 'id="hero" — unique, #hero in CSS' },
      { title: "for/id forms", body: "label for matches input id" },
      { title: "data-* next", body: "Custom data attributes lesson" },
      { title: "Case sensitive", body: "HTML5 attributes are lowercase" },
    ],
    example: `\`\`\`html
<button class="btn btn--primary" id="submit-btn" title="Save changes">Save</button>
<section id="pricing">...</section>
\`\`\``,
    realWorld: "Every CSS framework uses classes. Skip links target #main id.",
    commonMistakes: "1. **Duplicate ids** — invalid 2. **Ids for styling** — prefer class 3. **Spaces in id** — use hyphens",
    tryIt: "Add class to style multiple buttons. Add id for anchor link target.",
    quiz: [q("class can appear…", ["Once per page only", "On many elements", "Only on div", "In CSS file"], 1), q("id must be…", ["Repeated", "Unique per page", "In footer only", "Uppercase"], 1), q("#pricing in CSS targets…", ["class", "id", "tag", "attribute"], 1)],
    ...pg('<button class="btn" id="save">Save</button>\n<button class="btn">Cancel</button>\n<p><a href="#info">Jump to info</a></p>\n<p id="info">Target section with id="info"</p>', ".btn { padding: 0.5rem 1rem; margin: 0.25rem; border: 1px solid #2563eb; background: white; color: #2563eb; border-radius: 4px; cursor: pointer; }\n#save { background: #2563eb; color: white; }\n#info { margin-top: 3rem; padding: 1rem; background: #f1f5f9; }"),
  }),

  L("data-attributes", "Data Attributes", "html", "intermediate", 15, 18, {
    summary: "Store custom data in HTML with data-* attributes — safe hooks for JavaScript without breaking validation.",
    objectives: ["Use data-* attributes", "Read values with dataset API", "Store config in markup", "Keep separation of concerns"],
    whatIs: `\`\`\`html
<button data-action="delete" data-id="42">Delete</button>
<div data-user='{"name":"Alice"}'>...</div>
\`\`\`

\`\`\`javascript
btn.dataset.action // "delete"
btn.dataset.id     // "42" (always string)
\`\`\``,
    whyUse: "Custom metadata for JS behavior without invalid attributes or inline onclick spaghetti.",
    whenToUse: "Toggle states, track IDs, i18n keys, analytics. React uses data attributes for testing (data-testid).",
    steps: [
      { title: "Naming", body: "data-product-id → dataset.productId" },
      { title: "HTML valid", body: "Any data-* name works" },
      { title: "dataset API", body: "element.dataset in JavaScript" },
      { title: "JSON strings", body: "Store objects as JSON in data attribute" },
      { title: "CSS hooks", body: "[data-state=open] { } optional" },
    ],
    example: `\`\`\`html
<ul>
  <li data-priority="high">Fix login bug</li>
  <li data-priority="low">Update readme</li>
</ul>
\`\`\``,
    realWorld: "Bootstrap data-bs-toggle. Testing libraries use data-testid. Chart libraries read data-values.",
    commonMistakes: "1. **Non-data custom attrs** — invalid HTML5\n2. **Forgetting dataset is strings** — parse numbers\n3. **Huge JSON in attributes** — use JS objects instead",
    tryIt: "Add data-count to buttons. Use JS to read and display count on click.",
    quiz: [q("data-user-id becomes dataset…", ["user-id", "userId", "userdata", "UserId"], 1), q("data-* attributes are…", ["Invalid HTML", "Valid custom attributes", "CSS only", "SQL"], 1), q("dataset values are…", ["Always numbers", "Strings", "Booleans only", "Objects"], 1)],
    ...pg('<button class="btn" data-count="0">Clicked: <span>0</span></button>', ".btn { padding: 0.75rem 1.5rem; font-size: 1rem; cursor: pointer; }", "document.querySelector('.btn').onclick = function() {\n  let n = parseInt(this.dataset.count) + 1;\n  this.dataset.count = n;\n  this.querySelector('span').textContent = n;\n};"),
  }),

  L("linking-css", "Linking CSS in HTML", "html", "base", 16, 18, {
    summary: "Connect stylesheets — inline style attribute, internal <style>, and external <link> — per roadmap.sh.",
    objectives: ["Link external CSS files", "Write internal style blocks", "Know when to use each method", "Load CSS in correct order"],
    whatIs: `Three ways ([roadmap.sh/css](https://roadmap.sh/css) mirrors this):

1. **Inline**: \`style="color: red"\` on element
2. **Internal**: \`<style>\` in \`<head>\`
3. **External**: \`<link rel="stylesheet" href="styles.css">\`

External is standard for production sites.`,
    whyUse: "HTML structures content; CSS should live separately for maintainability and caching.",
    whenToUse: "External for all real projects. Internal for single demos. Inline sparingly.",
    steps: [
      { title: "External link", body: '<link rel="stylesheet" href="styles.css">' },
      { title: "Internal block", body: "<style>p { color: navy; }</style>" },
      { title: "Inline", body: 'style="margin: 1rem" — one-offs only' },
      { title: "Order matters", body: "Later CSS overrides earlier" },
      { title: "DevLearn pattern", body: "Playground has separate HTML/CSS panels" },
    ],
    example: `\`\`\`html
<head>
  <link rel="stylesheet" href="main.css">
  <style>.page-title { font-size: 2rem; }</style>
</head>
<body>
  <h1 class="page-title" style="color: crimson;">Title</h1>
</body>
\`\`\``,
    realWorld: "Every professional site uses external CSS. React imports .css files bundled by webpack.",
    commonMistakes: "1. **CSS in body without reason** 2. **Wrong href path** 3. **Inline for entire design**",
    tryIt: "Style h1 in the CSS panel (external). Add one inline style and see specificity.",
    quiz: [q("Best for large sites…", ["Inline only", "External .css", "No CSS", "Images"], 1), q("link rel value…", ["script", "stylesheet", "icon", "form"], 1), q("Internal CSS uses…", ["<style> in head", "<css> tag", "href", "src"], 0)],
    ...pg('<h1 class="title">Styled via CSS panel</h1>\n<p class="subtitle">Like an external stylesheet</p>', "h1.title { color: #2563eb; font-family: system-ui; }\n.subtitle { color: #64748b; }"),
  }),

  L("audio-video", "Audio & Video", "html", "intermediate", 17, 18, {
    summary: "Embed media with video and audio tags — controls, source, poster, and accessibility.",
    objectives: ["Embed video with controls", "Use multiple source formats", "Add audio elements", "Provide fallback content"],
    whatIs: `\`\`\`html
<video controls width="400" poster="thumb.jpg">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  <p>Your browser cannot play video.</p>
</video>

<audio controls src="podcast.mp3"></audio>
\`\`\``,
    whyUse: "Native playback without Flash. YouTube still uses iframe embed, but self-hosted media uses video tag.",
    whenToUse: "Course videos, podcasts, product demos. Always include controls unless autoplay is intentional (a11y caution).",
    steps: [
      { title: "controls attribute", body: "Play/pause/volume UI" },
      { title: "source elements", body: "Multiple formats for browser support" },
      { title: "poster", body: "Thumbnail before play" },
      { title: "Fallback text", body: "Content inside video tag" },
      { title: "Captions", body: "<track kind=captions> for subtitles" },
    ],
    example: `\`\`\`html
<video controls width="320">
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
</video>
\`\`\``,
    realWorld: "Coursera, Spotify web player, news sites with embedded clips.",
    commonMistakes: "1. **Autoplay with sound** — annoying, often blocked\n2. **No fallback** 3. **Missing captions** — accessibility fail",
    tryIt: "Add video with controls. Add audio element below.",
    quiz: [q("controls attribute adds…", ["CSS", "Playback UI", "SQL", "Forms"], 1), q("source tag specifies…", ["Font", "Media file format", "Page title", "Color"], 1), q("track kind=captions adds…", ["Background", "Subtitles", "Links", "Tables"], 1)],
    ...pg('<video controls width="320" poster="https://picsum.photos/320/180">\n  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">\n  <p>Video not supported.</p>\n</video>\n<audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"></audio>', "video, audio { display: block; margin: 1rem 0; border-radius: 8px; }"),
  }),

  L("iframes", "Iframes", "html", "intermediate", 18, 16, {
    summary: "Embed external content — YouTube, maps, CodePen — with iframe. Always set title for accessibility.",
    objectives: ["Embed iframe content", "Set title and sandbox attributes", "Understand security implications", "Use responsive iframe wrappers"],
    whatIs: `\`\`\`html
<iframe
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  title="Tutorial video"
  width="560" height="315"
  loading="lazy"
  allowfullscreen>
</iframe>
\`\`\``,
    whyUse: "Third-party embeds without hosting video yourself. Google Maps, payment widgets, sandboxes.",
    whenToUse: "YouTube/Vimeo, Maps, CodePen demos, Stripe elements. Not for same-origin app pages (use routing).",
    steps: [
      { title: "src URL", body: "Embed URL from provider" },
      { title: "title", body: "Required for screen readers" },
      { title: "sandbox", body: "Restrict capabilities for untrusted content" },
      { title: "Responsive wrapper", body: "aspect-ratio CSS on container" },
      { title: "loading=lazy", body: "Defer off-screen iframes" },
    ],
    example: `\`\`\`html
<div class="video-wrap">
  <iframe src="..." title="Demo embed"></iframe>
</div>
\`\`\``,
    realWorld: "YouTube embeds on blogs. Figma embeds. reCAPTCHA uses iframes.",
    commonMistakes: "1. **Missing title** 2. **No HTTPS on src** — mixed content blocked 3. **Fixed tiny size on mobile**",
    tryIt: "Embed a YouTube iframe with title. Wrap in div for responsive width 100%.",
    quiz: [q("iframe title is for…", ["SEO only", "Screen reader accessibility", "CSS", "SQL"], 1), q("iframe embeds…", ["Database", "External document", "CSS file", "Git repo"], 1), q("sandbox attribute…", ["Adds colors", "Restricts iframe capabilities", "Removes border", "Adds video"], 1)],
    ...pg('<iframe src="https://www.openstreetmap.org/export/embed.html" title="OpenStreetMap embed" width="100%" height="300" style="border:1px solid #ccc;border-radius:8px;"></iframe>', "body { font-family: system-ui; padding: 1rem; }"),
  }),

  L("accessibility", "Accessibility (ARIA & a11y)", "html", "intermediate", 19, 22, {
    summary: "Semantic HTML first, then ARIA — labels, roles, aria-label, aria-hidden, keyboard navigation.",
    objectives: ["Use semantic HTML before ARIA", "Apply aria-label and aria-describedby", "Hide decorative icons from screen readers", "Test with keyboard only"],
    whatIs: `**Accessibility** = usable by everyone including screen reader and keyboard users.

\`\`\`html
<button aria-label="Close dialog">×</button>
<span aria-hidden="true">🔍</span>
<input aria-describedby="err" aria-invalid="true">
<p id="err">Email is required</p>
\`\`\`

**First rule**: use native HTML (button, label, nav) before adding ARIA.`,
    whyUse: "15%+ users have disabilities. Legal requirements. Better UX for all — captions, focus states, clear labels.",
    whenToUse: "Icon-only buttons, form errors, live regions, modals, custom widgets.",
    steps: [
      { title: "Semantic HTML", body: "button not div onclick" },
      { title: "aria-label", body: "Accessible name when no visible text" },
      { title: "aria-hidden", body: "Hide decorative emoji from AT" },
      { title: "Keyboard test", body: "Tab through entire page" },
      { title: "WAVE tool", body: "Browser extension audit" },
    ],
    example: `\`\`\`html
<button aria-label="Search">
  <span aria-hidden="true">🔍</span>
</button>
\`\`\``,
    realWorld: "WCAG required for government and enterprise. Lighthouse accessibility audit in Chrome.",
    commonMistakes: "1. **div buttons** 2. **aria-label on everything** — redundant on labeled inputs 3. **Removing focus outlines**",
    tryIt: "Make icon-only button with aria-label. Link error message with aria-describedby.",
    quiz: [q("First a11y step…", ["Add ARIA everywhere", "Use semantic HTML", "Remove CSS", "Use tables"], 1), q("aria-hidden='true'…", ["Shows to all", "Hides from assistive tech", "Deletes element", "Adds link"], 1), q("Icon-only buttons need…", ["Nothing", "aria-label or visible text", "iframe", "table"], 1)],
    ...pg('<button aria-label="Search site"><span aria-hidden="true">🔍</span></button>\n<label for="email">Email</label>\n<input id="email" type="email" aria-describedby="hint" required>\n<p id="hint">We never share your email.</p>', "button { font-size: 1.5rem; padding: 0.5rem; cursor: pointer; }\ninput { display: block; margin: 0.5rem 0; padding: 0.5rem; }\n#hint { font-size: 0.875rem; color: #64748b; }"),
  }),

  L("meta-seo", "Meta Tags & SEO Basics", "html", "intermediate", 20, 20, {
    summary: "Title, meta description, Open Graph, canonical — how HTML head affects search and social sharing.",
    objectives: ["Write unique title and description", "Use Open Graph tags", "Understand heading structure for SEO", "Avoid keyword stuffing"],
    whatIs: `Key SEO tags in \`<head>\`:
\`\`\`html
<title>Learn HTML — DevLearn</title>
<meta name="description" content="Step-by-step HTML tutorials">
<meta property="og:title" content="Learn HTML">
<meta property="og:image" content="https://example.com/og.jpg">
<link rel="canonical" href="https://example.com/html">
\`\`\``,
    whyUse: "Title + description appear in Google results. og: tags control Slack/Twitter link previews.",
    whenToUse: "Every public page. Unique metadata per URL. One h1 per page with keyword-rich (natural) text.",
    steps: [
      { title: "Unique title", body: "50-60 chars, descriptive" },
      { title: "Meta description", body: "150-160 chars — pitch to click" },
      { title: "og: tags", body: "Social sharing preview" },
      { title: "Semantic structure", body: "h1, article, main help crawlers" },
      { title: "canonical", body: "Prevent duplicate content issues" },
    ],
    example: `\`\`\`html
<head>
  <title>HTML Forms Tutorial | DevLearn</title>
  <meta name="description" content="Master HTML forms, inputs, and validation.">
  <meta property="og:title" content="HTML Forms Tutorial">
</head>
\`\`\``,
    realWorld: "Every marketing page A/B tests titles. Next.js Metadata API generates these tags.",
    commonMistakes: "1. **Same title site-wide** 2. **Keyword stuffing** 3. **Missing og:image** — ugly social previews",
    tryIt: "Write title + description for a portfolio page. Add og:title.",
    quiz: [q("Meta description appears in…", ["Browser tab", "Search result snippet", "Footer", "Console"], 1), q("og: tags are for…", ["Print CSS", "Social sharing previews", "Forms", "Tables"], 1), q("Multiple h1 tags…", ["Best for SEO", "Confuse outline/SEO", "Required", "Replace title"], 1)],
    ...pg("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio | Jane Dev</title>\n  <meta name=\"description\" content=\"Jane Dev — frontend developer portfolio\">\n  <meta property=\"og:title\" content=\"Jane Dev Portfolio\">\n</head>\n<body><h1>Jane Developer</h1><p>Portfolio homepage</p></body>\n</html>"),
  }),

  L("comments-entities", "Comments & HTML Entities", "html", "intermediate", 21, 15, {
    summary: "<!-- comments --> for dev notes. Entities like &lt; &amp; &copy; for special characters.",
    objectives: ["Write HTML comments", "Use common entities", "Display < and > in text", "Know when comments hurt production"],
    whatIs: `**Comments**: \`<!-- not shown in browser -->\`

**Entities**:
| Entity | Character |
|--------|-----------|
| \`&lt;\` | < |
| \`&gt;\` | > |
| \`&amp;\` | & |
| \`&copy;\` | © |
| \`&nbsp;\` | non-breaking space |`,
    whyUse: "Comments document template sections. Entities display reserved characters and symbols.",
    whenToUse: "Comments for dev notes — remove sensitive info before production. Entities in copy (© 2025).",
    steps: [
      { title: "Comment syntax", body: "<!-- section: header -->" },
      { title: "Not visible", body: "Users don't see comments" },
      { title: "View source risk", body: "Comments visible in source — no secrets" },
      { title: "Entities in text", body: "Use &lt;code&gt; to show <code>" },
      { title: "UTF-8 alternative", body: "With charset UTF-8, type © directly often works" },
    ],
    example: `\`\`\`html
<!-- Main navigation -->
<nav>...</nav>
<p>Copyright &copy; 2025. Use &lt;strong&gt; for bold.</p>
\`\`\``,
    realWorld: "WordPress themes use comment markers. Legal footers use &copy;.",
    commonMistakes: "1. **Nested comments** — invalid 2. **API keys in comments** — security leak 3. **&nbsp; for layout** — use CSS",
    tryIt: "Add a comment labeling a section. Show <p> tag name using entities.",
    quiz: [q("&lt; displays…", [">", "<", "&", "/"], 1), q("Comments appear…", ["On page", "In source only", "In CSS", "In URL"], 1), q("&copy; is…", ["<", "©", ">", "Space"], 1)],
    ...pg("<!-- This is a comment -->\n<h1>Entities</h1>\n<p>Copyright &copy; 2025 DevLearn</p>\n<p>To show a tag: &lt;p&gt;paragraph&lt;/p&gt;</p>", "body { font-family: system-ui; padding: 2rem; }"),
  }),

  L("html5-apis", "HTML5 Browser APIs Intro", "html", "intermediate", 22, 20, {
    summary: "localStorage, sessionStorage, geolocation, and other browser APIs accessed from JavaScript.",
    objectives: ["Use localStorage for persistence", "Compare sessionStorage", "Know geolocation basics", "Understand API permission models"],
    whatIs: `HTML5 era added **browser APIs** (used via JavaScript):

\`\`\`javascript
localStorage.setItem("theme", "dark");
localStorage.getItem("theme");

navigator.geolocation.getCurrentPosition(pos => {
  console.log(pos.coords.latitude);
});
\`\`\`

**localStorage** persists after browser close. **sessionStorage** clears on tab close.`,
    whyUse: "Save user preferences without a server. Location for maps apps. APIs make web apps competitive with native.",
    whenToUse: "Theme preference, draft form data, shopping cart (with server sync for checkout).",
    steps: [
      { title: "localStorage", body: "setItem / getItem / removeItem" },
      { title: "sessionStorage", body: "Same API, tab-scoped" },
      { title: "JSON storage", body: "JSON.stringify for objects" },
      { title: "geolocation", body: "Requires user permission" },
      { title: "Feature detect", body: "if ('geolocation' in navigator)" },
    ],
    example: `\`\`\`javascript
localStorage.setItem("username", "Alice");
const name = localStorage.getItem("username");
\`\`\``,
    realWorld: "DevLearn saves progress in localStorage. Dark mode toggles use localStorage on many sites.",
    commonMistakes: "1. **Storing secrets** — localStorage is not secure\n2. **No JSON parse** — objects need stringify/parse\n3. **Quota exceeded** — ~5MB limit",
    tryIt: "Save a name to localStorage on button click. Display saved value on load.",
    quiz: [q("localStorage persists…", ["Until tab close", "After browser restart", "Never", "1 second"], 1), q("sessionStorage clears when…", ["Page scrolls", "Tab closes", "CSS loads", "Year changes"], 1), q("Store objects with…", ["SQL", "JSON.stringify", "HTML comments", "iframe"], 1)],
    ...pg('<input id="name" placeholder="Enter name">\n<button id="save">Save</button>\n<p id="out">No saved name</p>', "", "const out = document.getElementById('out');\nconst saved = localStorage.getItem('username');\nif (saved) out.textContent = 'Saved: ' + saved;\ndocument.getElementById('save').onclick = () => {\n  const v = document.getElementById('name').value;\n  localStorage.setItem('username', v);\n  out.textContent = 'Saved: ' + v;\n};"),
  }),

  L("html-performance", "HTML Performance", "html", "advanced", 23, 18, {
    summary: "Faster pages — lazy loading, defer/async scripts, preload, semantic minimal DOM.",
    objectives: ["Use loading=lazy on images", "Apply defer and async on scripts", "Preload critical resources", "Keep DOM lean"],
    whatIs: `\`\`\`html
<img src="big.jpg" loading="lazy" width="800" height="600">
<link rel="preload" href="font.woff2" as="font" crossorigin>
<script src="app.js" defer></script>
<script src="analytics.js" async></script>
\`\`\`

**defer** — run after HTML parse. **async** — download parallel, run when ready.`,
    whyUse: "Core Web Vitals affect SEO and UX. Lazy images save bandwidth. Script blocking delays first paint.",
    whenToUse: "Below-fold images: lazy. App JS: defer. Analytics: async. Critical fonts: preload.",
    steps: [
      { title: "lazy images", body: "loading=lazy below fold" },
      { title: "dimensions", body: "width/height prevent CLS" },
      { title: "defer scripts", body: "At end of body or defer in head" },
      { title: "preload", body: "Critical fonts, hero image" },
      { title: "Minimal DOM", body: "Fewer nodes = faster render" },
    ],
    example: `\`\`\`html
<img src="hero.jpg" fetchpriority="high" width="1200" height="600">
<img src="footer.jpg" loading="lazy" width="400" height="200">
\`\`\``,
    realWorld: "Google PageSpeed recommendations. Next.js Image component automates lazy + sizing.",
    commonMistakes: "1. **Scripts in head without defer** — blocks render\n2. **Lazy above-fold hero** — hurts LCP\n3. **Huge DOM** — 5000 divs slow interaction",
    tryIt: "Add loading=lazy to an image. Add width/height to prevent layout shift.",
    quiz: [q("loading=lazy defers…", ["CSS", "Off-screen image load", "Forms", "Links"], 1), q("defer scripts run…", ["Before HTML", "After HTML parsed", "Never", "Only on mobile"], 1), q("width/height on img prevents…", ["SQL errors", "Layout shift (CLS)", "Broken links", "Comments"], 1)],
    ...pg('<img src="https://picsum.photos/400/300" loading="lazy" width="400" height="300" alt="Lazy loaded">\n<p>Image above uses loading=lazy</p>', "body { font-family: system-ui; padding: 2rem; }\nimg { border-radius: 8px; }"),
  }),

  L("microdata-schema", "Microdata & Schema.org", "html", "advanced", 24, 18, {
    summary: "Structured data for rich search results — JSON-LD and microdata for products, recipes, events.",
    objectives: ["Understand structured data purpose", "Write JSON-LD script block", "Know schema.org types", "Validate with Google Rich Results"],
    whatIs: `\`\`\`html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Learn HTML",
  "provider": { "@type": "Organization", "name": "DevLearn" }
}
</script>
\`\`\`

Helps Google show rich snippets — stars, prices, course info.`,
    whyUse: "Rich results increase click-through. E-commerce product schema shows price/stock in search.",
    whenToUse: "Products, recipes, events, courses, FAQs, local business pages.",
    steps: [
      { title: "Choose type", body: "Product, Article, Course, FAQ" },
      { title: "JSON-LD in head", body: "script type=application/ld+json" },
      { title: "Required fields", body: "Per schema.org spec" },
      { title: "Validate", body: "Google Rich Results Test" },
      { title: "Don't fake data", body: "Penalties for misleading schema" },
    ],
    example: `\`\`\`html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Person","name":"Jane Dev","jobTitle":"Developer"}
</script>
\`\`\``,
    realWorld: "Amazon product pages, recipe blogs, event ticketing sites use schema markup.",
    commonMistakes: "1. **Invalid JSON** 2. **Mismatch with visible content** 3. **Wrong @type**",
    tryIt: "Add JSON-LD Person schema with your name and jobTitle.",
    quiz: [q("JSON-LD goes in…", ["<body> visible text", "<script> in head", "<footer> only", "CSS"], 1), q("schema.org helps…", ["Database", "Search engine rich results", "Git", "Fonts"], 1), q("@type describes…", ["CSS class", "Entity type", "Font", "Color"], 1)],
    ...pg('<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Person","name":"Jane Developer","jobTitle":"Frontend Developer"}\n</script>\n<h1>Jane Developer</h1>\n<p>Frontend Developer — schema matches visible content</p>', "body { font-family: system-ui; padding: 2rem; }"),
  }),

  L("web-components", "Web Components Intro", "html", "advanced", 25, 20, {
    summary: "Custom elements, Shadow DOM, and templates — native reusable components without React.",
    objectives: ["Define a custom element", "Understand Shadow DOM encapsulation", "Know when to use Web Components", "See framework interop"],
    whatIs: `\`\`\`javascript
class HelloWorld extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<p>Hello from <strong>Web Component</strong>!</p>';
  }
}
customElements.define('hello-world', HelloWorld);
\`\`\`

\`\`\`html
<hello-world></hello-world>
\`\`\``,
    whyUse: "Share components across vanilla JS, React, Angular. Used by Google (Lit), Salesforce, GitHub.",
    whenToUse: "Design system primitives, embeddable widgets, framework-agnostic libraries.",
    steps: [
      { title: "Custom element class", body: "extends HTMLElement" },
      { title: "define()", body: "Register tag name with hyphen" },
      { title: "Shadow DOM", body: "Encapsulated styles (advanced)" },
      { title: "Use in HTML", body: "<my-widget></my-widget>" },
      { title: "Compare React", body: "React components compile differently" },
    ],
    example: `\`\`\`html
<greeting-card name="Alice"></greeting-card>
\`\`\``,
    realWorld: "YouTube player elements, GitHub include-fragment, Adobe Spectrum Web Components.",
    commonMistakes: "1. **No hyphen in name** — required for custom elements\n2. **Conflicting with built-ins** 3. **Ignoring SSR** — hydration complexity",
    tryIt: "Define a custom element that shows a greeting. Use it in HTML.",
    quiz: [q("Custom element names need…", ["Underscore", "A hyphen", "CamelCase only", "Numbers only"], 1), q("customElements.define registers…", ["CSS", "New HTML tag", "SQL table", "npm package"], 1), q("Shadow DOM provides…", ["Database", "Style encapsulation", "Git", "Images"], 1)],
    ...pg("<greeting-card></greeting-card>", "", "class GreetingCard extends HTMLElement {\n  connectedCallback() {\n    this.innerHTML = '<p>👋 Hello from a <strong>Web Component</strong>!</p>';\n  }\n}\ncustomElements.define('greeting-card', GreetingCard);"),
  }),

  L("html-email", "HTML Email Basics", "html", "advanced", 26, 16, {
    summary: "Email HTML is stuck in 1999 — tables for layout, inline CSS, no JavaScript.",
    objectives: ["Know email HTML limitations", "Use table-based layouts", "Inline critical CSS", "Test across email clients"],
    whatIs: `Email clients strip \`<style>\` blocks and ignore modern CSS.

**Rules**:
- Table layout for columns
- Inline \`style=""\` on every element
- No JavaScript, no external CSS
- Simple fonts, absolute image URLs`,
    whyUse: "Newsletters, transactional email (receipts, password reset), marketing campaigns.",
    whenToUse: "Mailchimp templates, Resend/React Email (generates table HTML). Not for web pages.",
    steps: [
      { title: "Table layout", body: "<table><tr><td>Column</td></tr></table>" },
      { title: "Inline styles", body: 'style="padding:16px;color:#333"' },
      { title: "No JS", body: "Stripped by all clients" },
      { title: "Test clients", body: "Gmail, Outlook, Apple Mail differ wildly" },
      { title: "Use tools", body: "React Email, MJML compile to email HTML" },
    ],
    example: `\`\`\`html
<table width="100%" style="background:#f4f4f4;">
  <tr><td style="padding:20px;background:#fff;">
    <h1 style="color:#333;">Newsletter</h1>
  </td></tr>
</table>
\`\`\``,
    realWorld: "Stripe receipts, GitHub notification emails, Substack newsletters.",
    commonMistakes: "1. **Flexbox in email** — breaks Outlook\n2. **Background images** — limited support\n3. **Web page CSS copied** — won't render",
    tryIt: "Build a simple email layout with table + inline styles.",
    quiz: [q("Email layout typically uses…", ["CSS Grid", "Tables", "JavaScript", "Web Components"], 1), q("Email clients ignore…", ["Tables", "JavaScript", "Inline styles", "Images"], 1), q("CSS in email should be…", ["External only", "Mostly inline", "In JS", "Removed"], 1)],
    ...pg('<table width="100%" style="background:#f1f5f9;font-family:Arial,sans-serif;">\n  <tr><td style="padding:24px;">\n    <table width="600" style="background:#fff;margin:0 auto;border-radius:8px;">\n      <tr><td style="padding:32px;">\n        <h1 style="color:#1e293b;margin:0 0 16px;">Welcome!</h1>\n        <p style="color:#475569;line-height:1.6;">This is email-safe HTML with inline styles.</p>\n      </td></tr>\n    </table>\n  </td></tr>\n</table>'),
  }),
];

export const htmlLessons = applyAllDeepOverrides(_htmlLessons, HTML_GENERATED, HTML_DEEP);
