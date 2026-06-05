import type { Lesson } from "@/lib/types";

export const cssLessons: Lesson[] = [
  {
    "slug": "what-is-css",
    "title": "What is CSS?",
    "track": "css",
    "level": "base",
    "order": 1,
    "estimatedMinutes": 28,
    "summary": "CSS separates presentation from content so every page can share one design system. This lesson explains what CSS does, how rules work, and how it fits with HTML and JavaScript in real projects.",
    "objectives": [
      "Explain what CSS controls vs HTML and JavaScript",
      "Read a basic selector { property: value; } rule",
      "Name the three layers of frontend (structure, style, behavior)",
      "Open DevTools and find which rule styles an element"
    ],
    "whatIs": "### The three layers of the web\n\n| Layer | Job | Example |\n|-------|-----|---------|\n| **HTML** | Structure & meaning | `<h1>`, `<nav>`, `<button>` |\n| **CSS** | Presentation | color, spacing, layout, fonts |\n| **JavaScript** | Behavior | clicks, fetch, form validation |\n\n**CSS** = **Cascading Style Sheets**. A stylesheet is a list of **rules**:\n\n```css\np {\n  color: #334155;\n  line-height: 1.6;\n}\n```\n\n- **Selector** (`p`) — which elements to style\n- **Declaration block** (`{ ... }`) — properties and values\n- **Cascade** — when rules conflict, specificity + order decide the winner\n\nCSS does not add content to the page. It **visually styles** what HTML already provides. Even React and Tailwind apps compile down to CSS the browser paints.",
    "whyUse": "- **One stylesheet, many pages** — change brand color once\n- **Responsive layouts** — one codebase for phone and desktop\n- **Separation of concerns** — designers and devs work in parallel\n- **Industry requirement** — every frontend role expects CSS literacy",
    "whenToUse": "**Reach for What is CSS? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Identify structure vs style",
        "body": "Open any site — HTML tags are invisible structure; CSS makes it look designed."
      },
      {
        "title": "Read one rule",
        "body": "Selector targets elements; each property: value; ends with semicolon."
      },
      {
        "title": "Open DevTools Styles panel",
        "body": "Right-click text → Inspect → see which file/rule sets color and font."
      },
      {
        "title": "Edit live in DevTools",
        "body": "Toggle a property off — watch the page change instantly. This is how pros debug."
      },
      {
        "title": "Try the playground",
        "body": "Change h1 color and body background in the Live Demo CSS panel."
      }
    ],
    "example": "```css\n/* Global defaults */\nbody {\n  font-family: system-ui, sans-serif;\n  color: #1e293b;\n  background: #f8fafc;\n  line-height: 1.6;\n}\n\nh1 {\n  color: #2563eb;\n  font-size: 2rem;\n}\n```\n\n**How to read this:** `body` sets page-wide typography. `h1` overrides color and size for headings only.",
    "realWorld": "Stripe, Wikipedia, and this DevLearn app all use CSS (here via Tailwind utilities that generate CSS). No visual website ships without it.",
    "commonMistakes": "1. **Inline styles for entire layouts** — unmaintainable at scale\n2. **Learning CSS before HTML** — nothing to style yet\n3. **Ignoring DevTools** — slowest way to learn\n4. **Thinking frameworks replace CSS** — they still output CSS under the hood",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand What is CSS? by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the What is CSS? example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to What is CSS?: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain What is CSS? to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
        "question": "CSS primarily controls…",
        "options": [
          "Database queries",
          "Visual presentation",
          "Server routing",
          "Git commits"
        ],
        "answer": 1
      },
      {
        "question": "In a rule, the selector…",
        "options": [
          "Sets the font file",
          "Chooses which elements to style",
          "Runs JavaScript",
          "Creates HTML tags"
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
      "html": "<h1>Hello CSS</h1>\n<p>CSS controls how this looks.</p>",
      "css": "body { font-family: system-ui; padding: 2rem; max-width: 600px; margin: 0 auto; }\nh1 { color: #2563eb; }\np { color: #475569; line-height: 1.7; }",
      "js": ""
    }
  },
  {
    "slug": "adding-css",
    "title": "Adding CSS (Inline, Internal, External)",
    "track": "css",
    "level": "base",
    "order": 2,
    "estimatedMinutes": 30,
    "summary": "You can add CSS inline, in a <style> block, or via external .css files. This lesson compares all three, explains load order, and shows why production sites use external stylesheets.",
    "objectives": [
      "Apply inline, internal, and external CSS",
      "Link an external stylesheet with link rel=stylesheet",
      "Choose the right method for demos vs production",
      "Debug a missing stylesheet with Network tab"
    ],
    "whatIs": "### Three ways to add CSS\n\n| Method | Syntax | Best for |\n|--------|--------|----------|\n| **Inline** | `style=\"color: red\"` on element | One-off debug, email HTML |\n| **Internal** | `<style>` in `<head>` | Single-page demos, CodePen |\n| **External** | `<link rel=\"stylesheet\" href=\"styles.css\">` | **Real projects** |\n\n```html\n<!-- External (recommended) -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n\n<!-- Internal -->\n<style>\n  .card { padding: 1rem; }\n</style>\n\n<!-- Inline (avoid for layout) -->\n<p style=\"color: crimson;\">Highlighted</p>\n```\n\n**Load order matters:** later rules override earlier ones when specificity is equal. Multiple `<link>` tags cascade in document order.\n\nReact/Next import `./App.css` — still external CSS, bundled by the build tool.",
    "whyUse": "- **External CSS caches** — faster repeat visits\n- **Single source of truth** — update one file, restyle entire site\n- **Team workflow** — designers hand off .css files\n- **roadmap.sh standard** — external is the professional default",
    "whenToUse": "**External** for all production sites. **Internal** for quick prototypes. **Inline** only for dynamic JS-generated styles or email where external sheets are blocked.",
    "steps": [
      {
        "title": "Write inline style",
        "body": "Add style attribute on one element — works but does not scale."
      },
      {
        "title": "Add internal block",
        "body": "Put <style> in <head> — good for single HTML file tutorials."
      },
      {
        "title": "Link external file",
        "body": "Create styles.css, link with href — browser fetches separately."
      },
      {
        "title": "Verify in Network tab",
        "body": "Reload page — styles.css should be 200 OK. 404 means wrong path."
      },
      {
        "title": "Move rules to external",
        "body": "Refactor internal rules into the playground CSS panel (simulates external file)."
      }
    ],
    "example": "```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n  <p class=\"highlight\">From external CSS</p>\n</body>\n</html>\n```\n\n```css\n/* styles.css */\n.highlight { color: #059669; font-weight: 600; }\n```",
    "realWorld": "Next.js supports global CSS imports and CSS Modules. Angular uses component stylesheets. All compile to linked CSS in the final HTML.",
    "commonMistakes": "1. **Wrong href path** — ./styles.css vs /styles.css breaks on deploy\n2. **Inline for whole nav** — impossible to theme consistently\n3. **Forgetting rel=stylesheet** — link tag loads nothing useful\n4. **@import in CSS chains** — slows first paint; prefer <link>",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Adding CSS (Inline, Internal, External) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Adding CSS (Inline, Internal, External) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Adding CSS (Inline, Internal, External): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Adding CSS (Inline, Internal, External) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
        "question": "Internal CSS lives in…",
        "options": [
          "<body>",
          "<head> inside <style>",
          "<footer>",
          "<img>"
        ],
        "answer": 1
      },
      {
        "question": "Inline CSS uses the…",
        "options": [
          "class attribute",
          "style attribute",
          "id only",
          "href attribute"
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
      "html": "<p class=\"highlight\">Styled via external CSS panel</p>\n<p>Normal paragraph</p>",
      "css": ".highlight { color: #059669; font-weight: bold; }\np { font-family: system-ui; padding: 0.5rem; }",
      "js": ""
    }
  },
  {
    "slug": "selectors-specificity",
    "title": "Selectors & Specificity",
    "track": "css",
    "level": "base",
    "order": 3,
    "estimatedMinutes": 32,
    "summary": "Selectors target HTML elements; specificity decides which rule wins when several match. This lesson covers element, class, ID, combinators, and how to avoid specificity wars.",
    "objectives": [
      "Write element, class, and ID selectors",
      "Calculate basic specificity (0,1,0 vs 0,0,1)",
      "Use descendant and child combinators",
      "Refactor over-specific selectors to classes"
    ],
    "whatIs": "### Selector types\n\n```css\np { }              /* element — 0,0,1 */\n.btn { }           /* class  — 0,1,0 */\n#main { }          /* id     — 1,0,0 */\nul li a { }        /* descendant combinator */\nnav > a { }        /* direct child */\n```\n\n**Specificity score** (inline style beats all normal rules except !important):\n\n| Selector | Score |\n|----------|-------|\n| Universal `*` | 0,0,0 |\n| Element | 0,0,1 |\n| Class / attribute / pseudo-class | 0,1,0 |\n| ID | 1,0,0 |\n\nWhen scores tie, **later rule in the file wins**.\n\n```css\np { color: navy; }\n.highlight { color: orange; }  /* wins on class=\"highlight\" */\n#title { color: crimson; }      /* wins on id=\"title\" */\n```",
    "whyUse": "**Selectors & Specificity** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Classes** for reusable components (.btn, .card). **Elements** for resets. **IDs** sparingly — prefer classes for styling. **Combinators** when nav links need different styles than footer links.",
    "steps": [
      {
        "title": "Style all paragraphs",
        "body": "p { color: navy; } — lowest specificity, easy to override."
      },
      {
        "title": "Add a class rule",
        "body": ".highlight { color: orange; } — beats element selector on same property."
      },
      {
        "title": "Compare ID vs class",
        "body": "#title beats .highlight — refactor IDs to classes in modern CSS."
      },
      {
        "title": "Use descendant combinator",
        "body": "nav a { } styles only links inside nav, not footer links."
      },
      {
        "title": "Keep selectors shallow",
        "body": "Avoid .page .sidebar .widget .title chains — brittle when HTML changes."
      }
    ],
    "example": "```css\n/* Prefer flat, readable selectors */\n.card { padding: 1rem; border-radius: 8px; }\n.card__title { font-size: 1.25rem; }\nnav a { text-decoration: none; color: #2563eb; }\n```",
    "realWorld": "Bootstrap (.btn), Tailwind (.flex), and BEM (.card__title) all rely on predictable class selectors instead of deep nesting.",
    "commonMistakes": "1. **ID for every heading** — too specific, hard to override\n2. **!important as first fix** — learn specificity first\n3. **Overly long selectors** — break when markup refactors\n4. **Styling by tag alone in apps** — p {} affects every paragraph globally",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Selectors & Specificity by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Selectors & Specificity example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Selectors & Specificity: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Selectors & Specificity to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
          "All button elements",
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
      "html": "<p>Normal</p>\n<p class=\"highlight\">Highlighted</p>\n<p id=\"title\">Unique title</p>",
      "css": "p { color: navy; }\n.highlight { color: orange; font-weight: bold; }\n#title { color: crimson; font-size: 1.5rem; }",
      "js": ""
    }
  },
  {
    "slug": "cascade-inheritance",
    "title": "Cascade & Inheritance",
    "track": "css",
    "level": "base",
    "order": 4,
    "estimatedMinutes": 28,
    "summary": "The cascade resolves conflicting rules; inheritance passes some properties from parent to child. This lesson teaches both so you can debug overridden styles in DevTools.",
    "objectives": [
      "List cascade steps: origin, specificity, source order",
      "Name properties that inherit (color, font) vs not (margin)",
      "Use inherit and unset on form elements",
      "Read strikethrough rules in DevTools"
    ],
    "whatIs": "### The cascade — who wins?\n\nWhen multiple rules match one element:\n\n1. **Origin** — browser defaults < author stylesheet < !important\n2. **Specificity** — higher score wins\n3. **Source order** — later rule wins if specificity ties\n\n```css\np { color: navy; }\np { color: green; }  /* wins — same specificity, later */\n```\n\n### Inheritance\n\nSome properties **inherit** from parent to child:\n\n| Inherits | Does NOT inherit |\n|----------|------------------|\n| color, font-family | margin, padding |\n| line-height | width, height |\n| visibility (mostly) | border, background |\n\n```css\nbody { color: #1e293b; font-family: Georgia, serif; }\n.muted { color: #94a3b8; }  /* overrides inherited color */\nbutton { font: inherit; }   /* forms often need explicit inherit */\n```",
    "whyUse": "**Cascade & Inheritance** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Cascade & Inheritance when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Set body defaults",
        "body": "font-family and color on body — children inherit automatically."
      },
      {
        "title": "Override with class",
        "body": ".muted changes color only where applied."
      },
      {
        "title": "Fix form fonts",
        "body": "button { font: inherit; } — browsers use system UI font by default."
      },
      {
        "title": "Inspect cascade",
        "body": "DevTools → crossed-out rules lost the cascade battle."
      },
      {
        "title": "Avoid !important",
        "body": "Fix selector specificity instead — !important creates maintenance debt."
      }
    ],
    "example": "```css\nbody {\n  font-family: system-ui, sans-serif;\n  color: #1e293b;\n  line-height: 1.6;\n}\n.accent { color: #059669; }\ninput, button, select { font: inherit; }\n```",
    "realWorld": "Design tokens on :root (--color-text) cascade through var() and inheritance. Dark mode toggles variables on html.dark.",
    "commonMistakes": "1. **Expecting margin to inherit** — it does not; children start at 0\n2. **!important everywhere** — arms race with libraries\n3. **Not reading DevTools** — fastest cascade debugger\n4. **Assuming all text properties inherit** — text-decoration behavior varies",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Cascade & Inheritance by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Cascade & Inheritance example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Cascade & Inheritance: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Cascade & Inheritance to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "Later rules in the file…",
        "options": [
          "Always lose",
          "Win if specificity is equal",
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
      "html": "<body><p>Inherited color</p><p class='muted'>Muted</p><button>Button</button></body>",
      "css": "body { color: #1e40af; font-family: Georgia, serif; padding: 2rem; }\n.muted { color: #94a3b8; }\nbutton { font: inherit; margin-top: 1rem; }",
      "js": ""
    }
  },
  {
    "slug": "box-model",
    "title": "The Box Model",
    "track": "css",
    "level": "base",
    "order": 5,
    "estimatedMinutes": 32,
    "summary": "Every element is a rectangular box: content, padding, border, margin. This lesson teaches the four layers, box-sizing, and the margin-collapse quirk that breaks layouts.",
    "objectives": [
      "Draw content → padding → border → margin",
      "Use padding for inner spacing, margin for outer",
      "Set box-sizing: border-box on all elements",
      "Inspect the box model diagram in DevTools"
    ],
    "whatIs": "### The four layers\n\n```\n┌─ margin (transparent, outside border)\n│ ┌─ border\n│ │ ┌─ padding (inside border, background shows)\n│ │ │ ┌─ content (width × height)\n```\n\n```css\n*, *::before, *::after { box-sizing: border-box; }\n\n.card {\n  width: 200px;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  margin: 16px;\n  background: #dbeafe;\n}\n```\n\n**content-box (default):** width = content only — padding + border add extra pixels.\n\n**border-box:** width includes padding + border — what you expect when you say width: 200px.",
    "whyUse": "**The Box Model** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "Always reset to border-box. Padding inside cards and buttons. Margin between sibling sections. Never use margin for centering block elements (use auto or flex).",
    "steps": [
      {
        "title": "Add padding",
        "body": "Space inside the border — background color fills padding area."
      },
      {
        "title": "Add margin",
        "body": "Space outside the border — transparent, collapses vertically between blocks."
      },
      {
        "title": "Toggle box-sizing",
        "body": "Switch content-box vs border-box — watch total width in DevTools."
      },
      {
        "title": "Open box model diagram",
        "body": "DevTools Layout panel shows exact pixel layers."
      },
      {
        "title": "Space siblings with margin",
        "body": "Use margin-bottom on paragraphs, not padding on parent for gap between children."
      }
    ],
    "example": "```css\n*, *::before, *::after { box-sizing: border-box; }\n\n.box {\n  width: 200px;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  margin: 16px;\n}\n```",
    "realWorld": "Every CSS framework reset includes border-box. Flex and Grid item sizing assumes predictable box dimensions.",
    "commonMistakes": "1. **200px + padding without border-box** — element overflows container\n2. **Vertical margin collapse** — adjacent margins merge, surprises beginners\n3. **Padding on inline spans** — limited; use inline-block for pill badges\n4. **Width 100% + horizontal padding** — can overflow without border-box",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply layout CSS for The Box Model.\n\n**Part A — Structure** — Add HTML with header, main, footer. Style with flex or grid in Live Demo.\n\n**Part B — Spacing** — Adjust margin/padding/gap until layout matches a sketch you draw.\n\n**Part C — Responsive** — Resize preview. Add one media query fixing mobile breakage.\n\n**Done when:** Layout works at desktop and mobile widths.",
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
      "html": "<div class=\"box\">Box 1</div>\n<div class=\"box\">Box 2</div>",
      "css": "*, *::before, *::after { box-sizing: border-box; }\n.box { width: 200px; padding: 20px; border: 3px solid #2563eb; margin: 16px; background: #dbeafe; }",
      "js": ""
    }
  },
  {
    "slug": "colors",
    "title": "Colors (Hex, RGB, HSL)",
    "track": "css",
    "level": "base",
    "order": 6,
    "estimatedMinutes": 28,
    "summary": "CSS offers named colors, hex, rgb/rgba, and hsl/hsla — plus alpha for transparency. This lesson shows when to use each format and how to meet contrast requirements.",
    "objectives": [
      "Write hex and hsl color values",
      "Add transparency with rgba or hsla alpha",
      "Use CSS variables for brand colors",
      "Check contrast for accessible text"
    ],
    "whatIs": "### Color formats\n\n| Format | Example | When to use |\n|--------|---------|-------------|\n| Hex | `#2563eb` | Copy from Figma/design tools |\n| RGB | `rgb(37, 99, 235)` | Readable channels |\n| RGBA | `rgba(0,0,0,0.5)` | Overlays, shadows |\n| HSL | `hsl(220, 90%, 56%)` | Lighten/darken by changing L% |\n| Named | `steelblue` | Quick demos only |\n\n```css\n:root {\n  --primary: #2563eb;\n  --primary-dark: hsl(220, 90%, 40%);\n}\n.badge { background: var(--primary); color: white; }\n.overlay { background: rgba(0, 0, 0, 0.5); }\n```\n\n**WCAG contrast:** body text needs ~4.5:1 ratio against background. Light gray on white often fails.",
    "whyUse": "**Colors (Hex, RGB, HSL)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Colors (Hex, RGB, HSL) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Set hex from design",
        "body": "Copy #2563eb from Figma into CSS — most common workflow."
      },
      {
        "title": "Create HSL variant",
        "body": "Same hue, lower lightness = darker shade for hover states."
      },
      {
        "title": "Add rgba overlay",
        "body": "Semi-transparent black over hero images for readable white text."
      },
      {
        "title": "Define CSS variables",
        "body": ":root { --primary: ... } then var(--primary) everywhere."
      },
      {
        "title": "Check contrast",
        "body": "DevTools or WebAIM contrast checker — fix before shipping."
      }
    ],
    "example": "```css\n:root {\n  --primary: #2563eb;\n  --text: #1e293b;\n  --bg: #f8fafc;\n}\nbody { color: var(--text); background: var(--bg); }\n.badge { background: var(--primary); color: #fff; padding: 0.25rem 0.75rem; border-radius: 999px; }\n```",
    "realWorld": "Tailwind maps blue-500 to hex. Dark mode swaps CSS variables. Stripe's brand blue is defined once and reused.",
    "commonMistakes": "1. **Low contrast gray text** — fails accessibility audits\n2. **Only named colors** — limited palette\n3. **Forgetting alpha on overlays** — solid black hides content\n4. **Different hex for same brand** — use variables",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Colors (Hex, RGB, HSL) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Colors (Hex, RGB, HSL) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Colors (Hex, RGB, HSL): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Colors (Hex, RGB, HSL) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<span class=\"badge\">New</span>\n<div class=\"overlay\">Overlay text</div>",
      "css": ":root { --primary: #2563eb; }\nbody { padding: 2rem; font-family: system-ui; }\n.badge { background: var(--primary); color: white; padding: 0.25rem 0.75rem; border-radius: 999px; }\n.overlay { background: rgba(0,0,0,0.5); color: white; padding: 1rem; margin-top: 1rem; border-radius: 8px; }",
      "js": ""
    }
  },
  {
    "slug": "typography",
    "title": "Typography & Fonts",
    "track": "css",
    "level": "base",
    "order": 7,
    "estimatedMinutes": 32,
    "summary": "Typography controls readability — font stacks, size scale, weight, line-height, and measure. This lesson builds a professional type system with rem units and system fonts.",
    "objectives": [
      "Set font-family stacks with fallbacks",
      "Use rem for scalable font sizes",
      "Apply line-height 1.5–1.7 for body text",
      "Limit line length with max-width or ch units"
    ],
    "whatIs": "### Core typography properties\n\n```css\nbody {\n  font-family: system-ui, -apple-system, sans-serif;\n  font-size: 1rem;       /* relative to root, usually 16px */\n  line-height: 1.7;      /* unitless = multiplier */\n  color: #334155;\n  max-width: 65ch;       /* ~65 characters per line */\n}\n\nh1 {\n  font-size: 2.25rem;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n```\n\n| Unit | Relative to |\n|------|-------------|\n| **rem** | Root html font-size |\n| **em** | Parent element font-size |\n| **ch** | Width of \"0\" character — great for measure |\n\n**font-weight:** 400 normal, 500 medium, 700 bold.",
    "whyUse": "**Typography & Fonts** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Typography & Fonts when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "System font stack",
        "body": "system-ui loads instantly — no network request."
      },
      {
        "title": "rem scale",
        "body": "html { font-size: 16px; } h1 { font-size: 2.25rem; }"
      },
      {
        "title": "Line-height",
        "body": "1.6–1.7 for paragraphs; tighter (1.2) for large headings."
      },
      {
        "title": "Limit measure",
        "body": "max-width: 65ch prevents lines too long to read comfortably."
      },
      {
        "title": "Google Fonts optional",
        "body": "Link font, add to stack, use font-display: swap for performance."
      }
    ],
    "example": "```css\nbody {\n  font-family: system-ui, sans-serif;\n  font-size: 1rem;\n  line-height: 1.7;\n  max-width: 65ch;\n  margin: 0 auto;\n  padding: 2rem 1rem;\n}\nh1 { font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 700; }\n```",
    "realWorld": "Medium, MDN docs, and Stripe docs obsess over typographic scale. This DevLearn app uses Geist/system fonts.",
    "commonMistakes": "1. **px-only font sizes** — rem respects user zoom preferences\n2. **line-height: 1 on body** — cramped, hard to read\n3. **Too many web fonts** — hurts LCP performance\n4. **Full-width paragraphs on desktop** — lines too long",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Typography & Fonts by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Typography & Fonts example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Typography & Fonts: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Typography & Fonts to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<h1>Beautiful Typography</h1>\n<p>Good typography makes content easy to read. Use system fonts for speed and clarity.</p>",
      "css": "body { font-family: system-ui, sans-serif; color: #334155; line-height: 1.7; max-width: 60ch; margin: 2rem auto; padding: 0 1rem; }\nh1 { font-size: 2.25rem; color: #0f172a; letter-spacing: -0.02em; }",
      "js": ""
    }
  },
  {
    "slug": "text-styling",
    "title": "Text Alignment & Decoration",
    "track": "css",
    "level": "base",
    "order": 8,
    "estimatedMinutes": 26,
    "summary": "Text alignment, decoration, transform, and shadow polish UI copy and links. This lesson covers readable patterns and accessible focus states you must not remove.",
    "objectives": [
      "Use text-align for block content alignment",
      "Style links with hover and focus-visible",
      "Apply text-transform for labels",
      "Keep keyboard focus visible when removing underlines"
    ],
    "whatIs": "### Common text properties\n\n```css\n.hero { text-align: center; }\n\n.nav a {\n  text-decoration: none;\n  color: #2563eb;\n}\n.nav a:hover { text-decoration: underline; }\n.nav a:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n\n.label {\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.1em;\n}\n```\n\n**text-align** centers inline content inside a block — not the block itself on the page.\n\n**:focus-visible** shows focus ring for keyboard users, not mouse clicks — modern a11y pattern.",
    "whyUse": "**Text Alignment & Decoration** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Text Alignment & Decoration when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Center hero text",
        "body": "text-align: center on .hero block."
      },
      {
        "title": "Style nav links",
        "body": "Remove default underline, add color, restore underline on :hover."
      },
      {
        "title": "Add focus-visible",
        "body": "Keyboard tab must show clear outline — never outline: none without replacement."
      },
      {
        "title": "Uppercase labels",
        "body": "text-transform + letter-spacing for small caps feel."
      },
      {
        "title": "Skip justify on mobile",
        "body": "text-align: justify creates ugly word gaps on narrow screens."
      }
    ],
    "example": "```css\n.nav a { text-decoration: none; color: #2563eb; }\n.nav a:hover { text-decoration: underline; }\n.nav a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\n.label { text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.75rem; }\n```",
    "realWorld": "GitHub nav removes underlines but keeps color + focus rings. Marketing heroes center copy over gradients.",
    "commonMistakes": "1. **outline: none on links** — keyboard users lost\n2. **justify everywhere** — rivers of whitespace on mobile\n3. **Uppercase long paragraphs** — hard to read\n4. **Color-only link distinction** — add underline or bold for colorblind users",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Text Alignment & Decoration by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Text Alignment & Decoration example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Text Alignment & Decoration: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Text Alignment & Decoration to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
    "quiz": [
      {
        "question": "text-align: center centers…",
        "options": [
          "The page margin",
          "Inline content in a block",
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
      "html": "<nav class=\"nav\"><a href=\"#\">Home</a> <a href=\"#\">About</a></nav>\n<p class=\"label\">Featured</p>\n<h2 class=\"hero\">Welcome</h2>",
      "css": ".nav a { text-decoration: none; color: #2563eb; margin-right: 1rem; }\n.nav a:hover { text-decoration: underline; }\n.label { text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; color: #64748b; }\n.hero { text-align: center; margin-top: 1rem; }",
      "js": ""
    }
  },
  {
    "slug": "backgrounds",
    "title": "Backgrounds & Gradients",
    "track": "css",
    "level": "intermediate",
    "order": 9,
    "estimatedMinutes": 30,
    "summary": "Backgrounds include solid colors, images, gradients, and multi-layer stacks. This lesson teaches cover/contain, positioning, and keeping text readable over busy backgrounds.",
    "objectives": [
      "Set background-color and background-image",
      "Build linear-gradient heroes",
      "Use background-size cover and position center",
      "Ensure text contrast over images"
    ],
    "whatIs": "### Background properties\n\n```css\n.hero {\n  background-color: #1e293b;\n  background-image: linear-gradient(135deg, #2563eb, #7c3aed);\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  min-height: 40vh;\n  color: white;\n}\n```\n\n**Shorthand:** `background: #fff url(bg.jpg) center/cover no-repeat;`\n\n| Value | Effect |\n|-------|--------|\n| cover | Fill element, may crop image |\n| contain | Fit entire image, may letterbox |\n| repeat | Tiles by default — often set no-repeat |\n\nLayer gradients over images: `background: linear-gradient(...), url(...);`",
    "whyUse": "**Backgrounds & Gradients** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Backgrounds & Gradients when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Solid background",
        "body": "background-color on section — simplest layer."
      },
      {
        "title": "Linear gradient",
        "body": "linear-gradient(135deg, color1, color2) — no image file needed."
      },
      {
        "title": "Background image",
        "body": "url() with cover and center for photo heroes."
      },
      {
        "title": "Readable text",
        "body": "Add rgba overlay or text-shadow when image is busy."
      },
      {
        "title": "Shorthand practice",
        "body": "Combine color, image, position/size, repeat in one background property."
      }
    ],
    "example": "```css\n.card {\n  background: linear-gradient(145deg, #1e40af, #3b82f6);\n  color: white;\n  padding: 2rem;\n  border-radius: 12px;\n}\n.photo-hero {\n  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(\"hero.jpg\") center/cover;\n}\n```",
    "realWorld": "Linear and Stripe use gradient heroes. Spotify dark UI relies on background-color + album art layers.",
    "commonMistakes": "1. **Huge unoptimized images** — slow LCP\n2. **Busy bg, no overlay** — unreadable text\n3. **Forgetting no-repeat** — images tile unexpectedly\n4. **Fixed background on mobile** — janky scroll on iOS",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Backgrounds & Gradients by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Backgrounds & Gradients example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Backgrounds & Gradients: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Backgrounds & Gradients to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<div class=\"card\"><h2>Gradient Card</h2><p>Beautiful background</p></div>",
      "css": ".card { background: linear-gradient(135deg, #1e40af, #7c3aed); color: white; padding: 2rem; border-radius: 12px; font-family: system-ui; }",
      "js": ""
    }
  },
  {
    "slug": "display-positioning",
    "title": "Display & Positioning",
    "track": "css",
    "level": "base",
    "order": 10,
    "estimatedMinutes": 34,
    "summary": "display controls layout mode; position places elements relative to flow, ancestors, or viewport. This lesson covers static through sticky and when to reach for flex instead.",
    "objectives": [
      "Use display block, inline, inline-block, none",
      "Position absolute inside relative parent",
      "Build fixed nav or floating action button",
      "Apply z-index with non-static position"
    ],
    "whatIs": "### display values\n\n| Value | Behavior |\n|-------|----------|\n| block | Full width, new line |\n| inline | Flows with text, no width/height |\n| inline-block | Inline flow, accepts width/height |\n| none | Removed from layout entirely |\n| flex / grid | Modern layout (next lessons) |\n\n### position values\n\n```css\n.parent { position: relative; }\n.badge {\n  position: absolute;\n  top: -8px; right: -8px;\n}\n.fab {\n  position: fixed;\n  bottom: 20px; right: 20px;\n}\n.sticky-header {\n  position: sticky;\n  top: 0;\n}\n```\n\n**absolute** positions vs nearest ancestor with position ≠ static.",
    "whyUse": "**Display & Positioning** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**relative** parent for **absolute** children. **fixed** for viewport UI. **sticky** for section headers. Prefer flex/grid for main layout, position for overlays.",
    "steps": [
      {
        "title": "display: none toggle",
        "body": "Removes element from layout — use for menus and modals hidden by default."
      },
      {
        "title": "relative anchor",
        "body": "Parent position: relative creates positioning context."
      },
      {
        "title": "absolute badge",
        "body": "top/right offset from parent corner — notification dots."
      },
      {
        "title": "fixed FAB",
        "body": "Stays on screen while scrolling — cookie banners, chat widgets."
      },
      {
        "title": "z-index stacking",
        "body": "Only works when position is not static — layer modals above content."
      }
    ],
    "example": "```css\n.card { position: relative; padding: 2rem; }\n.badge {\n  position: absolute;\n  top: -8px; right: -8px;\n  background: #ef4444;\n  color: white;\n  border-radius: 50%;\n  width: 24px; height: 24px;\n}\n.fab { position: fixed; bottom: 20px; right: 20px; }\n```",
    "realWorld": "Every modal overlay uses fixed + inset: 0. E-commerce cart badges use absolute on relative product cards.",
    "commonMistakes": "1. **Absolute without relative parent** — positions vs viewport unexpectedly\n2. **z-index without position** — no effect\n3. **Fixed on iOS** — address bar scroll quirks\n4. **Using float for layout** — legacy; use flex/grid",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply layout CSS for Display & Positioning.\n\n**Part A — Structure** — Add HTML with header, main, footer. Style with flex or grid in Live Demo.\n\n**Part B — Spacing** — Adjust margin/padding/gap until layout matches a sketch you draw.\n\n**Part C — Responsive** — Resize preview. Add one media query fixing mobile breakage.\n\n**Done when:** Layout works at desktop and mobile widths.",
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
      "html": "<div class=\"parent\">Card <span class=\"badge\">3</span></div>\n<button class=\"fab\">+</button>",
      "css": ".parent { position: relative; background: #e0f2fe; padding: 2rem; border-radius: 8px; font-family: system-ui; }\n.badge { position: absolute; top: -8px; right: -8px; background: #ef4444; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; }\n.fab { position: fixed; bottom: 20px; right: 20px; width: 48px; height: 48px; border-radius: 50%; background: #2563eb; color: white; border: none; font-size: 24px; cursor: pointer; }",
      "js": ""
    }
  },
  {
    "slug": "flexbox",
    "title": "Flexbox",
    "track": "css",
    "level": "base",
    "order": 11,
    "estimatedMinutes": 36,
    "summary": "Flexbox lays out items in one dimension — rows or columns. This lesson builds nav bars, centered heroes, and equal columns with justify-content, align-items, and gap.",
    "objectives": [
      "Create a flex container with display: flex",
      "Align on main axis with justify-content",
      "Align on cross axis with align-items",
      "Use gap and flex-wrap for responsive rows"
    ],
    "whatIs": "### Flex container + items\n\n```css\n.nav {\n  display: flex;\n  justify-content: space-between;  /* main axis */\n  align-items: center;             /* cross axis */\n  gap: 1rem;\n  padding: 1rem;\n}\n\n.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.card { flex: 1; min-width: 200px; }\n```\n\n| Property | Axis |\n|----------|------|\n| flex-direction: row / column | Defines main axis |\n| justify-content | Main axis alignment |\n| align-items | Cross axis alignment |\n| gap | Space between items (modern) |\n\n**flex: 1** — grow to fill available space equally.",
    "whyUse": "**Flexbox** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Flexbox when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "display: flex on parent",
        "body": "Children become flex items — parent controls alignment."
      },
      {
        "title": "space-between nav",
        "body": "Logo left, links right — classic pattern."
      },
      {
        "title": "Center hero",
        "body": "justify-content: center; align-items: center; min-height: 50vh;"
      },
      {
        "title": "gap over margins",
        "body": "gap: 1rem — cleaner than margin-right on every child."
      },
      {
        "title": "flex-wrap",
        "body": "Cards wrap to next row on narrow screens."
      }
    ],
    "example": "```css\n.nav { display: flex; justify-content: space-between; align-items: center; }\n.cards { display: flex; gap: 1rem; flex-wrap: wrap; }\n.card { flex: 1 1 200px; padding: 1.5rem; background: #3b82f6; color: white; border-radius: 8px; }\n```",
    "realWorld": "Bootstrap navbar, every React component library toolbar, and this app's sidebar use flexbox.",
    "commonMistakes": "1. **Flex on children only** — must be on parent container\n2. **Default align-items: stretch** — can stretch cards oddly\n3. **Flex for full page 2D grid** — CSS Grid is clearer\n4. **Forgetting min-width on flex items** — text overflow bugs",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Center a card horizontally and vertically with Flexbox.\n\n**Part A — Layout** — Add CSS:\n```css\n.wrap { display:flex; min-height:100vh; justify-content:center; align-items:center; }\n.card { padding:2rem; border:1px solid #ccc; }\n```\n\n**Part B — Experiment** — Change `justify-content` to `flex-start`, then `space-between`. Describe what moved.\n\n**Part C — Real UI** — Add a row of 3 buttons inside `.card` with `gap: 0.5rem`. Keep them centered as a group.\n\n**Done when:** Card stays centered; you can explain justify vs align axes.",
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
      "html": "<nav class=\"nav\"><span>Logo</span><div class=\"links\"><a href=\"#\">Home</a><a href=\"#\">About</a></div></nav>\n<div class=\"cards\"><div class=\"card\">A</div><div class=\"card\">B</div><div class=\"card\">C</div></div>",
      "css": ".nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #1e293b; color: white; font-family: system-ui; }\n.links a { color: #93c5fd; margin-left: 1rem; text-decoration: none; }\n.cards { display: flex; gap: 1rem; padding: 1rem; }\n.card { flex: 1; padding: 1.5rem; background: #3b82f6; color: white; text-align: center; border-radius: 8px; }",
      "js": ""
    }
  },
  {
    "slug": "css-grid",
    "title": "CSS Grid",
    "track": "css",
    "level": "base",
    "order": 12,
    "estimatedMinutes": 36,
    "summary": "CSS Grid defines two-dimensional layouts with rows and columns. This lesson covers fr units, gap, spanning cells, and auto-fit responsive galleries.",
    "objectives": [
      "Create grid with template-columns and gap",
      "Use fr units for flexible columns",
      "Span cells with grid-column",
      "Build responsive columns with auto-fit minmax"
    ],
    "whatIs": "### Grid basics\n\n```css\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n.wide { grid-column: span 2; }\n\n/* Responsive without media query */\n.auto {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1rem;\n}\n```\n\n**1fr** = one fraction of free space — splits remaining width equally.\n\n**grid-template-areas** names regions for readable page layouts:\n\n```css\n.layout {\n  display: grid;\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\"\n    \"footer footer\";\n  grid-template-columns: 200px 1fr;\n}\n```",
    "whyUse": "**CSS Grid** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Grid when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "display: grid",
        "body": "Container defines both row and column tracks."
      },
      {
        "title": "repeat(3, 1fr)",
        "body": "Three equal columns — fr splits free space."
      },
      {
        "title": "Span columns",
        "body": "grid-column: span 2 — featured item twice as wide."
      },
      {
        "title": "auto-fit minmax",
        "body": "Columns wrap automatically as viewport shrinks."
      },
      {
        "title": "Combine with flex",
        "body": "Grid for page shell; flex for toolbar inside a cell."
      }
    ],
    "example": "```css\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n.wide { grid-column: span 2; }\n.responsive {\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n}\n```",
    "realWorld": "Pinterest-style layouts, CSS Grid on roadmap.sh portfolio project, admin UIs with sidebar + main.",
    "commonMistakes": "1. **Grid for single row** — flex is simpler\n2. **Fixed px columns on mobile** — use minmax\n3. **Ignoring gap** — margin hacks on grid items unnecessary\n4. **Not naming areas** — grid-template-areas improves readability",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Apply layout CSS for CSS Grid.\n\n**Part A — Structure** — Add HTML with header, main, footer. Style with flex or grid in Live Demo.\n\n**Part B — Spacing** — Adjust margin/padding/gap until layout matches a sketch you draw.\n\n**Part C — Responsive** — Resize preview. Add one media query fixing mobile breakage.\n\n**Done when:** Layout works at desktop and mobile widths.",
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
      "html": "<div class=\"grid\"><div class=\"cell\">A</div><div class=\"cell wide\">B (wide)</div><div class=\"cell\">C</div><div class=\"cell\">D</div><div class=\"cell\">E</div><div class=\"cell\">F</div></div>",
      "css": ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding: 2rem; font-family: system-ui; }\n.cell { background: #8b5cf6; color: white; padding: 2rem; text-align: center; border-radius: 8px; }\n.wide { grid-column: span 2; background: #6d28d9; }",
      "js": ""
    }
  },
  {
    "slug": "responsive-design",
    "title": "Responsive Design & Media Queries",
    "track": "css",
    "level": "intermediate",
    "order": 13,
    "estimatedMinutes": 34,
    "summary": "Responsive design adapts layouts to screen size with fluid units, media queries, and mobile-first CSS. This lesson builds breakpoints and fluid typography with clamp().",
    "objectives": [
      "Write min-width media queries mobile-first",
      "Use %, rem, vw, and clamp for fluid sizing",
      "Test layouts in DevTools device mode",
      "Pair CSS with viewport meta tag in HTML"
    ],
    "whatIs": "### Mobile-first media queries\n\n```css\n/* Base = mobile */\n.container { padding: 1rem; }\n.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }\n\n@media (min-width: 768px) {\n  .container { max-width: 720px; margin: 0 auto; }\n  .grid { grid-template-columns: 1fr 1fr; }\n}\n\n@media (min-width: 1024px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}\n\nh1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n```\n\n**HTML requirement:**\n\n```html\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n```\n\nWithout viewport meta, mobile browsers zoom out to desktop width.",
    "whyUse": "**Responsive Design & Media Queries** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Responsive Design & Media Queries when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Mobile-first base",
        "body": "Single column, readable padding — default styles."
      },
      {
        "title": "min-width breakpoints",
        "body": "Add complexity as screen grows — cleaner than max-width desktop-first."
      },
      {
        "title": "Fluid typography",
        "body": "clamp(min, preferred, max) reduces breakpoint count for headings."
      },
      {
        "title": "DevTools device toolbar",
        "body": "Test iPhone, iPad widths — catch overflow early."
      },
      {
        "title": "Hide/show per breakpoint",
        "body": ".sidebar { display: none; } then display: block at 768px."
      }
    ],
    "example": "```css\nh1 { font-size: clamp(1.5rem, 4vw, 2.5rem); }\n.grid { grid-template-columns: 1fr; gap: 1rem; }\n@media (min-width: 600px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}\n@media (min-width: 900px) {\n  .grid { grid-template-columns: repeat(4, 1fr); }\n}\n```",
    "realWorld": "roadmap.sh portfolio project requires responsive nav and contact form. Every SaaS marketing site is mobile-first.",
    "commonMistakes": "1. **Desktop-first max-width** — harder to maintain\n2. **Missing viewport meta** — mobile shows tiny desktop site\n3. **Too many breakpoints** — 3–4 is enough\n4. **Horizontal overflow** — fixed widths break mobile; use max-width: 100%",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Responsive Design & Media Queries by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Responsive Design & Media Queries example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Responsive Design & Media Queries: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Responsive Design & Media Queries to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<h1>Responsive</h1>\n<div class=\"grid\"><div class=\"cell\">1</div><div class=\"cell\">2</div><div class=\"cell\">3</div><div class=\"cell\">4</div></div>",
      "css": "h1 { font-size: clamp(1.5rem, 4vw, 2.5rem); font-family: system-ui; padding: 1rem; }\n.grid { display: grid; grid-template-columns: 1fr; gap: 1rem; padding: 1rem; }\n.cell { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 8px; }\n@media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } }",
      "js": ""
    }
  },
  {
    "slug": "css-variables",
    "title": "CSS Variables (Custom Properties)",
    "track": "css",
    "level": "intermediate",
    "order": 14,
    "estimatedMinutes": 30,
    "summary": "CSS custom properties (--name) store reusable values that cascade and update at runtime — perfect for themes, spacing scales, and dark mode without Sass.",
    "objectives": [
      "Declare variables on :root and scoped blocks",
      "Use var() with fallback values",
      "Override variables for dark theme",
      "Combine variables with calc()"
    ],
    "whatIs": "### Custom properties vs Sass variables\n\n```css\n:root {\n  --color-primary: #2563eb;\n  --color-text: #0f172a;\n  --color-bg: #ffffff;\n  --spacing-md: 1rem;\n  --radius: 8px;\n}\n\n.button {\n  background: var(--color-primary);\n  color: white;\n  padding: var(--spacing-md);\n  border-radius: var(--radius);\n}\n\n.dark {\n  --color-text: #f1f5f9;\n  --color-bg: #0f172a;\n}\n```\n\n**CSS variables cascade and inherit** — change on `.dark` and all descendants update. Sass variables compile away; CSS variables work in the browser at runtime.\n\n**Fallback:** `var(--missing, blue)` uses blue if undefined.",
    "whyUse": "- **Theme switching** — toggle class, update dozens of colors\n- **Design tokens** — Figma → CSS pipeline\n- **DRY spacing** — one scale for padding/margin\n- **Runtime updates** — JS can set document.documentElement.style",
    "whenToUse": "**Reach for CSS Variables (Custom Properties) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Define on :root",
        "body": "Global tokens: colors, spacing, radius — naming convention --color-, --spacing-."
      },
      {
        "title": "Consume with var()",
        "body": "Replace hex in components with var(--color-primary)."
      },
      {
        "title": "Add fallbacks",
        "body": "var(--accent, #2563eb) — safe if variable missing."
      },
      {
        "title": "Dark theme override",
        "body": "html.dark { --color-bg: #0f172a; } — no duplicate rules."
      },
      {
        "title": "Scope locally",
        "body": ".card { --card-bg: #f8fafc; background: var(--card-bg); }"
      }
    ],
    "example": "```css\n:root {\n  --bg: #f8fafc;\n  --text: #0f172a;\n  --accent: #2563eb;\n}\nbody { background: var(--bg); color: var(--text); }\n.btn { background: var(--accent); color: #fff; padding: 0.5rem 1rem; border: none; border-radius: 6px; }\nhtml.dark { --bg: #0f172a; --text: #f1f5f9; --accent: #60a5fa; }\n```",
    "realWorld": "shadcn/ui and this DevLearn app theme via CSS variables. Dark mode toggles class on html element.",
    "commonMistakes": "1. **No fallback on var()** — broken color if typo in name\n2. **Chaotic naming** — use consistent prefixes\n3. **Expecting Sass math** — use calc(var(--spacing) * 2)\n4. **Redefining everywhere** — centralize on :root",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Practice declaring and using variables for CSS Variables (Custom Properties).\n\n**Part A — Predict** — Write 3 lines using `const` and `let`. Predict console output before running in Live Demo.\n\n**Part B — Build** — Model a real value (price, username, count). Reassign only what should change.\n\n**Part C — Verify** — Intentionally reassign a const. Read the error and fix.\n\n**Done when:** Code runs without errors; you can explain const vs let.",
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
      "html": "<button class=\"btn\">Primary</button>\n<p>Themed with CSS variables</p>",
      "css": ":root { --bg: #f8fafc; --text: #0f172a; --accent: #2563eb; }\nbody { background: var(--bg); color: var(--text); font-family: system-ui; padding: 2rem; }\n.btn { background: var(--accent); color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; }",
      "js": ""
    }
  },
  {
    "slug": "pseudo-classes-elements",
    "title": "Pseudo-classes & Pseudo-elements",
    "track": "css",
    "level": "intermediate",
    "order": 15,
    "estimatedMinutes": 32,
    "summary": "Pseudo-classes target element states; pseudo-elements style generated parts of an element. This lesson covers :hover, :focus-visible, :nth-child, and ::before/::after.",
    "objectives": [
      "Style :hover, :focus, and :focus-visible",
      "Use :nth-child for zebra tables",
      "Add decorative ::after content",
      "Style form :valid and :invalid states"
    ],
    "whatIs": "### Pseudo-classes (single colon) — state\n\n```css\na:hover { color: #1d4ed8; }\nbutton:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\ntr:nth-child(even) { background: #f8fafc; }\ninput:invalid { border-color: #ef4444; }\nli:not(.skip) { margin-bottom: 0.5rem; }\n```\n\n### Pseudo-elements (double colon) — generated parts\n\n```css\n.required-label::after {\n  content: \" *\";\n  color: #ef4444;\n}\n.link::after { content: \" →\"; }\n::selection { background: #bfdbfe; }\n```\n\n**::before/::after require content** — even `content: \"\"` for decorative boxes.",
    "whyUse": "**Pseudo-classes & Pseudo-elements** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Pseudo-classes & Pseudo-elements when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Hover states",
        "body": "Darken background or underline links on :hover."
      },
      {
        "title": "Focus-visible",
        "body": "Keyboard focus ring — not on mouse click in supporting browsers."
      },
      {
        "title": "Zebra stripes",
        "body": "tr:nth-child(even) — alternating row backgrounds."
      },
      {
        "title": "::after arrows",
        "body": "content: ' →' on .link — decorative, aria-hidden on icon if needed."
      },
      {
        "title": "Form validation",
        "body": ":invalid border color — pair with visible error text, not color alone."
      }
    ],
    "example": "```css\na:hover { color: #1d4ed8; }\na:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\ntr:nth-child(even) { background: #f1f5f9; }\n.link::after { content: \" →\"; }\n```",
    "realWorld": "Design systems document hover/focus for every component. GitHub tables use nth-child striping.",
    "commonMistakes": "1. **:hover only, no :focus** — keyboard users excluded\n2. **::before without content** — rule does nothing\n3. **Color-only :invalid** — add text for screen readers\n4. **Overusing generated content** — critical info belongs in HTML",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Pseudo-classes & Pseudo-elements by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Pseudo-classes & Pseudo-elements example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Pseudo-classes & Pseudo-elements: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Pseudo-classes & Pseudo-elements to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<table><tr><th>Name</th><th>Score</th></tr><tr><td>Alice</td><td>95</td></tr><tr><td>Bob</td><td>88</td></tr><tr><td>Carol</td><td>92</td></tr></table>\n<a class=\"link\" href=\"#\">Learn more</a>",
      "css": "table { border-collapse: collapse; width: 100%; font-family: system-ui; margin-bottom: 1rem; }\nth, td { border: 1px solid #e2e8f0; padding: 0.5rem; }\ntr:nth-child(even) { background: #f8fafc; }\n.link { color: #2563eb; text-decoration: none; }\n.link::after { content: ' →'; }\n.link:hover { color: #1d4ed8; }",
      "js": ""
    }
  },
  {
    "slug": "transitions",
    "title": "CSS Transitions",
    "track": "css",
    "level": "intermediate",
    "order": 16,
    "estimatedMinutes": 28,
    "summary": "Transitions animate property changes between two states over time — hover effects, fades, and micro-interactions without @keyframes.",
    "objectives": [
      "Set transition-property, duration, timing-function",
      "Animate hover color and transform",
      "Avoid transition: all for performance",
      "Prefer transform and opacity over width/height"
    ],
    "whatIs": "### How transitions work\n\n```css\n.button {\n  background: #2563eb;\n  transition: background 0.25s ease, transform 0.2s ease;\n}\n.button:hover {\n  background: #1d4ed8;\n  transform: translateY(-2px);\n}\n\n.card {\n  transition: box-shadow 0.3s ease, transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 24px rgba(0,0,0,0.15);\n}\n```\n\nTransitions need **start state** and **end state** — they interpolate between them. Duration sweet spot: **150–300ms**.\n\n| timing-function | Feel |\n|-----------------|------|\n| ease | Default, natural |\n| ease-out | Fast start, slow end — good for entrances |\n| cubic-bezier(...) | Custom curves |",
    "whyUse": "**CSS Transitions** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Transitions when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Pick specific properties",
        "body": "transition: background 0.25s — not transition: all."
      },
      {
        "title": "Set duration",
        "body": "0.2s snappy UI, 0.5s+ feels sluggish."
      },
      {
        "title": "Define end state",
        "body": ":hover or .is-open class changes properties."
      },
      {
        "title": "Use transform",
        "body": "translateY lift instead of animating top/margin."
      },
      {
        "title": "Respect reduced motion",
        "body": "@media (prefers-reduced-motion: reduce) { transition: none; }"
      }
    ],
    "example": "```css\n.btn {\n  background: #2563eb;\n  transition: background 0.25s ease, transform 0.2s ease;\n}\n.btn:hover { background: #1d4ed8; transform: translateY(-2px); }\n.card { transition: transform 0.3s ease, box-shadow 0.3s ease; }\n.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }\n```",
    "realWorld": "Stripe buttons, Material ripple-adjacent hovers, Apple product cards use subtle transitions.",
    "commonMistakes": "1. **transition: all** — animates everything, janky\n2. **Too slow (1s+)** — feels laggy\n3. **Width/height transitions** — layout thrashing each frame\n4. **No reduced-motion fallback** — accessibility issue",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CSS Transitions by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the CSS Transitions example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CSS Transitions: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CSS Transitions to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<button class=\"btn\">Hover me</button>\n<div class=\"card\">Card with hover lift</div>",
      "css": ".btn { background: #2563eb; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; transition: background 0.25s ease; font-family: system-ui; }\n.btn:hover { background: #1d4ed8; }\n.card { margin-top: 1.5rem; padding: 2rem; background: #f1f5f9; border-radius: 12px; transition: transform 0.3s ease, box-shadow 0.3s ease; }\n.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }",
      "js": ""
    }
  },
  {
    "slug": "transforms",
    "title": "CSS Transforms",
    "track": "css",
    "level": "intermediate",
    "order": 17,
    "estimatedMinutes": 28,
    "summary": "Transform moves, scales, rotates, and skews elements visually without changing document flow — ideal for hovers, spinners, and centered modals.",
    "objectives": [
      "Use translate, scale, and rotate",
      "Combine multiple transform functions",
      "Set transform-origin for pivot point",
      "Pair transforms with transitions"
    ],
    "whatIs": "### Transform functions\n\n```css\n.center {\n  position: absolute;\n  top: 50%; left: 50%;\n  transform: translate(-50%, -50%);\n}\n\n.card:hover { transform: scale(1.05); }\n.icon { transform: rotate(45deg); }\n.chevron { transform: rotate(90deg); transform-origin: center; }\n```\n\n**Does not reflow** — siblings stay put. GPU compositor often handles transform + opacity.\n\n```css\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n.spinner { animation: spin 1s linear infinite; }\n```\n\n**transform-origin:** top left, center, 50% 100% — changes rotation/scale pivot.",
    "whyUse": "**CSS Transforms** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Transforms when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "translate for movement",
        "body": "translateY(-4px) lifts card — no layout shift."
      },
      {
        "title": "scale on hover",
        "body": "scale(1.05) subtle zoom — avoid extreme values (blurry text)."
      },
      {
        "title": "rotate icons",
        "body": "Chevron, hamburger-to-X menu animations."
      },
      {
        "title": "transform-origin",
        "body": "top left for door-hinge rotation effect."
      },
      {
        "title": "Combine functions",
        "body": "transform: translate(-50%, -50%) scale(1.1) — order matters."
      }
    ],
    "example": "```css\n.box { transition: transform 0.3s; }\n.box:hover { transform: scale(1.05); }\n.diamond { display: inline-block; transform: rotate(45deg); }\n.modal-center {\n  position: fixed;\n  top: 50%; left: 50%;\n  transform: translate(-50%, -50%);\n}\n```",
    "realWorld": "Hamburger menu → X icon uses rotate. Image galleries zoom with scale on hover.",
    "commonMistakes": "1. **Margin for hover move** — causes layout jump\n2. **Wrong transform-origin** — rotation looks off-center\n3. **Large scale values** — blurry text on cards\n4. **Forgetting will-change sparingly** — overuse hurts memory",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CSS Transforms by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the CSS Transforms example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CSS Transforms: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CSS Transforms to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<div class=\"box\">Hover to scale</div>\n<div class=\"diamond\">◆</div>",
      "css": ".box { display: inline-block; padding: 2rem; background: #3b82f6; color: white; border-radius: 8px; transition: transform 0.3s; font-family: system-ui; margin: 1rem; }\n.box:hover { transform: scale(1.05); }\n.diamond { display: inline-block; margin: 1rem; font-size: 2rem; color: #8b5cf6; transform: rotate(45deg); }",
      "js": ""
    }
  },
  {
    "slug": "animations-keyframes",
    "title": "Animations & @keyframes",
    "track": "css",
    "level": "advanced",
    "order": 18,
    "estimatedMinutes": 32,
    "summary": "Animations run multi-step motion defined by @keyframes — loaders, pulses, and entrance effects that transitions cannot express.",
    "objectives": [
      "Define @keyframes with from/to or percentages",
      "Apply animation shorthand with duration and iteration",
      "Use animation-fill-mode: forwards",
      "Respect prefers-reduced-motion"
    ],
    "whatIs": "### @keyframes + animation\n\n```css\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(10px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.enter {\n  animation: fadeIn 0.6s ease forwards;\n}\n\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n.loader {\n  animation: spin 0.8s linear infinite;\n}\n\n@keyframes pulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.5; }\n}\n```\n\n| Property | Purpose |\n|----------|---------|\n| animation-duration | How long one cycle runs |\n| animation-iteration-count | infinite for spinners |\n| animation-fill-mode | forwards keeps end state |\n| animation-direction | alternate for bounce |",
    "whyUse": "**Animations & @keyframes** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Animations & @keyframes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Write keyframes",
        "body": "@keyframes name { from {} to {} } or 0%, 50%, 100%."
      },
      {
        "title": "Apply animation",
        "body": "animation: name duration timing-function count;"
      },
      {
        "title": "Spinner pattern",
        "body": "Border trick + rotate 360deg linear infinite."
      },
      {
        "title": "forwards fill",
        "body": "Keeps opacity: 1 after fadeIn completes."
      },
      {
        "title": "Reduced motion",
        "body": "@media (prefers-reduced-motion: reduce) { animation: none; }"
      }
    ],
    "example": "```css\n@keyframes spin { to { transform: rotate(360deg); } }\n.loader {\n  width: 40px; height: 40px;\n  border: 4px solid #e2e8f0;\n  border-top-color: #2563eb;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\n.fade { animation: fadeIn 0.8s ease; }\n```",
    "realWorld": "Slack loading dots, YouTube progress shimmer, skeleton screens on social apps.",
    "commonMistakes": "1. **Animations everywhere** — distracting UX\n2. **Ignoring prefers-reduced-motion** — vestibular disorders\n3. **Confusing with transitions** — transitions = 2 states; keyframes = many steps\n4. **Heavy properties in keyframes** — prefer transform/opacity",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Animations & @keyframes by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the Animations & @keyframes example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Animations & @keyframes: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Animations & @keyframes to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<div class=\"loader\"></div>\n<p class=\"fade\">Animated content</p>",
      "css": ".loader { width: 40px; height: 40px; border: 4px solid #e2e8f0; border-top-color: #2563eb; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 2rem; }\n@keyframes spin { to { transform: rotate(360deg); } }\n.fade { font-family: system-ui; animation: fadeIn 0.8s ease; }\n@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }",
      "js": ""
    }
  },
  {
    "slug": "z-index-stacking",
    "title": "Z-Index & Stacking Context",
    "track": "css",
    "level": "advanced",
    "order": 19,
    "estimatedMinutes": 28,
    "summary": "z-index controls paint order within stacking contexts — essential for modals, dropdowns, and tooltips. Without context knowledge, z-index: 9999 still hides behind parents.",
    "objectives": [
      "Apply z-index only on positioned elements",
      "Define a z-index scale for your design system",
      "Build modal overlay pattern",
      "Identify what creates new stacking contexts"
    ],
    "whatIs": "### z-index basics\n\n```css\n.dropdown {\n  position: absolute;\n  z-index: 100;\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0,0,0,0.5);\n  z-index: 1000;\n}\n.modal {\n  position: relative;\n  z-index: 1001;\n}\n```\n\n**z-index ignored on position: static.**\n\n### Stacking contexts\n\nNew context created by: `opacity < 1`, `transform`, `filter`, `isolation: isolate`, positioned element with z-index.\n\nChild z-index: 9999 **cannot escape** parent's lower context.\n\n**Suggested scale:**\n- Content: 0\n- Dropdown: 100\n- Sticky header: 200\n- Modal: 1000\n- Toast: 1100",
    "whyUse": "**Z-Index & Stacking Context** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Z-Index & Stacking Context when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "position + z-index",
        "body": "Both required — static elements ignore z-index."
      },
      {
        "title": "Document scale",
        "body": "Write z-index tokens in design system — modal: 1000."
      },
      {
        "title": "Modal pattern",
        "body": "Fixed overlay + centered dialog above content."
      },
      {
        "title": "Find trapping context",
        "body": "Parent with transform creates context — child cannot beat outside sibling."
      },
      {
        "title": "Avoid 99999",
        "body": "Increment scale — toast above modal above dropdown."
      }
    ],
    "example": "```css\n.overlay {\n  position: fixed; inset: 0;\n  background: rgba(0,0,0,0.4);\n  z-index: 1000;\n  display: flex; align-items: center; justify-content: center;\n}\n.modal { background: white; padding: 2rem; border-radius: 12px; z-index: 1001; }\n```",
    "realWorld": "Radix UI, Headless UI, and Material modals manage z-index and focus trap together.",
    "commonMistakes": "1. **z-index without position** — no effect\n2. **99999 everywhere** — unmaintainable\n3. **Transform on parent** — traps high z-index children\n4. **Multiple fixed overlays** — document order matters within same context",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Z-Index & Stacking Context by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Z-Index & Stacking Context example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Z-Index & Stacking Context: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Z-Index & Stacking Context to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<div class=\"card\">Card <div class=\"dropdown\">Menu</div></div>\n<div class=\"overlay\"><div class=\"modal\">Modal</div></div>",
      "css": ".card { position: relative; background: #f1f5f9; padding: 2rem; margin: 2rem; font-family: system-ui; }\n.dropdown { position: absolute; top: 100%; left: 0; background: white; border: 1px solid #e2e8f0; padding: 0.5rem 1rem; z-index: 10; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }\n.overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 100; display: flex; align-items: center; justify-content: center; }\n.modal { background: white; padding: 2rem; border-radius: 12px; z-index: 101; }",
      "js": ""
    }
  },
  {
    "slug": "css-functions",
    "title": "CSS Functions (calc, clamp, min, max)",
    "track": "css",
    "level": "advanced",
    "order": 20,
    "estimatedMinutes": 28,
    "summary": "calc(), clamp(), min(), and max() compute dynamic CSS values — fluid typography and layouts with fewer media queries.",
    "objectives": [
      "Use calc() to mix units safely",
      "Build fluid type with clamp()",
      "Center containers with min()",
      "Combine functions with CSS variables"
    ],
    "whatIs": "**CSS Functions (calc, clamp, min, max)** is a core topic in CSS styling and layout. calc(), clamp(), min(), and max() — dynamic values that mix units and create fluid layouts.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. CSS Functions (calc, clamp, min, max) affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.hero h1 { font-size: clamp(2rem, 5vw, 4rem); }\n.layout { width: min(100% - 2rem, 1100px); margin: 0 auto; }\n\n<h1>Fluid Heading</h1>\n<div class='container'><p>Responsive container width</p></div>\n\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); font-family: system-ui; padding: 1rem; }\n.container { width: min(90%, 800px); margin: 0 auto; padding: 1rem; background: #f1f5f9; border-radius: 8px; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CSS Functions (calc, clamp, min, max) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CSS Functions (calc, clamp, min, max)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Functions (calc, clamp, min, max) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "calc() mixed units",
        "body": "calc(50% - 20px) — percentage minus fixed gutter."
      },
      {
        "title": "clamp for headings",
        "body": "clamp(1.5rem, 4vw, 3rem) — scales smoothly with bounds."
      },
      {
        "title": "min() for containers",
        "body": "min(100% - 2rem, 1100px) — centered readable width."
      },
      {
        "title": "Spaces in calc",
        "body": "Missing spaces break the entire declaration."
      },
      {
        "title": "With variables",
        "body": "calc(var(--sidebar-width) + 1rem)"
      }
    ],
    "example": "```css\nh1 { font-size: clamp(1.5rem, 4vw, 3rem); }\n.container { width: min(90%, 800px); margin: 0 auto; padding: 1rem; }\n.main { width: calc(100% - var(--sidebar, 200px)); }\n```",
    "realWorld": "Modern CSS layout articles recommend clamp over many breakpoints. iOS safe-area uses env() with max().",
    "commonMistakes": "1. **calc(100%-2rem)** — missing spaces breaks rule\n2. **clamp with min === max** — pointless\n3. **vw-only body text** — too small on mobile without clamp min\n4. **Division in old browsers** — calc(a / b) needs space around /",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Write functions that demonstrate CSS Functions (calc, clamp, min, max).\n\n**Part A — Named function** — Create a function with 2 parameters and a return value. Call it twice with different args.\n\n**Part B — Arrow** — Rewrite as arrow function. Confirm identical results.\n\n**Part C — Composition** — Call your function inside another function. Log final result.\n\n**Done when:** All calls return expected values.\n\n**Bonus:** Add JSDoc comment describing params and return.",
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
      "html": "<h1>Fluid Heading</h1>\n<div class='container'><p>Responsive container width</p></div>",
      "css": "h1 { font-size: clamp(1.5rem, 4vw, 3rem); font-family: system-ui; padding: 1rem; }\n.container { width: min(90%, 800px); margin: 0 auto; padding: 1rem; background: #f1f5f9; border-radius: 8px; }",
      "js": ""
    }
  },
  {
    "slug": "container-queries",
    "title": "Container Queries",
    "track": "css",
    "level": "advanced",
    "order": 21,
    "estimatedMinutes": 28,
    "summary": "Container queries style components based on parent width — not viewport — so cards adapt in sidebars and main columns alike.",
    "objectives": [
      "Set container-type on wrapper",
      "Write @container min-width rules",
      "Compare container vs media queries",
      "Provide base layout fallback"
    ],
    "whatIs": "**Container Queries** is a core topic in CSS styling and layout. Style components based on their container size — not just viewport — for truly reusable cards.\n\n### Mental model\n\nThe browser parses HTML into a DOM tree, then applies CSS to decide how each node looks. Container Queries affects that pipeline directly — open DevTools Elements and Styles panels while you experiment.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n.wrapper { container-type: inline-size; max-width: 100%; }\n@container (min-width: 350px) {\n  .card { grid-template-columns: 120px 1fr; }\n}\n\n<div class=\"wrapper\"><div class=\"card\"><div class=\"thumb\">IMG</div><div class=\"body\"><h3>Title</h3><p>Description</p></div></div></div>\n\n.wrapper { container-type: inline-size; width: 100%; max-width: 500px; margin: 2rem auto; resize: horizontal; overflow: auto; border: 2px dashed #cbd5e1; padding: 1rem; }\n.card { display: grid; grid-template-columns: 1fr; gap: 1rem; background: #f8fafc; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.thumb { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 6px; }\n@container (min-width: 350px) { .card { grid-template-columns: 100px 1fr; } }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Container Queries in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Container Queries** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Container Queries when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "container-type",
        "body": "container-type: inline-size on wrapper — enables width queries."
      },
      {
        "title": "@container rule",
        "body": "@container (min-width: 350px) { .card { grid-template-columns: 1fr 1fr; } }"
      },
      {
        "title": "Named containers",
        "body": "container-name: sidebar — target @container sidebar (...)."
      },
      {
        "title": "Base mobile layout",
        "body": "Default single column — container query enhances."
      },
      {
        "title": "Check support",
        "body": "Modern browsers — provide sensible default for older."
      }
    ],
    "example": "```css\n.wrapper { container-type: inline-size; max-width: 500px; }\n.card { display: grid; grid-template-columns: 1fr; gap: 1rem; }\n@container (min-width: 350px) {\n  .card { grid-template-columns: 100px 1fr; }\n}\n```",
    "realWorld": "roadmap.sh CSS track lists container queries. Material and Polaris design systems adopt component queries.",
    "commonMistakes": "1. **Forgetting container-type** — @container never fires\n2. **Using for page layout** — media queries still fine for page shell\n3. **No default layout** — component broken in unsupported browsers\n4. **container-type on every ancestor** — only on direct wrapper needed",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Container Queries by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Container Queries example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Container Queries: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Container Queries to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
        "question": "@container goes in…",
        "options": [
          "HTML",
          "CSS stylesheet",
          "package.json",
          "SQL"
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
      "html": "<div class=\"wrapper\"><div class=\"card\"><div class=\"thumb\">IMG</div><div class=\"body\"><h3>Title</h3><p>Description</p></div></div></div>",
      "css": ".wrapper { container-type: inline-size; width: 100%; max-width: 500px; margin: 2rem auto; resize: horizontal; overflow: auto; border: 2px dashed #cbd5e1; padding: 1rem; }\n.card { display: grid; grid-template-columns: 1fr; gap: 1rem; background: #f8fafc; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.thumb { background: #3b82f6; color: white; padding: 2rem; text-align: center; border-radius: 6px; }\n@container (min-width: 350px) { .card { grid-template-columns: 100px 1fr; } }",
      "js": ""
    }
  },
  {
    "slug": "css-architecture-bem",
    "title": "CSS Architecture (BEM)",
    "track": "css",
    "level": "advanced",
    "order": 22,
    "estimatedMinutes": 30,
    "summary": "BEM (Block Element Modifier) names CSS classes predictably — Block__Element--Modifier — reducing conflicts in large stylesheets.",
    "objectives": [
      "Name blocks, elements, and modifiers correctly",
      "Write flat selectors without deep nesting",
      "Compare BEM to utility-first CSS",
      "Organize CSS files for team projects"
    ],
    "whatIs": "### BEM naming\n\n```html\n<article class=\"card card--featured\">\n  <h2 class=\"card__title\">Title</h2>\n  <p class=\"card__body\">Text</p>\n  <button class=\"card__button card__button--primary\">Go</button>\n</article>\n```\n\n```css\n.card { border: 1px solid #e2e8f0; border-radius: 8px; }\n.card--featured { border-color: #2563eb; background: #eff6ff; }\n.card__title { font-size: 1.25rem; margin: 0; }\n.card__button--primary { background: #2563eb; color: white; }\n```\n\n| Part | Pattern | Meaning |\n|------|---------|---------|\n| Block | `.card` | Standalone component |\n| Element | `.card__title` | Part of block |\n| Modifier | `.card--featured` | Variant of block |\n\n**No nesting:** `.card__title` not `.card .title`.",
    "whyUse": "**CSS Architecture (BEM)** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Architecture (BEM) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Identify block",
        "body": "Standalone reusable component — .card, .nav, .btn."
      },
      {
        "title": "Name elements",
        "body": "Double underscore: .card__title — belongs to card only."
      },
      {
        "title": "Add modifiers",
        "body": "Double hyphen: .btn--primary, .card--featured."
      },
      {
        "title": "Flat CSS",
        "body": "One class per selector — no .card .header .title chains."
      },
      {
        "title": "Compare Tailwind",
        "body": "Utilities in HTML vs semantic BEM classes — both valid tradeoffs."
      }
    ],
    "example": "```css\n.btn { padding: 0.5rem 1rem; border-radius: 6px; border: none; cursor: pointer; }\n.btn--primary { background: #2563eb; color: white; }\n.btn--danger { background: #ef4444; color: white; }\n```",
    "realWorld": "Yandex created BEM. Enterprise sites still use it. Tailwind is the modern alternative for many startups.",
    "commonMistakes": "1. **BEM on every span** — over-naming\n2. **Deep nesting with BEM** — defeats flat specificity goal\n3. **Modifier alone** — .--featured invalid without block\n4. **Mixing BEM with !important** — architecture broken",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CSS Architecture (BEM) by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the CSS Architecture (BEM) example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CSS Architecture (BEM): extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CSS Architecture (BEM) to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<div class=\"card card--featured\"><h2 class=\"card__title\">Featured</h2><p class=\"card__body\">BEM structure</p></div>",
      "css": ".card { border: 1px solid #e2e8f0; padding: 1rem; border-radius: 8px; font-family: system-ui; }\n.card--featured { border-color: #2563eb; background: #eff6ff; }\n.card__title { margin: 0 0 0.5rem; font-size: 1.25rem; }\n.card__body { margin: 0; color: #475569; }",
      "js": ""
    }
  },
  {
    "slug": "tailwind-intro",
    "title": "Tailwind CSS Intro",
    "track": "css",
    "level": "advanced",
    "order": 23,
    "estimatedMinutes": 32,
    "summary": "Tailwind CSS is utility-first — compose designs with classes like flex, p-4, and bg-blue-500 instead of writing custom CSS files for every component.",
    "objectives": [
      "Explain utility-first vs semantic CSS",
      "Read common Tailwind class patterns",
      "Use responsive and state prefixes",
      "Know when Tailwind vs custom CSS"
    ],
    "whatIs": "### Utility-first philosophy\n\nInstead of writing custom CSS:\n\n```css\n.btn-primary { background: #3b82f6; padding: 0.5rem 1rem; border-radius: 0.375rem; }\n```\n\nYou compose utilities in HTML:\n\n```html\n<button class=\"bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded\">\n  Click me\n</button>\n```\n\n| Utility | Maps to |\n|---------|---------|\n| p-4 | padding: 1rem |\n| flex | display: flex |\n| gap-4 | gap: 1rem |\n| text-xl | font-size: 1.25rem |\n| md:flex | flex at md breakpoint |\n\n**This DevLearn app uses Tailwind v4** — utilities generate optimized CSS at build time.",
    "whyUse": "**Tailwind CSS Intro** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Tailwind CSS Intro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Read utility mapping",
        "body": "p-4 = padding, rounded-lg = border-radius — check docs once, then muscle memory."
      },
      {
        "title": "Responsive prefixes",
        "body": "md:grid lg:grid-cols-3 — mobile-first breakpoints."
      },
      {
        "title": "State variants",
        "body": "hover:bg-blue-700 focus:ring-2 dark:bg-slate-900"
      },
      {
        "title": "Extract components",
        "body": "Long class strings → React/Vue components, not @apply spam."
      },
      {
        "title": "Configure theme",
        "body": "Extend colors/spacing in tailwind.config — match brand."
      }
    ],
    "example": "```html\n<div class=\"flex flex-col gap-4 p-6 bg-slate-900 text-white rounded-xl max-w-sm\">\n  <h1 class=\"text-2xl font-bold\">Tailwind Card</h1>\n  <p class=\"text-slate-300\">Utility classes compose the layout.</p>\n  <button class=\"bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded font-semibold\">\n    Action\n  </button>\n</div>\n```",
    "realWorld": "Vercel, GitHub Copilot UI, thousands of Next.js startups. This learning platform is built with Tailwind.",
    "commonMistakes": "1. **200-character class strings** — extract to components\n2. **Fighting utilities with custom CSS** — extend theme instead\n3. **Missing content config** — ships huge CSS in production\n4. **@apply everywhere** — loses utility benefits",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Tailwind CSS Intro by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Tailwind CSS Intro example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Tailwind CSS Intro: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Tailwind CSS Intro to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<div class=\"card\"><h1>Utility Card</h1><button class=\"btn\">Action</button></div>",
      "css": "/* Simulating Tailwind utilities with plain CSS */\n.card { display: flex; flex-direction: column; gap: 1rem; padding: 1.5rem; background: #0f172a; color: white; border-radius: 12px; font-family: system-ui; max-width: 320px; margin: 2rem; }\n.card h1 { font-size: 1.5rem; font-weight: 700; margin: 0; }\n.btn { background: #3b82f6; color: white; font-weight: 600; padding: 0.5rem 1rem; border: none; border-radius: 6px; cursor: pointer; }\n.btn:hover { background: #1d4ed8; }",
      "js": ""
    }
  },
  {
    "slug": "css-accessibility",
    "title": "CSS & Accessibility",
    "track": "css",
    "level": "advanced",
    "order": 24,
    "estimatedMinutes": 32,
    "summary": "CSS affects accessibility — focus rings, color contrast, motion preferences, and screen-reader-only text. Good styles include everyone.",
    "objectives": [
      "Style :focus-visible without removing keyboard access",
      "Meet WCAG contrast ratios",
      "Respect prefers-reduced-motion",
      "Apply sr-only pattern for hidden labels"
    ],
    "whatIs": "### CSS accessibility essentials\n\n**Contrast (WCAG AA):**\n- Normal text: **4.5:1** minimum vs background\n- Large text (18px+ bold or 24px+): **3:1**\n\n```css\n:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n\n.sr-only {\n  position: absolute;\n  width: 1px; height: 1px;\n  padding: 0; margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n```\n\nNever `outline: none` without a visible replacement.",
    "whyUse": "**CSS & Accessibility** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS & Accessibility when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Focus-visible ring",
        "body": "Tab through page — every interactive element must show focus."
      },
      {
        "title": "Contrast audit",
        "body": "DevTools color picker shows contrast ratio — fix gray-on-gray."
      },
      {
        "title": "Reduced motion",
        "body": "Wrap animations in prefers-reduced-motion media query."
      },
      {
        "title": "sr-only labels",
        "body": "Icon buttons need aria-label or sr-only text."
      },
      {
        "title": "Touch targets",
        "body": "Min 44×44px clickable area on mobile."
      }
    ],
    "example": "```css\nbutton:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: 3px;\n}\n.error { color: #b91c1c; } /* pair with icon + text, not color alone */\n@media (prefers-reduced-motion: reduce) {\n  .animate { animation: none; }\n}\n```",
    "realWorld": "Government sites, banks, Shopify themes pass WCAG audits. Lighthouse accessibility score checks contrast and focus.",
    "commonMistakes": "1. **outline: none globally** — keyboard trap\n2. **Color-only errors** — colorblind users miss them\n3. **Tiny click targets** — mobile frustration\n4. **Parallax ignoring reduced motion** — vestibular issues",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand CSS & Accessibility by writing code, not just reading.\n\n**Part A — Run** — Open DevTools Console (F12). Type the example from the lesson manually.\n\n**Part B — Modify** — Change one value, name, or class in the CSS & Accessibility example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to CSS & Accessibility: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain CSS & Accessibility to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<button class=\"icon-btn\" aria-label=\"Search\"><span aria-hidden=\"true\">🔍</span></button>\n<button class=\"text-btn\">Tab to me</button>",
      "css": ".icon-btn, .text-btn { padding: 0.75rem 1.25rem; margin: 0.5rem; font-size: 1rem; cursor: pointer; border-radius: 6px; border: 2px solid #2563eb; background: white; }\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 3px; }\n.text-btn { background: #2563eb; color: white; border-color: #2563eb; }",
      "js": ""
    }
  },
  {
    "slug": "css-performance",
    "title": "CSS Performance",
    "track": "css",
    "level": "advanced",
    "order": 25,
    "estimatedMinutes": 28,
    "summary": "Fast CSS means smaller bundles, cheaper selectors, and GPU-friendly animations — directly impacting Core Web Vitals and mobile users.",
    "objectives": [
      "Audit unused CSS with DevTools Coverage",
      "Animate transform and opacity only",
      "Use content-visibility for long pages",
      "Avoid @import chains and huge global CSS"
    ],
    "whatIs": "### Performance checklist\n\n```css\n/* Good — specific properties */\n.card {\n  transition: transform 0.3s, opacity 0.3s;\n}\n.card:hover { transform: scale(1.02); }\n\n/* Bad — layout thrashing */\n.bad { transition: all 0.3s; width: 100px; }\n.bad:hover { width: 200px; }\n\n/* Skip off-screen render cost */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: 0 500px;\n}\n```\n\n| Technique | Benefit |\n|-----------|---------|\n| Purge unused CSS | Smaller download |\n| transform/opacity animations | Compositor thread |\n| font-display: swap | Text visible during font load |\n| Split CSS per route | Faster first paint |",
    "whyUse": "**CSS Performance** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CSS Performance when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "Coverage tab",
        "body": "DevTools → Coverage — red = unused CSS bytes to eliminate."
      },
      {
        "title": "GPU animations",
        "body": "Only transform and opacity in transitions/keyframes."
      },
      {
        "title": "No transition: all",
        "body": "Lists every property — accidental layout animation."
      },
      {
        "title": "font-display: swap",
        "body": "@font-face { font-display: swap; } — visible text faster."
      },
      {
        "title": "content-visibility",
        "body": "Long FAQ sections skip render until near viewport."
      }
    ],
    "example": "```css\n.animate {\n  transition: transform 0.3s ease, opacity 0.3s ease;\n}\n.animate:hover { transform: translateY(-2px); }\n.long-page-section {\n  content-visibility: auto;\n  contain-intrinsic-size: 0 400px;\n}\n```",
    "realWorld": "Google PageSpeed flags unused CSS. Shopify themes optimize critical CSS for LCP. Next.js can split CSS per route.",
    "commonMistakes": "1. **@import in CSS** — serial loading delay\n2. **Animating top/left/width** — layout every frame\n3. **Huge global CSS file** — one bundle for entire app\n4. **Missing Tailwind content paths** — megabyte CSS in prod",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Build and validate a form for CSS Performance.\n\n**Part A — Markup** — Create form with label+input pairs (text, email). Use proper `for`/`id`.\n\n**Part B — Validate** — Add required, minlength, or pattern. Submit empty — read browser message.\n\n**Part C — JS hook** — preventDefault on submit. Log FormData entries to console.\n\n**Done when:** Invalid submit blocked; valid submit logs correct data.",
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
      "html": "<section class=\"heavy\">Heavy content section</section>",
      "css": ".heavy { content-visibility: auto; contain-intrinsic-size: 0 400px; padding: 2rem; background: #f1f5f9; margin: 2rem; font-family: system-ui; min-height: 400px; }\n.box { transition: transform 0.3s, opacity 0.3s; }\n.box:hover { transform: scale(1.02); }",
      "js": ""
    }
  },
  {
    "slug": "print-styles",
    "title": "Print Styles",
    "track": "css",
    "level": "advanced",
    "order": 26,
    "estimatedMinutes": 24,
    "summary": "@media print styles optimize pages for paper and PDF — hide navigation, expand content, and save ink with sensible typography.",
    "objectives": [
      "Write @media print rule blocks",
      "Hide nav, ads, and interactive chrome",
      "Adjust colors for black-on-white output",
      "Control page breaks on tables and headings"
    ],
    "whatIs": "### Print stylesheet pattern\n\n```css\n@media print {\n  nav, .sidebar, .ads, .no-print {\n    display: none !important;\n  }\n\n  body {\n    font-size: 12pt;\n    color: #000;\n    background: #fff;\n  }\n\n  main { max-width: 100%; }\n\n  a[href^=\"http\"]::after {\n    content: \" (\" attr(href) \")\";\n    font-size: 0.8em;\n  }\n\n  h1, h2, h3 {\n    page-break-after: avoid;\n  }\n\n  tr, img {\n    page-break-inside: avoid;\n  }\n}\n```\n\n**print-color-adjust** — control whether backgrounds print (often disabled to save ink).",
    "whyUse": "**Print Styles** matters because real CSS styling and layout work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in the browser rendering engine.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Print Styles when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the css track.\n\nChange selectors and properties in the Live Demo and watch layout update.",
    "steps": [
      {
        "title": "@media print block",
        "body": "Place at end of CSS — overrides screen styles."
      },
      {
        "title": "Hide chrome",
        "body": ".no-print, nav, footer buttons — display: none."
      },
      {
        "title": "Black on white",
        "body": "color: #000; background: #fff; — readable on paper."
      },
      {
        "title": "Page breaks",
        "body": "page-break-inside: avoid on tr and figures."
      },
      {
        "title": "Optional URLs",
        "body": "Show href after external links for printed reference."
      }
    ],
    "example": "```css\n@media print {\n  .no-print { display: none; }\n  body { font-size: 12pt; color: #000; background: #fff; }\n  main { max-width: 100%; padding: 0; }\n  h1 { font-size: 18pt; }\n}\n```",
    "realWorld": "Wikipedia, MDN, and government PDF exports rely on print CSS. Receipt pages hide site navigation.",
    "commonMistakes": "1. **Dark theme colors print** — unreadable on white paper\n2. **Background images waste ink** — remove or use print-color-adjust\n3. **Nav prints on every page** — hide with .no-print\n4. **Forgetting page-break rules** — tables split awkwardly",
    "tryIt": "### Programming task (~15 min)\n\n**Goal:** Prove you understand Print Styles by writing code, not just reading.\n\n**Part A — Run** — Open **Live Demo**. Run starter code. Predict output, then verify.\n\n**Part B — Modify** — Change one value, name, or class in the Print Styles example. Observe what breaks or improves.\n\n**Part C — Extend** — Add one feature related to Print Styles: extra element, log line, validation, or UI state.\n\n**Done when:** You can explain Print Styles to a friend while pointing at your code.\n\n**Bonus:** Comment each new line with why you added it.",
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
      "html": "<nav class=\"no-print\">Site Nav</nav>\n<main><h1>Article</h1><p>Print-friendly content here.</p></main>",
      "css": "nav { background: #1e293b; color: white; padding: 1rem; font-family: system-ui; }\nmain { padding: 2rem; max-width: 600px; font-family: Georgia, serif; }\n@media print { .no-print { display: none; } body { font-size: 12pt; } main { max-width: 100%; } }",
      "js": ""
    }
  }
];
