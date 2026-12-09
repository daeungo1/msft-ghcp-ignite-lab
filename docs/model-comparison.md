# Model comparison — 비싼 model vs 잘 만든 harness

> **질문**: 가장 비싼 model에 요구사항만 주는 것과, 경제적인 model에 팀 harness를 붙이는 것 중
> 어느 쪽이 팀이 원하는 결과를 더 싸게 만드는가?

## 결론

| 기준 | Run A · 비싼 model, harness 없음 | Run B · 경제적 model + Spec Kit + Team Plugin |
|---|---|---|
| **비용** (추정) | 약 $0.50 | **약 $0.02** (≤ $0.09) — **약 1/26** |
| **팀 표준 적합도** (Team Check) | 1/12 | **12/12** |
| **Output** | Node 내장 http + vanilla JS + JSON file, 단일 열 화면, dark mode 없음 | 팀 stack(React + FastAPI + SQLite), Contoso Blueprint 화면, dark mode |
| **테스트** | 21개 (자체 정의) | pytest 14 + Vitest 9, 수용 기준마다 |
| **산출물** | README | spec, plan(UI Design 포함), tasks 29개, research, data-model, API contract |
| **소요 시간** | **8분 38초** | 16분 58초 |

* **비용과 품질**은 harness를 붙인 경제적 model이 크게 앞섰습니다.
* **시간**은 이번 측정에서 Run B가 약 2배 길었습니다. Run B는 명세 → 계획 → 작업 → 테스트 우선
  구현을 모두 거치고 backend와 frontend를 함께 만들기 때문입니다. Lab은 이 구간에 25분(20–45분)을
  배정하고 있어 17분은 일정 안에 들어옵니다.
* Run A의 결과를 팀 표준(stack, 구조, 화면, 테스트)에 맞추려면 다시 작업해야 합니다. 그 시간은 측정에
  넣지 않았습니다.

## 화면

| Run A · 비싼 model, harness 없음 | Run B · 경제적 model + harness |
|---|---|
| ![Run A: 단일 열, 목록이 첫 화면 아래로 밀림, 팀 identity 없음](images/ab-run-a.png) | ![Run B: Contoso header, overview band, 입력과 목록 split, title block footer](images/ab-run-b.png) |
| 깔끔하지만 일반적인 화면. 개요 없이 입력 form이 첫 화면을 채우고 목록은 아래로 밀림. dark mode 설정에서도 같은 화면 | 팀 page anatomy(overview → workspace → feed), mono meta, 표준 badge와 title block. 같은 token으로 dark mode 자동 지원 |

Run B의 dark mode:

![Run B dark mode: 같은 화면이 dark token으로 바뀜](images/ab-run-b-dark.png)

## 측정 방법

| 항목 | Run A | Run B |
|---|---|---|
| 입력 | `lab/REQUIREMENT.md` 그대로 | 같은 파일 |
| Prompt | Lab 01과 같은 한 문장 | Lab 03–04의 `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement` |
| Harness | 없음 (빈 git 저장소) | `hol init`과 같은 Spec Kit 1.4.9 + team preset, `team-web-standards` skill 4종 |
| 작업 환경 | 서로 분리된 폴더, Windows 11, Node.js 24, Python 3.12, uv | 같음 |
| 판정 | 같은 Team Check script (`check.mjs --strict`, pytest와 Vitest 실제 실행) | 같음 |
| 화면 | 같은 공지 3건을 API로 넣고 1280px로 캡처 | 같음 |

### 이번 리허설의 model 대응

GitHub Copilot이 아닌 환경에서 Claude model로 같은 실험을 했습니다. 같은 계열에서 가격 차이가 큰
두 model을 골라 Copilot의 선택지를 대신했습니다.

| 역할 | Lab에서 고를 model | 이번 리허설 | 공식 단가 (입력 / 출력, 1M tokens) |
|---|---|---|---|
| Run A · 비싼 model | GPT-6.1 Sol | Claude Opus 5.5 | $4.00 / $20.00 |
| Run B · 경제적 model | MAI Code 2 또는 Copilot Fusion (effort High) | Claude Haiku 5.5 | $0.10 / $0.50 (prompt 100K tokens 초과 시 $0.50 / $2.50) |

### 측정값

| 항목 | Run A (Opus 5.5) | Run B (Haiku 5.5) |
|---|---|---|
| 소요 시간 | 518초 | 1,018초 |
| 처리 tokens | 125,590 | 189,282 |
| Tool 호출 | 55회 | 62회 |
| 추정 비용 | 125,590 × $4/1M ≈ **$0.50** | 189,282 × $0.10/1M ≈ **$0.019** (100K 초과 단가로 모두 계산하면 ≈ $0.095) |
| Team Check | 1/12 (승인 package만 통과) | 12/12 (첫 검사 10/12 → 지적 2건 수정 후 12/12) |

추정 비용은 처리 tokens 전체에 입력 단가를 곱한 단순 계산입니다. 실제 청구는 입력, 출력,
cache 비율에 따라 달라지고, GitHub Copilot은 AI credits와 model별 단가로 계산합니다. 두 Run의
**상대 크기**를 보는 용도로만 씁니다.

## 왜 이런 결과가 나오나

Run A의 model은 유능합니다. 돌아가는 앱을 빠르게 만들고 테스트도 직접 작성했습니다. 하지만
**우리 팀 표준을 알 수 없었습니다.** 그래서 stack, 구조, 화면, 테스트 방식을 스스로 골랐고, 그
선택은 팀 표준과 하나도 겹치지 않았습니다.

Run B의 model은 훨씬 작고 쌉니다. 대신 harness가 결정을 미리 해 두었습니다.

| 결정 | 누가 했나 |
|---|---|
| 무엇을 만들지 (수용 기준, 작업 순서) | Spec Kit: spec → plan → tasks |
| 무엇으로 만들지 (stack, 구조) | Team preset의 plan template, `team-starter` golden path |
| 어떻게 보이게 할지 (화면 골격, design token) | `team-design`, `team-ui`, UI kit |
| 다 됐는지 (12항목) | `team-check` script |

Model이 할 일이 "결정"에서 "정해진 틀 안의 구현"으로 줄어들자, 작은 model로도 팀 수준의 결과가
나왔습니다. **좋은 harness가 model 등급을 대신합니다.**

## Lab에서 재현하기

1. Lab 01 (Run A): model picker에서 **GPT-6.1 Sol**을 고르고 시작 시각을 적습니다.
2. Lab 02–04 (Run B): **MAI Code 2** 또는 **Copilot Fusion (effort High)**로 바꾸고 시각을 적습니다.
3. Lab 05: `hol compare`의 점수, 두 화면, 시간, 사용한 AI credits(Copilot CLI는 `/usage`)를
   [리허설 기록](../facilitator/rehearsal-log.md) 표에 남깁니다.

## 한계

* 각 Run 1회 측정입니다. 행사 전 리허설에서 3회씩 반복해 분포를 확인합니다.
* Claude model로 대신한 결과입니다. Copilot model의 시간과 credits는 리허설에서 직접 잽니다.
* Run B 환경에서는 plugin hook이 실행되지 않아 agent가 규칙을 스스로 지켰습니다. Copilot에서는
  hook이 결정적으로 막습니다.
