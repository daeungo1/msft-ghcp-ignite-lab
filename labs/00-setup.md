# 00 · 준비 (0–5분)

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

3. VS Code가 열리면 Explorer에 `REQUIREMENT.md`와 `data/`만 보입니다. 이 폴더가 `workspace/`이고,
   Copilot은 이 폴더 안에서만 일합니다. `data/agents.csv`가 control tower의 원천 데이터입니다.

### 2. Copilot Chat 준비

1. Chat view를 엽니다 (`Ctrl+Alt+I`, macOS는 `⌃⌘I`).
2. Mode를 **Agent**로 둡니다.
3. Model picker에서 Run A용 **GPT-6.1 Sol**을 고릅니다. Run B에서는 Lab 02에서 경제적
   model로 바꿉니다. 고를 수 없으면 facilitator가 안내하는 대체 model을 쓰고 기록합니다.

### 3. 환경 점검

Terminal(`` Ctrl+` ``)에서 실행합니다.

```bash
hol doctor
```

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
> `/model`로 GPT-6.1 Sol을 고릅니다. 이후 모든 prompt는 CLI 입력창에 그대로 입력합니다.
