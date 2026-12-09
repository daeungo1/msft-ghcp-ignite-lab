# Tasks: Team Notice Board

**Input**: Design documents from `/specs/001-team-notice/`

**Tests**: REQUIRED by the team constitution (principle V).

## Phase 1: Setup (Team Golden Path)

- [X] T001 Create the team starter: `node <team-starter skill folder>/scripts/scaffold.mjs . --name "Team Notice"`
- [X] T002 Install dependencies: `npm run setup`
- [X] T003 Confirm the starter is green: `npm run test:api` and `npm run test:web`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [X] T004 Create `Notice` model in backend/app/notices/models.py and schemas in backend/app/notices/schemas.py
- [X] T005 Create repository in backend/app/notices/repository.py
- [X] T006 Register the `notices` router in backend/app/main.py
- [X] T007 [P] Create types and validation in frontend/src/features/notices/model.ts and API calls in frontend/src/features/notices/api.ts

---

## Phase 3: User Story 1 - 공지 목록 보기 (Priority: P1) 🎯 MVP

### Tests for User Story 1

- [X] T008 [P] [US1] API tests for AC1 (empty list) and AC5 (persists after restart) in backend/tests/test_notices.py
- [X] T009 [P] [US1] UI tests for AC1 (empty state) and AC5 (saved notices shown) in frontend/src/features/notices/notices.test.tsx

### Implementation for User Story 1

- [X] T010 [US1] Implement `list_notices` in backend/app/notices/service.py and `GET /api/notices` in backend/app/notices/routes.py
- [X] T011 [US1] Implement loading/empty/error states in frontend/src/features/notices/useNotices.ts and NoticeBoard.tsx, list in NoticeList.tsx

---

## Phase 4: User Story 2 - 공지 등록 (Priority: P1)

### Tests for User Story 2

- [X] T012 [P] [US2] API tests for AC2 (valid registration, boundary lengths) and AC4 (newest first) in backend/tests/test_notices.py
- [X] T013 [P] [US2] UI tests for AC2 (registration) and AC4 (new notice on top) in frontend/src/features/notices/notices.test.tsx

### Implementation for User Story 2

- [X] T014 [US2] Implement `create_notice` in backend/app/notices/service.py and `POST /api/notices` in backend/app/notices/routes.py
- [X] T015 [US2] Implement the form in frontend/src/features/notices/NoticeForm.tsx with TextField, TextAreaField, Button

---

## Phase 5: User Story 3 - 잘못된 입력 안내 (Priority: P2)

### Tests for User Story 3

- [X] T016 [P] [US3] API tests for AC3 (empty, too long, missing field → VALIDATION_ERROR envelope) in backend/tests/test_notices.py
- [X] T017 [P] [US3] UI tests for AC3 (field error, server reason) in frontend/src/features/notices/notices.test.tsx and model.test.ts

### Implementation for User Story 3

- [X] T018 [US3] Raise `InvalidInputError` with Korean reasons in backend/app/notices/service.py
- [X] T019 [US3] Show field errors and the server `error.message` in frontend/src/features/notices/NoticeForm.tsx

---

## Phase N: Team Verification

- [X] T020 Compose the screen in frontend/src/app/App.tsx with the team-design anatomy (PageHeader overview first) and summarize it in README.md
- [X] T021 Review the screen with the team-design review checklist (360/768/1280px, light/dark, reduced motion)
- [X] T022 Run `npm run test:api`, `npm run test:web`, and `npm run build`
- [X] T023 Run `/team-check` and reach 12/12
