# 리허설 기록

60분 설계의 시간과 점수는 가정입니다. 행사 전 리허설로 실측해 진행표와 가이드를 보정합니다.
Run A와 Run B를 각각 **3회 이상** 실행하고 같은 model을 씁니다.

## 측정 방법

1. 새 codespace에서 Lab 00–05를 진행합니다.
2. Run A 완료 후 `hol park run-a-<n>`, Run B 완료 후 `hol compare .runs/run-a-<n> .`
3. 각 구간의 시작·종료 시각과 아래 항목을 기록합니다.

## Run A (Harness 없음)

| 회차 | Model | 소요(분) | Stack | Port | 테스트 | Team Check | 메모 |
|---|---|---|---|---|---|---|---|
| A1 | | | | | | /12 | |
| A2 | | | | | | /12 | |
| A3 | | | | | | /12 | |

## Run B (Spec Kit + Team Plugin)

| 회차 | Model | specify | plan | tasks | implement | Hook 차단/알림 | Team Check | 메모 |
|---|---|---|---|---|---|---|---|---|
| B1 | | 분 | 분 | 분 | 분 | | /12 | |
| B2 | | 분 | 분 | 분 | 분 | | /12 | |
| B3 | | 분 | 분 | 분 | 분 | | /12 | |

## 보정 기준

| 관찰 | 조치 |
|---|---|
| implement가 14분을 넘김 | checkpoint 시점을 앞당기고, Lab 04 대기 설명을 줄임 |
| Run A 결과가 서로 비슷함 | 비교 기준은 다양성이 아니라 표준 적합도. Run A 캡처 모음을 보조 자료로 사용 |
| Run B가 12/12에 못 미침 | FAIL 항목을 skill 또는 template에 반영하고 plugin version을 올림 |
| Hook이 한 번도 동작하지 않음 | Lab 05의 guardrail 체험을 필수로 전환 |
