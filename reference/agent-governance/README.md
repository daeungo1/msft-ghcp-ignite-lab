# Agent Governance

> Contoso **team-web-standards 1.0.0** golden path로 만든 웹앱입니다.

## 실행

```bash
npm run setup     # frontend npm install + backend uv sync
npm run dev       # API :8000 + Web :5173
```

브라우저에서 <http://localhost:5173>을 엽니다. API는 시작할 때 `data/`의 CSV 5개를 검증해 SQLite에 적재합니다.
다른 데이터 폴더를 쓰려면 `TEAM_APP_DATA` 환경 변수에 경로를 넣습니다.

## 검증

| 목적 | 명령 |
|---|---|
| Backend tests | `npm run test:api` |
| Frontend tests | `npm run test:web` |
| Type check | `npm run typecheck` |
| Build | `npm run build` |
| Team conformance | `/team-check` (12/12) |

## 구조

```text
backend/app/<domain>/     models, schemas, repository, service, routes
backend/tests/            pytest (수용 기준마다 1개 이상)
data/                     원천 CSV 5개와 설명(README.md), 수정하지 않음
frontend/src/app/         화면 조립 (AppShell)
frontend/src/features/    기능별 components, model, api, 테스트
frontend/src/shared/      Contoso UI kit, API client, design tokens (팀 소유)
specs/                    Spec Kit 산출물
```

## 기능

**Agent Governance Dashboard** ([spec](specs/001-agent-governance/spec.md) · [plan](specs/001-agent-governance/plan.md) · [tasks](specs/001-agent-governance/tasks.md))

| Group | 내용 |
|---|---|
| Template bar | 기간 7/14/30일, 부서. 모든 widget에 적용, 직전 같은 길이 기간과 비교 |
| 01 · Overview | 총 토큰, 총 비용, 일평균 활성 사용자, 오류율, throttling 비율 + 증감 |
| 02 · Usage | 일별 토큰(model별 누적 막대), 일별 활성 사용자 |
| 03 · Cost | model별 비용(토큰·비용 비중), 부서별 비용 vs 기간 예산(90% 주의, 100% 위험) |
| 04 · Reliability | 일별 오류율(기준 2%), throttling 비율(기준 5%), 초과일 표시 |
| 05 · Access | agent 권한 표. 승인되지 않은 admin, 회수 후 사용, 90일 넘게 미검토가 이유와 함께 맨 위 |

| Method | Path | 설명 |
|---|---|---|
| `GET` | `/api/governance/filters` | 부서, model, 기간, 데이터 날짜 범위 |
| `GET` | `/api/governance/dashboard?days=30&department=all` | 모든 widget 데이터 |
