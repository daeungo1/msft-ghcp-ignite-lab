---
description: 'Contoso FastAPI backend 규칙: domain 구조, error envelope, SQLAlchemy 2, pytest'
applyTo: 'backend/**/*.py'
---

# Backend 규칙

## 구조

* 기능은 `backend/app/<domain>/`의 `models.py`, `schemas.py`, `repository.py`,
  `service.py`, `routes.py`로 나눕니다.
* `routes.py`는 HTTP 변환만 합니다. 업무 규칙과 입력 검증은 `service.py`에 둡니다.
* DB 접근은 `repository.py`만 합니다. `Session`은 `Depends(get_session)`으로 받습니다.
* 새 router는 `backend/app/main.py`의 `create_app()`에서 `include_router`로 연결합니다.

## 오류

* 모든 오류 응답은 `{"error": {"code": "...", "message": "..."}}`입니다.
* `fastapi.HTTPException`을 직접 던지지 않고 `app.errors`의 `InvalidInputError`,
  `NotFoundError`를 사용합니다.
* `message`는 사용자가 이해할 수 있는 한국어 문장으로 씁니다.

## SQLAlchemy 2

* Model은 `Mapped[...]`와 `mapped_column`을 사용합니다.
* 조회는 `session.scalars(select(...))`, SQL 문자열 조립은 금지합니다.

## 테스트

* `backend/tests/test_<domain>.py`에 수용 기준마다 하나 이상 작성합니다.
* `client` fixture(`tests/conftest.py`)를 사용합니다. 테스트마다 별도 SQLite 파일이 생깁니다.
* 테스트 이름에 수용 기준을 담습니다. 예: `test_invalid_title_is_rejected_with_reason`.
