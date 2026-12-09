import { Button, DashboardCursorProvider, SegmentedControl, SelectField, StatusMessage, TemplateBar } from '../../shared/ui';
import type { WidgetState } from '../../shared/ui';
import { AccessGroup, CostGroup, OverviewGroup, ReliabilityGroup, UsageGroup } from './DashboardGroups';
import { ALL_DEPARTMENTS, PERIOD_OPTIONS, hasUsage, modelColors } from './model';
import { useGovernanceDashboard } from './useGovernanceDashboard';
import './governance.css';

/** Agent Governance Dashboard: template bar, then overview → usage → cost → reliability → access. */
export function GovernanceDashboard() {
  const { query, filters, state, setDays, setDepartment, retry } = useGovernanceDashboard();
  const data = state.status === 'error' ? undefined : state.data;
  const widgetState: WidgetState = data ? 'ready' : 'loading';
  const models = filters?.models ?? data?.models ?? [];
  const colors = modelColors(models);
  const departmentOptions = [
    { value: ALL_DEPARTMENTS, label: '전체 부서' },
    ...(filters?.departments ?? []).map((department) => ({ value: department.id, label: department.name })),
  ];
  const period = data?.period;
  const meta = period
    ? `${period.start} – ${period.end} · 비교 ${period.previousStart} – ${period.previousEnd}${state.status === 'loading' ? ' · 업데이트 중' : ''}`
    : state.status === 'loading'
      ? '불러오는 중'
      : undefined;

  return (
    <DashboardCursorProvider>
      <TemplateBar meta={meta}>
        <SegmentedControl label="기간" options={PERIOD_OPTIONS} value={query.days} onChange={setDays} />
        <SelectField
          label="부서"
          options={departmentOptions}
          value={query.department}
          onChange={(event) => setDepartment(event.target.value)}
        />
      </TemplateBar>

      {state.status === 'error' ? (
        <div className="gov-error">
          <StatusMessage kind="error">{state.message}</StatusMessage>
          <Button variant="secondary" onClick={retry}>
            다시 시도
          </Button>
        </div>
      ) : data && !hasUsage(data) ? (
        <StatusMessage kind="empty">선택한 기간과 부서에 사용 데이터가 없습니다. 기간이나 부서를 바꿔 보세요.</StatusMessage>
      ) : (
        <>
          <OverviewGroup data={data} state={widgetState} />
          <UsageGroup data={data} state={widgetState} models={models} colors={colors} />
          <CostGroup data={data} state={widgetState} colors={colors} />
          <ReliabilityGroup data={data} state={widgetState} />
          <AccessGroup data={data} state={widgetState} />
        </>
      )}
    </DashboardCursorProvider>
  );
}
