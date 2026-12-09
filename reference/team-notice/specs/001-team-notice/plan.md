# Implementation Plan: Team Notice Board

**Branch**: `001-team-notice` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-team-notice/spec.md`

## Summary

공지 한 종류(Notice)를 등록하고 최신순으로 보여 주는 보드입니다. Team golden path의
backend에 `notices` domain(목록 조회, 등록 API 2개)을 추가하고, frontend에 `notices`
feature(입력 form, 목록, 상태 표시)를 추가합니다.

## Technical Context

**Team Standard**: team-web-standards 1.0.0 (Contoso Team Profile, `team-starter` skill)

**Language/Version**: TypeScript 6 (strict) on Node.js 24 LTS (minimum 22.12); Python 3.12+

**Primary Dependencies**: React 19, Vite 8 (frontend); FastAPI, SQLAlchemy 2 (backend)

**Storage**: SQLite (`backend/data/app.db`) through SQLAlchemy 2

**Testing**: pytest + FastAPI TestClient (backend); Vitest 5 + Testing Library (frontend)

**Target Platform**: Local web app. Web `http://localhost:5173`, API `http://localhost:8000` behind the `/api` proxy

**Project Type**: Web application (backend + frontend) created from the team golden path

**Performance Goals**: N/A for this feature

**Constraints**: Approved packages only; error envelope `{"error": {"code", "message"}}`; Contoso UI kit and `var(--ct-*)` tokens only

**Scale/Scope**: 화면 1개, entity 1개 (Notice), endpoint 2개 (`GET`, `POST /api/notices`)

## Constitution Check

### Team Standard Check

| # | Constitution principle | Plan decision | Status |
|---|---|---|---|
| I | Team Profile Stack | React + Vite + TypeScript, FastAPI + SQLAlchemy 2 + SQLite, 새 package 없음 | PASS |
| II | Golden Path First | `team-starter` scaffold로 시작, 팀 소유 파일 수정 없음 | PASS |
| III | Domain Modules and Contracts | `backend/app/notices/`, `frontend/src/features/notices/`, `InvalidInputError` envelope, `apiGet`/`apiPost` | PASS |
| IV | Contoso Design System | `AppShell`, `Card`, `TextField`, `TextAreaField`, `Button`, `StatusMessage` | PASS |
| V | Test-First Acceptance | AC1–AC5마다 pytest와 Vitest 테스트를 먼저 작성 | PASS |

## Project Structure

### Documentation (this feature)

```text
specs/001-team-notice/
├── spec.md
├── plan.md
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── main.py              # include_router(notices_router)
│   └── notices/
│       ├── models.py        # Notice(id, title, body, created_at)
│       ├── schemas.py       # NoticeCreate, NoticeRead (camelCase)
│       ├── repository.py    # add, list_latest_first
│       ├── service.py       # 1~60 / 1~500 validation → InvalidInputError
│       └── routes.py        # GET/POST /api/notices
└── tests/
    └── test_notices.py

frontend/
└── src/
    ├── app/App.tsx          # AppShell + NoticeBoard
    └── features/notices/
        ├── api.ts
        ├── model.ts         # types, validateDraft
        ├── useNotices.ts    # loading / error / ready
        ├── NoticeBoard.tsx
        ├── NoticeForm.tsx
        ├── NoticeList.tsx
        ├── notices.css
        ├── model.test.ts
        └── notices.test.tsx
```

**Structure Decision**: Team golden path (web application). `notices` domain과 feature만 추가합니다.

## UI Design (team-design)

**First question**: 지금 팀에 공지가 몇 건 있고, 가장 최근 공지는 무엇인가?

**Page anatomy**: PageHeader(`01 · TEAM BOARD`) + StatGroup(전체 공지, 오늘 등록, 최근 등록) → SplitLayout(aside: 새 공지 form, main: 공지 목록 Card Feed)

**Pattern decision**:

| 후보 | 판단 |
|---|---|
| **P1 Overview Band + P2 Split Workspace + P3 Card Feed** | 채택. 현황을 먼저 보여 주고, 쓰기와 읽기를 한 화면에서 오간다 |
| P5 Bento Overview | 지표가 3개뿐이라 tile이 비어 보인다 |
| P4 Details-on-demand (상세 화면) | 본문이 500자 이하라 목록에서 바로 읽는 편이 빠르다 |

**States**:

| 상태 | 형태 | 문구 |
|---|---|---|
| Loading | Skeleton, 지표는 `—` | - |
| Empty | StatusMessage empty | 아직 등록된 공지가 없습니다. 첫 공지를 올려 보세요. |
| Error | StatusMessage error | 서버의 `error.message` (예: 서버에 연결할 수 없습니다. API가 실행 중인지 확인하세요.) |
| Success | 새 공지가 목록 맨 위에 `ct-reveal`로 등장, 지표 갱신 | - |

## API Contract

| Method | Path | Request | Success | Error |
|---|---|---|---|---|
| `GET` | `/api/notices` | - | `200` `Notice[]` (최신순) | - |
| `POST` | `/api/notices` | `{ "title": string, "body": string }` | `201` `Notice` | `422` `{"error": {"code": "VALIDATION_ERROR", "message": "제목은 1~60자로 입력하세요."}}` |

`Notice`: `{ "id": number, "title": string, "body": string, "createdAt": ISO-8601 }`

## Open Questions

- None

## Complexity Tracking

해당 없음
