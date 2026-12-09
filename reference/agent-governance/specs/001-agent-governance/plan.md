# Implementation Plan: Agent Governance Dashboard

**Branch**: `001-agent-governance` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-agent-governance/spec.md`

## Summary

`data/`의 CSV 5개를 시작할 때 검증해 SQLite에 적재하고, 기간과 부서 조건으로 집계한 결과를
대시보드 한 화면에 보여 줍니다. Backend에 `governance` domain(필터 API, 대시보드 API 2개)을,
frontend에 `governance` feature(template bar + widget group 5개)를 추가합니다.
차트와 표는 팀 UI kit의 dashboard widget(`QueryValue`, `Timeseries`, `TopList`, `DataTable`)으로 조립합니다.

## Technical Context

**Team Standard**: team-web-standards 1.0.0 (Contoso Team Profile, `team-starter` skill)

**Language/Version**: TypeScript 6 (strict) on Node.js 24 LTS (minimum 22.12); Python 3.12+

**Primary Dependencies**: React 19, Vite 8 (frontend); FastAPI, SQLAlchemy 2, pydantic 2 (backend)

**Storage**: CSV 5개(`data/`, 원천) → 시작할 때 `app.ingest.read_csv`로 검증 → SQLite(`backend/data/app.db`)

**Testing**: pytest + FastAPI TestClient (backend, 작은 fixture CSV); Vitest 5 + Testing Library (frontend, fetch stub)

**Target Platform**: Local web app. Web `http://localhost:5173`, API `http://localhost:8000` behind the `/api` proxy

**Project Type**: Web application (backend + frontend) created from the team golden path

**Performance Goals**: 30일 전체 부서 대시보드 응답 300ms 이하(사용 행 약 2,900개, SQL 집계)

**Constraints**: Approved packages only (차트 library, pandas 없음); error envelope `{"error": {"code", "message"}}`; Contoso UI kit과 `var(--ct-*)` token만 사용

**Scale/Scope**: 화면 1개, CSV 5개, endpoint 2개, widget 12개

## Constitution Check

### Team Standard Check

| # | Constitution principle | Plan decision | Status |
|---|---|---|---|
| I | Team Profile Stack | 새 package 없음. CSV는 표준 library `csv` + pydantic(`app.ingest`), 차트는 UI kit SVG widget | PASS |
| II | Golden Path First | `team-starter` scaffold로 시작, 팀 소유 파일 수정 없음 | PASS |
| III | Domain Modules and Contracts | `backend/app/governance/`, `frontend/src/features/governance/`, `InvalidInputError`/`NotFoundError`/`DataFileError` envelope, `apiGet` | PASS |
| IV | Contoso Design System | `AppShell width="wide"`, `TemplateBar`, `WidgetGroup`, `QueryValue`, `Timeseries`, `TopList`, `DataTable`, `SeverityBadge`, `StatusMessage` | PASS |
| V | Test-First Acceptance | AC1–AC7마다 pytest와 Vitest 테스트를 먼저 작성 | PASS |

## Project Structure

### Documentation (this feature)

```text
specs/001-agent-governance/
├── spec.md
├── plan.md
└── tasks.md
```

### Source Code (repository root)

```text
data/                         # CSV 5개 + README.md (원천, 수정하지 않음)
backend/
├── app/
│   ├── main.py               # 시작할 때 load_source_data, include_router(governance_router)
│   └── governance/
│       ├── models.py         # Department, AiModel, Agent, UsageDaily, ActiveUsersDaily
│       ├── schemas.py        # CSV row (snake_case) + API response (camelCase)
│       ├── repository.py     # replace_all, SQL 집계(usage_totals, by_day_and_model, ...)
│       ├── service.py        # 기간, 기준치, 예산 상태, agent 위험 규칙
│       └── routes.py         # GET /api/governance/filters, /dashboard
└── tests/
    └── test_governance.py    # 작은 fixture CSV로 AC1–AC7

frontend/
└── src/
    ├── app/App.tsx           # AppShell(width="wide", environment="SAMPLE DATA") + GovernanceDashboard
    └── features/governance/
        ├── api.ts
        ├── model.ts          # API 타입, 위험·권한 label, model 색, 시리즈 변환
        ├── useGovernanceDashboard.ts   # 조건 상태, 최신 요청 우선, 다시 시도
        ├── GovernanceDashboard.tsx     # TemplateBar + group 5개 + 페이지 상태
        ├── DashboardGroups.tsx         # Overview, Usage, Cost, Reliability, Access
        ├── governance.css
        └── governance.test.tsx
```

**Structure Decision**: Team golden path (web application). `governance` domain과 feature만 추가합니다.

## UI Design (team-design)

**First question**: 선택한 기간에 AI agent를 얼마나 썼고, 평소보다 비용이나 오류가 늘었는가?

**Dashboard anatomy** (D1, 12-column grid, 위에서 아래로 overview → detail):

| Group | Widgets (span) | 답하는 질문 |
|---|---|---|
| `TemplateBar` (sticky) | 기간 `SegmentedControl` 7/14/30, 부서 `SelectField`, 기간·비교 기간 meta | 어떤 조건으로 보고 있나 |
| 01 · OVERVIEW | `QueryValue` 총 토큰(3), 총 비용(3), 일평균 활성 사용자(2), 오류율(2), throttling 비율(2) | 평소와 다른가 |
| 02 · USAGE | `Timeseries` stacked-bars 일별 토큰 model별(8), area 일별 활성 사용자(4) | 어떤 model이, 몇 명이 |
| 03 · COST | `TopList` model별 비용 + 토큰·비용 비중(6), 부서별 비용 + 예산 marker(6) | 누가 더 싸게, 누가 초과 |
| 04 · RELIABILITY | `Timeseries` line + 기준선 오류율(6), throttling(6), 초과일 문장 | 언제 문제가 있었나 |
| 05 · ACCESS | `DataTable` agent 권한(12), 위험 먼저, 행 severity | 무엇을 정리해야 하나 |

**Pattern decision**:

| 후보 | 판단 |
|---|---|
| **D-pattern Dashboard (TemplateBar + WidgetGroup + 12-col grid)** | 채택. 지표가 많고 서로 비교해야 하며, 같은 조건이 모든 widget에 적용된다 |
| P1 Overview Band + P2 Split Workspace | 입력 form이 없는 읽기 전용 화면이라 split이 필요 없다 |
| P5 Bento Overview | 숫자 tile만으로는 추세와 기준 초과일을 보여 줄 수 없다 |

**Color and thresholds** (D5): model은 catalog 순서로 categorical 색 1–4를 고정해 모든 widget에서 같은 색. 상태는 `ok/warn/alert` token + 모양(●◆▲) + 단어. 기준선은 점선과 label, 초과일은 점과 날짜 문장.

**Formatting** (D6): 토큰은 K/M/B, 비용은 `$`(100 미만은 센트), 비율은 `%` 소수 1–2자리, 날짜 축은 `MM/DD`.

**States** (D7):

| 상태 | 형태 | 문구 |
|---|---|---|
| Loading (첫 요청) | 각 widget 자리에 Skeleton | `<widget> 불러오는 중` |
| Loading (조건 변경) | 이전 값 유지, meta에 `업데이트 중` | - |
| Empty | StatusMessage empty | 선택한 기간과 부서에 사용 데이터가 없습니다. 기간이나 부서를 바꿔 보세요. |
| Error | StatusMessage error + `다시 시도` | 서버의 `error.message` 또는 서버에 연결할 수 없습니다. API가 실행 중인지 확인하세요. |
| No data point | 차트 선이 끊기고 tooltip은 `데이터 없음` | - |

## API Contract

| Method | Path | Request | Success | Error |
|---|---|---|---|---|
| `GET` | `/api/governance/filters` | - | `200` `{ departments, models, periods: [7,14,30], dataStart, dataEnd }` | `500 DATA_ERROR` |
| `GET` | `/api/governance/dashboard` | `?days=7\|14\|30&department=<id>\|all` | `200` `Dashboard` | `422 VALIDATION_ERROR`, `404 NOT_FOUND`, `500 DATA_ERROR` |

`Dashboard`: `{ period, department, thresholds, summary: { current, previous }, daily[], models[], departments[], agents[] }` (camelCase, `backend/app/governance/schemas.py`)

## Complexity Tracking

없음. 팀 표준에서 벗어난 결정이 없습니다.
