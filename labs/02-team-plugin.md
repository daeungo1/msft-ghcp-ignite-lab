# 02 · Team Plugin 장착 (15–20분)

| 항목 | 내용 |
|---|---|
| 목표 | 팀 표준을 담은 Team Plugin을 설치하고 Spec Kit을 팀 preset으로 초기화합니다 |
| 결과 | `/speckit-*`, `/team-check` 사용 가능, 팀 constitution 배치 |
| 다음 | [03 · Specify, Plan, Tasks](03-spec-plan-tasks.md) |

## 할 일

### 0. Model 바꾸기

Model picker에서 **MAI Code 2** 또는 **Copilot Fusion → effort High**로 바꿉니다. 이제부터는
경제적 model + 팀 harness입니다. 시각을 적어 둡니다.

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

```bash
copilot plugin marketplace add daeungo1/msft-ghcp-ignite-lab
copilot plugin install team-web-standards@ghcp-ignite-lab
```

CLI로 설치한 plugin은 VS Code Chat에서도 인식됩니다.

### 2. Spec Kit과 팀 preset 초기화

```bash
hol init
```

내부에서 실행하는 명령은 하나입니다.

```bash
specify init --here --force --integration copilot --preset <plugin>/speckit-preset
```

Spec Kit은 preset을 먼저 설치하고 constitution을 만듭니다. 그래서 `/speckit-constitution`을
따로 실행하지 않아도 팀 원칙이 놓입니다.

### 3. 확인

1. Chat 입력창에 `/`를 입력합니다. `speckit-specify`, `speckit-plan`, `speckit-tasks`,
   `speckit-implement`, `team-check`가 보입니다.
2. `.specify/memory/constitution.md`를 열어 원칙 5개의 제목만 읽습니다.

| 원칙 | 한 줄 |
|---|---|
| I. Team Profile Stack | React + Vite + TypeScript, FastAPI + SQLAlchemy 2 + SQLite, 승인 package만 |
| II. Golden Path First | 팀 starter로 시작, 팀 소유 파일은 수정 금지 |
| III. Domain Modules and Contracts | domain 폴더 구조, 하나의 error 형식, API client 경유, CSV는 검증 후 적재 |
| IV. Contoso Design System | AppShell, UI kit, token, 상태, dashboard 규칙 D1–D8 |
| V. Test-First Acceptance | 수용 기준마다 테스트 먼저 |

## 확인

* `hol init` 출력에 `팀 constitution이 배치됐습니다`
* Chat의 `/` 목록에 `speckit-*`와 `team-check`

## 막혔을 때

| 증상 | 조치 |
|---|---|
| Marketplace 추가가 막힘 | 조직 정책일 수 있습니다. Terminal 명령으로 설치합니다 |
| Plugin 목록에 안 보임 | `chat.plugins.enabled`가 켜져 있는지 확인하고 **Developer: Reload Window** |
| `/team-check`가 안 보임 | 새 Chat을 엽니다 (`+`) |
| `hol init`이 plugin을 못 찾음 | lab 저장소의 같은 version을 자동으로 씁니다. 그대로 진행합니다 |
| `Failed to install preset` 경고 | Spec Kit이 오래됐습니다. `hol doctor`의 안내 명령으로 1.4.9를 설치하고 `hol init`을 다시 실행합니다 |
