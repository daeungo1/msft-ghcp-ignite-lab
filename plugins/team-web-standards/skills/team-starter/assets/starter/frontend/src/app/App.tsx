import { AppShell, Card } from '../shared/ui';

export function App() {
  return (
    <AppShell appName="__APP_NAME__" description="Contoso golden path로 생성한 앱입니다.">
      <Card title="시작하기">
        <p>
          기능은 <code>src/features/&lt;feature&gt;/</code> 아래에 만들고 이 화면에서 조립합니다.
        </p>
      </Card>
    </AppShell>
  );
}
