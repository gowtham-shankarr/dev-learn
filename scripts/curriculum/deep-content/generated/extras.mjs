/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const EXTRAS_GENERATED = {
  "rest-apis-json": {
    "estimatedMinutes": 37,
    "summary": "How professional apps talk to servers — REST conventions, JSON payloads, and fetch patterns you'll use daily.",
    "objectives": [
      "Explain REST resource URLs",
      "Read and write JSON",
      "Fetch data with modern async/await",
      "Handle loading and error states"
    ],
    "whatIs": "**REST** (Representational State Transfer) is the standard style for web APIs.\n\n```\nGET    /api/users      → list users\nGET    /api/users/42   → one user\nPOST   /api/users      → create\nPUT    /api/users/42   → replace\nPATCH  /api/users/42   → partial update\nDELETE /api/users/42   → remove\n```\n\n**JSON** is the data format:\n```json\n{ \"id\": 1, \"name\": \"Alice\", \"role\": \"admin\" }\n```\n\n### Mental model\n\nTreat REST APIs & JSON as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst res = await fetch(\"/api/users\");\nif (!res.ok) throw new Error(\"Failed\");\nconst users = await res.json();\n\nconst users = [{id:1,name:'Alice'},{id:2,name:'Bob'}];\ndocument.getElementById('list').innerHTML = users.map(u => `<li>${u.name}</li>`).join('');\n\n<h1>Users</h1><ul id='list'></ul>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain REST APIs & JSON in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**REST APIs & JSON** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for REST APIs & JSON when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst res = await fetch(\"/api/users\");\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nif (!res.ok) throw new Error(\"Failed\");\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nconst users = await res.json();\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconst users = [{id:1,name:'Alice'},{id:2,name:'Bob'}];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\ndocument.getElementById('list').innerHTML = users.map(u => `<li>${u.name}</li>`).join('');\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nconst res = await fetch(\"/api/users\");\nif (!res.ok) throw new Error(\"Failed\");\nconst users = await res.json();\n```",
    "realWorld": "Stripe API, GitHub API, every SaaS dashboard — REST + JSON.",
    "commonMistakes": "1. **Skipping the example** — reading about REST APIs & JSON without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — REST APIs & JSON connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **REST APIs & JSON**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "GET is for…",
        "options": [
          "Creating",
          "Reading data",
          "Deleting only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "JSON keys use…",
        "options": [
          "Single quotes",
          "Double quotes",
          "No quotes",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "await res.json() parses…",
        "options": [
          "HTML",
          "JSON body",
          "CSS",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of REST APIs & JSON?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn REST APIs & JSON?",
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
  "http-methods": {
    "estimatedMinutes": 34,
    "summary": "Speak HTTP fluently — methods, status codes, headers — so API bugs stop feeling mysterious.",
    "objectives": [
      "Map methods to CRUD operations",
      "Interpret common status codes",
      "Read Network tab in DevTools",
      "Know idempotent vs safe requests"
    ],
    "whatIs": "| Code | Meaning | When |\n|------|---------|------|\n| 200 | OK | Success |\n| 201 | Created | POST succeeded |\n| 400 | Bad Request | Invalid input |\n| 401 | Unauthorized | Not logged in |\n| 403 | Forbidden | No permission |\n| 404 | Not Found | Wrong URL |\n| 500 | Server Error | Backend bug |\n\n### Mental model\n\nTreat HTTP Methods & Status Codes as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nif (res.status === 401) redirectToLogin();\nif (res.status === 404) showNotFound();\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain HTTP Methods & Status Codes in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**HTTP Methods & Status Codes** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for HTTP Methods & Status Codes when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nif (res.status === 401) redirectToLogin();\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nif (res.status === 404) showNotFound();\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the HTTP Methods & Status Codes example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```javascript\nif (res.status === 401) redirectToLogin();\nif (res.status === 404) showNotFound();\n```",
    "realWorld": "Slack shows 'something went wrong' mapping to 500. Login forms handle 401.",
    "commonMistakes": "1. **Skipping the example** — reading about HTTP Methods & Status Codes without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — HTTP Methods & Status Codes connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **HTTP Methods & Status Codes**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "404 means…",
        "options": [
          "Server crash",
          "Resource not found",
          "Success",
          "Logged in"
        ],
        "answer": 1
      },
      {
        "question": "POST is usually…",
        "options": [
          "Idempotent",
          "Create new resource",
          "Cache only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "401 means…",
        "options": [
          "Forbidden forever",
          "Authentication required",
          "OK",
          "Created"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of HTTP Methods & Status Codes?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn HTTP Methods & Status Codes?",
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
  "environment-variables": {
    "estimatedMinutes": 32,
    "summary": "Keep secrets out of git — .env files, NEXT_PUBLIC_ prefix, and Vercel env config.",
    "objectives": [
      "Store API keys in .env",
      "Never commit secrets",
      "Use env vars in Next.js/Vite",
      "Separate dev/staging/prod"
    ],
    "whatIs": "```bash\n# .env.local (never commit)\nDATABASE_URL=postgres://...\nAPI_SECRET=sk_live_xxx\n\n# Next.js client-exposed (prefix required)\nNEXT_PUBLIC_API_URL=https://api.example.com\n```\n\n```javascript\nconst url = process.env.NEXT_PUBLIC_API_URL;\n```\n\n### Mental model\n\nTreat Environment Variables as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// Server only — safe\nconst secret = process.env.API_SECRET;\n\n// Client — must be NEXT_PUBLIC_\nconst apiUrl = process.env.NEXT_PUBLIC_API_URL;\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Environment Variables in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Environment Variables** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Environment Variables when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst secret = process.env.API_SECRET;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconst apiUrl = process.env.NEXT_PUBLIC_API_URL;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Environment Variables example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```typescript\n// Server only — safe\nconst secret = process.env.API_SECRET;\n\n// Client — must be NEXT_PUBLIC_\nconst apiUrl = process.env.NEXT_PUBLIC_API_URL;\n```",
    "realWorld": "Every Next.js/Vite production deploy uses env vars. GitHub secret scanning alerts on leaks.",
    "commonMistakes": "1. **Skipping the example** — reading about Environment Variables without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Environment Variables connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Environment Variables**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "NEXT_PUBLIC_ vars are…",
        "options": [
          "Server only",
          "Exposed to browser",
          "Git ignored automatically",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": ".env.local should be…",
        "options": [
          "Committed",
          "In .gitignore",
          "Public",
          "In CSS"
        ],
        "answer": 1
      },
      {
        "question": "API secret belongs…",
        "options": [
          "In GitHub repo",
          "Environment variable",
          "HTML comment",
          "console.log"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Environment Variables?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Environment Variables?",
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
  "cors": {
    "estimatedMinutes": 34,
    "summary": "Why fetch from localhost:3000 to api.example.com fails — and how pros fix it correctly.",
    "objectives": [
      "Explain same-origin policy",
      "Read CORS error messages",
      "Know frontend vs backend fixes",
      "Avoid hacky proxy mistakes"
    ],
    "whatIs": "**CORS** = Cross-Origin Resource Sharing.\n\nBrowser blocks JS from reading responses from **different origin** (protocol + domain + port) unless server sends:\n\n```\nAccess-Control-Allow-Origin: https://yourapp.com\n```\n\n**Fix on server** (correct): enable CORS for your frontend origin.\n**Fix in dev**: Next.js API routes or Vite proxy as same-origin.\n\n### Mental model\n\nTreat CORS Explained as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// This fails if api.other.com doesn't allow your origin\nfetch(\"https://api.other.com/data\");\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CORS Explained in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CORS Explained** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CORS Explained when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Understand the goal of CORS Explained",
        "body": "Read the summary and objectives. Write one sentence: \"After this lesson I can ___.\" That sentence is your success criteria."
      },
      {
        "title": "Study the example slowly",
        "body": "Open the example code. For each block, ask: what goes in, what comes out, what changes in the UI or console?"
      },
      {
        "title": "Run the Live Demo",
        "body": "Execute the starter code. Compare actual output to your prediction. If they differ, find the line responsible."
      },
      {
        "title": "Modify one variable",
        "body": "Change a value, label, class, or prop. Observe downstream effects. This confirms you understand the mechanism, not just the final screenshot."
      },
      {
        "title": "Complete the practice task",
        "body": "Finish the Try It exercise without peeking at the quiz answers. Explain your solution aloud — teaching someone else is the fastest retention check."
      }
    ],
    "example": "```javascript\n// This fails if api.other.com doesn't allow your origin\nfetch(\"https://api.other.com/data\");\n```",
    "realWorld": "Every public API documents CORS policy. Next.js Route Handlers avoid CORS for your own API.",
    "commonMistakes": "1. **Skipping the example** — reading about CORS Explained without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CORS Explained connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CORS Explained**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CORS is enforced by…",
        "options": [
          "Database",
          "Browser",
          "CSS",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Correct fix is usually…",
        "options": [
          "Change fetch URL to file://",
          "Server CORS headers",
          "Delete JSON",
          "More CSS"
        ],
        "answer": 1
      },
      {
        "question": "Same origin means same…",
        "options": [
          "Git branch",
          "Protocol+domain+port",
          "Font",
          "User"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of CORS Explained?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CORS Explained?",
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
  "authentication": {
    "estimatedMinutes": 40,
    "summary": "How pro apps handle login — sessions, JWTs, OAuth with Google/GitHub, and secure cookie patterns.",
    "objectives": [
      "Compare session vs JWT auth",
      "Understand access vs refresh tokens",
      "Know OAuth social login flow",
      "Store tokens securely"
    ],
    "whatIs": "| Pattern | How | Pro use |\n|---------|-----|---------|\n| **Session cookie** | Server stores session, httpOnly cookie | Traditional web apps |\n| **JWT** | Signed token in header/cookie | SPAs, microservices |\n| **OAuth** | Google/GitHub login | User doesn't create password |\n\n```\nLogin → server validates → returns token/session →\nclient sends Authorization: Bearer <token> on each request\n```\n\n### Mental model\n\nTreat Authentication (JWT, Sessions, OAuth) as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfetch(\"/api/me\", {\n  headers: { Authorization: `Bearer ${token}` },\n  credentials: \"include\", // for cookies\n});\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Authentication (JWT, Sessions, OAuth) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Authentication (JWT, Sessions, OAuth)** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Authentication (JWT, Sessions, OAuth) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfetch(\"/api/me\", {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nheaders: { Authorization: `Bearer ${token}` },\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ncredentials: \"include\", // for cookies\n```\n\nIt loop iteration. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n});\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Authentication (JWT, Sessions, OAuth) example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      }
    ],
    "example": "```javascript\nfetch(\"/api/me\", {\n  headers: { Authorization: `Bearer ${token}` },\n  credentials: \"include\", // for cookies\n});\n```",
    "realWorld": "GitHub login on Vercel, JWT in mobile APIs, session cookies in banks.",
    "commonMistakes": "1. **Skipping the example** — reading about Authentication (JWT, Sessions, OAuth) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Authentication (JWT, Sessions, OAuth) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Authentication (JWT, Sessions, OAuth)**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "httpOnly cookie means…",
        "options": [
          "JS can read it",
          "JS cannot read it",
          "No HTTP",
          "Public"
        ],
        "answer": 1
      },
      {
        "question": "OAuth lets users…",
        "options": [
          "Skip HTML",
          "Login via Google/GitHub",
          "Avoid CSS",
          "Delete database"
        ],
        "answer": 1
      },
      {
        "question": "JWT is…",
        "options": [
          "Database",
          "Signed token with claims",
          "CSS file",
          "Image"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Authentication (JWT, Sessions, OAuth)?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Authentication (JWT, Sessions, OAuth)?",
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
  "web-accessibility": {
    "estimatedMinutes": 37,
    "summary": "Ship accessible products — WCAG levels, keyboard nav, screen readers, and legal compliance.",
    "objectives": [
      "Apply WCAG 2.2 principles",
      "Test with keyboard only",
      "Use axe/Lighthouse a11y audits",
      "Build inclusive forms and modals"
    ],
    "whatIs": "**POUR principles:**\n- **Perceivable** — alt text, contrast\n- **Operable** — keyboard, focus visible\n- **Understandable** — clear labels, errors\n- **Robust** — semantic HTML, ARIA when needed\n\n**WCAG levels:** A (minimum), AA (legal standard), AAA (enhanced)\n\n### Mental model\n\nTreat Web Accessibility (WCAG) as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<button aria-label=\"Close dialog\">×</button>\n<input aria-describedby=\"email-hint\" />\n\n<button>First</button><button>Second</button><a href=\"#\">Link</a>\n\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\nbutton, a { margin: 0.5rem; padding: 0.5rem 1rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Web Accessibility (WCAG) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Web Accessibility (WCAG)** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Web Accessibility (WCAG) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<button aria-label=\"Close dialog\">×</button>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<input aria-describedby=\"email-hint\" />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n<button>First</button><button>Second</button><a href=\"#\">Link</a>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nbutton, a { margin: 0.5rem; padding: 0.5rem 1rem; }\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```html\n<button aria-label=\"Close dialog\">×</button>\n<input aria-describedby=\"email-hint\" />\n```",
    "realWorld": "Government, healthcare, enterprise RFPs require WCAG AA compliance.",
    "commonMistakes": "1. **Skipping the example** — reading about Web Accessibility (WCAG) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Web Accessibility (WCAG) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Web Accessibility (WCAG)**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "WCAG AA is…",
        "options": [
          "Optional hobby",
          "Common legal/compliance target",
          "CSS only",
          "Deprecated"
        ],
        "answer": 1
      },
      {
        "question": "First a11y step…",
        "options": [
          "ARIA everywhere",
          "Semantic HTML",
          "Remove CSS",
          "Images only"
        ],
        "answer": 1
      },
      {
        "question": "Focus visible helps…",
        "options": [
          "SEO only",
          "Keyboard users",
          "Database",
          "npm"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Web Accessibility (WCAG)?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Web Accessibility (WCAG)?",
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
  "performance-cwv": {
    "estimatedMinutes": 38,
    "summary": "Measure and optimize LCP, INP, CLS — what Google ranks and users feel as 'fast'.",
    "objectives": [
      "Explain LCP, INP, CLS",
      "Use Lighthouse and Web Vitals",
      "Apply code-splitting and lazy load",
      "Optimize fonts and images"
    ],
    "whatIs": "| Metric | Measures | Target |\n|--------|----------|--------|\n| **LCP** | Largest paint | < 2.5s |\n| **INP** | Interaction delay | < 200ms |\n| **CLS** | Layout shift | < 0.1 |\n\nTools: Lighthouse, PageSpeed Insights, Chrome UX Report\n\n### Mental model\n\nTreat Performance & Core Web Vitals as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<img src=\"hero.webp\" fetchpriority=\"high\" width=\"1200\" height=\"600\" loading=\"eager\">\n<img src=\"thumb.jpg\" loading=\"lazy\" width=\"400\" height=\"300\">\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Performance & Core Web Vitals in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Performance & Core Web Vitals** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Performance & Core Web Vitals when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<img src=\"hero.webp\" fetchpriority=\"high\" width=\"1200\" height=\"600\" loading=\"eager\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<img src=\"thumb.jpg\" loading=\"lazy\" width=\"400\" height=\"300\">\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Performance & Core Web Vitals example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```html\n<img src=\"hero.webp\" fetchpriority=\"high\" width=\"1200\" height=\"600\" loading=\"eager\">\n<img src=\"thumb.jpg\" loading=\"lazy\" width=\"400\" height=\"300\">\n```",
    "realWorld": "Amazon measures milliseconds of revenue loss per 100ms delay.",
    "commonMistakes": "1. **Skipping the example** — reading about Performance & Core Web Vitals without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Performance & Core Web Vitals connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Performance & Core Web Vitals**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "LCP measures…",
        "options": [
          "Largest contentful paint",
          "CSS size",
          "Git speed",
          "SQL"
        ],
        "answer": 0
      },
      {
        "question": "CLS is caused by…",
        "options": [
          "Layout shift",
          "Good fonts",
          "Semantic HTML",
          "JWT"
        ],
        "answer": 0
      },
      {
        "question": "Lazy load best for…",
        "options": [
          "Hero image",
          "Below-fold images",
          "Critical CSS",
          "h1"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Performance & Core Web Vitals?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Performance & Core Web Vitals?",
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
  "security-frontend": {
    "estimatedMinutes": 37,
    "summary": "Defend users — XSS prevention, CSRF tokens, Content Security Policy, and safe DOM APIs.",
    "objectives": [
      "Explain XSS attack vectors",
      "Use textContent over innerHTML for user data",
      "Understand CSRF basics",
      "Configure CSP headers"
    ],
    "whatIs": "**XSS** — attacker injects script via user input displayed on page.\n**Fix:** escape output, sanitize HTML, avoid dangerouslySetInnerHTML\n\n**CSRF** — forged request from logged-in user's browser.\n**Fix:** SameSite cookies, CSRF tokens\n\n**CSP** — header whitelisting script sources\n\n### Mental model\n\nTreat Frontend Security (XSS, CSRF, CSP) as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n// BAD: element.innerHTML = userComment;\nelement.textContent = userComment; // safe for text\n\ndocument.getElementById('btn').onclick = () => {\n  const v = document.getElementById('in').value;\n  document.getElementById('out').textContent = v; // safe\n};\n\n<p id='out'></p><input id='in' placeholder='Try: <script>alert(1)</script>'><button id='btn'>Safe render</button>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Frontend Security (XSS, CSRF, CSP) in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Frontend Security (XSS, CSRF, CSP)** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Frontend Security (XSS, CSRF, CSP) when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nelement.textContent = userComment; // safe for text\n```\n\nIt loop iteration. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ndocument.getElementById('btn').onclick = () => {\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nconst v = document.getElementById('in').value;\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\ndocument.getElementById('out').textContent = v; // safe\n```\n\nIt selects a DOM element. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n};\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\n// BAD: element.innerHTML = userComment;\nelement.textContent = userComment; // safe for text\n```",
    "realWorld": "OWASP Top 10 lists injection/XSS every year. React escapes JSX by default.",
    "commonMistakes": "1. **Skipping the example** — reading about Frontend Security (XSS, CSRF, CSP) without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Frontend Security (XSS, CSRF, CSP) connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Frontend Security (XSS, CSRF, CSP)**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "XSS injects…",
        "options": [
          "CSS",
          "Malicious scripts",
          "Fonts",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "React JSX escapes…",
        "options": [
          "Nothing",
          "Values by default",
          "Only CSS",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "httpOnly cookies help against…",
        "options": [
          "Slow LCP",
          "Token theft via XSS",
          "CORS",
          "Grid"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Frontend Security (XSS, CSRF, CSP)?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Frontend Security (XSS, CSRF, CSP)?",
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
  "debugging-production": {
    "estimatedMinutes": 34,
    "summary": "Systematic debugging — reproduce, isolate, bisect, read stack traces, use breakpoints, ship fixes.",
    "objectives": [
      "Follow reproduce-isolate-fix workflow",
      "Use breakpoints not console.log only",
      "Read minified stack traces with source maps",
      "Debug React with DevTools Components tab"
    ],
    "whatIs": "**Pro debugging loop:**\n1. **Reproduce** — exact steps, every time\n2. **Isolate** — narrow to one file/function\n3. **Hypothesize** — what could cause this?\n4. **Verify** — breakpoint, log, test\n5. **Fix + regression test**\n\nTools: Chrome DevTools, React DevTools, VS Code debugger, Sentry\n\n### Mental model\n\nTreat Debugging Like a Pro as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ndebugger; // pauses if DevTools open\nconsole.trace(); // print call stack\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Debugging Like a Pro in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Debugging Like a Pro** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Debugging Like a Pro when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ndebugger; // pauses if DevTools open\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nconsole.trace(); // print call stack\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Debugging Like a Pro example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```javascript\ndebugger; // pauses if DevTools open\nconsole.trace(); // print call stack\n```",
    "realWorld": "Sentry captures production errors with stack + breadcrumbs. PagerDuty alerts on spikes.",
    "commonMistakes": "1. **Skipping the example** — reading about Debugging Like a Pro without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Debugging Like a Pro connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Debugging Like a Pro**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "First debugging step…",
        "options": [
          "Rewrite app",
          "Reproduce reliably",
          "Deploy",
          "Delete code"
        ],
        "answer": 1
      },
      {
        "question": "Source maps help…",
        "options": [
          "CSS colors",
          "Map minified JS to original",
          "SQL",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "git bisect finds…",
        "options": [
          "Fonts",
          "Commit that introduced bug",
          "Users",
          "Colors"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Debugging Like a Pro?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Debugging Like a Pro?",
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
  "git-workflow-pro": {
    "estimatedMinutes": 36,
    "summary": "Branching, PRs, conventional commits, rebasing vs merging — how professional teams ship code.",
    "objectives": [
      "Use feature branches",
      "Write meaningful commits",
      "Create and review pull requests",
      "Resolve merge conflicts"
    ],
    "whatIs": "```bash\ngit checkout -b feat/user-dashboard\ngit add -p                    # stage hunks thoughtfully\ngit commit -m \"feat: add user stats card\"\ngit push -u origin feat/user-dashboard\n# Open PR on GitHub → review → squash merge\n```\n\n**Trunk-based** (small PRs often) vs **GitFlow** (release branches) — startups favor trunk.\n\n### Mental model\n\nTreat Git Workflow for Teams as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\ngit log --oneline -5\ngit diff main...HEAD\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Git Workflow for Teams in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Git Workflow for Teams** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Git Workflow for Teams when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\ngit log --oneline -5\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ngit diff main...HEAD\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Git Workflow for Teams example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```bash\ngit log --oneline -5\ngit diff main...HEAD\n```",
    "realWorld": "GitHub Flow at most startups. GitLab, Bitbucket same PR model.",
    "commonMistakes": "1. **Skipping the example** — reading about Git Workflow for Teams without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Git Workflow for Teams connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Git Workflow for Teams**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Feature branches protect…",
        "options": [
          "CSS",
          "main from unfinished work",
          "npm",
          "Images"
        ],
        "answer": 1
      },
      {
        "question": "PR purpose…",
        "options": [
          "Delete repo",
          "Code review before merge",
          "CSS only",
          "Skip tests"
        ],
        "answer": 1
      },
      {
        "question": "feat: prefix means…",
        "options": [
          "Bug fix",
          "New feature",
          "Documentation",
          "Revert"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Git Workflow for Teams?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Git Workflow for Teams?",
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
  "ci-cd-github-actions": {
    "estimatedMinutes": 38,
    "summary": "Automate quality gates — lint, test, build on every PR; deploy to Vercel on merge.",
    "objectives": [
      "Understand CI vs CD",
      "Read a GitHub Actions workflow",
      "Add lint and test to pipeline",
      "Connect Vercel preview deploys"
    ],
    "whatIs": "```yaml\n# .github/workflows/ci.yml\nname: CI\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run build\n```\n\n**CI** = verify on each push. **CD** = deploy automatically.\n\n### Mental model\n\nTreat CI/CD & GitHub Actions as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n- run: npm test\n- run: npm run build\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain CI/CD & GitHub Actions in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**CI/CD & GitHub Actions** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for CI/CD & GitHub Actions when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n- run: npm test\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n- run: npm run build\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the CI/CD & GitHub Actions example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```yaml\n- run: npm test\n- run: npm run build\n```",
    "realWorld": "This DevLearn could run next build on every PR. Most OSS uses GitHub Actions.",
    "commonMistakes": "1. **Skipping the example** — reading about CI/CD & GitHub Actions without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — CI/CD & GitHub Actions connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **CI/CD & GitHub Actions**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "CI runs…",
        "options": [
          "Only on laptop",
          "Automated checks on push/PR",
          "CSS only",
          "Once a year"
        ],
        "answer": 1
      },
      {
        "question": "Branch protection…",
        "options": [
          "Deletes git",
          "Blocks merge if CI fails",
          "Adds CSS",
          "Removes tests"
        ],
        "answer": 1
      },
      {
        "question": "Vercel preview deploys…",
        "options": [
          "On every PR",
          "Never",
          "Only manually",
          "SQL only"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of CI/CD & GitHub Actions?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn CI/CD & GitHub Actions?",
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
  "code-review": {
    "estimatedMinutes": 34,
    "summary": "Give and receive PR feedback — what seniors look for, review comments that help, ego-free iteration.",
    "objectives": [
      "Review for correctness, readability, security",
      "Write actionable comments",
      "Respond to feedback professionally",
      "Use review checklists"
    ],
    "whatIs": "**Reviewers check:**\n- Does it work? Edge cases?\n- Tests added?\n- Naming clear?\n- Security (XSS, secrets)?\n- Performance (unnecessary re-renders)?\n- a11y?\n\n**Comment style:** \"Consider extracting this hook\" not \"this is wrong\"\n\n### Mental model\n\nTreat Code Review Best Practices as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Code Review Best Practices in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Code Review Best Practices** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Code Review Best Practices when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Understand the goal of Code Review Best Practices",
        "body": "Read the summary and objectives. Write one sentence: \"After this lesson I can ___.\" That sentence is your success criteria."
      },
      {
        "title": "Study the example slowly",
        "body": "Open the example code. For each block, ask: what goes in, what comes out, what changes in the UI or console?"
      },
      {
        "title": "Run the Live Demo",
        "body": "Execute the starter code. Compare actual output to your prediction. If they differ, find the line responsible."
      },
      {
        "title": "Modify one variable",
        "body": "Change a value, label, class, or prop. Observe downstream effects. This confirms you understand the mechanism, not just the final screenshot."
      },
      {
        "title": "Complete the practice task",
        "body": "Finish the Try It exercise without peeking at the quiz answers. Explain your solution aloud — teaching someone else is the fastest retention check."
      }
    ],
    "example": "Good: \"Could we memoize this filter? List has 2k items — re-filters every parent render.\"\n\nBad: \"bad code\"",
    "realWorld": "Google, Meta enforce mandatory review. Open source requires maintainer approval.",
    "commonMistakes": "1. **Skipping the example** — reading about Code Review Best Practices without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Code Review Best Practices connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Code Review Best Practices**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Good review comment is…",
        "options": [
          "Vague insult",
          "Specific and actionable",
          "Empty",
          "Only emoji"
        ],
        "answer": 1
      },
      {
        "question": "Reviewers should check…",
        "options": [
          "Only colors",
          "Correctness and security",
          "Git age",
          "Font"
        ],
        "answer": 1
      },
      {
        "question": "PR description should explain…",
        "options": [
          "Lunch menu",
          "What and why",
          "Nothing",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Code Review Best Practices?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Code Review Best Practices?",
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
  "interview-prep": {
    "estimatedMinutes": 38,
    "summary": "Crack technical interviews — JS/CSS/React questions, live coding, behavioral STAR method.",
    "objectives": [
      "Prepare JS/CSS fundamentals",
      "Practice React patterns live",
      "Use STAR for behavioral",
      "Do mock interviews"
    ],
    "whatIs": "**Technical rounds:**\n- JavaScript: closures, event loop, promises, `this`\n- CSS: Flexbox, specificity, responsive\n- React: hooks, keys, performance, state design\n- Live coding: map/filter, build UI component\n- Take-home: 4-8hr project — ship clean README\n\n**Behavioral (STAR):** Situation, Task, Action, Result\n\n### Mental model\n\nTreat Frontend Interview Prep as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Frontend Interview Prep in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Frontend Interview Prep** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Frontend Interview Prep when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Understand the goal of Frontend Interview Prep",
        "body": "Read the summary and objectives. Write one sentence: \"After this lesson I can ___.\" That sentence is your success criteria."
      },
      {
        "title": "Study the example slowly",
        "body": "Open the example code. For each block, ask: what goes in, what comes out, what changes in the UI or console?"
      },
      {
        "title": "Run the Live Demo",
        "body": "Execute the starter code. Compare actual output to your prediction. If they differ, find the line responsible."
      },
      {
        "title": "Modify one variable",
        "body": "Change a value, label, class, or prop. Observe downstream effects. This confirms you understand the mechanism, not just the final screenshot."
      },
      {
        "title": "Complete the practice task",
        "body": "Finish the Try It exercise without peeking at the quiz answers. Explain your solution aloud — teaching someone else is the fastest retention check."
      }
    ],
    "example": "\"Tell me about a bug you fixed\" → STAR story with production impact metrics",
    "realWorld": "Most mid-level loops: 1 recruiter, 1 HR, 2 technical, 1 system design, 1 hiring manager.",
    "commonMistakes": "1. **Skipping the example** — reading about Frontend Interview Prep without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Frontend Interview Prep connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Frontend Interview Prep**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "STAR stands for…",
        "options": [
          "Style Tag Attribute Rule",
          "Situation Task Action Result",
          "SQL",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "Event loop tests…",
        "options": [
          "CSS",
          "Async JS understanding",
          "HTML",
          "Git"
        ],
        "answer": 1
      },
      {
        "question": "Live coding needs…",
        "options": [
          "Silence",
          "Think-aloud communication",
          "Copy paste only",
          "Skip tests"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Frontend Interview Prep?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Frontend Interview Prep?",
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
  "portfolio-pro": {
    "estimatedMinutes": 40,
    "summary": "Build a hiring-grade portfolio — project selection, case studies, metrics, deploy, and README quality.",
    "objectives": [
      "Choose 3 strong projects not 10 weak ones",
      "Write case studies with problem/solution/impact",
      "Deploy on custom domain",
      "Optimize for recruiter scan (30 seconds)"
    ],
    "whatIs": "**Recruiter scans in 30 seconds:**\n- Name + role (Frontend Developer)\n- 3 projects with live links\n- GitHub with clean README\n- Tech stack visible\n- Contact / Calendly\n\n**Case study structure:**\nProblem → Your approach → Tech → Screenshots → Metrics (Lighthouse 95, 40% faster)\n\n### Mental model\n\nTreat Portfolio That Gets Hired as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n## Weather Dashboard\n- **Stack:** Next.js, TypeScript, OpenWeather API, TanStack Query\n- **Highlight:** Sub-200ms INP, offline cache, WCAG AA\n- [Live](https://...) | [GitHub](https://...)\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Portfolio That Gets Hired in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Portfolio That Gets Hired** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Portfolio That Gets Hired when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n## Weather Dashboard\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n- **Stack:** Next.js, TypeScript, OpenWeather API, TanStack Query\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n- **Highlight:** Sub-200ms INP, offline cache, WCAG AA\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n- [Live](https://...) | [GitHub](https://...)\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Portfolio That Gets Hired example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      }
    ],
    "example": "```markdown\n## Weather Dashboard\n- **Stack:** Next.js, TypeScript, OpenWeather API, TanStack Query\n- **Highlight:** Sub-200ms INP, offline cache, WCAG AA\n- [Live](https://...) | [GitHub](https://...)\n```",
    "realWorld": "Hired candidates often have 1 standout project recruiters remember.",
    "commonMistakes": "1. **Skipping the example** — reading about Portfolio That Gets Hired without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Portfolio That Gets Hired connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Portfolio That Gets Hired**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Ideal project count on portfolio…",
        "options": [
          "20 unfinished",
          "3 polished",
          "0",
          "1 line of text"
        ],
        "answer": 1
      },
      {
        "question": "Case studies need…",
        "options": [
          "Only emoji",
          "Problem, solution, impact",
          "Lorem ipsum",
          "No links"
        ],
        "answer": 1
      },
      {
        "question": "Recruiter first scan…",
        "options": [
          "30 seconds",
          "3 hours",
          "Never",
          "Only CSS"
        ],
        "answer": 0
      },
      {
        "question": "What is the main purpose of Portfolio That Gets Hired?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Portfolio That Gets Hired?",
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
  "agile-delivery": {
    "estimatedMinutes": 32,
    "summary": "How pro teams deliver — sprints, standups, tickets, estimations, and definition of done.",
    "objectives": [
      "Understand sprint workflow",
      "Write good Jira/Linear tickets",
      "Estimate realistically",
      "Know definition of done"
    ],
    "whatIs": "**Scrum basics:**\n- **Sprint** — 1-2 week iteration\n- **Standup** — 15min: yesterday, today, blockers\n- **Retro** — what improved next sprint\n- **DoD** — tests pass, reviewed, deployed to staging\n\n**Ticket:** User story + acceptance criteria + design link\n\n### Mental model\n\nTreat Agile & Shipping Software as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nAs a user I can reset password so I regain access.\nAC: email sent, link expires 1hr, error states shown\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Agile & Shipping Software in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Agile & Shipping Software** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Agile & Shipping Software when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nAs a user I can reset password so I regain access.\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nAC: email sent, link expires 1hr, error states shown\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Agile & Shipping Software example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```\nAs a user I can reset password so I regain access.\nAC: email sent, link expires 1hr, error states shown\n```",
    "realWorld": "Linear, Jira, Asana at virtually every tech company.",
    "commonMistakes": "1. **Skipping the example** — reading about Agile & Shipping Software without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Agile & Shipping Software connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Agile & Shipping Software**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Definition of Done includes…",
        "options": [
          "Only started code",
          "Tested, reviewed, merged",
          "CSS color only",
          "Nothing"
        ],
        "answer": 1
      },
      {
        "question": "Standup is for…",
        "options": [
          "Hour-long debate",
          "Quick sync blockers",
          "Salary talk",
          "Lunch"
        ],
        "answer": 1
      },
      {
        "question": "Acceptance criteria define…",
        "options": [
          "Font",
          "When feature is complete",
          "Git version",
          "npm"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Agile & Shipping Software?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Agile & Shipping Software?",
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
  "monitoring-observability": {
    "estimatedMinutes": 34,
    "summary": "Know when production breaks — Sentry, logging, alerts, and on-call basics for frontend.",
    "objectives": [
      "Set up Sentry for React",
      "Read error breadcrumbs",
      "Distinguish error vs analytics",
      "Respond to production incidents"
    ],
    "whatIs": "```javascript\nSentry.init({ dsn: process.env.NEXT_PUBLIC_SENTRY_DSN });\n// Captures unhandled errors + React error boundaries\n```\n\n**Observability triad:** logs, metrics, traces\nFrontend: error rate, Core Web Vitals RUM, API failure %\n\n### Mental model\n\nTreat Monitoring & Error Tracking as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\n<ErrorBoundary fallback={<ErrorPage />} onError={Sentry.captureException}>\n  <App />\n</ErrorBoundary>\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Monitoring & Error Tracking in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Monitoring & Error Tracking** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Monitoring & Error Tracking when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\n<ErrorBoundary fallback={<ErrorPage />} onError={Sentry.captureException}>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\n<App />\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n</ErrorBoundary>\n```\n\nIt HTML structure. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Monitoring & Error Tracking example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```jsx\n<ErrorBoundary fallback={<ErrorPage />} onError={Sentry.captureException}>\n  <App />\n</ErrorBoundary>\n```",
    "realWorld": "Datadog, Sentry, LogRocket at scale. Vercel Analytics for Web Vitals.",
    "commonMistakes": "1. **Skipping the example** — reading about Monitoring & Error Tracking without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Monitoring & Error Tracking connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Monitoring & Error Tracking**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Sentry captures…",
        "options": [
          "CSS",
          "Runtime errors",
          "Git commits",
          "Fonts"
        ],
        "answer": 1
      },
      {
        "question": "Source maps in prod…",
        "options": [
          "Useless",
          "Decode minified stacks",
          "Delete app",
          "SQL"
        ],
        "answer": 1
      },
      {
        "question": "Breadcrumbs show…",
        "options": [
          "Only colors",
          "Events before error",
          "Salary",
          "npm version"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Monitoring & Error Tracking?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Monitoring & Error Tracking?",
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
  "pro-career-path": {
    "estimatedMinutes": 36,
    "summary": "Your path from completing DevLearn to junior → mid → senior — skills, timeline, and habits.",
    "objectives": [
      "Map junior/mid/senior expectations",
      "Plan 6-12 month learning schedule",
      "Build habits for continuous growth",
      "Choose specialization (React, full-stack, etc.)"
    ],
    "whatIs": "| Level | Expectations |\n|-------|--------------|\n| **Junior** | Ship features with guidance, know Git/PR basics, debug with help |\n| **Mid** | Own features end-to-end, review code, mentor juniors, system think |\n| **Senior** | Architecture, cross-team, reliability, hiring, business trade-offs |\n\n**After DevLearn:**\n1. Build 3 portfolio projects (Pro Projects track)\n2. Contribute OSS or freelance small site\n3. Apply + interview loop\n4. First job → learn codebase 6 months\n5. Specialize (performance, a11y, full-stack)\n\n### Mental model\n\nTreat Pro Career Roadmap as a building block you will combine with other topics in this course. Understand the why first, then the syntax, then the production pitfalls.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nMonth 1-2: Portfolio site + weather app\nMonth 3: Dashboard with auth\nMonth 4: Interview prep + applications\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Pro Career Roadmap in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Pro Career Roadmap** matters because real production engineering skills work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in real APIs, browsers, and deployment pipelines.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Pro Career Roadmap when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At advanced level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the extras track.\n\nApply the pattern to a feature you are building or interviewing for.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nMonth 1-2: Portfolio site + weather app\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nMonth 3: Dashboard with auth\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nMonth 4: Interview prep + applications\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Change one thing",
        "body": "Modify a single value in the Pro Career Roadmap example — a string, number, class name, or prop. Run again. Learning happens when you see cause and effect, not when you only read."
      },
      {
        "title": "Break it on purpose",
        "body": "Introduce a small mistake (wrong selector, typo, wrong type). Read the error message. Fix it without looking at the answer. This is how professional developers build intuition."
      }
    ],
    "example": "```\nMonth 1-2: Portfolio site + weather app\nMonth 3: Dashboard with auth\nMonth 4: Interview prep + applications\n```",
    "realWorld": "Most juniors land in 3-9 months after consistent project + interview work.",
    "commonMistakes": "1. **Skipping the example** — reading about Pro Career Roadmap without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Pro Career Roadmap connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Pro Career Roadmap**. Apply the pattern to a feature you are building or interviewing for. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Junior dev expected to…",
        "options": [
          "Design entire architecture solo",
          "Ship features with guidance",
          "Only watch videos",
          "Skip Git"
        ],
        "answer": 1
      },
      {
        "question": "After DevLearn you should…",
        "options": [
          "Stop learning",
          "Build projects and apply",
          "Only read docs",
          "Avoid GitHub"
        ],
        "answer": 1
      },
      {
        "question": "Senior differs in…",
        "options": [
          "Only syntax",
          "Architecture and leadership",
          "CSS only",
          "Less responsibility"
        ],
        "answer": 1
      },
      {
        "question": "What is the main purpose of Pro Career Roadmap?",
        "options": [
          "CSS decoration only",
          "Core extras knowledge used in real apps",
          "Database administration",
          "Git branching strategy"
        ],
        "answer": 1
      },
      {
        "question": "Best way to learn Pro Career Roadmap?",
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
