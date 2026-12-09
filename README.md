# GHCP Ignite Lab — Team Harness 60분

[![CI](https://github.com/daeungo1/msft-ghcp-ignite-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/daeungo1/msft-ghcp-ignite-lab/actions/workflows/ci.yml)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/daeungo1/msft-ghcp-ignite-lab?quickstart=1)

> **같은 요구사항을 두 번 실행합니다. 비싼 model 혼자 vs 경제적 model + Team Plugin.**

GitHub Copilot으로 사내 AI agent 운영 책임자가 매일 아침 여는 **Agent Control Tower**를 두 번 만듭니다.
숫자만 늘어놓은 dashboard가 아니라, 무슨 일이 있었고 왜 그런지, 지금 무엇을 해야 하는지를 맨 위
briefing이 글로 먼저 말하고 근거 지표로 내려가게 하는 화면입니다. 한 번은 harness 없이, 한 번은
**Spec Kit + Team Plugin**으로 만듭니다. 같은 CSV 1개(agent 20개의 이번 30일과 직전 30일 비용, 예산,
요청과 오류, 그리고 배포·model 전환·장애 같은 변경)를 넣고 결과를 화면, 구조, 점수로
비교하면서 "우리 팀도 이렇게 harness를 구성하면 되겠다"를 직접 확인하는 60분 Hands-on Lab입니다.

**▶ 참가자용 Lab guide: <https://daeungo1.github.io/msft-ghcp-ignite-lab/>** (타이머, 진행 체크, 명령 복사)

![같은 한 줄 요청과 data/로 Run A는 실행마다 stack과 화면이 제각각이고, Run B는 팀 공통 Spec을 바닥으로 깔고 시작한다](docs/images/ab-experiment.svg)

## 무엇을 경험하나

| 시점 | 참가자가 보는 것 |
|---|---|
| 15분 | Harness 없이 만든 화면도 돌아간다. 다만 stack, 구조, briefing을 만드는 방식이 옆자리와 다 다르다 |
| 22분 | Team Plugin을 장착하자 plan.md에 우리 팀 Tech Stack과 insight builder 표(수용 기준 · 조건 · builder · 근거 widget)가 이미 적혀 있다 |
| 40분 | 누가 만들어도 팀 공통 Spec(Tech Stack, 구조, Design System, 테스트)을 바닥으로 깐 결과물. 30명의 Team Check 분포가 한쪽으로 모인다 |
| 56분 | 표준을 release하면 모든 프로젝트의 품질 기준이 함께 올라간다 |

> Team Plugin의 목적은 결과를 똑같이 만드는 것이 아닙니다. 팀이 합의한 품질 기준을
> 모든 결과물의 **바닥(floor)** 으로 만드는 것입니다. model은 확률적이라 30명 모두 12/12가 나오지는
> 않습니다. 대신 Run A는 넓게 흩어지고 Run B는 위쪽에 모입니다. 남은 FAIL은 이름과 이유가 함께 나와서
> `/team-check` 한 번으로 고칠 수 있습니다.

## 비싼 model vs 잘 만든 harness

같은 **한 줄 요청**과 `data/agents.csv`로 두 번 만들었습니다. Run A는 가장 비싼 model(GPT-6.1 Sol)에 요청만,
Run B는 경제적 model(MAI Code 2 또는 Copilot Fusion High)에 Spec Kit + Team Plugin을 줍니다.
리허설 측정값입니다(Claude Opus 5.5와 Haiku 5.5로 대신 측정, 1회씩, [측정 방법과 한계](docs/model-comparison.md)).

![리허설 실측: Run A는 3분 35초, 약 $0.35, 팀 기준 점검 5/12, Team Check 1/12. Run B는 9분 22초, 약 $0.02, 팀 기준 점검 12/12, Team Check 12/12](docs/images/harness-ab-card.svg)

```text
data/agents.csv로 Agent Control Tower 웹앱을 만들어줘. 사내 AI agent 운영 책임자가 아침에 열어서
이번 30일 비용과 문제 있는 agent, 지금 해야 할 일을 한눈에 보는 화면이야.
```

| 기준 | Run A · 비싼 model, harness 없음 | Run B · 경제적 model + harness |
|---|---|---|
| 팀 기준 점검 12개 (control tower 표준 CT1–CT6) | 5/12 | **12/12** |
| Team Check (팀 stack, 구조, token, 테스트) | 1/12 | **12/12** |
| 비용 (추정) | 약 $0.35 | **약 $0.02 (약 1/19)** |
| 걸린 시간 | 3분 35초 (prompt 한 번) | 9분 22초 (spec, plan, tasks 11개, 구현, 테스트, Team Check 포함) |
| 수용 기준 | model이 짐작 (요청에 기준 없음) | 한 줄 요청이 팀 표준으로 AC1~AC6, 팀 임계값까지 펼쳐짐 |
| Briefing | 없음. 할 일 목록에 개선 사례까지 섞여 "4건" | `최근 30일 비용 $6,941, 직전 30일보다 12.8% 증가. 지금 조치할 일 3건, 가장 급한 일: 고객 응대 봇 오류율 3.4%.` |
| 비용 구조 | 부서별 막대 | **비용 도면**: 전체 → 부서 → agent, 누르면 펼침, 옆 시트에 글 |
| Stack | Node 내장 http + 직접 쓴 JavaScript | 팀 stack: FastAPI + SQLAlchemy + SQLite, React + UI kit |

Run A가 못 만든 것이 아닙니다. 위험 agent 두 개와 주의 하나는 정확히 찾았고, 화면도 깔끔합니다.
다만 **팀이 정한 기준과 형식**(한 문장 briefing, 개선은 할 일과 분리, 원인이 없으면 "기록된 변경 없음",
숫자 카드 4개, 비용 도면, 표의 최근 변경 열)은 요청에 없었으니 알 수 없었습니다. Run B는 같은 한 줄에서
Spec Kit이 팀 표준을 읽어 수용 기준을 펼쳤고, Team Plugin의 starter, insight builder, UI kit `Blueprint`로
경제적 model이 그 화면을 그대로 만들었습니다.

| Run A · 비싼 model, harness 없음 | Run B · 경제적 model + harness |
|---|---|
| ![Run A 화면: 숫자 카드, 할 일 목록, 문제 agent, 부서별 막대](docs/images/ab-run-a.png) | ![Run B 화면: Contoso header, 한 문장 briefing, 위험·주의·개선 insight 카드](docs/images/ab-run-b.png) |

Run B의 비용 도면(team-design T9, Overview first → zoom → details on demand). 부서를 누르면 그 부서가 가운데로 펼쳐집니다.

![Run B 비용 도면: 남색 도면 위 가운데 전체 비용, 안쪽 고리 부서, 바깥 고리 agent 상태, 좌표, 치수선, 범례, 표제란, 옆 시트](docs/images/ab-run-b-blueprint.png)

Model만 바꾼 실측(같은 기능 4/4를 약 1/10 비용)은 [model comparison](docs/model-comparison.md#1-model만-바꾸면--copilot-cli-실측)에 있습니다.

## 시작하기

1. GitHub에 로그인합니다 (Copilot license 필요).
2. **[Codespace 열기](https://codespaces.new/daeungo1/msft-ghcp-ignite-lab?quickstart=1)**
3. [Lab guide 사이트](https://daeungo1.github.io/msft-ghcp-ignite-lab/)를 브라우저 탭에 띄우고 따라 합니다. 같은 내용이 [labs/](labs/README.md)에도 있습니다.

| 시간 | Lab | 하는 일 |
|---|---|---|
| 0–5 | [00 · 준비](labs/00-setup.md) | Codespace, Copilot Chat Agent mode, `hol doctor` |
| 5–15 | [01 · Run A](labs/01-run-a.md) | Harness 없이 한 줄 요청과 `data/`로 control tower 만들기 |
| 15–20 | [02 · Team Plugin 장착](labs/02-team-plugin.md) | Marketplace에서 plugin 설치, `hol init` (팀 preset + starter) |
| 20–23 | [03 · Specify, Plan, Tasks](labs/03-spec-plan-tasks.md) | `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` |
| 23–33 | [04 · Implement](labs/04-implement.md) | `/speckit-implement` (약 10분), plugin 해부 |
| 33–48 | [05 · 확인과 비교](labs/05-verify.md) | localhost:5173, `/team-check`, `hol compare`, `hol report` |
| 48–60 | [06 · 표준 변경과 마무리](labs/06-standard-change.md) | plugin 1.1.0 release, 우리 팀 버전 만들기 |

## 절차는 Spec Kit, 표준은 Team Plugin

![Spec Kit 단계마다 Team Plugin이 개입하는 지점과 안내·강제·조직 3단 통제](docs/images/harness-layers.svg)

| Layer | 담당 | 이 저장소 |
|---|---|---|
| Spec Kit core | 무엇을 만들지: constitution → specify → plan → tasks → implement | `specify init --integration copilot` (v1.4.9) |
| Team Plugin | 어떻게 만들지: stack, 구조, UI, 품질 기준, guardrail | [`plugins/team-web-standards`](plugins/team-web-standards/) |
| Project | domain 요구사항과 코드 | Codespace의 `workspace/` |

### Team Plugin `team-web-standards` 1.0.0

| 유형 | 이름 | 역할 |
|---|---|---|
| Spec Kit preset | `speckit-preset/` | 팀 constitution 배치, plan/tasks template에 Team Profile |
| Skill | `team-starter` | Team Profile과 golden path starter (React + FastAPI, insight engine `app.insights` 포함) |
| Skill | `team-ui` | Contoso UI kit(dashboard widget, control tower 부품: Briefing, ActionList, EventStream, 이벤트 깃발), design token, UI 상태, 접근성 |
| Skill | `team-design` | Enterprise design pattern: control tower 규칙 T1–T8, Datadog식 dashboard 규칙 D1–D8, pattern catalog 10종, Contoso Blueprint 시각 언어, design review checklist |
| Skill | `team-check` | 12항목 적합도 검사 script (`/team-check`) |
| Agent | `team-reviewer` | 표준과 명세 기준 독립 리뷰 |
| Hook | `preToolUse`, `postToolUse` | 미승인 package(chart library, pandas 등), 다른 generator, 팀 소유 파일 편집 차단, 편집 직후 검사 |
| Instructions | starter의 `.github/instructions/*.instructions.md` | backend, frontend 경로별 지속 규칙 |

Team Profile: React 19 + Vite 8 + TypeScript 6 strict, Python 3.12 + FastAPI + SQLAlchemy 2 +
SQLite, Node.js 24 LTS, Web 5173 / API 8000, `{"error": {"code", "message"}}`, Contoso design token
(light/dark), overview-first 화면 골격, CSV 원천 데이터는 `app.ingest.read_csv`로 검증 후 적재,
briefing 문장과 조치 목록은 server가 `app.insights` 규칙으로 계산(LLM 없음, 문장까지 테스트).
자세한 내용은 [plugin README](plugins/team-web-standards/README.md)와 [concepts](docs/concepts.md)를 보세요.

## 우리 팀 버전으로 바꾸기

| 바꿀 곳 | 내용 |
|---|---|
| [`team-profile.json`](plugins/team-web-standards/skills/team-starter/references/team-profile.json), [`.md`](plugins/team-web-standards/skills/team-starter/references/team-profile.md) | stack, 승인 package, port, 팀 소유 파일 |
| [`assets/starter/`](plugins/team-web-standards/skills/team-starter/assets/starter/) | 팀 golden path |
| [`speckit-preset/templates/`](plugins/team-web-standards/speckit-preset/templates/) | constitution, plan, tasks template |
| [`rules.mjs`](plugins/team-web-standards/skills/team-check/scripts/rules.mjs) | Team Check 판정 기준 |

조직 저장소로 가져와 바꾸고 version을 올려 push하면, 팀원은
`copilot plugin marketplace add <org>/<repo>`로 같은 표준을 받습니다.

## 저장소 구조

```text
labs/                         참가자 가이드 (00–06), GitHub Pages 원본
site/                         Pages build script (labs/ + docs/ → _site/)
facilitator/                  진행표, 사전 점검, 리허설 기록, 표준 변경 시연, troubleshooting
plugins/team-web-standards/   Team Plugin (marketplace source)
.github/plugin/marketplace.json  marketplace: ghcp-ignite-lab
workspace/                    Copilot이 일하는 폴더 (data/만)
lab/                          Run A, Run B 공통 입력 (data/agents.csv)
reference/agent-control-tower/  완성본 (checkpoint, CI 기준)
scripts/hol.mjs               실습 도우미 (doctor, park, init, check, compare, report, tally, checkpoint)
scripts/generate-lab-data.mjs 실습 CSV 생성기 (seed 고정, 결정적)
scripts/release-standard.mjs  표준 version up (Lab 06 시연)
docs/                         concepts, 그림
```

## Facilitator

* [진행표 (Run of Show)](facilitator/run-of-show.md)
* [사전 점검표](facilitator/prep-checklist.md) — license, Codespaces prebuild, network, 로컬 대안
* [리허설 기록](facilitator/rehearsal-log.md) — Run A, Run B 실측과 기록 양식
* [표준 변경 시연](facilitator/standard-change-demo.md)
* [Troubleshooting](facilitator/troubleshooting.md)

## 검증

| 목적 | 명령 |
|---|---|
| Marketplace, plugin, preset | `python scripts/validate-marketplace.py` |
| Plugin self-tests (hooks, scaffold, Team Check) | `node --test plugins/team-web-standards/tests/plugin.test.mjs` |
| Lab 일관성 (reference = starter) | `node --test scripts/tests/lab.test.mjs` |
| 완성본 12/12 | `node plugins/team-web-standards/skills/team-check/scripts/check.mjs reference/agent-control-tower --strict` |
| Lab guide 사이트 | `cd site && npm install --no-package-lock && npm run build` |

CI는 Ubuntu, Windows, macOS에서 위 검사를 실행하고, starter와 완성본을 실제로 build/test하며,
Spec Kit v1.4.9로 `hol init`(preset 포함) 흐름을 검증합니다.

## References

* [GitHub Spec Kit](https://github.com/github/spec-kit) · [Presets](https://github.com/github/spec-kit/blob/main/docs/presets/overview.md) · [Copilot integration](https://github.com/github/spec-kit/blob/main/docs/integrations/copilot.md)
* [About Copilot CLI plugins](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/about-cli-plugins) · [Plugin reference](https://docs.github.com/en/copilot/reference/cli-plugin-reference) · [Hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference)
* [VS Code agent plugins](https://code.visualstudio.com/docs/copilot/customization/agent-plugins)
* [github/awesome-copilot](https://github.com/github/awesome-copilot) — agents, skills, instructions, hooks 작성 형식

## License

[MIT](LICENSE). `.github/plugin/schemas/`의 Agent Plugins schema는 Apache-2.0입니다.
