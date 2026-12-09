---
description: "Team implement: execute tasks.md in order with the team starter and gates"
---

## User Input

```text
$ARGUMENTS
```

## Read

`.specify/feature.json`, `<feature_directory>/tasks.md`, `<feature_directory>/plan.md`, `<feature_directory>/spec.md`,
`.specify/memory/constitution.md`. Read starter files only when a task needs them
(`backend/app/insights.py`, `frontend/src/shared/ui/index.ts`, `frontend/src/shared/api/client.ts`).

## Do

1. Execute the tasks in order. After each task, change its `- [ ]` to `- [x]` in tasks.md.
2. Write the sentences of the briefing only through the `app.insights` builders, and test them with exact strings.
3. Use the Contoso UI kit from `frontend/src/shared/ui` and `var(--ct-*)` tokens. Do not edit team-owned files
   (`tokens.css`, `components.css`, `standard.ts`, `.team/standard.json`).
4. Show loading, empty, and error states with `StatusMessage` (and a retry `Button` for errors). Team Check looks for it.
5. Run each test suite once, right after its code: `npm run test:api` after the backend, `npm run test:web` after the
   frontend. Do not rerun passing suites. The final gate is one Team Check run, which runs both suites again.
   Team Check also fails while any task is unchecked, so mark every task `[x]` before that run.
6. When a gate fails, fix the code, not the test expectation, and run only that gate again.
7. Finish with a report: each command you ran and its result line (passed counts, build, Team Check score).

## Do not

- Install packages outside the team profile, or add a chart library.
- Rewrite starter files that the plan does not name.
