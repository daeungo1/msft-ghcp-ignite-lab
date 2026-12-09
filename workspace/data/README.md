# Lab data — Contoso agent usage (가상 데이터)

Agent Governance Dashboard 실습용 CSV입니다. **모든 이름과 수치는 가상**이며, 비용은 예시 단가로
계산한 값입니다. 실제 model 단가가 아닙니다.

| 파일 | 행 | 내용 |
|---|---|---|
| `departments.csv` | 부서 | `department_id`, `department_name`, `headcount`, `monthly_budget_usd` (월 AI 예산) |
| `models.csv` | model | `model_id`, `model_name`, `tier` (`premium`, `standard`, `economy`) |
| `agents.csv` | agent | `agent_id`, `agent_name`, `department_id`, `owner`, `primary_model`, `permission_level` (`read`, `write`, `admin`), `scopes` (`;` 구분), `approval_status` (`approved`, `pending`, `revoked`), `last_reviewed` |
| `usage_daily.csv` | 날짜 × agent × model | `date`, `agent_id`, `department_id`, `model_id`, `requests`, `input_tokens`, `output_tokens`, `cost_usd`, `errors`, `throttled` |
| `active_users_daily.csv` | 날짜 × 부서 | `date`, `department_id`, `active_users` |

* 기간: 2026-10-02 ~ 2026-11-30 (60일). 데이터의 마지막 날이 "오늘"입니다.
* 오류율 = `errors / requests`, throttling 비율 = `throttled / requests`.
* 다시 만들기: `node scripts/generate-lab-data.mjs` (같은 seed, 같은 결과)
