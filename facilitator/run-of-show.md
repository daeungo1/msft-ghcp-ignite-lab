# 진행표 (Run of Show) — 60분

> 같은 요구사항을 두 번 실행합니다. 비싼 model 혼자 vs 경제적 model + Team Plugin.

Agent가 일하는 시간이 약 25분입니다. 이 시간을 개념 설명과 plugin 해부에 씁니다.
별도 강의 시간을 두지 않습니다. 아래 시간은 설계 목표이며 [리허설 기록](rehearsal-log.md)으로 보정합니다.

## 한눈에 보기

| 경과 | Lab | 참가자 | Facilitator | 확인 기준 |
|---|---|---|---|---|
| 0–5 | [00](../labs/00-setup.md) | Codespace, Agent mode, model, `hol doctor` | 실험 한 장: "같은 요구사항을 두 번" | doctor 모두 OK |
| 5–15 | [01](../labs/01-run-a.md) | Run A prompt, 화면 캡처, `hol park run-a` | 안내 vs 강제 설명 (5분), Run A stack과 차트 방식 수집 | 옆자리와 다른 화면 |
| 15–20 | [02](../labs/02-team-plugin.md) | Plugin 설치, `hol init`, constitution 읽기 | "표준은 package" | constitution 원칙 5개 |
| 20–31 | [03](../labs/03-spec-plan-tasks.md) | specify → plan → tasks | 산출물마다 볼 곳 한 군데 | plan.md에 팀 stack |
| 31–45 | [04](../labs/04-implement.md) | `/speckit-implement`, hook 메시지에 손들기 | Plugin 해부 (10분) | tasks 체크 진행 |
| 45–53 | [05](../labs/05-verify.md) | localhost, `/team-check`, `hol compare`, `hol report` | 채팅의 HOL-RESULT를 모아 `hol tally`, 실측 카드 | 반 분포가 위쪽에 모임 |
| 53–60 | [06](../labs/06-standard-change.md) | plugin update, `--sync` | 1.1.0 release 시연, 마무리 | footer version 변경 |

필수 구간은 53분입니다. 지연되면 **06의 표준 변경**을 facilitator 화면 시연으로 대체합니다.

## 네 순간과 멘트

| 시점 | 참가자가 보는 것 | 멘트 |
|---|---|---|
| 15분 | stack, 구조, 디자인이 실행마다 제각각 | "돌아갑니다. 다만 우리 팀 방식인지는 model이 알 수 없습니다." |
| 27분 | plan.md에 팀 stack이 이미 있다 | "여러분이 고르지 않았습니다. 팀이 골라 두었습니다." |
| 50분 | 30명의 Run B 분포가 위쪽에 모임 (Run A는 넓게 흩어짐) | "모두 12/12는 아닙니다. model은 확률적입니다. 대신 바닥이 올라갔고, 남은 FAIL은 이름과 이유가 있어 한 번에 고칩니다. 판정은 model이 아니라 script가 했고, CI에서도 같은 script입니다." |
| 52분 | 실측 카드: 같은 기능 4/4를 1/10 비용으로. 여기에 harness를 더하면 팀 표준까지 | "좋은 harness가 model 등급을 대신합니다. Run A도 기능은 다 만들었습니다(7/7). 다만 우리 팀 방식으로 다시 작업해야 합니다(0/12)." |
| 56분 | 표준 1.1.0이 모든 프로젝트에 반영 | "표준은 문서가 아니라 version이 있는 package입니다." |

## 구간별 talk track

### 5–15 · 안내와 강제 (Run A 대기 중)

* Instructions, skill, template은 **안내**입니다. 대부분 따르지만 가끔 샙니다.
* Hook과 check는 **강제**입니다. Script가 같은 입력에 같은 판정을 냅니다.
* Harness는 새는 것을 항상 잡는 구조입니다. 오늘은 그 차이를 점수로 봅니다.
* 참가자 Run A의 stack과 차트 방식을 채팅이나 손들기로 모읍니다 (예: Express + Chart.js 4명, Next.js + Recharts 3명, Flask + pandas 2명, 단일 HTML 1명).

### 20–31 · 절차는 Spec Kit, 표준은 Plugin

| Spec Kit 단계 | 산출물 | Plugin 개입 | 성격 |
|---|---|---|---|
| constitution | 원칙 5개 | preset이 팀 표준본 배치 | 파일 배치 |
| specify | spec.md | constitution: 기술 선택은 plan에서만 | 안내 |
| plan | plan.md | preset의 plan template, `team-starter` skill | 안내 template |
| tasks | tasks.md | preset의 tasks template (T001 golden path, 끝은 check) | template |
| implement | backend, frontend, tests | `team-starter`, `team-ui`, hook 2종, starter instructions | 안내 + 강제 |
| check | 12항목 점수 | `team-check` script | 강제 |

### 31–45 · Plugin 해부

[plugin 폴더](../plugins/team-web-standards/)를 순서대로 엽니다. 각 파일마다 "방금 본 장면"과
연결합니다.

1. `plugin.json` — manifest 한 장. Agent Plugins 1.0
2. `speckit-preset/templates/plan-template.md` — "27분에 plan.md에 stack이 들어간 이유"
3. `skills/team-starter/references/team-profile.json` — 고객 팀이 바꿀 파일
4. `skills/team-ui/SKILL.md` — 모든 화면이 같은 Design System 품질을 갖는 이유
5. `skills/team-design/references/dashboard-patterns.md` — Datadog식 dashboard 규칙 D1–D8. "KPI가 맨 위, 단위는 subtitle, 기준선, 위험은 색 + 모양 + 글자. 화면 완성도도 팀 표준입니다"
6. `com.github.copilot/hooks/policy.mjs` — 미승인 package 차단. "Chart.js, pandas를 설치하려던 순간"
7. `skills/team-check/scripts/rules.mjs` — 12항목 판정

### 45–53 · 비교

* 채팅에 모인 `HOL-RESULT` 줄을 파일로 저장하고 `hol tally results.txt`로 반 전체 분포를 띄웁니다.
  중앙값, 10/12 이상 비율, 많이 남은 FAIL 상위 3개를 읽어 줍니다.
* [model comparison](../docs/model-comparison.md)의 실측 카드(같은 기능 4/4, 1/10 비용)와 harness A/B 표를 띄웁니다.
* Run A는 GPT-6.1 Sol(비싼 model), Run B는 MAI Code 2 또는 Copilot Fusion High(경제적 model)였다는 점을 다시 짚습니다.
* 시간은 정직하게 말합니다. 실행마다 다릅니다(리허설: Run A 26분, Run B 21분. 이전 리허설에서는 Run B가 약 2배). Run B의 시간에는 spec, plan, tasks, 테스트가 함께 들어 있습니다.
* Run A 캡처 모음과 Run B 캡처 모음을 한 화면에 띄웁니다.
* `hol compare` 결과를 한 명 화면 공유로 보여 줍니다.
* 시간이 있으면 "Chart.js를 설치해서 차트를 다시 그려줘" 요청으로 hook 차단을 보여 줍니다.

### 53–60 · 3단 통제와 마무리

| 단 | 무엇 | 오늘 본 것 |
|---|---|---|
| 1단 안내 | Model이 읽고 따르기를 기대 | preset template, skill, instructions |
| 2단 강제 | Script가 판정 | preToolUse, postToolUse, Team Check |
| 3단 조직 | 누가 무엇을 쓰는지 통제 | marketplace, plugin version, `enabledPlugins`, enterprise policy (설명만) |

## 늦은 참가자

| 시점 | 기준 | 명령 |
|---|---|---|
| 26분 | plan.md가 없음 | `hol checkpoint plan` → `/speckit-tasks`부터 |
| 45분 | 구현 미완료 | `hol checkpoint app` → Lab 05 |

## 준비물

* [사전 점검표](prep-checklist.md)
* [리허설 기록](rehearsal-log.md)에 Run A 3회, Run B 3회 실측
* Run A 캡처 모음 (리허설 결과로 미리 준비, 참가자 결과가 비슷하게 수렴할 때 보조 자료)
* 채팅의 `HOL-RESULT` 줄을 붙여 넣을 빈 파일 (`results.txt`), `hol tally`를 실행할 terminal
* [표준 변경 시연](standard-change-demo.md)용 fork marketplace
* [Troubleshooting](troubleshooting.md)
