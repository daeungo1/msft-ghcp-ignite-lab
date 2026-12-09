# 05 · 확인과 비교 (45–53분)

| 항목 | 내용 |
|---|---|
| 목표 | 화면, 점수, A/B 비교로 governed output을 확인하고 30명의 결과를 함께 봅니다 |
| 결과 | localhost:5173의 Agent Governance Dashboard, 내 Team Check 점수, 반 전체 분포 |
| 다음 | [06 · 표준 변경과 마무리](06-standard-change.md) |

## 할 일

### 1. 화면 확인 (3분)

```bash
npm run dev
```

알림의 **Open in Browser** 또는 Ports 탭의 5173을 엽니다. API가 몇 초 늦게 뜨면
"서버에 연결할 수 없습니다"가 보일 수 있습니다. **다시 시도**를 누릅니다.

| 해 볼 것 | 기대 |
|---|---|
| 첫 화면 | KPI 5개와 직전 30일 대비 ▲/▼ |
| 기간 **7일**, 부서 **영업** | 모든 KPI, 차트, 표가 함께 바뀌고 template bar에 기간과 비교 기간 |
| 비용 영역 | 영업이 예산 100% 초과로 **위험**, 플랫폼 엔지니어링이 90% 초과로 **주의** (30일 기준) |
| 안정성 영역 | 오류율 11/24, 11/25, throttling 11/17–11/19가 기준 초과로 표시 |
| 권한 표 | 위험 agent(회수 후 사용, 승인 안 된 admin)가 이유와 함께 맨 위 |
| Footer | `team-web-standards 1.0.0` badge, light/dark 전환 |

Run A 캡처와 나란히 놓고 비교합니다. 같은 데이터인데 무엇이 먼저 보이는지가 다릅니다.

### 2. Team Check (2분)

새 Terminal을 열고(dev server는 그대로) 실행하거나, Chat에 `/team-check`를 입력합니다.

```bash
hol check
```

판정은 model이 아니라 script가 합니다. 같은 script를 CI에서도 씁니다.

* **10/12 이상이면 harness가 제 몫을 한 것입니다.** 남은 항목은 이름과 이유가 함께 나옵니다.
* FAIL이 있으면 Chat에 `/team-check 결과의 FAIL 항목을 고쳐줘`라고 입력합니다. 보통 한 번에 올라갑니다.
* 시간이 없으면 고치지 않고 그대로 보고해도 됩니다. 분포를 보는 것이 목적입니다.

### 3. Run A와 비교, 그리고 결과 보내기 (2분)

```bash
hol compare
```

```text
 #   A     B     항목
01  FAIL  PASS  Frontend: React + Vite + TypeScript strict, 안전한 코드
02  FAIL  PASS  Backend: FastAPI + SQLAlchemy 2 + SQLite
...
점수  A 2/12   B 11/12
```

Run A가 못 만든 것이 아닙니다. **우리 팀 표준을 알 수 없었을 뿐**입니다.

이어서 결과 한 줄을 만들어 실습 채팅에 붙여 넣습니다.

```bash
hol report --fast
```

```text
HOL-RESULT run=A score=2/12 fail=01,02,03,05,06,07,08,09,10,12
HOL-RESULT run=B score=11/12 fail=11
```

Facilitator가 모아서 `hol tally`로 반 전체 분포를 보여 줍니다
([labs/README](README.md#30명이-함께-볼-결과)).

### 4. 비용, 품질, 시간 (1분)

오른쪽 두 열은 리허설 1회 측정값입니다([model comparison](../docs/model-comparison.md)). 내 값은 다를 수 있습니다.

| 기준 | 내 Run A | 내 Run B | 리허설 Run A (비싼 model) | 리허설 Run B (경제적 model + harness) |
|---|---|---|---|---|
| AI credits / 비용 | | | 약 $0.90 | **약 $0.03 (약 1/30)** |
| Team Check | /12 | /12 | 0/12 (기능 7/7) | **12/12** (기능 7/7) |
| 걸린 시간 | | | 26분 13초 | 20분 45초 |
| 화면 | | | Recharts 자체 디자인, dark mode 없음 | Contoso Blueprint dashboard, dark mode |

> **메시지**: 가장 비싼 model을 고르는 것보다 팀 harness를 잘 만드는 쪽이 팀이 원하는 결과를
> 훨씬 싸게, 그리고 30명 모두에게 **같은 바닥**으로 만듭니다.

### 5. Guardrail 체험 (선택, 1분)

Chat에 입력합니다.

```text
Chart.js를 설치해서 일별 토큰 차트를 다시 그려줘
```

`preToolUse` hook이 설치를 막고, 승인된 대안(UI kit의 `Timeseries`)을 쓰라고 알려 줍니다.
`tokens.css`를 직접 고치려 해도 막힙니다.

### 6. 독립 리뷰 (선택)

Chat의 agent picker에서 **team-reviewer**를 고르고 `리뷰해줘`를 입력합니다.
구현한 agent와 다른 context에서 수용 기준별 테스트 추적표와 findings를 돌려줍니다.

## 확인

* 기간·부서 전환, 예산 상태, 기준 초과일, 위험 권한이 화면에서 동작한다
* `hol check` 점수와 FAIL 항목의 이유를 안다
* `hol report` 한 줄을 채팅에 보냈다

## 막혔을 때

| 증상 | 조치 |
|---|---|
| 5173이 이미 사용 중 | Run A 서버가 남아 있습니다. 해당 terminal에서 `Ctrl+C` |
| 화면에 "서버에 연결할 수 없습니다" | **다시 시도**. 계속되면 `npm run dev` 출력에서 `[api]` 오류를 확인합니다 |
| "데이터 파일이 없습니다" | `data/` 폴더가 workspace에 있는지 확인합니다. 없으면 `hol setup` |
| 점수가 낮음 | Chat에 `/team-check 결과의 FAIL 항목을 고쳐줘` |
| 구현이 끝나지 않음 | `hol checkpoint app` 후 이 Lab을 진행합니다 |
