# Design review checklist

완료 보고 전에 모든 항목을 확인합니다. 확인할 수 없는 항목은 이유와 함께 보고합니다.

## 구조

- [ ] 화면의 첫 영역이 overview(PageHeader: kicker, 제목, 한 줄 요약, 필요한 지표)다
- [ ] plan.md에 질문 한 문장, anatomy, pattern 결정표(후보 2–3개), 상태 표가 있다
- [ ] 제목 단계가 h1(AppShell) → h2(PageHeader) → h3(Card) → h4(항목) 순서이고 건너뛰지 않는다
- [ ] 상세 정보는 필요할 때 연다(details-on-demand). 첫 화면에 모든 것을 쏟지 않는다

## 시각 언어

- [ ] 색, 간격, radius, font, shadow, 시간 값이 모두 `var(--ct-*)` token이다
- [ ] 모눈(`ct-blueprint`)은 overview band와 시각화에만 있다
- [ ] kicker는 `번호 · 영역` 형식이고, 번호·시각·지표는 tabular-nums다
- [ ] Card는 영역 구분에만 쓰고 항목마다 그림자를 주지 않는다
- [ ] 한 화면의 font 굵기는 두 가지다

## 상태

- [ ] Loading은 `Skeleton`으로 자리를 잡아 layout이 흔들리지 않는다
- [ ] Empty는 무엇이 없는지와 다음 행동 하나를 말한다
- [ ] Error는 무엇이 실패했는지와 복구 방법을 말한다. 기술 용어, status code를 노출하지 않는다
- [ ] 입력 오류는 해당 field 아래에 보이고 `aria-invalid`가 켜진다
- [ ] 성공 결과가 화면에 바로 보인다 (새 항목 `ct-reveal`)

## 반응형과 theme

- [ ] 360px: 가로 scroll이 없고 한 열이다
- [ ] 768px: 읽기 폭이 72ch를 넘지 않는다
- [ ] 1280px: SplitLayout이 2열이고 aside가 sticky다
- [ ] Light와 dark 모두에서 본문 4.5:1, UI 경계 3:1 대비를 지킨다
- [ ] 색만으로 의미를 전하지 않는다 (글자 또는 기호를 함께)

## Motion

- [ ] 움직임은 hover/focus, 펼침, 새 항목 등장에만 있고 400ms를 넘지 않는다
- [ ] `prefers-reduced-motion: reduce`에서 즉시 전환된다
- [ ] Scroll을 가로채거나 내부 scroll 영역을 만들지 않았다

## 접근성

- [ ] Keyboard만으로 모든 기능을 쓸 수 있고 focus 표시가 보인다
- [ ] 모든 입력에 label이 있고 placeholder를 label 대신 쓰지 않았다
- [ ] 클릭 대상은 24px 이상, 버튼은 40px 높이다
- [ ] 시각화에는 같은 내용의 text가 있고, 장식 SVG는 `aria-hidden`이다
- [ ] 화면 안에 "누르면 펼쳐집니다" 같은 사용법 문구가 없다
