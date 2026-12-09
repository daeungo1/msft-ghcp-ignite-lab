import { NoticeBoard } from '../features/notices/NoticeBoard';
import { AppShell } from '../shared/ui';

export function App() {
  return (
    <AppShell appName="Team Notice" description="팀 공지를 등록하고 최신순으로 함께 봅니다.">
      <NoticeBoard />
    </AppShell>
  );
}
