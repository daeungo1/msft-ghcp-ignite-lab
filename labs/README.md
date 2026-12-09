# Lab guide — 60분

> 같은 요구사항을 두 번 실행합니다. **비싼 model 혼자** vs **경제적 model + Team Plugin**.
> 만들 것은 사내 AI agent 운영 책임자가 매일 아침 여는 **Agent Control Tower**입니다.
> 숫자만 늘어놓은 dashboard가 아니라, 맨 위 briefing이 "무슨 일이, 왜, 지금 무엇을"을 글로 먼저 말합니다.

이 가이드는 브라우저 탭에서 보고, 명령은 Codespace에서 실행합니다. Copilot이 일하는
`workspace/`에는 원천 데이터(`data/agents.csv`)만 있습니다. 요구사항 문서는 없고, Run A와 Run B 모두 같은 **한 줄 요청**을 복사해 씁니다.
가이드와 plugin source는 없습니다. Run A가 팀 표준을 미리 볼 수 없게 하기 위해서입니다.

| 시간 | Lab | 하는 일 | 확인 |
|---|---|---|---|
| 0–5 | [00 · 준비](00-setup.md) | Codespace 열기, Copilot Chat Agent mode, `hol doctor` | doctor 모두 OK |
| 5–15 | [01 · Run A](01-run-a.md) | Harness 없이 한 줄 요청으로 control tower 만들기 (리허설 약 4분) | 화면이 뜬다. 옆자리와 다르다 |
| 15–20 | [02 · Team Plugin 장착](02-team-plugin.md) | Marketplace에서 plugin 설치, `hol init` (팀 preset + starter, 2~3분) | constitution에 팀 원칙 5개 |
| 20–23 | [03 · Specify, Plan, Tasks](03-spec-plan-tasks.md) | `/speckit-specify <한 줄 요청>` → `/speckit-plan` → `/speckit-tasks` (리허설 1분 남짓) | plan.md에 팀 stack과 builder 표 |
| 23–33 | [04 · Implement](04-implement.md) | `/speckit-implement` (Run B 전체 리허설 약 10분) | tasks 체크, Team Check 12/12 |
| 33–48 | [05 · 확인과 비교](05-verify.md) | localhost 화면, `/team-check`, `hol compare`, `hol report` | Run B 점수가 좁게 모인다 |
| 48–60 | [06 · 표준 변경과 마무리](06-standard-change.md) | plugin version up으로 새 표준이 모든 프로젝트에 반영 | footer version 변경 |

## 오늘 느껴야 하는 네 순간

1. **15분** — 돌아가긴 한다. 다만 stack, 화면, briefing 문장을 만드는 방식이 사람마다 제각각이고 우리 팀 방식은 아니다.
2. **22분** — plan.md에 우리 팀 Tech Stack과 insight builder 표가 이미 있다. 내가 고르지 않았다.
3. **40분** — 30명의 Run B 결과가 **같은 바닥(floor) 위에** 모인다. 같은 stack, 같은 구조, 같은 control tower 언어
   (briefing → 핵심 지표 → agent 표, 원인에는 날짜가 붙은 변경).
   점수는 사람마다 조금 다를 수 있지만, 남은 항목은 `/team-check`가 이름을 대고 알려 준다.
4. **56분** — 표준을 release하면 모든 프로젝트의 품질 기준이 함께 올라간다.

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

## Model 선택 — 비싼 model vs 잘 만든 harness

| Run | Model | Harness |
|---|---|---|
| Run A | **GPT-6.1 Sol** (가장 비싼 축) | 없음 |
| Run B | **MAI Code 2** 또는 **Copilot Fusion (effort High)** (경제적) | Spec Kit + Team Plugin |

![리허설 실측: Run A 5/12 · 1/12 · $0.35 · 3분 35초, Run B 12/12 · 12/12 · $0.02 · 9분 22초](../docs/images/harness-ab-card.svg)

Model만 바꿔도 같은 기능을 1/10 비용으로 만들 수 있습니다(위 실측). 오늘은 여기에 harness를 더해
**팀 표준까지** 지키는 결과가 나오는지 확인합니다. 리허설에서는 Run A(비싼 model)가 약 $0.35, 3분 35초로 팀 기준 점검 5/12, Team Check 1/12,
Run B(경제적 model + harness)가 약 $0.02, 9분 22초로 팀 기준 점검 12/12, Team Check 12/12였습니다. 실측 사례와 리허설 측정값은 [model comparison](../docs/model-comparison.md)에 있습니다.
각 Run의 시작·종료 시각과 AI credits를 적어 두면 Lab 05에서 함께 비교합니다.

## 공통 규칙

* Model은 위 표를 따릅니다. 고를 수 없는 model은 facilitator가 안내하는 대체 model을 쓰고 기록합니다.
* Copilot이 tool 실행 승인을 물으면 이 codespace 안에서는 **Allow (this session)** 를 선택합니다.
* `data/`의 CSV는 원천 데이터입니다. 고치지 않습니다. 설명은 `data/README.md`에 있습니다.
* 늦어도 괜찮습니다. 각 Lab의 **막혔을 때**에 있는 checkpoint 명령으로 합류합니다.
* Copilot CLI가 편하면 각 Lab의 **CLI로 진행할 때** 상자를 따릅니다. 결과는 같습니다.
* 웹으로 따라가려면 [Lab guide site](https://daeungo1.github.io/msft-ghcp-ignite-lab/)를 엽니다. 진행 체크와 타이머가 있습니다.
