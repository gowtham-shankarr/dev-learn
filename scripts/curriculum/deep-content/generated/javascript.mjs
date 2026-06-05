/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */
export const JAVASCRIPT_GENERATED = {
  "nullish-coalescing": {
    "estimatedMinutes": 37,
    "summary": "?? returns the right side only when left is null or undefined — keeping valid 0 and empty strings. Essential for API defaults and React props.",
    "objectives": [
      "Use ?? for null/undefined defaults",
      "Contrast ?? with || using 0 and ''",
      "Combine ?? with optional chaining",
      "Avoid mixing ?? and && without parentheses"
    ],
    "whatIs": "```javascript\nlet count = 0;\nconsole.log(count ?? 10);  // 0\nconsole.log(count || 10);  // 10 — || treats 0 as falsy\n\nlet user;\nconsole.log(user ?? 'Guest'); // Guest\n```\n\n**Nullish** = only `null` and `undefined`.\n\n```javascript\nconst city = user?.address?.city ?? 'Unknown';\n```\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction resolveTheme(prefs) {\n  return prefs?.theme ?? prefs?.systemTheme ?? 'light';\n}\n\nlet user;\nlet name = user ?? 'Guest';\nconsole.log(name); // Guest\nlet count = 0;\nconsole.log(count ?? 10); // 0 (not null/undefined)\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Nullish Coalescing ?? in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Nullish Coalescing ??** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Nullish Coalescing ?? when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction resolveTheme(prefs) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn prefs?.theme ?? prefs?.systemTheme ?? 'light';\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nlet user;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nlet name = user ?? 'Guest';\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nfunction resolveTheme(prefs) {\n  return prefs?.theme ?? prefs?.systemTheme ?? 'light';\n}\n```",
    "realWorld": "React props: limit ?? 10. env vars: process.env.PORT ?? 3000.",
    "commonMistakes": "1. **Skipping the example** — reading about Nullish Coalescing ?? without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Nullish Coalescing ?? connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Nullish Coalescing ??**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "0 ?? 10 returns…",
        "options": [
          "10",
          "0",
          "null",
          "false"
        ],
        "answer": 1
      },
      {
        "question": "?? triggers for…",
        "options": [
          "null/undefined only",
          "all falsy",
          "only null",
          "only 0"
        ],
        "answer": 0
      },
      {
        "question": "'' ?? 'Guest' returns…",
        "options": [
          "'Guest'",
          "''",
          "null",
          "undefined"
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
    ]
  },
  "do-while-loop": {
    "estimatedMinutes": 34,
    "summary": "do...while runs the body at least once, then checks condition. Useful for menus and input validation that must run once.",
    "objectives": [
      "Write do...while with correct semicolon syntax",
      "Explain difference from while",
      "Identify when at-least-once is required",
      "Avoid infinite do...while"
    ],
    "whatIs": "```javascript\nlet i = 0;\ndo {\n  console.log('do-while:', i);\n  i++;\n} while (i < 3);\n```\n\nBody runs **first**, condition checked **after**. Runs **at least once** even if condition starts false.\n\n```javascript\nlet x = 10;\ndo { console.log(x); } while (x < 5); // logs 10 once\n```\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nlet input;\ndo {\n  input = Math.floor(Math.random() * 6) + 1;\n  console.log('Rolled:', input);\n} while (input !== 6);\nconsole.log('Got a 6!');\n\nlet i = 0;\ndo {\n  console.log('do-while:', i);\n  i++;\n} while (i < 3);\n// Runs at least once even if condition is false\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain do...while Loop in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**do...while Loop** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for do...while Loop when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nlet input;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\ndo {\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\ninput = Math.floor(Math.random() * 6) + 1;\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconsole.log('Rolled:', input);\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n} while (input !== 6);\n```\n\nIt loop iteration. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nlet input;\ndo {\n  input = Math.floor(Math.random() * 6) + 1;\n  console.log('Rolled:', input);\n} while (input !== 6);\nconsole.log('Got a 6!');\n```",
    "realWorld": "CLI tools, game loops, validation retry. Less common in React event-driven UI.",
    "commonMistakes": "1. **Skipping the example** — reading about do...while Loop without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — do...while Loop connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **do...while Loop**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "do...while runs body minimum…",
        "options": [
          "0 times",
          "1 time",
          "10 times",
          "Never"
        ],
        "answer": 1
      },
      {
        "question": "Condition checked…",
        "options": [
          "Before body",
          "After body",
          "Never",
          "Only at compile"
        ],
        "answer": 1
      },
      {
        "question": "do {} while (false) runs body…",
        "options": [
          "once",
          "never",
          "twice",
          "forever"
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
    ]
  },
  "break-continue": {
    "estimatedMinutes": 36,
    "summary": "break exits a loop early; continue skips to next iteration. This lesson uses them for search and filter patterns inside loops.",
    "objectives": [
      "Use break to stop loop when item found",
      "Use continue to skip current iteration",
      "Know break only exits innermost loop",
      "Prefer array methods when clearer"
    ],
    "whatIs": "```javascript\nfor (let i = 0; i < 5; i++) {\n  if (i === 2) continue; // skip printing 2\n  if (i === 4) break;    // stop before 4\n  console.log(i);\n}\n// 0, 1, 3\n```\n\n**continue** — jump to next iteration.\n**break** — exit loop entirely.\n\n**Labels** — rare: `outer: for(...) { break outer; }`\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst ids = [3, 7, 12, 45];\nlet found = null;\nfor (const id of ids) {\n  if (id > 10) { found = id; break; }\n}\nconsole.log(found); // 12\n\nfor (let i = 0; i < 5; i++) {\n  if (i === 2) continue; // skip 2\n  if (i === 4) break;    // stop at 4\n  console.log(i);\n}\n// Output: 0, 1, 3\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain break and continue in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**break and continue** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for break and continue when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst ids = [3, 7, 12, 45];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nlet found = null;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nfor (const id of ids) {\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nif (id > 10) { found = id; break; }\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nconst ids = [3, 7, 12, 45];\nlet found = null;\nfor (const id of ids) {\n  if (id > 10) { found = id; break; }\n}\nconsole.log(found); // 12\n```",
    "realWorld": "Parsing until delimiter. Retry max 3 attempts then break. Skip disabled users in batch job.",
    "commonMistakes": "1. **Skipping the example** — reading about break and continue without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — break and continue connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **break and continue**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "continue in a loop…",
        "options": [
          "Exits loop",
          "Skips to next iteration",
          "Restarts program",
          "Throws error"
        ],
        "answer": 1
      },
      {
        "question": "break in nested loop exits…",
        "options": [
          "All loops",
          "Innermost loop only",
          "Browser",
          "Function"
        ],
        "answer": 1
      },
      {
        "question": "arr.forEach + break…",
        "options": [
          "Works",
          "Does not break forEach — use for...of",
          "Deletes array",
          "CSS error"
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
    ]
  },
  "for-of-loop": {
    "estimatedMinutes": 38,
    "summary": "for...of iterates values of iterables — arrays, strings, maps. Cleaner than index loops when you don't need the index.",
    "objectives": [
      "Loop array elements with for...of",
      "Loop string characters",
      "Choose for...of vs classic for",
      "Know for...of doesn't loop plain object keys"
    ],
    "whatIs": "```javascript\nconst fruits = ['apple', 'banana', 'cherry'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n\nfor (const char of 'hi') {\n  console.log(char); // h, i\n}\n```\n\nGets **values** directly — no `fruits[i]` index syntax.\n\n**Iterable** — arrays, strings, Map, Set, NodeList.\n\n**Not for plain objects** — use `for...in` or `Object.keys`.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst prices = [9.99, 4.50, 2.00];\nlet total = 0;\nfor (const p of prices) total += p;\nconsole.log(total.toFixed(2));\n\nconst fruits = ['apple', 'banana', 'cherry'];\nfor (const fruit of fruits) {\n  console.log(fruit);\n}\n// Works with any iterable (arrays, strings, maps)\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain for...of Loop in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**for...of Loop** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for for...of Loop when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst prices = [9.99, 4.50, 2.00];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nlet total = 0;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nfor (const p of prices) total += p;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nconsole.log(total.toFixed(2));\n```\n\nIt prints output for debugging. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst fruits = ['apple', 'banana', 'cherry'];\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nconst prices = [9.99, 4.50, 2.00];\nlet total = 0;\nfor (const p of prices) total += p;\nconsole.log(total.toFixed(2));\n```",
    "realWorld": "DOM NodeList iteration. Processing API array results. Unicode-safe string iteration.",
    "commonMistakes": "1. **Skipping the example** — reading about for...of Loop without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — for...of Loop connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **for...of Loop**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "for...of on array gives…",
        "options": [
          "Indices",
          "Values",
          "Keys only",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "for...of on plain {a:1}…",
        "options": [
          "Works",
          "Not iterable — error or avoid",
          "Always empty",
          "Returns keys"
        ],
        "answer": 1
      },
      {
        "question": "Iterate string characters use…",
        "options": [
          "for...of",
          "for...in only",
          "switch",
          "typeof"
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
    ]
  },
  "for-in-loop": {
    "estimatedMinutes": 36,
    "summary": "for...in loops enumerable keys of objects. Use for plain objects; prefer for...of for arrays.",
    "objectives": [
      "Loop object keys with for...in",
      "Access values with obj[key]",
      "Avoid for...in on arrays",
      "Know inherited keys can appear (hasOwnProperty)"
    ],
    "whatIs": "```javascript\nconst user = { name: 'Alice', age: 25, city: 'London' };\nfor (const key in user) {\n  console.log(key, user[key]);\n}\n```\n\n**key** is string — property name.\n\n**Arrays:** for...in gives index strings \"0\",\"1\" — use for...of instead.\n\n**Inherited properties:** for...in may include prototype chain — use `Object.hasOwn(user, key)` filter.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst scores = { math: 90, english: 85 };\nlet sum = 0, count = 0;\nfor (const subject in scores) {\n  if (Object.hasOwn(scores, subject)) {\n    sum += scores[subject];\n    count++;\n  }\n}\nconsole.log('Average:', sum / count);\n\nconst user = { name: 'Alice', age: 25, city: 'London' };\nfor (const key in user) {\n  console.log(key, user[key]);\n}\n// for...in loops object keys (use for...of for arrays)\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain for...in Loop in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**for...in Loop** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for for...in Loop when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At intermediate level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst scores = { math: 90, english: 85 };\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nlet sum = 0, count = 0;\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nfor (const subject in scores) {\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nif (Object.hasOwn(scores, subject)) {\n```\n\nIt conditional logic. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nsum += scores[subject];\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nconst scores = { math: 90, english: 85 };\nlet sum = 0, count = 0;\nfor (const subject in scores) {\n  if (Object.hasOwn(scores, subject)) {\n    sum += scores[subject];\n    count++;\n  }\n}\nconsole.log('Average:', sum / count);\n```",
    "realWorld": "Config normalization. Form field mapping. JSON object iteration.",
    "commonMistakes": "1. **Skipping the example** — reading about for...in Loop without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — for...in Loop connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **for...in Loop**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "for...in on object gives…",
        "options": [
          "Values",
          "Keys/property names",
          "Array buffer",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "for...in on arrays is…",
        "options": [
          "Recommended",
          "Usually wrong — use for...of",
          "Required",
          "Faster always"
        ],
        "answer": 1
      },
      {
        "question": "user[key] accesses…",
        "options": [
          "CSS class",
          "Value for that key",
          "Prototype only",
          "typeof"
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
    ]
  },
  "default-parameters": {
    "estimatedMinutes": 36,
    "summary": "Default parameters fill in missing arguments. They make functions safer and APIs cleaner without manual undefined checks.",
    "objectives": [
      "Define default values in parameter list",
      "Know defaults trigger for undefined only",
      "Combine defaults with destructuring later",
      "Avoid mutable object defaults"
    ],
    "whatIs": "```javascript\nfunction greet(name = 'Guest', greeting = 'Hello') {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());\nconsole.log(greet('Alice', 'Hi'));\n```\n\nMissing args → `undefined` → default used.\n\n```javascript\nfunction log(msg, level = 'info') { ... }\nlog('hi');           // level info\nlog('err', 'error'); // level error\n```\n\n**Only undefined triggers default** — `greet(null)` won't use 'Guest' for null.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nfunction createUser(name, role = 'user', active = true) {\n  return { name, role, active };\n}\n\nfunction greet(name = 'Guest', greeting = 'Hello') {\n  return `${greeting}, ${name}!`;\n}\nconsole.log(greet());\nconsole.log(greet('Alice', 'Hi'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Default Parameters in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Default Parameters** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Default Parameters when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nfunction createUser(name, role = 'user', active = true) {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nreturn { name, role, active };\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\n}\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\nfunction greet(name = 'Guest', greeting = 'Hello') {\n```\n\nIt defines or calls a function. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nreturn `${greeting}, ${name}!`;\n```\n\nIt returns a value. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nfunction createUser(name, role = 'user', active = true) {\n  return { name, role, active };\n}\n```",
    "realWorld": "React component default props pattern (legacy). API wrappers with optional timeout=5000.",
    "commonMistakes": "1. **Skipping the example** — reading about Default Parameters without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Default Parameters connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Default Parameters**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "function f(x=5) f() returns…",
        "options": [
          "undefined",
          "5",
          "null",
          "error"
        ],
        "answer": 1
      },
      {
        "question": "Default triggers when arg is…",
        "options": [
          "undefined",
          "null",
          "0",
          "''"
        ],
        "answer": 0
      },
      {
        "question": "function f(a=[], b) is invalid because…",
        "options": [
          "Optional before required? — actually b required after default a is OK in JS",
          "Defaults illegal",
          "Arrays illegal",
          "CSS"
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
    ]
  },
  "function-expressions": {
    "estimatedMinutes": 37,
    "summary": "Function expressions assign functions to variables. They are not hoisted like declarations — important for callbacks and conditional loading.",
    "objectives": [
      "Write const fn = function() {} expression",
      "Contrast with function declaration hoisting",
      "Use expressions as callbacks",
      "Name function expressions for stack traces"
    ],
    "whatIs": "### Declaration\n\n```javascript\nfunction add(a, b) { return a + b; }\n```\n\nHoisted — call before line.\n\n### Expression\n\n```javascript\nconst sayHi = function(name) {\n  return 'Hi, ' + name;\n};\n```\n\nNot hoisted — `sayHi` in TDZ until line runs.\n\n### Named expression\n\n```javascript\nconst factorial = function fact(n) {\n  return n <= 1 ? 1 : n * fact(n - 1);\n};\n```\n\n`fact` visible inside for recursion.\n\n### Mental model\n\nJavaScript runs line by line in browser DevTools Console or the Live Demo. When this lesson shows DOM code, the browser builds a tree from HTML first, then JavaScript can read and change that tree. When it shows async code, remember: long tasks must not freeze the page — that is why Promises and async/await exist.\n\n### Worked example\n\nStudy this code before you run it. Read top to bottom and predict the outcome:\n\n```\nconst operations = {\n  add: function(a, b) { return a + b; },\n  sub: function(a, b) { return a - b; },\n};\n\nconst sayHi = function(name) {\n  return `Hi, ${name}`;\n};\nconsole.log(sayHi('Bob'));\ndocument.getElementById('out').textContent = 'Check Console (F12)';\n\n<p id='out'>Open DevTools Console (F12) to see output</p>\n\nbody { font-family: system-ui; padding: 2rem; }\n```\n\n### What you will be able to do\n\nBy the end of this lesson you can explain Function Expressions in your own words, use it in the Live Demo without copy-pasting blindly, and avoid the mistakes listed in the Common Mistakes section.",
    "whyUse": "**Function Expressions** matters because real JavaScript programming work depends on it. Teams expect you to recognize when this concept applies, implement it correctly under time pressure, and debug it when something breaks in browser DevTools Console or the Live Demo.\n\nYou are not learning trivia for a quiz — you are learning a tool you will reach for repeatedly when building features, reviewing pull requests, and fixing production bugs.",
    "whenToUse": "**Reach for Function Expressions when** the problem matches what this feature was designed to solve — not because it appeared in a tutorial.\n\n**At base level**, focus on the default happy path shown in the example. **In production**, you also consider edge cases, performance, accessibility, and how this topic composes with the next lessons in the javascript track.\n\nRun every example, predict output, then change one line at a time.",
    "steps": [
      {
        "title": "Walk through line 1",
        "body": "Read this line carefully:\n\n```\nconst operations = {\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 2",
        "body": "Read this line carefully:\n\n```\nadd: function(a, b) { return a + b; },\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 3",
        "body": "Read this line carefully:\n\n```\nsub: function(a, b) { return a - b; },\n```\n\nIt CSS rule or object literal. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 4",
        "body": "Read this line carefully:\n\n```\n};\n```\n\nIt core logic for this lesson. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      },
      {
        "title": "Walk through line 5",
        "body": "Read this line carefully:\n\n```\nconst sayHi = function(name) {\n```\n\nIt declares a variable. Before running the demo, predict what changes in the page or console when this line executes. Then run it and confirm."
      }
    ],
    "example": "```javascript\nconst operations = {\n  add: function(a, b) { return a + b; },\n  sub: function(a, b) { return a - b; },\n};\n```",
    "realWorld": "Event listeners. Array methods. Module pattern before ES modules.",
    "commonMistakes": "1. **Skipping the example** — reading about Function Expressions without running code leaves false confidence. Always execute the Live Demo.\n\n2. **Copy-pasting without prediction** — paste code only after you predicted the output. If prediction was wrong, find out why before moving on.\n\n3. **Ignoring edge cases** — empty inputs, null data, slow networks, and small screens break naive implementations. Ask \"what if this value is missing?\"\n\n4. **Isolating the topic** — Function Expressions connects to earlier and later lessons. If stuck, review prerequisites in this track rather than jumping to a framework tutorial.",
    "tryIt": "### Programming task\n\nOpen the Live Demo for **Function Expressions**. Run every example, predict output, then change one line at a time. Complete Part A–C in the merged practice tab after build.",
    "quiz": [
      {
        "question": "Function expression hoisting…",
        "options": [
          "Fully hoisted",
          "Not hoisted like declaration",
          "Only in Node",
          "CSS"
        ],
        "answer": 1
      },
      {
        "question": "const f = function(){} — f is…",
        "options": [
          "A variable holding a function",
          "A CSS rule",
          "HTML tag",
          "Database"
        ],
        "answer": 0
      },
      {
        "question": "Named function expression helps…",
        "options": [
          "Recursion inside itself",
          "CSS color",
          "WiFi",
          "HTML parse"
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
    ]
  }
};
