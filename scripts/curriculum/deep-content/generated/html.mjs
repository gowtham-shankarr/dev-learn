/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const HTML_GENERATED = {
  "what-is-html": {
    "estimatedMinutes": 28,
    "summary": "HTML is the standard markup language for web pages — it defines structure and content, not appearance.",
    "objectives": [
      "Explain what HTML is",
      "Distinguish HTML from CSS and JavaScript",
      "Understand tags and attributes",
      "Know HTML's role in frontend development"
    ],
    "whatIs": "**HTML** (HyperText Markup Language) is the standard markup for documents displayed in browsers. Per [roadmap.sh/html](https://roadmap.sh/html), HTML defines **content and structure** using **elements** (tags + attributes).\n\n```\nHTML  → structure (headings, paragraphs, links)\nCSS   → presentation (colors, layout)\nJS    → behavior (interactivity)\n```\n\nHTML is **not** a programming language — it describes document structure.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. What is HTML? affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>My Page</title></head>\n<body>\n  <h1>Hello Web</h1>\n  <p>HTML structures this content.</p>\n</body>\n</html>\n\n<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>Hello HTML</title></head>\n<body>\n  <h1>Hello Web</h1>\n  <p>HTML structures content. CSS styles it. JS makes it interactive.</p>\n</body>\n</html>\n\nbody { font-family: system-ui; padding: 2rem; max-width: 600px; margin: 0 auto; line-height: 1.6; }\nh1 { color: #ea580c; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain What is HTML? in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**What is HTML?** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for What is HTML? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<!DOCTYPE html>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<html lang=\"en\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<head><title>My Page</title></head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<body>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<h1>Hello Web</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>My Page</title></head>\n<body>\n  <h1>Hello Web</h1>\n  <p>HTML structures this content.</p>\n</body>\n</html>\n```",
    "realWorld": "React and Angular compile to HTML in the browser. WordPress, Shopify, and Wikipedia all serve HTML documents.",
    "commonMistakes": "1. **Skipping the example** — reading about What is HTML? without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — What is HTML? connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **What is HTML?**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "HTML defines…",
        "options": [
          "Database schema",
          "Content and structure",
          "Server routing",
          "Git history"
        ],
        "answer": 1
      },
      {
        "question": "HTML works with…",
        "options": [
          "CSS and JavaScript",
          "Only Python",
          "SQL only",
          "Docker only"
        ],
        "answer": 0
      },
      {
        "question": "HTML elements use…",
        "options": [
          "Tags and attributes",
          "Only CSS classes",
          "npm packages",
          "SQL queries"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of What is HTML??",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn What is HTML??",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "document-structure": {
    "estimatedMinutes": 30,
    "summary": "Every webpage shares the same HTML skeleton — DOCTYPE, html, head, and body.",
    "objectives": [
      "Write a valid HTML5 document",
      "Know what head vs body contains",
      "Understand DOCTYPE purpose",
      "Create a page that passes browser validation"
    ],
    "whatIs": "Every page starts with the same skeleton. Tags almost always come in **pairs**: `<tag>` and `</tag>`.\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n  <head><!-- metadata --></head>\n  <body><!-- visible content --></body>\n</html>\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. HTML Document Structure affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio</title>\n</head>\n<body>\n  <h1>Jane Developer</h1>\n  <p>Web developer based in London.</p>\n</body>\n</html>\n\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>My first HTML page.</p>\n</body>\n</html>\n\nbody { font-family: Georgia, serif; max-width: 600px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }\nh1 { color: #1e40af; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTML Document Structure in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTML Document Structure** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTML Document Structure when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<!DOCTYPE html>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<html lang=\"en\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<meta charset=\"UTF-8\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<title>My Portfolio</title>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio</title>\n</head>\n<body>\n  <h1>Jane Developer</h1>\n  <p>Web developer based in London.</p>\n</body>\n</html>\n```",
    "realWorld": "View source on Wikipedia — always find DOCTYPE, html, head, body. React apps output this via index.html.",
    "commonMistakes": "1. **Skipping the example** — reading about HTML Document Structure without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTML Document Structure connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTML Document Structure**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Visible content goes in…",
        "options": [
          "<head>",
          "<body>",
          "<!DOCTYPE>",
          "<meta>"
        ],
        "answer": 1
      },
      {
        "question": "<!DOCTYPE html> declares…",
        "options": [
          "CSS file",
          "HTML5 document",
          "JavaScript module",
          "Database"
        ],
        "answer": 1
      },
      {
        "question": "<title> appears in…",
        "options": [
          "Page body",
          "Browser tab",
          "Footer",
          "Console"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of HTML Document Structure?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTML Document Structure?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "head-body-meta": {
    "estimatedMinutes": 31,
    "summary": "The head holds invisible metadata — charset, viewport, SEO description. The body holds everything users see.",
    "objectives": [
      "Use essential meta tags",
      "Add viewport for mobile",
      "Write descriptive title tags",
      "Know what belongs in head vs body"
    ],
    "whatIs": "**<head>** — metadata (not displayed):\n- `<meta charset=\"UTF-8\">` — character encoding\n- `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` — mobile scaling\n- `<meta name=\"description\" content=\"...\">` — SEO snippet\n- `<link rel=\"stylesheet\" href=\"style.css\">` — CSS\n\n**<body>** — all visible UI\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Head, Body & Meta Tags affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Learn web development step by step\">\n  <title>DevLearn — Web Development</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Learn HTML head and meta tags\">\n  <title>Head & Meta</title>\n</head>\n<body><h1>Check the &lt;head&gt; in DevTools Elements tab</h1></body>\n</html>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Head, Body & Meta Tags in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Head, Body & Meta Tags** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Head, Body & Meta Tags when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<meta charset=\"UTF-8\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<meta name=\"description\" content=\"Learn web development step by step\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<title>DevLearn — Web Development</title>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Learn web development step by step\">\n  <title>DevLearn — Web Development</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n```",
    "realWorld": "Google Search Console flags missing viewport. Lighthouse SEO audit checks meta description.",
    "commonMistakes": "1. **Skipping the example** — reading about Head, Body & Meta Tags without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Head, Body & Meta Tags connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Head, Body & Meta Tags**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "viewport meta is for…",
        "options": [
          "Print styles",
          "Mobile responsive scaling",
          "SQL",
          "Images only"
        ],
        "answer": 1
      },
      {
        "question": "charset UTF-8 supports…",
        "options": [
          "ASCII only",
          "Emoji and accents",
          "Videos",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "CSS link goes in…",
        "options": [
          "<body> only",
          "<head>",
          "<footer>",
          "<img>"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Head, Body & Meta Tags?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Head, Body & Meta Tags?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "headings-paragraphs": {
    "estimatedMinutes": 28,
    "summary": "Use h1–h6 for document outline and p for text blocks — the building blocks of every page.",
    "objectives": [
      "Use heading hierarchy h1→h6 correctly",
      "Write semantic paragraphs with p",
      "Create a readable page outline",
      "Understand SEO impact of headings"
    ],
    "whatIs": "**Headings & Paragraphs** is a core topic in HTML markup and document structure. Use h1–h6 for document outline and p for text blocks — the building blocks of every page.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Headings & Paragraphs affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<h1>Chocolate Cake Recipe</h1>\n<p>A rich, moist cake perfect for birthdays.</p>\n<h2>Ingredients</h2>\n<p>Flour, cocoa, eggs, butter.</p>\n<h2>Steps</h2>\n<h3>Prepare batter</h3>\n<p>Mix dry then wet ingredients.</p>\n\n<h1>Page Title</h1>\n<p>Introduction paragraph.</p>\n<h2>Section One</h2>\n<p>Details about section one.</p>\n<h2>Section Two</h2>\n<p>Details about section two.</p>\n\nh1 { border-bottom: 2px solid #333; padding-bottom: 0.5rem; }\nh2 { color: #555; margin-top: 1.5rem; }\np { line-height: 1.7; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Headings & Paragraphs in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Headings & Paragraphs** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Headings & Paragraphs when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<h1>Chocolate Cake Recipe</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<p>A rich, moist cake perfect for birthdays.</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<h2>Ingredients</h2>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<p>Flour, cocoa, eggs, butter.</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<h2>Steps</h2>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<h1>Chocolate Cake Recipe</h1>\n<p>A rich, moist cake perfect for birthdays.</p>\n<h2>Ingredients</h2>\n<p>Flour, cocoa, eggs, butter.</p>\n<h2>Steps</h2>\n<h3>Prepare batter</h3>\n<p>Mix dry then wet ingredients.</p>\n```",
    "realWorld": "BBC News: h1 headline, h2 section breaks. MDN uses strict hierarchy across thousands of pages.",
    "commonMistakes": "1. **Skipping the example** — reading about Headings & Paragraphs without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Headings & Paragraphs connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Headings & Paragraphs**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "How many h1 per page?",
        "options": [
          "Unlimited",
          "One (best practice)",
          "Three",
          "None"
        ],
        "answer": 1
      },
      {
        "question": "h2 is for…",
        "options": [
          "Smallest text",
          "Major sections",
          "Metadata",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "Normal text uses…",
        "options": [
          "<div> only",
          "<p>",
          "<h6>",
          "<br> only"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Headings & Paragraphs?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Headings & Paragraphs?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "text-formatting": {
    "estimatedMinutes": 29,
    "summary": "strong, em, mark, code, sub, sup, br, and hr — semantic inline text formatting.",
    "objectives": [
      "Use strong and em for importance/emphasis",
      "Mark highlighted text",
      "Display code with code and pre",
      "Use sub/sup for formulas"
    ],
    "whatIs": "| Tag | Purpose |\n|-----|---------|\n| `<strong>` | Important (bold) |\n| `<em>` | Emphasis (italic) |\n| `<mark>` | Highlighted text |\n| `<code>` | Inline code |\n| `<pre>` | Preformatted block |\n| `<sub>` / `<sup>` | Subscript / superscript |\n| `<br>` | Line break (use sparingly) |\n| `<hr>` | Thematic break |\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Text Formatting Tags affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<p><strong>Warning:</strong> Do not delete production data.</p>\n<p>I <em>really</em> need to learn <code>git commit</code>.</p>\n<p>Water: H<sub>2</sub>O. Area: m<sup>2</sup></p>\n<pre><code>function hello() {\n  return \"Hi\";\n}</code></pre>\n\n<p><strong>Note:</strong> Learn semantic tags, not just bold/italic.</p>\n<p>The <code>fetch()</code> API is <em>essential</em> for web apps.</p>\n<p>E = mc<sup>2</sup></p>\n<pre><code>console.log('Hello');</code></pre>\n\ncode { background: #f1f5f9; padding: 0.15rem 0.4rem; border-radius: 4px; font-family: monospace; }\npre { background: #1e293b; color: #e2e8f0; padding: 1rem; border-radius: 8px; overflow-x: auto; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Text Formatting Tags in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Text Formatting Tags** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Text Formatting Tags when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<p><strong>Warning:</strong> Do not delete production data.</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<p>I <em>really</em> need to learn <code>git commit</code>.</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<p>Water: H<sub>2</sub>O. Area: m<sup>2</sup></p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<pre><code>function hello() {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn \"Hi\";\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<p><strong>Warning:</strong> Do not delete production data.</p>\n<p>I <em>really</em> need to learn <code>git commit</code>.</p>\n<p>Water: H<sub>2</sub>O. Area: m<sup>2</sup></p>\n<pre><code>function hello() {\n  return \"Hi\";\n}</code></pre>\n```",
    "realWorld": "Documentation sites wrap API names in <code>. Legal pages use <strong> for liability text.",
    "commonMistakes": "1. **Skipping the example** — reading about Text Formatting Tags without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Text Formatting Tags connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Text Formatting Tags**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "<strong> means…",
        "options": [
          "Italic",
          "Important",
          "Link",
          "Image"
        ],
        "answer": 1
      },
      {
        "question": "<pre> preserves…",
        "options": [
          "Colors",
          "Whitespace and line breaks",
          "Links",
          "Forms"
        ],
        "answer": 1
      },
      {
        "question": "Prefer <br> over <p> for…",
        "options": [
          "Never — use p for paragraphs",
          "Always",
          "Headings",
          "Tables"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Text Formatting Tags?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Text Formatting Tags?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "links": {
    "estimatedMinutes": 30,
    "summary": "Navigate with <a href> — external URLs, internal pages, same-page anchors, email, and phone links.",
    "objectives": [
      "Create external and internal links",
      "Use anchor links (#section)",
      "Open external links safely",
      "Write descriptive link text"
    ],
    "whatIs": "**Anchor** `<a href=\"...\">` connects the web.\n\n```html\n<a href=\"https://developer.mozilla.org\">MDN</a>\n<a href=\"about.html\">About</a>\n<a href=\"#contact\">Jump to contact</a>\n<a href=\"mailto:hi@example.com\">Email us</a>\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Links & Anchors affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<nav>\n  <a href=\"https://roadmap.sh/html\" target=\"_blank\" rel=\"noopener\">HTML Roadmap</a>\n  <a href=\"#pricing\">Pricing</a>\n</nav>\n<section id=\"pricing\"><h2>Pricing</h2></section>\n\n<nav>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\">MDN</a>\n  <a href=\"#contact\">Contact</a>\n</nav>\n<section id=\"contact\"><h2>Contact</h2><p>hello@example.com</p></section>\n\nnav a { margin-right: 1rem; color: #2563eb; }\nnav a:hover { text-decoration: underline; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Links & Anchors in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Links & Anchors** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Links & Anchors when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<nav>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<a href=\"https://roadmap.sh/html\" target=\"_blank\" rel=\"noopener\">HTML Roadmap</a>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<a href=\"#pricing\">Pricing</a>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</nav>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<section id=\"pricing\"><h2>Pricing</h2></section>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<nav>\n  <a href=\"https://roadmap.sh/html\" target=\"_blank\" rel=\"noopener\">HTML Roadmap</a>\n  <a href=\"#pricing\">Pricing</a>\n</nav>\n<section id=\"pricing\"><h2>Pricing</h2></section>\n```",
    "realWorld": "Every nav bar, footer, and Google search result is a link. rel=noopener prevents tab-nabbing.",
    "commonMistakes": "1. **Skipping the example** — reading about Links & Anchors without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Links & Anchors connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Links & Anchors**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "href goes on…",
        "options": [
          "<img>",
          "<a>",
          "<p>",
          "<h1>"
        ],
        "answer": 1
      },
      {
        "question": "target='_blank' opens…",
        "options": [
          "Download",
          "New tab",
          "Email",
          "Same page"
        ],
        "answer": 1
      },
      {
        "question": "Anchor link uses…",
        "options": [
          "#id",
          "class only",
          "src",
          "alt"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Links & Anchors?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Links & Anchors?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "images-figure": {
    "estimatedMinutes": 30,
    "summary": "Display images with img — src, alt, width. Wrap captions with figure and figcaption.",
    "objectives": [
      "Embed images with img",
      "Write meaningful alt text",
      "Use figure/figcaption",
      "Choose relative vs absolute URLs"
    ],
    "whatIs": "```html\n<img src=\"photo.jpg\" alt=\"Sunset over mountains\" width=\"400\">\n\n<figure>\n  <img src=\"chart.png\" alt=\"Sales grew 40% in Q4\">\n  <figcaption>Q4 2025 sales chart</figcaption>\n</figure>\n```\n\n**alt** is required for accessibility. Empty alt=\"\" for decorative images only.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Images & Figure affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<img src=\"https://picsum.photos/400/200\" alt=\"Random landscape\" width=\"400\" loading=\"lazy\">\n<figure>\n  <img src=\"avatar.jpg\" alt=\"Jane Developer portrait\">\n  <figcaption>Jane — Full-stack developer</figcaption>\n</figure>\n\n<img src=\"https://picsum.photos/350/200\" alt=\"Scenic landscape photograph\" width=\"350\">\n<figure>\n  <img src=\"https://picsum.photos/200/200\" alt=\"Portrait placeholder\" width=\"200\">\n  <figcaption>Photo caption here</figcaption>\n</figure>\n\nimg { border-radius: 8px; margin: 0.5rem 0; display: block; }\nfigcaption { font-size: 0.875rem; color: #64748b; margin-top: 0.25rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Images & Figure in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Images & Figure** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Images & Figure when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<img src=\"https://picsum.photos/400/200\" alt=\"Random landscape\" width=\"400\" loading=\"lazy\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<figure>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<img src=\"avatar.jpg\" alt=\"Jane Developer portrait\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<figcaption>Jane — Full-stack developer</figcaption>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n</figure>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<img src=\"https://picsum.photos/400/200\" alt=\"Random landscape\" width=\"400\" loading=\"lazy\">\n<figure>\n  <img src=\"avatar.jpg\" alt=\"Jane Developer portrait\">\n  <figcaption>Jane — Full-stack developer</figcaption>\n</figure>\n```",
    "realWorld": "Amazon has 10+ images per product with descriptive alt. Instagram feed is images in linked cards.",
    "commonMistakes": "1. **Skipping the example** — reading about Images & Figure without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Images & Figure connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Images & Figure**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "alt is for…",
        "options": [
          "CSS width",
          "Accessibility description",
          "Link URL",
          "Font"
        ],
        "answer": 1
      },
      {
        "question": "figcaption goes inside…",
        "options": [
          "<nav>",
          "<figure>",
          "<head>",
          "<table>"
        ],
        "answer": 1
      },
      {
        "question": "loading='lazy' helps…",
        "options": [
          "SEO titles",
          "Defer off-screen image load",
          "Forms",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Images & Figure?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Images & Figure?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "lists": {
    "estimatedMinutes": 28,
    "summary": "Unordered bullets, ordered numbers, description lists, and nested lists — nav menus and structured content.",
    "objectives": [
      "Create ul and ol lists",
      "Build description lists with dl/dt/dd",
      "Nest lists correctly",
      "Use lists for navigation"
    ],
    "whatIs": "**Lists (ul, ol, dl)** is a core topic in HTML markup and document structure. Unordered bullets, ordered numbers, description lists, and nested lists — nav menus and structured content.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Lists (ul, ol, dl) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<ul><li>HTML</li><li>CSS</li></ul>\n<ol><li>Preheat oven</li><li>Mix batter</li></ol>\n<dl>\n  <dt>HTML</dt><dd>HyperText Markup Language</dd>\n  <dt>CSS</dt><dd>Cascading Style Sheets</dd>\n</dl>\n\n<h2>Skills</h2>\n<ul><li>HTML</li><li>CSS</li><li>JS</li></ul>\n<h2>Steps</h2>\n<ol><li>Learn HTML</li><li>Learn CSS</li></ol>\n<h2>Glossary</h2>\n<dl><dt>DOM</dt><dd>Document Object Model</dd></dl>\n\nul li::marker { color: #3b82f6; }\ndl dt { font-weight: bold; }\ndl dd { margin-left: 0; color: #64748b; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Lists (ul, ol, dl) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Lists (ul, ol, dl)** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Lists (ul, ol, dl) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<ul><li>HTML</li><li>CSS</li></ul>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<ol><li>Preheat oven</li><li>Mix batter</li></ol>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<dl>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<dt>HTML</dt><dd>HyperText Markup Language</dd>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<dt>CSS</dt><dd>Cascading Style Sheets</dd>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<ul><li>HTML</li><li>CSS</li></ul>\n<ol><li>Preheat oven</li><li>Mix batter</li></ol>\n<dl>\n  <dt>HTML</dt><dd>HyperText Markup Language</dd>\n  <dt>CSS</dt><dd>Cascading Style Sheets</dd>\n</dl>\n```",
    "realWorld": "Google results are ordered lists. Wikipedia TOC is nested ul. Footer columns use ul/li.",
    "commonMistakes": "1. **Skipping the example** — reading about Lists (ul, ol, dl) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Lists (ul, ol, dl) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Lists (ul, ol, dl)**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "ul shows…",
        "options": [
          "Numbers",
          "Bullets",
          "Table rows",
          "Forms"
        ],
        "answer": 1
      },
      {
        "question": "dl uses…",
        "options": [
          "li only",
          "dt and dd",
          "th and td",
          "h1 and p"
        ],
        "answer": 1
      },
      {
        "question": "Recipe steps need…",
        "options": [
          "<ul>",
          "<ol>",
          "<table>",
          "<iframe>"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Lists (ul, ol, dl)?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Lists (ul, ol, dl)?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "tables": {
    "estimatedMinutes": 28,
    "summary": "Display tabular data with table, thead, tbody, th, td — pricing, schedules, and comparisons.",
    "objectives": [
      "Build semantic data tables",
      "Use th for headers",
      "Group with thead/tbody",
      "Know when NOT to use tables"
    ],
    "whatIs": "**Tables** is a core topic in HTML markup and document structure. Display tabular data with table, thead, tbody, th, td — pricing, schedules, and comparisons.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Tables affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<table>\n  <caption>Team Members</caption>\n  <thead><tr><th scope=\"col\">Name</th><th scope=\"col\">Role</th></tr></thead>\n  <tbody><tr><td>Alice</td><td>Dev</td></tr></tbody>\n</table>\n\n<table>\n  <thead><tr><th>Name</th><th>Role</th><th>City</th></tr></thead>\n  <tbody>\n    <tr><td>Alice</td><td>Designer</td><td>London</td></tr>\n    <tr><td>Bob</td><td>Developer</td><td>Paris</td></tr>\n  </tbody>\n</table>\n\ntable { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #ccc; padding: 0.75rem; }\nth { background: #f1f5f9; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Tables in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Tables** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Tables when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<table>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<caption>Team Members</caption>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<thead><tr><th scope=\"col\">Name</th><th scope=\"col\">Role</th></tr></thead>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<tbody><tr><td>Alice</td><td>Dev</td></tr></tbody>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n</table>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<table>\n  <caption>Team Members</caption>\n  <thead><tr><th scope=\"col\">Name</th><th scope=\"col\">Role</th></tr></thead>\n  <tbody><tr><td>Alice</td><td>Dev</td></tr></tbody>\n</table>\n```",
    "realWorld": "Airline schedules, Stripe pricing, Wikipedia data tables.",
    "commonMistakes": "1. **Skipping the example** — reading about Tables without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Tables connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Tables**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "th is for…",
        "options": [
          "Data",
          "Headers",
          "Footer only",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "Tables should NOT…",
        "options": [
          "Show pricing",
          "Layout entire page",
          "Show scores",
          "Show schedules"
        ],
        "answer": 1
      },
      {
        "question": "Rows use…",
        "options": [
          "<tr>",
          "<td>",
          "<th>",
          "<table>"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Tables?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Tables?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "forms-inputs": {
    "estimatedMinutes": 34,
    "summary": "Collect user data — text, email, password, checkbox, radio, select, textarea, and submit.",
    "objectives": [
      "Build forms with labels",
      "Use correct input types",
      "Pair label for/id",
      "Add required fields"
    ],
    "whatIs": "**Forms & Inputs** is a core topic in HTML markup and document structure. Collect user data — text, email, password, checkbox, radio, select, textarea, and submit.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Forms & Inputs affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<label for=\"pass\">Password:</label>\n<input type=\"password\" id=\"pass\" name=\"password\" required minlength=\"8\">\n<label><input type=\"checkbox\" name=\"agree\"> I agree</label>\n\ndocument.querySelector('form').addEventListener('submit', e => { e.preventDefault(); alert('Submitted (demo)'); });\n\n<form>\n  <div><label for=\"name\">Name:</label><br><input type=\"text\" id=\"name\" required></div>\n  <div><label for=\"email\">Email:</label><br><input type=\"email\" id=\"email\" required></div>\n  <div><label for=\"pass\">Password:</label><br><input type=\"password\" id=\"pass\" required></div>\n  <button type=\"submit\">Sign Up</button>\n</form>\n\nform { max-width: 320px; font-family: system-ui; }\ninput { width: 100%; padding: 0.5rem; margin: 0.5rem 0 1rem; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }\nbutton { background: #2563eb; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 4px; cursor: pointer; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Forms & Inputs in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Forms & Inputs** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Forms & Inputs when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<label for=\"pass\">Password:</label>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<input type=\"password\" id=\"pass\" name=\"password\" required minlength=\"8\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<label><input type=\"checkbox\" name=\"agree\"> I agree</label>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ndocument.querySelector('form').addEventListener('submit', e => { e.preventDefault(); alert('Submitted (demo)'); });\n```\n\nIt attaches an event handler. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<form>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<label for=\"pass\">Password:</label>\n<input type=\"password\" id=\"pass\" name=\"password\" required minlength=\"8\">\n<label><input type=\"checkbox\" name=\"agree\"> I agree</label>\n```",
    "realWorld": "Gmail login, Amazon checkout — HTML forms underneath React.",
    "commonMistakes": "1. **Skipping the example** — reading about Forms & Inputs without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Forms & Inputs connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Forms & Inputs**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "label for='x' matches input…",
        "options": [
          "class",
          "id",
          "type",
          "style"
        ],
        "answer": 1
      },
      {
        "question": "type='email' gives…",
        "options": [
          "Free validation",
          "Video",
          "CSS",
          "SQL"
        ],
        "answer": 0
      },
      {
        "question": "Submit button type…",
        "options": [
          "button",
          "submit",
          "reset",
          "hidden"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Forms & Inputs?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Forms & Inputs?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "form-validation": {
    "estimatedMinutes": 31,
    "summary": "Native browser validation — required, minlength, pattern, type=email — before JavaScript.",
    "objectives": [
      "Use required and minlength",
      "Validate with pattern regex",
      "Show validation states",
      "Know when to add JS validation"
    ],
    "whatIs": "**HTML Form Validation** is a core topic in HTML markup and document structure. Native browser validation — required, minlength, pattern, type=email — before JavaScript.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. HTML Form Validation affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n<input type=\"number\" min=\"1\" max=\"100\" step=\"1\">\n\n<form>\n  <label>Username (letters only, 3+ chars):</label>\n  <input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n  <label>Age (1-120):</label>\n  <input type=\"number\" min=\"1\" max=\"120\">\n  <button type=\"submit\">Validate</button>\n</form>\n\ninput { display: block; margin: 0.5rem 0 1rem; padding: 0.5rem; border: 2px solid #ccc; border-radius: 4px; }\ninput:invalid { border-color: #ef4444; }\ninput:valid { border-color: #22c55e; }\nbutton { padding: 0.5rem 1rem; background: #2563eb; color: white; border: none; border-radius: 4px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTML Form Validation in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTML Form Validation** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTML Form Validation when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<input type=\"number\" min=\"1\" max=\"100\" step=\"1\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<form>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<label>Username (letters only, 3+ chars):</label>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<input type=\"text\" required minlength=\"3\" pattern=\"[A-Za-z]+\" title=\"Letters only\">\n<input type=\"number\" min=\"1\" max=\"100\" step=\"1\">\n```",
    "realWorld": "MDN forms guide. Most SPAs still use required on inputs before JS frameworks take over.",
    "commonMistakes": "1. **Skipping the example** — reading about HTML Form Validation without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTML Form Validation connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTML Form Validation**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "required prevents…",
        "options": [
          "CSS",
          "Empty submission",
          "Images",
          "Links"
        ],
        "answer": 1
      },
      {
        "question": "type='email' validates…",
        "options": [
          "Image size",
          "Email format",
          "Password strength",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "pattern uses…",
        "options": [
          "JSON",
          "Regular expression",
          "CSS",
          "HTML entities"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of HTML Form Validation?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTML Form Validation?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "semantic-html": {
    "estimatedMinutes": 31,
    "summary": "header, nav, main, article, section, aside, footer — meaningful structure instead of div soup.",
    "objectives": [
      "Use landmark regions",
      "Replace generic divs",
      "Improve SEO and a11y",
      "Add skip navigation link"
    ],
    "whatIs": "Semantic tags describe **meaning**:\n- `<header>` — intro / logo bar\n- `<nav>` — navigation\n- `<main>` — primary content (one per page)\n- `<article>` — self-contained content\n- `<section>` — thematic group\n- `<aside>` — sidebar\n- `<footer>` — footer info\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Semantic HTML affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<header><h1>Blog</h1><nav><a href=\"/\">Home</a></nav></header>\n<main id=\"main\">\n  <article><h2>Post Title</h2><p>Content...</p></article>\n</main>\n<footer><p>&copy; 2025</p></footer>\n\n<a href='#main' class='skip'>Skip to content</a>\n<header><h1>My Blog</h1><nav><a href='#'>Home</a> | <a href='#'>About</a></nav></header>\n<main id='main'><article><h2>First Post</h2><p>Semantic HTML content.</p></article></main>\n<footer><p>&copy; 2025</p></footer>\n\n.skip { position: absolute; left: -9999px; }\n.skip:focus { left: 1rem; top: 1rem; background: #2563eb; color: white; padding: 0.5rem; }\nheader, footer { background: #1e293b; color: white; padding: 1rem 2rem; }\nnav a { color: #93c5fd; margin-right: 1rem; }\nmain { max-width: 700px; margin: 2rem auto; padding: 0 1rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Semantic HTML in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Semantic HTML** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Semantic HTML when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<header><h1>Blog</h1><nav><a href=\"/\">Home</a></nav></header>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<main id=\"main\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<article><h2>Post Title</h2><p>Content...</p></article>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</main>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<footer><p>&copy; 2025</p></footer>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<header><h1>Blog</h1><nav><a href=\"/\">Home</a></nav></header>\n<main id=\"main\">\n  <article><h2>Post Title</h2><p>Content...</p></article>\n</main>\n<footer><p>&copy; 2025</p></footer>\n```",
    "realWorld": "MDN, GitHub, NYT use landmarks. Lighthouse checks for main and headings.",
    "commonMistakes": "1. **Skipping the example** — reading about Semantic HTML without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Semantic HTML connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Semantic HTML**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "<main> appears…",
        "options": [
          "Many times",
          "Once per page",
          "In footer",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "<nav> is for…",
        "options": [
          "Any div",
          "Navigation links",
          "Images",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Semantic HTML helps…",
        "options": [
          "npm only",
          "Screen readers and SEO",
          "Git",
          "Docker"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Semantic HTML?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Semantic HTML?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "div-span-display": {
    "estimatedMinutes": 28,
    "summary": "div and span are generic containers — block vs inline display affects layout. Use semantic tags when possible.",
    "objectives": [
      "Distinguish block and inline elements",
      "Use div for block grouping",
      "Use span for inline styling hooks",
      "Prefer semantic tags over div"
    ],
    "whatIs": "**Block** (div, p, h1): starts new line, full width\n**Inline** (span, a, strong): flows in text line\n\n```html\n<div class=\"card\">\n  <p>Text with <span class=\"highlight\">highlighted</span> word.</p>\n</div>\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. div, span & Block vs Inline affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<article>\n  <h2>Title</h2>\n  <p>Price: <span class=\"price\">$29</span></p>\n</article>\n\n<div class=\"card\">\n  <h2>Product</h2>\n  <p>Only <span class=\"highlight\">2 left</span> in stock!</p>\n</div>\n\n.card { border: 1px solid #e2e8f0; padding: 1.5rem; border-radius: 8px; max-width: 300px; font-family: system-ui; }\n.highlight { color: #ef4444; font-weight: bold; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain div, span & Block vs Inline in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**div, span & Block vs Inline** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for div, span & Block vs Inline when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<article>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<h2>Title</h2>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<p>Price: <span class=\"price\">$29</span></p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</article>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<div class=\"card\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<article>\n  <h2>Title</h2>\n  <p>Price: <span class=\"price\">$29</span></p>\n</article>\n```",
    "realWorld": "React components often return div wrappers. CSS frameworks use .container divs.",
    "commonMistakes": "1. **Skipping the example** — reading about div, span & Block vs Inline without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — div, span & Block vs Inline connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **div, span & Block vs Inline**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "div is…",
        "options": [
          "Inline only",
          "Block container",
          "Image tag",
          "Form"
        ],
        "answer": 1
      },
      {
        "question": "span is for…",
        "options": [
          "Page layout",
          "Inline text grouping",
          "Tables",
          "Lists"
        ],
        "answer": 1
      },
      {
        "question": "p inside p is…",
        "options": [
          "Valid",
          "Invalid HTML",
          "Required",
          "Semantic"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of div, span & Block vs Inline?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn div, span & Block vs Inline?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "attributes-class-id": {
    "estimatedMinutes": 28,
    "summary": "Global attributes — class, id, title, lang, hidden — hook CSS, JS, and accessibility.",
    "objectives": [
      "Use class for reusable hooks",
      "Use id for unique anchors",
      "Apply title tooltips",
      "Follow case sensitivity rules"
    ],
    "whatIs": "| Attribute | Purpose |\n|-----------|---------|\n| `class` | Reusable identifier (many per page) |\n| `id` | Unique identifier (one per page) |\n| `title` | Tooltip text |\n| `lang` | Language on html element |\n| `hidden` | Hide element |\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Attributes, class & id affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<button class=\"btn btn--primary\" id=\"submit-btn\" title=\"Save changes\">Save</button>\n<section id=\"pricing\">...</section>\n\n<button class=\"btn\" id=\"save\">Save</button>\n<button class=\"btn\">Cancel</button>\n<p><a href=\"#info\">Jump to info</a></p>\n<p id=\"info\">Target section with id=\"info\"</p>\n\n.btn { padding: 0.5rem 1rem; margin: 0.25rem; border: 1px solid #2563eb; background: white; color: #2563eb; border-radius: 4px; cursor: pointer; }\n#save { background: #2563eb; color: white; }\n#info { margin-top: 3rem; padding: 1rem; background: #f1f5f9; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Attributes, class & id in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Attributes, class & id** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Attributes, class & id when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<button class=\"btn btn--primary\" id=\"submit-btn\" title=\"Save changes\">Save</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<section id=\"pricing\">...</section>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<button class=\"btn\" id=\"save\">Save</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<button class=\"btn\">Cancel</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<p><a href=\"#info\">Jump to info</a></p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<button class=\"btn btn--primary\" id=\"submit-btn\" title=\"Save changes\">Save</button>\n<section id=\"pricing\">...</section>\n```",
    "realWorld": "Every CSS framework uses classes. Skip links target #main id.",
    "commonMistakes": "1. **Skipping the example** — reading about Attributes, class & id without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Attributes, class & id connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Attributes, class & id**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "class can appear…",
        "options": [
          "Once per page only",
          "On many elements",
          "Only on div",
          "In CSS file"
        ],
        "answer": 1
      },
      {
        "question": "id must be…",
        "options": [
          "Repeated",
          "Unique per page",
          "In footer only",
          "Uppercase"
        ],
        "answer": 1
      },
      {
        "question": "#pricing in CSS targets…",
        "options": [
          "class",
          "id",
          "tag",
          "attribute"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Attributes, class & id?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Attributes, class & id?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "data-attributes": {
    "estimatedMinutes": 28,
    "summary": "Store custom data in HTML with data-* attributes — safe hooks for JavaScript without breaking validation.",
    "objectives": [
      "Use data-* attributes",
      "Read values with dataset API",
      "Store config in markup",
      "Keep separation of concerns"
    ],
    "whatIs": "```html\n<button data-action=\"delete\" data-id=\"42\">Delete</button>\n<div data-user='{\"name\":\"Alice\"}'>...</div>\n```\n\n```javascript\nbtn.dataset.action // \"delete\"\nbtn.dataset.id     // \"42\" (always string)\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Data Attributes affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<ul>\n  <li data-priority=\"high\">Fix login bug</li>\n  <li data-priority=\"low\">Update readme</li>\n</ul>\n\ndocument.querySelector('.btn').onclick = function() {\n  let n = parseInt(this.dataset.count) + 1;\n  this.dataset.count = n;\n  this.querySelector('span').textContent = n;\n};\n\n<button class=\"btn\" data-count=\"0\">Clicked: <span>0</span></button>\n\n.btn { padding: 0.75rem 1.5rem; font-size: 1rem; cursor: pointer; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Data Attributes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Data Attributes** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Data Attributes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<ul>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<li data-priority=\"high\">Fix login bug</li>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<li data-priority=\"low\">Update readme</li>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</ul>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ndocument.querySelector('.btn').onclick = function() {\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<ul>\n  <li data-priority=\"high\">Fix login bug</li>\n  <li data-priority=\"low\">Update readme</li>\n</ul>\n```",
    "realWorld": "Bootstrap data-bs-toggle. Testing libraries use data-testid. Chart libraries read data-values.",
    "commonMistakes": "1. **Skipping the example** — reading about Data Attributes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Data Attributes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Data Attributes**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "data-user-id becomes dataset…",
        "options": [
          "user-id",
          "userId",
          "userdata",
          "UserId"
        ],
        "answer": 1
      },
      {
        "question": "data-* attributes are…",
        "options": [
          "Invalid HTML",
          "Valid custom attributes",
          "CSS only",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "dataset values are…",
        "options": [
          "Always numbers",
          "Strings",
          "Booleans only",
          "Objects"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Data Attributes?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Data Attributes?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "linking-css": {
    "estimatedMinutes": 28,
    "summary": "Connect stylesheets — inline style attribute, internal <style>, and external <link> — per roadmap.sh.",
    "objectives": [
      "Link external CSS files",
      "Write internal style blocks",
      "Know when to use each method",
      "Load CSS in correct order"
    ],
    "whatIs": "Three ways ([roadmap.sh/css](https://roadmap.sh/css) mirrors this):\n\n1. **Inline**: `style=\"color: red\"` on element\n2. **Internal**: `<style>` in `<head>`\n3. **External**: `<link rel=\"stylesheet\" href=\"styles.css\">`\n\nExternal is standard for production sites.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Linking CSS in HTML affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<head>\n  <link rel=\"stylesheet\" href=\"main.css\">\n  <style>.page-title { font-size: 2rem; }</style>\n</head>\n<body>\n  <h1 class=\"page-title\" style=\"color: crimson;\">Title</h1>\n</body>\n\n<h1 class=\"title\">Styled via CSS panel</h1>\n<p class=\"subtitle\">Like an external stylesheet</p>\n\nh1.title { color: #2563eb; font-family: system-ui; }\n.subtitle { color: #64748b; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Linking CSS in HTML in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Linking CSS in HTML** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Linking CSS in HTML when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<link rel=\"stylesheet\" href=\"main.css\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<style>.page-title { font-size: 2rem; }</style>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<body>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<head>\n  <link rel=\"stylesheet\" href=\"main.css\">\n  <style>.page-title { font-size: 2rem; }</style>\n</head>\n<body>\n  <h1 class=\"page-title\" style=\"color: crimson;\">Title</h1>\n</body>\n```",
    "realWorld": "Every professional site uses external CSS. React imports .css files bundled by webpack.",
    "commonMistakes": "1. **Skipping the example** — reading about Linking CSS in HTML without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Linking CSS in HTML connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Linking CSS in HTML**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Best for large sites…",
        "options": [
          "Inline only",
          "External .css",
          "No CSS",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "link rel value…",
        "options": [
          "script",
          "stylesheet",
          "icon",
          "form"
        ],
        "answer": 1
      },
      {
        "question": "Internal CSS uses…",
        "options": [
          "<style> in head",
          "<css> tag",
          "href",
          "src"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Linking CSS in HTML?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Linking CSS in HTML?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "audio-video": {
    "estimatedMinutes": 28,
    "summary": "Embed media with video and audio tags — controls, source, poster, and accessibility.",
    "objectives": [
      "Embed video with controls",
      "Use multiple source formats",
      "Add audio elements",
      "Provide fallback content"
    ],
    "whatIs": "```html\n<video controls width=\"400\" poster=\"thumb.jpg\">\n  <source src=\"movie.mp4\" type=\"video/mp4\">\n  <source src=\"movie.webm\" type=\"video/webm\">\n  <p>Your browser cannot play video.</p>\n</video>\n\n<audio controls src=\"podcast.mp3\"></audio>\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Audio & Video affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<video controls width=\"320\">\n  <source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n</video>\n\n<video controls width=\"320\" poster=\"https://picsum.photos/320/180\">\n  <source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n  <p>Video not supported.</p>\n</video>\n<audio controls src=\"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3\"></audio>\n\nvideo, audio { display: block; margin: 1rem 0; border-radius: 8px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Audio & Video in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Audio & Video** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Audio & Video when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<video controls width=\"320\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</video>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<video controls width=\"320\" poster=\"https://picsum.photos/320/180\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<video controls width=\"320\">\n  <source src=\"https://www.w3schools.com/html/mov_bbb.mp4\" type=\"video/mp4\">\n</video>\n```",
    "realWorld": "Coursera, Spotify web player, news sites with embedded clips.",
    "commonMistakes": "1. **Skipping the example** — reading about Audio & Video without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Audio & Video connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Audio & Video**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "controls attribute adds…",
        "options": [
          "CSS",
          "Playback UI",
          "SQL",
          "Forms"
        ],
        "answer": 1
      },
      {
        "question": "source tag specifies…",
        "options": [
          "Font",
          "Media file format",
          "Page title",
          "Color"
        ],
        "answer": 1
      },
      {
        "question": "track kind=captions adds…",
        "options": [
          "Background",
          "Subtitles",
          "Links",
          "Tables"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Audio & Video?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Audio & Video?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "iframes": {
    "estimatedMinutes": 28,
    "summary": "Embed external content — YouTube, maps, CodePen — with iframe. Always set title for accessibility.",
    "objectives": [
      "Embed iframe content",
      "Set title and sandbox attributes",
      "Understand security implications",
      "Use responsive iframe wrappers"
    ],
    "whatIs": "**Iframes** is a core topic in HTML markup and document structure. Embed external content — YouTube, maps, CodePen — with iframe. Always set title for accessibility.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Iframes affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<div class=\"video-wrap\">\n  <iframe src=\"...\" title=\"Demo embed\"></iframe>\n</div>\n\n<iframe src=\"https://www.openstreetmap.org/export/embed.html\" title=\"OpenStreetMap embed\" width=\"100%\" height=\"300\" style=\"border:1px solid #ccc;border-radius:8px;\"></iframe>\n\nbody { font-family: system-ui; padding: 1rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Iframes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Iframes** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Iframes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<div class=\"video-wrap\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<iframe src=\"...\" title=\"Demo embed\"></iframe>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<iframe src=\"https://www.openstreetmap.org/export/embed.html\" title=\"OpenStreetMap embed\" width=\"100%\" height=\"300\" style=\"border:1px solid #ccc;border-radius:8px;\"></iframe>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nbody { font-family: system-ui; padding: 1rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<div class=\"video-wrap\">\n  <iframe src=\"...\" title=\"Demo embed\"></iframe>\n</div>\n```",
    "realWorld": "YouTube embeds on blogs. Figma embeds. reCAPTCHA uses iframes.",
    "commonMistakes": "1. **Skipping the example** — reading about Iframes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Iframes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Iframes**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "iframe title is for…",
        "options": [
          "SEO only",
          "Screen reader accessibility",
          "CSS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "iframe embeds…",
        "options": [
          "Database",
          "External document",
          "CSS file",
          "Git repo"
        ],
        "answer": 1
      },
      {
        "question": "sandbox attribute…",
        "options": [
          "Adds colors",
          "Restricts iframe capabilities",
          "Removes border",
          "Adds video"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Iframes?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Iframes?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "accessibility": {
    "estimatedMinutes": 32,
    "summary": "Semantic HTML first, then ARIA — labels, roles, aria-label, aria-hidden, keyboard navigation.",
    "objectives": [
      "Use semantic HTML before ARIA",
      "Apply aria-label and aria-describedby",
      "Hide decorative icons from screen readers",
      "Test with keyboard only"
    ],
    "whatIs": "**Accessibility** = usable by everyone including screen reader and keyboard users.\n\n```html\n<button aria-label=\"Close dialog\">×</button>\n<span aria-hidden=\"true\">🔍</span>\n<input aria-describedby=\"err\" aria-invalid=\"true\">\n<p id=\"err\">Email is required</p>\n```\n\n**First rule**: use native HTML (button, label, nav) before adding ARIA.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Accessibility (ARIA & a11y) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<button aria-label=\"Search\">\n  <span aria-hidden=\"true\">🔍</span>\n</button>\n\n<button aria-label=\"Search site\"><span aria-hidden=\"true\">🔍</span></button>\n<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"hint\" required>\n<p id=\"hint\">We never share your email.</p>\n\nbutton { font-size: 1.5rem; padding: 0.5rem; cursor: pointer; }\ninput { display: block; margin: 0.5rem 0; padding: 0.5rem; }\n#hint { font-size: 0.875rem; color: #64748b; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Accessibility (ARIA & a11y) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Accessibility (ARIA & a11y)** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Accessibility (ARIA & a11y) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<button aria-label=\"Search\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<span aria-hidden=\"true\">🔍</span>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<button aria-label=\"Search site\"><span aria-hidden=\"true\">🔍</span></button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<label for=\"email\">Email</label>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<button aria-label=\"Search\">\n  <span aria-hidden=\"true\">🔍</span>\n</button>\n```",
    "realWorld": "WCAG required for government and enterprise. Lighthouse accessibility audit in Chrome.",
    "commonMistakes": "1. **Skipping the example** — reading about Accessibility (ARIA & a11y) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Accessibility (ARIA & a11y) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Accessibility (ARIA & a11y)**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "First a11y step…",
        "options": [
          "Add ARIA everywhere",
          "Use semantic HTML",
          "Remove CSS",
          "Use tables"
        ],
        "answer": 1
      },
      {
        "question": "aria-hidden='true'…",
        "options": [
          "Shows to all",
          "Hides from assistive tech",
          "Deletes element",
          "Adds link"
        ],
        "answer": 1
      },
      {
        "question": "Icon-only buttons need…",
        "options": [
          "Nothing",
          "aria-label or visible text",
          "iframe",
          "table"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Accessibility (ARIA & a11y)?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Accessibility (ARIA & a11y)?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "meta-seo": {
    "estimatedMinutes": 30,
    "summary": "Title, meta description, Open Graph, canonical — how HTML head affects search and social sharing.",
    "objectives": [
      "Write unique title and description",
      "Use Open Graph tags",
      "Understand heading structure for SEO",
      "Avoid keyword stuffing"
    ],
    "whatIs": "Key SEO tags in `<head>`:\n```html\n<title>Learn HTML — DevLearn</title>\n<meta name=\"description\" content=\"Step-by-step HTML tutorials\">\n<meta property=\"og:title\" content=\"Learn HTML\">\n<meta property=\"og:image\" content=\"https://example.com/og.jpg\">\n<link rel=\"canonical\" href=\"https://example.com/html\">\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Meta Tags & SEO Basics affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<head>\n  <title>HTML Forms Tutorial | DevLearn</title>\n  <meta name=\"description\" content=\"Master HTML forms, inputs, and validation.\">\n  <meta property=\"og:title\" content=\"HTML Forms Tutorial\">\n</head>\n\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio | Jane Dev</title>\n  <meta name=\"description\" content=\"Jane Dev — frontend developer portfolio\">\n  <meta property=\"og:title\" content=\"Jane Dev Portfolio\">\n</head>\n<body><h1>Jane Developer</h1><p>Portfolio homepage</p></body>\n</html>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Meta Tags & SEO Basics in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Meta Tags & SEO Basics** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Meta Tags & SEO Basics when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<title>HTML Forms Tutorial | DevLearn</title>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<meta name=\"description\" content=\"Master HTML forms, inputs, and validation.\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<meta property=\"og:title\" content=\"HTML Forms Tutorial\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n</head>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<head>\n  <title>HTML Forms Tutorial | DevLearn</title>\n  <meta name=\"description\" content=\"Master HTML forms, inputs, and validation.\">\n  <meta property=\"og:title\" content=\"HTML Forms Tutorial\">\n</head>\n```",
    "realWorld": "Every marketing page A/B tests titles. Next.js Metadata API generates these tags.",
    "commonMistakes": "1. **Skipping the example** — reading about Meta Tags & SEO Basics without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Meta Tags & SEO Basics connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Meta Tags & SEO Basics**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Meta description appears in…",
        "options": [
          "Browser tab",
          "Search result snippet",
          "Footer",
          "Console"
        ],
        "answer": 1
      },
      {
        "question": "og: tags are for…",
        "options": [
          "Print CSS",
          "Social sharing previews",
          "Forms",
          "Tables"
        ],
        "answer": 1
      },
      {
        "question": "Multiple h1 tags…",
        "options": [
          "Best for SEO",
          "Confuse outline/SEO",
          "Required",
          "Replace title"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Meta Tags & SEO Basics?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Meta Tags & SEO Basics?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "comments-entities": {
    "estimatedMinutes": 28,
    "summary": "<!-- comments --> for dev notes. Entities like &lt; &amp; &copy; for special characters.",
    "objectives": [
      "Write HTML comments",
      "Use common entities",
      "Display < and > in text",
      "Know when comments hurt production"
    ],
    "whatIs": "**Comments**: `<!-- not shown in browser -->`\n\n**Entities**:\n| Entity | Character |\n|--------|-----------|\n| `&lt;` | < |\n| `&gt;` | > |\n| `&amp;` | & |\n| `&copy;` | © |\n| `&nbsp;` | non-breaking space |\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Comments & HTML Entities affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<!-- Main navigation -->\n<nav>...</nav>\n<p>Copyright &copy; 2025. Use &lt;strong&gt; for bold.</p>\n\n<!-- This is a comment -->\n<h1>Entities</h1>\n<p>Copyright &copy; 2025 DevLearn</p>\n<p>To show a tag: &lt;p&gt;paragraph&lt;/p&gt;</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Comments & HTML Entities in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Comments & HTML Entities** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Comments & HTML Entities when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<!-- Main navigation -->\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<nav>...</nav>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<p>Copyright &copy; 2025. Use &lt;strong&gt; for bold.</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<!-- This is a comment -->\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<h1>Entities</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<!-- Main navigation -->\n<nav>...</nav>\n<p>Copyright &copy; 2025. Use &lt;strong&gt; for bold.</p>\n```",
    "realWorld": "WordPress themes use comment markers. Legal footers use &copy;.",
    "commonMistakes": "1. **Skipping the example** — reading about Comments & HTML Entities without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Comments & HTML Entities connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Comments & HTML Entities**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "&lt; displays…",
        "options": [
          ">",
          "<",
          "&",
          "/"
        ],
        "answer": 1
      },
      {
        "question": "Comments appear…",
        "options": [
          "On page",
          "In source only",
          "In CSS",
          "In URL"
        ],
        "answer": 1
      },
      {
        "question": "&copy; is…",
        "options": [
          "<",
          "©",
          ">",
          "Space"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Comments & HTML Entities?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Comments & HTML Entities?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "html5-apis": {
    "estimatedMinutes": 30,
    "summary": "localStorage, sessionStorage, geolocation, and other browser APIs accessed from JavaScript.",
    "objectives": [
      "Use localStorage for persistence",
      "Compare sessionStorage",
      "Know geolocation basics",
      "Understand API permission models"
    ],
    "whatIs": "HTML5 era added **browser APIs** (used via JavaScript):\n\n```javascript\nlocalStorage.setItem(\"theme\", \"dark\");\nlocalStorage.getItem(\"theme\");\n\nnavigator.geolocation.getCurrentPosition(pos => {\n  console.log(pos.coords.latitude);\n});\n```\n\n**localStorage** persists after browser close. **sessionStorage** clears on tab close.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. HTML5 Browser APIs Intro affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nlocalStorage.setItem(\"username\", \"Alice\");\nconst name = localStorage.getItem(\"username\");\n\nconst out = document.getElementById('out');\nconst saved = localStorage.getItem('username');\nif (saved) out.textContent = 'Saved: ' + saved;\ndocument.getElementById('save').onclick = () => {\n  const v = document.getElementById('name').value;\n  localStorage.setItem('username', v);\n  out.textContent = 'Saved: ' + v;\n};\n\n<input id=\"name\" placeholder=\"Enter name\">\n<button id=\"save\">Save</button>\n<p id=\"out\">No saved name</p>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTML5 Browser APIs Intro in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTML5 Browser APIs Intro** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTML5 Browser APIs Intro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nlocalStorage.setItem(\"username\", \"Alice\");\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst name = localStorage.getItem(\"username\");\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nconst out = document.getElementById('out');\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst saved = localStorage.getItem('username');\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nif (saved) out.textContent = 'Saved: ' + saved;\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nlocalStorage.setItem(\"username\", \"Alice\");\nconst name = localStorage.getItem(\"username\");\n```",
    "realWorld": "DevLearn saves progress in localStorage. Dark mode toggles use localStorage on many sites.",
    "commonMistakes": "1. **Skipping the example** — reading about HTML5 Browser APIs Intro without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTML5 Browser APIs Intro connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTML5 Browser APIs Intro**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "localStorage persists…",
        "options": [
          "Until tab close",
          "After browser restart",
          "Never",
          "1 second"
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
        "question": "Store objects with…",
        "options": [
          "SQL",
          "JSON.stringify",
          "HTML comments",
          "iframe"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of HTML5 Browser APIs Intro?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTML5 Browser APIs Intro?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "html-performance": {
    "estimatedMinutes": 28,
    "summary": "Faster pages — lazy loading, defer/async scripts, preload, semantic minimal DOM.",
    "objectives": [
      "Use loading=lazy on images",
      "Apply defer and async on scripts",
      "Preload critical resources",
      "Keep DOM lean"
    ],
    "whatIs": "```html\n<img src=\"big.jpg\" loading=\"lazy\" width=\"800\" height=\"600\">\n<link rel=\"preload\" href=\"font.woff2\" as=\"font\" crossorigin>\n<script src=\"app.js\" defer></script>\n<script src=\"analytics.js\" async></script>\n```\n\n**defer** — run after HTML parse. **async** — download parallel, run when ready.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. HTML Performance affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<img src=\"hero.jpg\" fetchpriority=\"high\" width=\"1200\" height=\"600\">\n<img src=\"footer.jpg\" loading=\"lazy\" width=\"400\" height=\"200\">\n\n<img src=\"https://picsum.photos/400/300\" loading=\"lazy\" width=\"400\" height=\"300\" alt=\"Lazy loaded\">\n<p>Image above uses loading=lazy</p>\n\nbody { font-family: system-ui; padding: 2rem; }\nimg { border-radius: 8px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTML Performance in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTML Performance** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTML Performance when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<img src=\"hero.jpg\" fetchpriority=\"high\" width=\"1200\" height=\"600\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<img src=\"footer.jpg\" loading=\"lazy\" width=\"400\" height=\"200\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<img src=\"https://picsum.photos/400/300\" loading=\"lazy\" width=\"400\" height=\"300\" alt=\"Lazy loaded\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<p>Image above uses loading=lazy</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nbody { font-family: system-ui; padding: 2rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<img src=\"hero.jpg\" fetchpriority=\"high\" width=\"1200\" height=\"600\">\n<img src=\"footer.jpg\" loading=\"lazy\" width=\"400\" height=\"200\">\n```",
    "realWorld": "Google PageSpeed recommendations. Next.js Image component automates lazy + sizing.",
    "commonMistakes": "1. **Skipping the example** — reading about HTML Performance without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTML Performance connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTML Performance**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "loading=lazy defers…",
        "options": [
          "CSS",
          "Off-screen image load",
          "Forms",
          "Links"
        ],
        "answer": 1
      },
      {
        "question": "defer scripts run…",
        "options": [
          "Before HTML",
          "After HTML parsed",
          "Never",
          "Only on mobile"
        ],
        "answer": 1
      },
      {
        "question": "width/height on img prevents…",
        "options": [
          "SQL errors",
          "Layout shift (CLS)",
          "Broken links",
          "Comments"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of HTML Performance?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTML Performance?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "microdata-schema": {
    "estimatedMinutes": 28,
    "summary": "Structured data for rich search results — JSON-LD and microdata for products, recipes, events.",
    "objectives": [
      "Understand structured data purpose",
      "Write JSON-LD script block",
      "Know schema.org types",
      "Validate with Google Rich Results"
    ],
    "whatIs": "```html\n<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"Learn HTML\",\n  \"provider\": { \"@type\": \"Organization\", \"name\": \"DevLearn\" }\n}\n</script>\n```\n\nHelps Google show rich snippets — stars, prices, course info.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Microdata & Schema.org affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Jane Dev\",\"jobTitle\":\"Developer\"}\n</script>\n\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Jane Developer\",\"jobTitle\":\"Frontend Developer\"}\n</script>\n<h1>Jane Developer</h1>\n<p>Frontend Developer — schema matches visible content</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Microdata & Schema.org in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Microdata & Schema.org** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Microdata & Schema.org when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<script type=\"application/ld+json\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Jane Dev\",\"jobTitle\":\"Developer\"}\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</script>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<script type=\"application/ld+json\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Jane Developer\",\"jobTitle\":\"Frontend Developer\"}\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"Person\",\"name\":\"Jane Dev\",\"jobTitle\":\"Developer\"}\n</script>\n```",
    "realWorld": "Amazon product pages, recipe blogs, event ticketing sites use schema markup.",
    "commonMistakes": "1. **Skipping the example** — reading about Microdata & Schema.org without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Microdata & Schema.org connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Microdata & Schema.org**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "JSON-LD goes in…",
        "options": [
          "<body> visible text",
          "<script> in head",
          "<footer> only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "schema.org helps…",
        "options": [
          "Database",
          "Search engine rich results",
          "Git",
          "Fonts"
        ],
        "answer": 1
      },
      {
        "question": "@type describes…",
        "options": [
          "CSS class",
          "Entity type",
          "Font",
          "Color"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Microdata & Schema.org?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Microdata & Schema.org?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "web-components": {
    "estimatedMinutes": 29,
    "summary": "Custom elements, Shadow DOM, and templates — native reusable components without React.",
    "objectives": [
      "Define a custom element",
      "Understand Shadow DOM encapsulation",
      "Know when to use Web Components",
      "See framework interop"
    ],
    "whatIs": "```javascript\nclass HelloWorld extends HTMLElement {\n  connectedCallback() {\n    this.innerHTML = '<p>Hello from <strong>Web Component</strong>!</p>';\n  }\n}\ncustomElements.define('hello-world', HelloWorld);\n```\n\n```html\n<hello-world></hello-world>\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Web Components Intro affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<greeting-card name=\"Alice\"></greeting-card>\n\nclass GreetingCard extends HTMLElement {\n  connectedCallback() {\n    this.innerHTML = '<p>👋 Hello from a <strong>Web Component</strong>!</p>';\n  }\n}\ncustomElements.define('greeting-card', GreetingCard);\n\n<greeting-card></greeting-card>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Web Components Intro in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Web Components Intro** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Web Components Intro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<greeting-card name=\"Alice\"></greeting-card>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nclass GreetingCard extends HTMLElement {\n```\n\nIt class or component definition. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nconnectedCallback() {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nthis.innerHTML = '<p>👋 Hello from a <strong>Web Component</strong>!</p>';\n```\n\nIt imports a dependency. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<greeting-card name=\"Alice\"></greeting-card>\n```",
    "realWorld": "YouTube player elements, GitHub include-fragment, Adobe Spectrum Web Components.",
    "commonMistakes": "1. **Skipping the example** — reading about Web Components Intro without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Web Components Intro connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Web Components Intro**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Custom element names need…",
        "options": [
          "Underscore",
          "A hyphen",
          "CamelCase only",
          "Numbers only"
        ],
        "answer": 1
      },
      {
        "question": "customElements.define registers…",
        "options": [
          "CSS",
          "New HTML tag",
          "SQL table",
          "npm package"
        ],
        "answer": 1
      },
      {
        "question": "Shadow DOM provides…",
        "options": [
          "Database",
          "Style encapsulation",
          "Git",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Web Components Intro?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Web Components Intro?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  },
  "html-email": {
    "estimatedMinutes": 28,
    "summary": "Email HTML is stuck in 1999 — tables for layout, inline CSS, no JavaScript.",
    "objectives": [
      "Know email HTML limitations",
      "Use table-based layouts",
      "Inline critical CSS",
      "Test across email clients"
    ],
    "whatIs": "Email clients strip `<style>` blocks and ignore modern CSS.\n\n**Rules**:\n- Table layout for columns\n- Inline `style=\"\"` on every element\n- No JavaScript, no external CSS\n- Simple fonts, absolute image URLs\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. HTML Email Basics affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<table width=\"100%\" style=\"background:#f4f4f4;\">\n  <tr><td style=\"padding:20px;background:#fff;\">\n    <h1 style=\"color:#333;\">Newsletter</h1>\n  </td></tr>\n</table>\n\n<table width=\"100%\" style=\"background:#f1f5f9;font-family:Arial,sans-serif;\">\n  <tr><td style=\"padding:24px;\">\n    <table width=\"600\" style=\"background:#fff;margin:0 auto;border-radius:8px;\">\n      <tr><td style=\"padding:32px;\">\n        <h1 style=\"color:#1e293b;margin:0 0 16px;\">Welcome!</h1>\n        <p style=\"color:#475569;line-height:1.6;\">This is email-safe HTML with inline styles.</p>\n      </td></tr>\n    </table>\n  </td></tr>\n</table>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTML Email Basics in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTML Email Basics** matters because real HTML markup and document structure work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser DOM.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTML Email Basics when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the html track.\n\nEdit HTML in the Live Demo and inspect the DOM tree in DevTools.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<table width=\"100%\" style=\"background:#f4f4f4;\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<tr><td style=\"padding:20px;background:#fff;\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<h1 style=\"color:#333;\">Newsletter</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n</td></tr>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n</table>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<table width=\"100%\" style=\"background:#f4f4f4;\">\n  <tr><td style=\"padding:20px;background:#fff;\">\n    <h1 style=\"color:#333;\">Newsletter</h1>\n  </td></tr>\n</table>\n```",
    "realWorld": "Stripe receipts, GitHub notification emails, Substack newsletters.",
    "commonMistakes": "1. **Skipping the example** — reading about HTML Email Basics without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTML Email Basics connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTML Email Basics**. Edit HTML in the Live Demo and inspect the DOM tree in DevTools. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Email layout typically uses…",
        "options": [
          "CSS Grid",
          "Tables",
          "JavaScript",
          "Web Components"
        ],
        "answer": 1
      },
      {
        "question": "Email clients ignore…",
        "options": [
          "Tables",
          "JavaScript",
          "Inline styles",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "CSS in email should be…",
        "options": [
          "External only",
          "Mostly inline",
          "In JS",
          "Removed"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of HTML Email Basics?",
        "options": [
          "CSS decoration only",
          "Core html knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTML Email Basics?",
        "options": [
          "Read + run examples + practice",
          "Memorize definitions only",
          "Skip demos",
          "Avoid experiments"
        ],
        "answer": 0
      }
    ]
  }
};
