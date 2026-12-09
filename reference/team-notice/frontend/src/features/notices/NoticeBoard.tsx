import { Card, PageHeader, Skeleton, SplitLayout, Stat, StatGroup, StatusMessage } from '../../shared/ui';
import { formatDay, formatTime, summarize } from './model';
import { NoticeForm } from './NoticeForm';
import { NoticeList } from './NoticeList';
import { useNotices } from './useNotices';
import './notices.css';

/** Overview first (PageHeader + figures), then the workspace (form beside the feed). */
export function NoticeBoard() {
  const { state, add, lastAddedId } = useNotices();
  const summary = state.kind === 'ready' ? summarize(state.notices) : undefined;

  return (
    <>
      <PageHeader
        kicker="01 · TEAM BOARD"
        title="팀 공지"
        summary="팀 구성원이 올린 공지를 최신순으로 모아 봅니다."
        aside={
          <StatGroup label="공지 현황">
            <Stat label="전체 공지" value={summary ? summary.total : '—'} />
            <Stat label="오늘 등록" value={summary ? summary.today : '—'} />
            <Stat
              label="최근 등록"
              value={summary?.latestAt ? formatTime(summary.latestAt) : '—'}
              hint={summary?.latestAt ? formatDay(summary.latestAt) : undefined}
            />
          </StatGroup>
        }
      />
      <SplitLayout
        aside={
          <Card title="새 공지">
            <NoticeForm onSubmit={add} />
          </Card>
        }
      >
        <Card title="공지 목록">
          {state.kind === 'loading' ? (
            <Skeleton label="공지를 불러오는 중" />
          ) : state.kind === 'error' ? (
            <StatusMessage kind="error">{state.message}</StatusMessage>
          ) : state.notices.length === 0 ? (
            <StatusMessage kind="empty">아직 등록된 공지가 없습니다. 첫 공지를 올려 보세요.</StatusMessage>
          ) : (
            <NoticeList notices={state.notices} highlightId={lastAddedId} />
          )}
        </Card>
      </SplitLayout>
    </>
  );
}
