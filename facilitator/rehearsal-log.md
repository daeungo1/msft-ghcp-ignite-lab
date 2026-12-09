# 리허설 기록

60분 설계의 시간과 점수는 가정입니다. 행사 전 리허설로 실측해 진행표와 가이드를 보정합니다.
Run A(GPT-6.1 Sol)와 Run B(MAI Code 2 또는 Copilot Fusion High)를 각각 **3회 이상** 실행합니다.
한 번의 12/12나 한 번의 낮은 점수보다 **분포**를 봅니다.

## 측정 방법

1. 새 codespace에서 Lab 00–05를 진행합니다.
2. Run A 완료 후 `hol park run-a-<n>`, Run B 완료 후 `hol compare .runs/run-a-<n> .`
3. `hol report --fast`가 출력한 `HOL-RESULT` 줄을 `results.txt`에 모읍니다.
4. 각 구간의 시작·종료 시각, 사용한 AI credits(Copilot CLI는 `/usage`)를 아래 표에 적습니다.
5. 회차가 쌓이면 `hol tally results.txt`로 분포를 봅니다. 행사 당일 30명 결과도 같은 명령으로 봅니다.

## Model만 바꾼 실측 (Copilot CLI)

[model comparison](../docs/model-comparison.md#1-model만-바꾸면--copilot-cli-실측)의 카드 원본입니다.

| 날짜 | Model | 기능 확인 | 시간 | Tokens | AI credits | 비용 | 줄 수 |
|---|---|---|---|---|---|---|---|
| 2026-12-06 | Claude Opus 5.5 | 4/4 | 1:01 | 104.6k | 34.27 | $0.34 | +274 |
| 2026-12-06 | MAI Code 2 | 4/4 | 1:43 | 96.1k | 3.3 | $0.033 | +720 |

## Run A (비싼 model, harness 없음)

| 회차 | Model | 소요(분) | 비용 | Stack | 차트 | Port | 테스트 | Team Check | 메모 |
|---|---|---|---|---|---|---|---|---|---|
| A0 (2026-12-09) | Claude Opus 5.5 (GPT-6.1 Sol 대역) | 26.2 | ≈ $0.90 | Node 내장 http + React 19 + Vite | Recharts | 8787 | Vitest 47 | 0/12 | 기능 7/7, 자체 디자인, dark mode 없음 |
| A1 | GPT-6.1 Sol | | | | | | | /12 | |
| A2 | GPT-6.1 Sol | | | | | | | /12 | |
| A3 | GPT-6.1 Sol | | | | | | | /12 | |

## Run B (경제적 model + Spec Kit + Team Plugin)

| 회차 | Model | 합계(분) | 비용 | Hook 차단/알림 | 첫 검사 | 최종 Team Check | 메모 |
|---|---|---|---|---|---|---|---|
| B0 (2026-12-09) | Claude Haiku 5.5 (MAI Code 2 / Fusion 대역) | 20.8 | ≈ $0.03 | (hook 미실행 환경) | 12/12 | 12/12 | 기능 7/7, tasks 52개, pytest 32 + Vitest 24, dark mode |
| B1 | MAI Code 2 또는 Fusion High | | | | /12 | /12 | |
| B2 | MAI Code 2 또는 Fusion High | | | | /12 | /12 | |
| B3 | MAI Code 2 또는 Fusion High | | | | /12 | /12 | |

A0, B0의 측정 방법과 화면은 [model comparison](../docs/model-comparison.md)에 있습니다.

## 보정 기준

| 관찰 | 조치 |
|---|---|
| implement가 14분을 넘김 | checkpoint 시점을 앞당기고, Lab 04 대기 설명을 줄임 |
| Run A 결과가 서로 비슷함 | 비교 기준은 다양성이 아니라 표준 적합도. Run A 캡처 모음을 보조 자료로 사용 |
| Run B 중앙값이 10/12 미만 | 자주 남는 FAIL(`hol tally`의 상위 3개)을 skill 또는 template에 반영하고 plugin version을 올림 |
| Run B 분포가 넓음 | 같은 FAIL이 반복되면 harness의 빈틈, 제각각이면 model 편차. 전자는 표준을, 후자는 model 선택을 조정 |
| Hook이 한 번도 동작하지 않음 | Lab 05의 guardrail 체험(Chart.js 설치 요청)을 필수로 전환 |
