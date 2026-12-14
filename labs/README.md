---
description: Copilot이 코드를 쓰기 전에 계획을 검토하고, 팀 규칙과 테스트로 결과를 확인하며, 실제 사용량을 보고 모델을 고르는 실습 가이드입니다.
---

# Lab guide — 60분

> **동작하는 앱을 만드는 것과 팀이 리뷰하고 유지보수할 수 있는 코드로 만드는 것은 다른 일입니다.**

* Copilot에게 바로 구현을 맡기기 전에, 계획과 테스트할 조건을 나눠 검토합니다.
* 팀의 스택·API·UI 규칙을 매번 프롬프트에 쓰는 대신, 시작 코드와 자동 검사로 적용합니다.
* Agent Control Tower를 두 번 만든 뒤, 실제 동작과 표준 준수를 먼저 확인하고 시간과 AI credits를 비교합니다.

가이드는 브라우저에서 읽고, 작업은 Codespace에서 합니다. 두 Run에 같은 한 줄 요청과 CSV를 사용합니다.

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
| [03 · Specify, Plan, Tasks](03-spec-plan-tasks.md) | Lab 02에서 연 Chat: `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` | `spec.md`, `plan.md`, `tasks.md`를 확인한다 |
| [04 · Implement](04-implement.md) | 같은 Copilot Chat: `/speckit-implement` | 테스트와 개발 표준 준수 검사 결과를 확인한다 |
| [05 · 확인과 비교](05-verify.md) | 브라우저: 기능 확인 → Terminal: `hol compare` | 두 앱의 항목과 점수를 비교하고 본 실습을 마친다 |
| [06 · 모델 바꿔 보기 (선택)](06-standard-change.md) | 시간이 남을 때만 모델을 바꿔 Run B 재실행 | 같은 팀 하네스에서 두 Run B의 결과를 비교한다 |

실습은 약 60분을 목표로 하지만, 각 단계는 시간 대신 위 확인 포인트를 기준으로 넘어갑니다.

**처음이라면 [Lab 00 · 준비](00-setup.md)부터 시작하세요.** 화면과 실측 비교는 [Lab 05](05-verify.md)에서 확인합니다.

## 모델 선택과 Codespaces 실측

| Run | 모델 | 팀 하네스 | 실행 시간 | AI credits | 개발 표준 준수 |
|---|---|---|---|---|---|
| A | **GPT-6.1 Terra / High** | 없음 | 4분 16초 | 16.51 | 1/12 |
| B | **Copilot Fusion(Auto) / High** (대안: MAI Code 2) | Spec Kit + Team Plugin | 6분 49초 | 8.95 | 12/12 |

2026-12-10 Codespaces 실측 1회입니다. 생성 시간은 Run A 프롬프트 1회, Run B의 Spec Kit
4단계 합계이며 설치·검증 시간은 제외했습니다. 실제 화면과 실행 명령은
[Lab 05: 두 앱을 다시 열기](05-verify.md#두-앱을-다시-열기), 측정 조건은
[Model comparison](../docs/model-comparison.md#2-codespaces-실측-terra-vs-fusion)을 참고하세요.

개발 표준 준수 점수는 **팀 기준 12개 중 통과한 항목 수**입니다. 터미널에서는 `Team Check`로 표시됩니다.
[항목별 채점표](05-verify.md#점수는-어떻게-계산하나요)에서 두 Run의 차이를 확인할 수 있습니다.
모델과 팀 하네스가 함께 바뀐 비교입니다. Fusion의 사용량과 결과는 작업마다 다르므로 이 표는
항상 가장 빠르거나 저렴한 모델을 정해 주는 순위표가 아닙니다.

![Codespace 실측 비교: A 1/12와 16.51 credits, B 12/12와 8.95 credits](../docs/images/codespace-ab-comparison.svg)

## 공통 규칙

* Model은 위 표를 따릅니다. 고를 수 없는 model은 facilitator가 안내하는 대체 model을 쓰고 기록합니다.
* Copilot이 도구 실행을 요청하면 명령을 확인하고 실습에 필요한 작업만 승인합니다.
* `data/`의 CSV는 원천 데이터입니다. 고치지 않습니다. 설명은 `data/README.md`에 있습니다.
* 목표 시간이 지나도 생성은 계속합니다. 체크포인트는 관람 모드용이며 자체 생성 실측과 구분합니다.
* Copilot CLI가 편하면 각 Lab의 **CLI로 진행할 때** 상자를 따릅니다. 결과는 같습니다.
* 웹으로 따라가려면 [Lab guide site](https://daeungo1.github.io/msft-ghcp-ignite-lab/)를 엽니다. 진행 체크와 타이머가 있습니다.
