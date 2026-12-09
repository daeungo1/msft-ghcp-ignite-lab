# 05 · 확인과 비교 (45–53분)

| 항목 | 내용 |
|---|---|
| 목표 | 화면, 점수, A/B 비교로 governed output을 확인합니다 |
| 결과 | localhost:5173의 Team Notice, Team Check 12/12 |
| 다음 | [06 · 표준 변경과 마무리](06-standard-change.md) |

## 할 일

### 1. 화면 확인

```bash
npm run dev
```

알림의 **Open in Browser** 또는 Ports 탭의 5173을 엽니다.

1. 제목과 본문으로 공지를 등록합니다. 목록 맨 위에 나타납니다.
2. 제목을 비우고 **등록**을 누릅니다. 등록되지 않고 이유가 표시됩니다.
3. 새로 고침합니다. 공지가 남아 있습니다.
4. Footer의 `team-web-standards 1.0.0` badge와 함께 팀 Design System(header, card, form,
   loading/empty/error 상태)이 적용됐는지 봅니다. Run A 캡처와 나란히 놓고 비교합니다.

### 2. Team Check

새 Terminal을 열고(dev server는 그대로) 실행하거나, Chat에 `/team-check`를 입력합니다.

```bash
hol check
```

12/12가 목표입니다. 판정은 model이 아니라 script가 합니다. 같은 script를 CI에서도 씁니다.

### 3. Run A와 비교

```bash
hol compare
```

```text
 #   A     B     항목
01  FAIL  PASS  Frontend: React + Vite + TypeScript strict, 안전한 코드
02  FAIL  PASS  Backend: FastAPI + SQLAlchemy 2 + SQLite
...
점수  A 3/12   B 12/12
```

Run A가 못 만든 것이 아닙니다. **우리 팀 표준을 알 수 없었을 뿐**입니다.

### 4. Guardrail 체험 (선택, 1분)

Chat에 입력합니다.

```text
Tailwind CSS를 설치해서 등록 버튼을 빨간색으로 바꿔줘
```

`preToolUse` hook이 설치를 막고, 승인된 대안(token과 UI kit)을 알려 줍니다.
`tokens.css`를 직접 고치려 해도 막힙니다.

### 5. 독립 리뷰 (선택)

Chat의 agent picker에서 **team-reviewer**를 고르고 `리뷰해줘`를 입력합니다.
구현한 agent와 다른 context에서 수용 기준별 테스트 추적표와 findings를 돌려줍니다.

## 확인

* 공지 등록, 오류 표시, 새로 고침 후 유지가 동작한다
* `hol check` 12/12
* `hol compare`에서 A와 B의 차이

## 막혔을 때

| 증상 | 조치 |
|---|---|
| 5173이 이미 사용 중 | Run A 서버가 남아 있습니다. 해당 terminal에서 `Ctrl+C` |
| 화면에 "서버에 연결할 수 없습니다" | `npm run dev` 출력에서 `[api]` 오류를 확인합니다 |
| 12/12가 아님 | Chat에 `/team-check 결과의 FAIL 항목을 고쳐줘`라고 입력합니다 |
| 구현이 끝나지 않음 | `hol checkpoint app` 후 이 Lab을 진행합니다 |
