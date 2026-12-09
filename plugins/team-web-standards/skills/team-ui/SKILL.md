---
name: team-ui
description: 'Contoso UI kit, design token, UI 상태, 접근성 규칙. USE FOR: frontend/src의 화면, form, 목록, 스타일 작성이나 수정. DO NOT USE FOR: backend 코드, 기술 스택 선택(team-starter).'
license: MIT
compatibility: 'Requires a project created from the team-starter golden path.'
metadata:
  author: Contoso Web Platform Team (sample)
  version: 1.0.0
---

# team-ui — Contoso UI kit과 design token

모든 화면이 같은 Design System 품질을 갖도록 하는 부품 규칙입니다. 컴포넌트는
`frontend/src/shared/ui`에서 import합니다. 화면 골격과 pattern 선택은 `team-design`
skill을 따릅니다.

## 화면 구성

```tsx
import { AppShell, Card, PageHeader, SplitLayout, Stat, StatGroup } from '../shared/ui';

export function App() {
  return (
    <AppShell appName="Team Notice" description="팀 공지를 등록하고 최신순으로 봅니다.">
      <PageHeader
        kicker="01 · TEAM BOARD"
        title="팀 공지"
        summary="팀 구성원이 올린 공지를 최신순으로 봅니다."
        aside={
          <StatGroup label="공지 현황">
            <Stat label="전체 공지" value={total} />
            <Stat label="오늘 등록" value={today} />
          </StatGroup>
        }
      />
      <SplitLayout aside={<Card title="새 공지">{/* form */}</Card>}>
        <Card title="공지 목록">{/* list */}</Card>
      </SplitLayout>
    </AppShell>
  );
}
```

* header, footer, 표준 badge, title block은 `AppShell`이 그립니다. 별도 header/footer를 만들지 않습니다.
* 첫 영역은 `PageHeader`(overview band), 그다음 workspace, 상세는 필요할 때 엽니다.
* 영역은 `Card`로 나누고 제목은 `title` prop을 씁니다.

## UI kit

| Component | 사용 규칙 |
|---|---|
| `PageHeader` | 화면 첫 영역. `kicker`(`01 · AREA`), `title`, `summary`, `actions`, `aside`(지표) |
| `StatGroup`, `Stat` | 핵심 지표 2–4개. 모르는 값은 `—`. `<dl>`이라 "label: 값"으로 읽힘 |
| `SplitLayout` | `aside`(입력·필터) + `children`(결과). 1024px 이상 2열, aside sticky |
| `Card` | 영역 구분. 항목마다 쓰지 않음 |
| `TextField`, `TextAreaField`, `SelectField` | 모든 입력. `label` 필수, 오류는 `error` prop, 안내는 `hint` prop |
| `Button` | 모든 클릭 동작. 제출은 `type="submit"`. `div onClick` 금지 |
| `Skeleton` | Loading 자리 잡기. `label`은 화면 낭독기용 |
| `StatusMessage` | `kind="empty"`, `"error"`, `"success"` 상태 표시 (loading도 가능) |
| `Tag` | 짧은 분류 label |

| Class | 쓰는 곳 |
|---|---|
| `ct-kicker`, `ct-meta`, `ct-figure` | 영역 표시, 항목의 번호·시각, 숫자 |
| `ct-reveal` | 방금 추가된 항목 하나 |
| `ct-blueprint`, `ct-legend` | 시각화 영역의 모눈, 기호 설명 |

## 상태 3종

데이터를 불러오는 화면은 항상 세 상태를 표시합니다.

```tsx
if (state.kind === 'loading') return <Skeleton label="공지를 불러오는 중" />;
if (state.kind === 'error') return <StatusMessage kind="error">{state.message}</StatusMessage>;
if (items.length === 0) return <StatusMessage kind="empty">아직 공지가 없습니다.</StatusMessage>;
```

API 오류는 `ApiError.message`(서버의 `error.message`)를 그대로 보여 줍니다.
입력 오류는 해당 field의 `error` prop으로 보여 주고 제출하지 않습니다.

## Design token

* 색, 간격, radius, font는 `var(--ct-*)`만 사용합니다. hex, `rgb()`, `hsl()` 값을 직접 쓰지 않습니다.
* 기능 전용 스타일은 `frontend/src/features/<domain>/<domain>.css`에 token으로 작성합니다.
* `tokens.css`, `components.css`, `standard.ts`는 팀 소유 파일입니다. 수정하지 않습니다.
  새 token이 필요하면 plan의 Open questions에 남기고 plugin 저장소에 요청합니다.

자주 쓰는 token: `--ct-color-brand`, `--ct-color-text-muted`, `--ct-color-border`,
`--ct-space-2`~`--ct-space-6`, `--ct-radius-md`, `--ct-font-size-sm`.

## 접근성과 안전

* 날짜는 `<time dateTime="...">`으로 표시합니다.
* 목록은 `<ul>`/`<li>`, 제목 계층은 `h1`(AppShell) → `h2`(PageHeader) → `h3`(Card) → `h4`(항목).
* 사용자 입력은 text로만 렌더링합니다. `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `any` 금지.
