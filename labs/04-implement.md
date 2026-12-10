---
description: Run B의 작업 목록을 구현하고 테스트와 Team Check를 확인합니다.
---

# 04 · Implement

| 항목 | 내용 |
|---|---|
| 목표 | tasks.md 순서대로 구현합니다. Team Plugin의 starter, skill, hook이 일하는 것을 봅니다 |
| 결과 | `backend/app/agents/`, `frontend/src/features/agents/`, 테스트, 체크된 tasks, Team Check 12/12 |
| 다음 | [05 · 확인과 비교](05-verify.md) |

## 할 일

**입력할 곳: Lab 03에서 이어 온 Copilot Chat · `workspace`.** 아래 명령을 붙여 넣으면
Copilot이 방금 만든 작업 목록을 읽고 테스트와 코드를 작성합니다. Terminal에 입력하지 않습니다.

```text
/speckit-implement
```

Copilot이 일하는 동안 할 일은 두 가지입니다.

1. `tasks.md`의 체크박스가 위에서부터 `[x]`로 바뀌는지 봅니다.
2. Chat에 `[team-web-standards]`로 시작하는 메시지가 보이면 손을 듭니다.
   Hook이 무언가를 막거나 알려 준 순간입니다.

마지막 task가 Team Check입니다. Copilot이 `hol check`를 실행해 12/12가 될 때까지 고칩니다.

## 지금 일어나는 일

| 순간 | Team Plugin 구성 | 성격 |
|---|---|---|
| 앱 골격, UI kit, 의존성이 이미 있음 (`hol init`이 만들어 둠) | `team-starter` skill의 golden path | 부품 |
| CSV를 검증해 SQLite에 적재 | starter의 `app.ingest.read_csv` | 부품 |
| Insight 문장을 server에서 계산(`limit_insight`, `rate_insight`, `saving_insight`, `headline`, `rank`) | starter의 `app.insights` | 부품 |
| Briefing → 핵심 지표 → 비용 도면 → agent 표 순서, 근거 링크, 상태는 색 + 모양 + 단어 | `team-design`, `team-ui` skill | 안내 |
| 비용 도면: 가운데 전체 → 부서 → agent, 누르면 펼침, 옆 시트에 글 (모눈, 좌표, 치수선, 표제란까지) | UI kit `Blueprint` (team-design T9). Model은 `groupBlueprint`에 데이터만 넘깁니다 | 부품 |
| `npm create vite`, `npm install chart.js`, `pip install pandas` 시도 | `preToolUse` hook이 차단 | 강제 |
| 편집 직후 `any`, raw color, 직접 `fetch` 발견 | `postToolUse` hook이 알림 | 강제 |
| 테스트 → 코드 → build → Team Check 순서 | 팀 preset의 tasks, implement command | 절차 |

## 대기 중 설명 — Plugin 해부 (facilitator)

Facilitator가 [plugin 폴더](../plugins/team-web-standards/)를 순서대로 엽니다.

1. `plugin.json` — Agent Plugins 1.0 manifest 한 장
2. `speckit-preset/` — constitution과 command 네 개. 방금 plan.md에 stack이 들어가고 tasks가 짧았던 이유
3. `skills/team-starter/` — Team Profile과 golden path starter
4. `skills/team-starter/assets/starter/backend/app/insights.py` — 경제적 model이 처음부터 만들 필요 없는 판단 부품.
   model은 숫자만 넘기고, 문장은 builder가 팀 방식으로 만듭니다
5. `skills/team-design/references/control-tower-standard.md` — 한 줄 요청이 AC1~AC6으로 펼쳐진 이유. 팀 임계값(예산 90%·100%, 오류율 2%, 절감 30%)은 여기 있습니다
6. `skills/team-design/references/blueprint-pattern.md`와 UI kit `Blueprint.tsx` — "Overview first, zoom, details on demand". 후보 비교, 구조, 움직임, 접근성까지 팀이 한 번 정해 둔 도면 패턴입니다. prompt 한 줄로는 나오기 어려운 화면을 30명이 똑같이 얻습니다
7. `com.github.copilot/hooks/` — 새는 것을 잡는 script
8. `skills/team-check/` — 판정은 model이 아니라 script

## 확인

* `tasks.md`가 모두 `[x]`
* `backend/app/agents/`와 `frontend/src/features/agents/`가 생겼다
* Copilot의 마지막 보고에 `점수: 12/12`

## 막혔을 때

| 증상 | 조치 |
|---|---|
| Copilot이 중간에 멈춤 | `계속 진행해줘`라고 입력합니다 |
| Team Check가 12/12가 아님 | `/team-check 결과의 FAIL 항목을 고쳐줘`라고 입력합니다 |
| 목표 시간보다 오래 걸림 | 시간만으로 실행을 중단하지 않습니다. 관람 모드가 필요할 때만 `hol checkpoint app`을 쓰고 자체 생성 결과와 구분합니다 |

> [!NOTE]
> **CLI로 진행할 때**: `/speckit-implement`를 입력합니다. Hook은 CLI에서도 같은 script로 실행됩니다.
