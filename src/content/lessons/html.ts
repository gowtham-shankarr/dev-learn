import type { Lesson } from "@/lib/types";

export const htmlLessons: Lesson[] = [
  {
    "slug": "what-is-html",
    "title": "What is HTML?",
    "track": "html",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 22,
    "summary": "HTML is the standard markup language for web pages. It defines structure and meaning — not colors or behavior. This lesson explains what HTML is, how it fits with CSS and JavaScript, and why every web developer starts here.",
    "objectives": [
      "Define HTML and explain what markup means",
      "Distinguish HTML from CSS and JavaScript",
      "Describe how browsers turn HTML into a page",
      "Identify HTML's role in modern frameworks like React"
    ],
    "whatIs": "### What HTML is\n\n**HTML** (HyperText Markup Language) is the standard language for documents displayed in web browsers. It uses **elements** — tags with optional **attributes** — to describe structure:\n\n```html\n<h1>Welcome</h1>\n<p>This is a paragraph with a <a href=\"/about\">link</a>.</p>\n```\n\n**HyperText** means documents link to each other. **Markup** means you wrap content in tags that give it meaning.\n\n### The three layers of every webpage\n\n| Layer | Job | Example |\n|-------|-----|---------|\n| **HTML** | Structure & content | headings, paragraphs, forms |\n| **CSS** | Presentation | colors, layout, fonts |\n| **JavaScript** | Behavior | clicks, API calls, animations |\n\nHTML is **not** a programming language — it describes document structure. Browsers parse HTML into the **DOM** (Document Object Model), a tree of objects JavaScript can read and change.\n\n### How a page loads\n\n1. Browser requests a URL\n2. Server returns an HTML document\n3. Parser builds the DOM tree\n4. CSS styles the tree; JavaScript adds interactivity",
    "whyUse": "- Every website outputs HTML — Google, Amazon, this app\n- Frameworks (React, Vue) compile **to** HTML in the browser\n- SEO and accessibility start with semantic HTML\n- You cannot style or script what you never marked up",
    "whenToUse": "**Reach for What is HTML? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "View source on any site",
        "body": "Right-click → View Page Source. Spot tags like html, head, body, div."
      },
      {
        "title": "Read the three-layer diagram",
        "body": "HTML = bones, CSS = skin, JS = muscles. Each has a separate job."
      },
      {
        "title": "Run the starter document",
        "body": "Open Live Demo — change the h1 text and add a second paragraph."
      },
      {
        "title": "Trace browser parsing",
        "body": "Open DevTools → Elements tab. The tree you see **is** the DOM from HTML."
      },
      {
        "title": "Connect to frameworks",
        "body": "React JSX still becomes <div>, <button>, <p> in the DOM."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello Web</h1>\n  <p>HTML structures this content.</p>\n</body>\n</html>\n```\n\nEvery tag has a **purpose**. `<h1>` is a main heading; `<p>` is a paragraph — not just \"big text\" (that's CSS).",
    "realWorld": "Wikipedia, GitHub, and WordPress all serve HTML documents. React and Next.js render HTML strings into the browser. Email clients parse a restricted subset of HTML.",
    "commonMistakes": "1. **Thinking HTML controls colors** — use CSS\n2. **Skipping HTML to learn React first** — JSX is still HTML elements underneath\n3. **Using tables for page layout** — outdated; use CSS Grid/Flexbox\n4. **Treating tags as optional decoration** — they carry meaning for SEO and screen readers",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand What is HTML? by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the What is HTML? example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to What is HTML?: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain What is HTML? to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "HTML primarily defines…",
        "options": [
          "Database schema",
          "Content and structure",
          "Server routing",
          "Git history"
        ],
        "answer": 1
      },
      {
        "question": "HTML works together with…",
        "options": [
          "CSS and JavaScript",
          "Only Python",
          "SQL only",
          "Docker only"
        ],
        "answer": 0
      },
      {
        "question": "Browsers build a ___ from HTML",
        "options": [
          "PDF",
          "DOM tree",
          "SQL table",
          "Git repo"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>Hello HTML</title></head>\n<body>\n  <h1>Hello Web</h1>\n  <p>HTML structures content. CSS styles it. JS makes it interactive.</p>\n</body>\n</html>",
      "css": "body { font-family: system-ui; padding: 2rem; max-width: 600px; margin: 0 auto; line-height: 1.6; }\nh1 { color: #ea580c; }",
      "js": ""
    }
  },
  {
    "slug": "document-structure",
    "title": "HTML Document Structure",
    "track": "html",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 24,
    "summary": "Every valid HTML page shares the same skeleton: DOCTYPE, html, head, and body. This lesson teaches you to write a correct HTML5 document and understand what belongs where.",
    "objectives": [
      "Write a valid HTML5 document from scratch",
      "Explain the purpose of DOCTYPE, html, head, and body",
      "Place metadata in head and visible content in body",
      "Validate document structure with browser DevTools"
    ],
    "whatIs": "### The HTML5 skeleton\n\nEvery page follows this structure:\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <!-- metadata: title, charset, CSS links -->\n  </head>\n  <body>\n    <!-- everything the user sees -->\n  </body>\n</html>\n```\n\n| Part | Role |\n|------|------|\n| `<!DOCTYPE html>` | Tells browser to use modern **standards mode** |\n| `<html lang=\"en\">` | Root element; `lang` helps screen readers and SEO |\n| `<head>` | Invisible metadata — title, charset, CSS, SEO |\n| `<body>` | All visible content |\n\n### Tags come in pairs (mostly)\n\n```html\n<p>Opening tag, content, closing tag.</p>\n<img src=\"photo.jpg\" alt=\"Photo\">  <!-- void element: no closing tag -->\n```\n\n**Nesting rule:** inner tags must close before outer tags:\n```html\n<p><strong>Correct</strong></p>\n<p><strong>Wrong</p></strong>  <!-- invalid -->\n```",
    "whyUse": "- Invalid structure causes quirks mode, broken layouts, and accessibility failures\n- CSS cannot style elements that don't exist\n- JavaScript cannot click a button never created in HTML",
    "whenToUse": "**Reach for HTML Document Structure when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Create index.html",
        "body": "New file ending in .html in your editor."
      },
      {
        "title": "Add DOCTYPE and html",
        "body": "<!DOCTYPE html> then <html lang=\"en\">"
      },
      {
        "title": "Add head section",
        "body": "charset meta and <title> for the browser tab label."
      },
      {
        "title": "Add body section",
        "body": "Put h1 and p — all visible UI lives here."
      },
      {
        "title": "Preview in browser",
        "body": "Open file or use Live Server. Check Elements tab matches your markup."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio</title>\n</head>\n<body>\n  <h1>Jane Developer</h1>\n  <p>Web developer based in London.</p>\n</body>\n</html>\n```\n\nThe `<title>` appears in the browser tab and search results — not on the page itself.",
    "realWorld": "View source on Wikipedia — always find DOCTYPE, html, head, body. Single-page apps still ship an index.html shell.",
    "commonMistakes": "1. **Missing DOCTYPE** — browser may enter quirks mode with inconsistent rendering\n2. **Visible content in head** — only metadata belongs there\n3. **Multiple h1 tags** — one per page is best practice for SEO outline\n4. **Forgetting lang attribute** — hurts accessibility and translation tools",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build a valid HTML5 page skeleton from scratch.\n\n**Part A — Write markup** — Create this structure in Live Demo:\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <main><h1>Hello</h1></main>\n</body>\n</html>\n```\n\n**Part B — Validate** — Run the demo. In DevTools Elements, confirm `<html>`, `<head>`, `<body>` exist in the right order.\n\n**Part C — Break & fix** — Remove `<!DOCTYPE html>`. Research quirks mode in one sentence. Restore it.\n\n**Done when:** Page renders with no console errors and correct document tree.",
    "quiz": [
      {
        "question": "Visible content belongs in…",
        "options": [
          "<head>",
          "<body>",
          "<!DOCTYPE>",
          "<meta>"
        ],
        "answer": 1
      },
      {
        "question": "<!DOCTYPE html> tells the browser…",
        "options": [
          "Load CSS first",
          "Use HTML5 standards mode",
          "Run JavaScript",
          "Connect SQL"
        ],
        "answer": 1
      },
      {
        "question": "<title> text appears in…",
        "options": [
          "Page body",
          "Browser tab",
          "Footer only",
          "Console"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>My first HTML page.</p>\n</body>\n</html>",
      "css": "body { font-family: Georgia, serif; max-width: 600px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }\nh1 { color: #1e40af; }",
      "js": ""
    }
  },
  {
    "slug": "head-body-meta",
    "title": "Head, Body & Meta Tags",
    "track": "html",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 24,
    "summary": "The head holds invisible metadata that browsers, search engines, and social platforms read. The body holds everything users see. This lesson covers essential meta tags every page needs.",
    "objectives": [
      "Use charset and viewport meta tags correctly",
      "Write descriptive title and description tags",
      "Know what belongs in head vs body",
      "Link external CSS from the head"
    ],
    "whatIs": "### Head vs body\n\n```html\n<head>\n  <!-- NOT displayed — instructions for browser & search engines -->\n</head>\n<body>\n  <!-- DISPLAYED — what users see -->\n</body>\n```\n\n### Essential head tags\n\n| Tag | Purpose |\n|-----|---------|\n| `<meta charset=\"UTF-8\">` | Character encoding — supports emoji, accents, all languages |\n| `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` | Mobile responsive scaling |\n| `<meta name=\"description\" content=\"…\">` | SEO snippet in search results |\n| `<title>…</title>` | Browser tab + search result title |\n| `<link rel=\"stylesheet\" href=\"style.css\">` | External CSS |\n\n```html\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Learn web development step by step\">\n  <title>DevLearn — Web Development</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n```\n\nPut `charset` as early as possible in `<head>` so the browser knows how to decode the rest of the file.",
    "whyUse": "- Missing charset breaks emoji and accented characters\n- Missing viewport makes mobile sites render tiny (desktop zoomed out)\n- Title and description directly affect Google click-through rates",
    "whenToUse": "**Reach for Head, Body & Meta Tags when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Add charset UTF-8",
        "body": "First meta in head — supports worldwide characters."
      },
      {
        "title": "Add viewport meta",
        "body": "width=device-width, initial-scale=1 — required for mobile."
      },
      {
        "title": "Write unique title",
        "body": "50–60 characters, describes this specific page."
      },
      {
        "title": "Add description",
        "body": "150–160 character summary for search snippets."
      },
      {
        "title": "Inspect in DevTools",
        "body": "Elements tab → expand <head> — verify all tags present."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Step-by-step HTML tutorials for beginners\">\n  <title>Head & Meta — DevLearn</title>\n</head>\n<body>\n  <h1>Check the head in DevTools</h1>\n</body>\n</html>\n```",
    "realWorld": "Google Search Console flags missing viewport. Lighthouse SEO audit checks meta description. iOS Safari ignores viewport on some older patterns.",
    "commonMistakes": "1. **Blocking scripts in head without defer** — delays first paint\n2. **Same title on every page** — bad for SEO and user tabs\n3. **Meta keywords tag** — ignored by Google since 2009\n4. **Putting large visible content in head** — invalid and hidden from users",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Head, Body & Meta Tags by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Head, Body & Meta Tags example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Head, Body & Meta Tags: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Head, Body & Meta Tags to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "viewport meta enables…",
        "options": [
          "Print styles",
          "Mobile responsive scaling",
          "SQL queries",
          "Video autoplay"
        ],
        "answer": 1
      },
      {
        "question": "charset UTF-8 supports…",
        "options": [
          "ASCII only",
          "Emoji and international characters",
          "Videos only",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "External CSS is linked in…",
        "options": [
          "<body> only",
          "<head>",
          "<footer>",
          "<img>"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Learn HTML head and meta tags\">\n  <title>Head & Meta</title>\n</head>\n<body><h1>Check the &lt;head&gt; in DevTools Elements tab</h1></body>\n</html>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": ""
    }
  },
  {
    "slug": "headings-paragraphs",
    "title": "Headings & Paragraphs",
    "track": "html",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 22,
    "summary": "Headings (h1–h6) create the document outline; paragraphs (p) wrap text blocks. This lesson teaches correct hierarchy for readability, SEO, and screen readers.",
    "objectives": [
      "Use h1–h6 in logical descending order",
      "Write paragraphs with the p element",
      "Build a readable page outline",
      "Explain why headings are not just for font size"
    ],
    "whatIs": "### Headings define outline\n\n```html\n<h1>Chocolate Cake Recipe</h1>      <!-- page topic — one per page -->\n<p>A rich, moist cake perfect for birthdays.</p>\n\n<h2>Ingredients</h2>                  <!-- major section -->\n<p>Flour, cocoa, eggs, butter.</p>\n\n<h2>Steps</h2>\n<h3>Prepare batter</h3>               <!-- subsection under Steps -->\n<p>Mix dry then wet ingredients.</p>\n```\n\n| Tag | Typical use |\n|-----|-------------|\n| `<h1>` | Page title (one per page) |\n| `<h2>` | Major sections |\n| `<h3>`–`<h6>` | Nested subsections |\n\n### Paragraphs\n\n```html\n<p>First paragraph of text.</p>\n<p>Second paragraph — browsers add space between p elements.</p>\n```\n\nDo **not** use headings just to make text big — that's CSS (`font-size`). Headings carry **semantic meaning** for assistive technology and search engines.",
    "whyUse": "- Screen readers let users jump between headings\n- Google uses heading hierarchy to understand page topics\n- Clear outline helps all readers scan long content",
    "whenToUse": "**Reach for Headings & Paragraphs when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "One h1 per page",
        "body": "Main topic — your name on a portfolio, recipe name on a recipe page."
      },
      {
        "title": "h2 for sections",
        "body": "Don't skip from h1 to h4 — maintain logical levels."
      },
      {
        "title": "Nest h3 under h2",
        "body": "Subsections belong under their parent section heading."
      },
      {
        "title": "Wrap prose in p",
        "body": "Don't leave bare text nodes floating in body."
      },
      {
        "title": "Check accessibility tree",
        "body": "DevTools → Accessibility — verify heading list makes sense."
      }
    ],
    "example": "```html\n<h1>About Me</h1>\n<p>Hi, I'm Alex. I build websites.</p>\n\n<h2>Skills</h2>\n<p>HTML, CSS, JavaScript, and React.</p>\n\n<h2>Hobbies</h2>\n<p>Hiking, reading, and open-source.</p>\n```",
    "realWorld": "BBC News: h1 headline, h2 section breaks. MDN documentation uses strict heading hierarchy across thousands of pages.",
    "commonMistakes": "1. **Multiple h1 tags** — confuses SEO outline (one h1 is best practice)\n2. **Skipping levels** (h1 → h4) — breaks screen reader navigation\n3. **Using h2 for font size** — use CSS instead\n4. **br tags instead of p** — br is for line breaks inside text, not paragraphs",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Headings & Paragraphs by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Headings & Paragraphs example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Headings & Paragraphs: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Headings & Paragraphs to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Best practice: how many h1 per page?",
        "options": [
          "Unlimited",
          "One",
          "Exactly three",
          "None"
        ],
        "answer": 1
      },
      {
        "question": "h2 typically marks…",
        "options": [
          "Page title",
          "Major sections",
          "Metadata",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "Normal body text should use…",
        "options": [
          "<p>",
          "<h6> only",
          "<br> only",
          "<table>"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<h1>Page Title</h1>\n<p>Introduction paragraph.</p>\n<h2>Section One</h2>\n<p>Details about section one.</p>\n<h2>Section Two</h2>\n<p>Details about section two.</p>",
      "css": "h1 { border-bottom: 2px solid #333; padding-bottom: 0.5rem; }\nh2 { color: #555; margin-top: 1.5rem; }\np { line-height: 1.7; }",
      "js": ""
    }
  },
  {
    "slug": "text-formatting",
    "title": "Text Formatting Tags",
    "track": "html",
    "level": "base",
    "order": 5,
    "estimatedMinutes": 22,
    "summary": "HTML provides semantic inline tags for emphasis, importance, code, and scientific notation. This lesson covers strong, em, mark, code, pre, sub, sup, br, and hr — and when to prefer them over plain styling.",
    "objectives": [
      "Use strong and em for importance and emphasis",
      "Display inline and block code with code and pre",
      "Apply sub and sup for formulas",
      "Avoid br chains for paragraph spacing"
    ],
    "whatIs": "### Semantic inline formatting\n\n| Tag | Meaning | Visual default |\n|-----|---------|----------------|\n| `<strong>` | Important / urgent | bold |\n| `<em>` | Emphasized / stressed | italic |\n| `<mark>` | Highlighted / referenced | yellow background |\n| `<code>` | Inline code fragment | monospace |\n| `<pre>` | Preformatted block | preserves whitespace |\n| `<sub>` / `<sup>` | Subscript / superscript | smaller, offset |\n| `<br>` | Line break within text | new line |\n| `<hr>` | Thematic break | horizontal rule |\n\n```html\n<p><strong>Warning:</strong> Do not delete production data.</p>\n<p>I <em>really</em> need to learn <code>git commit</code>.</p>\n<p>Water: H<sub>2</sub>O. Area: m<sup>2</sup></p>\n\n<pre><code>function hello() {\n  return \"Hi\";\n}</code></pre>\n```\n\n**Prefer semantic tags** over `<b>` and `<i>` — screen readers announce meaning, not just style.",
    "whyUse": "- Semantic tags convey meaning to assistive technology\n- Search engines understand emphasized vs normal text\n- code/pre give correct monospace rendering without extra CSS",
    "whenToUse": "**Reach for Text Formatting Tags when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "strong vs b",
        "body": "Use <strong> — it means 'important', not just bold."
      },
      {
        "title": "em vs i",
        "body": "Use <em> for emphasis — screen readers change tone."
      },
      {
        "title": "Inline code",
        "body": "Wrap function names: <code>fetch()</code>"
      },
      {
        "title": "Block code",
        "body": "Nest <code> inside <pre> for multi-line snippets."
      },
      {
        "title": "Spacing",
        "body": "Use CSS margin on p — not multiple <br> tags."
      }
    ],
    "example": "```html\n<article>\n  <p><strong>Note:</strong> Always validate user input.</p>\n  <p>The <code>fetch()</code> API returns a <em>Promise</em>.</p>\n  <p>E = mc<sup>2</sup></p>\n  <pre><code>console.log('Hello, world');</code></pre>\n</article>\n```",
    "realWorld": "MDN wraps API names in <code>. Legal pages use <strong> for liability clauses. GitHub README renders pre/code blocks from markdown.",
    "commonMistakes": "1. **b/i instead of strong/em** — loses semantic meaning\n2. **br for vertical spacing** — use CSS margin/padding on p\n3. **pre without code** — works but code inside pre is the standard pattern\n4. **mark for everything** — reserve for search highlights or key terms",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Text Formatting Tags.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "<strong> indicates…",
        "options": [
          "Italic style",
          "Important content",
          "A hyperlink",
          "An image"
        ],
        "answer": 1
      },
      {
        "question": "<pre> preserves…",
        "options": [
          "Link URLs",
          "Whitespace and line breaks",
          "Table borders",
          "Form data"
        ],
        "answer": 1
      },
      {
        "question": "For paragraph spacing, prefer…",
        "options": [
          "Multiple br tags",
          "CSS on p elements",
          "hr tags",
          "Tables"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<p><strong>Note:</strong> Learn semantic tags, not just bold/italic.</p>\n<p>The <code>fetch()</code> API is <em>essential</em> for web apps.</p>\n<p>E = mc<sup>2</sup></p>\n<pre><code>console.log('Hello');</code></pre>",
      "css": "code { background: #f1f5f9; padding: 0.15rem 0.4rem; border-radius: 4px; font-family: monospace; }\npre { background: #1e293b; color: #e2e8f0; padding: 1rem; border-radius: 8px; overflow-x: auto; }",
      "js": ""
    }
  },
  {
    "slug": "links",
    "title": "Links & Anchors",
    "track": "html",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 24,
    "summary": "The anchor element connects the web — external sites, internal pages, same-page jumps, email, and phone links. This lesson covers href patterns, security, and accessible link text.",
    "objectives": [
      "Create external, internal, and anchor links",
      "Open external links safely with rel=noopener",
      "Write descriptive link text for accessibility",
      "Use mailto and tel link schemes"
    ],
    "whatIs": "### The anchor element\n\n```html\n<a href=\"https://developer.mozilla.org\">MDN Docs</a>\n<a href=\"about.html\">About page</a>\n<a href=\"#pricing\">Jump to pricing</a>\n<a href=\"mailto:hi@example.com\">Email us</a>\n<a href=\"tel:+15551234567\">Call us</a>\n```\n\n| Link type | href pattern |\n|-----------|--------------|\n| External | Full URL with https:// |\n| Internal | Relative path: about.html, ../index.html |\n| Anchor | #section-id matching element id |\n| Email | mailto:address |\n| Phone | tel:+number |\n\n### Opening in new tab (security)\n\n```html\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">\n  External site\n</a>\n```\n\n`rel=\"noopener noreferrer\"` prevents the new page from accessing `window.opener` — a security risk called **tab nabbing**.",
    "whyUse": "- Navigation is the backbone of the web\n- Descriptive links help screen reader users who hear link lists out of context\n- Proper rel attributes protect users from security exploits",
    "whenToUse": "**Reach for Links & Anchors when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "External link",
        "body": "href=\"https://...\" with full protocol."
      },
      {
        "title": "Internal link",
        "body": "href=\"page.html\" — relative to current file location."
      },
      {
        "title": "Anchor link",
        "body": "href=\"#contact\" matches <section id=\"contact\">."
      },
      {
        "title": "New tab safety",
        "body": "target=\"_blank\" rel=\"noopener noreferrer\" always together."
      },
      {
        "title": "Descriptive text",
        "body": "\"Read the HTML tutorial\" — not \"click here\"."
      }
    ],
    "example": "```html\n<nav>\n  <a href=\"https://roadmap.sh/html\" target=\"_blank\" rel=\"noopener noreferrer\">\n    HTML Roadmap\n  </a>\n  <a href=\"#pricing\">Pricing</a>\n</nav>\n\n<main>\n  <section id=\"pricing\">\n    <h2>Pricing</h2>\n    <p>Plans start at $9/month.</p>\n  </section>\n</main>\n```",
    "realWorld": "Every nav bar and Google search result is a link. MDN uses millions of internal anchor links for documentation cross-references.",
    "commonMistakes": "1. **\"Click here\" link text** — meaningless out of context for screen readers\n2. **target=\"_blank\" without rel=noopener** — security vulnerability\n3. **Broken relative paths** — check Network tab for 404s\n4. **Empty href=\"#\"** — use button for in-page actions instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Links & Anchors by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Links & Anchors example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Links & Anchors: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Links & Anchors to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "The href attribute goes on…",
        "options": [
          "<img>",
          "<a>",
          "<p>",
          "<h1>"
        ],
        "answer": 1
      },
      {
        "question": "target='_blank' opens the link in…",
        "options": [
          "Same tab",
          "A new tab",
          "Downloads folder",
          "Email client"
        ],
        "answer": 1
      },
      {
        "question": "Anchor links use href like…",
        "options": [
          "#section-id",
          "class=section",
          "src=section",
          "alt=section"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<nav>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\">MDN</a>\n  <a href=\"#contact\">Contact</a>\n</nav>\n<section id=\"contact\"><h2>Contact</h2><p>hello@example.com</p></section>",
      "css": "nav a { margin-right: 1rem; color: #2563eb; }\nnav a:hover { text-decoration: underline; }",
      "js": ""
    }
  },
  {
    "slug": "images-figure",
    "title": "Images & Figure",
    "track": "html",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 24,
    "summary": "Images are embedded with img — always include alt text. The figure and figcaption elements group images with captions semantically. This lesson covers accessibility, performance, and layout basics.",
    "objectives": [
      "Embed images with src, alt, and dimensions",
      "Write meaningful alt text for accessibility",
      "Use figure and figcaption for captioned images",
      "Apply loading=lazy for below-fold images"
    ],
    "whatIs": "### The img element\n\n```html\n<img src=\"photo.jpg\" alt=\"Sunset over mountains\" width=\"400\" height=\"300\">\n```\n\n| Attribute | Purpose |\n|-----------|---------|\n| `src` | Image URL (relative or absolute) |\n| `alt` | Text description — **required** for accessibility |\n| `width` / `height` | Reserve space — prevents layout shift |\n| `loading=\"lazy\"` | Defer loading until near viewport |\n\n### figure + figcaption\n\n```html\n<figure>\n  <img src=\"chart.png\" alt=\"Sales grew 40% in Q4\">\n  <figcaption>Q4 2025 sales chart</figcaption>\n</figure>\n```\n\n**alt rules:**\n- Describe the image content for screen readers\n- Use `alt=\"\"` only for purely decorative images\n- Never omit alt on content images",
    "whyUse": "- alt text serves blind users and appears when images fail to load\n- width/height prevent Cumulative Layout Shift (CLS)\n- figure groups image + caption for semantic meaning",
    "whenToUse": "**Reach for Images & Figure when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Always set alt",
        "body": "Describe what the image shows — not 'image' or filename."
      },
      {
        "title": "Set dimensions",
        "body": "width and height in HTML or CSS — stops page jumping on load."
      },
      {
        "title": "Use figure",
        "body": "Wrap image + figcaption when caption adds context."
      },
      {
        "title": "Decorative images",
        "body": "alt=\"\" — screen reader skips, no redundant noise."
      },
      {
        "title": "Optimize files",
        "body": "Compress images; prefer WebP; use loading=lazy below fold."
      }
    ],
    "example": "```html\n<img\n  src=\"https://picsum.photos/400/200\"\n  alt=\"Random landscape photograph\"\n  width=\"400\"\n  height=\"200\"\n  loading=\"lazy\">\n\n<figure>\n  <img src=\"avatar.jpg\" alt=\"Jane Developer portrait\" width=\"200\">\n  <figcaption>Jane — Full-stack developer</figcaption>\n</figure>\n```",
    "realWorld": "Amazon product pages have descriptive alt on every image. Google Image Search uses alt text. News sites use figure for photo credits.",
    "commonMistakes": "1. **Missing or useless alt** (\"image1.jpg\") — accessibility failure\n2. **Huge unoptimized files** — slow pages, bad Core Web Vitals\n3. **Using images for text** — real text is searchable and accessible\n4. **Lazy-loading above-fold hero** — hurts Largest Contentful Paint",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Images & Figure by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Images & Figure example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Images & Figure: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Images & Figure to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "alt text is primarily for…",
        "options": [
          "CSS styling",
          "Accessibility and fallback",
          "Link URLs",
          "Font selection"
        ],
        "answer": 1
      },
      {
        "question": "figcaption belongs inside…",
        "options": [
          "<nav>",
          "<figure>",
          "<head>",
          "<table>"
        ],
        "answer": 1
      },
      {
        "question": "loading='lazy' defers…",
        "options": [
          "CSS loading",
          "Off-screen image loading",
          "Form submission",
          "JavaScript"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<img src=\"https://picsum.photos/350/200\" alt=\"Scenic landscape photograph\" width=\"350\">\n<figure>\n  <img src=\"https://picsum.photos/200/200\" alt=\"Portrait placeholder\" width=\"200\">\n  <figcaption>Photo caption here</figcaption>\n</figure>",
      "css": "img { border-radius: 8px; margin: 0.5rem 0; display: block; }\nfigcaption { font-size: 0.875rem; color: #64748b; margin-top: 0.25rem; }",
      "js": ""
    }
  },
  {
    "slug": "lists",
    "title": "Lists (ul, ol, dl)",
    "track": "html",
    "level": "base",
    "order": 8,
    "estimatedMinutes": 22,
    "summary": "HTML lists structure grouped content — unordered bullets, ordered numbers, and description lists for term-definition pairs. Nav menus and tutorials rely on lists daily.",
    "objectives": [
      "Build unordered lists with ul and li",
      "Build ordered lists with ol and li",
      "Create description lists with dl, dt, and dd",
      "Nest lists correctly for sub-items"
    ],
    "whatIs": "### Three list types\n\n**Unordered** — order doesn't matter:\n```html\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>\n```\n\n**Ordered** — sequence matters:\n```html\n<ol>\n  <li>Preheat oven to 180°C</li>\n  <li>Mix dry ingredients</li>\n  <li>Bake for 25 minutes</li>\n</ol>\n```\n\n**Description** — term + definition:\n```html\n<dl>\n  <dt>HTML</dt>\n  <dd>HyperText Markup Language</dd>\n  <dt>CSS</dt>\n  <dd>Cascading Style Sheets</dd>\n</dl>\n```\n\n### Nesting\n\n```html\n<ul>\n  <li>Fruits\n    <ul>\n      <li>Apple</li>\n      <li>Banana</li>\n    </ul>\n  </li>\n</ul>\n```",
    "whyUse": "- Screen readers announce 'list, 3 items' — structure aids navigation\n- Search engines understand grouped related content\n- Nav bars conventionally use ul > li > a",
    "whenToUse": "**Reach for Lists (ul, ol, dl) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Choose list type",
        "body": "Order matters? ol. Term definitions? dl. Everything else? ul."
      },
      {
        "title": "li as direct child",
        "body": "Only li elements directly inside ul/ol — not div wrappers."
      },
      {
        "title": "Nest for hierarchy",
        "body": "Place ul/ol inside li for sub-lists."
      },
      {
        "title": "Nav pattern",
        "body": "ul > li > a — remove bullets with CSS list-style: none."
      },
      {
        "title": "Style with CSS",
        "body": "Don't use br or manual bullets — use real list markup."
      }
    ],
    "example": "```html\n<h2>Recipe Steps</h2>\n<ol>\n  <li>Preheat oven</li>\n  <li>Mix batter</li>\n  <li>Bake 25 minutes</li>\n</ol>\n\n<h2>Ingredients</h2>\n<ul>\n  <li>Flour</li>\n  <li>Eggs</li>\n</ul>\n```",
    "realWorld": "Google search results are ordered lists. Wikipedia table of contents uses nested ul. Site footers group links in ul/li.",
    "commonMistakes": "1. **Manual bullets with br** — not a real list, bad for accessibility\n2. **ol when order doesn't matter** — semantic mismatch\n3. **li not direct child of ul/ol** — invalid in strict parsing\n4. **Using lists for layout** — use CSS Grid/Flexbox instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Lists (ul, ol, dl) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Lists (ul, ol, dl) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Lists (ul, ol, dl): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Lists (ul, ol, dl) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "ul displays items with…",
        "options": [
          "Numbers",
          "Bullets",
          "Table cells",
          "Form fields"
        ],
        "answer": 1
      },
      {
        "question": "dl pairs use…",
        "options": [
          "li only",
          "dt and dd",
          "th and td",
          "h1 and p"
        ],
        "answer": 1
      },
      {
        "question": "Recipe steps should use…",
        "options": [
          "<ul>",
          "<ol>",
          "<table>",
          "<iframe>"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<h2>Skills</h2>\n<ul><li>HTML</li><li>CSS</li><li>JS</li></ul>\n<h2>Steps</h2>\n<ol><li>Learn HTML</li><li>Learn CSS</li></ol>\n<h2>Glossary</h2>\n<dl><dt>DOM</dt><dd>Document Object Model</dd></dl>",
      "css": "ul li::marker { color: #3b82f6; }\ndl dt { font-weight: bold; }\ndl dd { margin-left: 0; color: #64748b; }",
      "js": ""
    }
  },
  {
    "slug": "tables",
    "title": "Tables",
    "track": "html",
    "level": "base",
    "order": 9,
    "estimatedMinutes": 22,
    "summary": "Tables display tabular data — pricing, schedules, comparisons. This lesson teaches semantic table structure with thead, tbody, th, and td, and when tables are the wrong tool.",
    "objectives": [
      "Build tables with thead, tbody, tr, th, and td",
      "Use th for column and row headers",
      "Add caption to describe table purpose",
      "Recognize when not to use tables"
    ],
    "whatIs": "### Semantic table structure\n\n```html\n<table>\n  <caption>Team Members</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Name</th>\n      <th scope=\"col\">Role</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Alice</td>\n      <td>Developer</td>\n    </tr>\n    <tr>\n      <td>Bob</td>\n      <td>Designer</td>\n    </tr>\n  </tbody>\n</table>\n```\n\n| Element | Role |\n|---------|------|\n| `<table>` | Container |\n| `<caption>` | Table title (first child) |\n| `<thead>` | Header row group |\n| `<tbody>` | Data row group |\n| `<tr>` | Table row |\n| `<th>` | Header cell — bold by default |\n| `<td>` | Data cell |\n\n**scope=\"col\"** on th tells screen readers which column the header labels.",
    "whyUse": "- Correct semantics let screen readers navigate by row/column\n- Tables make comparative data scannable\n- caption gives context before data is read aloud",
    "whenToUse": "**Reach for Tables when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Start with table",
        "body": "Wrap everything in <table>."
      },
      {
        "title": "Add caption",
        "body": "First child — describes what the table contains."
      },
      {
        "title": "thead for headers",
        "body": "th with scope=col in header row."
      },
      {
        "title": "tbody for data",
        "body": "td cells in body rows."
      },
      {
        "title": "Style with CSS",
        "body": "border-collapse: collapse; padding on th/td."
      }
    ],
    "example": "```html\n<table>\n  <caption>Movie Ratings</caption>\n  <thead>\n    <tr><th scope=\"col\">Title</th><th scope=\"col\">Year</th><th scope=\"col\">Rating</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Inception</td><td>2010</td><td>8.8</td></tr>\n    <tr><td>Arrival</td><td>2016</td><td>7.9</td></tr>\n  </tbody>\n</table>\n```",
    "realWorld": "Airline schedules, Stripe pricing tables, Wikipedia data tables, spreadsheet exports to HTML.",
    "commonMistakes": "1. **Tables for page layout** — outdated, terrible for accessibility\n2. **td instead of th for headers** — screen readers can't identify columns\n3. **Missing caption** — users don't know what data represents\n4. **Nested tables for layout** — email legacy pattern, not for web pages",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Tables by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Tables example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Tables: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Tables to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "th is used for…",
        "options": [
          "Regular data cells",
          "Header cells",
          "Images",
          "Links only"
        ],
        "answer": 1
      },
      {
        "question": "Tables should NOT be used for…",
        "options": [
          "Pricing data",
          "Entire page layout",
          "Sports scores",
          "Schedules"
        ],
        "answer": 1
      },
      {
        "question": "Each horizontal row uses…",
        "options": [
          "<tr>",
          "<td>",
          "<th>",
          "<table>"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<table>\n  <thead><tr><th>Name</th><th>Role</th><th>City</th></tr></thead>\n  <tbody>\n    <tr><td>Alice</td><td>Designer</td><td>London</td></tr>\n    <tr><td>Bob</td><td>Developer</td><td>Paris</td></tr>\n  </tbody>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #ccc; padding: 0.75rem; }\nth { background: #f1f5f9; }",
      "js": ""
    }
  },
  {
    "slug": "forms-inputs",
    "title": "Forms & Inputs",
    "track": "html",
    "level": "base",
    "order": 10,
    "estimatedMinutes": 26,
    "summary": "Forms collect user input — logins, signups, search, checkout. This lesson covers form structure, input types, labels, and the name attribute that makes data submittable.",
    "objectives": [
      "Build forms with proper label associations",
      "Use appropriate input types (email, password, etc.)",
      "Add select, textarea, checkbox, and radio inputs",
      "Understand action, method, and name attributes"
    ],
    "whatIs": "### Basic form anatomy\n\n```html\n<form action=\"/signup\" method=\"POST\">\n  <label for=\"email\">Email:</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required>\n\n  <label for=\"pass\">Password:</label>\n  <input type=\"password\" id=\"pass\" name=\"password\" required minlength=\"8\">\n\n  <button type=\"submit\">Sign Up</button>\n</form>\n```\n\n| Attribute | Purpose |\n|-----------|---------|\n| `action` | URL that receives form data |\n| `method` | GET (search) or POST (sensitive data) |\n| `name` | Field name sent to server — **required for submission** |\n| `for` / `id` | Links label to input — click label focuses input |\n\n### Common input types\n\n`text`, `email`, `password`, `number`, `date`, `checkbox`, `radio`, `file`, `hidden`\n\n```html\n<textarea name=\"bio\" rows=\"4\" placeholder=\"Tell us about yourself\"></textarea>\n\n<select name=\"country\">\n  <option value=\"us\">United States</option>\n  <option value=\"uk\">United Kingdom</option>\n</select>\n```",
    "whyUse": "- Every auth, checkout, and contact flow starts with HTML forms\n- Correct labels are legally required for accessibility (WCAG)\n- Right input types trigger correct mobile keyboards and validation",
    "whenToUse": "**Reach for Forms & Inputs when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Wrap in form",
        "body": "action + method attributes for server submission."
      },
      {
        "title": "Label every input",
        "body": "for attribute matches input id — never rely on placeholder alone."
      },
      {
        "title": "Choose input type",
        "body": "email for emails, password for secrets, number for quantities."
      },
      {
        "title": "Add name attribute",
        "body": "Without name, data won't appear in form submission."
      },
      {
        "title": "Submit button",
        "body": "<button type=\"submit\"> — not type=\"button\"."
      }
    ],
    "example": "```html\n<form>\n  <div>\n    <label for=\"name\">Full name</label>\n    <input type=\"text\" id=\"name\" name=\"name\" required>\n  </div>\n  <div>\n    <label for=\"email\">Email</label>\n    <input type=\"email\" id=\"email\" name=\"email\" required>\n  </div>\n  <label>\n    <input type=\"checkbox\" name=\"agree\" required>\n    I agree to the terms\n  </label>\n  <button type=\"submit\">Create account</button>\n</form>\n```",
    "realWorld": "Gmail login, Amazon checkout, Google search — all HTML forms underneath React or vanilla JS.",
    "commonMistakes": "1. **Labels not linked to inputs** — click target and screen reader fail\n2. **Placeholder as only label** — disappears on typing, not read as label\n3. **Missing name attribute** — field ignored on submit\n4. **type=text for email** — loses free validation and mobile keyboard",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for Forms & Inputs.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "label for='x' must match input…",
        "options": [
          "class",
          "id",
          "type",
          "style"
        ],
        "answer": 1
      },
      {
        "question": "type='email' provides…",
        "options": [
          "Video playback",
          "Built-in format validation",
          "SQL connection",
          "CSS styling"
        ],
        "answer": 1
      },
      {
        "question": "Submit button should have type…",
        "options": [
          "button",
          "submit",
          "reset",
          "hidden"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<form>\n  <div><label for=\"name\">Name:</label><br><input type=\"text\" id=\"name\" required></div>\n  <div><label for=\"email\">Email:</label><br><input type=\"email\" id=\"email\" required></div>\n  <div><label for=\"pass\">Password:</label><br><input type=\"password\" id=\"pass\" required></div>\n  <button type=\"submit\">Sign Up</button>\n</form>",
      "css": "form { max-width: 320px; font-family: system-ui; }\ninput { width: 100%; padding: 0.5rem; margin: 0.5rem 0 1rem; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }\nbutton { background: #2563eb; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 4px; cursor: pointer; }",
      "js": "document.querySelector('form').addEventListener('submit', e => { e.preventDefault(); alert('Submitted (demo)'); });"
    }
  },
  {
    "slug": "form-validation",
    "title": "HTML Form Validation",
    "track": "html",
    "level": "intermediate",
    "order": 11,
    "estimatedMinutes": 24,
    "summary": "Browsers validate forms natively before JavaScript runs — required fields, patterns, min/max, and input types. This lesson teaches HTML5 constraint attributes and when to add a JS layer.",
    "objectives": [
      "Apply required, minlength, and maxlength",
      "Validate formats with type and pattern",
      "Style :valid and :invalid states with CSS",
      "Know when JavaScript validation is still needed"
    ],
    "whatIs": "### Built-in validation attributes\n\n| Attribute | Effect |\n|-----------|--------|\n| `required` | Field must have a value |\n| `minlength` / `maxlength` | Text length bounds |\n| `min` / `max` / `step` | Number/date bounds |\n| `pattern=\"[A-Za-z]+\"` | Custom regex validation |\n| `type=\"email\"` | Must look like an email |\n| `type=\"url\"` | Must look like a URL |\n\n```html\n<input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n<input type=\"number\" min=\"1\" max=\"120\" step=\"1\">\n<input type=\"email\" required>\n```\n\nBrowser blocks submit and shows a tooltip when constraints fail.\n\n### CSS validation states\n\n```css\ninput:invalid { border-color: #ef4444; }\ninput:valid { border-color: #22c55e; }\n```\n\nUse `title` on inputs to customize the pattern error message.",
    "whyUse": "- Free validation without writing JavaScript\n- Works even if JS fails to load\n- Correct first line of defense — add JS for async checks (username taken)",
    "whenToUse": "**Reach for HTML Form Validation when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Add required",
        "body": "Empty field blocks form submission."
      },
      {
        "title": "Use type=email",
        "body": "Browser checks for @ symbol and domain shape."
      },
      {
        "title": "Add pattern",
        "body": "Regex for usernames, phone formats, postal codes."
      },
      {
        "title": "Style states",
        "body": "input:invalid and input:valid for visual feedback."
      },
      {
        "title": "JS layer",
        "body": "checkValidity() and setCustomValidity() for custom messages."
      }
    ],
    "example": "```html\n<form>\n  <label>Username (letters only, 3+ chars)</label>\n  <input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n\n  <label>Age (1–120)</label>\n  <input type=\"number\" min=\"1\" max=\"120\">\n\n  <button type=\"submit\">Submit</button>\n</form>\n```",
    "realWorld": "MDN forms guide demonstrates native validation. Most SPAs keep required on inputs before React Hook Form takes over.",
    "commonMistakes": "1. **Only JavaScript validation** — fails for no-JS users and before JS loads\n2. **Overly strict pattern regex** — test with real user input\n3. **No user-friendly error message** — add title attribute on pattern inputs\n4. **Relying on client validation alone** — always validate on server too",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for HTML Form Validation.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "required prevents…",
        "options": [
          "CSS loading",
          "Submitting empty fields",
          "Image display",
          "Link clicks"
        ],
        "answer": 1
      },
      {
        "question": "type='email' checks…",
        "options": [
          "Image dimensions",
          "Email-like format",
          "Password strength",
          "SQL syntax"
        ],
        "answer": 1
      },
      {
        "question": "pattern attribute uses…",
        "options": [
          "JSON",
          "Regular expressions",
          "CSS selectors",
          "HTML comments"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<form>\n  <label>Username (letters only, 3+ chars):</label>\n  <input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n  <label>Age (1-120):</label>\n  <input type=\"number\" min=\"1\" max=\"120\">\n  <button type=\"submit\">Validate</button>\n</form>",
      "css": "input { display: block; margin: 0.5rem 0 1rem; padding: 0.5rem; border: 2px solid #ccc; border-radius: 4px; }\ninput:invalid { border-color: #ef4444; }\ninput:valid { border-color: #22c55e; }\nbutton { padding: 0.5rem 1rem; background: #2563eb; color: white; border: none; border-radius: 4px; }",
      "js": ""
    }
  },
  {
    "slug": "semantic-html",
    "title": "Semantic HTML",
    "track": "html",
    "level": "base",
    "order": 12,
    "estimatedMinutes": 24,
    "summary": "Semantic elements describe page regions by meaning — header, nav, main, article, section, aside, footer. This lesson replaces div soup with landmarks that help users, search engines, and your future self.",
    "objectives": [
      "Use landmark elements for page regions",
      "Apply one main element per page",
      "Choose article vs section correctly",
      "Add a skip navigation link"
    ],
    "whatIs": "### Landmark elements\n\n```html\n<body>\n  <header>\n    <h1>My Blog</h1>\n    <nav>\n      <a href=\"/\">Home</a>\n      <a href=\"/about\">About</a>\n    </nav>\n  </header>\n\n  <main id=\"main\">\n    <article>\n      <h2>Post Title</h2>\n      <p>Self-contained blog post content…</p>\n    </article>\n  </main>\n\n  <aside>\n    <h2>Related links</h2>\n  </aside>\n\n  <footer>\n    <p>&copy; 2025 My Blog</p>\n  </footer>\n</body>\n```\n\n| Element | Meaning |\n|---------|---------|\n| `<header>` | Introductory content, logo bar |\n| `<nav>` | Navigation links |\n| `<main>` | Primary content — **one per page** |\n| `<article>` | Self-contained content (blog post, card) |\n| `<section>` | Thematic grouping with heading |\n| `<aside>` | Sidebar, tangentially related |\n| `<footer>` | Footer info for section or page |",
    "whyUse": "- Screen readers offer 'jump to navigation' and 'jump to main content'\n- Google understands article as primary content\n- Code is self-documenting — easier maintenance",
    "whenToUse": "**Reach for Semantic HTML when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Sketch regions",
        "body": "Draw header, nav, main, footer on paper before coding."
      },
      {
        "title": "Replace div.header",
        "body": "Use <header> — same styling, better meaning."
      },
      {
        "title": "One main",
        "body": "Single primary content area per page."
      },
      {
        "title": "article vs section",
        "body": "article = standalone (could be syndicated); section = grouped theme."
      },
      {
        "title": "Skip link",
        "body": "<a href=\"#main\" class=\"skip\">Skip to content</a> for keyboard users."
      }
    ],
    "example": "```html\n<a href=\"#main\" class=\"skip\">Skip to content</a>\n<header><h1>DevLearn</h1></header>\n<main id=\"main\">\n  <article>\n    <h2>Semantic HTML</h2>\n    <p>Meaningful tags improve accessibility and SEO.</p>\n  </article>\n</main>\n<footer><p>&copy; 2025</p></footer>\n```",
    "realWorld": "MDN, GitHub, and news sites use landmarks. Lighthouse accessibility checks for main and heading structure.",
    "commonMistakes": "1. **div soup** — div for everything when semantic tags fit\n2. **Multiple main elements** — confuses assistive technology\n3. **section without heading** — section should have h2–h6 child\n4. **nav for every link group** — reserve nav for major navigation",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Semantic HTML by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Semantic HTML example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Semantic HTML: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Semantic HTML to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "<main> should appear…",
        "options": [
          "Many times per page",
          "Once per page",
          "Only in footer",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "<nav> is intended for…",
        "options": [
          "Random divs",
          "Navigation links",
          "Images only",
          "CSS files"
        ],
        "answer": 1
      },
      {
        "question": "Semantic HTML primarily helps…",
        "options": [
          "npm installs",
          "Screen readers and SEO",
          "Git versioning",
          "Docker builds"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<a href='#main' class='skip'>Skip to content</a>\n<header><h1>My Blog</h1><nav><a href='#'>Home</a> | <a href='#'>About</a></nav></header>\n<main id='main'><article><h2>First Post</h2><p>Semantic HTML content.</p></article></main>\n<footer><p>&copy; 2025</p></footer>",
      "css": ".skip { position: absolute; left: -9999px; }\n.skip:focus { left: 1rem; top: 1rem; background: #2563eb; color: white; padding: 0.5rem; }\nheader, footer { background: #1e293b; color: white; padding: 1rem 2rem; }\nnav a { color: #93c5fd; margin-right: 1rem; }\nmain { max-width: 700px; margin: 2rem auto; padding: 0 1rem; }",
      "js": ""
    }
  },
  {
    "slug": "div-span-display",
    "title": "div, span & Block vs Inline",
    "track": "html",
    "level": "base",
    "order": 13,
    "estimatedMinutes": 22,
    "summary": "div and span are generic containers with no semantic meaning. Block elements stack vertically; inline elements flow in text lines. This lesson teaches when generics are appropriate and when semantic tags win.",
    "objectives": [
      "Distinguish block and inline display behavior",
      "Use div for block-level grouping",
      "Use span for inline text hooks",
      "Prefer semantic elements when meaning exists"
    ],
    "whatIs": "### Block vs inline\n\n**Block elements** start on a new line and take full available width:\n`div`, `p`, `h1`–`h6`, `ul`, `section`, `article`\n\n**Inline elements** flow within a line of text:\n`span`, `a`, `strong`, `em`, `code`\n\n```html\n<div class=\"card\">\n  <p>Only <span class=\"highlight\">2 left</span> in stock!</p>\n</div>\n```\n\n### div and span — no semantics\n\n| Element | Display | Use when |\n|---------|---------|----------|\n| `<div>` | block | No semantic tag fits — layout wrapper |\n| `<span>` | inline | Style part of a sentence |\n\n```html\n<!-- Prefer semantic when possible -->\n<article>\n  <h2>Product</h2>\n  <p>Price: <span class=\"price\">$29</span></p>\n</article>\n```",
    "whyUse": "- div/span are CSS hooks when no semantic element applies\n- Understanding display types explains layout bugs\n- Semantic-first approach improves accessibility",
    "whenToUse": "**Reach for div, span & Block vs Inline when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Identify block elements",
        "body": "p, div, h1 — each starts a new line."
      },
      {
        "title": "Identify inline elements",
        "body": "span, a, strong — sit on the same line."
      },
      {
        "title": "div for grouping",
        "body": "Wrap related blocks for CSS Grid/Flexbox."
      },
      {
        "title": "span for inline",
        "body": "Color or bold one word without breaking the line."
      },
      {
        "title": "Semantic first",
        "body": "Ask: is this navigation? article? header? — use that tag."
      }
    ],
    "example": "```html\n<div class=\"product-card\">\n  <h2>Wireless Mouse</h2>\n  <p>Price: <span class=\"sale\">$24.99</span> <span class=\"was\">$39.99</span></p>\n  <p>Rating: <span class=\"stars\">★★★★☆</span></p>\n</div>\n```",
    "realWorld": "React components often return div wrappers. CSS frameworks use .container divs. span wraps dynamic values in templates.",
    "commonMistakes": "1. **div soup instead of semantic tags** — harder to maintain and less accessible\n2. **div inside p** — invalid HTML (p only allows phrasing content)\n3. **span for block layout** — use div or semantic block element\n4. **Nested interactive elements** — don't put button inside a",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand div, span & Block vs Inline by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the div, span & Block vs Inline example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to div, span & Block vs Inline: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain div, span & Block vs Inline to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "div is a…",
        "options": [
          "Inline-only element",
          "Block container",
          "Image tag",
          "Form control"
        ],
        "answer": 1
      },
      {
        "question": "span is used for…",
        "options": [
          "Full-page layout",
          "Inline text grouping",
          "Table rows",
          "List bullets"
        ],
        "answer": 1
      },
      {
        "question": "A p element inside another p is…",
        "options": [
          "Valid",
          "Invalid HTML",
          "Required",
          "Semantic best practice"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<div class=\"card\">\n  <h2>Product</h2>\n  <p>Only <span class=\"highlight\">2 left</span> in stock!</p>\n</div>",
      "css": ".card { border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 8px; max-width: 300px; font-family: system-ui; }\n.highlight { color: #ef4444; font-weight: bold; }",
      "js": ""
    }
  },
  {
    "slug": "attributes-class-id",
    "title": "Attributes, class & id",
    "track": "html",
    "level": "base",
    "order": 14,
    "estimatedMinutes": 22,
    "summary": "Global attributes like class, id, title, and hidden connect HTML to CSS, JavaScript, and accessibility. This lesson explains when to use class vs id and how attributes hook into the rest of your stack.",
    "objectives": [
      "Use class for reusable styling and JS hooks",
      "Use id for unique page identifiers",
      "Apply title for tooltips and form hints",
      "Follow HTML attribute naming conventions"
    ],
    "whatIs": "### Key global attributes\n\n| Attribute | Cardinality | Primary use |\n|-----------|-------------|-------------|\n| `class` | Many elements can share | CSS selectors, JS queries |\n| `id` | **Unique per page** | Anchor targets, label association, ARIA |\n| `title` | Any element | Tooltip on hover |\n| `lang` | Usually on `<html>` | Language for screen readers |\n| `hidden` | Any element | Hide from display and accessibility tree |\n\n```html\n<button class=\"btn btn--primary\" id=\"submit-btn\" title=\"Save your changes\">\n  Save\n</button>\n\n<section id=\"pricing\">\n  <h2>Pricing</h2>\n</section>\n\n<a href=\"#pricing\">Jump to pricing</a>\n```\n\n### class vs id in CSS\n\n```css\n.btn { padding: 0.5rem 1rem; }      /* class — reusable */\n#submit-btn { font-weight: bold; }   /* id — unique, higher specificity */\n```\n\n**Rule of thumb:** style with **class**, reserve **id** for uniqueness (anchors, form labels).",
    "whyUse": "- class enables design systems — one .btn class, many buttons\n- id links labels to inputs and anchor links to sections\n- Consistent naming makes CSS and JS maintainable",
    "whenToUse": "**Reach for Attributes, class & id when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Add classes",
        "body": "class=\"btn primary\" — space-separated, multiple allowed."
      },
      {
        "title": "Add unique id",
        "body": "id=\"hero\" — one per page, used in href=\"#hero\"."
      },
      {
        "title": "Link form labels",
        "body": "label for=\"email\" + input id=\"email\"."
      },
      {
        "title": "title tooltips",
        "body": "Brief hint on hover — not a replacement for visible labels."
      },
      {
        "title": "Naming convention",
        "body": "Lowercase, hyphens: btn-primary, not btnPrimary in HTML."
      }
    ],
    "example": "```html\n<nav>\n  <a href=\"#about\" class=\"nav-link\">About</a>\n  <a href=\"#contact\" class=\"nav-link\">Contact</a>\n</nav>\n\n<section id=\"about\">\n  <h2>About</h2>\n</section>\n\n<label for=\"email\">Email</label>\n<input type=\"email\" id=\"email\" class=\"input-field\">\n```",
    "realWorld": "Bootstrap and Tailwind are class-based. Skip links target #main. Every accessible form pairs label for with input id.",
    "commonMistakes": "1. **Duplicate ids** — invalid HTML, breaks getElementById and anchors\n2. **Styling with ids** — hard to reuse, specificity wars with CSS\n3. **Spaces in id** — use hyphens: user-profile not user profile\n4. **CamelCase in HTML attributes** — use lowercase: data-user-id not data-userId",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Attributes, class & id by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Attributes, class & id example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Attributes, class & id: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Attributes, class & id to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "class can appear on…",
        "options": [
          "One element only",
          "Many elements",
          "Only div",
          "Only in CSS files"
        ],
        "answer": 1
      },
      {
        "question": "id must be…",
        "options": [
          "Repeated freely",
          "Unique per page",
          "In footer only",
          "Uppercase"
        ],
        "answer": 1
      },
      {
        "question": "#pricing in CSS selects by…",
        "options": [
          "Tag name",
          "id",
          "class",
          "Attribute only"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<button class=\"btn\" id=\"save\">Save</button>\n<button class=\"btn\">Cancel</button>\n<p><a href=\"#info\">Jump to info</a></p>\n<p id=\"info\">Target section with id=\"info\"</p>",
      "css": ".btn { padding: 0.5rem 1rem; margin: 0.25rem; border: 1px solid #2563eb; background: white; color: #2563eb; border-radius: 4px; cursor: pointer; }\n#save { background: #2563eb; color: white; }\n#info { margin-top: 3rem; padding: 1rem; background: #f1f5f9; }",
      "js": ""
    }
  },
  {
    "slug": "data-attributes",
    "title": "Data Attributes",
    "track": "html",
    "level": "intermediate",
    "order": 15,
    "estimatedMinutes": 22,
    "summary": "data-* attributes store custom metadata in valid HTML. JavaScript reads them through the dataset API — a clean pattern for behavior without invalid attributes or inline onclick handlers.",
    "objectives": [
      "Write valid data-* attributes in HTML",
      "Read values with element.dataset in JavaScript",
      "Convert kebab-case names to camelCase in dataset",
      "Use data attributes for testing hooks"
    ],
    "whatIs": "### data-* syntax\n\nAny attribute starting with `data-` is valid in HTML5:\n\n```html\n<button data-action=\"delete\" data-item-id=\"42\">Delete</button>\n<div data-state=\"collapsed\" data-count=\"3\">Toggle</div>\n```\n\n### dataset API\n\nHTML `data-item-id` becomes JavaScript `dataset.itemId`:\n\n```javascript\nconst btn = document.querySelector('button');\nbtn.dataset.action;   // \"delete\"\nbtn.dataset.itemId;   // \"42\" — always a string!\n\nbtn.dataset.count = '5'; // updates data-count=\"5\"\n```\n\n### CSS attribute selectors (optional)\n\n```css\n[data-state=\"open\"] { display: block; }\n[data-state=\"collapsed\"] { display: none; }\n```",
    "whyUse": "- Valid HTML5 — unlike random custom attributes\n- Separates data from behavior — JS reads dataset instead of parsing classes\n- Testing libraries use data-testid for stable selectors",
    "whenToUse": "**Reach for Data Attributes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Name attributes",
        "body": "data-product-id, data-action — lowercase, hyphens."
      },
      {
        "title": "Read in JS",
        "body": "element.dataset.productId — note camelCase conversion."
      },
      {
        "title": "Remember strings",
        "body": "dataset values are always strings — parseInt for numbers."
      },
      {
        "title": "Update from JS",
        "body": "element.dataset.count = '10' updates the HTML attribute."
      },
      {
        "title": "Avoid huge payloads",
        "body": "Don't store large JSON — use JS objects for big data."
      }
    ],
    "example": "```html\n<ul>\n  <li data-priority=\"high\">Fix login bug</li>\n  <li data-priority=\"low\">Update readme</li>\n</ul>\n```\n\n```javascript\ndocument.querySelectorAll('[data-priority=\"high\"]')\n  .forEach(el => el.style.fontWeight = 'bold');\n```",
    "realWorld": "Bootstrap 5 uses data-bs-toggle. Cypress and Testing Library use data-testid. Chart.js reads data-values from canvas.",
    "commonMistakes": "1. **Invalid custom attrs** (foo=\"bar\") — not valid HTML5\n2. **Forgetting dataset returns strings** — parse numbers and booleans\n3. **Storing secrets in data attributes** — visible in DOM and source\n4. **Huge JSON blobs** — slows DOM, hard to debug",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Data Attributes by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Data Attributes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Data Attributes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Data Attributes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "data-user-id becomes dataset…",
        "options": [
          "user-id",
          "userId",
          "userid",
          "UserId"
        ],
        "answer": 1
      },
      {
        "question": "data-* attributes are…",
        "options": [
          "Invalid HTML5",
          "Valid custom metadata",
          "CSS-only",
          "SQL fields"
        ],
        "answer": 1
      },
      {
        "question": "dataset values are always…",
        "options": [
          "Numbers",
          "Strings",
          "Booleans",
          "DOM nodes"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<button class=\"btn\" data-count=\"0\">Clicked: <span>0</span></button>",
      "css": ".btn { padding: 0.75rem 1.5rem; font-size: 1rem; cursor: pointer; }",
      "js": "document.querySelector('.btn').onclick = function() {\n  let n = parseInt(this.dataset.count) + 1;\n  this.dataset.count = n;\n  this.querySelector('span').textContent = n;\n};"
    }
  },
  {
    "slug": "linking-css",
    "title": "Linking CSS in HTML",
    "track": "html",
    "level": "base",
    "order": 16,
    "estimatedMinutes": 22,
    "summary": "HTML connects to CSS three ways: external stylesheets, internal style blocks, and inline style attributes. This lesson explains each method, load order, and which to use in real projects.",
    "objectives": [
      "Link external CSS with link rel=stylesheet",
      "Write internal styles in a style element",
      "Know when inline styles are acceptable",
      "Understand CSS cascade and load order"
    ],
    "whatIs": "### Three ways to add CSS\n\n**1. External (recommended for production)**\n```html\n<head>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n```\n\n**2. Internal (fine for demos and single pages)**\n```html\n<head>\n  <style>\n    h1 { color: navy; }\n  </style>\n</head>\n```\n\n**3. Inline (one-off exceptions only)**\n```html\n<p style=\"color: crimson; margin-top: 1rem;\">Highlighted</p>\n```\n\n### Cascade order\n\nLater rules override earlier ones. Typical load order:\n1. Browser defaults\n2. External stylesheet\n3. Internal `<style>`\n4. Inline `style=\"\"` (highest specificity for that element)",
    "whyUse": "- External CSS caches across pages — faster repeat visits\n- Separation of concerns — HTML structure, CSS presentation\n- Teams can work on styles without touching markup",
    "whenToUse": "**Reach for Linking CSS in HTML when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "External link",
        "body": "<link rel=\"stylesheet\" href=\"styles.css\"> in head."
      },
      {
        "title": "Verify path",
        "body": "Wrong href = unstyled page. Check Network tab for 404."
      },
      {
        "title": "Internal block",
        "body": "<style> in head for small demos."
      },
      {
        "title": "Inline sparingly",
        "body": "Dynamic values from JS or email templates."
      },
      {
        "title": "DevLearn pattern",
        "body": "Playground separates HTML and CSS panels — mimics external CSS."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <link rel=\"stylesheet\" href=\"main.css\">\n  <style>.badge { font-size: 0.75rem; }</style>\n</head>\n<body>\n  <h1 class=\"title\" style=\"color: crimson;\">Title</h1>\n</body>\n</html>\n```",
    "realWorld": "Every professional site uses external CSS. React imports .css files bundled by Vite/webpack. Email HTML requires inline styles.",
    "commonMistakes": "1. **Wrong href path** — most common \"CSS not working\" bug\n2. **Inline for entire design** — unmaintainable\n3. **style in body** — works in HTML5 but head is conventional\n4. **Forgetting rel=stylesheet** — link won't apply as CSS",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Linking CSS in HTML by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Linking CSS in HTML example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Linking CSS in HTML: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Linking CSS in HTML to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Best approach for large sites…",
        "options": [
          "Inline only",
          "External .css file",
          "No CSS",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "link rel for stylesheets is…",
        "options": [
          "script",
          "stylesheet",
          "icon",
          "manifest"
        ],
        "answer": 1
      },
      {
        "question": "Internal CSS uses…",
        "options": [
          "<style> in head",
          "<css> element",
          "href attribute",
          "src attribute"
        ],
        "answer": 0
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<h1 class=\"title\">Styled via CSS panel</h1>\n<p class=\"subtitle\">Like an external stylesheet</p>",
      "css": "h1.title { color: #2563eb; font-family: system-ui; }\n.subtitle { color: #64748b; }",
      "js": ""
    }
  },
  {
    "slug": "audio-video",
    "title": "Audio & Video",
    "track": "html",
    "level": "intermediate",
    "order": 17,
    "estimatedMinutes": 22,
    "summary": "Native video and audio elements embed media without Flash. This lesson covers controls, multiple source formats, poster images, track captions, and accessibility requirements.",
    "objectives": [
      "Embed video with controls and source elements",
      "Add poster thumbnails and fallback text",
      "Embed audio with the audio element",
      "Provide captions with track kind=captions"
    ],
    "whatIs": "### video element\n\n```html\n<video controls width=\"400\" poster=\"thumbnail.jpg\">\n  <source src=\"movie.mp4\" type=\"video/mp4\">\n  <source src=\"movie.webm\" type=\"video/webm\">\n  <p>Your browser cannot play this video.\n     <a href=\"movie.mp4\">Download instead</a>.\n  </p>\n</video>\n```\n\n| Attribute | Purpose |\n|-----------|---------|\n| `controls` | Show play/pause/volume UI |\n| `poster` | Image shown before playback |\n| `width` / `height` | Dimensions — prevents layout shift |\n| `autoplay` | Auto-start (often blocked; bad for a11y) |\n| `muted` | Required for autoplay in most browsers |\n| `loop` | Repeat playback |\n\n### audio element\n\n```html\n<audio controls src=\"podcast.mp3\"></audio>\n```\n\n### Captions (accessibility)\n\n```html\n<video controls>\n  <source src=\"lecture.mp4\" type=\"video/mp4\">\n  <track kind=\"captions\" src=\"captions.vtt\" srclang=\"en\" label=\"English\">\n</video>\n```",
    "whyUse": "- Native playback in all modern browsers — no plugins\n- Captions required for deaf users and often legally mandated\n- Self-hosted media gives you control vs third-party embeds",
    "whenToUse": "**Reach for Audio & Video when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Add controls",
        "body": "Users must control playback — don't autoplay with sound."
      },
      {
        "title": "Multiple sources",
        "body": "MP4 + WebM for broader browser support."
      },
      {
        "title": "Poster image",
        "body": "Thumbnail before user presses play."
      },
      {
        "title": "Fallback content",
        "body": "Text inside video tag for unsupported browsers."
      },
      {
        "title": "Captions track",
        "body": "WebVTT file with kind=captions for subtitles."
      }
    ],
    "example": "```html\n<video controls width=\"320\" poster=\"https://picsum.photos/320/180\">\n  <source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n  <p>Video not supported in your browser.</p>\n</video>\n\n<audio controls>\n  <source src=\"podcast.mp3\" type=\"audio/mpeg\">\n</audio>\n```",
    "realWorld": "Coursera and Khan Academy self-host video. Spotify web player uses audio APIs. YouTube often uses iframe embed instead of raw video tag.",
    "commonMistakes": "1. **Autoplay with sound** — blocked by browsers, annoys users\n2. **No fallback text** — older browsers show nothing\n3. **Missing captions** — WCAG failure for educational content\n4. **Huge uncompressed video files** — compress and offer multiple resolutions",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Audio & Video by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Audio & Video example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Audio & Video: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Audio & Video to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "controls attribute adds…",
        "options": [
          "SQL queries",
          "Playback UI",
          "CSS grid",
          "Form validation"
        ],
        "answer": 1
      },
      {
        "question": "source element specifies…",
        "options": [
          "Font family",
          "Media file and MIME type",
          "Page title",
          "Link color"
        ],
        "answer": 1
      },
      {
        "question": "track kind=captions provides…",
        "options": [
          "Background music",
          "Subtitles for accessibility",
          "Navigation",
          "Tables"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<video controls width=\"320\" poster=\"https://picsum.photos/320/180\">\n  <source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n  <p>Video not supported.</p>\n</video>\n<audio controls src=\"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3\"></audio>",
      "css": "video, audio { display: block; margin: 1rem 0; border-radius: 8px; }",
      "js": ""
    }
  },
  {
    "slug": "iframes",
    "title": "Iframes",
    "track": "html",
    "level": "intermediate",
    "order": 18,
    "estimatedMinutes": 20,
    "summary": "iframes embed another HTML document inside your page — YouTube videos, maps, payment widgets. This lesson covers security (sandbox, rel), accessibility (title), and responsive embedding.",
    "objectives": [
      "Embed external content with iframe",
      "Set title for screen reader accessibility",
      "Apply sandbox for untrusted embeds",
      "Make iframes responsive with CSS wrappers"
    ],
    "whatIs": "### Basic iframe\n\n```html\n<iframe\n  src=\"https://www.youtube.com/embed/VIDEO_ID\"\n  title=\"Tutorial: HTML basics\"\n  width=\"560\"\n  height=\"315\"\n  loading=\"lazy\"\n  allowfullscreen>\n</iframe>\n```\n\n| Attribute | Purpose |\n|-----------|---------|\n| `src` | URL of embedded document |\n| `title` | **Required** — describes content for screen readers |\n| `sandbox` | Restrict scripts, forms, popups in untrusted embeds |\n| `loading=\"lazy\"` | Defer loading until near viewport |\n| `allowfullscreen` | Permit fullscreen button |\n\n### Responsive wrapper\n\n```html\n<div style=\"position:relative;padding-bottom:56.25%;height:0;\">\n  <iframe src=\"...\" title=\"Video\"\n    style=\"position:absolute;top:0;left:0;width:100%;height:100%;\">\n  </iframe>\n</div>\n```\n\n16:9 aspect ratio: padding-bottom = 9/16 = 56.25%",
    "whyUse": "**Iframes** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Iframes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Get embed URL",
        "body": "YouTube Share → Embed — copy src URL."
      },
      {
        "title": "Always set title",
        "body": "Describe what the iframe contains — WCAG requirement."
      },
      {
        "title": "Consider sandbox",
        "body": "sandbox=\"allow-scripts\" for untrusted widgets."
      },
      {
        "title": "Responsive sizing",
        "body": "Wrapper div with aspect-ratio or padding hack."
      },
      {
        "title": "Lazy load",
        "body": "loading=lazy for below-fold embeds."
      }
    ],
    "example": "```html\n<iframe\n  src=\"https://www.openstreetmap.org/export/embed.html\"\n  title=\"Map of city center\"\n  width=\"100%\"\n  height=\"300\"\n  style=\"border:1px solid #ccc;border-radius:8px;\">\n</iframe>\n```",
    "realWorld": "YouTube embeds on blogs. Figma design embeds. Google reCAPTCHA runs in a sandboxed iframe.",
    "commonMistakes": "1. **Missing title** — screen reader users hear \"frame\" with no context\n2. **HTTP src on HTTPS page** — mixed content blocked by browser\n3. **Fixed tiny size on mobile** — use responsive wrapper\n4. **Embedding your own app pages** — use client-side routing instead",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Iframes by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Iframes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Iframes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Iframes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "iframe title is for…",
        "options": [
          "CSS only",
          "Screen reader accessibility",
          "SQL queries",
          "Font loading"
        ],
        "answer": 1
      },
      {
        "question": "iframe embeds…",
        "options": [
          "A database",
          "An external HTML document",
          "A CSS file",
          "A Git repository"
        ],
        "answer": 1
      },
      {
        "question": "sandbox attribute…",
        "options": [
          "Adds colors",
          "Restricts iframe capabilities",
          "Removes border",
          "Autoplays video"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<iframe src=\"https://www.openstreetmap.org/export/embed.html\" title=\"OpenStreetMap embed\" width=\"100%\" height=\"300\" style=\"border:1px solid #ccc;border-radius:8px;\"></iframe>",
      "css": "body { font-family: system-ui; padding: 1rem; }",
      "js": ""
    }
  },
  {
    "slug": "accessibility",
    "title": "Accessibility (ARIA & a11y)",
    "track": "html",
    "level": "intermediate",
    "order": 19,
    "estimatedMinutes": 26,
    "summary": "Accessible HTML works for everyone — keyboard users, screen reader users, low vision, and motor impairments. This lesson teaches semantic HTML first, then ARIA attributes when native HTML isn't enough.",
    "objectives": [
      "Prioritize semantic HTML over ARIA",
      "Apply aria-label and aria-describedby correctly",
      "Hide decorative content with aria-hidden",
      "Test navigation with keyboard only"
    ],
    "whatIs": "### The first rule of ARIA\n\n**Don't use ARIA if native HTML already solves it.**\n\n| Need | Use native HTML | Not |\n|------|-----------------|-----|\n| Button | `<button>` | `<div onclick>` |\n| Link | `<a href>` | `<span onclick>` |\n| Form label | `<label for>` | aria-label on every input |\n| Heading | `<h1>`–`<h6>` | role=\"heading\" |\n\n### When ARIA helps\n\n```html\n<!-- Icon-only button needs accessible name -->\n<button aria-label=\"Close dialog\">×</button>\n\n<!-- Decorative icon hidden from screen readers -->\n<button aria-label=\"Search\">\n  <span aria-hidden=\"true\">🔍</span>\n</button>\n\n<!-- Error linked to input -->\n<input id=\"email\" aria-describedby=\"err\" aria-invalid=\"true\">\n<p id=\"err\">Email is required.</p>\n```\n\n### Keyboard testing\n\nTab through your page. Every interactive element must be reachable and show a visible focus outline.",
    "whyUse": "- 15%+ of users have disabilities — larger with temporary impairments\n- WCAG compliance is legally required in many countries\n- Accessible sites are better for everyone — clear labels, keyboard nav, captions",
    "whenToUse": "**Reach for Accessibility (ARIA & a11y) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Semantic HTML audit",
        "body": "Replace div buttons with <button>. Link all form labels."
      },
      {
        "title": "aria-label",
        "body": "When visible text can't describe the control (icon buttons)."
      },
      {
        "title": "aria-describedby",
        "body": "Link hints and errors to inputs by id."
      },
      {
        "title": "aria-hidden",
        "body": "Hide decorative emoji/icons from assistive tech."
      },
      {
        "title": "Keyboard test",
        "body": "Unplug mouse — Tab, Enter, Space through entire page."
      }
    ],
    "example": "```html\n<nav aria-label=\"Main navigation\">\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n</nav>\n\n<button aria-label=\"Search site\">\n  <span aria-hidden=\"true\">🔍</span>\n</button>\n\n<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"hint\" required>\n<p id=\"hint\">We never share your email.</p>\n```",
    "realWorld": "WCAG 2.1 required for US federal sites and EU public sector. Lighthouse accessibility audit in Chrome DevTools.",
    "commonMistakes": "1. **div/span as buttons** — no keyboard support by default\n2. **Redundant aria-label on labeled inputs** — confuses screen readers\n3. **Removing focus outlines with CSS** — keyboard users lost\n4. **aria-hidden on focusable elements** — traps keyboard users",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Accessibility (ARIA & a11y) by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Accessibility (ARIA & a11y) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Accessibility (ARIA & a11y): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Accessibility (ARIA & a11y) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "First accessibility step is…",
        "options": [
          "Add ARIA everywhere",
          "Use semantic HTML",
          "Remove all CSS",
          "Use tables for layout"
        ],
        "answer": 1
      },
      {
        "question": "aria-hidden='true'…",
        "options": [
          "Shows to everyone",
          "Hides from assistive technology",
          "Deletes the element",
          "Adds a link"
        ],
        "answer": 1
      },
      {
        "question": "Icon-only buttons need…",
        "options": [
          "Nothing extra",
          "aria-label or visible text",
          "An iframe",
          "A table"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<button aria-label=\"Search site\"><span aria-hidden=\"true\">🔍</span></button>\n<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"hint\" required>\n<p id=\"hint\">We never share your email.</p>",
      "css": "button { font-size: 1.5rem; padding: 0.5rem; cursor: pointer; }\ninput { display: block; margin: 0.5rem 0; padding: 0.5rem; }\n#hint { font-size: 0.875rem; color: #64748b; }",
      "js": ""
    }
  },
  {
    "slug": "meta-seo",
    "title": "Meta Tags & SEO Basics",
    "track": "html",
    "level": "intermediate",
    "order": 20,
    "estimatedMinutes": 24,
    "summary": "HTML head metadata shapes how search engines and social platforms present your pages. This lesson covers title, description, Open Graph, canonical URLs, and heading structure for SEO.",
    "objectives": [
      "Write unique title and meta description per page",
      "Add Open Graph tags for social sharing",
      "Use canonical link to prevent duplicate content",
      "Structure headings for search engine understanding"
    ],
    "whatIs": "### Core SEO tags\n\n```html\n<head>\n  <title>Learn HTML — DevLearn</title>\n  <meta name=\"description\" content=\"Step-by-step HTML tutorials for beginners\">\n  <link rel=\"canonical\" href=\"https://example.com/html\">\n</head>\n```\n\n| Tag | Where it appears |\n|-----|------------------|\n| `<title>` | Browser tab + Google blue link |\n| `meta description` | Google gray snippet below title |\n| `link canonical` | Tells Google the preferred URL |\n\n### Open Graph (social sharing)\n\n```html\n<meta property=\"og:title\" content=\"Learn HTML\">\n<meta property=\"og:description\" content=\"Beginner-friendly tutorials\">\n<meta property=\"og:image\" content=\"https://example.com/og-image.jpg\">\n<meta property=\"og:url\" content=\"https://example.com/html\">\n```\n\nControls preview cards on Slack, Discord, Twitter/X, LinkedIn.\n\n### On-page SEO\n\n- One `<h1>` with clear topic\n- Logical h2/h3 hierarchy\n- Semantic `<main>`, `<article>`\n- Descriptive alt text on images",
    "whyUse": "- Title + description directly affect click-through from search\n- og:image prevents ugly blank previews when links are shared\n- Canonical prevents duplicate-content penalties",
    "whenToUse": "**Reach for Meta Tags & SEO Basics when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Unique title",
        "body": "50–60 chars, includes page topic and site name."
      },
      {
        "title": "Meta description",
        "body": "150–160 chars — pitch why someone should click."
      },
      {
        "title": "og: tags",
        "body": "title, description, image (1200×630 recommended), url."
      },
      {
        "title": "Canonical link",
        "body": "When same content exists at multiple URLs."
      },
      {
        "title": "Heading audit",
        "body": "One h1, logical h2 sections, keywords used naturally."
      }
    ],
    "example": "```html\n<head>\n  <title>HTML Forms Tutorial | DevLearn</title>\n  <meta name=\"description\" content=\"Master HTML forms, inputs, and validation step by step.\">\n  <meta property=\"og:title\" content=\"HTML Forms Tutorial\">\n  <meta property=\"og:image\" content=\"https://devlearn.app/og/forms.png\">\n  <link rel=\"canonical\" href=\"https://devlearn.app/html/forms\">\n</head>\n```",
    "realWorld": "Marketing teams A/B test titles. Next.js Metadata API generates these tags. Missing og:image = broken-looking Slack previews.",
    "commonMistakes": "1. **Same title on every page** — missed ranking opportunity\n2. **Keyword stuffing** — Google penalizes unnatural text\n3. **Missing og:image** — social shares show no preview image\n4. **Multiple h1 tags** — weakens topical signal",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Meta Tags & SEO Basics by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Meta Tags & SEO Basics example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Meta Tags & SEO Basics: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Meta Tags & SEO Basics to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Meta description appears in…",
        "options": [
          "Browser tab only",
          "Search result snippets",
          "Page footer",
          "Console log"
        ],
        "answer": 1
      },
      {
        "question": "og: tags control…",
        "options": [
          "Print layout",
          "Social sharing previews",
          "Form validation",
          "Table borders"
        ],
        "answer": 1
      },
      {
        "question": "Multiple h1 tags per page…",
        "options": [
          "Help SEO",
          "Weaken topical clarity",
          "Are required",
          "Replace title tag"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio | Jane Dev</title>\n  <meta name=\"description\" content=\"Jane Dev — frontend developer portfolio\">\n  <meta property=\"og:title\" content=\"Jane Dev Portfolio\">\n</head>\n<body><h1>Jane Developer</h1><p>Portfolio homepage</p></body>\n</html>",
      "css": "",
      "js": ""
    }
  },
  {
    "slug": "comments-entities",
    "title": "Comments & HTML Entities",
    "track": "html",
    "level": "intermediate",
    "order": 21,
    "estimatedMinutes": 18,
    "summary": "HTML comments hide notes from rendered output. Entities encode reserved characters and special symbols. This lesson covers both — and the security trap of comments in production.",
    "objectives": [
      "Write HTML comments with correct syntax",
      "Use common entities like &lt; &amp; &copy;",
      "Display angle brackets in text safely",
      "Avoid nesting comments and leaking secrets"
    ],
    "whatIs": "### Comments\n\n```html\n<!-- This text is NOT displayed in the browser -->\n<!-- Section: main navigation -->\n<nav>...</nav>\n```\n\nComments appear in **View Source** — users and competitors can read them.\n\n### HTML entities\n\nReserved characters and symbols use **entities**:\n\n| Entity | Character | Use |\n|--------|-----------|-----|\n| `&lt;` | < | Display less-than in text |\n| `&gt;` | > | Display greater-than |\n| `&amp;` | & | Ampersand (must escape in text) |\n| `&copy;` | © | Copyright symbol |\n| `&nbsp;` | non-breaking space | Prevent line break |\n| `&quot;` | \" | Quote in attributes |\n\n```html\n<p>Copyright &copy; 2025 DevLearn</p>\n<p>Show the tag: &lt;p&gt;paragraph&lt;/p&gt;</p>\n```\n\nWith `<meta charset=\"UTF-8\">`, you can often type © and emoji directly — entities still work everywhere.",
    "whyUse": "- Comments document template sections for developers\n- Entities display < and > in tutorials without browser parsing them as tags\n- &amp; in URLs and text prevents parsing errors",
    "whenToUse": "**Reach for Comments & HTML Entities when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Comment syntax",
        "body": "<!-- note --> — no nested comments allowed."
      },
      {
        "title": "Not visible",
        "body": "Comments never appear on the rendered page."
      },
      {
        "title": "View source risk",
        "body": "Anyone can read comments — never put API keys there."
      },
      {
        "title": "Entity for brackets",
        "body": "&lt;code&gt; shows literal <code> in text."
      },
      {
        "title": "UTF-8 alternative",
        "body": "With UTF-8 charset, © and 🎉 work as literal characters."
      }
    ],
    "example": "```html\n<!-- Main content section -->\n<main>\n  <h1>HTML Entities</h1>\n  <p>Copyright &copy; 2025</p>\n  <p>The &lt;img&gt; tag embeds images.</p>\n</main>\n```",
    "realWorld": "WordPress themes use HTML comment markers for template regions. Legal footers use &copy;. MDN tutorials use entities to show tag syntax.",
    "commonMistakes": "1. **Nested comments** — <!-- outer <!-- inner --> --> is invalid\n2. **API keys in comments** — visible in source, security leak\n3. **&nbsp; for layout spacing** — use CSS margin/padding\n4. **Forgetting &amp; in text** — bare & can break parsing in strict mode",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Comments & HTML Entities by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Comments & HTML Entities example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Comments & HTML Entities: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Comments & HTML Entities to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "&lt; displays the character…",
        "options": [
          ">",
          "<",
          "&",
          "/"
        ],
        "answer": 1
      },
      {
        "question": "HTML comments appear…",
        "options": [
          "On the rendered page",
          "In source code only",
          "In CSS files",
          "In the URL bar"
        ],
        "answer": 1
      },
      {
        "question": "&copy; renders as…",
        "options": [
          "<",
          "©",
          ">",
          "A space"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<!-- This is a comment -->\n<h1>Entities</h1>\n<p>Copyright &copy; 2025 DevLearn</p>\n<p>To show a tag: &lt;p&gt;paragraph&lt;/p&gt;</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": ""
    }
  },
  {
    "slug": "html5-apis",
    "title": "HTML5 Browser APIs Intro",
    "track": "html",
    "level": "intermediate",
    "order": 22,
    "estimatedMinutes": 24,
    "summary": "HTML5 brought browser APIs accessed through JavaScript — localStorage, sessionStorage, geolocation, and more. This lesson introduces persistence and permissions from the HTML/JS boundary.",
    "objectives": [
      "Store and retrieve data with localStorage",
      "Compare localStorage vs sessionStorage scope",
      "Understand geolocation permission model",
      "Serialize objects with JSON.stringify"
    ],
    "whatIs": "### Web Storage API\n\nBoth use the same API — difference is **lifetime**:\n\n```javascript\n// Persists after browser closes (same origin)\nlocalStorage.setItem('theme', 'dark');\nlocalStorage.getItem('theme');  // \"dark\"\nlocalStorage.removeItem('theme');\n\n// Clears when tab closes\nsessionStorage.setItem('draft', 'Hello');\n```\n\n**Rule:** values are always **strings**. Store objects with JSON:\n\n```javascript\nconst user = { name: 'Alice', score: 42 };\nlocalStorage.setItem('user', JSON.stringify(user));\nconst parsed = JSON.parse(localStorage.getItem('user'));\n```\n\n### Geolocation API\n\n```javascript\nif ('geolocation' in navigator) {\n  navigator.geolocation.getCurrentPosition(\n    pos => console.log(pos.coords.latitude, pos.coords.longitude),\n    err => console.error(err.message)\n  );\n}\n```\n\nRequires **user permission** — browser shows a prompt.",
    "whyUse": "- Save preferences without a server (theme, language)\n- Draft form data survives page refresh\n- Location powers maps, delivery, and local search features",
    "whenToUse": "**Reach for HTML5 Browser APIs Intro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "localStorage basics",
        "body": "setItem, getItem, removeItem, clear."
      },
      {
        "title": "sessionStorage",
        "body": "Same API — data dies when tab closes."
      },
      {
        "title": "JSON pattern",
        "body": "JSON.stringify on save, JSON.parse on read."
      },
      {
        "title": "Geolocation",
        "body": "Feature-detect first; handle permission denied."
      },
      {
        "title": "Security mindset",
        "body": "localStorage is plain text — any script on the page can read it."
      }
    ],
    "example": "```javascript\n// Save on button click\ndocument.getElementById('save').onclick = () => {\n  const name = document.getElementById('name').value;\n  localStorage.setItem('username', name);\n};\n\n// Load on page open\nconst saved = localStorage.getItem('username');\nif (saved) console.log('Welcome back,', saved);\n```",
    "realWorld": "DevLearn saves progress in localStorage. Dark mode toggles on GitHub and Twitter. Maps apps use geolocation.",
    "commonMistakes": "1. **Storing JWT tokens in localStorage** — XSS can steal them; prefer httpOnly cookies\n2. **Forgetting JSON.parse** — objects become \"[object Object]\" strings\n3. **Quota exceeded** — ~5MB per origin; handle errors\n4. **No feature detection** — private browsing may block storage",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand HTML5 Browser APIs Intro by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the HTML5 Browser APIs Intro example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to HTML5 Browser APIs Intro: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain HTML5 Browser APIs Intro to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "localStorage persists…",
        "options": [
          "Until tab closes only",
          "After browser restart",
          "Never",
          "One second"
        ],
        "answer": 1
      },
      {
        "question": "sessionStorage clears when…",
        "options": [
          "Page scrolls",
          "Tab closes",
          "CSS loads",
          "Year changes"
        ],
        "answer": 1
      },
      {
        "question": "To store objects, use…",
        "options": [
          "SQL",
          "JSON.stringify",
          "HTML comments",
          "iframe"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<input id=\"name\" placeholder=\"Enter name\">\n<button id=\"save\">Save</button>\n<p id=\"out\">No saved name</p>",
      "css": "",
      "js": "const out = document.getElementById('out');\nconst saved = localStorage.getItem('username');\nif (saved) out.textContent = 'Saved: ' + saved;\ndocument.getElementById('save').onclick = () => {\n  const v = document.getElementById('name').value;\n  localStorage.setItem('username', v);\n  out.textContent = 'Saved: ' + v;\n};"
    }
  },
  {
    "slug": "html-performance",
    "title": "HTML Performance",
    "track": "html",
    "level": "advanced",
    "order": 23,
    "estimatedMinutes": 22,
    "summary": "HTML choices affect page speed — lazy images, script loading strategies, preload hints, and lean DOM. This lesson connects markup decisions to Core Web Vitals and user experience.",
    "objectives": [
      "Apply loading=lazy to below-fold images",
      "Use defer and async on script tags correctly",
      "Preload critical fonts and hero images",
      "Keep the DOM lean for faster rendering"
    ],
    "whatIs": "### Image performance\n\n```html\n<!-- Hero — load immediately, set dimensions -->\n<img src=\"hero.jpg\" width=\"1200\" height=\"600\" fetchpriority=\"high\" alt=\"Hero\">\n\n<!-- Below fold — defer loading -->\n<img src=\"footer.jpg\" loading=\"lazy\" width=\"400\" height=\"200\" alt=\"Footer image\">\n```\n\n`width` and `height` reserve space → prevents **Cumulative Layout Shift (CLS)**.\n\n### Script loading\n\n```html\n<!-- defer: download parallel, execute after HTML parsed -->\n<script src=\"app.js\" defer></script>\n\n<!-- async: download parallel, execute immediately when ready -->\n<script src=\"analytics.js\" async></script>\n```\n\n| Strategy | When to use |\n|----------|-------------|\n| `defer` | App code that needs DOM ready |\n| `async` | Independent scripts (analytics) |\n| End of body | Legacy pattern, still works |\n\n### Resource hints\n\n```html\n<link rel=\"preload\" href=\"font.woff2\" as=\"font\" crossorigin>\n<link rel=\"preconnect\" href=\"https://api.example.com\">\n```",
    "whyUse": "- Core Web Vitals (LCP, CLS, INP) affect Google ranking and UX\n- Lazy images save bandwidth on long pages\n- Blocking scripts in head delay first paint",
    "whenToUse": "**Reach for HTML Performance when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Lazy below-fold",
        "body": "loading=lazy on images not visible on first screen."
      },
      {
        "title": "Set dimensions",
        "body": "width/height on every img — prevents layout jump."
      },
      {
        "title": "Defer app scripts",
        "body": "defer in head or scripts before </body>."
      },
      {
        "title": "Preload critical assets",
        "body": "Hero image, primary font, key CSS."
      },
      {
        "title": "Audit DOM size",
        "body": "Fewer nodes = faster render and interaction."
      }
    ],
    "example": "```html\n<head>\n  <link rel=\"preload\" href=\"/fonts/inter.woff2\" as=\"font\" crossorigin>\n</head>\n<body>\n  <img src=\"hero.webp\" width=\"1200\" height=\"600\" fetchpriority=\"high\" alt=\"Product\">\n  <img src=\"gallery-1.webp\" loading=\"lazy\" width=\"300\" height=\"200\" alt=\"Gallery\">\n  <script src=\"app.js\" defer></script>\n</body>\n```",
    "realWorld": "Google PageSpeed Insights recommendations. Next.js Image component automates lazy loading and sizing.",
    "commonMistakes": "1. **Scripts in head without defer** — blocks rendering\n2. **Lazy-loading above-fold hero** — hurts Largest Contentful Paint\n3. **Missing width/height** — layout shift penalties\n4. **5000+ DOM nodes** — slow interaction, especially on mobile",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for HTML Performance.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
    "quiz": [
      {
        "question": "loading=lazy defers…",
        "options": [
          "CSS parsing",
          "Off-screen image loading",
          "Form submission",
          "Link clicks"
        ],
        "answer": 1
      },
      {
        "question": "defer scripts execute…",
        "options": [
          "Before any HTML",
          "After HTML is parsed",
          "Never",
          "Only on mobile"
        ],
        "answer": 1
      },
      {
        "question": "width/height on img helps prevent…",
        "options": [
          "Broken links",
          "Layout shift (CLS)",
          "SQL errors",
          "Comment leaks"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<img src=\"https://picsum.photos/400/300\" loading=\"lazy\" width=\"400\" height=\"300\" alt=\"Lazy loaded\">\n<p>Image above uses loading=lazy</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }\nimg { border-radius: 8px; }",
      "js": ""
    }
  },
  {
    "slug": "microdata-schema",
    "title": "Microdata & Schema.org",
    "track": "html",
    "level": "advanced",
    "order": 24,
    "estimatedMinutes": 22,
    "summary": "Structured data helps search engines show rich results — stars, prices, course info. This lesson introduces JSON-LD in script tags and schema.org vocabulary.",
    "objectives": [
      "Explain structured data and rich snippets",
      "Write JSON-LD blocks with schema.org types",
      "Choose appropriate @type for content",
      "Validate markup with Google Rich Results Test"
    ],
    "whatIs": "### JSON-LD structured data\n\nPlace a JSON object in a script tag — browsers ignore it; search engines read it:\n\n```html\n<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"Learn HTML\",\n  \"description\": \"Beginner HTML tutorials\",\n  \"provider\": {\n    \"@type\": \"Organization\",\n    \"name\": \"DevLearn\"\n  }\n}\n</script>\n```\n\n### Common @type values\n\n| @type | Use for |\n|-------|---------|\n| `Person` | Author, profile |\n| `Article` | Blog posts, news |\n| `Product` | E-commerce items |\n| `Course` | Educational content |\n| `FAQPage` | FAQ sections |\n| `LocalBusiness` | Store listings |\n\nGoogle may show **rich snippets** — star ratings, prices, event dates — when schema matches visible page content.",
    "whyUse": "- Rich results increase click-through rates in search\n- E-commerce Product schema shows price and availability\n- Course schema can show provider and description in results",
    "whenToUse": "**Reach for Microdata & Schema.org when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Choose @type",
        "body": "Match your content — Product, Article, Course, etc."
      },
      {
        "title": "JSON-LD in head",
        "body": "script type=\"application/ld+json\""
      },
      {
        "title": "Required properties",
        "body": "Check schema.org for mandatory fields per type."
      },
      {
        "title": "Match visible content",
        "body": "Schema must reflect what users actually see."
      },
      {
        "title": "Validate",
        "body": "Google Rich Results Test — search.google.com/test/rich-results"
      }
    ],
    "example": "```html\n<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Person\",\n  \"name\": \"Jane Developer\",\n  \"jobTitle\": \"Frontend Developer\",\n  \"url\": \"https://janedev.example.com\"\n}\n</script>\n<h1>Jane Developer</h1>\n<p>Frontend Developer</p>\n```",
    "realWorld": "Amazon product pages, recipe blogs, and event sites use schema. Google penalizes misleading or mismatched structured data.",
    "commonMistakes": "1. **Invalid JSON** — trailing commas, unquoted keys break parsing\n2. **Schema doesn't match page** — manual action from Google\n3. **Wrong @type** — Course schema on a product page\n4. **Fake reviews in schema** — policy violation",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Microdata & Schema.org by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Microdata & Schema.org example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Microdata & Schema.org: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Microdata & Schema.org to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "JSON-LD is placed in…",
        "options": [
          "Visible paragraph",
          "script type=application/ld+json",
          "CSS file",
          "footer only"
        ],
        "answer": 1
      },
      {
        "question": "schema.org helps…",
        "options": [
          "Git versioning",
          "Search engine rich results",
          "Docker deploys",
          "Font loading"
        ],
        "answer": 1
      },
      {
        "question": "@type describes…",
        "options": [
          "CSS class name",
          "Entity category",
          "Font weight",
          "Border color"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Jane Developer\",\"jobTitle\":\"Frontend Developer\"}\n</script>\n<h1>Jane Developer</h1>\n<p>Frontend Developer — schema matches visible content</p>",
      "css": "body { font-family: system-ui; padding: 2rem; }",
      "js": ""
    }
  },
  {
    "slug": "web-components",
    "title": "Web Components Intro",
    "track": "html",
    "level": "advanced",
    "order": 25,
    "estimatedMinutes": 24,
    "summary": "Web Components let you define reusable custom HTML tags with encapsulated behavior — no framework required. This lesson introduces custom elements, Shadow DOM, and when they complement React.",
    "objectives": [
      "Define a custom element with customElements.define",
      "Understand connectedCallback lifecycle",
      "Explain Shadow DOM style encapsulation",
      "Know when Web Components beat frameworks"
    ],
    "whatIs": "### Custom elements\n\n```javascript\nclass GreetingCard extends HTMLElement {\n  connectedCallback() {\n    this.innerHTML = '<p>Hello from <strong>Web Component</strong>!</p>';\n  }\n}\ncustomElements.define('greeting-card', GreetingCard);\n```\n\n```html\n<greeting-card></greeting-card>\n```\n\n**Naming rule:** custom element tags **must contain a hyphen** (`greeting-card`, not `greetingcard`) to avoid clashing with built-in elements.\n\n### Shadow DOM (advanced)\n\n```javascript\nconnectedCallback() {\n  const shadow = this.attachShadow({ mode: 'open' });\n  shadow.innerHTML = `\n    <style>p { color: green; }</style>\n    <p>Styles don't leak out!</p>\n  `;\n}\n```\n\nStyles inside Shadow DOM don't affect the rest of the page — true encapsulation.\n\n### vs React components\n\n| | Web Components | React |\n|--|----------------|-------|\n| Runtime | Native browser | JavaScript library |\n| Works in | Any framework | React apps |\n| SSR | Complex | Built into Next.js |",
    "whyUse": "- Framework-agnostic — use in React, Angular, or vanilla HTML\n- Design system primitives shared across teams\n- Browser-native — no build step for simple widgets",
    "whenToUse": "**Reach for Web Components Intro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Extend HTMLElement",
        "body": "class MyElement extends HTMLElement"
      },
      {
        "title": "connectedCallback",
        "body": "Runs when element is added to DOM — set up UI here."
      },
      {
        "title": "define with hyphen",
        "body": "customElements.define('my-widget', MyElement)"
      },
      {
        "title": "Use in HTML",
        "body": "<my-widget></my-widget> — works like built-in tags."
      },
      {
        "title": "Shadow DOM optional",
        "body": "Add when you need style encapsulation."
      }
    ],
    "example": "```html\n<user-badge name=\"Alice\"></user-badge>\n\n<script>\nclass UserBadge extends HTMLElement {\n  connectedCallback() {\n    const name = this.getAttribute('name') || 'Guest';\n    this.innerHTML = `<span class=\"badge\">👤 ${name}</span>`;\n  }\n}\ncustomElements.define('user-badge', UserBadge);\n</script>\n```",
    "realWorld": "GitHub include-fragment, YouTube player elements, Adobe Spectrum Web Components, Salesforce Lightning.",
    "commonMistakes": "1. **No hyphen in tag name** — customElements.define will throw or behave unexpectedly\n2. **Conflicting with future built-ins** — hyphen rule prevents this\n3. **Ignoring SSR/hydration** — custom elements need care in Next.js\n4. **Reinventing React** — use frameworks for complex stateful UIs",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build React components for Web Components Intro.\n\n**Part A — Render** — Create component returning JSX with heading + paragraph. Export and render in App.\n\n**Part B — Props** — Pass 2 props. Use them in JSX with `{prop}` syntax.\n\n**Part C — List** — Map array to 3 child elements with unique `key`.\n\n**Done when:** Sandpack renders without key warnings or errors.",
    "quiz": [
      {
        "question": "Custom element names must include…",
        "options": [
          "An underscore",
          "A hyphen",
          "CamelCase only",
          "A dot"
        ],
        "answer": 1
      },
      {
        "question": "customElements.define registers…",
        "options": [
          "A CSS class",
          "A new HTML tag",
          "A SQL table",
          "An npm package"
        ],
        "answer": 1
      },
      {
        "question": "Shadow DOM provides…",
        "options": [
          "Database storage",
          "Style encapsulation",
          "Git integration",
          "Image compression"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<greeting-card></greeting-card>",
      "css": "",
      "js": "class GreetingCard extends HTMLElement {\n  connectedCallback() {\n    this.innerHTML = '<p>👋 Hello from a <strong>Web Component</strong>!</p>';\n  }\n}\ncustomElements.define('greeting-card', GreetingCard);"
    }
  },
  {
    "slug": "html-email",
    "title": "HTML Email Basics",
    "track": "html",
    "level": "advanced",
    "order": 26,
    "estimatedMinutes": 20,
    "summary": "HTML email is a different world — table layouts, inline CSS only, no JavaScript. This lesson explains why email HTML looks nothing like modern web pages and how tools like MJML help.",
    "objectives": [
      "List email HTML limitations vs web HTML",
      "Build layout with nested tables",
      "Apply inline styles on every element",
      "Know testing tools and compilers"
    ],
    "whatIs": "### Why email HTML is different\n\nEmail clients (Gmail, Outlook, Apple Mail) strip or ignore modern CSS:\n\n| Web HTML | Email HTML |\n|----------|------------|\n| Flexbox, Grid | **Tables for layout** |\n| External CSS | **Inline style=\"\" only** |\n| JavaScript | **Stripped entirely** |\n| Semantic tags | Limited support in Outlook |\n\n```html\n<table width=\"100%\" style=\"background:#f4f4f4;font-family:Arial,sans-serif;\">\n  <tr>\n    <td style=\"padding:20px;\">\n      <table width=\"600\" style=\"background:#ffffff;margin:0 auto;\">\n        <tr>\n          <td style=\"padding:32px;\">\n            <h1 style=\"color:#333333;margin:0 0 16px;\">Welcome!</h1>\n            <p style=\"color:#666666;line-height:1.6;\">\n              Thanks for signing up.\n            </p>\n          </td>\n        </tr>\n      </table>\n    </td>\n  </tr>\n</table>\n```\n\nEvery visual property needs an inline `style=\"\"` attribute.",
    "whyUse": "- Newsletters, password resets, receipts, marketing campaigns all need email HTML\n- Understanding constraints prevents broken layouts in Outlook\n- Tools compile modern syntax to email-safe HTML",
    "whenToUse": "**Reach for HTML Email Basics when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Table layout",
        "body": "Nested tables for columns — not div + flexbox."
      },
      {
        "title": "Inline everything",
        "body": "style=\"padding:16px;color:#333\" on each element."
      },
      {
        "title": "No JavaScript",
        "body": "All clients strip script tags."
      },
      {
        "title": "Absolute image URLs",
        "body": "src must be full https:// URL — relative paths break."
      },
      {
        "title": "Test clients",
        "body": "Litmus or Email on Acid — Gmail vs Outlook render wildly differently."
      }
    ],
    "example": "```html\n<table width=\"100%\" style=\"background:#f1f5f9;\">\n  <tr><td style=\"padding:24px;\">\n    <table width=\"600\" style=\"background:#fff;margin:0 auto;border-radius:8px;\">\n      <tr><td style=\"padding:32px;\">\n        <h1 style=\"color:#1e293b;font-size:24px;\">Password Reset</h1>\n        <p style=\"color:#475569;\">Click the button below to reset your password.</p>\n        <a href=\"https://example.com/reset\" style=\"display:inline-block;background:#2563eb;color:#fff;padding:12px 24px;text-decoration:none;border-radius:4px;\">Reset Password</a>\n      </td></tr>\n    </table>\n  </td></tr>\n</table>\n```",
    "realWorld": "Stripe receipts, GitHub notification emails, Substack newsletters. React Email and MJML compile component syntax to table-based HTML.",
    "commonMistakes": "1. **Flexbox/Grid in email** — breaks in Outlook\n2. **External stylesheets** — stripped by Gmail\n3. **Background images** — limited Outlook support\n4. **Copying website HTML** — won't render in email clients",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand HTML Email Basics by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the HTML Email Basics example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to HTML Email Basics: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain HTML Email Basics to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Email layout typically uses…",
        "options": [
          "CSS Grid",
          "Nested tables",
          "JavaScript",
          "Web Components"
        ],
        "answer": 1
      },
      {
        "question": "Email clients generally ignore…",
        "options": [
          "Tables",
          "JavaScript",
          "Inline styles",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "Email CSS should be…",
        "options": [
          "External stylesheet only",
          "Mostly inline on elements",
          "In a JS file",
          "Omitted entirely"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn this topic?",
        "options": [
          "Read + run every example",
          "Skip Live Demo",
          "Memorize without coding",
          "Skip to React"
        ],
        "answer": 0
      },
      {
        "question": "After this lesson you should be able to…",
        "options": [
          "Explain it in your own words",
          "Only copy-paste code",
          "Ignore edge cases",
          "Avoid practice"
        ],
        "answer": 0
      }
    ],
    "playground": "html",
    "starterCode": {
      "html": "<table width=\"100%\" style=\"background:#f1f5f9;font-family:Arial,sans-serif;\">\n  <tr><td style=\"padding:24px;\">\n    <table width=\"600\" style=\"background:#fff;margin:0 auto;border-radius:8px;\">\n      <tr><td style=\"padding:32px;\">\n        <h1 style=\"color:#1e293b;margin:0 0 16px;\">Welcome!</h1>\n        <p style=\"color:#475569;line-height:1.6;\">This is email-safe HTML with inline styles.</p>\n      </td></tr>\n    </table>\n  </td></tr>\n</table>",
      "css": "",
      "js": ""
    }
  }
];
