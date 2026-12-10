---
description: 하네스 없이 Agent Control Tower를 만들고 Run A 결과를 보관합니다.
---

# 01 · Run A — Harness 없이 만들기 (5–15분)

| 항목 | 내용 |
|---|---|
| 목표 | 짧은 요청 한 줄만 주고 Copilot이 기준, stack, 구조, 디자인을 스스로 정하게 합니다 |
| 결과 | 돌아가는 앱. 그리고 옆자리와 다른 앱 |
| 다음 | [02 · Team Plugin 장착](02-team-plugin.md) |

## 할 일

### 1. 데이터 확인

요구사항 문서는 없습니다. 실제 업무처럼 **짧은 요청 한두 문장**과 데이터만 있습니다.
Explorer의 `data/agents.csv`가 원천 데이터입니다(가상 회사 Contoso의 agent 20개, 이번 30일과 직전 30일).
`data/README.md`에 열 설명이 있습니다.

| 열 | 내용 |
|---|---|
| `agent_name`, `department`, `model` | agent, 부서, 지금 쓰는 model |
| `requests`, `errors` | 이번 30일 요청 수, 실패 수 |
| `cost_usd`, `prev_cost_usd`, `budget_usd` | 이번 30일 비용, 직전 30일 비용, 30일 예산 |
| `change_date`, `change_note` | 그 agent에 있었던 변경(배포, model 전환, 장애) |

데이터에는 원인이 있는 이야기가 네 개 들어 있습니다. 견적서 초안 작성기는 11/09 batch 배포 뒤 예산의 142%를 썼고,
고객 응대 봇은 11/24 gateway 장애로 오류율이 3.4%입니다. 우리 팀이 기대하는 화면은 이런 원인과 조치를
문장으로 먼저 말하고, 팀이 정한 기준(예산 90%·100%, 오류율 2%, 절감 30%)으로 판단합니다.
**이 기준은 요청에 없습니다.** 팀 harness가 없는 Copilot이 그것을 알 수 있는지 봅니다.

### 2. Copilot에게 맡기기

Model이 **GPT-6.1 Sol**인지 확인하고 시작 시각을 적은 뒤 Chat(Agent mode)에 아래 상자를 **그대로 복사해** 붙여 넣습니다.
리허설에서는 약 4분 걸렸습니다.

```text
data/agents.csv로 Agent Control Tower 웹앱을 만들어줘. 사내 AI agent 운영 책임자가 아침에 열어서 이번 30일 비용과 문제 있는 agent, 지금 해야 할 일을 한눈에 보는 화면이야.
```

Copilot이 tool 실행 승인을 물으면 **Allow (this session)** 를 선택합니다.

### 3. 화면 확인

Copilot이 알려 준 명령으로 앱을 실행하고 브라우저에서 엽니다. Codespace는 port를 자동으로
forward하고 알림을 띄웁니다. 화면을 캡처해 두고 아래 세 가지를 메모합니다.

| 메모할 것 | 예 |
|---|---|
| 걸린 시간 | 시작부터 앱 실행까지 |
| AI credits | Copilot CLI는 `/usage`, VS Code는 사용량 표시 |
| Stack | Node 내장 http + 단일 HTML, Express + Chart.js, Flask + pandas, Next.js + Recharts ... |
| 차트 | 직접 그린 SVG, Chart.js, Recharts, 없음 ... |
| 판단 기준 | 예산·오류율 기준을 model이 몇으로 정했나 (팀 기준: 예산 > 90% 주의, > 100% 위험, 오류율 > 2% 위험, 비용 30% 이상 감소 = 개선) |
| Briefing | 원인(날짜가 붙은 변경)과 조치가 있나, 숫자만 다시 읽어 주나, 위험 → 주의 → 개선 순서인가 |
| Port | 3000, 5000, 5173, 8080 ... |
| 테스트 | 있음 / 없음 |
| 상태 표시 | 위험·주의를 색만으로 표시하나, 모양이나 단어도 있나 |

리허설 측정값은 [model comparison](../docs/model-comparison.md)에 있습니다.

### 4. 결과 보관

실행 중인 서버를 `Ctrl+C`로 멈춘 뒤 결과를 workspace 밖으로 옮깁니다.

```bash
hol park run-a
```

Run A의 코드와 실제로 사용한 데이터는 `.runs/run-a/`에 보관합니다. Run B는
원본 CSV로 다시 준비한 workspace에서 시작하고, 두 결과는 Lab 05에서 비교합니다.

## 확인

* 앱이 브라우저에서 동작한다
* 옆자리와 stack, 폴더 구조, 화면이 다르다 (facilitator가 모아서 보여 줍니다)
* `hol park run-a` 후 Explorer에 `data/`만 남았다

## 대기 중 설명 (facilitator)

* **안내와 강제의 차이**: instructions와 skill은 model이 따르기를 기대하는 확률적 안내,
  hook과 check는 script가 판정하는 결정적 통제입니다.
* Run A가 엉망일 필요는 없습니다. 요즘 model은 harness 없이도 돌아가는 앱을 만듭니다.
  문제는 **우리 팀 표준을 model이 알 수 없다**는 점입니다.

## 막혔을 때

| 증상 | 조치 |
|---|---|
| 12분이 지나도 끝나지 않음 | 그대로 두고 `hol park run-a`로 보관합니다. 미완성도 비교 대상입니다 |
| `hol park`가 옮기지 못함 | 실행 중인 dev server를 멈추고 다시 실행합니다. 복구 경로가 출력되면 먼저 그 폴더를 확인합니다 |
| `run-a` 보관본이 이미 있음 | 기존 결과를 남기려면 다른 이름으로 보관합니다. 덮어쓰려는 경우에만 `hol park run-a --force`를 사용합니다 |

> [!NOTE]
> **CLI로 진행할 때**: 같은 prompt를 `copilot` 입력창에 넣습니다.
> 한 번에 실행하려면 `copilot -p "data/agents.csv로 Agent Control Tower 웹앱을 만들어줘. ..."`를 씁니다.
