# 03 · Specify, Plan, Tasks (20–31분)

| 항목 | 내용 |
|---|---|
| 목표 | Spec Kit 절차로 무엇을 만들지 고정하고, Team Plugin이 어떻게 만들지 고정하는 것을 봅니다 |
| 결과 | `specs/001-*/spec.md`, `plan.md`, `tasks.md` |
| 다음 | [04 · Implement](04-implement.md) |

각 단계가 끝나면 산출물에서 **볼 곳 한 군데**만 확인합니다.

## 1. Specify (4분)

새 Chat(`+`)을 열고 입력합니다. Run A와 **같은 요구사항**입니다.

```text
/speckit-specify REQUIREMENT.md의 요구사항으로 기능 명세를 작성해줘
```

**볼 곳 — `spec.md`**: 수용 기준 7개가 Given/When/Then으로 들어갔는가. 예산 100%, 검토 90일처럼 경계값이 Edge Cases에 있는가. 기술 용어가 없는가.
Constitution이 "기술 선택은 plan에서만"이라고 정했기 때문입니다.

## 2. Plan (4분)

```text
/speckit-plan
```

**볼 곳 — `plan.md`의 Technical Context와 Team Standard Check**

* React, Vite, TypeScript, FastAPI, SQLAlchemy 2, SQLite가 이미 적혀 있습니다. CSV는 시작할 때
  `app.ingest.read_csv`로 검증해 SQLite에 넣고, 차트는 팀 UI kit widget으로 그립니다(차트 library, pandas 없음).
* **내가 고르지 않았습니다.** Team Plugin의 preset이 plan template에 팀 값을 채워 두었습니다.
* Team Standard Check 표에서 원칙 I–V가 모두 PASS인지 봅니다.

**볼 곳 — `plan.md`의 UI Design**: `team-design` skill의 dashboard 규칙(D1–D8)으로 group 표가 채워졌는가.

| Group | 기대하는 모습 |
|---|---|
| TemplateBar | 기간 7/14/30일, 부서 선택, 비교 기간 표시 |
| 01 · OVERVIEW | KPI 5개(총 토큰, 총 비용, 일평균 활성 사용자, 오류율, throttling) + 직전 기간 대비 |
| 02–04 | 일별 토큰(model별 누적), 활성 사용자, model별 비용, 부서별 예산, 오류율·throttling 기준선 |
| 05 · ACCESS | 위험한 권한이 이유와 함께 맨 위인 표 |

Datadog 같은 운영 dashboard의 검증된 규칙(전역 조건, group, 비교 기준, 기준선, 색 + 모양 + 단어)이
skill에 들어 있어서, 경제적 model도 같은 설계 언어로 계획합니다.

> 사람이 승인하는 지점입니다. 팀 표준과 다른 선택이 있으면 여기서 멈추고 Copilot에게 고치게 합니다.

## 3. Tasks (3분)

```text
/speckit-tasks
```

**볼 곳 — `tasks.md`의 첫 task와 마지막 task**

* T001: 팀 golden path starter 생성 (`scaffold.mjs`)
* 각 user story: 테스트가 구현보다 먼저
* 마지막: `/team-check`로 남은 항목 확인 후 수정

## 확인

* `specs/` 아래에 spec, plan, tasks 세 파일
* plan.md에 팀 stack과 dashboard group 표, tasks.md의 T001이 golden path

## 대기 중 설명 (facilitator)

* Spec Kit은 **무엇을** 만들지(요구, 수용 기준, 작업 순서), Team Plugin은 **어떻게**
  만들지(stack, 구조, 디자인, 품질 기준)를 고정합니다.
* Plugin은 Spec Kit을 fork하지 않습니다. Spec Kit의 공식 확장 지점인 **preset**으로 template만 바꿉니다.

## 막혔을 때

| 증상 | 조치 |
|---|---|
| `/speckit-specify`가 목록에 없음 | Lab 02의 `hol init`을 다시 실행하고 새 Chat을 엽니다 |
| 26분까지 plan이 없음 | `hol checkpoint plan`으로 완성된 spec, plan을 받고 `/speckit-tasks`부터 진행합니다 |
| Clarify를 권함 | 오늘은 건너뜁니다. 시간이 남으면 `/speckit-clarify`를 써 봅니다 |

> [!NOTE]
> **CLI로 진행할 때**: `copilot` 입력창에 같은 slash command를 입력합니다.
