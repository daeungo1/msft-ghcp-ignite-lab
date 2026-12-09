"""Starter platform contract: health check, the team error envelope, and CSV ingestion."""

from __future__ import annotations

from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from pydantic import BaseModel

from app.errors import DataFileError
from app.ingest import read_csv


class SampleRow(BaseModel):
    name: str
    count: int


def test_health_reports_ok(client: TestClient) -> None:
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_unknown_route_uses_team_error_envelope(client: TestClient) -> None:
    response = client.get("/api/does-not-exist")

    assert response.status_code == 404
    assert response.json()["error"]["code"] == "NOT_FOUND"
    assert response.json()["error"]["message"]


def test_read_csv_validates_and_converts_rows(tmp_path: Path) -> None:
    source = tmp_path / "sample.csv"
    source.write_text("name,count\n알파,3\n베타,5\n", encoding="utf-8")

    rows = read_csv(source, SampleRow)

    assert rows == [SampleRow(name="알파", count=3), SampleRow(name="베타", count=5)]


def test_read_csv_reports_file_and_line_of_a_bad_row(tmp_path: Path) -> None:
    source = tmp_path / "sample.csv"
    source.write_text("name,count\n알파,3\n베타,many\n", encoding="utf-8")

    with pytest.raises(DataFileError, match=r"sample\.csv 3행 count"):
        read_csv(source, SampleRow)


def test_read_csv_reports_a_missing_file(tmp_path: Path) -> None:
    with pytest.raises(DataFileError, match="데이터 파일이 없습니다: missing.csv"):
        read_csv(tmp_path / "missing.csv", SampleRow)
