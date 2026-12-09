# Model comparison — 비싼 model vs 잘 만든 harness

> **질문**: 가장 비싼 model에 요구사항만 주는 것과, 경제적인 model에 팀 harness를 붙이는 것 중
> 어느 쪽이 팀이 원하는 결과를 더 싸게 만드는가?

두 번에 나눠 답합니다. 먼저 **model만** 바꿔 봅니다. 그다음 경제적 model에 **harness를 더해**
팀 표준까지 맞는지 봅니다.

## 1. Model만 바꾸면 — Copilot CLI 실측

같은 prompt(차트, 필터, 정렬, CSV export가 있는 화면)를 Copilot CLI 두 창에서 동시에 실행했습니다.

![실측 비교: Claude Opus 5.5와 MAI Code 2가 같은 기능 4/4를 만들었고 총 비용은 $0.34 대 $0.033](images/model-race-card.svg)

| 항목 | Claude Opus 5.5 | MAI Code 2 |
|---|---|---|
| 기능 확인 (chart · filter · sort · CSV export) | 4/4 | 4/4 |
| 완료 시간 | **1:01** | 1:43 |
| Tokens (입력 / 출력) | 104.6k (96.8k / 7.8k) | 96.1k (88.2k / 7.9k) |
| AI credits | 34.27 | **3.3** |
| 총 비용 (credits × $0.01) | $0.34 | **$0.033 (−90.4%)** |
| 1M tokens당 실효 단가 | $3.28 | $0.34 |
| 변경 줄 수 | +274 | +720 |

**읽는 법**

* **결과는 같았습니다.** 요구한 기능 4개를 둘 다 만들었습니다.
* **비용은 1/10**입니다. MAI Code 2의 promotion 단가 기준이고, 정가로 계산해도 **1/5**(−80.7%)입니다.
* **시간과 코드 양은 비싼 model이 나았습니다.** 42초 빨랐고 코드가 짧았습니다.
* 여기까지는 "기능이 돌아가는가"만 본 비교입니다. 두 결과가 **우리 팀 방식**(stack, 구조, 화면, 테스트)인지는
  보지 않았습니다. 이 Lab은 그 질문을 다음 비교로 이어 갑니다.

단가는 [GitHub Copilot models and pricing](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing)
(2026-12-05 확인) 기준입니다.

| Model | 입력 | Cache read | Cache write | 출력 (1M tokens) |
|---|---|---|---|---|
| Claude Opus 5.5 | $4 | $0.2 | $5 | $20 |
| MAI Code 2 (promotion, 2027-05-17까지) | $0.5 | $0.025 | $0 | $2.5 |
| MAI Code 2 (정가) | $1 | $0.05 | $0 | $5 |

## 2. Harness를 더하면 — Agent Governance Dashboard 리허설

이번에는 Lab과 똑같이 진행했습니다. `lab/REQUIREMENT.md`(수용 기준 7개)와 `data/` CSV 5개로
Run A는 비싼 model에 요구사항만, Run B는 경제적 model에 Spec Kit + Team Plugin을 줬습니다.

| 기준 | Run A · 비싼 model, harness 없음 | Run B · 경제적 model + Spec Kit + Team Plugin |
|---|---|---|
| **비용** (추정) | 약 $0.90 | **약 $0.03** (≤ $0.15) — **약 1/30** |
| **기능** (수용 기준 7개) | 7/7 | 7/7 |
| **팀 표준 적합도** (Team Check) | 0/12 | **12/12** (첫 검사, 수정 없이) |
| **Stack** | Node 내장 `http` + React 19 + Vite + **Recharts** | 팀 stack: FastAPI + SQLAlchemy 2 + SQLite, React 19 + Vite + UI kit widget |
| **화면** | 완성도 높은 자체 디자인, 억 단위 숫자, dark mode 없음 | Contoso Blueprint, Datadog식 group 5개(OVERVIEW → GOVERNANCE), K/M/B 숫자, dark mode |
| **테스트** | Vitest 47개 (자체 구조) | pytest 32 + Vitest 24, 수용 기준마다 |
| **산출물** | README | spec, plan(UI Design, dashboard group 표), tasks 52개, research, data-model, API contract, quickstart |
| **소요 시간** | 26분 13초 | **20분 45초** |

* **기능은 둘 다 해냈습니다.** 같은 CSV에서 두 앱의 숫자가 reference와 정확히 같았습니다
  (30일 3.40B tokens, $8,832.79, 일평균 활성 사용자 318.1명, 오류율 1.00%, throttling 1.52%,
  영업 117.1% 위험, 플랫폼 엔지니어링 93.8% 주의, 오류율 기준 초과 11/24·11/25, throttling 11/17–11/19).
* **팀 표준은 갈렸습니다.** Run A는 승인되지 않은 chart library(Recharts)를 쓰고, FastAPI가 아니고,
  팀 구조·token·UI kit·error 형식이 없어 0/12입니다. Run B는 처음 검사에서 12/12였습니다.
* **비용은 약 1/30**입니다. 비싼 model이 더 싼 결과를 만들지 않았습니다.
* **시간은 실행마다 다릅니다.** 이번에는 Run B가 5분 빨랐습니다. 이전 리허설(다른 요구사항)에서는 Run B가
  약 2배 걸렸습니다. Lab은 Run B 구간에 25분(20–45분)을 배정합니다.
* **Run A가 못 만든 것이 아닙니다.** 화면만 보면 Run A가 더 화려하다고 느낄 수도 있습니다. 하지만 이 결과를
  팀 표준(stack, 구조, 화면, 테스트)에 맞추려면 다시 작업해야 하고, 그 시간은 측정에 넣지 않았습니다.
* **해석 차이 한 건**: 회수됐고 기간 안에 쓰지 않은 admin agent(agt-24)를 Run A는 위험에서 뺐고, Run B는
  "승인되지 않은 admin"으로 위험에 넣었습니다. 요구사항 문장이 두 해석을 모두 허용합니다. Run B는 이 판단을
  spec의 Assumptions에 적어 두어 리뷰에서 찾을 수 있습니다. Run A는 README에 적었습니다.

### 화면

| Run A · 비싼 model, harness 없음 | Run B · 경제적 model + harness |
|---|---|
| ![Run A: Recharts로 그린 자체 디자인 dashboard. KPI 5개, 일별 막대, model 비교, 부서 예산 막대](images/ab-run-a.png) | ![Run B: Contoso header, template bar, OVERVIEW·USAGE·COMPARE group, 위험 부서가 맨 위인 예산 표](images/ab-run-b.png) |
| 같은 data를 잘 보여 주는 화면. 다만 팀 design system과 무관하고 dark mode 설정에서도 같은 화면 | 팀 dashboard 규칙 D1–D8: group 순서, 단위는 subtitle, 기준선, 위험은 색 + 모양 + 글자. 같은 token으로 dark mode 자동 지원 |

Run B의 dark mode:

![Run B dark mode: 같은 dashboard가 dark token으로 바뀜](images/ab-run-b-dark.png)

### 측정값

| 항목 | Run A (Opus 5.5) | Run B (Haiku 5.5) |
|---|---|---|
| 소요 시간 | 1,573초 | 1,245초 |
| 처리 tokens | 224,468 | 298,694 |
| Tool 호출 | 104회 | 79회 |
| 추정 비용 | 224,468 × $4/1M ≈ **$0.90** | 298,694 × $0.10/1M ≈ **$0.030** (100K 초과 단가로 모두 계산하면 ≈ $0.15) |
| Team Check (`--strict`) | 0/12 | 12/12 |

## 3. 30명이면 — 한 번이 아니라 분포

위 숫자는 리허설 1회입니다. Model은 확률적이라 같은 harness에서도 실행마다 결과가 조금씩 다릅니다.
30명이 같은 Lab을 하면 Team Check는 **분포**로 나옵니다.

| | 기대하는 모습 | 확인 방법 |
|---|---|---|
| Run A | 낮은 점수에 넓게 흩어짐. stack과 차트 방식이 사람마다 다름 | 채팅의 `HOL-RESULT run=A` 줄 |
| Run B | 위쪽에 모임. 모두 12/12는 아님 | 채팅의 `HOL-RESULT run=B` 줄 |
| 남은 FAIL | 이름과 이유가 있어 `/team-check` 한 번으로 고침 | `hol tally`의 "많이 남은 FAIL" |

Facilitator는 Lab 05에서 `hol tally results.txt`로 반 전체의 중앙값, 10/12 이상 비율, 많이 남은 FAIL
상위 3개를 띄웁니다. 자주 남는 FAIL은 harness의 빈틈입니다. 그 항목을 skill이나 template에 반영하고
plugin version을 올리면 다음 반의 분포가 더 위로 갑니다.

## 측정 방법

| 항목 | Run A | Run B |
|---|---|---|
| 입력 | `lab/REQUIREMENT.md`와 `lab/data/` 그대로 | 같은 파일 |
| Prompt | Lab 01과 같은 한 문장 | Lab 03–04의 `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement` |
| Harness | 없음 (빈 git 저장소) | `hol init`과 같은 Spec Kit 1.4.9 + team preset, `team-web-standards` skill 4종 |
| 작업 환경 | 서로 분리된 폴더, Windows 11, Node.js 24, Python 3.12, uv | 같음 |
| 판정 | 같은 Team Check script (`check.mjs --strict`, pytest와 Vitest 실제 실행) | 같음 |
| 기능 확인 | 같은 data로 수용 기준 7개를 화면과 API에서 확인 | 같음 |
| 화면 | 1440px에서 첫 화면 캡처 | 같음 |

### 리허설의 model 대응

2절은 GitHub Copilot이 아닌 환경에서 Claude model로 같은 실험을 했습니다. 같은 계열에서 가격 차이가
큰 두 model을 골라 Copilot의 선택지를 대신했습니다.

| 역할 | Lab에서 고를 model | 리허설 | 공식 단가 (입력 / 출력, 1M tokens) |
|---|---|---|---|
| Run A · 비싼 model | GPT-6.1 Sol | Claude Opus 5.5 | $4.00 / $20.00 |
| Run B · 경제적 model | MAI Code 2 또는 Copilot Fusion (effort High) | Claude Haiku 5.5 | $0.10 / $0.50 (prompt 100K tokens 초과 시 $0.50 / $2.50) |

추정 비용은 처리 tokens 전체에 입력 단가를 곱한 단순 계산입니다. 실제 청구는 입력, 출력, cache
비율에 따라 달라지고, GitHub Copilot은 AI credits와 model별 단가로 계산합니다. 두 Run의 **상대 크기**를
보는 용도로만 씁니다.

## 왜 이런 결과가 나오나

Run A의 model은 유능합니다. 돌아가는 dashboard를 빠르게 만듭니다. 하지만 **우리 팀 표준을 알 수
없었습니다.** 그래서 stack, 구조, 차트 방식, 테스트 방식을 스스로 골랐고, 그 선택은 팀 표준과 거의
겹치지 않았습니다.

Run B의 model은 훨씬 작고 쌉니다. 대신 harness가 결정을 미리 해 두었습니다.

| 결정 | 누가 했나 |
|---|---|
| 무엇을 만들지 (수용 기준, 작업 순서) | Spec Kit: spec → plan → tasks |
| 무엇으로 만들지 (stack, 구조, CSV 적재) | Team preset의 plan template, `team-starter` golden path, `app.ingest.read_csv` |
| 어떻게 보이게 할지 (dashboard group, widget, 기준선, 색) | `team-design`의 D1–D8, `team-ui`의 UI kit widget |
| 무엇을 쓰면 안 되는지 (chart library, pandas) | `preToolUse` hook |
| 다 됐는지 (12항목) | `team-check` script |

Model이 할 일이 "결정"에서 "정해진 틀 안의 구현"으로 줄어들자, 작은 model로도 팀 수준의 결과가
나왔습니다. **좋은 harness가 model 등급을 대신합니다.**

## Lab에서 재현하기

1. Lab 01 (Run A): model picker에서 **GPT-6.1 Sol**을 고르고 시작 시각을 적습니다.
2. Lab 02–04 (Run B): **MAI Code 2** 또는 **Copilot Fusion (effort High)**로 바꾸고 시각을 적습니다.
3. Lab 05: `hol compare`의 점수, 두 화면, 시간, 사용한 AI credits(Copilot CLI는 `/usage`)를 적고,
   `hol report` 한 줄을 채팅에 보냅니다. 기록 양식은 [리허설 기록](../facilitator/rehearsal-log.md)에 있습니다.

## 한계

* 1절은 Copilot CLI에서 1회, 2절은 Claude model로 1회 측정했습니다. 행사 전 리허설에서 3회씩 반복해
  분포를 확인합니다.
* 1절의 기능 확인은 요구 기능 4개의 동작 여부만 봤습니다. 팀 표준 적합도는 보지 않았습니다.
* 2절의 Run B 환경에서는 plugin hook이 실행되지 않아 agent가 규칙을 스스로 지켰습니다. Copilot에서는
  hook이 결정적으로 막습니다.
