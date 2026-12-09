# Copilot instructions — Agent Governance

이 저장소는 Contoso **team-web-standards** golden path로 만들었습니다.
`.specify/memory/constitution.md`의 원칙과 아래 규칙을 모든 요청에 적용합니다.

## 기술 스택

* Frontend: React 19, Vite 8, TypeScript strict. Backend: FastAPI, SQLAlchemy 2, pydantic 2, SQLite.
* 차트는 UI kit dashboard widget(`QueryValue`, `Timeseries`, `TopList`, `DataTable`)으로 그립니다. 차트 library, pandas를 설치하지 않습니다.
* CSV 같은 원천 파일은 `app.ingest.read_csv`로 검증해 SQLite에 적재합니다.
* 승인 목록 밖의 package를 설치하지 않습니다. 필요하면 plan의 Open questions에 남깁니다.
* 팀 소유 파일(`tokens.css`, `components.css`, `standard.ts`, `.team/standard.json`)은 수정하지 않습니다.

## 설계

* 화면 골격과 pattern은 `team-design` skill을 따릅니다. 지표 화면은 dashboard 규칙 D1–D8
  (template bar, widget group, 비교 기준, 상태 색 + 모양 + 단어, 데이터 없음 ≠ 0).
* 부품과 props는 `team-ui` skill을 따릅니다.

## 작업 방식

* 기능은 Spec Kit 순서(specify → plan → tasks → implement)로 진행합니다.
* 수용 기준마다 테스트를 먼저 작성하고 실패를 확인한 뒤 구현합니다.
* 완료 보고 전에 `npm run test:api`, `npm run test:web`, `npm run build`, `/team-check`를
  실행하고 결과를 그대로 적습니다.

## 실행

* `npm run setup` 후 `npm run dev` → Web http://localhost:5173, API http://localhost:8000
