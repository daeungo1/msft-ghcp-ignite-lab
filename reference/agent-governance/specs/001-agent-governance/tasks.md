# Tasks: Agent Governance Dashboard

**Input**: Design documents from `/specs/001-agent-governance/`

**Tests**: REQUIRED by the team constitution (principle V).

## Phase 1: Setup (Team Golden Path)

- [X] T001 Create the team starter: `node <team-starter skill folder>/scripts/scaffold.mjs . --name "Agent Governance"`
- [X] T002 Install dependencies: `npm run setup`
- [X] T003 Confirm the starter is green: `npm run test:api` and `npm run test:web`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [X] T004 Create ORM tables in backend/app/governance/models.py and CSV row + API schemas in backend/app/governance/schemas.py
- [X] T005 Create `replace_all` and SQL aggregations in backend/app/governance/repository.py
- [X] T006 Load the five CSV files at startup with `app.ingest.read_csv` (`load_source_data` in backend/app/governance/service.py) and register the router in backend/app/main.py
- [X] T007 [P] Create API types, labels, and series helpers in frontend/src/features/governance/model.ts and API calls in frontend/src/features/governance/api.ts
- [X] T008 Create the template bar state and request handling in frontend/src/features/governance/useGovernanceDashboard.ts

---

## Phase 3: User Story 1 - 핵심 지표와 추세 보기 (Priority: P1) 🎯 MVP

### Tests for User Story 1

- [X] T009 [P] [US1] API tests for AC1 (period and previous period totals), AC2 (department filter, invalid period, unknown department), AC3 (daily tokens by model, active users) in backend/tests/test_governance.py
- [X] T010 [P] [US1] UI tests for AC1, AC2, AC3 in frontend/src/features/governance/governance.test.tsx

### Implementation for User Story 1

- [X] T011 [US1] Implement `get_filters`, `get_dashboard` summary and daily series in backend/app/governance/service.py and routes in backend/app/governance/routes.py
- [X] T012 [US1] Implement TemplateBar, OverviewGroup (QueryValue ×5), UsageGroup (Timeseries ×2) in frontend/src/features/governance/GovernanceDashboard.tsx and DashboardGroups.tsx

---

## Phase 4: User Story 2 - 비용과 예산 확인 (Priority: P1)

### Tests for User Story 2

- [X] T013 [P] [US2] API tests for AC4 (token and cost share, prorated budget, 100% boundary) in backend/tests/test_governance.py
- [X] T014 [P] [US2] UI tests for AC4 in frontend/src/features/governance/governance.test.tsx

### Implementation for User Story 2

- [X] T015 [US2] Implement model and department aggregation with `budget_status` in backend/app/governance/service.py
- [X] T016 [US2] Implement CostGroup (TopList ×2 with budget target and severity) in frontend/src/features/governance/DashboardGroups.tsx

---

## Phase 5: User Story 3 - 안정성 이상 발견 (Priority: P2)

### Tests for User Story 3

- [X] T017 [P] [US3] API tests for AC5 (breach flags) in backend/tests/test_governance.py
- [X] T018 [P] [US3] UI tests for AC5 (breach markers and dates) in frontend/src/features/governance/governance.test.tsx

### Implementation for User Story 3

- [X] T019 [US3] Implement daily error and throttle rates with breach flags in backend/app/governance/service.py
- [X] T020 [US3] Implement ReliabilityGroup (Timeseries with thresholds, breach summary) in frontend/src/features/governance/DashboardGroups.tsx

---

## Phase 6: User Story 4 - 위험한 agent 권한 찾기 (Priority: P2)

### Tests for User Story 4

- [X] T021 [P] [US4] API tests for AC6 (risk order and reasons) in backend/tests/test_governance.py
- [X] T022 [P] [US4] UI tests for AC6 (risky rows first with reasons) in frontend/src/features/governance/governance.test.tsx

### Implementation for User Story 4

- [X] T023 [US4] Implement `agent_risk` and agent sorting in backend/app/governance/service.py
- [X] T024 [US4] Implement AccessGroup (DataTable with row severity) in frontend/src/features/governance/DashboardGroups.tsx

---

## Phase 7: User Story 5 - 상태 안내 (Priority: P3)

### Tests for User Story 5

- [X] T025 [P] [US5] API tests for AC7 (missing file → DATA_ERROR, no usage → empty dashboard) in backend/tests/test_governance.py
- [X] T026 [P] [US5] UI tests for AC7 (loading, empty, unreachable server, retry, error envelope) in frontend/src/features/governance/governance.test.tsx

### Implementation for User Story 5

- [X] T027 [US5] Record data-file errors at startup and report them through the router dependency in backend/app/main.py and backend/app/governance/routes.py
- [X] T028 [US5] Implement page states and `다시 시도` in frontend/src/features/governance/GovernanceDashboard.tsx

---

## Phase 8: Polish

- [X] T029 Update README.md with the data folder, run steps, and API
- [X] T030 Run `/team-check` and fix every item until 12/12
- [X] T031 Run `npm test`, `npm run typecheck`, `npm run build` and check the screen in the browser (7/14/30일, 부서 전환)
