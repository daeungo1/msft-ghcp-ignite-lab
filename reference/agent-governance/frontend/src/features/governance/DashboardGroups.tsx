import {
  DataTable,
  QueryValue,
  SeverityBadge,
  Timeseries,
  TopList,
  Widget,
  WidgetGroup,
  formatCompact,
  formatInteger,
  formatPercent,
  formatUsd,
} from '../../shared/ui';
import type { DataTableColumn, WidgetState } from '../../shared/ui';
import {
  APPROVAL_LABELS,
  PERMISSION_LABELS,
  RISK_LABELS,
  RISK_SEVERITY,
  RISK_SORT,
  TIER_LABELS,
  breachSummary,
  budgetDetail,
  riskCounts,
  tokenSeries,
} from './model';
import type { AgentAccess, Dashboard, ModelOption } from './model';

export interface GroupProps {
  data: Dashboard | undefined;
  /** "loading" until the first response arrives; widgets keep their place meanwhile. */
  state: WidgetState;
}

const usd = (value: number) => formatUsd(value);
const rate = (value: number) => formatPercent(value, 2);
const numberOf = (values: ReadonlyArray<number | null>) => values.filter((value): value is number => value !== null);

/** 01 · Overview: the five headline figures with their change against the previous period. */
export function OverviewGroup({ data, state }: GroupProps) {
  const current = data?.summary?.current;
  const previous = data?.summary?.previous;
  const daily = data?.daily ?? [];
  const limits = data?.thresholds;
  return (
    <WidgetGroup kicker="01 · OVERVIEW" title="한눈에 보기" summary="선택한 기간의 핵심 지표와 직전 같은 길이 기간 대비 변화">
      <QueryValue
        title="총 토큰"
        span={3}
        state={state}
        value={current?.totalTokens}
        previous={previous?.totalTokens}
        format={(value) => formatCompact(value)}
        trend={daily.map((day) => day.totalTokens)}
        info="입력 토큰과 출력 토큰의 합입니다."
      />
      <QueryValue
        title="총 비용"
        span={3}
        state={state}
        value={current?.costUsd}
        previous={previous?.costUsd}
        format={usd}
        goodDirection="down"
        trend={daily.map((day) => day.costUsd)}
        info="model별 단가로 계산한 비용입니다(가상 데이터)."
      />
      <QueryValue
        title="일평균 활성 사용자"
        span={2}
        state={state}
        value={current?.avgDailyActiveUsers}
        previous={previous?.avgDailyActiveUsers}
        format={(value) => formatInteger(value)}
        goodDirection="up"
        trend={numberOf(daily.map((day) => day.activeUsers))}
      />
      <QueryValue
        title="오류율"
        span={2}
        state={state}
        value={current?.errorRate}
        previous={previous?.errorRate}
        format={rate}
        goodDirection="down"
        thresholds={limits ? { warn: limits.errorRate * 0.8, alert: limits.errorRate } : undefined}
        trend={numberOf(daily.map((day) => day.errorRate))}
        info="오류 요청 수 ÷ 전체 요청 수. 기준치 2%."
      />
      <QueryValue
        title="Throttling 비율"
        span={2}
        state={state}
        value={current?.throttleRate}
        previous={previous?.throttleRate}
        format={rate}
        goodDirection="down"
        thresholds={limits ? { warn: limits.throttleRate * 0.8, alert: limits.throttleRate } : undefined}
        trend={numberOf(daily.map((day) => day.throttleRate))}
        info="quota 초과로 거절된 요청 수 ÷ 전체 요청 수. 기준치 5%."
      />
    </WidgetGroup>
  );
}

/** 02 · Usage: which models carry the load, and how many people use agents. */
export function UsageGroup({ data, state, models, colors }: GroupProps & { models: ReadonlyArray<ModelOption>; colors: Map<string, number> }) {
  const daily = data?.daily ?? [];
  const dates = daily.map((day) => day.date);
  return (
    <WidgetGroup kicker="02 · USAGE" title="사용량" summary="어떤 model이 얼마나 쓰이고, 하루에 몇 명이 쓰는가">
      <Widget
        title="일별 토큰 사용량"
        subtitle="tokens · model별 누적"
        span={8}
        state={state}
        info="막대 하나가 하루입니다. 색은 model이며 모든 widget에서 같습니다."
      >
        <Timeseries
          label="일별 토큰 사용량 (model별)"
          x={dates}
          series={tokenSeries(daily, models, colors)}
          kind="stacked-bars"
          format={(value) => formatCompact(value)}
          legendValue="sum"
        />
      </Widget>
      <Widget title="일별 활성 사용자" subtitle="users · 선택 부서 합계" span={4} state={state}>
        <Timeseries
          label="일별 활성 사용자"
          x={dates}
          series={[{ id: 'active-users', label: '활성 사용자', values: daily.map((day) => day.activeUsers), color: 5 }]}
          kind="area"
          format={(value) => formatCompact(value)}
          legendValue="avg"
        />
      </Widget>
    </WidgetGroup>
  );
}

/** 03 · Cost: model cost against token share, department cost against the period budget. */
export function CostGroup({ data, state, colors }: GroupProps & { colors: Map<string, number> }) {
  const days = data?.period?.days ?? 30;
  return (
    <WidgetGroup kicker="03 · COST" title="비용" summary="같은 일을 누가 더 싸게 하는가, 어느 부서가 예산을 넘는가">
      <Widget
        title="Model별 비용"
        subtitle="USD · 토큰 비중 대비 비용 비중"
        span={6}
        state={state}
        info="토큰 비중보다 비용 비중이 작은 model이 같은 일을 더 싸게 처리합니다."
      >
        <TopList
          label="Model별 비용"
          format={usd}
          items={(data?.models ?? []).map((model) => ({
            id: model.id,
            label: model.name,
            value: model.costUsd,
            color: colors.get(model.id),
            detail: `${TIER_LABELS[model.tier]} · 토큰 ${formatPercent(model.tokenShare, 0)} · 비용 ${formatPercent(model.costShare, 0)} · ${formatCompact(model.tokens)} tokens`,
          }))}
        />
      </Widget>
      <Widget
        title="부서별 비용과 예산"
        subtitle={`USD · 예산은 월 예산을 ${days}일로 환산`}
        span={6}
        state={state}
        info="세로선이 기간 예산입니다. 90% 초과는 주의, 100% 초과는 위험."
      >
        <TopList
          label="부서별 비용과 예산"
          format={usd}
          items={(data?.departments ?? []).map((department) => ({
            id: department.id,
            label: department.name,
            value: department.costUsd,
            target: department.budgetUsd,
            severity: department.status,
            detail: budgetDetail(department),
          }))}
        />
      </Widget>
    </WidgetGroup>
  );
}

/** 04 · Reliability: daily error and throttling rates against their limits. */
export function ReliabilityGroup({ data, state }: GroupProps) {
  const daily = data?.daily ?? [];
  const dates = daily.map((day) => day.date);
  const limits = data?.thresholds;
  const errorLimit = limits?.errorRate ?? 0.02;
  const throttleLimit = limits?.throttleRate ?? 0.05;
  return (
    <WidgetGroup kicker="04 · RELIABILITY" title="안정성" summary="기준치를 넘은 날은 점으로 표시되고 아래에 날짜가 적힙니다">
      <Widget title="일별 오류율" subtitle={`% of requests · 기준 ${formatPercent(errorLimit, 0)}`} span={6} state={state}>
        <Timeseries
          label="일별 오류율"
          x={dates}
          series={[{ id: 'error-rate', label: '오류율', values: daily.map((day) => day.errorRate), color: 1 }]}
          format={(value) => formatPercent(value, 1)}
          thresholds={[{ value: errorLimit, label: `기준 ${formatPercent(errorLimit, 0)}`, severity: 'alert' }]}
          legendValue="max"
        />
        <p className="gov-breaches">{breachSummary(daily, 'errorBreached')}</p>
      </Widget>
      <Widget title="일별 throttling 비율" subtitle={`% of requests · 기준 ${formatPercent(throttleLimit, 0)}`} span={6} state={state}>
        <Timeseries
          label="일별 throttling 비율"
          x={dates}
          series={[{ id: 'throttle-rate', label: 'Throttling', values: daily.map((day) => day.throttleRate), color: 4 }]}
          format={(value) => formatPercent(value, 1)}
          thresholds={[{ value: throttleLimit, label: `기준 ${formatPercent(throttleLimit, 0)}`, severity: 'alert' }]}
          legendValue="max"
        />
        <p className="gov-breaches">{breachSummary(daily, 'throttleBreached')}</p>
      </Widget>
    </WidgetGroup>
  );
}

const AGENT_COLUMNS: ReadonlyArray<DataTableColumn<AgentAccess>> = [
  {
    key: 'risk',
    header: '위험',
    sortValue: (agent) => RISK_SORT[agent.risk],
    render: (agent) => (
      <span className="gov-risk">
        <SeverityBadge severity={RISK_SEVERITY[agent.risk]}>{RISK_LABELS[agent.risk]}</SeverityBadge>
        {agent.riskReasons.length > 0 ? <span className="gov-risk__reasons">{agent.riskReasons.join(' · ')}</span> : null}
      </span>
    ),
  },
  {
    key: 'agent',
    header: 'Agent',
    sortValue: (agent) => agent.name,
    render: (agent) => (
      <span className="gov-agent">
        <span className="gov-agent__name">{agent.name}</span>
        <span className="ct-meta">
          {agent.id} · {agent.owner}
        </span>
      </span>
    ),
  },
  { key: 'department', header: '부서', sortValue: (agent) => agent.departmentName, render: (agent) => agent.departmentName },
  {
    key: 'permission',
    header: '권한',
    sortValue: (agent) => agent.permissionLevel,
    render: (agent) => (
      <span className="gov-agent">
        <span>{PERMISSION_LABELS[agent.permissionLevel]}</span>
        <span className="ct-meta">{agent.scopes.join(', ')}</span>
      </span>
    ),
  },
  { key: 'approval', header: '승인 상태', sortValue: (agent) => agent.approvalStatus, render: (agent) => APPROVAL_LABELS[agent.approvalStatus] },
  {
    key: 'review',
    header: '마지막 검토',
    align: 'end',
    sortValue: (agent) => agent.daysSinceReview,
    render: (agent) => `${agent.lastReviewed} · ${agent.daysSinceReview}일`,
  },
  { key: 'tokens', header: '기간 토큰', align: 'end', sortValue: (agent) => agent.tokens, render: (agent) => formatCompact(agent.tokens) },
];

/** 05 · Access: every agent's permission, risky ones first with the reason. */
export function AccessGroup({ data, state }: GroupProps) {
  const agents = data?.agents ?? [];
  const counts = riskCounts(agents);
  return (
    <WidgetGroup kicker="05 · ACCESS" title="권한" summary="승인되지 않은 admin 권한, 회수 후 사용, 오래 검토하지 않은 권한이 맨 위에 옵니다">
      <Widget
        title="Agent 권한 목록"
        subtitle={`${agents.length} agents · 위험 ${counts.high} · 주의 ${counts.medium}`}
        span={12}
        state={state}
      >
        <DataTable
          caption="Agent 권한 목록 (위험한 항목 먼저)"
          columns={AGENT_COLUMNS}
          rows={agents}
          rowKey={(agent) => agent.id}
          rowSeverity={(agent) => RISK_SEVERITY[agent.risk]}
          maxHeight={460}
          empty="이 부서에 등록된 agent가 없습니다."
        />
      </Widget>
    </WidgetGroup>
  );
}
