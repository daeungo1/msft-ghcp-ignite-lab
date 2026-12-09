# Feature Specification: Agent Governance Dashboard

**Feature Branch**: `001-agent-governance`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "사내에서 쓰는 AI agent의 사용량, 비용, 안정성, 권한을 한 화면에서 보는 운영 대시보드. `data/`의 CSV 5개가 원천 데이터." (REQUIREMENT.md)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 핵심 지표와 추세 보기 (Priority: P1) 🎯 MVP

플랫폼 운영자는 대시보드를 열자마자 선택한 기간의 총 토큰, 총 비용, 일평균 활성 사용자, 오류율, throttling 비율을 보고, 직전 같은 길이 기간보다 나아졌는지 나빠졌는지 판단합니다. 아래에서 일별 토큰(model별)과 일별 활성 사용자 추세를 확인합니다.

**Why this priority**: 운영자가 매일 아침 가장 먼저 묻는 질문("어제까지 얼마나 썼고, 평소와 다른가?")에 답합니다. 이것만으로도 쓸모가 있습니다.

**Independent Test**: 60일치 데이터로 대시보드를 열면 KPI 5개와 증감, 차트 2개가 보입니다.

**Acceptance Scenarios**:

1. **Given** 60일치 사용 데이터, **When** 대시보드를 열면, **Then** 마지막 날 기준 30일의 KPI 5개와 직전 30일 대비 증감(▲/▼, %)이 보인다. (AC1)
2. **Given** 대시보드, **When** 기간을 7일로 바꾸거나 부서를 고르면, **Then** KPI, 차트, 목록, 표가 모두 같은 조건으로 다시 계산된다. (AC2)
3. **Given** 대시보드, **When** 사용량 영역을 보면, **Then** 일별 토큰이 model별로 쌓인 막대와 일별 활성 사용자 추세가 보인다. (AC3)

---

### User Story 2 - 비용과 예산 확인 (Priority: P1)

재무 담당자는 model별 비용과 토큰 비중을 비교해 같은 일을 더 싸게 하는 model을 찾고, 부서별 비용이 기간에 맞춘 예산을 넘는지 봅니다.

**Why this priority**: 비용 초과는 바로 조치해야 하는 문제입니다.

**Independent Test**: 30일 기준에서 영업 부서가 예산의 100%를 넘어 "위험", 플랫폼 엔지니어링이 90%를 넘어 "주의"로 보입니다.

**Acceptance Scenarios**:

1. **Given** 기간, **When** 비용 영역을 보면, **Then** model별 비용이 큰 순서로 토큰 비중과 비용 비중과 함께 보이고, 부서별 비용이 기간 예산(월 예산 × 기간/30) 표시와 함께 보이며 90% 초과는 주의, 100% 초과는 위험으로 표시된다. (AC4)

---

### User Story 3 - 안정성 이상 발견 (Priority: P2)

SRE는 일별 오류율과 throttling 비율을 기준치(오류율 2%, throttling 5%)와 비교하고 기준을 넘은 날을 바로 찾습니다.

**Why this priority**: 장애는 드물지만, 일어난 날을 놓치면 원인 분석이 늦어집니다.

**Independent Test**: 30일 기준에서 오류율 초과일은 11/24, 11/25, throttling 초과일은 11/17–11/19로 표시됩니다.

**Acceptance Scenarios**:

1. **Given** 기간, **When** 안정성 영역을 보면, **Then** 일별 오류율과 throttling 비율이 기준선과 함께 보이고, 기준을 넘은 날이 점과 날짜로 표시된다. (AC5)

---

### User Story 4 - 위험한 agent 권한 찾기 (Priority: P2)

보안 담당자는 승인되지 않은 admin 권한, 회수됐는데 기간 안에 사용된 agent, 90일 넘게 검토하지 않은 권한을 이유와 함께 맨 위에서 봅니다.

**Why this priority**: 권한 사고는 비용보다 피해가 큽니다.

**Independent Test**: 30일 기준에서 위험 3건(agt-16, agt-03, agt-14), 주의 5건이 표 맨 위에 이유와 함께 보입니다.

**Acceptance Scenarios**:

1. **Given** agent 목록, **When** 권한 영역을 보면, **Then** 위험(high) → 주의(medium) → 정상(low) 순서로, 같은 수준에서는 기간 토큰이 많은 순서로 정렬되고 위험 이유가 보인다. (AC6)

---

### User Story 5 - 상태 안내 (Priority: P3)

사용자는 데이터를 불러오는 중인지, 조건에 맞는 데이터가 없는지, 서버에 연결할 수 없는지를 화면에서 구분합니다.

**Independent Test**: API를 끄고 열면 연결 불가 안내와 "다시 시도"가 보입니다.

**Acceptance Scenarios**:

1. **Given** 첫 응답 전, **Then** 각 widget 자리에 불러오는 중 표시가 보인다. **Given** 사용 데이터가 없는 조건, **Then** 데이터 없음 안내가 보인다. **Given** API가 꺼져 있거나 데이터 파일이 깨졌으면, **Then** 이유와 "다시 시도"가 보인다. (AC7)

### Edge Cases

- 요청이 0건인 날의 오류율은 0%가 아니라 "데이터 없음"(차트에서 끊김)입니다.
- 예산이 정확히 100%이면 "주의"입니다. 100%를 넘어야 "위험"입니다.
- 마지막 검토 후 정확히 90일이면 "주의"가 아닙니다. 90일을 넘어야 합니다.
- 회수된 agent가 기간 안에 사용되지 않았으면 위험이 아닙니다(이미 정리됨).
- 기간은 7, 14, 30일만 허용합니다. 다른 값은 `422 VALIDATION_ERROR`, 없는 부서는 `404 NOT_FOUND`입니다.
- CSV 파일이 없거나 행이 잘못되면 `500 DATA_ERROR`와 파일 이름, 행 번호를 알려 줍니다.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 시스템은 시작할 때 `data/`의 CSV 5개를 검증해 SQLite에 적재해야 한다(CSV가 원천).
- **FR-002**: 기간의 끝은 데이터의 마지막 날이고, 비교 기간은 바로 앞의 같은 길이 기간이어야 한다.
- **FR-003**: KPI는 총 토큰(입력+출력), 총 비용, 일평균 활성 사용자, 오류율(오류/요청), throttling 비율(throttled/요청)이어야 한다.
- **FR-004**: 기간(7/14/30일)과 부서(전체 또는 1개) 선택은 모든 widget에 적용되어야 한다.
- **FR-005**: 부서 예산은 월 예산 × 기간/30으로 환산하고, 90% 초과는 주의, 100% 초과는 위험이어야 한다.
- **FR-006**: 오류율 2%, throttling 5%를 넘은 날을 표시해야 한다.
- **FR-007**: agent 위험 규칙 — 위험: admin이면서 승인 대기, 회수됐는데 기간 안에 사용 / 주의: 승인 대기, 마지막 검토 후 90일 초과.
- **FR-008**: 로딩, 데이터 없음, 서버 연결 불가, 데이터 오류를 구분해 보여 주고 다시 시도할 수 있어야 한다.

### Key Entities

- **Department**: 부서 id, 이름, 인원, 월 예산(USD)
- **Model**: model id, 이름, tier(premium, standard, economy)
- **Agent**: agent id, 이름, 부서, owner, 주 model, 권한(read, write, admin), scope, 승인 상태(approved, pending, revoked), 마지막 검토일
- **Usage (daily)**: 날짜, agent, 부서, model, 요청 수, 입력/출력 토큰, 비용, 오류 수, throttled 수
- **Active users (daily)**: 날짜, 부서, 활성 사용자 수

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 운영자는 대시보드를 연 뒤 10초 안에 "평소보다 비용이 늘었는가"에 답할 수 있다.
- **SC-002**: 예산 초과 부서, 기준 초과일, 위험 agent를 스크롤 한 번 이내 위치에서 색과 모양과 단어로 찾을 수 있다.
- **SC-003**: AC1–AC7마다 자동 테스트가 있고 모두 통과한다.

## Assumptions

- 데이터는 가상 회사 Contoso의 60일치이며 비용은 내부 단가로 계산된 예시 값입니다.
- 로그인, 데이터 수정, 알림 발송, 배포는 범위 밖입니다.
