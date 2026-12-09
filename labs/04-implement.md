# 04 · Implement (31–45분)

| 항목 | 내용 |
|---|---|
| 목표 | tasks.md 순서대로 구현합니다. Team Plugin의 skill과 hook이 일하는 것을 봅니다 |
| 결과 | `backend/`, `frontend/`, 테스트, 체크된 tasks |
| 다음 | [05 · 확인과 비교](05-verify.md) |

## 할 일

```text
/speckit-implement
```

Copilot이 일하는 동안 할 일은 두 가지입니다.

1. `tasks.md`의 체크박스가 위에서부터 `[X]`로 바뀌는지 봅니다.
2. Chat에 `[team-web-standards]`로 시작하는 메시지가 보이면 손을 듭니다.
   Hook이 무언가를 막거나 알려 준 순간입니다.

## 지금 일어나는 일

| 순간 | Team Plugin 구성 | 성격 |
|---|---|---|
| T001에서 `scaffold.mjs` 실행 | `team-starter` skill의 golden path | 안내 |
| CSV 5개를 검증해 SQLite에 적재 | starter의 `app.ingest.read_csv` | 안내 |
| AppShell, TemplateBar, QueryValue, Timeseries, TopList, DataTable로 화면 조립 | `team-ui` skill | 안내 |
| Overview → 사용량 → 비용 → 안정성 → 권한 순서, 기준선과 상태 표시 | `team-design` skill의 dashboard 규칙 D1–D8 | 안내 |
| `npm create vite`, `npm install chart.js`, `pip install pandas` 시도 | `preToolUse` hook이 차단 | 강제 |
| 편집 직후 `any`, raw color, 직접 `fetch` 발견 | `postToolUse` hook이 알림 | 강제 |
| `backend/`, `frontend/` 규칙이 이후 요청에 붙음 | starter의 `.github/instructions/` | 안내 |

## 대기 중 설명 — Plugin 해부 (facilitator, 10분)

Facilitator가 [plugin 폴더](../plugins/team-web-standards/)를 순서대로 엽니다.

1. `plugin.json` — Agent Plugins 1.0 manifest 한 장
2. `speckit-preset/` — 방금 plan.md에 stack이 들어간 이유
3. `skills/team-starter/` — Team Profile과 golden path starter
4. `skills/team-ui/` — 모든 화면이 같은 Design System 품질을 갖는 이유
5. `skills/team-design/` — dashboard 규칙 D1–D8(Datadog 원칙 기반), pattern 결정표, Contoso Blueprint: 화면 완성도를 정하는 설계 기준
6. `com.github.copilot/hooks/` — 새는 것을 잡는 script
7. `skills/team-check/` — 판정은 model이 아니라 script

## 확인

* `tasks.md`의 대부분이 `[X]`
* `backend/app/<domain>/`과 `frontend/src/features/<domain>/`이 생겼다
* `data/`의 CSV는 그대로이고, backend가 시작할 때 읽는다

## 막혔을 때

| 증상 | 조치 |
|---|---|
| Copilot이 중간에 멈춤 | `계속 진행해줘`라고 입력합니다 |
| 45분까지 끝나지 않음 | `hol checkpoint app`으로 완성본에 합류하고 Lab 05로 갑니다 |
| 의존성 설치가 느림 | prebuild가 적용되지 않은 codespace일 수 있습니다. 기다리거나 checkpoint로 합류합니다 |

> [!NOTE]
> **CLI로 진행할 때**: `/speckit-implement`를 입력합니다. Hook은 CLI에서도 같은 script로 실행됩니다.
