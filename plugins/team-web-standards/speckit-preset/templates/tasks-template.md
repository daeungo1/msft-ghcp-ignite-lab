---

description: "Task list template for team-web-standards features"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: REQUIRED by the team constitution (principle V). Every acceptance criterion gets a backend and a frontend test, written before the implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions (team golden path)

- **Backend**: `backend/app/[domain]/{models,schemas,repository,service,routes}.py`, tests in `backend/tests/test_[domain].py`
- **Frontend**: `frontend/src/features/[domain]/`, composed in `frontend/src/app/App.tsx`
- **Starter files** (`backend/app/main.py`, `db.py`, `errors.py`, `ingest.py`, `frontend/src/shared/`) already exist after T001
- **Source data**: files in `data/` (CSV, ...) are read-only; load them at startup with `app.ingest.read_csv`

<!--
  ============================================================================
  IMPORTANT: Keep Phase 1 and the final phase exactly as shaped below.
  Replace the sample user story tasks with real tasks from spec.md and plan.md.
  DO NOT keep sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Team Golden Path)

**Purpose**: Start from the team starter instead of generating a project

- [ ] T001 Create the team starter: load the `team-starter` skill and run `node <team-starter skill folder>/scripts/scaffold.mjs . --name "[APP NAME]"` (if the folder is unknown, find `team-starter/scripts/scaffold.mjs` under the installed `team-web-standards` plugin, e.g. `~/.copilot/installed-plugins`)
- [ ] T002 Install dependencies: `npm run setup`
- [ ] T003 Confirm the starter is green: `npm run test:api` and `npm run test:web`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain wiring that every user story needs

- [ ] T004 Create `[domain]` model in backend/app/[domain]/models.py and schemas in backend/app/[domain]/schemas.py
- [ ] T005 Create repository in backend/app/[domain]/repository.py
- [ ] T006 Register the `[domain]` router in backend/app/main.py (if the requirement has `data/` files: row models in schemas.py, `load_source_data` with `read_csv` in service.py, called from `create_app`)
- [ ] T007 [P] Create frontend types and validation in frontend/src/features/[domain]/model.ts and API calls in frontend/src/features/[domain]/api.ts
- [ ] T008 (dashboard only) Create the template bar state hook in frontend/src/features/[domain]/use[Feature]Dashboard.ts: newest request wins, previous values stay while updating, retry

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - [Title] (Priority: P1) 🎯 MVP

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Tests for User Story 1 (write first, confirm they FAIL) ⚠️

- [ ] T008 [P] [US1] API test for [acceptance criterion] in backend/tests/test_[domain].py
- [ ] T009 [P] [US1] UI test for [acceptance criterion] in frontend/src/features/[domain]/[domain].test.tsx

### Implementation for User Story 1

- [ ] T010 [US1] Implement [rule] in backend/app/[domain]/service.py (raise `InvalidInputError` on violations)
- [ ] T011 [US1] Implement [endpoint] in backend/app/[domain]/routes.py
- [ ] T012 [US1] Implement [screen] in frontend/src/features/[domain]/[Feature]Page.tsx with AppShell, UI kit, and loading/empty/error states

**Checkpoint**: User Story 1 is fully functional and testable independently

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Team Verification

**Purpose**: Prove the feature meets the team standard

- [ ] TXXX Compose the screen in frontend/src/app/App.tsx with the team-design anatomy from plan.md (PageHeader overview first) and summarize it in README.md
- [ ] TXXX Review the screen with the team-design review checklist (360/768/1280px, light/dark, reduced motion)
- [ ] TXXX Run `npm run test:api`, `npm run test:web`, and `npm run build`; fix failures in the implementation
- [ ] TXXX Run `/team-check` (team-check skill `check.mjs`) and reach 12/12

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup - BLOCKS all user stories
- **User Stories (Phase 3+)**: Depend on Foundational; tests in each story come before implementation
- **Team Verification (Final Phase)**: Depends on all user stories

## Notes

- [P] tasks = different files, no dependencies
- Do not edit team-owned files (`tokens.css`, `components.css`, `standard.ts`, `.team/standard.json`)
- Do not add packages outside the approved list; record the need in plan.md Open Questions instead
- Mark each task `[X]` when it is done
