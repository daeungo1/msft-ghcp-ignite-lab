---
name: team-design
description: 'Contoso enterprise web design pattern: overview-first 화면 골격, layout grid, typography, color와 dark mode, motion, 시각화 pattern 선택, Contoso Blueprint 시각 언어, design review checklist. USE FOR: 새 화면이나 page 설계, plan의 UI 설계 결정, layout·시각화 pattern 선택, 화면 완성도와 일관성 개선. DO NOT USE FOR: component props와 사용 규칙(team-ui), 기술 스택 선택(team-starter), 적합도 점수(team-check).'
license: MIT
compatibility: 'Requires a project created from the team-starter golden path (Contoso UI kit and design tokens).'
metadata:
  author: Contoso Web Platform Team (sample)
  version: 1.0.0
---

# team-design — Contoso Enterprise Design Patterns

화면을 "돌아가는 화면"에서 **팀이 자신 있게 내놓는 화면**으로 만드는 설계 기준입니다.
`team-ui`가 부품(component)의 규칙이라면, 이 skill은 부품을 어떤 골격과 순서로
배치하고, 무엇을 먼저 보여 주고, 어떻게 움직이게 할지 정하는 **page-level 규칙**입니다.
경로는 모두 이 SKILL.md가 있는 폴더 기준입니다.

| 참고 | 내용 |
|---|---|
| [references/pattern-catalog.md](references/pattern-catalog.md) | 화면 pattern 8종: 언제 쓰고, 언제 피하고, 어떻게 만드는가 |
| [references/review-checklist.md](references/review-checklist.md) | 완료 전 design review checklist |

## 1. 다섯 가지 원칙

1. **Overview first, zoom and filter, then details-on-demand** (Shneiderman).
   화면은 전체 요약 → 범위 좁히기 → 상세 순서로 읽힙니다. 상세부터 쏟아내지 않습니다.
2. **알려진 pattern에서 출발합니다.** 화면 구조를 새로 발명하지 않고
   [pattern catalog](references/pattern-catalog.md)의 후보 2–3개를 비교해 결정표로 남깁니다.
3. **효과는 내용을 돕는 만큼만.** 장식과 움직임이 내용보다 먼저 보이면 뺍니다.
4. **Progressive enhancement.** 시각화와 motion이 없어도 내용은 읽히고 기능은 동작합니다.
   시각화는 같은 내용을 담은 text(목록, 표) 위에 얹습니다.
5. **모든 사람이 씁니다.** WCAG 2.2 AA, keyboard만으로 조작, `prefers-reduced-motion`,
   light/dark를 처음부터 함께 설계합니다.

## 2. 진행 절차

| 단계 | 할 일 | 산출물 |
|---|---|---|
| 질문 | "이 화면에서 사용자가 가장 먼저 알아야 하는 것은?"을 한 문장으로 씁니다 | plan.md의 UI Design |
| 골격 | 아래 3번 표에서 page anatomy를 고릅니다 | anatomy 이름 |
| Pattern | catalog에서 후보 2–3개를 비교하고 채택 이유와 뺀 이유를 씁니다 | 결정표 |
| 상태 | loading, empty, error, success 문구와 위치를 정합니다 | 상태 표 |
| 구현 | UI kit과 token으로 만듭니다. 새 부품은 `shared/ui` 형식을 따릅니다 | 코드 |
| 검토 | [review checklist](references/review-checklist.md)를 360/768/1280px, light/dark에서 점검합니다 | 완료 보고 |

Plan의 결정표 예:

| 후보 | 판단 |
|---|---|
| **Overview Band + Split Workspace** | 채택. 공지 수와 최근 등록을 먼저 보여 주고, 입력과 목록을 한 화면에서 오간다 |
| Bento Overview | 지표가 2–3개뿐이라 tile이 비어 보인다 |
| Master-Detail | 공지 본문이 짧아 상세 화면을 따로 둘 이유가 없다 |

## 3. Contoso page anatomy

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
| 입력 + 목록 (공지, 요청, 피드) | PageHeader + StatGroup → SplitLayout(aside 입력, main 목록) |
| Dashboard | PageHeader → StatGroup → Bento grid → details-on-demand |
| 상세 문서 | PageHeader → 본문(최대 72ch) + 목차 aside |
| 계층 탐색 | PageHeader → Zoomable Hierarchy + 설명 시트 |
| 설명형 이야기 | PageHeader → Scrollytelling(sticky graphic + steps) |

## 4. Contoso Blueprint 시각 언어

팀 화면을 한눈에 알아보게 하는 공통 표현입니다. 모두 `components.css`의 class로 제공됩니다.

| 요소 | Class | 규칙 |
|---|---|---|
| 모눈(grid) | `ct-blueprint` | overview band와 시각화 영역에만. 페이지 전체 배경에 깔지 않음 |
| Kicker | `ct-kicker` | `01 · TEAM BOARD`처럼 번호 · 영역. mono, 대문자, 제목 바로 위 |
| 숫자 | `ct-figure` | 지표, 시각, 번호는 tabular-nums |
| Meta | `ct-meta` | 항목의 번호 · 시각 · 작성자. mono, muted |
| Title block | AppShell footer | app, 표준, design system 표기. 직접 만들지 않음 |
| 범주 색 | `--ct-color-cat-1`–`4` | 영역 하나에 색 하나. 같은 의미에는 같은 색. 색만으로 의미를 전하지 않음 |
| Legend | `ct-legend` | 기호가 무엇을 뜻하는지만 적음. "클릭하세요" 같은 사용법 문구 금지 |

## 5. Layout

* 간격은 `--ct-space-1`(4px)–`--ct-space-7`(48px) 8px 리듬만 씁니다. 영역 사이 `--ct-space-5` 이상.
* 콘텐츠 폭은 `--ct-content-width`, 글 본문은 최대 72ch.
* Breakpoint: 1024px 이상에서 `SplitLayout` 2열(aside `--ct-aside-width`, sticky), 그 아래 1열.
  1열에서는 DOM 순서대로 aside(입력)가 먼저 옵니다.
* 왼쪽 정렬이 기본. 숫자 열은 오른쪽 정렬과 tabular-nums.
* 버튼과 클릭 대상은 최소 40px 높이(target size 24px 이상).

## 6. Typography

| 단계 | Token | 쓰는 곳 |
|---|---|---|
| h1 | `--ct-font-size-xl` | AppShell app 이름 |
| h2 | `--ct-font-size-2xl` | PageHeader 제목 (화면에서 가장 큼) |
| h3 | `--ct-font-size-lg` | Card 제목 |
| h4 | `--ct-font-size-md` bold | 목록 항목 제목 |
| 본문 | `--ct-font-size-md` | 문단 |
| Meta, kicker | `--ct-font-size-xs` mono | 번호, 시각, 영역 표시 |

* 한 화면의 굵기는 regular와 bold 두 가지만 씁니다.
* 제목 단계를 건너뛰지 않습니다 (h2 다음 h4 금지).

## 7. Color와 theme

* 기능 CSS는 semantic token(`--ct-color-*`)만 씁니다. token만 쓰면 dark mode가 자동으로 맞습니다.
* 상태색: `danger`, `success`, `warning`, `info`와 각 `-soft` 배경.
* 대비: 본문 4.5:1, 큰 글자와 UI 경계 3:1 이상. muted 글자를 본문 크기보다 작게 쓰지 않습니다.

## 8. Motion

| Token | 값 | 쓰는 곳 |
|---|---|---|
| `--ct-duration-fast` | 120ms | hover, focus, 눌림 |
| `--ct-duration-base` | 200ms | 펼침, 상태 전환 |
| `--ct-duration-slow` | 360ms | 새 항목 등장(`ct-reveal`), 화면 일부 전환 |
| `--ct-ease-standard` / `--ct-ease-emphasized` | cubic-bezier | 일반 / 등장 |

* 새로 추가된 항목 하나에만 `ct-reveal`을 붙입니다. 목록 전체를 다시 움직이지 않습니다.
* 화면 전환이 필요하면 View Transitions API를 지원할 때만 씁니다 (`document.startViewTransition` 확인).
* `prefers-reduced-motion: reduce`에서는 `components.css`가 움직임을 즉시 전환으로 바꿉니다.
* 하지 않는 것: scroll-jacking, 끝없이 도는 장식, 페이지 scroll과 겹치는 내부 scroll 영역.

## 9. 시각화

| 질문 | Pattern |
|---|---|
| 항목끼리 비교 | 가로 막대 |
| 시간에 따른 변화 | 선, sparkline |
| 전체 중 구성 | 누적 막대 (pie 지양) |
| 계층과 비중 | Zoomable Hierarchy (sunburst, icicle) |
| 단계와 흐름 | Metro/Flow map |

* 승인 package에 chart library가 없습니다. 작은 시각화는 React로 SVG를 직접 그립니다.
  D3 같은 library가 꼭 필요하면 설치하지 말고 plan의 Open Questions에 남깁니다.
* 시각화는 같은 내용의 text(목록, 표) 옆에 둡니다. SVG에 같은 내용이 text로 있으면
  `aria-hidden="true"`, 아니면 `role="img"`와 `aria-label`.
* 누를 수 있는 도형은 `role="button"`, `tabindex="0"`, `aria-label`, Enter와 Space 처리.

## 10. 상태 설계

| 상태 | 형태 | 문구 |
|---|---|---|
| Loading | `Skeleton` (자리를 미리 잡아 layout shift 없음) | 화면에 보이는 문구 없음, `aria-label`만 |
| Empty | `StatusMessage kind="empty"` | 무엇이 없는지 + 다음 행동 하나 |
| Error | `StatusMessage kind="error"` | 무엇이 실패했는지 + 복구 방법 |
| Success | 결과가 화면에 바로 보이게 (새 항목 `ct-reveal`) | 별도 알림이 필요하면 `aria-live="polite"`로 짧게 |

문구는 사용자의 말로 씁니다. HTTP status, exception 이름, 코드 값을 노출하지 않습니다.

## 11. Anti-patterns

* 사용법 안내 문구("누르면 펼쳐집니다"). 생김새와 hover/focus 상태로 알 수 있게 합니다.
* 모든 영역에 테두리와 그림자를 둔 카드 남용. Card는 영역 구분이 필요할 때만.
* 장식 효과가 내용보다 먼저 보이는 첫 화면.
* placeholder를 label 대신 쓰기, 회색 저대비 본문.
* hex, `rgb()`를 기능 코드에 직접 쓰기, 임의 font와 임의 간격.
* 스크롤 위치에 따라 페이지 scroll을 가로채는 효과.

## 12. 완료 기준

1. plan.md에 질문 한 문장, anatomy, pattern 결정표, 상태 표가 있습니다.
2. [review checklist](references/review-checklist.md)를 모두 통과합니다.
3. 360px, 768px, 1280px와 light/dark, reduced motion에서 확인했습니다.
4. `/team-check` 12/12.
