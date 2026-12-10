---
description: Run B에서 Copilot Fusion High와 Team Plugin을 준비합니다.
---

# 02 · Team Plugin 장착

| 항목 | 내용 |
|---|---|
| 목표 | 팀 표준을 담은 Team Plugin을 설치하고 Spec Kit을 팀 preset으로 초기화합니다 |
| 결과 | `/speckit-*`, `/team-check` 사용 가능, 팀 constitution 배치, 팀 starter와 의존성 준비 |
| 다음 | [03 · Specify, Plan, Tasks](03-spec-plan-tasks.md) |

## 할 일

### 0. Model 바꾸기

새 Chat의 model picker에서 **Copilot Fusion(Auto) → Effort High**를 선택합니다.
Fusion이 보이지 않으면 **MAI Code 2**로 진행하고 실제 모델을 기록합니다. Run B에서는
같은 세션에서 모델을 유지하고, Lab 03의 `/speckit-specify`를 보낼 때 생성 시간 측정을 시작합니다.

Copilot CLI에서는 `/model`에서 **Copilot Fusion → High**를 선택합니다. 플래그를 쓰는 경우
`copilot --experimental --model fusion --fusion-tier high`로 시작합니다.

### 1. Team Plugin 설치

팀은 표준을 문서가 아니라 **version이 있는 package**로 배포합니다. 이 저장소가 그
marketplace입니다. Facilitator가 행사용 marketplace 주소(fork)를 안내하면 아래
`daeungo1/msft-ghcp-ignite-lab` 대신 그 주소를 씁니다.

**VS Code**

1. Command Palette(`F1`) → **Chat: Open Customizations** → **Plugins** → **Browse**
2. Source 메뉴 → **Configure Marketplaces** → **Add Marketplace**
3. `daeungo1/msft-ghcp-ignite-lab` 입력
4. `ghcp-ignite-lab` marketplace에서 **team-web-standards** → **Install**
5. 보이지 않으면 **Developer: Reload Window**

**Terminal로 빠르게 (같은 결과)**

**입력할 곳: Terminal · `workspace`.** 두 줄을 순서대로 실행합니다. 첫 줄은 플러그인
배포처를 등록하고, 둘째 줄은 팀 표준 플러그인을 설치합니다.

```bash
copilot plugin marketplace add daeungo1/msft-ghcp-ignite-lab
copilot plugin install team-web-standards@ghcp-ignite-lab
```

CLI로 설치한 plugin은 VS Code Chat에서도 인식됩니다.

### 2. Spec Kit, 팀 preset, golden path 준비

**입력할 곳: Terminal · `workspace`.** 이 명령으로 빈 작업 폴더에 팀 preset과
코드 골격을 준비합니다. 아직 앱 기능을 생성하는 단계는 아닙니다.

```bash
hol init
```

설치와 `hol init`에 걸린 시간은 Copilot 생성 시간과 별도로 기록합니다.

| 단계 | 내부 명령 | 결과 |
|---|---|---|
| Spec Kit + 팀 preset | `specify init --here --integration copilot --preset <plugin>/speckit-preset` | 팀 constitution, 팀 버전 `/speckit-specify`·`plan`·`tasks`·`implement` |
| Golden path | `team-starter` skill의 `scaffold.mjs` | React + FastAPI 골격, Contoso UI kit, insight builder, 테스트 설정 |
| 의존성 | `npm run setup` | frontend npm install, backend uv sync |

Spec Kit은 preset을 먼저 설치하고 constitution을 만듭니다. 그래서 `/speckit-constitution`을
따로 실행하지 않아도 팀 원칙이 놓입니다. 앱 골격도 팀이 정한 starter에서 시작하므로 Copilot은 기능만 만듭니다.

### 3. 확인

1. Chat 입력창에 `/`를 입력합니다. `speckit-specify`, `speckit-plan`, `speckit-tasks`,
   `speckit-implement`, `team-check`가 보입니다.
2. `.specify/memory/constitution.md`를 열어 원칙 5개의 제목만 읽습니다.

| 원칙 | 한 줄 |
|---|---|
| I. Team Profile Stack | React + Vite + TypeScript, FastAPI + SQLAlchemy 2 + SQLite, 승인 package만 |
| II. Golden Path First | 팀 starter로 시작, 팀 소유 파일은 수정 금지 |
| III. Domain Modules and Contracts | domain 폴더 구조, 하나의 error 형식, API client 경유, CSV는 검증 후 적재 |
| IV. Contoso Design System | AppShell, UI kit, token, 상태, control tower 순서(briefing → 지표 → 근거), insight builder |
| V. Test-First Acceptance | 수용 기준마다 테스트 먼저 |

## 확인

* `hol init` 출력에 `팀 constitution이 배치됐습니다`, `팀 버전 command`, `team starter와 의존성이 준비됐습니다`
* Chat의 `/` 목록에 `speckit-*`와 `team-check`

## 막혔을 때

| 증상 | 조치 |
|---|---|
| Marketplace 추가가 막힘 | 조직 정책일 수 있습니다. Terminal 명령으로 설치합니다 |
| Plugin 목록에 안 보임 | `chat.plugins.enabled`가 켜져 있는지 확인하고 **Developer: Reload Window** |
| `/team-check`가 안 보임 | 새 Chat을 엽니다 (`+`) |
| `hol init`이 plugin을 못 찾음 | lab 저장소의 같은 version을 자동으로 씁니다. 그대로 진행합니다 |
| `Failed to install preset` 경고 | Spec Kit이 오래됐습니다. `hol doctor`의 안내 명령으로 1.4.9를 설치하고 `hol init`을 다시 실행합니다 |
| `npm run setup이 실패했습니다` | 네트워크를 확인하고 `hol init`을 다시 실행합니다. 이미 만든 starter는 그대로 둡니다 |
