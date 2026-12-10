---
description: Codespace에서 작업 폴더, Copilot 모델과 실습 도구를 준비합니다.
---

# 00 · 준비

| 항목 | 내용 |
|---|---|
| 목표 | Copilot이 일할 Codespace를 열고 환경을 점검합니다 |
| 결과 | `hol doctor`가 모두 OK |
| 다음 | [01 · Run A](01-run-a.md) |

## 할 일

### 1. Codespace 열기

1. GitHub에 로그인합니다. Copilot이 활성화된 계정이어야 합니다.
   이 가이드는 별도 브라우저 탭으로 열어 둡니다: <https://daeungo1.github.io/msft-ghcp-ignite-lab/>
   (위쪽 타이머로 60분 진행을 보고, 각 Lab의 **확인** 항목을 체크합니다)
2. 아래 링크로 Codespace를 만듭니다. Fork나 template 복제를 하지 않습니다.
   prebuild는 원본 저장소에서 바로 만들 때만 적용됩니다.

   **<https://codespaces.new/daeungo1/msft-ghcp-ignite-lab?quickstart=1>**

3. VS Code에서 Copilot이 작업할 폴더는 `workspace/`입니다. Explorer에 저장소 루트 전체가
   보이면 **File → Open Folder**에서 `/workspaces/msft-ghcp-ignite-lab/workspace`를 여세요.
   Run A에서 팀 가이드나 플러그인 원본을 읽지 않도록 하기 위해서입니다.

### 2. Copilot Chat 준비

1. Chat view를 엽니다 (`Ctrl+Alt+I`, macOS는 `⌃⌘I`).
2. Mode를 **Agent**로 둡니다.
3. Model picker에서 **GPT-6.1 Terra → Effort High**를 고릅니다. Run B 모델은 Lab 02에서 바꿉니다.
   모델이 목록에 없으면 사용 가능한 대안을 선택하고, 실제 모델과 effort를 기록합니다.

### 3. 환경 점검

**입력할 곳: VS Code → Terminal → New Terminal.** 먼저 현재 폴더를 확인합니다.

```bash
pwd
```

`pwd`가 `/workspaces/msft-ghcp-ignite-lab`으로 끝날 때만 `cd workspace`를 입력합니다.
이미 `/workspace`로 끝나면 그대로 둡니다. 같은 Terminal에서 아래 명령을 실행합니다.

```bash
ls data
hol doctor
```

`agents.csv`가 보이고 `hol doctor`의 필수 항목이 OK면 다음 단계로 갑니다. 이 단계는
Run A가 팀 파일이 아닌 공통 원본 데이터에서 출발하는지 확인하는 과정입니다.

## 확인

* `Node.js`, `npm`, `git`, `uv`, `Spec Kit CLI`(1.4.0 이상), `workspace`가 `OK`
* `team-web-standards plugin은 아직 설치 전`이라는 `WARN`은 정상입니다 (Lab 02에서 설치)

## 막혔을 때

| 증상 | 조치 |
|---|---|
| Codespace 생성이 막힘 | 조직 정책을 facilitator에게 알립니다. 로컬 실행은 [prerequisites](../facilitator/prep-checklist.md#로컬-실행-대안)를 따릅니다 |
| `hol: command not found` | `node ../scripts/hol.mjs doctor`로 실행합니다 |
| Chat에 Agent mode가 없음 | Copilot Chat extension을 최신으로 update하고 창을 reload합니다 |

> [!NOTE]
> **CLI로 진행할 때**: Terminal에서 `copilot`을 실행하고 처음이면 `/login`을 따릅니다.
> `/model`에서 **GPT-6.1 Terra → High**를 선택합니다. 이후 각 Lab의 프롬프트를 같은 CLI 입력창에 붙여 넣습니다.
> 명령 옵션으로 선택하려면 `copilot --model gpt-6.1-terra --reasoning-effort high`를 사용합니다.
