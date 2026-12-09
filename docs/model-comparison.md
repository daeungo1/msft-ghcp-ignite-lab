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

## 2. Harness를 더하면 — Agent Control Tower 리허설

Lab과 똑같이 진행했습니다. `lab/REQUIREMENT.md`(수용 기준 5개)와 `data/agents.csv`(agent 20개)로
Run A는 비싼 model에 요구사항만, Run B는 경제적 model에 Spec Kit + Team Plugin을 줬습니다.
기능은 같은 점검표 12개로 독립 평가자가 API 출력과 화면 code를 보고 채점했습니다.

| 기준 | Run A · 비싼 model, harness 없음 | Run B · 경제적 model + Spec Kit + Team Plugin |
|---|---|---|
| **비용** (추정) | 약 $0.40 | **약 $0.02** (≤ $0.10) — **약 1/20** |
| **기능** (점검 12개) | 12/12 | 11/12 |
| **팀 표준 적합도** (Team Check) | 0/12 | **12/12** |
| **Stack** | Node + Express + 직접 쓴 JavaScript (React 없음) | 팀 stack: FastAPI + SQLAlchemy 2 + SQLite, React 19 + Vite + UI kit |
| **Briefing 문장** | model이 직접 작성 | 팀 insight builder(`limit_insight`, `rate_insight`, `saving_insight`, `headline`)가 작성 |
| **화면** | 깔끔한 자체 디자인, dark mode 없음 | Contoso Blueprint, 위험 → 주의 → 개선 카드, `근거 보기`, dark mode |
| **테스트** | 19개 (자체 구조) | pytest 14 + Vitest 23, 수용 기준마다 |
| **산출물** | README | spec, plan, tasks 11개, README |
| **소요 시간** | 7분 3초 | 9분 33초 |

* **판단은 둘 다 맞혔습니다.** 세 앱 모두 총 비용 $6,941(직전 대비 12.8% 증가), 조치할 일 3건, 그리고
  같은 insight 4개를 같은 순서로 냈습니다: 고객 응대 봇 오류율 3.4%(11/24 gateway 장애) →
  견적서 초안 작성기 예산 142%(11/09 batch 배포) → 인프라 변경 agent 93.1% → 코드 마이그레이션 agent 42.8% 감소(11/12 model 전환).
* **팀 표준은 갈렸습니다.** Run A는 FastAPI도 React도 아니고, 팀 구조·token·UI kit·error 형식이 없어 0/12입니다.
* **문장이 같아집니다.** Run B를 두 번 실행했더니 headline이 글자까지 같았습니다.
  `최근 30일 비용 $6,941, 직전 30일보다 12.8% 증가. 지금 조치할 일 3건, 가장 급한 일: 고객 응대 봇 오류율 3.4%.`
  문장을 model이 아니라 팀 builder가 만들기 때문입니다. Run A의 문장은 맞지만 실행마다 달라집니다.
* **Run B의 1점은 loading 상태입니다.** UI kit의 skeleton이 화면에 글자 없이 회색 막대만 보이고,
  `불러오는 중` 문구는 screen reader에만 갑니다. 평가자가 경계 사례로 FAIL을 줬습니다. 빈 데이터와 오류 상태는
  문구와 `다시 시도`가 보입니다.
* **비용은 약 1/20**입니다. Run B는 tokens를 2배 썼지만 단가가 1/40입니다.
* **시간은 Run A가 2분 반 빠릅니다.** Run B의 9분 33초에는 spec, plan, tasks, 테스트, Team Check가 들어 있습니다.
  `hol init`(2~3분)은 따로입니다. Run A 결과를 팀 표준으로 옮기는 시간은 측정에 넣지 않았습니다.

### Harness도 실행 결과로 고칩니다

같은 경제적 model로 Run B를 두 번 했습니다. 첫 번째(B1)는 15분 15초가 걸렸습니다. 중간에 전체 테스트를 여러 번
돌렸고, 첫 Team Check에서 `StatusMessage` 누락(#10)과 체크 안 된 task(#12)로 10/12가 나와 고치는 데 5분을 썼습니다.
그래서 team preset의 `tasks`와 `implement` command를 고쳤습니다. 테스트는 해당 code 직후 한 번씩, Team Check는
모든 task를 체크한 뒤 마지막에 한 번, 상태 표시는 `StatusMessage`로. 두 번째(B2)는 9분 33초, 첫 Team Check에서 12/12였습니다.
Model을 바꾸지 않고 **harness 한 줄을 고쳐 6분을 줄였습니다.** 30명에게 같은 일이 일어납니다.

| | B1 (command 수정 전) | B2 (수정 후) |
|---|---|---|
| 소요 시간 | 15분 15초 | **9분 33초** |
| Tool 호출 | 52회 | 46회 |
| 첫 Team Check | 10/12 | **12/12** |

### 화면

| Run A · 비싼 model, harness 없음 | Run B · 경제적 model + harness |
|---|---|
| ![Run A: 자체 디자인 briefing과 insight 카드 4개, KPI 4개](images/ab-run-a.png) | ![Run B: Contoso header, briefing, 위험·주의·개선 insight 카드, 핵심 지표](images/ab-run-b.png) |
| 같은 판단을 잘 보여 주는 화면. 다만 팀 design system과 무관하고 dark mode 설정에서도 같은 화면 | 팀 control tower 순서: briefing → 핵심 지표 → agent 표. 상태는 색 + 모양 + 글자. 같은 token으로 dark mode 자동 지원 |

Run B의 dark mode:

![Run B dark mode: 같은 화면이 dark token으로 바뀜](images/ab-run-b-dark.png)

### 측정값

| 항목 | Run A (Opus 5.5) | Run B2 (Haiku 5.5) |
|---|---|---|
| 소요 시간 | 423초 | 573초 |
| 처리 tokens | 99,186 | 204,053 |
| Tool 호출 | 21회 | 46회 |
| 추정 비용 | 99,186 × $4/1M ≈ **$0.40** | 204,053 × $0.10/1M ≈ **$0.020** (100K 초과 단가로 모두 계산하면 ≈ $0.10) |
| Team Check | 0/12 | 12/12 |
| 기능 (점검 12개) | 12/12 | 11/12 |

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
| 기능 확인 | 같은 data로 점검 12개(수용 기준 5개를 쪼갠 것)를 API 출력과 화면 code로 독립 평가 | 같음 |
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
| 어떻게 말하고 보이게 할지 (briefing 문장, 순서, widget, 색) | `app.insights` builder, `team-design`의 control tower 순서, `team-ui`의 UI kit |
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

* 1절은 Copilot CLI에서 1회, 2절은 Claude model로 Run A 1회, Run B 2회 측정했습니다. 행사 전 리허설에서 3회씩 반복해
  분포를 확인합니다.
* 1절의 기능 확인은 요구 기능 4개의 동작 여부만 봤습니다. 팀 표준 적합도는 보지 않았습니다.
* 2절의 Run B 환경에서는 plugin hook이 실행되지 않아 agent가 규칙을 스스로 지켰습니다. Copilot에서는
  hook이 결정적으로 막습니다.
