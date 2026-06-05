/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const CSS_GENERATED = {
  "what-is-css": {
    "estimatedMinutes": 29,
    "summary": "CSS (Cascading Style Sheets) separates presentation from content — colors, layout, fonts, and responsive design for every website.",
    "objectives": [
      "Explain what CSS does vs HTML and JavaScript",
      "Understand separation of content and presentation",
      "Know the three ways to add CSS",
      "See a minimal stylesheet in action"
    ],
    "whatIs": "**CSS** styles how HTML looks. Per [roadmap.sh/css](https://roadmap.sh/css), CSS describes how elements are displayed — layout, colors, fonts, spacing.\n\n```\nHTML = structure (what's on the page)\nCSS  = presentation (how it looks)\nJS   = behavior (interactivity)\n```\n\nCSS uses **rules**: a **selector** targets elements, **properties** set styles.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. What is CSS? affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n/* Selector { property: value; } */\nbody {\n  font-family: system-ui, sans-serif;\n  color: #1e293b;\n  line-height: 1.6;\n}\nh1 {\n  color: #2563eb;\n  font-size: 2rem;\n}\n\n<h1>Hello CSS</h1>\n<p>CSS controls how this looks.</p>\n\nbody { font-family: system-ui; padding: 2rem; max-width: 600px; margin: 0 auto; }\nh1 { color: #2563eb; }\np { color: #475569; line-height: 1.7; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain What is CSS? in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "- **Separation of concerns** — change design without touching HTML\n- **Consistency** — one stylesheet styles 100 pages\n- **Responsive design** — adapt layout to phone, tablet, desktop\n- **Required skill** — every frontend job expects CSS",
    "whenToUse": "**Reach for What is CSS? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nbody {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfont-family: system-ui, sans-serif;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ncolor: #1e293b;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nline-height: 1.6;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n/* Selector { property: value; } */\nbody {\n  font-family: system-ui, sans-serif;\n  color: #1e293b;\n  line-height: 1.6;\n}\nh1 {\n  color: #2563eb;\n  font-size: 2rem;\n}\n```",
    "realWorld": "Every site from Stripe to Wikipedia uses CSS. This DevLearn app uses Tailwind CSS (utility classes that generate CSS).",
    "commonMistakes": "1. **Skipping the example** — reading about What is CSS? without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — What is CSS? connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **What is CSS?**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CSS stands for…",
        "options": [
          "Computer Style System",
          "Cascading Style Sheets",
          "Creative Syntax Sheets",
          "Content Structure Standard"
        ],
        "answer": 1
      },
      {
        "question": "CSS controls…",
        "options": [
          "Database queries",
          "Visual presentation",
          "Server routing",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "In frontend, CSS works with…",
        "options": [
          "HTML and JavaScript",
          "Only Python",
          "SQL only",
          "Docker only"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of What is CSS??",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn What is CSS??",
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
  "adding-css": {
    "estimatedMinutes": 32,
    "summary": "Three ways to apply CSS — inline, internal <style>, and external .css files. External is standard for real projects.",
    "objectives": [
      "Use inline, internal, and external CSS",
      "Link an external stylesheet",
      "Know which method to prefer",
      "Understand roadmap.sh's three CSS types"
    ],
    "whatIs": "[roadmap.sh/css](https://roadmap.sh/css) lists three CSS types:\n\n| Type | How | Best for |\n|------|-----|----------|\n| **Inline** | `style=\"color: red\"` on element | Quick one-off debug only |\n| **Internal** | `<style>` in `<head>` | Single-page demos |\n| **External** | `<link rel=\"stylesheet\" href=\"styles.css\">` | **Production sites** |\n\nExternal CSS lets you edit one file and update the entire site.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Adding CSS (Inline, Internal, External) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<!-- External (recommended) -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n\n<!-- Internal -->\n<style>\n  .card { padding: 1rem; border: 1px solid #ccc; }\n</style>\n\n<!-- Inline (avoid for layout) -->\n<p style=\"color: #2563eb;\">Highlighted</p>\n\n<p class=\"highlight\">Styled via external CSS panel</p>\n<p>Normal paragraph</p>\n\n.highlight { color: #059669; font-weight: bold; }\np { font-family: system-ui; padding: 0.5rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Adding CSS (Inline, Internal, External) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Adding CSS (Inline, Internal, External)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Adding CSS (Inline, Internal, External) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<!-- External (recommended) -->\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<link rel=\"stylesheet\" href=\"styles.css\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<!-- Internal -->\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<style>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n.card { padding: 1rem; border: 1px solid #ccc; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<!-- External (recommended) -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n\n<!-- Internal -->\n<style>\n  .card { padding: 1rem; border: 1px solid #ccc; }\n</style>\n\n<!-- Inline (avoid for layout) -->\n<p style=\"color: #2563eb;\">Highlighted</p>\n```",
    "realWorld": "React apps import './App.css'. Next.js uses global CSS + CSS modules. All are external stylesheets under the hood.",
    "commonMistakes": "1. **Skipping the example** — reading about Adding CSS (Inline, Internal, External) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Adding CSS (Inline, Internal, External) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Adding CSS (Inline, Internal, External)**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Best for large websites…",
        "options": [
          "Inline only",
          "External .css file",
          "No CSS",
          "Random styles"
        ],
        "answer": 1
      },
      {
        "question": "Internal CSS goes in…",
        "options": [
          "<body>",
          "<head> inside <style>",
          "<footer>",
          "<img>"
        ],
        "answer": 1
      },
      {
        "question": "Inline CSS uses…",
        "options": [
          "class attribute",
          "style attribute",
          "id only",
          "href"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Adding CSS (Inline, Internal, External)?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Adding CSS (Inline, Internal, External)?",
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
  "selectors-specificity": {
    "estimatedMinutes": 33,
    "summary": "Target HTML with element, class, ID, and combinator selectors — specificity decides which rule wins.",
    "objectives": [
      "Write element, class, and ID selectors",
      "Calculate basic specificity",
      "Use descendant and child combinators",
      "Avoid over-specific selectors"
    ],
    "whatIs": "**Selectors** find elements. **Specificity** picks the winner when rules conflict.\n\n```\np { }           /* element — specificity 0,0,1 */\n.btn { }        /* class  — 0,1,0 */\n#main { }       /* id     — 1,0,0 */\nul li a { }     /* descendant combinator */\n```\n\nInline `style=\"\"` beats everything except `!important`.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Selectors & Specificity affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\np { color: navy; }\n.highlight { color: orange; font-weight: bold; }\n#title { color: crimson; font-size: 2rem; }\nnav a { text-decoration: none; }\n\n<p>Normal</p>\n<p class=\"highlight\">Highlighted</p>\n<p id=\"title\">Unique title</p>\n\np { color: navy; }\n.highlight { color: orange; font-weight: bold; }\n#title { color: crimson; font-size: 1.5rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Selectors & Specificity in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Selectors & Specificity** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Selectors & Specificity when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\np { color: navy; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.highlight { color: orange; font-weight: bold; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n#title { color: crimson; font-size: 2rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nnav a { text-decoration: none; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<p>Normal</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\np { color: navy; }\n.highlight { color: orange; font-weight: bold; }\n#title { color: crimson; font-size: 2rem; }\nnav a { text-decoration: none; }\n```",
    "realWorld": "Bootstrap uses classes (.btn, .container). Tailwind uses utility classes. BEM uses .block__element--modifier.",
    "commonMistakes": "1. **Skipping the example** — reading about Selectors & Specificity without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Selectors & Specificity connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Selectors & Specificity**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Highest specificity (normal rules)…",
        "options": [
          "element",
          "class",
          "id",
          "universal *"
        ],
        "answer": 2
      },
      {
        "question": ".btn targets…",
        "options": [
          "All buttons element",
          "Elements with class btn",
          "ID btn",
          "Body only"
        ],
        "answer": 1
      },
      {
        "question": "nav a is a…",
        "options": [
          "ID selector",
          "Descendant combinator",
          "Pseudo-class",
          "Keyframe"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Selectors & Specificity?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Selectors & Specificity?",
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
  "cascade-inheritance": {
    "estimatedMinutes": 29,
    "summary": "The cascade resolves conflicting rules. Inheritance passes some properties (color, font) from parent to child.",
    "objectives": [
      "Explain the CSS cascade order",
      "Know which properties inherit",
      "Use inherit keyword",
      "Reset inherited styles when needed"
    ],
    "whatIs": "**Cascade** = order rules are applied when multiple match:\n1. Origin (browser < author < !important)\n2. Specificity\n3. Source order (later wins)\n\n**Inheritance**: children inherit `color`, `font-family`, `line-height` from parents. They do NOT inherit `margin`, `padding`, `border`.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Cascade & Inheritance affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nbody {\n  font-family: Georgia, serif;\n  color: #1e293b;\n}\n.muted { color: #94a3b8; }\nbutton { font: inherit; } /* forms don't inherit font by default */\n\n<body><p>Inherited color</p><p class='muted'>Muted</p><button>Button</button></body>\n\nbody { color: #1e40af; font-family: Georgia, serif; padding: 2rem; }\n.muted { color: #94a3b8; }\nbutton { font: inherit; margin-top: 1rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Cascade & Inheritance in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Cascade & Inheritance** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Cascade & Inheritance when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nbody {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfont-family: Georgia, serif;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ncolor: #1e293b;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n.muted { color: #94a3b8; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\nbody {\n  font-family: Georgia, serif;\n  color: #1e293b;\n}\n.muted { color: #94a3b8; }\nbutton { font: inherit; } /* forms don't inherit font by default */\n```",
    "realWorld": "Design systems set CSS variables on :root — inherited everywhere via var(--color-primary).",
    "commonMistakes": "1. **Skipping the example** — reading about Cascade & Inheritance without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Cascade & Inheritance connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Cascade & Inheritance**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Later rules in the file…",
        "options": [
          "Always lose",
          "Win if specificity equal",
          "Never apply",
          "Only on mobile"
        ],
        "answer": 1
      },
      {
        "question": "color property…",
        "options": [
          "Never inherits",
          "Inherits from parent",
          "Only on div",
          "Requires !important"
        ],
        "answer": 1
      },
      {
        "question": "margin on parent…",
        "options": [
          "Auto-inherited by children",
          "Not inherited",
          "Doubled on children",
          "Becomes padding"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Cascade & Inheritance?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Cascade & Inheritance?",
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
  "box-model": {
    "estimatedMinutes": 33,
    "summary": "Every element is a box: content → padding → border → margin. Master box-sizing to fix layout bugs.",
    "objectives": [
      "Draw the four box layers",
      "Use padding and margin correctly",
      "Set border and box-sizing",
      "Fix width overflow with border-box"
    ],
    "whatIs": "```\n┌─ margin (outside spacing)\n│ ┌─ border\n│ │ ┌─ padding (inside spacing)\n│ │ │ ┌─ content (width × height)\n```\n\nDefault `box-sizing: content-box` — width excludes padding/border.\n`box-sizing: border-box` — width includes padding + border (easier layouts).\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. The Box Model affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n*, *::before, *::after { box-sizing: border-box; }\n.box {\n  width: 200px;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  margin: 16px;\n  background: #dbeafe;\n}\n\n<div class=\"box\">Box 1</div>\n<div class=\"box\">Box 2</div>\n\n*, *::before, *::after { box-sizing: border-box; }\n.box { width: 200px; padding: 20px; border: 3px solid #2563eb; margin: 16px; background: #dbeafe; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain The Box Model in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**The Box Model** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for The Box Model when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n*, *::before, *::after { box-sizing: border-box; }\n```\n\nIt comment or setup. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.box {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nwidth: 200px;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\npadding: 20px;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nborder: 3px solid #2563eb;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n*, *::before, *::after { box-sizing: border-box; }\n.box {\n  width: 200px;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  margin: 16px;\n  background: #dbeafe;\n}\n```",
    "realWorld": "Every CSS framework reset includes border-box. Flexbox/Grid children sizing depends on box model.",
    "commonMistakes": "1. **content-box surprises** — 200px + 40px padding = 240px total\n2. **Margin collapse** — adjacent vertical margins merge\n3. **Padding on inline elements** — limited on span, use inline-block",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **The Box Model**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Padding is…",
        "options": [
          "Outside the border",
          "Inside the border",
          "Same as margin",
          "Only for images"
        ],
        "answer": 1
      },
      {
        "question": "border-box means width includes…",
        "options": [
          "Only content",
          "Content + padding + border",
          "Margin too",
          "Nothing"
        ],
        "answer": 1
      },
      {
        "question": "Space between two cards uses…",
        "options": [
          "padding",
          "margin",
          "border only",
          "z-index"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of The Box Model?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn The Box Model?",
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
  "colors": {
    "estimatedMinutes": 30,
    "summary": "Set colors with named values, hex, rgb(), rgba(), hsl(), and hsla() — HSL is easiest for design tweaks.",
    "objectives": [
      "Use hex and rgb color values",
      "Add transparency with alpha",
      "Use hsl for intuitive adjustments",
      "Apply color to text and backgrounds"
    ],
    "whatIs": "| Format | Example | Notes |\n|--------|---------|-------|\n| Named | `red`, `steelblue` | Limited palette |\n| Hex | `#2563eb` | Most common in design |\n| RGB | `rgb(37, 99, 235)` | Readable channels |\n| RGBA | `rgba(0,0,0,0.5)` | Alpha = opacity |\n| HSL | `hsl(220, 90%, 56%)` | Hue, Saturation, Lightness |\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Colors (Hex, RGB, HSL) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n:root {\n  --primary: #2563eb;\n  --primary-dark: hsl(220, 90%, 40%);\n}\nbody { color: #1e293b; background: #f8fafc; }\n.badge { background: var(--primary); color: white; }\n.overlay { background: rgba(0, 0, 0, 0.5); }\n\n<span class=\"badge\">New</span>\n<div class=\"overlay\">Overlay text</div>\n\n:root { --primary: #2563eb; }\nbody { padding: 2rem; font-family: system-ui; }\n.badge { background: var(--primary); color: white; padding: 0.25rem 0.75rem; border-radius: 999px; }\n.overlay { background: rgba(0,0,0,0.5); color: white; padding: 1rem; margin-top: 1rem; border-radius: 8px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Colors (Hex, RGB, HSL) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Colors (Hex, RGB, HSL)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Colors (Hex, RGB, HSL) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n:root {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n--primary: #2563eb;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n--primary-dark: hsl(220, 90%, 40%);\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nbody { color: #1e293b; background: #f8fafc; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n:root {\n  --primary: #2563eb;\n  --primary-dark: hsl(220, 90%, 40%);\n}\nbody { color: #1e293b; background: #f8fafc; }\n.badge { background: var(--primary); color: white; }\n.overlay { background: rgba(0, 0, 0, 0.5); }\n```",
    "realWorld": "Tailwind palette (blue-500, slate-800) maps to hex. Dark mode toggles CSS variables.",
    "commonMistakes": "1. **Skipping the example** — reading about Colors (Hex, RGB, HSL) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Colors (Hex, RGB, HSL) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Colors (Hex, RGB, HSL)**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "hsl(0, 100%, 50%) is…",
        "options": [
          "Blue",
          "Red",
          "Green",
          "Transparent"
        ],
        "answer": 1
      },
      {
        "question": "#fff is…",
        "options": [
          "Black",
          "White",
          "Red",
          "Gray"
        ],
        "answer": 1
      },
      {
        "question": "Alpha controls…",
        "options": [
          "Font size",
          "Opacity/transparency",
          "Margin",
          "Z-index"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Colors (Hex, RGB, HSL)?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Colors (Hex, RGB, HSL)?",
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
  "typography": {
    "estimatedMinutes": 34,
    "summary": "Control fonts, sizes, weights, line-height, and spacing — typography makes content readable.",
    "objectives": [
      "Set font-family stacks",
      "Use rem/em for scalable sizes",
      "Control weight and line-height",
      "Load Google Fonts"
    ],
    "whatIs": "Key properties:\n- `font-family` — stack: `'Inter', system-ui, sans-serif`\n- `font-size` — prefer `rem` (relative to root)\n- `font-weight` — 400 normal, 700 bold\n- `line-height` — 1.5–1.7 for body text\n- `letter-spacing`, `text-transform`\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Typography & Fonts affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nbody {\n  font-family: system-ui, sans-serif;\n  font-size: 1rem;\n  line-height: 1.7;\n  color: #334155;\n  max-width: 65ch;\n}\nh1 {\n  font-size: 2.25rem;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n\n<h1>Beautiful Typography</h1>\n<p>Good typography makes content easy to read. Use system fonts for speed and clarity.</p>\n\nbody { font-family: system-ui, sans-serif; color: #334155; line-height: 1.7; max-width: 60ch; margin: 2rem auto; padding: 0 1rem; }\nh1 { font-size: 2.25rem; color: #0f172a; letter-spacing: -0.02em; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Typography & Fonts in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Typography & Fonts** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Typography & Fonts when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nbody {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nfont-family: system-ui, sans-serif;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nfont-size: 1rem;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nline-height: 1.7;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ncolor: #334155;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\nbody {\n  font-family: system-ui, sans-serif;\n  font-size: 1rem;\n  line-height: 1.7;\n  color: #334155;\n  max-width: 65ch;\n}\nh1 {\n  font-size: 2.25rem;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n```",
    "realWorld": "Medium, Substack, and documentation sites obsess over typography. This app uses Geist/system fonts.",
    "commonMistakes": "1. **Skipping the example** — reading about Typography & Fonts without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Typography & Fonts connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Typography & Fonts**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "rem is relative to…",
        "options": [
          "Parent element",
          "Root html font-size",
          "Viewport",
          "Body only"
        ],
        "answer": 1
      },
      {
        "question": "Good body line-height…",
        "options": [
          "0.5",
          "1.6",
          "5",
          "50px always"
        ],
        "answer": 1
      },
      {
        "question": "font-weight: 700 is…",
        "options": [
          "Light",
          "Bold",
          "Italic",
          "Underline"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Typography & Fonts?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Typography & Fonts?",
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
  "text-styling": {
    "estimatedMinutes": 28,
    "summary": "Align text, add underlines, transform case, and control spacing — polish UI copy and links.",
    "objectives": [
      "Use text-align and vertical-align basics",
      "Apply text-decoration and text-transform",
      "Style links without hurting accessibility",
      "Use text-shadow sparingly"
    ],
    "whatIs": "**Text Alignment & Decoration** is a core topic in CSS styling and layout. Align text, add underlines, transform case, and control spacing — polish UI copy and links.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Text Alignment & Decoration affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.hero { text-align: center; }\n.nav a { text-decoration: none; color: #2563eb; }\n.nav a:hover { text-decoration: underline; }\n.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; }\n\n<nav class=\"nav\"><a href=\"#\">Home</a> <a href=\"#\">About</a></nav>\n<p class=\"label\">Featured</p>\n<h2 class=\"hero\">Welcome</h2>\n\n.nav a { text-decoration: none; color: #2563eb; margin-right: 1rem; }\n.nav a:hover { text-decoration: underline; }\n.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; color: #64748b; }\n.hero { text-align: center; margin-top: 1rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Text Alignment & Decoration in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Text Alignment & Decoration** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Text Alignment & Decoration when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.hero { text-align: center; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.nav a { text-decoration: none; color: #2563eb; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n.nav a:hover { text-decoration: underline; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<nav class=\"nav\"><a href=\"#\">Home</a> <a href=\"#\">About</a></nav>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.hero { text-align: center; }\n.nav a { text-decoration: none; color: #2563eb; }\n.nav a:hover { text-decoration: underline; }\n.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; }\n```",
    "realWorld": "GitHub removes link underlines in nav but keeps color distinction. Marketing sites center hero copy.",
    "commonMistakes": "1. **Skipping the example** — reading about Text Alignment & Decoration without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Text Alignment & Decoration connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Text Alignment & Decoration**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "text-align: center centers…",
        "options": [
          "The page margin",
          "Inline content in block",
          "Only images",
          "Border"
        ],
        "answer": 1
      },
      {
        "question": "text-decoration: none removes…",
        "options": [
          "Font",
          "Underline",
          "Color",
          "Padding"
        ],
        "answer": 1
      },
      {
        "question": "Accessible links need…",
        "options": [
          "No color difference",
          "Visible focus state",
          "Same as body text",
          "JavaScript"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Text Alignment & Decoration?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Text Alignment & Decoration?",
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
  "backgrounds": {
    "estimatedMinutes": 32,
    "summary": "Color backgrounds, images, gradients, size, position, and attachment — hero sections and cards.",
    "objectives": [
      "Set background-color and background-image",
      "Use linear-gradient",
      "Control background-size and position",
      "Layer multiple backgrounds"
    ],
    "whatIs": "```css\n.hero {\n  background-color: #1e293b;\n  background-image: linear-gradient(135deg, #2563eb, #7c3aed);\n  background-size: cover;\n  background-position: center;\n}\n```\n\nShorthand: `background: #fff url(bg.jpg) center/cover no-repeat;`\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Backgrounds & Gradients affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.card {\n  background: linear-gradient(145deg, #1e40af, #3b82f6);\n  color: white;\n  padding: 2rem;\n  border-radius: 12px;\n}\n.pattern {\n  background-image: url(\"data:image/svg+xml,...\");\n  background-repeat: repeat;\n}\n\n<div class=\"card\"><h2>Gradient Card</h2><p>Beautiful background</p></div>\n\n.card { background: linear-gradient(135deg, #1e40af, #7c3aed); color: white; padding: 2rem; border-radius: 12px; font-family: system-ui; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Backgrounds & Gradients in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Backgrounds & Gradients** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Backgrounds & Gradients when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.card {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nbackground: linear-gradient(145deg, #1e40af, #3b82f6);\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ncolor: white;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\npadding: 2rem;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nborder-radius: 12px;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.card {\n  background: linear-gradient(145deg, #1e40af, #3b82f6);\n  color: white;\n  padding: 2rem;\n  border-radius: 12px;\n}\n.pattern {\n  background-image: url(\"data:image/svg+xml,...\");\n  background-repeat: repeat;\n}\n```",
    "realWorld": "Stripe and Linear use gradient heroes. Spotify uses dark backgrounds with album art.",
    "commonMistakes": "1. **Skipping the example** — reading about Backgrounds & Gradients without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Backgrounds & Gradients connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Backgrounds & Gradients**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "background-size: cover…",
        "options": [
          "Tiles image",
          "Fills element, may crop",
          "Hides image",
          "Only for colors"
        ],
        "answer": 1
      },
      {
        "question": "linear-gradient creates…",
        "options": [
          "Border",
          "Smooth color transition",
          "Font",
          "Shadow"
        ],
        "answer": 1
      },
      {
        "question": "background shorthand sets…",
        "options": [
          "Only color",
          "Multiple background properties",
          "HTML content",
          "Margin"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Backgrounds & Gradients?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Backgrounds & Gradients?",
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
  "display-positioning": {
    "estimatedMinutes": 37,
    "summary": "display controls layout mode. position places elements: static, relative, absolute, fixed, sticky.",
    "objectives": [
      "Use display block, inline, inline-block, none",
      "Position elements with top/left",
      "Create fixed nav and sticky headers",
      "Understand stacking with z-index intro"
    ],
    "whatIs": "**display**: block (full width), inline (flows with text), inline-block, flex, grid, none\n\n**position**:\n| Value | Behavior |\n|-------|----------|\n| static | Default flow |\n| relative | Offset from normal position |\n| absolute | Relative to positioned ancestor |\n| fixed | Viewport (stays on scroll) |\n| sticky | Hybrid — scrolls until threshold |\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Display & Positioning affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.parent { position: relative; }\n.badge {\n  position: absolute;\n  top: -8px; right: -8px;\n  background: red; color: white;\n}\n.fab {\n  position: fixed;\n  bottom: 20px; right: 20px;\n}\n\n<div class=\"parent\">Card <span class=\"badge\">3</span></div>\n<button class=\"fab\">+</button>\n\n.parent { position: relative; background: #e0f2fe; padding: 2rem; border-radius: 8px; font-family: system-ui; }\n.badge { position: absolute; top: -8px; right: -8px; background: #ef4444; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; }\n.fab { position: fixed; bottom: 20px; right: 20px; width: 48px; height: 48px; border-radius: 50%; background: #2563eb; color: white; border: none; font-size: 24px; cursor: pointer; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Display & Positioning in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Display & Positioning** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Display & Positioning when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.parent { position: relative; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.badge {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nposition: absolute;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ntop: -8px; right: -8px;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nbackground: red; color: white;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.parent { position: relative; }\n.badge {\n  position: absolute;\n  top: -8px; right: -8px;\n  background: red; color: white;\n}\n.fab {\n  position: fixed;\n  bottom: 20px; right: 20px;\n}\n```",
    "realWorld": "Every modal overlay uses fixed + high z-index. Notification badges use absolute positioning.",
    "commonMistakes": "1. **Absolute without relative parent** — positions vs viewport unexpectedly\n2. **z-index wars** — establish stacking contexts deliberately\n3. **Fixed on mobile** — address bar issues on iOS",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Display & Positioning**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "position: fixed is relative to…",
        "options": [
          "Parent only",
          "Viewport",
          "First div",
          "Body margin"
        ],
        "answer": 1
      },
      {
        "question": "absolute positions relative to…",
        "options": [
          "Always viewport",
          "Nearest positioned ancestor",
          "html only",
          "Random"
        ],
        "answer": 1
      },
      {
        "question": "display: none…",
        "options": [
          "Hides but keeps space",
          "Removes from layout",
          "Makes transparent",
          "Adds border"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Display & Positioning?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Display & Positioning?",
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
  "flexbox": {
    "estimatedMinutes": 39,
    "summary": "One-dimensional layouts — nav bars, centered content, equal columns, and card rows with display: flex.",
    "objectives": [
      "Create flex containers and items",
      "Use justify-content and align-items",
      "Control flex-direction and gap",
      "Build a horizontal nav bar"
    ],
    "whatIs": "```css\n.container {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;  /* main axis */\n  align-items: center;      /* cross axis */\n}\n.item { flex: 1; }\n```\n\n**Main axis**: row (horizontal) or column (vertical) via flex-direction.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Flexbox affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; }\n.cards { display: flex; gap: 1rem; flex-wrap: wrap; }\n.card { flex: 1; min-width: 200px; padding: 1rem; }\n\n<nav class=\"nav\"><span>Logo</span><div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">About</a></div></nav>\n<div class=\"cards\"><div class=\"card\">A</div><div class=\"card\">B</div><div class=\"card\">C</div></div>\n\n.nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #1e293b; color: white; font-family: system-ui; }\n.links a { color: #93c5fd; margin-left: 1rem; text-decoration: none; }\n.cards { display: flex; gap: 1rem; padding: 1rem; }\n.card { flex: 1; padding: 1.5rem; background: #3b82f6; color: white; text-align: center; border-radius: 8px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Flexbox in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Flexbox** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Flexbox when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.cards { display: flex; gap: 1rem; flex-wrap: wrap; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n.card { flex: 1; min-width: 200px; padding: 1rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<nav class=\"nav\"><span>Logo</span><div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">About</a></div></nav>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<div class=\"cards\"><div class=\"card\">A</div><div class=\"card\">B</div><div class=\"card\">C</div></div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; }\n.cards { display: flex; gap: 1rem; flex-wrap: wrap; }\n.card { flex: 1; min-width: 200px; padding: 1rem; }\n```",
    "realWorld": "Bootstrap navbar, every React component library toolbar, and this app's sidebar use flexbox.",
    "commonMistakes": "1. **Skipping the example** — reading about Flexbox without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Flexbox connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Flexbox**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "justify-content aligns on…",
        "options": [
          "Cross axis",
          "Main axis",
          "Z axis",
          "Diagonal"
        ],
        "answer": 1
      },
      {
        "question": "display: flex goes on…",
        "options": [
          "Each child",
          "Parent container",
          "body only",
          "img only"
        ],
        "answer": 1
      },
      {
        "question": "gap replaces…",
        "options": [
          "HTML tags",
          "Margin hacks between flex items",
          "JavaScript",
          "Fonts"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Flexbox?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Flexbox?",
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
  "css-grid": {
    "estimatedMinutes": 39,
    "summary": "Two-dimensional layouts with rows and columns — dashboards, galleries, and full page structures.",
    "objectives": [
      "Create grid with template-columns and rows",
      "Use fr units and gap",
      "Span cells with grid-column",
      "Combine Grid page layout with Flexbox components"
    ],
    "whatIs": "**CSS Grid** is a core topic in CSS styling and layout. Two-dimensional layouts with rows and columns — dashboards, galleries, and full page structures.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Grid affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.layout {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n}\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 1rem;\n}\n\n<div class=\"grid\"><div class=\"cell\">A</div><div class=\"cell wide\">B (wide)</div><div class=\"cell\">C</div><div class=\"cell\">D</div><div class=\"cell\">E</div><div class=\"cell\">F</div></div>\n\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding: 2rem; font-family: system-ui; }\n.cell { background: #8b5cf6; color: white; padding: 2rem; text-align: center; border-radius: 8px; }\n.wide { grid-column: span 2; background: #6d28d9; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Grid in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Grid** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Grid when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.layout {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ndisplay: grid;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ngrid-template-columns: 200px 1fr;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ngrid-template-rows: auto 1fr auto;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nmin-height: 100vh;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.layout {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n}\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 1rem;\n}\n```",
    "realWorld": "Pinterest masonry-style layouts, admin dashboards, and CSS Grid on roadmap.sh portfolio project.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Grid without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Grid connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Grid**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Grid is best for…",
        "options": [
          "One row only",
          "2D rows and columns",
          "Database",
          "Animations only"
        ],
        "answer": 1
      },
      {
        "question": "1fr means…",
        "options": [
          "1 pixel",
          "One fraction of space",
          "1 font",
          "1 frame"
        ],
        "answer": 1
      },
      {
        "question": "auto-fit minmax helps…",
        "options": [
          "Print styles",
          "Responsive columns",
          "SQL queries",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS Grid?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Grid?",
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
  "responsive-design": {
    "estimatedMinutes": 37,
    "summary": "Adapt layouts to screen size with media queries, fluid units, and mobile-first CSS.",
    "objectives": [
      "Write min-width media queries",
      "Use mobile-first approach",
      "Hide/show elements per breakpoint",
      "Make typography and grids responsive"
    ],
    "whatIs": "```css\n/* Mobile-first: base styles, then enhance */\n.container { padding: 1rem; }\n\n@media (min-width: 768px) {\n  .container { max-width: 720px; margin: 0 auto; }\n  .sidebar { display: block; }\n}\n\n@media (min-width: 1024px) {\n  .container { max-width: 960px; }\n}\n```\n\nPair with HTML viewport meta tag.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Responsive Design & Media Queries affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nh1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n.grid { grid-template-columns: 1fr; }\n@media (min-width: 768px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}\n\n<h1>Responsive</h1>\n<div class=\"grid\"><div class=\"cell\">1</div><div class=\"cell\">2</div><div class=\"cell\">3</div><div class=\"cell\">4</div></div>\n\nh1 { font-size: clamp(1.5rem, 4vw, 2.5rem); font-family: system-ui; padding: 1rem; }\n.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; padding: 1rem; }\n.cell { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 8px; }\n@media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Responsive Design & Media Queries in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Responsive Design & Media Queries** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Responsive Design & Media Queries when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nh1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.grid { grid-template-columns: 1fr; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@media (min-width: 768px) {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n.grid { grid-template-columns: 1fr 1fr; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\nh1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n.grid { grid-template-columns: 1fr; }\n@media (min-width: 768px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}\n```",
    "realWorld": "roadmap.sh portfolio project requires responsive nav and contact form. Every SaaS marketing site is mobile-first.",
    "commonMistakes": "1. **Skipping the example** — reading about Responsive Design & Media Queries without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Responsive Design & Media Queries connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Responsive Design & Media Queries**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Mobile-first means…",
        "options": [
          "Desktop styles first",
          "Base mobile, enhance larger screens",
          "No media queries",
          "Mobile only site"
        ],
        "answer": 1
      },
      {
        "question": "@media (min-width: 768px) applies when…",
        "options": [
          "Screen narrower than 768",
          "768px and wider",
          "Always",
          "Print only"
        ],
        "answer": 1
      },
      {
        "question": "clamp() provides…",
        "options": [
          "Fixed px only",
          "Fluid min-preferred-max sizing",
          "Database size",
          "Border width"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Responsive Design & Media Queries?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Responsive Design & Media Queries?",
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
  "css-variables": {
    "estimatedMinutes": 30,
    "summary": "Define reusable values with --name and var() — themes, spacing scales, and dark mode.",
    "objectives": [
      "Declare variables on :root",
      "Use var() with fallbacks",
      "Build a simple theme toggle concept",
      "Scope variables to components"
    ],
    "whatIs": "```css\n:root {\n  --primary: #2563eb;\n  --spacing: 1rem;\n  --radius: 8px;\n}\n.button {\n  background: var(--primary);\n  padding: var(--spacing);\n  border-radius: var(--radius);\n}\n```\n\nVariables cascade and inherit — override in .dark { --primary: #60a5fa; }\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Variables (Custom Properties) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n:root { --bg: #ffffff; --text: #0f172a; --accent: #2563eb; }\nbody { background: var(--bg); color: var(--text); }\n.btn { background: var(--accent); color: white; padding: 0.5rem 1rem; }\n\n<button class=\"btn\">Primary</button>\n<p>Themed with CSS variables</p>\n\n:root { --bg: #f8fafc; --text: #0f172a; --accent: #2563eb; }\nbody { background: var(--bg); color: var(--text); font-family: system-ui; padding: 2rem; }\n.btn { background: var(--accent); color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Variables (Custom Properties) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Variables (Custom Properties)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Variables (Custom Properties) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n:root { --bg: #ffffff; --text: #0f172a; --accent: #2563eb; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nbody { background: var(--bg); color: var(--text); }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n.btn { background: var(--accent); color: white; padding: 0.5rem 1rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<button class=\"btn\">Primary</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<p>Themed with CSS variables</p>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n:root { --bg: #ffffff; --text: #0f172a; --accent: #2563eb; }\nbody { background: var(--bg); color: var(--text); }\n.btn { background: var(--accent); color: white; padding: 0.5rem 1rem; }\n```",
    "realWorld": "shadcn/ui and this DevLearn app use CSS variables for theming. Dark mode toggles class on html.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Variables (Custom Properties) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Variables (Custom Properties) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Variables (Custom Properties)**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CSS variables start with…",
        "options": [
          "$",
          "--",
          "@",
          "#"
        ],
        "answer": 1
      },
      {
        "question": "var(--x, blue) means…",
        "options": [
          "Always blue",
          "Use --x or fallback blue",
          "Invalid",
          "Import"
        ],
        "answer": 1
      },
      {
        "question": "Variables are great for…",
        "options": [
          "SQL",
          "Theming and design tokens",
          "Git",
          "HTML structure"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS Variables (Custom Properties)?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Variables (Custom Properties)?",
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
  "pseudo-classes-elements": {
    "estimatedMinutes": 33,
    "summary": ":hover, :focus, :nth-child, ::before, ::after — style states and generated content.",
    "objectives": [
      "Style hover and focus states",
      "Use :nth-child for zebra rows",
      "Add ::before decorative content",
      "Style form states :valid :invalid"
    ],
    "whatIs": "**Pseudo-classes** (single colon): element state\n- `:hover`, `:focus`, `:active`\n- `:nth-child(odd)`, `:first-child`\n- `:not(.excluded)`\n\n**Pseudo-elements** (double colon): generated parts\n- `::before`, `::after` — decorative content\n- `::placeholder`, `::selection`\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Pseudo-classes & Pseudo-elements affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\na:hover { color: #1d4ed8; }\ntr:nth-child(even) { background: #f1f5f9; }\n.link::after { content: \" →\"; }\ninput:focus { outline: 2px solid #2563eb; }\n\n<table><tr><th>Name</th><th>Score</th></tr><tr><td>Alice</td><td>95</td></tr><tr><td>Bob</td><td>88</td></tr><tr><td>Carol</td><td>92</td></tr></table>\n<a class=\"link\" href=\"#\">Learn more</a>\n\ntable { border-collapse: collapse; width: 100%; font-family: system-ui; margin-bottom: 1rem; }\nth, td { border: 1px solid #e2e8f0; padding: 0.5rem; }\ntr:nth-child(even) { background: #f8fafc; }\n.link { color: #2563eb; text-decoration: none; }\n.link::after { content: ' →'; }\n.link:hover { color: #1d4ed8; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Pseudo-classes & Pseudo-elements in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Pseudo-classes & Pseudo-elements** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Pseudo-classes & Pseudo-elements when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\na:hover { color: #1d4ed8; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ntr:nth-child(even) { background: #f1f5f9; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n.link::after { content: \" →\"; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ninput:focus { outline: 2px solid #2563eb; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<table><tr><th>Name</th><th>Score</th></tr><tr><td>Alice</td><td>95</td></tr><tr><td>Bob</td><td>88</td></tr><tr><td>Carol</td><td>92</td></tr></table>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\na:hover { color: #1d4ed8; }\ntr:nth-child(even) { background: #f1f5f9; }\n.link::after { content: \" →\"; }\ninput:focus { outline: 2px solid #2563eb; }\n```",
    "realWorld": "Every design system documents hover/focus states. Data tables stripe with nth-child.",
    "commonMistakes": "1. **:hover only, no :focus** — keyboard users excluded\n2. **content without ::before/after** — required for generated content\n3. **Overusing ::before** — hurts accessibility if decorative",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Pseudo-classes & Pseudo-elements**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "::before requires…",
        "options": [
          "JavaScript",
          "content property",
          "id attribute",
          "float"
        ],
        "answer": 1
      },
      {
        "question": ":nth-child(even) selects…",
        "options": [
          "First row",
          "Even-numbered siblings",
          "Last child only",
          "All divs"
        ],
        "answer": 1
      },
      {
        "question": ":focus-visible helps…",
        "options": [
          "Database",
          "Keyboard accessibility",
          "Images only",
          "npm"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Pseudo-classes & Pseudo-elements?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Pseudo-classes & Pseudo-elements?",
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
  "transitions": {
    "estimatedMinutes": 31,
    "summary": "Smooth property changes over time — hover effects, fades, and micro-interactions.",
    "objectives": [
      "Use transition property, duration, timing",
      "Animate hover state changes",
      "Choose which properties to transition",
      "Avoid transitioning layout properties"
    ],
    "whatIs": "```css\n.button {\n  background: #2563eb;\n  transition: background 0.3s ease, transform 0.2s ease;\n}\n.button:hover {\n  background: #1d4ed8;\n  transform: translateY(-2px);\n}\n```\n\nOnly animates **between two states** — not multi-step (use @keyframes for that).\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Transitions affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.card {\n  transition: box-shadow 0.3s ease, transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 24px rgba(0,0,0,0.15);\n}\n\n<button class=\"btn\">Hover me</button>\n<div class=\"card\">Card with hover lift</div>\n\n.btn { background: #2563eb; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; transition: background 0.25s ease; font-family: system-ui; }\n.btn:hover { background: #1d4ed8; }\n.card { margin-top: 1.5rem; padding: 2rem; background: #f1f5f9; border-radius: 12px; transition: transform 0.3s ease, box-shadow 0.3s ease; }\n.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Transitions in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Transitions** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Transitions when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.card {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ntransition: box-shadow 0.3s ease, transform 0.3s ease;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n.card:hover {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ntransform: translateY(-4px);\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.card {\n  transition: box-shadow 0.3s ease, transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 24px rgba(0,0,0,0.15);\n}\n```",
    "realWorld": "Stripe buttons, Apple product cards, and Material Design all use subtle transitions.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Transitions without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Transitions connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Transitions**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Transitions need…",
        "options": [
          "JavaScript loop",
          "Start and end state",
          "SQL",
          "iframe"
        ],
        "answer": 1
      },
      {
        "question": "GPU-friendly properties…",
        "options": [
          "width, height",
          "transform, opacity",
          "display",
          "float"
        ],
        "answer": 1
      },
      {
        "question": "0.3s duration is…",
        "options": [
          "300 milliseconds",
          "3 seconds",
          "30 seconds",
          "Instant"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of CSS Transitions?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Transitions?",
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
  "transforms": {
    "estimatedMinutes": 30,
    "summary": "Rotate, scale, skew, and translate elements without affecting document flow.",
    "objectives": [
      "Use translate, scale, rotate",
      "Combine transforms",
      "Set transform-origin",
      "Pair with transitions for animation"
    ],
    "whatIs": "```css\n.icon { transform: rotate(45deg); }\n.zoom:hover { transform: scale(1.05); }\n.slide { transform: translateX(20px); }\n.combo { transform: translate(-50%, -50%) rotate(15deg); }\n```\n\n`transform-origin` changes pivot point (default: center).\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Transforms affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.badge:hover { transform: scale(1.1); }\n.spinner { animation: spin 1s linear infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n\n<div class=\"box\">Hover to scale</div>\n<div class=\"diamond\">◆</div>\n\n.box { display: inline-block; padding: 2rem; background: #3b82f6; color: white; border-radius: 8px; transition: transform 0.3s; font-family: system-ui; margin: 1rem; }\n.box:hover { transform: scale(1.05); }\n.diamond { display: inline-block; margin: 1rem; font-size: 2rem; color: #8b5cf6; transform: rotate(45deg); }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Transforms in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Transforms** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Transforms when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.badge:hover { transform: scale(1.1); }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.spinner { animation: spin 1s linear infinite; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@keyframes spin { to { transform: rotate(360deg); } }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<div class=\"box\">Hover to scale</div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<div class=\"diamond\">◆</div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.badge:hover { transform: scale(1.1); }\n.spinner { animation: spin 1s linear infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n```",
    "realWorld": "Hamburger menu → X icon uses rotate. Image galleries zoom with scale on hover.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Transforms without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Transforms connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Transforms**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "transform: translateY(-10px) moves…",
        "options": [
          "Horizontally",
          "Up 10px",
          "Down 10px",
          "Z-axis only"
        ],
        "answer": 1
      },
      {
        "question": "scale(1.1) makes element…",
        "options": [
          "10% smaller",
          "10% larger",
          "Invisible",
          "Circular"
        ],
        "answer": 1
      },
      {
        "question": "Transform affects layout flow…",
        "options": [
          "Always reflows page",
          "No — visual only",
          "Removes element",
          "Changes HTML"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS Transforms?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Transforms?",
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
  "animations-keyframes": {
    "estimatedMinutes": 34,
    "summary": "Multi-step animations with @keyframes — loaders, attention pulses, and entrance effects.",
    "objectives": [
      "Define @keyframes steps",
      "Use animation shorthand",
      "Control iteration and direction",
      "Build a loading spinner"
    ],
    "whatIs": "```css\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(10px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.enter {\n  animation: fadeIn 0.6s ease forwards;\n}\n```\n\nUnlike transitions, keyframes define **multiple steps** and can loop.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Animations & @keyframes affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n@keyframes pulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.5; }\n}\n.dot { animation: pulse 1.5s ease infinite; }\n\n<div class=\"loader\"></div>\n<p class=\"fade\">Animated content</p>\n\n.loader { width: 40px; height: 40px; border: 4px solid #e2e8f0; border-top-color: #2563eb; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 2rem; }\n@keyframes spin { to { transform: rotate(360deg); } }\n.fade { font-family: system-ui; animation: fadeIn 0.8s ease; }\n@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Animations & @keyframes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Animations & @keyframes** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Animations & @keyframes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n@keyframes pulse {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n0%, 100% { opacity: 1; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n50% { opacity: 0.5; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n.dot { animation: pulse 1.5s ease infinite; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n@keyframes pulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.5; }\n}\n.dot { animation: pulse 1.5s ease infinite; }\n```",
    "realWorld": "Slack loading dots, skeleton UIs on Facebook, YouTube progress shimmer.",
    "commonMistakes": "1. **Skipping the example** — reading about Animations & @keyframes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Animations & @keyframes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Animations & @keyframes**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "@keyframes defines…",
        "options": [
          "HTML structure",
          "Multi-step animation",
          "SQL query",
          "Font"
        ],
        "answer": 1
      },
      {
        "question": "animation: spin 1s linear infinite…",
        "options": [
          "Runs once",
          "Loops forever",
          "Never runs",
          "Only on hover"
        ],
        "answer": 1
      },
      {
        "question": "prefers-reduced-motion respects…",
        "options": [
          "Screen size",
          "User motion sensitivity",
          "Color theme",
          "Language"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Animations & @keyframes?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Animations & @keyframes?",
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
  "z-index-stacking": {
    "estimatedMinutes": 31,
    "summary": "Control which elements appear on top — modals, dropdowns, and tooltips need stacking context knowledge.",
    "objectives": [
      "Use z-index with positioned elements",
      "Understand stacking contexts",
      "Layer modals over content",
      "Debug z-index conflicts"
    ],
    "whatIs": "**z-index** only works on positioned elements (not static).\n\nStacking contexts isolate layers — a child with z-index: 9999 cannot escape a parent with lower context.\n\nTypical layers:\n- Content: 0\n- Dropdown: 100\n- Sticky header: 200\n- Modal overlay: 1000\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Z-Index & Stacking Context affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.modal-overlay {\n  position: fixed; inset: 0;\n  background: rgba(0,0,0,0.5);\n  z-index: 1000;\n}\n.dropdown { position: absolute; z-index: 100; }\n\n<div class=\"card\">Card <div class=\"dropdown\">Menu</div></div>\n<div class=\"overlay\"><div class=\"modal\">Modal</div></div>\n\n.card { position: relative; background: #f1f5f9; padding: 2rem; margin: 2rem; font-family: system-ui; }\n.dropdown { position: absolute; top: 100%; left: 0; background: white; border: 1px solid #e2e8f0; padding: 0.5rem 1rem; z-index: 10; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }\n.overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 100; display: flex; align-items: center; justify-content: center; }\n.modal { background: white; padding: 2rem; border-radius: 12px; z-index: 101; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Z-Index & Stacking Context in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Z-Index & Stacking Context** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Z-Index & Stacking Context when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.modal-overlay {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nposition: fixed; inset: 0;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nbackground: rgba(0,0,0,0.5);\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nz-index: 1000;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.modal-overlay {\n  position: fixed; inset: 0;\n  background: rgba(0,0,0,0.5);\n  z-index: 1000;\n}\n.dropdown { position: absolute; z-index: 100; }\n```",
    "realWorld": "Radix UI, Headless UI, and Material modals manage z-index and focus trap together.",
    "commonMistakes": "1. **Skipping the example** — reading about Z-Index & Stacking Context without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Z-Index & Stacking Context connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Z-Index & Stacking Context**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "z-index works on…",
        "options": [
          "position: static only",
          "Positioned elements",
          "All elements always",
          "Text nodes"
        ],
        "answer": 1
      },
      {
        "question": "Higher z-index…",
        "options": [
          "Always global top",
          "Within stacking context",
          "Hides element",
          "Changes color"
        ],
        "answer": 1
      },
      {
        "question": "Modal overlays typically use…",
        "options": [
          "position: fixed",
          "display: table",
          "float: left",
          "list-style"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Z-Index & Stacking Context?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Z-Index & Stacking Context?",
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
  "css-functions": {
    "estimatedMinutes": 29,
    "summary": "calc(), clamp(), min(), and max() — dynamic values that mix units and create fluid layouts.",
    "objectives": [
      "Use calc() for mixed units",
      "Build fluid typography with clamp()",
      "Understand min() and max()",
      "Combine with CSS variables"
    ],
    "whatIs": "**CSS Functions (calc, clamp, min, max)** is a core topic in CSS styling and layout. calc(), clamp(), min(), and max() — dynamic values that mix units and create fluid layouts.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Functions (calc, clamp, min, max) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.hero h1 { font-size: clamp(2rem, 5vw, 4rem); }\n.layout { width: min(100% - 2rem, 1100px); margin: 0 auto; }\n\n<h1>Fluid Heading</h1>\n<div class='container'><p>Responsive container width</p></div>\n\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); font-family: system-ui; padding: 1rem; }\n.container { width: min(90%, 800px); margin: 0 auto; padding: 1rem; background: #f1f5f9; border-radius: 8px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Functions (calc, clamp, min, max) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Functions (calc, clamp, min, max)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Functions (calc, clamp, min, max) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.hero h1 { font-size: clamp(2rem, 5vw, 4rem); }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.layout { width: min(100% - 2rem, 1100px); margin: 0 auto; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<h1>Fluid Heading</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<div class='container'><p>Responsive container width</p></div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); font-family: system-ui; padding: 1rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.hero h1 { font-size: clamp(2rem, 5vw, 4rem); }\n.layout { width: min(100% - 2rem, 1100px); margin: 0 auto; }\n```",
    "realWorld": "Modern CSS layout articles recommend clamp over 5 breakpoints for typography.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Functions (calc, clamp, min, max) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Functions (calc, clamp, min, max) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Functions (calc, clamp, min, max)**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "clamp(1rem, 5vw, 3rem) sets…",
        "options": [
          "Fixed 1rem",
          "Fluid size with min/max bounds",
          "Only viewport width",
          "Border width"
        ],
        "answer": 1
      },
      {
        "question": "calc(100% - 2rem) needs…",
        "options": [
          "No spaces",
          "Spaces around + and -",
          "JavaScript",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "min(90vw, 800px) picks…",
        "options": [
          "Always 90vw",
          "Smaller of the two values",
          "Larger value",
          "Random"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS Functions (calc, clamp, min, max)?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Functions (calc, clamp, min, max)?",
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
  "container-queries": {
    "estimatedMinutes": 31,
    "summary": "Style components based on their container size — not just viewport — for truly reusable cards.",
    "objectives": [
      "Set container-type on parent",
      "Write @container rules",
      "Build responsive components",
      "Know container vs media queries"
    ],
    "whatIs": "**Container Queries** is a core topic in CSS styling and layout. Style components based on their container size — not just viewport — for truly reusable cards.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Container Queries affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.wrapper { container-type: inline-size; max-width: 100%; }\n@container (min-width: 350px) {\n  .card { grid-template-columns: 120px 1fr; }\n}\n\n<div class=\"wrapper\"><div class=\"card\"><div class=\"thumb\">IMG</div><div class=\"body\"><h3>Title</h3><p>Description</p></div></div></div>\n\n.wrapper { container-type: inline-size; width: 100%; max-width: 500px; margin: 2rem auto; resize: horizontal; overflow: auto; border: 2px dashed #cbd5e1; padding: 1rem; }\n.card { display: grid; grid-template-columns: 1fr; gap: 1rem; background: #f8fafc; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.thumb { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 6px; }\n@container (min-width: 350px) { .card { grid-template-columns: 100px 1fr; } }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Container Queries in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Container Queries** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Container Queries when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.wrapper { container-type: inline-size; max-width: 100%; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n@container (min-width: 350px) {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n.card { grid-template-columns: 120px 1fr; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n<div class=\"wrapper\"><div class=\"card\"><div class=\"thumb\">IMG</div><div class=\"body\"><h3>Title</h3><p>Description</p></div></div></div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.wrapper { container-type: inline-size; max-width: 100%; }\n@container (min-width: 350px) {\n  .card { grid-template-columns: 120px 1fr; }\n}\n```",
    "realWorld": "roadmap.sh CSS track lists container queries as a modern skill. Design systems (Material, Polaris) adopt them.",
    "commonMistakes": "1. **Skipping the example** — reading about Container Queries without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Container Queries connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Container Queries**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Container queries respond to…",
        "options": [
          "Viewport only",
          "Parent container size",
          "JavaScript",
          "User font size"
        ],
        "answer": 1
      },
      {
        "question": "container-type: inline-size tracks…",
        "options": [
          "Height only",
          "Width",
          "Color",
          "Z-index"
        ],
        "answer": 1
      },
      {
        "question": "@container goes inside…",
        "options": [
          "HTML",
          "CSS stylesheet",
          "package.json",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Container Queries?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Container Queries?",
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
  "css-architecture-bem": {
    "estimatedMinutes": 32,
    "summary": "BEM naming — Block__Element--Modifier — keeps large CSS codebases predictable and conflict-free.",
    "objectives": [
      "Name blocks, elements, modifiers",
      "Avoid deep nesting in CSS",
      "Compare BEM to utility CSS",
      "Organize styles for teams"
    ],
    "whatIs": "**BEM** = Block Element Modifier\n\n```html\n<div class=\"card card--featured\">\n  <h2 class=\"card__title\">Title</h2>\n  <p class=\"card__body\">Text</p>\n</div>\n```\n\n```css\n.card { }\n.card__title { }\n.card--featured { }\n```\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Architecture (BEM) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.btn { padding: 0.5rem 1rem; border-radius: 6px; }\n.btn--primary { background: #2563eb; color: white; }\n.btn--danger { background: #ef4444; color: white; }\n\n<div class=\"card card--featured\"><h2 class=\"card__title\">Featured</h2><p class=\"card__body\">BEM structure</p></div>\n\n.card { border: 1px solid #e2e8f0; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.card--featured { border-color: #2563eb; background: #eff6ff; }\n.card__title { margin: 0 0 0.5rem; font-size: 1.25rem; }\n.card__body { margin: 0; color: #475569; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Architecture (BEM) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Architecture (BEM)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Architecture (BEM) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.btn { padding: 0.5rem 1rem; border-radius: 6px; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.btn--primary { background: #2563eb; color: white; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n.btn--danger { background: #ef4444; color: white; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<div class=\"card card--featured\"><h2 class=\"card__title\">Featured</h2><p class=\"card__body\">BEM structure</p></div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n.card { border: 1px solid #e2e8f0; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.btn { padding: 0.5rem 1rem; border-radius: 6px; }\n.btn--primary { background: #2563eb; color: white; }\n.btn--danger { background: #ef4444; color: white; }\n```",
    "realWorld": "Yandex created BEM. Many enterprise codebases still use it. Tailwind is the modern alternative.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Architecture (BEM) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Architecture (BEM) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Architecture (BEM)**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "BEM modifier syntax…",
        "options": [
          ".card_featured",
          ".card--featured",
          ".card.featured",
          "#card-mod"
        ],
        "answer": 1
      },
      {
        "question": "card__title means…",
        "options": [
          "Separate block",
          "Element inside card block",
          "Global title",
          "ID"
        ],
        "answer": 1
      },
      {
        "question": "BEM reduces…",
        "options": [
          "HTML tags",
          "Selector conflicts and ambiguity",
          "JavaScript",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS Architecture (BEM)?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Architecture (BEM)?",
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
  "tailwind-intro": {
    "estimatedMinutes": 35,
    "summary": "Utility-first CSS — compose designs with classes like flex, p-4, bg-blue-500 instead of writing custom CSS.",
    "objectives": [
      "Understand utility-first philosophy",
      "Read common Tailwind classes",
      "Know when Tailwind vs custom CSS",
      "See how this app uses Tailwind"
    ],
    "whatIs": "Tailwind provides **atomic utility classes**:\n\n```html\n<button class=\"bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded\">\n  Click me\n</button>\n```\n\nNo custom .btn CSS file — classes map to CSS properties. This DevLearn app uses Tailwind v4.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Tailwind CSS Intro affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<div class=\"flex gap-4 p-6 bg-slate-900 text-white rounded-xl\">\n  <h1 class=\"text-2xl font-bold\">Tailwind Card</h1>\n</div>\n\n<div class=\"card\"><h1>Utility Card</h1><button class=\"btn\">Action</button></div>\n\n/* Simulating Tailwind utilities with plain CSS */\n.card { display: flex; flex-direction: column; gap: 1rem; padding: 1.5rem; background: #0f172a; color: white; border-radius: 12px; font-family: system-ui; max-width: 320px; margin: 2rem; }\n.card h1 { font-size: 1.5rem; font-weight: 700; margin: 0; }\n.btn { background: #3b82f6; color: white; font-weight: 600; padding: 0.5rem 1rem; border: none; border-radius: 6px; cursor: pointer; }\n.btn:hover { background: #1d4ed8; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Tailwind CSS Intro in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Tailwind CSS Intro** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Tailwind CSS Intro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<div class=\"flex gap-4 p-6 bg-slate-900 text-white rounded-xl\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<h1 class=\"text-2xl font-bold\">Tailwind Card</h1>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n<div class=\"card\"><h1>Utility Card</h1><button class=\"btn\">Action</button></div>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n.card { display: flex; flex-direction: column; gap: 1rem; padding: 1.5rem; background: #0f172a; color: white; border-radius: 12px; font-family: system-ui; max-width: 320px; margin: 2rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<div class=\"flex gap-4 p-6 bg-slate-900 text-white rounded-xl\">\n  <h1 class=\"text-2xl font-bold\">Tailwind Card</h1>\n</div>\n```",
    "realWorld": "Vercel, GitHub Copilot UI, and thousands of Next.js startups use Tailwind. This learning platform is built with it.",
    "commonMistakes": "1. **Skipping the example** — reading about Tailwind CSS Intro without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Tailwind CSS Intro connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Tailwind CSS Intro**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Tailwind is…",
        "options": [
          "A JavaScript framework",
          "Utility-first CSS",
          "A database",
          "HTML replacement"
        ],
        "answer": 1
      },
      {
        "question": "hover:bg-blue-700 means…",
        "options": [
          "Always blue",
          "Darker blue on hover",
          "Remove background",
          "Mobile only"
        ],
        "answer": 1
      },
      {
        "question": "This DevLearn app uses…",
        "options": [
          "Only inline CSS",
          "Tailwind CSS",
          "No CSS",
          "Flash"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Tailwind CSS Intro?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Tailwind CSS Intro?",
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
  "css-accessibility": {
    "estimatedMinutes": 33,
    "summary": "Focus styles, color contrast, motion preferences, and screen reader utilities — CSS affects a11y.",
    "objectives": [
      "Style :focus-visible properly",
      "Meet WCAG contrast ratios",
      "Respect prefers-reduced-motion",
      "Use visually-hidden pattern"
    ],
    "whatIs": "- **Contrast**: 4.5:1 for normal text, 3:1 for large text\n- **:focus-visible**: keyboard focus ring without mouse click ring\n- **prefers-reduced-motion**: disable animations\n- **.sr-only**: hide visually, keep for screen readers\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS & Accessibility affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }\n@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; }\n}\n\n<button class=\"icon-btn\" aria-label=\"Search\"><span aria-hidden=\"true\">🔍</span></button>\n<button class=\"text-btn\">Tab to me</button>\n\n.icon-btn, .text-btn { padding: 0.75rem 1.25rem; margin: 0.5rem; font-size: 1rem; cursor: pointer; border-radius: 6px; border: 2px solid #2563eb; background: white; }\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 3px; }\n.text-btn { background: #2563eb; color: white; border-color: #2563eb; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS & Accessibility in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS & Accessibility** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS & Accessibility when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n@media (prefers-reduced-motion: reduce) {\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n* { animation-duration: 0.01ms !important; }\n```\n\nIt comment or setup. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); }\n@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; }\n}\n```",
    "realWorld": "Government sites, banks, and Shopify themes must pass WCAG audits. Lighthouse accessibility score checks contrast.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS & Accessibility without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS & Accessibility connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS & Accessibility**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "WCAG contrast for body text…",
        "options": [
          "1:1",
          "4.5:1 minimum",
          "No requirement",
          "20:1 only"
        ],
        "answer": 1
      },
      {
        "question": ":focus-visible shows focus for…",
        "options": [
          "Mouse clicks only",
          "Keyboard navigation",
          "Print",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "prefers-reduced-motion helps users who…",
        "options": [
          "Want more animation",
          "Are sensitive to motion",
          "Use large fonts",
          "Disable CSS"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS & Accessibility?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS & Accessibility?",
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
  "css-performance": {
    "estimatedMinutes": 30,
    "summary": "Fast CSS — minimize file size, avoid expensive selectors, prefer transform/opacity animations.",
    "objectives": [
      "Reduce CSS bundle size",
      "Avoid layout-thrashing properties",
      "Use content-visibility",
      "Critical CSS concept"
    ],
    "whatIs": "Performance tips:\n- **Purge** unused CSS (Tailwind content paths)\n- **Avoid** `transition: all` and animating width/height\n- **Prefer** transform + opacity (compositor layer)\n- **content-visibility: auto** — skip off-screen render\n- **Limit** web fonts and @import chains\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Performance affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.offscreen-section { content-visibility: auto; contain-intrinsic-size: 0 500px; }\n.animate { transition: transform 0.3s, opacity 0.3s; }\n/* Avoid: transition: all 0.3s; */\n\n<section class=\"heavy\">Heavy content section</section>\n\n.heavy { content-visibility: auto; contain-intrinsic-size: 0 400px; padding: 2rem; background: #f1f5f9; margin: 2rem; font-family: system-ui; min-height: 400px; }\n.box { transition: transform 0.3s, opacity 0.3s; }\n.box:hover { transform: scale(1.02); }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Performance in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Performance** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Performance when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n.offscreen-section { content-visibility: auto; contain-intrinsic-size: 0 500px; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.animate { transition: transform 0.3s, opacity 0.3s; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<section class=\"heavy\">Heavy content section</section>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n.heavy { content-visibility: auto; contain-intrinsic-size: 0 400px; padding: 2rem; background: #f1f5f9; margin: 2rem; font-family: system-ui; min-height: 400px; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n.box { transition: transform 0.3s, opacity 0.3s; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n.offscreen-section { content-visibility: auto; contain-intrinsic-size: 0 500px; }\n.animate { transition: transform 0.3s, opacity 0.3s; }\n/* Avoid: transition: all 0.3s; */\n```",
    "realWorld": "Google PageSpeed flags unused CSS. Shopify themes optimize critical CSS for LCP.",
    "commonMistakes": "1. **Skipping the example** — reading about CSS Performance without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CSS Performance connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CSS Performance**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "GPU-friendly animations use…",
        "options": [
          "width and height",
          "transform and opacity",
          "display",
          "float"
        ],
        "answer": 1
      },
      {
        "question": "PurgeCSS removes…",
        "options": [
          "HTML tags",
          "Unused CSS classes",
          "JavaScript",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "content-visibility: auto helps…",
        "options": [
          "Database",
          "Skip rendering off-screen content",
          "Fonts",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CSS Performance?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CSS Performance?",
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
  "print-styles": {
    "estimatedMinutes": 28,
    "summary": "@media print — hide nav, expand content, optimize typography for paper and PDF.",
    "objectives": [
      "Write @media print rules",
      "Hide non-essential UI",
      "Adjust colors for print",
      "Page break control"
    ],
    "whatIs": "**Print Styles** is a core topic in CSS styling and layout. @media print — hide nav, expand content, optimize typography for paper and PDF.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Print Styles affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n@media print {\n  .no-print { display: none; }\n  main { max-width: 100%; }\n  h1 { font-size: 18pt; }\n}\n\n<nav class=\"no-print\">Site Nav</nav>\n<main><h1>Article</h1><p>Print-friendly content here.</p></main>\n\nnav { background: #1e293b; color: white; padding: 1rem; font-family: system-ui; }\nmain { padding: 2rem; max-width: 600px; font-family: Georgia, serif; }\n@media print { .no-print { display: none; } body { font-size: 12pt; } main { max-width: 100%; } }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Print Styles in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Print Styles** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Print Styles when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n@media print {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n.no-print { display: none; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nmain { max-width: 100%; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nh1 { font-size: 18pt; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```css\n@media print {\n  .no-print { display: none; }\n  main { max-width: 100%; }\n  h1 { font-size: 18pt; }\n}\n```",
    "realWorld": "Wikipedia, MDN, and government PDF exports rely on print stylesheets.",
    "commonMistakes": "1. **Skipping the example** — reading about Print Styles without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Print Styles connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Print Styles**. Change selectors and properties in the Live Demo and watch layout update. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "@media print styles apply when…",
        "options": [
          "Screen < 768px",
          "Printing or PDF",
          "Dark mode",
          "Hover"
        ],
        "answer": 1
      },
      {
        "question": "Typically hidden when printing…",
        "options": [
          "Article text",
          "Navigation bars",
          "Headings",
          "Paragraphs"
        ],
        "answer": 1
      },
      {
        "question": "Print styles often use…",
        "options": [
          "vw units only",
          "pt and physical units",
          "JavaScript",
          "Flexbox ban"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Print Styles?",
        "options": [
          "CSS decoration only",
          "Core css knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Print Styles?",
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
