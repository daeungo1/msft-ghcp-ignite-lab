import { Card, StatusMessage } from '../../shared/ui';
import { NoticeForm } from './NoticeForm';
import { NoticeList } from './NoticeList';
import { useNotices } from './useNotices';
import './notices.css';

export function NoticeBoard() {
  const { state, add } = useNotices();

  return (
    <>
      <Card title="새 공지">
        <NoticeForm onSubmit={add} />
      </Card>
      <Card title="공지 목록">
        {state.kind === 'loading' ? (
          <StatusMessage kind="loading">공지를 불러오는 중…</StatusMessage>
        ) : state.kind === 'error' ? (
          <StatusMessage kind="error">{state.message}</StatusMessage>
        ) : state.notices.length === 0 ? (
          <StatusMessage kind="empty">아직 등록된 공지가 없습니다. 첫 공지를 올려 보세요.</StatusMessage>
        ) : (
          <NoticeList notices={state.notices} />
        )}
      </Card>
    </>
  );
}
