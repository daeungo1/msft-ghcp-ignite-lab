import { GovernanceDashboard } from '../features/governance/GovernanceDashboard';
import { AppShell } from '../shared/ui';

export function App() {
  return (
    <AppShell
      appName="Agent Governance"
      description="사내 AI agent의 사용량, 비용, 안정성, 권한을 한 화면에서 봅니다."
      environment="SAMPLE DATA"
      width="wide"
    >
      <GovernanceDashboard />
    </AppShell>
  );
}
