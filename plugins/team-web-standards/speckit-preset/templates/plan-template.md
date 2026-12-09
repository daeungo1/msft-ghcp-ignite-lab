# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]

**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `__SPECKIT_COMMAND_PLAN__` command; its definition describes the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  team-web-standards 1.0.0: the values below are fixed by the Contoso Team Profile.
  Keep them as written. Fill only the feature-specific lines marked [FEATURE].
  Do not mark these values NEEDS CLARIFICATION and do not research alternatives.
-->

**Team Standard**: team-web-standards 1.0.0 (Contoso Team Profile, `team-starter` skill)

**Language/Version**: TypeScript 6 (strict) on Node.js 24 LTS (minimum 22.12); Python 3.12+

**Primary Dependencies**: React 19, Vite 8 (frontend); FastAPI, SQLAlchemy 2, pydantic 2 (backend)

**Storage**: SQLite (`backend/data/app.db`) through SQLAlchemy 2. Source files (`data/*.csv`) are read-only and loaded at startup with `app.ingest.read_csv`

**Testing**: pytest + FastAPI TestClient (backend); Vitest 5 + Testing Library (frontend)

**Target Platform**: Local web app. Web `http://localhost:5173`, API `http://localhost:8000` behind the `/api` proxy

**Project Type**: Web application (backend + frontend) created from the team golden path

**Performance Goals**: [FEATURE: only if the spec states one, otherwise "N/A for this feature"]

**Constraints**: Approved packages only (no chart library, no pandas); error envelope `{"error": {"code", "message"}}`; Contoso UI kit and `var(--ct-*)` tokens only

**Scale/Scope**: [FEATURE: number of screens, entities, and endpoints]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Team Standard Check

| # | Constitution principle | Plan decision | Status |
|---|---|---|---|
| I | Team Profile Stack | React + Vite + TypeScript, FastAPI + SQLAlchemy 2 + SQLite, approved packages only | [PASS/FAIL] |
| II | Golden Path First | Start from `team-starter` scaffold; team-owned files untouched | [PASS/FAIL] |
| III | Domain Modules and Contracts | `backend/app/[domain]/`, `frontend/src/features/[domain]/`, error envelope, `shared/api/client.ts` | [PASS/FAIL] |
| IV | Contoso Design System | `AppShell`, UI kit (dashboard widgets for charts), tokens, team-design anatomy or dashboard groups (D1–D8), pattern decision, loading/empty/error states | [PASS/FAIL] |
| V | Test-First Acceptance | One pytest and one Vitest test per acceptance criterion, written first | [PASS/FAIL] |

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (__SPECKIT_COMMAND_PLAN__ command output)
├── research.md          # Phase 0 output (__SPECKIT_COMMAND_PLAN__ command)
├── data-model.md        # Phase 1 output (__SPECKIT_COMMAND_PLAN__ command)
├── quickstart.md        # Phase 1 output (__SPECKIT_COMMAND_PLAN__ command)
├── contracts/           # Phase 1 output (__SPECKIT_COMMAND_PLAN__ command)
└── tasks.md             # Phase 2 output (__SPECKIT_COMMAND_TASKS__ command - NOT created by __SPECKIT_COMMAND_PLAN__)
```

### Source Code (repository root)
<!--
  Team golden path layout. Replace [domain] with the feature's domain name
  and list the concrete files this feature adds. Keep the starter files as they are.
-->

```text
data/                        # source files from the requirement (CSV, ...): read-only, loaded at startup
backend/
├── app/
│   ├── main.py              # starter: create_app(); load source data, include_router([domain])
│   ├── ingest.py            # starter: read_csv(path, RowModel) with file/line errors
│   ├── db.py                # starter
│   ├── errors.py            # starter: team error envelope
│   └── [domain]/
│       ├── models.py
│       ├── schemas.py
│       ├── repository.py
│       ├── service.py
│       └── routes.py
└── tests/
    └── test_[domain].py

frontend/
└── src/
    ├── app/App.tsx          # AppShell composition
    ├── features/[domain]/
    │   ├── api.ts
    │   ├── model.ts
    │   ├── [Feature]Page.tsx
    │   └── [domain].test.tsx
    └── shared/              # starter: ui kit, api client, tokens (team-owned)
```

**Structure Decision**: Team golden path (web application). [FEATURE: list the domain and files added]

## UI Design (team-design)

<!--
  Follow the team-design skill. Keep this section short and concrete.
-->

**First question**: [FEATURE: what must the user know first on this screen, in one sentence]

**Page anatomy**: [Workspace: PageHeader + StatGroup → SplitLayout(aside: form, main: list)
  | Dashboard: AppShell width="wide" → TemplateBar → WidgetGroup × N (overview → trend → compare → anomaly → action)]

**Dashboard groups** (dashboard only, team-design D1–D4):

| Group | Widgets (span) | 답하는 질문 |
|---|---|---|
| TemplateBar | [period SegmentedControl, scope SelectField, meta: period · comparison period] | 어떤 조건으로 보고 있나 |
| 01 · OVERVIEW | [QueryValue × 4–6 (span 2–3) with previous period and thresholds] | 평소와 다른가 |
| [02 · ...] | [Timeseries (span ≥ 4) / TopList / DataTable] | [question] |

**Color, thresholds, numbers** (team-design D5–D6): [entity → categorical color 1–8; warn/alert thresholds; K/M/B, `$`, `%`, `MM/DD`]

**Pattern decision**:

| 후보 | 판단 |
|---|---|
| [Adopted pattern from the team-design catalog] | 채택. [why it fits the first question] |
| [Alternative] | [why not] |

**States**:

| 상태 | 형태 | 문구 |
|---|---|---|
| Loading | Skeleton (dashboard: each widget keeps its place) | - |
| Updating | previous values stay, template bar meta shows 업데이트 중 | - |
| No data | dashboard: broken line / `데이터 없음`, never 0 | - |
| Empty | StatusMessage empty | [what is missing + one next action] |
| Error | StatusMessage error + 다시 시도 | [what failed + how to recover] |
| Success | new item with ct-reveal | - |

## Open Questions

> Requirements the Team Profile does not cover (for example a package outside the approved list). Do not implement them; ask the team.

- [None, or describe the question]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., extra package] | [current need] | [why the approved stack is insufficient] |
