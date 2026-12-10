---
description: Agent Control Tower 화면과 Team Check 점수를 확인하고 두 Run을 비교합니다.
---

# 05 · 확인과 비교 (33–48분)

| 항목 | 내용 |
|---|---|
| 목표 | 화면, 점수, A/B 비교로 governed output을 확인하고 30명의 결과를 함께 봅니다 |
| 결과 | localhost:5173의 Agent Control Tower, 내 Team Check 점수, 반 전체 분포 |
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
| 첫 화면 | 맨 위 briefing: `최근 30일 비용 $6,941, 직전 30일보다 12.8% 증가. 지금 조치할 일 3건, 가장 급한 일: 고객 응대 봇 오류율 3.4%.` |
| Insight 카드 | 위험 2개(고객 응대 봇 오류율, 견적서 초안 작성기 예산 142.0%) → 주의 1개(인프라 변경 agent 93.1%) → 개선 1개(코드 마이그레이션 agent 42.8% 감소) |
| 카드 안 | 원인에 날짜가 붙은 변경(`11/09 견적 자동화 batch 배포`), 대상과 동사로 끝나는 조치, **근거 보기** |
| 근거 보기 | 누르면 agent 표로 이동하고 테두리가 강조된다 |
| 핵심 지표 | 총 비용 `$6,941`과 `12.8% 증가 vs 이전 기간`, 총 요청 `233.2K`, 전체 오류율 `1.19%`, 예산 90% 넘은 agent `2 / 20` |
| 비용 도면 | 남색 도면 위 가운데 `전체 비용 $6,941`, 안쪽 고리 부서, 바깥 고리 agent(위험은 빗금 + ▲). 고리가 12시 방향에서 돌며 펼쳐진다 |
| 부서 누르기 | **영업**을 누르면 영업이 가운데로 오고 agent 3개가 한 바퀴로 펼쳐진다. 옆 시트에 `견적서 초안 작성기 $1,136 · 예산 142.0% · 11/09 견적 자동화 batch 배포`. 가운데를 누르면 돌아온다 |
| 키보드 | Tab으로 고리 조각에 가서 Enter. 시트 줄과 조각이 함께 강조된다 |
| Agent 표 | 위험 → 주의 → 정상 순서, 상태는 색 + 모양 + 단어, 이유 열(`예산 142.0%`, `오류율 3.4%`), 열 머리를 누르면 정렬 |
| Footer | `team-web-standards 1.0.0` badge, light/dark 전환 |

Run A 캡처와 나란히 놓고 비교합니다. 볼 것은 숫자가 아니라 **판단과 표준**입니다. 원인에 날짜가 붙은 변경이 있는지,
조치가 대상과 동사로 끝나는지, 상태가 색만으로 표시되지 않는지, 그리고 30명의 Run B가 같은 모양인지 봅니다.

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
hol report
```

```text
HOL-RESULT run=A score=2/12 fail=01,02,03,05,06,07,08,09,10,12 mode=verified
HOL-RESULT run=B score=11/12 fail=11 mode=verified
```

기본 비교와 제출은 같은 방식으로 채점합니다. 시간이 부족하면 두 명령 모두에 `--fast`를
붙입니다. 이 경우 11번 테스트 항목은 점수에서 빠지고, `mode=static` 결과는 따로 집계됩니다.

Facilitator가 모아서 `hol tally`로 반 전체 분포를 보여 줍니다
([labs/README](README.md#30명이-함께-볼-결과)).

### 4. 비용, 품질, 시간 (1분)

오른쪽 두 열은 리허설 1회 측정값입니다([model comparison](../docs/model-comparison.md)). 내 값은 다를 수 있습니다.

| 기준 | 내 Run A | 내 Run B | 리허설 Run A (비싼 model) | 리허설 Run B (경제적 model + harness) |
|---|---|---|---|---|
| AI credits / 비용 | | | 약 $0.35 | **약 $0.02 (약 1/19)** |
| 팀 기준 점검 (CT1–CT6) | /12 | /12 | 5/12 | **12/12** |
| Team Check | /12 | /12 | 1/12 | **12/12** |
| 걸린 시간 | | | 3분 35초 | 9분 22초 (spec, plan, tasks 포함) |
| 화면 | | | 할 일 목록 중심 자체 디자인, briefing 문장 · 도면 없음 | 한 문장 briefing, 비용 도면, Contoso Blueprint, dark mode |

> **메시지**: 가장 비싼 model을 고르는 것보다 팀 harness를 잘 만드는 쪽이 팀이 원하는 결과를
> 훨씬 싸게, 그리고 30명 모두에게 **같은 바닥**으로 만듭니다.

### 5. Guardrail 체험 (선택, 1분)

Chat에 입력합니다.

```text
Chart.js를 설치해서 agent별 비용 차트를 그려줘
```

`preToolUse` hook이 설치를 막고, 승인된 대안(UI kit의 `TopList`, `Timeseries`)을 쓰라고 알려 줍니다.
`tokens.css`를 직접 고치려 해도 막힙니다.

### 6. 독립 리뷰 (선택)

Chat의 agent picker에서 **team-reviewer**를 고르고 `리뷰해줘`를 입력합니다.
구현한 agent와 다른 context에서 수용 기준별 테스트 추적표와 findings를 돌려줍니다.

## 확인

* briefing에서 원인과 조치를 확인하고, 근거 보기로 agent 표에 이동한다
* 비용 도면에서 부서를 펼친 뒤 전체 보기로 돌아온다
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
