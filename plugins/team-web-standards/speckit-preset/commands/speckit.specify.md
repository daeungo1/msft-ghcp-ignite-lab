---
description: "Team specify: write a short, testable spec.md for one feature (team-web-standards)"
---

## User Input

```text
$ARGUMENTS
```

The input is the feature description. If it names a file (for example `REQUIREMENT.md`), read that file.

## Do

1. Feature directory: `specs/001-<short-name>`, where `<short-name>` is 2–4 lowercase English words with
   hyphens taken from the feature title (for example `specs/001-agent-control-tower`). Create it and write
   `.specify/feature.json`:
   ```json
   { "feature_directory": "specs/001-<short-name>" }
   ```
2. Write `<feature_directory>/spec.md` in Korean (keep English technical terms), at most 60 lines, with exactly
   these sections:
   - `# Feature Specification: <title>` and one line `**Input**: <source file or "chat">`
   - `## 개요`: two or three sentences: who uses the screen and the first question it answers.
   - `## 사용자 시나리오`: 2–3 numbered scenarios, one line each.
   - `## 수용 기준`: `AC1`, `AC2`, … one per requirement item, in the requirement's order. Each is observable and
     testable and keeps every number from the requirement (thresholds, counts, periods).
   - `## 데이터`: source files and the columns the feature uses.
   - `## 범위 밖`: copy from the requirement.
   - `## 가정`: the defaults you chose for anything unspecified. Do not ask the user questions.
3. Report the feature directory and the number of acceptance criteria, then stop.

## Do not

- Run scripts, create git branches, or write any file other than the two above.
- Name technologies, files, or code in spec.md. That belongs to the plan.
