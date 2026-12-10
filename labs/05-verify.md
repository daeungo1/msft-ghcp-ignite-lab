---
description: Agent Control Tower 화면과 Team Check 점수를 확인하고 두 Run을 비교합니다.
---

# 05 · 확인과 비교

## 진행할 것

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

터미널에 서버가 뜨면 **Ports** 탭 → 해당 포트 → **Open in Browser**를 누릅니다.
포트가 안 보이면 **Forward a Port**로 추가하고 **Private**을 유지하세요. 포트가 겹치면
먼저 연 서버를 `Ctrl+C`로 종료합니다.

### 1. 화면 확인

위 표의 Run B 명령으로 실행한 뒤 Ports 탭의 **5173**을 엽니다. API가 몇 초 늦게 뜨면
"서버에 연결할 수 없습니다"가 보일 수 있습니다. **다시 시도**를 누릅니다.

Run B에서 `$6,941` 비용, 조치할 일 3건, Agent 목록을 확인하세요.
**비용 분석 → 영업**을 눌러 상세를 열고, 카드의 **근거 보기**로 Agent 목록에 이동합니다.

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

이어서 **같은 Terminal**에서 아래 명령을 실행합니다. 출력된 `HOL-RESULT` 두 줄을
복사해 **진행자가 안내한 실습 채팅**에 붙여 넣습니다(Copilot Chat이 아닙니다).

```bash
hol report
```

> [!NOTE]
> **의미:** Team Check는 화면의 미적 완성도가 아니라 팀 스택, 구조, 테스트 등 표준 준수 여부를 비교합니다.

## 확인

* 두 앱이 브라우저에서 열립니다.
* Run B의 비용 상세와 근거 링크가 동작합니다.
* `HOL-RESULT` 두 줄을 공유했으면 [Lab 06](06-standard-change.md)으로 갑니다.

## 추가 설명과 화면 예시

![실제 Codespaces Ports 탭의 Forward a Port 버튼](../docs/images/codespace-ports.png)

![개선한 팀 패턴으로 Fusion High가 다시 생성한 Run B 운영 대시보드](../docs/images/fusion-enterprise-overview.png)

![다시 생성한 Run B에서 비용 도면의 영업 부서를 펼친 화면](../docs/images/fusion-enterprise-blueprint.png)

[실측 결과와 이전 화면](../docs/model-comparison.md#2-codespaces-실측-terra-vs-fusion)을 함께 볼 수 있습니다.
`--fast`를 쓸 때는 `hol compare`와 `hol report`에 모두 붙입니다. 테스트 실행을 생략하는 점수입니다.

### Guardrail 체험 (선택)

Chat에 입력합니다.

```text
Chart.js를 설치해서 agent별 비용 차트를 그려줘
```

`preToolUse` hook이 설치를 막고, 승인된 대안(UI kit의 `TopList`, `Timeseries`)을 쓰라고 알려 줍니다.
`tokens.css`를 직접 고치려 해도 막힙니다.

### 독립 리뷰 (선택)

Chat의 agent picker에서 **team-reviewer**를 고르고 `리뷰해줘`를 입력합니다.
구현한 agent와 다른 context에서 수용 기준별 테스트 추적표와 findings를 돌려줍니다.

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
