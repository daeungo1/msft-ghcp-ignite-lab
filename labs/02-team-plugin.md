---
description: Run B에서 Copilot Fusion High와 Team Plugin을 준비합니다.
---

# 02 · Team Plugin 장착

## 진행할 것

### 1. 모델 바꾸기

새 Chat의 model picker에서 **Copilot Fusion(Auto) → Effort High**를 선택합니다.
Fusion이 없다면 **MAI Code 2**로 진행하고 실제 모델을 기록합니다.

### 2. 플러그인과 시작 코드 준비

**입력할 곳: Terminal · `workspace`.** 아래 명령을 한 줄씩 실행합니다. 앞 명령이 성공한 뒤 다음 줄로 넘어갑니다.
진행자가 행사용 배포처를 안내했다면 첫 줄의 저장소 주소만 바꿉니다.

```bash
copilot plugin marketplace add daeungo1/msft-ghcp-ignite-lab
copilot plugin install team-web-standards@ghcp-ignite-lab
hol init
```

> [!NOTE]
> **의미:** 첫 두 줄은 팀 표준을 설치합니다. `hol init`은 규칙과 시작 코드를 배치하고 의존성을 설치합니다. 앱 기능은 아직 만들지 않습니다.

## 확인

* Terminal에 `team starter와 의존성이 준비됐습니다`가 보입니다.
* **새 Copilot Chat**을 열고 `/speckit-specify`가 보이면 [Lab 03](03-spec-plan-tasks.md)으로 갑니다.

## 추가 설명

VS Code UI로 설치하려면 **Chat: Open Customizations → Plugins → Browse**에서 Marketplace를 추가합니다.
CLI에서 모델을 선택하려면 `/model` 또는 `copilot --experimental --model fusion --fusion-tier high`를 사용합니다.

## 막혔을 때

| 증상 | 조치 |
|---|---|
| Marketplace 추가가 막힘 | 조직 정책일 수 있습니다. Terminal 명령으로 설치합니다 |
| Plugin 목록에 안 보임 | `chat.plugins.enabled`가 켜져 있는지 확인하고 **Developer: Reload Window** |
| `/team-check`가 안 보임 | 새 Chat을 엽니다 (`+`) |
| `hol init`이 plugin을 못 찾음 | lab 저장소의 같은 version을 자동으로 씁니다. 그대로 진행합니다 |
| `Failed to install preset` 경고 | Spec Kit이 오래됐습니다. `hol doctor`의 안내 명령으로 1.4.9를 설치하고 `hol init`을 다시 실행합니다 |
| `npm run setup이 실패했습니다` | 네트워크를 확인하고 `hol init`을 다시 실행합니다. 이미 만든 starter는 그대로 둡니다 |
