---
description: Codespaces에서 두 모델 구성으로 Agent Control Tower를 만들고 비교하는 실습 가이드입니다.
---

# Lab guide — 60분

> 같은 요구사항을 두 번 실행합니다. **GPT-6.1 Terra/High 단독** vs **Copilot Fusion/High + Team Plugin**.
> 만들 것은 사내 AI agent 운영 책임자가 매일 아침 여는 **Agent Control Tower**입니다.
> 숫자만 늘어놓은 dashboard가 아니라, 맨 위 briefing이 "무슨 일이, 왜, 지금 무엇을"을 글로 먼저 말합니다.

이 가이드는 브라우저 탭에서 보고, 명령은 Codespace에서 실행합니다. Copilot이 일하는
`workspace/`에는 원천 데이터(`data/agents.csv`)만 있습니다. 요구사항 문서는 없고, Run A와 Run B 모두 같은 **한 줄 요청**을 복사해 씁니다.
가이드와 plugin source는 없습니다. Run A가 팀 표준을 미리 볼 수 없게 하기 위해서입니다.

## 어디에 입력하나요

| 안내 표시 | 할 일 |
|---|---|
| **Copilot Chat** | VS Code의 Chat을 열고 **Agent** 모드에서 자연어 요청이나 `/speckit-*`를 붙여 넣습니다. |
| **Terminal · `workspace`** | VS Code에서 **Terminal → New Terminal**을 엽니다. `pwd`가 저장소 루트에서 끝나면 `cd workspace`부터 실행합니다. |
| **Ports → 브라우저** | 실행 중인 앱의 포트를 찾고 **Open in Browser**를 누릅니다. 여기에는 명령을 입력하지 않습니다. |

## 단계별 확인 포인트

| Lab | 입력할 곳 | 다음 단계로 가기 전에 확인 |
|---|---|---|
| [00 · 준비](00-setup.md) | Terminal: `pwd`, `hol doctor` | `workspace`에서 원본 CSV를 볼 수 있다 |
| [01 · Run A](01-run-a.md) | Copilot Chat: 한 줄 요청 → Terminal: 앱 실행과 `hol park run-a` | 앱이 브라우저에서 열리고 보관 후 `workspace`에는 원본 데이터만 보인다 |
| [02 · Team Plugin 장착](02-team-plugin.md) | Terminal: 플러그인 설치, `hol init` | 팀 preset과 starter가 설치되고 Chat 명령 목록이 보인다 |
| [03 · Specify, Plan, Tasks](03-spec-plan-tasks.md) | 새 Copilot Chat: `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` | `spec.md`, `plan.md`, `tasks.md`를 확인한다 |
| [04 · Implement](04-implement.md) | 같은 Copilot Chat: `/speckit-implement` | 테스트와 Team Check 결과를 확인한다 |
| [05 · 확인과 비교](05-verify.md) | Terminal: 앱 실행·채점 → Ports: 브라우저 열기 | 두 앱과 `hol report` 점수를 비교한다 |
| [06 · 표준 변경과 마무리](06-standard-change.md) | 진행자 시연: 플러그인 업데이트 | 앱에 새 버전이 반영된다 |

실습은 약 60분을 목표로 하지만, 각 단계는 시간 대신 위 확인 포인트를 기준으로 넘어갑니다.

> 목표는 30명의 결과를 똑같이 만드는 것이 아니라, 팀이 합의한 품질 기준을 모든 결과물의
> **바닥(floor)** 으로 만드는 것입니다. model은 확률적이라 Run B도 한 번에 12/12가 아닐 수 있습니다.
> 차이는 **무엇이 부족한지 script가 정확히 알려 주고, 고치는 길이 정해져 있다**는 점입니다.

## 30명이 함께 볼 결과

Lab 05에서 각자 `hol report`를 실행해 결과 한 줄을 실습 채팅에 붙여 넣습니다.
Facilitator는 `hol tally`로 모아 화면에 띄웁니다.

```text
Run A  n=30  중앙값 2/12  최소 0  최대 5  10점 이상 0명 (0%)
Run B  n=30  중앙값 11/12  최소 8  최대 12  10점 이상 27명 (90%)
  자주 실패한 항목: #11 (3명), #12 (2명)
```

위 숫자는 화면 모양을 보여 주는 예시입니다. 실제 분포는 그날 30명의 결과로 확인합니다. 볼 것은 두 가지입니다.

* **Run A는 넓게 흩어지고, Run B는 위쪽에 좁게 모인다.** 같은 요구사항인데 Run A는 사람마다 다른 앱을 만들었습니다.
* **Run B의 남은 실패는 소수의 항목에 몰린다.** 보통 테스트 실행이나 tasks 체크처럼 마무리 단계입니다.
  `/team-check 결과의 FAIL 항목을 고쳐줘` 한 번으로 대부분 올라갑니다.

## 모델 선택과 Codespaces 실측

| Run | 모델 | 하네스 | 실행 시간 | AI credits | Team Check |
|---|---|---|---|---|---|
| A | **GPT-6.1 Terra / High** | 없음 | 4분 16초 | 16.51 | 1/12 |
| B | **Copilot Fusion(Auto) / High** (대안: MAI Code 2) | Spec Kit + Team Plugin | 6분 49초 | 8.95 | 12/12 |

2026-12-10 Codespaces 실측 1회입니다. 생성 시간은 Run A 프롬프트 1회, Run B의 Spec Kit
4단계 합계이며 설치·검증 시간은 제외했습니다. 실제 화면과 실행 명령은
[Lab 05: 두 앱을 다시 열기](05-verify.md#두-앱을-다시-열기), 측정 조건은
[Model comparison](../docs/model-comparison.md#2-codespaces-실측-terra-vs-fusion)을 참고하세요.

![Codespace 실측 비교: A 1/12와 16.51 credits, B 12/12와 8.95 credits](../docs/images/codespace-ab-comparison.svg)

## 공통 규칙

* Model은 위 표를 따릅니다. 고를 수 없는 model은 facilitator가 안내하는 대체 model을 쓰고 기록합니다.
* Copilot이 tool 실행 승인을 물으면 이 codespace 안에서는 **Allow (this session)** 를 선택합니다.
* `data/`의 CSV는 원천 데이터입니다. 고치지 않습니다. 설명은 `data/README.md`에 있습니다.
* 목표 시간이 지나도 생성은 계속합니다. 체크포인트는 관람 모드용이며 자체 생성 실측과 구분합니다.
* Copilot CLI가 편하면 각 Lab의 **CLI로 진행할 때** 상자를 따릅니다. 결과는 같습니다.
* 웹으로 따라가려면 [Lab guide site](https://daeungo1.github.io/msft-ghcp-ignite-lab/)를 엽니다. 진행 체크와 타이머가 있습니다.
