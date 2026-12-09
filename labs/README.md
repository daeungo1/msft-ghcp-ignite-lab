# Lab guide — 60분

> 같은 요구사항을 두 번 실행합니다. 바뀌는 것은 **Team Plugin 하나**입니다.

이 가이드는 브라우저 탭에서 보고, 명령은 Codespace에서 실행합니다. Copilot이 일하는
`workspace/`에는 가이드와 plugin source가 없습니다. Run A가 팀 표준을 미리 볼 수 없게
하기 위해서입니다.

| 시간 | Lab | 하는 일 | 확인 |
|---|---|---|---|
| 0–5 | [00 · 준비](00-setup.md) | Codespace 열기, Copilot Chat Agent mode, `hol doctor` | doctor 모두 OK |
| 5–15 | [01 · Run A](01-run-a.md) | Harness 없이 같은 요구사항으로 앱 만들기 | 화면이 뜬다. 옆자리와 다르다 |
| 15–20 | [02 · Team Plugin 장착](02-team-plugin.md) | Marketplace에서 plugin 설치, `hol init` | constitution에 팀 원칙 5개 |
| 20–31 | [03 · Specify, Plan, Tasks](03-spec-plan-tasks.md) | `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` | plan.md에 팀 stack이 이미 있다 |
| 31–45 | [04 · Implement](04-implement.md) | `/speckit-implement` | tasks가 체크된다 |
| 45–53 | [05 · 확인과 비교](05-verify.md) | localhost 화면, `/team-check`, `hol compare` | Team Check 12/12, 팀 표준 충족 |
| 53–60 | [06 · 표준 변경과 마무리](06-standard-change.md) | plugin version up으로 새 표준이 모든 프로젝트에 반영 | footer version 변경 |

## 오늘 느껴야 하는 네 순간

1. **15분** — 돌아가긴 한다. 다만 stack, 구조, 디자인이 실행마다 제각각이고 우리 팀 방식은 아니다.
2. **27분** — plan.md에 우리 팀 Tech Stack이 이미 적혀 있다. 내가 고르지 않았다.
3. **50분** — 우리 팀 공통 Spec(Tech Stack, 구조, Design System, 테스트)을 충족하는 고품질 결과물이 나온다. Team Check 12/12.
4. **56분** — 표준을 release하면 모든 프로젝트의 품질 기준이 함께 올라간다.

> 목표는 결과를 똑같이 만드는 것이 아니라, 팀이 합의한 품질 기준을 모든 결과물의
> **바닥(floor)** 으로 만드는 것입니다.

## 공통 규칙

* Run A와 Run B는 **같은 model**을 씁니다. 기본은 **Copilot Fusion Standard**, 없으면 **Auto**.
* Copilot이 tool 실행 승인을 물으면 이 codespace 안에서는 **Allow (this session)** 를 선택합니다.
* 늦어도 괜찮습니다. 각 Lab의 **막혔을 때**에 있는 checkpoint 명령으로 합류합니다.
* Copilot CLI가 편하면 각 Lab의 **CLI로 진행할 때** 상자를 따릅니다. 결과는 같습니다.
