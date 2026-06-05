import { q } from "../helper.mjs";

/** Standard 5-question quiz when only 3 custom questions provided */
export function quiz5(custom) {
  const defaults = [
    q("Best way to learn this topic?", ["Read + run every example", "Skip Live Demo", "Memorize without coding", "Skip to React"], 0),
    q("After this lesson you should be able to…", ["Explain it in your own words", "Only copy-paste code", "Ignore edge cases", "Avoid practice"], 0),
  ];
  return [...custom, ...defaults].slice(0, 5);
}

/** Build a deep lesson object with consistent shape */
export function deep(minutes, summary, objectives, s) {
  return {
    estimatedMinutes: minutes,
    summary,
    objectives,
    whatIs: s.whatIs,
    whyUse: s.whyUse,
    whenToUse: s.whenToUse,
    steps: s.steps,
    example: s.example,
    realWorld: s.realWorld,
    commonMistakes: s.commonMistakes,
    tryIt: s.tryIt,
    quiz: s.quiz,
  };
}
