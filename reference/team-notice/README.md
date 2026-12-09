# Team Notice

> Contoso **team-web-standards 1.0.0** golden path로 만든 웹앱입니다.

## 실행

```bash
npm run setup     # frontend npm install + backend uv sync
npm run dev       # API :8000 + Web :5173
```

브라우저에서 <http://localhost:5173>을 엽니다.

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
frontend/src/app/         화면 조립 (AppShell)
frontend/src/features/    기능별 components, model, api, 테스트
frontend/src/shared/      Contoso UI kit, API client, design tokens (팀 소유)
specs/                    Spec Kit 산출물
```

## 기능

| 기능 | 화면 | API |
|---|---|---|
| 공지 목록 (최신순, 빈 상태 안내) | `frontend/src/features/notices/NoticeBoard.tsx` | `GET /api/notices` |
| 공지 등록 (제목 1~60자, 본문 1~500자) | `NoticeForm.tsx` | `POST /api/notices` |
| 잘못된 입력 안내 | field 오류, 서버 `error.message` | `422 VALIDATION_ERROR` |

명세: [specs/001-team-notice](specs/001-team-notice/spec.md)
