import { formatDay, formatPercent, formatUsd } from '../../shared/ui';
import type { Severity, TimeseriesSeries } from '../../shared/ui';

/* API contract (backend/app/governance/schemas.py) */

export type Tier = 'premium' | 'standard' | 'economy';
export type Risk = 'high' | 'medium' | 'low';
export type Permission = 'read' | 'write' | 'admin';
export type Approval = 'approved' | 'pending' | 'revoked';

export interface Option {
  id: string;
  name: string;
}

export interface ModelOption extends Option {
  tier: Tier;
}

export interface Filters {
  departments: Option[];
  models: ModelOption[];
  periods: number[];
  dataStart: string | null;
  dataEnd: string | null;
}

export interface Period {
  days: number;
  start: string;
  end: string;
  previousStart: string;
  previousEnd: string;
}

export interface Totals {
  requests: number;
  totalTokens: number;
  costUsd: number;
  errorRate: number | null;
  throttleRate: number | null;
  avgDailyActiveUsers: number | null;
}

export interface Day {
  date: string;
  tokensByModel: Record<string, number>;
  totalTokens: number;
  costUsd: number;
  activeUsers: number | null;
  requests: number;
  errorRate: number | null;
  throttleRate: number | null;
  errorBreached: boolean;
  throttleBreached: boolean;
}

export interface ModelUsage {
  id: string;
  name: string;
  tier: Tier;
  requests: number;
  tokens: number;
  costUsd: number;
  tokenShare: number;
  costShare: number;
}

export interface DepartmentUsage {
  id: string;
  name: string;
  headcount: number;
  costUsd: number;
  budgetUsd: number;
  budgetRatio: number | null;
  status: 'ok' | 'warn' | 'alert';
  avgDailyActiveUsers: number | null;
}

export interface AgentAccess {
  id: string;
  name: string;
  departmentId: string;
  departmentName: string;
  owner: string;
  primaryModel: string;
  permissionLevel: Permission;
  scopes: string[];
  approvalStatus: Approval;
  lastReviewed: string;
  daysSinceReview: number;
  tokens: number;
  risk: Risk;
  riskReasons: string[];
}

export interface GovernanceThresholds {
  errorRate: number;
  throttleRate: number;
  budgetWarn: number;
  budgetAlert: number;
  staleReviewDays: number;
}

export interface Dashboard {
  period: Period | null;
  department: Option | null;
  thresholds: GovernanceThresholds;
  summary: { current: Totals; previous: Totals } | null;
  daily: Day[];
  models: ModelUsage[];
  departments: DepartmentUsage[];
  agents: AgentAccess[];
}

/* View helpers */

export type PeriodValue = '7' | '14' | '30';
export const ALL_DEPARTMENTS = 'all';
export const PERIOD_OPTIONS: ReadonlyArray<{ value: PeriodValue; label: string }> = [
  { value: '7', label: '7일' },
  { value: '14', label: '14일' },
  { value: '30', label: '30일' },
];

export const RISK_SEVERITY: Readonly<Record<Risk, Severity>> = { high: 'alert', medium: 'warn', low: 'ok' };
export const RISK_LABELS: Readonly<Record<Risk, string>> = { high: '위험', medium: '주의', low: '정상' };
export const RISK_SORT: Readonly<Record<Risk, number>> = { high: 3, medium: 2, low: 1 };
export const PERMISSION_LABELS: Readonly<Record<Permission, string>> = { read: '읽기', write: '쓰기', admin: '관리자' };
export const APPROVAL_LABELS: Readonly<Record<Approval, string>> = { approved: '승인됨', pending: '승인 대기', revoked: '회수됨' };
export const TIER_LABELS: Readonly<Record<Tier, string>> = { premium: 'Premium', standard: 'Standard', economy: 'Economy' };

/** One categorical color per model, in the catalog order, so a model looks the same on every widget. */
export function modelColors(models: ReadonlyArray<{ id: string }>): Map<string, number> {
  return new Map(models.map((model, index) => [model.id, (index % 8) + 1]));
}

/** Daily tokens per model for a stacked chart. A day without any request is "no data", not zero. */
export function tokenSeries(daily: ReadonlyArray<Day>, models: ReadonlyArray<Option>, colors: Map<string, number>): TimeseriesSeries[] {
  return models.map((model) => ({
    id: model.id,
    label: model.name,
    color: colors.get(model.id),
    values: daily.map((day) => (day.requests === 0 ? null : (day.tokensByModel[model.id] ?? 0))),
  }));
}

export function budgetDetail(department: DepartmentUsage): string {
  return department.budgetRatio === null
    ? '예산 없음'
    : `예산 ${formatUsd(department.budgetUsd)} 대비 ${formatPercent(department.budgetRatio, 0)}`;
}

/** "기준 초과: 11/24, 11/25" or a reassuring sentence when nothing breached. */
export function breachSummary(daily: ReadonlyArray<Day>, flag: 'errorBreached' | 'throttleBreached'): string {
  const dates = daily.filter((day) => day[flag]).map((day) => formatDay(day.date));
  return dates.length > 0 ? `기준 초과: ${dates.join(', ')}` : '기준을 넘은 날이 없습니다.';
}

export function hasUsage(dashboard: Dashboard): boolean {
  return dashboard.period !== null && dashboard.daily.some((day) => day.requests > 0);
}

export function riskCounts(agents: ReadonlyArray<AgentAccess>): Record<Risk, number> {
  return agents.reduce<Record<Risk, number>>((counts, agent) => ({ ...counts, [agent.risk]: counts[agent.risk] + 1 }), { high: 0, medium: 0, low: 0 });
}
