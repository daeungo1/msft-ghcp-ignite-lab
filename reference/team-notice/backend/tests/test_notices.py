"""Acceptance tests for the team notice board API (specs/001-team-notice)."""

from __future__ import annotations

from pathlib import Path

from fastapi.testclient import TestClient

from app.main import create_app


def post_notice(client: TestClient, title: str, body: str = "본문입니다.") -> dict:
    response = client.post("/api/notices", json={"title": title, "body": body})
    assert response.status_code == 201, response.text
    return response.json()


def test_ac1_empty_board_returns_no_notices(client: TestClient) -> None:
    response = client.get("/api/notices")

    assert response.status_code == 200
    assert response.json() == []


def test_ac2_registers_notice_with_valid_title_and_body(client: TestClient) -> None:
    created = post_notice(client, "12월 워크숍 장소 안내", "3층 대회의실에서 진행합니다.")

    assert created["id"] > 0
    assert created["title"] == "12월 워크숍 장소 안내"
    assert created["body"] == "3층 대회의실에서 진행합니다."
    assert created["createdAt"]


def test_ac2_accepts_boundary_lengths(client: TestClient) -> None:
    post_notice(client, "가" * 60, "나" * 500)
    post_notice(client, "가", "나")


def test_ac3_rejects_empty_title_with_reason_and_does_not_register(client: TestClient) -> None:
    response = client.post("/api/notices", json={"title": "   ", "body": "본문"})

    assert response.status_code == 422
    assert response.json() == {"error": {"code": "VALIDATION_ERROR", "message": "제목은 1~60자로 입력하세요."}}
    assert client.get("/api/notices").json() == []


def test_ac3_rejects_title_over_60_and_body_over_500(client: TestClient) -> None:
    long_title = client.post("/api/notices", json={"title": "가" * 61, "body": "본문"})
    long_body = client.post("/api/notices", json={"title": "제목", "body": "나" * 501})

    assert long_title.json()["error"]["message"] == "제목은 1~60자로 입력하세요."
    assert long_body.json()["error"]["message"] == "본문은 1~500자로 입력하세요."
    assert client.get("/api/notices").json() == []


def test_ac3_missing_field_uses_team_error_envelope(client: TestClient) -> None:
    response = client.post("/api/notices", json={})

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "VALIDATION_ERROR"


def test_ac4_new_notice_appears_first(client: TestClient) -> None:
    post_notice(client, "먼저 올린 공지")
    post_notice(client, "나중에 올린 공지")

    titles = [notice["title"] for notice in client.get("/api/notices").json()]
    assert titles == ["나중에 올린 공지", "먼저 올린 공지"]


def test_ac5_notices_persist_after_restart(tmp_path: Path) -> None:
    url = f"sqlite:///{tmp_path / 'persist.db'}"
    with TestClient(create_app(url)) as first:
        post_notice(first, "재시작 후에도 남는 공지")

    with TestClient(create_app(url)) as second:
        titles = [notice["title"] for notice in second.get("/api/notices").json()]

    assert titles == ["재시작 후에도 남는 공지"]
