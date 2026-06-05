import { L, q } from "./helper.mjs";

/** Generate a rich lesson from detailed topic config */
export function richLesson(track, slug, title, level, order, minutes, t) {
  return L(slug, title, track, level, order, minutes, {
    summary: t.summary || `Master ${title} — clear explanation, real code, and hands-on practice for beginners.`,
    objectives: t.objectives || [
      `Understand what ${title} is and why it exists`,
      `Write correct ${title} syntax from memory`,
      `Know when to use ${title} in real projects`,
      `Avoid the most common ${title} mistakes`,
    ],
    whatIs: t.whatIs || `**${title}** is a core concept in ${track.toUpperCase()} development.\n\n${t.definition || `It lets you ${title.toLowerCase()} in your web projects.`}\n\n${t.syntax ? `### Syntax\n\`\`\`\n${t.syntax}\n\`\`\`` : ""}`,
    whyUse: t.whyUse || `Professional developers use ${title} because it solves real problems:\n\n${t.benefits || "- Makes code cleaner and more maintainable\n- Is expected in job interviews\n- Appears in every production codebase"}`,
    whenToUse: t.whenToUse || `**Use ${title} when:**\n${t.useCases || "- Building any real web project\n- The problem matches this tool's purpose\n- Alternatives would be more complex"}\n\n**Do NOT use when:** ${t.avoidWhen || "A simpler solution exists — always choose the simplest approach that works."}`,
    steps: t.steps || [
      { title: "Understand the problem", body: `What does ${title} solve? Read the "What is it" section above.` },
      { title: "Study the syntax", body: "Look at the code example. Type it yourself — do not copy-paste blindly." },
      { title: "Run the live demo", body: "Open the Live Demo tab. Change values and see what breaks." },
      { title: "Apply to a mini-project", body: `Add ${title} to a page you are building.` },
      { title: "Review mistakes", body: "Read common mistakes below before moving to the next lesson." },
    ],
    example: t.example || `### ${title} — Code Example\n\n\`\`\`${t.lang || track}\n${t.code || `// ${title} example\n// Edit this in the Live Demo tab`}\n\`\`\`\n\n${t.codeExplain || "**How to read this:** Study each line. Change one thing at a time in the playground."}`,
    realWorld: t.realWorld || `**Where you will see this:**\n${t.realExamples || `- Every professional ${track} codebase\n- Open-source projects on GitHub\n- This DevLearn app itself`}`,
    commonMistakes: t.commonMistakes || `1. **Using ${title} without understanding basics** — learn fundamentals first\n2. **Copy-pasting code without testing** — always run and experiment\n3. **Ignoring errors in Console** — red errors tell you exactly what is wrong`,
    tryIt: t.tryIt || `### Hands-On Practice\n\n**Your task:**\n${t.exercise || `1. Open the Live Demo\n2. Modify the ${title} example\n3. Add a new feature using what you learned\n4. Break it intentionally, then fix it`}\n\n**Hint:** ${t.hint || "Check the Console tab in DevTools if something does not work."}`,
    quiz: t.quiz || [
      q(`What is the main purpose of ${title}?`, [t.quizCorrect || "Solve a specific development problem", "Replace HTML entirely", "Install npm packages", "Deploy to Vercel"], 0),
      q(`When should you use ${title}?`, ["Always, for everything", t.quizWhen || "When the use case matches", "Never in production", "Only on mobile"], 1),
      q(`Best way to learn ${title}?`, ["Watch only", "Read + practice in playground", "Skip examples", "Memorize without coding"], 1),
    ],
    playground: t.playground || "none",
    starterCode: t.starterCode,
    sandpackFiles: t.sandpackFiles,
    sandpackTemplate: t.sandpackTemplate,
  });
}

export { cssLessons } from "./css.mjs";

export { javascriptLessons } from "./javascript.mjs";
export { typescriptLessons } from "./typescript.mjs";

export { reactLessons } from "./react.mjs";

export { angularLessons } from "./angular.mjs";

export { extrasLessons } from "./extras.mjs";
export { projectsLessons } from "./projects.mjs";
