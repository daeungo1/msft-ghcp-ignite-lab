# GHCP Ignite Lab — Team Harness 60분

[![CI](https://github.com/daeungo1/msft-ghcp-ignite-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/daeungo1/msft-ghcp-ignite-lab/actions/workflows/ci.yml)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/daeungo1/msft-ghcp-ignite-lab?quickstart=1)

> **같은 요구사항을 두 번 실행합니다. 비싼 model 혼자 vs 경제적 model + Team Plugin.**

GitHub Copilot으로 팀 공지 보드를 두 번 만듭니다. 한 번은 harness 없이, 한 번은
**Spec Kit + Team Plugin**으로 만듭니다. 결과를 화면, 구조, 점수로 비교하면서
"우리 팀도 이렇게 harness를 구성하면 되겠다"를 직접 확인하는 60분 Hands-on Lab입니다.

![같은 REQUIREMENT.md로 Run A는 실행마다 stack과 구조가 제각각이고 2~4/12, Run B는 팀 공통 Spec을 충족하는 고품질 결과로 Team Check 12/12](docs/images/ab-experiment.svg)

## 무엇을 경험하나

| 시점 | 참가자가 보는 것 |
|---|---|
| 15분 | Harness 없이 만든 앱도 돌아간다. 다만 stack, 구조, 디자인이 실행마다 제각각이다 |
| 27분 | Team Plugin을 장착하자 plan.md에 우리 팀 Tech Stack이 이미 적혀 있다. 내가 고르지 않았다 |
| 50분 | 누가 만들어도 우리 팀 공통 Spec(Tech Stack, 구조, Design System, 테스트)을 충족하는 고품질 결과물. Team Check 12/12 |
| 56분 | 표준을 release하면 모든 프로젝트의 품질 기준이 함께 올라간다 |

> Team Plugin의 목적은 결과를 똑같이 만드는 것이 아닙니다. 팀이 합의한 품질 기준을
> 모든 결과물의 **바닥(floor)** 으로 만드는 것입니다. 기능과 domain은 프로젝트마다 다르고,
> stack, 구조, 보안, 테스트, 디자인의 기준은 누가 만들어도 같습니다.

## 비싼 model vs 잘 만든 harness

Run A는 가장 비싼 model(GPT-6.1 Sol)에 요구사항만, Run B는 경제적 model(MAI Code 2 또는
Copilot Fusion High)에 Spec Kit + Team Plugin을 줍니다. 리허설 측정값입니다
(Claude Opus 5.5와 Haiku 5.5로 대신 측정, [측정 방법과 한계](docs/model-comparison.md)).

| 기준 | Run A · 비싼 model | Run B · 경제적 model + harness |
|---|---|---|
| 비용 (추정) | 약 $0.50 | **약 $0.02 (약 1/26)** |
| Team Check | 1/12 | **12/12** |
| 걸린 시간 | **8분 38초** | 16분 58초 (spec, plan, tasks, 테스트 우선 구현 포함) |
| 화면 | 단일 열, dark mode 없음 | Contoso Blueprint, dark mode |

| Run A · 비싼 model, harness 없음 | Run B · 경제적 model + harness |
|---|---|
| ![Run A 화면: 단일 열의 일반적인 공지 보드](docs/images/ab-run-a.png) | ![Run B 화면: Contoso header, overview band, 입력과 목록 split](docs/images/ab-run-b.png) |

## 시작하기

1. GitHub에 로그인합니다 (Copilot license 필요).
2. **[Codespace 열기](https://codespaces.new/daeungo1/msft-ghcp-ignite-lab?quickstart=1)**
3. [Lab guide](labs/README.md)를 브라우저 탭에 띄우고 따라 합니다.

| 시간 | Lab | 하는 일 |
|---|---|---|
| 0–5 | [00 · 준비](labs/00-setup.md) | Codespace, Copilot Chat Agent mode, `hol doctor` |
| 5–15 | [01 · Run A](labs/01-run-a.md) | Harness 없이 `REQUIREMENT.md`로 앱 만들기 |
| 15–20 | [02 · Team Plugin 장착](labs/02-team-plugin.md) | Marketplace에서 plugin 설치, `hol init` |
| 20–31 | [03 · Specify, Plan, Tasks](labs/03-spec-plan-tasks.md) | `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` |
| 31–45 | [04 · Implement](labs/04-implement.md) | `/speckit-implement`, plugin 해부 |
| 45–53 | [05 · 확인과 비교](labs/05-verify.md) | localhost:5173, `/team-check`, `hol compare` |
| 53–60 | [06 · 표준 변경과 마무리](labs/06-standard-change.md) | plugin 1.1.0 release, 우리 팀 버전 만들기 |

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
| Skill | `team-starter` | Team Profile과 golden path starter (React + FastAPI) |
| Skill | `team-ui` | Contoso UI kit, design token, UI 상태, 접근성 |
| Skill | `team-design` | Enterprise design pattern: overview-first 화면 골격, pattern catalog 8종, Contoso Blueprint 시각 언어, design review checklist |
| Skill | `team-check` | 12항목 적합도 검사 script (`/team-check`) |
| Agent | `team-reviewer` | 표준과 명세 기준 독립 리뷰 |
| Hook | `preToolUse`, `postToolUse` | 미승인 package, 다른 generator, 팀 소유 파일 편집 차단, 편집 직후 검사 |
| Instructions | starter의 `.github/instructions/*.instructions.md` | backend, frontend 경로별 지속 규칙 |

Team Profile: React 19 + Vite 8 + TypeScript 6 strict, Python 3.12 + FastAPI + SQLAlchemy 2 +
SQLite, Node.js 24 LTS, Web 5173 / API 8000, `{"error": {"code", "message"}}`, Contoso design token
(light/dark), overview-first 화면 골격.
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
labs/                         참가자 가이드 (00–06)
facilitator/                  진행표, 사전 점검, 리허설 기록, 표준 변경 시연, troubleshooting
plugins/team-web-standards/   Team Plugin (marketplace source)
.github/plugin/marketplace.json  marketplace: ghcp-ignite-lab
workspace/                    Copilot이 일하는 폴더 (REQUIREMENT.md만 있음)
lab/REQUIREMENT.md            Run A, Run B 공통 입력
reference/team-notice/        완성본 (checkpoint, CI 기준)
scripts/hol.mjs               실습 도우미 (doctor, park, init, check, compare, checkpoint)
scripts/release-standard.mjs  표준 version up (Lab 06 시연)
docs/                         concepts, 그림
```

## Facilitator

* [진행표 (Run of Show)](facilitator/run-of-show.md)
* [사전 점검표](facilitator/prep-checklist.md) — license, Codespaces prebuild, network, 로컬 대안
* [리허설 기록](facilitator/rehearsal-log.md) — Run A 3회, Run B 3회 실측
* [표준 변경 시연](facilitator/standard-change-demo.md)
* [Troubleshooting](facilitator/troubleshooting.md)

## 검증

| 목적 | 명령 |
|---|---|
| Marketplace, plugin, preset | `python scripts/validate-marketplace.py` |
| Plugin self-tests (hooks, scaffold, Team Check) | `node --test plugins/team-web-standards/tests/plugin.test.mjs` |
| Lab 일관성 (reference = starter) | `node --test scripts/tests/lab.test.mjs` |
| 완성본 12/12 | `node plugins/team-web-standards/skills/team-check/scripts/check.mjs reference/team-notice --strict` |

CI는 Ubuntu, Windows, macOS에서 위 검사를 실행하고, starter와 완성본을 실제로 build/test하며,
Spec Kit v1.4.9로 `hol init`(preset 포함) 흐름을 검증합니다.

## References

* [GitHub Spec Kit](https://github.com/github/spec-kit) · [Presets](https://github.com/github/spec-kit/blob/main/docs/presets/overview.md) · [Copilot integration](https://github.com/github/spec-kit/blob/main/docs/integrations/copilot.md)
* [About Copilot CLI plugins](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/about-cli-plugins) · [Plugin reference](https://docs.github.com/en/copilot/reference/cli-plugin-reference) · [Hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference)
* [VS Code agent plugins](https://code.visualstudio.com/docs/copilot/customization/agent-plugins)
* [github/awesome-copilot](https://github.com/github/awesome-copilot) — agents, skills, instructions, hooks 작성 형식

## License

[MIT](LICENSE). `.github/plugin/schemas/`의 Agent Plugins schema는 Apache-2.0입니다.
