"""Acceptance tests for the Agent Governance Dashboard API (REQUIREMENT.md AC1–AC7).

Each test builds a small dataset whose totals can be checked by hand:
two departments, two models, five agents, and 14 days (2026-11-01 … 2026-11-14).
"""

from __future__ import annotations

import datetime as dt
from collections.abc import Iterator
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.main import create_app

FIRST_DAY = dt.date(2026, 11, 1)
DAYS = 14


def _write(path: Path, header: str, rows: list[str]) -> None:
    path.write_text("\n".join([header, *rows]) + "\n", encoding="utf-8")


def write_dataset(directory: Path, *, usage: bool = True) -> Path:
    directory.mkdir(parents=True, exist_ok=True)
    _write(
        directory / "departments.csv",
        "department_id,department_name,headcount,monthly_budget_usd",
        ["sales,영업,12,300", "platform,플랫폼 엔지니어링,25,120"],
    )
    _write(
        directory / "models.csv",
        "model_id,model_name,tier",
        ["mai-code-2,MAI Code 2,economy", "claude-opus-5.5,Claude Opus 5.5,premium"],
    )
    _write(
        directory / "agents.csv",
        "agent_id,agent_name,department_id,owner,primary_model,permission_level,scopes,approval_status,last_reviewed",
        [
            "a1,제안서 agent,sales,김민준,claude-opus-5.5,write,crm:read;docs:write,approved,2026-11-01",
            "a2,CRM 정리 봇,sales,조예린,claude-opus-5.5,admin,crm:admin,pending,2026-11-10",
            "a3,요약 봇,platform,한지민,mai-code-2,read,logs:read,revoked,2026-11-05",
            "a4,테스트 생성기,platform,한지민,mai-code-2,write,repo:write,approved,2026-07-01",
            "a5,예산 봇,platform,오세훈,mai-code-2,admin,ledger:admin,revoked,2026-10-01",
        ],
    )
    usage_rows: list[str] = []
    active_rows: list[str] = []
    for offset in range(DAYS):
        day = FIRST_DAY + dt.timedelta(days=offset)
        second_week = offset >= 7
        # a1 doubles its usage in the second week; 11-12 has an error spike, 11-13 a throttling spike.
        a1_requests, a1_cost = (200, 20.0) if second_week else (100, 10.0)
        a1_errors = 20 if day == dt.date(2026, 11, 12) else 1
        a3_throttled = 60 if day == dt.date(2026, 11, 13) else 3
        usage_rows += [
            f"{day},a1,sales,claude-opus-5.5,{a1_requests},{a1_requests * 100},{a1_requests * 10},{a1_cost},{a1_errors},0",
            f"{day},a3,platform,mai-code-2,300,30000,3000,3.0,2,{a3_throttled}",
            f"{day},a4,platform,mai-code-2,100,10000,1000,1.0,1,1",
        ]
        active_rows += [f"{day},sales,10", f"{day},platform,20"]
    _write(
        directory / "usage_daily.csv",
        "date,agent_id,department_id,model_id,requests,input_tokens,output_tokens,cost_usd,errors,throttled",
        usage_rows if usage else [],
    )
    _write(directory / "active_users_daily.csv", "date,department_id,active_users", active_rows if usage else [])
    return directory


@pytest.fixture
def api(tmp_path: Path) -> Iterator[TestClient]:
    app = create_app(f"sqlite:///{tmp_path / 'test.db'}", write_dataset(tmp_path / "data"))
    with TestClient(app) as test_client:
        yield test_client


def dashboard(api: TestClient, **params: object) -> dict:
    response = api.get("/api/governance/dashboard", params=params)
    assert response.status_code == 200, response.text
    return response.json()


def test_filters_list_departments_models_periods_and_data_range(api: TestClient) -> None:
    body = api.get("/api/governance/filters").json()

    # Departments are sorted by name for the picker: 영업 before 플랫폼 엔지니어링.
    assert [item["id"] for item in body["departments"]] == ["sales", "platform"]
    assert [item["id"] for item in body["models"]] == ["mai-code-2", "claude-opus-5.5"]
    assert body["periods"] == [7, 14, 30]
    assert (body["dataStart"], body["dataEnd"]) == ("2026-11-01", "2026-11-14")


def test_ac1_summary_compares_with_the_previous_period_of_equal_length(api: TestClient) -> None:
    body = dashboard(api, days=7)

    assert body["period"] == {
        "days": 7,
        "start": "2026-11-08",
        "end": "2026-11-14",
        "previousStart": "2026-11-01",
        "previousEnd": "2026-11-07",
    }
    current, previous = body["summary"]["current"], body["summary"]["previous"]
    assert current["totalTokens"] == 7 * (22_000 + 33_000 + 11_000)
    assert current["costUsd"] == 168.0
    assert current["avgDailyActiveUsers"] == 30.0
    assert current["errorRate"] == pytest.approx(47 / 4200)
    assert current["throttleRate"] == pytest.approx(85 / 4200)
    assert previous["totalTokens"] == 7 * (11_000 + 33_000 + 11_000)
    assert previous["costUsd"] == 98.0


def test_ac2_department_filter_applies_to_every_section(api: TestClient) -> None:
    body = dashboard(api, days=7, department="sales")

    assert body["department"] == {"id": "sales", "name": "영업"}
    assert body["summary"]["current"]["totalTokens"] == 7 * 22_000
    assert body["summary"]["current"]["avgDailyActiveUsers"] == 10.0
    assert {day["totalTokens"] for day in body["daily"]} == {22_000}
    assert [item["id"] for item in body["models"]] == ["claude-opus-5.5"]
    assert [item["id"] for item in body["departments"]] == ["sales"]
    assert [item["id"] for item in body["agents"]] == ["a2", "a1"]


def test_ac2_all_departments_is_the_default(api: TestClient) -> None:
    assert dashboard(api, days=14, department="all") == dashboard(api, days=14)


def test_ac2_unsupported_period_is_rejected_with_reason(api: TestClient) -> None:
    response = api.get("/api/governance/dashboard", params={"days": 10})

    assert response.status_code == 422
    assert response.json() == {"error": {"code": "VALIDATION_ERROR", "message": "기간은 7일, 14일, 30일 중 하나여야 합니다."}}


def test_ac2_unknown_department_is_not_found(api: TestClient) -> None:
    response = api.get("/api/governance/dashboard", params={"department": "legal"})

    assert response.status_code == 404
    assert response.json()["error"] == {"code": "NOT_FOUND", "message": "부서를 찾을 수 없습니다: legal"}


def test_ac3_daily_tokens_by_model_and_active_users(api: TestClient) -> None:
    daily = dashboard(api, days=7)["daily"]

    assert [day["date"] for day in daily] == [f"2026-11-{n:02d}" for n in range(8, 15)]
    assert daily[0]["tokensByModel"] == {"claude-opus-5.5": 22_000, "mai-code-2": 44_000}
    assert daily[0]["totalTokens"] == 66_000
    assert daily[0]["costUsd"] == 24.0
    assert daily[0]["activeUsers"] == 30


def test_ac4_models_compare_tokens_and_cost(api: TestClient) -> None:
    models = dashboard(api, days=7)["models"]

    assert [item["id"] for item in models] == ["mai-code-2", "claude-opus-5.5"]
    economy, premium = models
    assert economy["tokenShare"] == pytest.approx(44 / 66)
    assert economy["costShare"] == pytest.approx(4 / 24)
    assert premium["costUsd"] == 140.0


def test_ac4_department_cost_is_compared_with_a_prorated_budget(api: TestClient) -> None:
    departments = {item["id"]: item for item in dashboard(api, days=7)["departments"]}

    assert departments["sales"]["budgetUsd"] == 70.0
    assert departments["sales"]["budgetRatio"] == pytest.approx(2.0)
    assert departments["sales"]["status"] == "alert"
    # Exactly 100% of the budget is "warn": only values beyond 100% are "alert".
    assert departments["platform"]["budgetUsd"] == 28.0
    assert departments["platform"]["budgetRatio"] == pytest.approx(1.0)
    assert departments["platform"]["status"] == "warn"


def test_ac5_days_beyond_reliability_limits_are_flagged(api: TestClient) -> None:
    body = dashboard(api, days=14)
    daily = {day["date"]: day for day in body["daily"]}

    assert body["thresholds"]["errorRate"] == 0.02
    assert body["thresholds"]["throttleRate"] == 0.05
    assert [date for date, day in daily.items() if day["errorBreached"]] == ["2026-11-12"]
    assert [date for date, day in daily.items() if day["throttleBreached"]] == ["2026-11-13"]
    assert daily["2026-11-12"]["errorRate"] == pytest.approx(23 / 600)


def test_ac6_risky_agents_come_first_with_reasons(api: TestClient) -> None:
    agents = dashboard(api, days=7)["agents"]

    assert [(item["id"], item["risk"]) for item in agents] == [
        ("a3", "high"),
        ("a2", "high"),
        ("a4", "medium"),
        ("a1", "low"),
        ("a5", "low"),
    ]
    reasons = {item["id"]: item["riskReasons"] for item in agents}
    assert reasons["a3"] == ["회수됐지만 기간 안에 사용됨"]
    assert reasons["a2"] == ["승인되지 않은 admin 권한"]
    assert reasons["a4"] == ["136일 동안 검토 안 됨"]
    assert reasons["a5"] == []
    assert agents[0]["scopes"] == ["logs:read"]


def test_ac7_a_missing_data_file_is_reported_in_the_error_envelope(tmp_path: Path) -> None:
    data = write_dataset(tmp_path / "data")
    (data / "usage_daily.csv").unlink()
    with TestClient(create_app(f"sqlite:///{tmp_path / 'test.db'}", data)) as api:
        response = api.get("/api/governance/dashboard")

    assert response.status_code == 500
    assert response.json() == {"error": {"code": "DATA_ERROR", "message": "데이터 파일이 없습니다: usage_daily.csv"}}


def test_ac7_no_usage_rows_returns_an_empty_dashboard(tmp_path: Path) -> None:
    data = write_dataset(tmp_path / "data", usage=False)
    with TestClient(create_app(f"sqlite:///{tmp_path / 'test.db'}", data)) as api:
        body = dashboard(api)

    assert body["period"] is None
    assert body["summary"] is None
    assert body["daily"] == body["models"] == body["agents"] == []
