import { L } from "./helper.mjs";
import { enrichTopic } from "./js-enrichment.mjs";
import { getDeepOverride } from "./js-deep-overrides.mjs";

/** Build a javascript.info-style lesson with topic-specific tutorial content */
export function js(slug, title, order, level, part, mins, extra = {}) {
  const deep = getDeepOverride(slug);
  const code = extra.code || extra.js || `// ${title}\nconsole.log("${title} — practice in DevTools Console (F12)");`;
  const hasDom = extra.dom !== false && (part >= 2 || extra.dom === true || extra.html);
  const starterCode = extra.starterCode || (hasDom
    ? {
        html: extra.html || `<p id="out">${title}</p>`,
        css: extra.css || "body { font-family: system-ui; padding: 2rem; }",
        js: extra.js || code,
      }
    : {
        html: "<p id='out'>Open DevTools Console (F12) to see output</p>",
        css: "body { font-family: system-ui; padding: 2rem; }",
        js: code + "\ndocument.getElementById('out').textContent = 'Check Console (F12)';",
      });

  const enriched = enrichTopic(slug, title, part, code, extra.definition);
  const resolvedMins = deep?.estimatedMinutes ?? extra.mins ?? mins;

  return L(slug, title, "javascript", level, order, resolvedMins, {
    summary: deep?.summary ?? extra.summary ?? enriched.summary,
    objectives: deep?.objectives ?? extra.objectives ?? enriched.objectives,
    whatIs: deep?.whatIs ?? extra.whatIs ?? enriched.whatIs,
    whyUse: deep?.whyUse ?? extra.whyUse ?? enriched.whyUse,
    whenToUse: deep?.whenToUse ?? extra.whenToUse ?? enriched.whenToUse,
    steps: deep?.steps ?? extra.steps ?? enriched.steps,
    example:
      deep?.example ??
      extra.example ??
      `### ${title} — Code Example\n\n\`\`\`javascript\n${code}\n\`\`\`\n\n${extra.codeExplain || enriched.codeExplain}`,
    realWorld: deep?.realWorld ?? extra.realWorld ?? enriched.realWorld,
    commonMistakes: deep?.commonMistakes ?? extra.commonMistakes ?? enriched.commonMistakes,
    tryIt: deep?.tryIt ?? extra.tryIt ?? enriched.tryIt,
    quiz: deep?.quiz ?? extra.quiz ?? enriched.quiz,
    playground: deep?.playground ?? extra.playground ?? "html",
    starterCode: deep?.starterCode ?? extra.starterCode ?? starterCode,
  });
}
