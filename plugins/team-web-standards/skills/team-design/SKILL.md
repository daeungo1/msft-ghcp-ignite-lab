---
name: team-design
description: 'Contoso enterprise web design pattern: 운영 dashboard 규칙(D1–D8, Datadog 원칙 기반), overview-first 화면 골격, 12-column grid, typography, color와 상태·기준선, dark mode, motion, widget 선택, Contoso Blueprint 시각 언어, design review checklist. USE FOR: 새 화면이나 dashboard 설계, plan의 UI 설계 결정, layout·widget·시각화 pattern 선택, 화면 완성도와 일관성 개선. DO NOT USE FOR: component props와 사용 규칙(team-ui), 기술 스택 선택(team-starter), 적합도 점수(team-check).'
license: MIT
compatibility: 'Requires a project created from the team-starter golden path (Contoso UI kit and design tokens).'
metadata:
  author: Contoso Web Platform Team (sample)
  version: 1.0.0
---

# team-design — Contoso Enterprise Design Patterns

화면을 "돌아가는 화면"에서 **팀이 자신 있게 내놓는 화면**으로 만드는 설계 기준입니다.
`team-ui`가 부품(component)의 규칙이라면, 이 skill은 부품을 어떤 골격과 순서로
배치하고, 무엇을 먼저 보여 주고, 숫자와 상태를 어떻게 읽히게 할지 정하는 **page-level 규칙**입니다.
경로는 모두 이 SKILL.md가 있는 폴더 기준입니다.

| 참고 | 내용 |
|---|---|
| [references/dashboard-patterns.md](references/dashboard-patterns.md) | **운영 dashboard 규칙 D1–D8** (layout, template bar, widget chrome, widget 선택, 색·기준선, 숫자 형식, 상태, anti-pattern)과 출처 |
| [references/pattern-catalog.md](references/pattern-catalog.md) | 화면 pattern 9종: 언제 쓰고, 언제 피하고, 어떻게 만드는가 |
| [references/review-checklist.md](references/review-checklist.md) | 완료 전 design review checklist |

## 1. 다섯 가지 원칙

1. **Overview first, zoom and filter, then details-on-demand** (Shneiderman).
   화면은 전체 요약 → 범위 좁히기 → 상세 순서로 읽힙니다. 상세부터 쏟아내지 않습니다.
2. **알려진 pattern에서 출발합니다.** 화면 구조를 새로 발명하지 않고
   [dashboard 규칙](references/dashboard-patterns.md)과 [pattern catalog](references/pattern-catalog.md)에서
   후보 2–3개를 비교해 결정표로 남깁니다.
3. **숫자에는 비교 기준이 있습니다.** 직전 기간, 기준치, 예산 중 하나 없이 숫자만 두지 않습니다.
4. **Progressive enhancement.** 시각화와 motion이 없어도 내용은 읽히고 기능은 동작합니다.
   차트는 같은 내용의 text(범례 요약값, 기준 초과 날짜 문장, 데이터 표) 위에 얹습니다.
5. **모든 사람이 씁니다.** WCAG 2.2 AA, keyboard만으로 조작, 색만으로 의미를 전하지 않기,
   `prefers-reduced-motion`, light/dark를 처음부터 함께 설계합니다.

## 2. 진행 절차

| 단계 | 할 일 | 산출물 |
|---|---|---|
| 질문 | "이 화면에서 사용자가 가장 먼저 알아야 하는 것은?"을 한 문장으로 씁니다 | plan.md의 UI Design |
| 유형 | 지표를 비교하고 추세를 보는 화면이면 **dashboard**(4번), 입력과 목록이면 workspace(3번) | anatomy 이름 |
| 골격 | dashboard는 group 표(group · widget · span · 답하는 질문), workspace는 anatomy | group 표 |
| Pattern | 후보 2–3개를 비교하고 채택 이유와 뺀 이유를 씁니다 | 결정표 |
| 색과 숫자 | entity 색, 상태 기준(주의·위험), 숫자 형식을 정합니다 | D5, D6 결정 |
| 상태 | loading, empty, error, no data 문구와 위치를 정합니다 | 상태 표 |
| 구현 | UI kit과 token으로 만듭니다. 새 부품은 `shared/ui` 형식을 따릅니다 | 코드 |
| 검토 | [review checklist](references/review-checklist.md)를 1440/1024/375px, light/dark에서 점검합니다 | 완료 보고 |

Plan의 결정표 예:

| 후보 | 판단 |
|---|---|
| **Operational Dashboard (TemplateBar + WidgetGroup + 12-col grid)** | 채택. 지표가 많고 서로 비교해야 하며, 기간과 부서 조건이 모든 widget에 적용된다 |
| Overview Band + Split Workspace | 입력 form이 없는 읽기 전용 화면이라 split이 필요 없다 |
| Bento Overview | 숫자 tile만으로는 추세와 기준 초과일을 보여 줄 수 없다 |

## 3. Workspace page anatomy

```text
AppShell            brand bar (h1 = app 이름), skip link, footer의 표준 badge와 title block
└─ PageHeader       overview band: kicker · h2 제목 · 한 줄 요약 · 주요 action · StatGroup
└─ Workspace        SplitLayout(aside = 입력/필터, main = 결과) 또는 catalog pattern
   └─ Card          영역 구분. h3 제목
      └─ Item       목록 항목. mono meta(번호 · 시각) · h4 제목 · 본문
└─ Details          details-on-demand: 펼침, drawer, dialog
```

| 화면 유형 | Anatomy |
|---|---|
| 입력 + 목록 (요청, 피드, 승인) | PageHeader + StatGroup → SplitLayout(aside 입력, main 목록) |
| 상세 문서 | PageHeader → 본문(최대 72ch) + 목차 aside |
| 계층 탐색 | PageHeader → Zoomable Hierarchy + 설명 시트 |
| 설명형 이야기 | PageHeader → Scrollytelling(sticky graphic + steps) |

## 4. Dashboard anatomy

```text
AppShell width="wide" environment="SAMPLE DATA"   (1600px, 환경 badge)
└─ TemplateBar        sticky. 기간 SegmentedControl · 범위 SelectField · meta(기간 · 비교 기간)
└─ WidgetGroup 01     OVERVIEW: QueryValue 4–6개 (span 2–3), 직전 기간 대비 ▲/▼, 기준치 상태
└─ WidgetGroup 02     추세: Timeseries (span ≥ 4, 보통 6–8) + 보조 widget
└─ WidgetGroup 03     비교: TopList (큰 순서, 예산·목표 marker)
└─ WidgetGroup 04     이상: Timeseries + 기준선 + 초과 점 + 초과 날짜 문장
└─ WidgetGroup 05     조치: DataTable (조치할 행이 맨 위, 행 severity, 이유)
```

| Dashboard 규칙 | 한 줄 | 자세히 |
|---|---|---|
| D1 Layout | 12-column grid, 모든 widget은 group 안에, overview → detail | [D1](references/dashboard-patterns.md#d1--layout-grid-group-읽는-순서) |
| D2 Template bar | 기간·범위는 page 위 한 곳에서, 모든 widget이 따름 | [D2](references/dashboard-patterns.md#d2--template-bar-전역-조건) |
| D3 Widget chrome | 제목은 문장형·단위 없음, 단위는 부제, info, 범례 요약값 | [D3](references/dashboard-patterns.md#d3--widget-chrome) |
| D4 Widget 선택 | 질문 → QueryValue / Timeseries / TopList / DataTable | [D4](references/dashboard-patterns.md#d4--widget-선택) |
| D5 색·기준선 | entity 색 고정, 상태는 색+모양+단어, 기준선과 초과 표시 | [D5](references/dashboard-patterns.md#d5--color-상태-기준선) |
| D6 숫자 | K/M/B, 통화, 비율, `MM/DD`, tabular-nums | [D6](references/dashboard-patterns.md#d6--숫자-형식) |
| D7 상태 | widget마다 loading/no data/error, 0 ≠ 데이터 없음 | [D7](references/dashboard-patterns.md#d7--상태) |
| D8 Anti-pattern | spaghetti, pie, 이중 축, 떠 있는 widget 금지 | [D8](references/dashboard-patterns.md#d8--anti-patterns) |

## 5. Contoso Blueprint 시각 언어

팀 화면을 한눈에 알아보게 하는 공통 표현입니다. 모두 `components.css`의 class로 제공됩니다.

| 요소 | Class / token | 규칙 |
|---|---|---|
| 모눈(grid) | `ct-blueprint` | overview band와 시각화 영역에만. 페이지 전체 배경에 깔지 않음 |
| Kicker | `ct-kicker`, `WidgetGroup kicker` | `01 · OVERVIEW`처럼 번호 · 영역. mono, 대문자, 제목 바로 위 |
| Group 머리 | `ct-group` | 왼쪽 4px brand 선 + kicker + h2 + 한 줄 요약 |
| 숫자 | `ct-figure` | 지표, 시각, 번호는 tabular-nums. KPI는 `--ct-font-size-figure` |
| Meta | `ct-meta` | 항목의 번호 · 시각 · 작성자. mono, muted |
| Title block | AppShell footer | app, 표준, design system 표기. 직접 만들지 않음 |
| 범주 색 | `--ct-color-cat-1`–`8` | entity 하나에 색 하나, 모든 widget에서 같음 |
| 상태 색 | `--ct-color-ok/warn/alert/nodata` (+ `-soft`) | 모양과 단어를 함께 (`SeverityBadge`) |
| Legend | `ct-legend` | 기호가 무엇인지 + 요약값. "클릭하세요" 같은 사용법 문구 금지 |

## 6. Layout

* 간격은 `--ct-space-1`(4px)–`--ct-space-7`(48px) 8px 리듬만 씁니다. widget 사이 `--ct-widget-gap`(12px).
* 콘텐츠 폭: workspace는 `--ct-content-width`(1120px), dashboard는 `--ct-content-width-wide`(1600px). 글 본문은 최대 72ch.
* Dashboard: 12-column `ct-grid`, `ct-span-2/3/4/6/8/12`. 1279px 이하에서 넓어지고 639px 이하에서 한 열.
* Workspace: 1024px 이상에서 `SplitLayout` 2열(aside sticky), 그 아래 1열(aside 먼저).
* 왼쪽 정렬이 기본. 숫자 열은 오른쪽 정렬과 tabular-nums.
* 버튼과 클릭 대상은 최소 40px 높이(target size 24px 이상).

## 7. Typography

| 단계 | Token | 쓰는 곳 |
|---|---|---|
| h1 | `--ct-font-size-xl` | AppShell app 이름 |
| h2 | `--ct-font-size-2xl` / group은 `--ct-font-size-lg` | PageHeader 제목 / WidgetGroup 제목 |
| h3 | `--ct-font-size-lg` / widget은 `--ct-font-size-sm` | Card 제목 / Widget 제목 |
| KPI 숫자 | `--ct-font-size-figure` | QueryValue |
| 본문 | `--ct-font-size-md` | 문단 |
| Meta, kicker, 부제, 축 | `--ct-font-size-xs`, `--ct-font-size-2xs` mono | 번호, 시각, 단위, 축 눈금 |

* 한 화면의 굵기는 regular와 bold 두 가지만 씁니다.
* 제목 단계를 건너뛰지 않습니다 (h2 다음 h4 금지).

## 8. Color와 theme

* 기능 CSS는 semantic token(`--ct-color-*`)만 씁니다. token만 쓰면 dark mode가 자동으로 맞습니다.
* 상태: `ok`, `warn`, `alert`, `nodata`(dashboard), `danger`, `success`, `warning`, `info`(form, 알림).
* 좋은 변화와 나쁜 변화는 지표의 방향(`goodDirection`)으로 정합니다. 비용 증가는 나쁨, 사용자 증가는 좋음.
* 대비: 본문 4.5:1, 큰 글자와 UI 경계·차트 선 3:1 이상. muted 글자를 본문 크기보다 작게 쓰지 않습니다.

## 9. Motion

| Token | 값 | 쓰는 곳 |
|---|---|---|
| `--ct-duration-fast` | 120ms | hover, focus, 눌림, crosshair |
| `--ct-duration-base` | 200ms | 펼침, 상태 전환 |
| `--ct-duration-slow` | 360ms | 새 항목 등장(`ct-reveal`), 화면 일부 전환 |
| `--ct-ease-standard` / `--ct-ease-emphasized` | cubic-bezier | 일반 / 등장 |

* 차트는 조건이 바뀔 때 다시 그리기만 하고 튀어나오는 animation을 넣지 않습니다.
* `prefers-reduced-motion: reduce`에서는 `components.css`가 움직임을 즉시 전환으로 바꿉니다.
* 하지 않는 것: scroll-jacking, 끝없이 도는 장식, 페이지 scroll과 겹치는 내부 scroll 영역(긴 표의 `maxHeight`는 예외).

## 10. 시각화

| 질문 | Widget |
|---|---|
| 지금 값과 변화 | `QueryValue` (+ sparkline) |
| 시간에 따른 변화 (비율, 연속값) | `Timeseries kind="line"` + 기준선 |
| 시간에 따른 양 (더할 수 있는 값) | `Timeseries kind="stacked-bars"` / `"area"` |
| 항목끼리 비교, 예산 대비 | `TopList` (+ `target`) |
| 조치 목록 | `DataTable` (+ `rowSeverity`) |
| 계층과 비중 | Zoomable Hierarchy (P6) |
| 단계와 흐름 | Metro/Flow map (P8) |

* 승인 package에 chart library가 없습니다. UI kit widget이 SVG로 그립니다.
  없는 차트가 필요하면 같은 형식(`shared/ui`)으로 만들거나 plan의 Open Questions에 남깁니다.
* `Timeseries`는 keyboard(←/→, Home, End)로 날짜를 옮기고, crosshair는 page의 모든 시계열에 함께 움직입니다.
* 모든 차트에는 같은 내용의 text가 있습니다: 범례 요약값, `데이터 표 보기`, 기준 초과 문장.

## 11. 상태 설계

| 상태 | 형태 | 문구 |
|---|---|---|
| Loading (첫 요청) | `Skeleton` / `Widget state="loading"` (자리를 미리 잡음) | 화면 문구 없음, `aria-label`만 |
| Loading (조건 변경) | 이전 값 유지 + template bar meta `업데이트 중` | - |
| No data (값 하나) | 차트 선 끊김, tooltip `데이터 없음` | 0으로 그리지 않음 |
| Empty (화면 전체) | `StatusMessage kind="empty"` | 무엇이 없는지 + 다음 행동 하나 |
| Error | `StatusMessage kind="error"` + `다시 시도` | 무엇이 실패했는지 + 복구 방법 |
| Success | 결과가 화면에 바로 보이게 (새 항목 `ct-reveal`) | 별도 알림이 필요하면 `aria-live="polite"`로 짧게 |

문구는 사용자의 말로 씁니다. HTTP status, exception 이름, 코드 값을 노출하지 않습니다.

## 12. Anti-patterns

* 사용법 안내 문구("누르면 펼쳐집니다"). 생김새와 hover/focus 상태로 알 수 있게 합니다.
* 비교 기준 없는 숫자, 단위 없는 숫자, 제목에 들어간 단위.
* Spaghetti 선 그래프(시리즈 10개 이상), pie·donut, 비율을 쌓은 그래프, 이중 y축.
* Group 없이 떠 있는 widget, 모든 영역에 테두리와 그림자를 둔 카드 남용.
* 색만으로 상태 표시, 모든 widget이 빨간 화면(강조 색은 10% 이하).
* placeholder를 label 대신 쓰기, 회색 저대비 본문.
* hex, `rgb()`를 기능 코드에 직접 쓰기, 임의 font와 임의 간격.

## 13. 완료 기준

1. plan.md에 질문 한 문장, anatomy 또는 group 표, pattern 결정표, 색·숫자 결정, 상태 표가 있습니다.
2. [review checklist](references/review-checklist.md)를 모두 통과합니다.
3. 1440px, 1024px, 375px와 light/dark, reduced motion에서 확인했습니다.
4. `/team-check` 12/12.
