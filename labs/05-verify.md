---
description: Agent Control Tower 화면과 Team Check 점수를 확인하고 두 Run을 비교합니다.
---

# 05 · 확인과 비교

| 항목 | 내용 |
|---|---|
| 목표 | 화면, 점수, A/B 비교로 governed output을 확인하고 30명의 결과를 함께 봅니다 |
| 결과 | localhost:5173의 Agent Control Tower, 내 Team Check 점수, 반 전체 분포 |
| 다음 | [06 · 표준 변경과 마무리](06-standard-change.md) |

## 할 일

### 두 앱을 다시 열기

두 앱은 **생성한 Codespace에** 있습니다. 같은 브랜치로 새 Codespace를 열어도 이전 생성물이 따라오지
않습니다. GitHub의 **Codespaces** 목록에서 이번 실습에 사용한 인스턴스를 다시 여세요.

터미널 위치에 맞춰 명령을 선택합니다. 아래 Run A 명령은 이번 리허설의 예시입니다.
자신의 Run A는 생성된 README에 적힌 명령과 포트를 사용합니다.

| 앱 | 저장소 루트에서 | `workspace`에서 | 리허설 포트 |
|---|---|---|---|
| Run A 보관본 | `(cd .runs/run-a && npm start)` | `(cd ../.runs/run-a && npm start)` | `3000` |
| Run B | `(cd workspace && npm run dev)` | `npm run dev` | 웹 `5173`, API `8000` |

Run A의 웹 소스는 보관본의 `index.html`과 `app.js`에 있었습니다. Run B의 웹 소스는
`workspace/frontend/src/features/agents/`에 있지만, **실행은 `workspace`에서** 해야 API도 함께 뜹니다.
저장소 루트에는 `package.json`이 없으므로 거기서 `npm run dev`만 입력하면 `ENOENT`가 납니다.

![실측 터미널 출력 발췌: 저장소 루트, 두 앱 폴더, A 1/12와 B 12/12](../docs/images/codespace-terminal.svg)

위 그림은 실제 터미널 출력을 읽기 쉽게 옮긴 것으로, VS Code 편집기 캡처는 아닙니다.

터미널에 서버가 뜨면 **Ports** 탭 → 해당 포트 → **Open in Browser**를 누릅니다.
포트가 안 보이면 **Forward a Port**로 추가하고 **Private**을 유지하세요. 포트가 겹치면
먼저 연 서버를 `Ctrl+C`로 종료합니다.

![실제 Codespaces의 Ports 탭: 목록이 비어 있을 때 Forward a Port 버튼으로 포트를 추가합니다](../docs/images/codespace-ports.png)

![실제 Codespace에서 생성한 Run A: 비용, 확인 필요 에이전트, 부서별 비용 막대](../docs/images/terra-run-a.png)

### 1. 화면 확인

위 표의 Run B 명령으로 실행한 뒤 Ports 탭의 **5173**을 엽니다. API가 몇 초 늦게 뜨면
"서버에 연결할 수 없습니다"가 보일 수 있습니다. **다시 시도**를 누릅니다.

![실제 Codespace의 Run B: 최근 30일 브리핑, 위험·주의·개선 카드와 조치 목록](../docs/images/fusion-run-b.png)

![Run B 비용 도면에서 영업 부서를 펼친 실제 화면](../docs/images/fusion-run-b-blueprint.png)

팀 디자인이 적용된 Run B에서는 넓은 화면의 왼쪽 메뉴에서 **개요**, **비용 분석**,
**Agent 현황**으로 바로 이동할 수 있습니다. 아래는 리허설 이후 이 패턴을 적용해 검증한
레퍼런스 앱입니다. 위 실측에 사용한 앱을 다시 생성하거나 점수를 재측정한 것은 아닙니다.

![Run B 레퍼런스 앱: 중립 배경과 왼쪽 메뉴가 적용된 운영 대시보드](../docs/images/run-b-enterprise.png)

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

Run A 캡처와 나란히 놓고, 원인에 날짜가 붙었는지, 조치가 구체적인지, 상태가 색만으로
표시되지 않는지 비교합니다. 위 화면은 같은 Codespace에서 실행한 두 앱을 브라우저로 직접
캡처했습니다. 진행자가 같은 자료를 만들려면 [Codespaces 캡처 스킬](../.github/skills/capture-codespace-lab/SKILL.md)을 참고하세요.

### 2. Team Check

**입력할 곳: 새 Terminal · `workspace`.** 앱이 실행 중인 Terminal은 그대로 두고
**Terminal → New Terminal**을 엽니다. 아래 명령은 Run B가 팀 표준에 맞는지 검사합니다.
Copilot Chat에서 검사하려면 아래 명령 대신 `/team-check`를 입력합니다.

```bash
hol check
```

판정은 model이 아니라 script가 합니다. 같은 script를 CI에서도 씁니다.

* **10/12 이상이면 harness가 제 몫을 한 것입니다.** 남은 항목은 이름과 이유가 함께 나옵니다.
* FAIL이 있으면 Chat에 `/team-check 결과의 FAIL 항목을 고쳐줘`라고 입력합니다. 보통 한 번에 올라갑니다.
* 시간이 없으면 고치지 않고 그대로 보고해도 됩니다. 분포를 보는 것이 목적입니다.

### 3. Run A와 비교, 그리고 결과 보내기

**입력할 곳: 같은 Terminal · `workspace`.** 이제 보관한 Run A와 현재 Run B를
같은 기준으로 나란히 채점합니다.

```bash
hol compare
```

```text
 #   A     B     항목
01  FAIL  PASS  Frontend: React + Vite + TypeScript strict, 안전한 코드
02  FAIL  PASS  Backend: FastAPI + SQLAlchemy 2 + SQLite
...
점수  A 1/12   B 12/12
```

Run A가 못 만든 것이 아닙니다. **우리 팀 표준을 알 수 없었을 뿐**입니다.

이어서 **같은 Terminal**에서 아래 명령을 실행합니다. 출력된 `HOL-RESULT` 두 줄을
복사해 **진행자가 안내한 실습 채팅**에 붙여 넣습니다(Copilot Chat이 아닙니다).

```bash
hol report
```

```text
HOL-RESULT run=A score=1/12 fail=01,02,03,05,06,07,08,09,10,11,12 mode=verified
HOL-RESULT run=B score=12/12 fail=- mode=verified
```

기본 비교와 제출은 같은 방식으로 채점합니다. 시간이 부족하면 두 명령 모두에 `--fast`를
붙입니다. 이 경우 11번 테스트 항목은 점수에서 빠지고, `mode=static` 결과는 따로 집계됩니다.

Facilitator가 모아서 `hol tally`로 반 전체 분포를 보여 줍니다
([labs/README](README.md#30명이-함께-볼-결과)).

### 4. 비용, 품질, 시간

오른쪽 두 열은 실제 Codespace에서 측정한 1회 결과입니다.
[측정 조건](../docs/model-comparison.md#2-codespaces-실측-terra-vs-fusion)이 다르면 결과도 달라질 수 있습니다.

| 기준 | 내 Run A | 내 Run B | 리허설 Run A (Terra/High) | 리허설 Run B (Fusion/High) |
|---|---|---|---|---|
| AI credits | | | 16.51 | **8.95** |
| Team Check | /12 | /12 | 1/12 | **12/12** |
| Copilot 실행 시간 | | | 4분 16초 | 6분 49초 (Spec Kit 4단계) |
| 화면 | | | 비용·오류 지표, 확인할 항목 3건, 부서별 막대 | 한 문장 브리핑, 비용 도면과 근거 링크 |

> Team Check는 팀 기준에 맞는지를 측정합니다. Run A의 앱 테스트 4개도 모두 통과했습니다.
> 이번 1회는 모델과 하네스를 함께 바꿨으므로 차이를 어느 하나의 효과로 해석하지 않습니다.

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
| 포트가 이미 사용 중 | 같은 포트에서 실행한 서버가 있다면 해당 터미널에서 `Ctrl+C` |
| `npm`이 루트 `package.json`을 찾지 못함 | [두 앱을 다시 열기](#두-앱을-다시-열기)에서 현재 폴더에 맞는 명령을 선택합니다 |
| `.runs/run-a`나 `workspace/package.json`이 없음 | 같은 브랜치의 새 인스턴스가 아니라 앱을 생성했던 Codespace인지 확인합니다 |
| 화면에 "서버에 연결할 수 없습니다" | **다시 시도**. 계속되면 `npm run dev` 출력에서 `[api]` 오류를 확인합니다 |
| "데이터 파일이 없습니다" | `data/` 폴더가 workspace에 있는지 확인합니다. 없으면 `hol setup` |
| 점수가 낮음 | Chat에 `/team-check 결과의 FAIL 항목을 고쳐줘` |
| 구현이 아직 실행 중 | 완료 후 검증합니다. 관람 모드로 전환할 때만 `hol checkpoint app`을 쓰고 자체 생성 점수와 구분합니다 |
