#!/usr/bin/env node
/**
 * Generate deep lesson overrides for every track from BASE lesson arrays
 * (before applyAllDeepOverrides) to avoid circular imports.
 *
 * Run: node scripts/curriculum/deep-content/generate-all-deep.mjs
 */
import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

import { _gettingStartedLessons } from "../getting-started.mjs";
import { _htmlLessons } from "../html.mjs";
import { _cssLessons } from "../css.mjs";
import { _javascriptLessons } from "../javascript.mjs";
import { _typescriptLessons } from "../typescript.mjs";
import { _reactLessons } from "../react.mjs";
import { _angularLessons } from "../angular.mjs";
import { _extrasLessons } from "../extras.mjs";
import { _projectsLessons } from "../projects.mjs";

import { HAND_DEEP } from "../js-deep-overrides.mjs";
import { HTML_DEEP } from "../html-deep/index.mjs";
import { CSS_DEEP } from "../css-deep/index.mjs";
import { TS_DEEP } from "../ts-deep/index.mjs";
import { REACT_DEEP } from "../react-deep/index.mjs";
import { EXTRAS_DEEP } from "../extras-deep/index.mjs";
import { ANGULAR_DEEP } from "../angular-deep/index.mjs";
import { PROJECTS_DEEP } from "../projects-deep/index.mjs";
import { GETTING_STARTED_DEEP } from "../getting-started-deep/index.mjs";

import { buildGeneratedOverrides, isFullyDeep } from "./expand-lesson.mjs";
import { applyAllDeepOverrides } from "./merge.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "generated");
mkdirSync(outDir, { recursive: true });

const TRACKS = [
  { id: "getting-started", lessons: _gettingStartedLessons, hand: GETTING_STARTED_DEEP },
  { id: "html", lessons: _htmlLessons, hand: HTML_DEEP },
  { id: "css", lessons: _cssLessons, hand: CSS_DEEP },
  { id: "javascript", lessons: _javascriptLessons, hand: HAND_DEEP },
  { id: "typescript", lessons: _typescriptLessons, hand: TS_DEEP },
  { id: "react", lessons: _reactLessons, hand: REACT_DEEP },
  { id: "angular", lessons: _angularLessons, hand: ANGULAR_DEEP },
  { id: "extras", lessons: _extrasLessons, hand: EXTRAS_DEEP },
  { id: "projects", lessons: _projectsLessons, hand: PROJECTS_DEEP },
];

function writeGeneratedFile(trackId, overrides) {
  const varName = trackId.replace(/-/g, "_").toUpperCase() + "_GENERATED";
  const content = `/** AUTO-GENERATED — node scripts/curriculum/deep-content/generate-all-deep.mjs */\nexport const ${varName} = ${JSON.stringify(overrides, null, 2)};\n`;
  writeFileSync(join(outDir, `${trackId}.mjs`), content);
}

const stats = [];

for (const track of TRACKS) {
  const generated = buildGeneratedOverrides(track.lessons);
  writeGeneratedFile(track.id, generated);

  const afterMerge = applyAllDeepOverrides(track.lessons, generated, track.hand);
  const deepCount = afterMerge.filter(isFullyDeep).length;
  stats.push({
    track: track.id,
    total: track.lessons.length,
    hand: Object.keys(track.hand).length,
    generated: Object.keys(generated).length,
    deepAfter: deepCount,
  });
}

console.log("\nDeep content generation complete:\n");
for (const s of stats) {
  console.log(
    `  ${s.track.padEnd(18)} ${s.deepAfter}/${s.total} deep  (hand: ${s.hand}, generated: ${s.generated})`
  );
}

writeFileSync(
  join(outDir, "index.mjs"),
  `/** AUTO-GENERATED index */
export { GETTING_STARTED_GENERATED } from "./getting-started.mjs";
export { HTML_GENERATED } from "./html.mjs";
export { CSS_GENERATED } from "./css.mjs";
export { JAVASCRIPT_GENERATED } from "./javascript.mjs";
export { TYPESCRIPT_GENERATED } from "./typescript.mjs";
export { REACT_GENERATED } from "./react.mjs";
export { ANGULAR_GENERATED } from "./angular.mjs";
export { EXTRAS_GENERATED } from "./extras.mjs";
export { PROJECTS_GENERATED } from "./projects.mjs";
`
);

console.log(`\nWritten to ${outDir}/`);
