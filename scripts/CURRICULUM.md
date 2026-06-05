# DevLearn Curriculum Scripts

## Commands

| Script | Command | Purpose |
|--------|---------|---------|
| Deep overrides | `npm run curriculum:deep` | Regenerates `scripts/curriculum/deep-content/generated/*.mjs` from base lesson arrays |
| Lesson output | `npm run curriculum:generate` | Writes `src/content/lessons/*.ts` and `src/content/tracks.ts` |
| Full build | `npm run build` | Runs deep → generate → `next build` |
| Progress tests | `npm test` | Unit tests for progress helper logic |

## Directory layout

```
scripts/curriculum/
  helper.mjs              # Lesson builder (L, q)
  *-deep/                 # Hand-authored deep content per track
  deep-content/
    merge.mjs             # applyAllDeepOverrides — hand wins over generated
    generate-all-deep.mjs # Batch generator for generated overrides
  *.mjs                   # Per-track base lesson arrays
scripts/generate-rich-lessons.mjs
```

## Adding or editing lessons

1. Edit the track file (e.g. `javascript.mjs`) or hand-deep override (e.g. `js-deep/part1.mjs`).
2. Run `npm run curriculum:deep` if you changed base arrays or deep overrides.
3. Run `npm run curriculum:generate` to refresh `src/content/lessons/`.
4. Run `npm run build` before deploy.

Hand-authored content in `*-deep/` always overrides thin generated fields via `mergeLessonOverride`.

## Practice tasks

Every lesson gets a **topic-specific programming task** via `deep-content/practice-tasks.mjs`:

- Applied automatically in `applyAllDeepOverrides` when `tryIt` is thin or generic
- Structure: Goal → Part A/B/C → Done when → optional Bonus
- Slug-specific tasks for key topics; category inference (functions, DOM, flexbox, hooks, etc.) for the rest
- Hand-authored practice is kept when it is already substantial (200+ chars, not generic boilerplate)

## Progress storage (app runtime)

Learner data is stored in the browser under `dev-learning-progress`:

- `completedLessons`, `lastVisited`, `quizScores`
- `bookmarkedLessons`, `studyDates`, `lessonNotes`

Export/import is available on the Study Dashboard (`/learn`).
