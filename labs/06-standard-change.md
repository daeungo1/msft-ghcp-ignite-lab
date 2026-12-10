---
description: 팀 표준을 업데이트하고 버전 변경이 화면에 적용되는지 확인합니다.
---

# 06 · 표준 변경과 마무리

| 항목 | 내용 |
|---|---|
| 목표 | 표준이 version이 있는 package라는 것을 체험하고, 우리 팀 버전으로 바꾸는 방법을 봅니다 |
| 결과 | 표준 1.1.0이 모든 참가자 프로젝트에 반영됨 (facilitator 시연) |

## 1. 표준이 바뀌면 (facilitator 주도, 5분)

Facilitator가 Team Profile의 brand color를 바꾸고 `team-web-standards 1.1.0`을 release합니다.
절차는 [standard-change-demo](../facilitator/standard-change-demo.md)에 있습니다.

진행자가 새 버전이 준비됐다고 알리면 **Terminal · `workspace`**에서 아래 명령을
실행합니다. 설치된 플러그인만 갱신하는 단계이며 아직 앱 파일은 바뀌지 않습니다.

```bash
copilot plugin update team-web-standards@ghcp-ignite-lab
```

VS Code에서는 Command Palette → **Chat: Update Plugins**.

그다음 Team Check를 실행하면 09번 항목이 바뀐 표준을 감지합니다.

```text
[FAIL] 09 색상은 token 변수만 (tokens.css = 팀 배포본)
         tokens.css가 team-web-standards 1.1.0 배포본과 다름 → team-starter scaffold.mjs --sync
```

**입력할 곳: Copilot Chat · `workspace`.** 새 표준 파일을 앱에 반영하도록 요청합니다.

```text
/team-check 결과대로 팀 표준 1.1.0을 반영해줘
```

Copilot은 팀 소유 파일을 직접 고치지 않고(hook이 막습니다) `scaffold.mjs --sync`로 갱신합니다.
브라우저를 새로 고치면 브랜드 마크의 색과 footer의 버전이 바뀝니다.

> **메시지**: 표준은 문서가 아니라 version이 있는 package입니다. 중앙에서 바꾸면 모두가 같이 바뀝니다.

시간이 부족하면 facilitator 화면 시연으로 대체합니다.

## 2. 우리 팀 버전으로 바꾸려면 (2분)

| 바꿀 곳 | 내용 |
|---|---|
| `skills/team-starter/references/team-profile.json`, `.md` | stack, 승인 package, port, 팀 소유 파일 |
| `skills/team-starter/assets/starter/` | 우리 팀 golden path (예: Spring Boot + React) |
| `speckit-preset/templates/` | constitution 원칙, plan의 Technical Context |
| `skills/team-check/scripts/rules.mjs` | 12항목 판정 기준 |

1. 이 저장소를 조직 저장소로 가져와 위 파일을 바꿉니다.
2. `plugin.json`과 marketplace의 version을 올리고 push합니다.
3. 팀원은 `copilot plugin marketplace add <org>/<repo>` 후 설치합니다.
4. 조직 단위로 고정하려면 프로젝트 저장소의 `.github/copilot/settings.json`에
   `extraKnownMarketplaces`와 `enabledPlugins`를 둡니다. 자세한 내용은
   [concepts](../docs/concepts.md#3단-조직-통제)를 보세요.

## 3. 돌아보기

| 질문 | 오늘의 답 |
|---|---|
| Harness가 없으면? | 돌아가는 앱. 다만 사람마다, 실행마다 다른 앱 |
| Spec Kit은 무엇을 고정했나? | 무엇을 만들지: 요구, 수용 기준, 작업 순서 |
| Team Plugin은 무엇을 고정했나? | 어떻게 만들지: stack, 구조, 화면, 품질 기준 |
| 무엇이 강제이고 무엇이 안내인가? | Preset, skill, instructions는 안내. Hook과 Team Check는 script 판정 |
| 표준이 바뀌면? | Plugin version을 올리면 모두가 같이 바뀐다 |
