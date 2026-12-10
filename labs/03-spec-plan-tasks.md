---
description: 한 줄 요청에서 팀 표준에 맞춘 Spec Kit 산출물 세 개를 만듭니다.
---

# 03 · Specify, Plan, Tasks

| 항목 | 내용 |
|---|---|
| 목표 | Spec Kit 절차로 무엇을 만들지 고정하고, Team Plugin이 어떻게 만들지 고정하는 것을 봅니다 |
| 결과 | `specs/001-agent-control-tower/spec.md`, `plan.md`, `tasks.md` |
| 다음 | [04 · Implement](04-implement.md) |

세 단계 모두 아래 상자의 prompt를 **그대로 복사해** 붙여 넣습니다. 팀 preset이 각 단계를 짧은 팀 버전으로
바꿔 두었기 때문에 각 단계에서 핵심 산출물 하나를 확인합니다. 시간표는 목표이며,
정해진 분을 넘겨도 산출물을 확인한 뒤 다음 명령을 실행합니다.
각 단계가 끝나면 **볼 곳 한 군데**만 확인합니다.

## 1. Specify

**입력할 곳: `workspace`를 연 VS Code의 새 Copilot Chat(`+`) → Agent.** 먼저 Fusion/High가
선택됐는지 확인합니다. 다음 명령은 Run A와 같은 요청을 팀 수용 기준으로 풀어 줍니다.

```text
/speckit-specify data/agents.csv로 Agent Control Tower 웹앱을 만들어줘. 사내 AI agent 운영 책임자가 아침에 열어서 이번 30일 비용과 문제 있는 agent, 지금 해야 할 일을 한눈에 보는 화면이야.
```

**볼 곳 — `spec.md`의 수용 기준**: 한 줄 요청이 AC1~AC6으로 펼쳐졌는가. 팀 preset의 specify가 `team-design`
skill의 **control tower 표준(CT1–CT6)** 을 읽어, 요청에 없던 팀 기준(예산 > 90% 주의, > 100% 위험, 오류율 > 2% 위험,
비용 30% 이상 감소 = 개선), briefing 문장 형식, 비용 도면, 상태 표시를 수용 기준으로 넣습니다.
Run A는 이 기준을 스스로 짐작해야 했습니다. 기술 용어는 없습니다. Constitution이 "기술 선택은 plan에서만"이라고 정했기 때문입니다.

## 2. Plan

**입력할 곳: 같은 Copilot Chat.** `spec.md`를 확인한 뒤 아래 명령을 붙여 넣습니다.
이 단계에서는 팀 스택과 구현 구조만 계획합니다.

```text
/speckit-plan
```

**볼 곳 — `plan.md`의 Technical Context와 Team Standard Check**

![Codespace의 실제 VS Code 편집기: plan.md에 팀 스택과 표준 확인 표가 보입니다](../docs/images/codespace-plan.png)

* React, Vite, TypeScript, FastAPI, SQLAlchemy 2, SQLite가 이미 적혀 있습니다. **내가 고르지 않았습니다.**
  팀 preset의 plan command가 Team Profile을 고정값으로 넣었습니다.
* Team Standard Check 표에서 원칙 I–V가 모두 PASS인지 봅니다.

**볼 곳 — `plan.md`의 Briefing 표**: insight마다 어떤 `app.insights` builder가 문장을 만드는지 적혀 있는가.

| AC | 조건 | builder |
|---|---|---|
| AC2 | 예산 100% 초과 위험, 90% 초과 주의 | `limit_insight` |
| AC2 | 오류율 2% 초과 위험 | `rate_insight` |
| AC2 | 비용 30% 이상 감소 개선 | `saving_insight` |
| AC1 | 요약 한 문장 | `headline` |

숫자를 늘어놓는 것은 어떤 model이든 잘합니다. 차이는 **판단을 어떻게 만드는가**입니다. 비교 기준, 원인 연결,
순위, 문장 형식이 팀 부품(`app.insights`)에 들어 있어서, 경제적 model도 같은 판단 구조로 계획하고 문장을 새로 짓지 않습니다.

> 사람이 승인하는 지점입니다. 팀 표준과 다른 선택이 있으면 여기서 멈추고 Copilot에게 고치게 합니다.

## 3. Tasks

**입력할 곳: 같은 Copilot Chat.** `plan.md`를 확인한 뒤 실행합니다.
구현과 테스트를 어떤 순서로 진행할지 정리합니다.

```text
/speckit-tasks
```

**볼 곳 — `tasks.md`**: 작업은 보통 11–12개입니다(이번 리허설: 12개). 순서는 golden path 확인 → backend 테스트 → backend 코드 →
frontend 테스트 → frontend 코드 → build → README → Team Check입니다. 테스트가 구현보다 먼저입니다.

## 확인

* `specs/001-agent-control-tower/` 아래에 spec, plan, tasks 세 파일
* plan.md에 팀 stack과 builder 표

## 대기 중 설명 (facilitator)

* Spec Kit은 **무엇을** 만들지(요구, 수용 기준, 작업 순서), Team Plugin은 **어떻게**
  만들지(stack, 구조, 디자인, 품질 기준)를 고정합니다.
* Plugin은 Spec Kit을 fork하지 않습니다. Spec Kit의 공식 확장 지점인 **preset**으로 constitution과
  command 네 개(specify, plan, tasks, implement)를 팀 버전으로 바꿉니다
  ([`speckit-preset/`](../plugins/team-web-standards/speckit-preset/)).

## 막혔을 때

| 증상 | 조치 |
|---|---|
| `/speckit-specify`가 목록에 없음 | Lab 02의 `hol init`을 다시 실행하고 새 Chat을 엽니다 |
| plan이 오래 걸리거나 중단됨 | 완료를 기다리거나 같은 Chat에서 계속합니다. 관람 모드로 전환할 때만 `hol checkpoint plan`을 사용하고 A/B 실측과 구분합니다 |
| Clarify를 권함 | 오늘은 건너뜁니다 |

> [!NOTE]
> **CLI로 진행할 때**: `copilot` 입력창에 같은 slash command를 입력합니다.
