---
description: 팀 표준을 업데이트하고 버전 변경이 화면에 적용되는지 확인합니다.
---

# 06 · 표준 변경과 마무리

## 진행할 것

이 단계는 **진행자가 행사용 배포처에 새 버전을 준비한 경우만** 실행합니다.
혼자 실습하거나 Lab 02에서 기본 배포처를 설치했다면 [내 팀에 적용하기](#내-팀에-적용하기)로 건너뜁니다.

### 1. 플러그인 갱신

**입력할 곳: Terminal · `workspace`.** 아래 두 줄을 순서대로 실행합니다.
배포 목록을 먼저 갱신한 뒤 설치된 플러그인을 업데이트합니다. 아직 앱 파일은 바뀌지 않습니다.

```bash
copilot plugin marketplace update ghcp-ignite-lab
copilot plugin update team-web-standards@ghcp-ignite-lab
```

### 2. 바뀐 표준 확인

**입력할 곳: 같은 Terminal.**

```bash
hol check --fast
```

**예상 결과:** 09번 결과에 기존 디자인 토큰이 새 배포본과 다르다고 표시됩니다.
이번 단계는 토큰 차이만 확인하므로 테스트는 다시 실행하지 않습니다.

### 3. 새 표준을 앱에 반영

**입력할 곳: 새 Copilot Chat · `workspace`.** 진행자가 1.1.0을 배포했다면 아래와 같이 요청합니다.

```text
/team-check 결과대로 팀 표준 1.1.0을 반영해줘
```

**예상 결과:** Copilot이 `scaffold.mjs --sync`로 갱신합니다. Run B 페이지를 새로 고치면 브랜드 마크 색과 하단 버전 표기가 바뀝니다.

> [!NOTE]
> **의미:** 플러그인 업데이트는 새 기준을 가져오고, 동기화는 그 기준을 앱 파일에 반영합니다.

### 내 팀에 적용하기

다음 PR에서 또 지적할 것 같은 기준 하나를 골라 보세요. 예를 들어 API 오류 형식이 자주
빠진다면 공통 오류 처리 코드를 시작 코드에 넣고, 응답 형식을 테스트로 확인할 수 있습니다.
모델도 다시 비교해 보고 싶다면, 같은 작업과 기준에서 모델 또는 추론 강도(effort) 중 하나만
바꾸고 결과·시간·사용량을 기록하세요.

## 확인

* 시연에 참여했다면 검사 09번과 화면 하단의 버전을 확인합니다.
* 실습이 끝나면 앱 서버를 중지합니다. 나중에 두 앱을 다시 보려면 Codespace를 삭제하지 말고 중지하세요.

## 추가 설명

진행자용 배포 절차: [표준 변경 시연](../facilitator/standard-change-demo.md).

### 우리 팀 버전으로 바꾸기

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

### 돌아보기

| 질문 | 오늘의 답 |
|---|---|
| Harness가 없으면? | 돌아가는 앱. 다만 사람마다, 실행마다 다른 앱 |
| Spec Kit은 무엇을 고정했나? | 무엇을 만들지: 요구, 수용 기준, 작업 순서 |
| Team Plugin은 무엇을 고정했나? | 어떻게 만들지: stack, 구조, 화면, 품질 기준 |
| 무엇이 강제이고 무엇이 안내인가? | Preset, skill, instructions는 안내. Hook과 개발 표준 준수 검사는 스크립트로 판정 |
| 표준이 바뀌면? | Plugin version을 올리면 모두가 같이 바뀐다 |
