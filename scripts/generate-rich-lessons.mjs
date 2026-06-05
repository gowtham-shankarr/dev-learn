import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { gettingStartedLessons } from "./curriculum/getting-started.mjs";
import { htmlLessons } from "./curriculum/html.mjs";
import { cssLessons } from "./curriculum/css.mjs";
import { reactLessons } from "./curriculum/react.mjs";
import { extrasLessons } from "./curriculum/extras.mjs";
import { projectsLessons } from "./curriculum/projects.mjs";
import { angularLessons } from "./curriculum/angular.mjs";
import { javascriptLessons } from "./curriculum/javascript.mjs";
import { typescriptLessons } from "./curriculum/typescript.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "../src/content/lessons");
mkdirSync(outDir, { recursive: true });

const tracks = {
  "getting-started": { lessons: gettingStartedLessons, title: "Getting Started", description: "Essential foundations before writing code — tools, internet, Git, and deployment.", icon: "Rocket", color: "bg-violet-500" },
  html: { lessons: htmlLessons, title: "HTML", description: "Complete HTML curriculum aligned with roadmap.sh — document structure, semantics, forms, validation, media, accessibility, SEO, performance, and Web Components.", icon: "Code2", color: "bg-orange-500" },
  css: { lessons: cssLessons, title: "CSS", description: "Complete CSS curriculum aligned with roadmap.sh — inline/internal/external CSS, selectors, box model, Flexbox, Grid, responsive design, variables, animations, BEM, Tailwind, a11y, and performance.", icon: "Palette", color: "bg-blue-500" },
  javascript: { lessons: javascriptLessons, title: "JavaScript", description: "Complete JavaScript curriculum aligned with javascript.info and roadmap.sh — language fundamentals, operators, scopes, async, DOM, events, fetch, storage, RegExp, and more.", icon: "Braces", color: "bg-yellow-500" },
  typescript: { lessons: typescriptLessons, title: "TypeScript", description: "Complete TypeScript curriculum aligned with roadmap.sh — setup, structural typing, inference, interfaces, generics, utility types, modules, Zod, testing, migration, and framework integration.", icon: "FileCode", color: "bg-indigo-500" },
  react: { lessons: reactLessons, title: "React", description: "Complete React curriculum aligned with roadmap.sh — JSX, hooks, Context, Router, TanStack Query, forms, TypeScript, Vite, testing, Next.js, and ecosystem.", icon: "Atom", color: "bg-cyan-500" },
  angular: { lessons: angularLessons, title: "Angular", description: "Complete Angular curriculum aligned with roadmap.sh — CLI, components, standalone, templates, DI, routing, guards, forms, HTTP, RxJS, signals, NgRx, SSR, testing, and deploy.", icon: "Triangle", color: "bg-red-500" },
  extras: { lessons: extrasLessons, title: "Pro Developer Skills", description: "Production-ready skills — REST APIs, auth, CORS, security, performance, CI/CD, code review, system design, interviews, monitoring, and career roadmap.", icon: "BookOpen", color: "bg-emerald-500" },
  projects: { lessons: projectsLessons, title: "Pro Projects", description: "Capstone portfolio projects — deploy hiring-grade apps: portfolio site, API dashboard, todo app, e-commerce UI, admin dashboard, blog, auth flow, and production launch checklist.", icon: "Briefcase", color: "bg-rose-500" },
};

for (const [id, track] of Object.entries(tracks)) {
  const varName = id.replace(/-/g, "_") + "Lessons";
  const content = `import type { Lesson } from "@/lib/types";\n\nexport const ${varName}: Lesson[] = ${JSON.stringify(track.lessons, null, 2)};\n`;
  writeFileSync(join(outDir, `${id}.ts`), content);
  console.log(`✓ ${id}: ${track.lessons.length} lessons`);
}

const trackMeta = Object.entries(tracks).map(([id, t], order) => ({
  id, title: t.title, description: t.description, icon: t.icon, color: t.color, order,
  lessonCount: t.lessons.length,
  estimatedMinutes: t.lessons.reduce((s, l) => s + l.estimatedMinutes, 0),
}));

writeFileSync(join(__dirname, "../src/content/tracks.ts"), `import type { Track } from "@/lib/types";
import { getting_startedLessons } from "./lessons/getting-started";
import { htmlLessons } from "./lessons/html";
import { cssLessons } from "./lessons/css";
import { javascriptLessons } from "./lessons/javascript";
import { typescriptLessons } from "./lessons/typescript";
import { reactLessons } from "./lessons/react";
import { angularLessons } from "./lessons/angular";
import { extrasLessons } from "./lessons/extras";
import { projectsLessons } from "./lessons/projects";

export const trackMeta = ${JSON.stringify(trackMeta, null, 2)} as const;

export const tracks: Track[] = [
  { id: "getting-started", title: "Getting Started", description: ${JSON.stringify(tracks["getting-started"].description)}, icon: "Rocket", color: "bg-violet-500", order: 0, lessons: getting_startedLessons },
  { id: "html", title: "HTML", description: ${JSON.stringify(tracks.html.description)}, icon: "Code2", color: "bg-orange-500", order: 1, lessons: htmlLessons },
  { id: "css", title: "CSS", description: ${JSON.stringify(tracks.css.description)}, icon: "Palette", color: "bg-blue-500", order: 2, lessons: cssLessons },
  { id: "javascript", title: "JavaScript", description: ${JSON.stringify(tracks.javascript.description)}, icon: "Braces", color: "bg-yellow-500", order: 3, lessons: javascriptLessons },
  { id: "typescript", title: "TypeScript", description: ${JSON.stringify(tracks.typescript.description)}, icon: "FileCode", color: "bg-indigo-500", order: 4, lessons: typescriptLessons },
  { id: "react", title: "React", description: ${JSON.stringify(tracks.react.description)}, icon: "Atom", color: "bg-cyan-500", order: 5, lessons: reactLessons },
  { id: "angular", title: "Angular", description: ${JSON.stringify(tracks.angular.description)}, icon: "Triangle", color: "bg-red-500", order: 6, lessons: angularLessons },
  { id: "extras", title: "Pro Developer Skills", description: ${JSON.stringify(tracks.extras.description)}, icon: "BookOpen", color: "bg-emerald-500", order: 7, lessons: extrasLessons },
  { id: "projects", title: "Pro Projects", description: ${JSON.stringify(tracks.projects.description)}, icon: "Briefcase", color: "bg-rose-500", order: 8, lessons: projectsLessons },
];

export function getTrack(id: string) { return tracks.find((t) => t.id === id); }
export function getLesson(trackId: string, slug: string) { return getTrack(trackId)?.lessons.find((l) => l.slug === slug); }
export function getAllLessons() { return tracks.flatMap((t) => t.lessons.map((l) => ({ ...l, trackTitle: t.title }))); }
export function getAdjacentLessons(trackId: string, slug: string) {
  const track = getTrack(trackId);
  if (!track) return { prev: null, next: null };
  const idx = track.lessons.findIndex((l) => l.slug === slug);
  let prev = idx > 0 ? { track: trackId, lesson: track.lessons[idx - 1] } : null;
  let next = idx < track.lessons.length - 1 ? { track: trackId, lesson: track.lessons[idx + 1] } : null;
  if (!prev && track.order > 0) { const pt = tracks[track.order - 1]; prev = { track: pt.id, lesson: pt.lessons[pt.lessons.length - 1] }; }
  if (!next && track.order < tracks.length - 1) { const nt = tracks[track.order + 1]; next = { track: nt.id, lesson: nt.lessons[0] }; }
  return { prev, next };
}
`);

const total = Object.values(tracks).reduce((s, t) => s + t.lessons.length, 0);
console.log(`\nTotal: ${total} rich lessons generated`);
