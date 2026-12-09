import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GovernanceDashboard } from './GovernanceDashboard';
import type { AgentAccess, Dashboard, Day, Filters } from './model';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

const filters: Filters = {
  departments: [
    { id: 'sales', name: '영업' },
    { id: 'platform', name: '플랫폼 엔지니어링' },
  ],
  models: [
    { id: 'mai-code-2', name: 'MAI Code 2', tier: 'economy' },
    { id: 'claude-opus-5.5', name: 'Claude Opus 5.5', tier: 'premium' },
  ],
  periods: [7, 14, 30],
  dataStart: '2026-10-02',
  dataEnd: '2026-11-30',
};

function day(date: string, overrides: Partial<Day> = {}): Day {
  return {
    date,
    tokensByModel: { 'mai-code-2': 600_000, 'claude-opus-5.5': 400_000 },
    totalTokens: 1_000_000,
    costUsd: 120,
    activeUsers: 300,
    requests: 1000,
    errorRate: 0.008,
    throttleRate: 0.006,
    errorBreached: false,
    throttleBreached: false,
    ...overrides,
  };
}

function agent(id: string, overrides: Partial<AgentAccess>): AgentAccess {
  return {
    id,
    name: `agent ${id}`,
    departmentId: 'sales',
    departmentName: '영업',
    owner: '김민준',
    primaryModel: 'claude-opus-5.5',
    permissionLevel: 'write',
    scopes: ['crm:read'],
    approvalStatus: 'approved',
    lastReviewed: '2026-11-01',
    daysSinceReview: 29,
    tokens: 1_000,
    risk: 'low',
    riskReasons: [],
    ...overrides,
  };
}

/** A 7-day dashboard: 11/24 breaches the error limit, sales is over budget, one agent is high risk. */
function dashboard(department: string | null = null): Dashboard {
  return {
    period: { days: 7, start: '2026-11-24', end: '2026-11-30', previousStart: '2026-11-17', previousEnd: '2026-11-23' },
    department: department ? { id: department, name: department === 'sales' ? '영업' : '플랫폼 엔지니어링' } : null,
    thresholds: { errorRate: 0.02, throttleRate: 0.05, budgetWarn: 0.9, budgetAlert: 1, staleReviewDays: 90 },
    summary: {
      current: { requests: 7000, totalTokens: 7_000_000, costUsd: 840, errorRate: 0.012, throttleRate: 0.006, avgDailyActiveUsers: 300 },
      previous: { requests: 6000, totalTokens: 5_600_000, costUsd: 700, errorRate: 0.01, throttleRate: 0.03, avgDailyActiveUsers: 280 },
    },
    daily: [
      day('2026-11-24', { errorRate: 0.105, errorBreached: true }),
      ...['25', '26', '27', '28', '29', '30'].map((date) => day(`2026-11-${date}`)),
    ],
    models: [
      { id: 'mai-code-2', name: 'MAI Code 2', tier: 'economy', requests: 5000, tokens: 4_200_000, costUsd: 240, tokenShare: 0.6, costShare: 0.29 },
      { id: 'claude-opus-5.5', name: 'Claude Opus 5.5', tier: 'premium', requests: 2000, tokens: 2_800_000, costUsd: 600, tokenShare: 0.4, costShare: 0.71 },
    ],
    departments: [
      { id: 'sales', name: '영업', headcount: 70, costUsd: 450, budgetUsd: 350, budgetRatio: 450 / 350, status: 'alert', avgDailyActiveUsers: 50 },
      { id: 'platform', name: '플랫폼 엔지니어링', headcount: 120, costUsd: 390, budgetUsd: 500, budgetRatio: 0.78, status: 'ok', avgDailyActiveUsers: 90 },
    ].filter((item) => department === null || item.id === department) as Dashboard['departments'],
    agents: [
      agent('agt-16', { name: '로그 요약 봇', approvalStatus: 'revoked', risk: 'high', riskReasons: ['회수됐지만 기간 안에 사용됨'] }),
      agent('agt-04', { name: '테스트 생성기', risk: 'medium', riskReasons: ['153일 동안 검토 안 됨'], daysSinceReview: 153 }),
      agent('agt-01', { name: '제안서 agent' }),
    ],
  };
}

/** Real API client in front of a stubbed fetch, so the error envelope is exercised too. */
function stubApi(respond: (url: URL) => Response | Promise<Response> = (url) => jsonResponse(dashboard(url.searchParams.get('department')))) {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = new URL(String(input), 'http://localhost');
    if (url.pathname === '/api/governance/filters') {
      return jsonResponse(filters);
    }
    return respond(url);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function dashboardCalls(fetchMock: ReturnType<typeof stubApi>): URL[] {
  return fetchMock.mock.calls
    .map(([input]) => new URL(String(input), 'http://localhost'))
    .filter((url) => url.pathname === '/api/governance/dashboard');
}

async function widget(title: string): Promise<HTMLElement> {
  return screen.findByRole('region', { name: title });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Agent Governance Dashboard', () => {
  it('AC1 shows the headline figures with their change against the previous period', async () => {
    stubApi();
    render(<GovernanceDashboard />);

    const tokens = await widget('총 토큰');
    expect(await within(tokens).findByText('7M')).toBeInTheDocument();
    expect(within(tokens).getByText(/25\.0% 증가/)).toBeInTheDocument();
    expect(within(await widget('총 비용')).getByText('$840')).toBeInTheDocument();
    expect(within(await widget('일평균 활성 사용자')).getByText('300')).toBeInTheDocument();
    expect(within(await widget('오류율')).getByText('1.20%')).toBeInTheDocument();
    expect(within(await widget('Throttling 비율')).getByText(/80\.0% 감소/)).toBeInTheDocument();
    expect(screen.getByText(/2026-11-24 – 2026-11-30 · 비교 2026-11-17 – 2026-11-23/)).toBeInTheDocument();
  });

  it('AC2 refetches every section when the period or department changes', async () => {
    const fetchMock = stubApi();
    const user = userEvent.setup();
    render(<GovernanceDashboard />);
    await screen.findByText('7M');

    await user.click(screen.getByRole('radio', { name: '7일' }));
    await user.selectOptions(await screen.findByLabelText('부서'), 'sales');

    const calls = dashboardCalls(fetchMock);
    expect(calls[0].searchParams.get('days')).toBe('30');
    expect(calls[0].searchParams.has('department')).toBe(false);
    expect(calls.at(-1)?.searchParams.get('days')).toBe('7');
    expect(calls.at(-1)?.searchParams.get('department')).toBe('sales');
    const budget = await widget('부서별 비용과 예산');
    expect(within(budget).queryByText('플랫폼 엔지니어링')).not.toBeInTheDocument();
    expect(within(budget).getByText('영업')).toBeInTheDocument();
  });

  it('AC3 charts daily tokens by model and daily active users', async () => {
    stubApi();
    render(<GovernanceDashboard />);

    const tokens = await widget('일별 토큰 사용량');
    expect(within(tokens).getByRole('img', { name: '일별 토큰 사용량 (model별)' })).toBeInTheDocument();
    const legend = within(tokens).getByRole('list', { name: '일별 토큰 사용량 (model별) 범례' });
    expect(within(legend).getByText('MAI Code 2')).toBeInTheDocument();
    expect(within(legend).getByText('Claude Opus 5.5')).toBeInTheDocument();
    expect(within(await widget('일별 활성 사용자')).getByRole('img', { name: '일별 활성 사용자' })).toBeInTheDocument();
  });

  it('AC4 compares model cost with token share and department cost with the budget', async () => {
    stubApi();
    render(<GovernanceDashboard />);

    const models = await widget('Model별 비용');
    expect(within(models).getByText(/Economy · 토큰 60% · 비용 29%/)).toBeInTheDocument();
    const budget = await widget('부서별 비용과 예산');
    const sales = within(budget).getByText('영업').closest('li');
    expect(sales).not.toBeNull();
    expect(within(sales as HTMLElement).getByText('위험')).toBeInTheDocument();
    expect(within(sales as HTMLElement).getByText(/예산 \$350 대비 129%/)).toBeInTheDocument();
  });

  it('AC5 marks the days beyond the error and throttling limits', async () => {
    stubApi();
    render(<GovernanceDashboard />);

    const errors = await widget('일별 오류율');
    expect(within(errors).getByText('기준 초과: 11/24')).toBeInTheDocument();
    expect(errors.querySelectorAll('[data-breach]')).toHaveLength(1);
    expect(within(await widget('일별 throttling 비율')).getByText('기준을 넘은 날이 없습니다.')).toBeInTheDocument();
  });

  it('AC6 lists risky agents first with the reason', async () => {
    stubApi();
    render(<GovernanceDashboard />);

    const table = await screen.findByRole('table', { name: 'Agent 권한 목록 (위험한 항목 먼저)' });
    const rows = within(table).getAllByRole('row').slice(1);
    expect(within(rows[0]).getByText('로그 요약 봇')).toBeInTheDocument();
    expect(within(rows[0]).getByText('위험')).toBeInTheDocument();
    expect(within(rows[0]).getByText('회수됐지만 기간 안에 사용됨')).toBeInTheDocument();
    expect(within(rows[1]).getByText('153일 동안 검토 안 됨')).toBeInTheDocument();
  });

  it('AC7 shows the loading state before the first response', () => {
    stubApi(() => new Promise<Response>(() => undefined));
    render(<GovernanceDashboard />);

    expect(screen.getByLabelText('총 토큰 불러오는 중')).toBeInTheDocument();
    expect(screen.getByText('불러오는 중')).toBeInTheDocument();
  });

  it('AC7 explains when the period has no usage data', async () => {
    stubApi(() => jsonResponse({ ...dashboard(), period: null, summary: null, daily: [], models: [], departments: [], agents: [] }));
    render(<GovernanceDashboard />);

    expect(await screen.findByText(/선택한 기간과 부서에 사용 데이터가 없습니다/)).toBeInTheDocument();
  });

  it('AC7 reports a server that cannot be reached', async () => {
    stubApi(() => Promise.reject(new TypeError('Failed to fetch')));
    render(<GovernanceDashboard />);

    expect(await screen.findByRole('alert')).toHaveTextContent('서버에 연결할 수 없습니다. API가 실행 중인지 확인하세요.');
  });

  it('AC7 treats a dev-proxy 502 as an unreachable server and recovers on retry', async () => {
    let apiUp = false;
    stubApi((url) => (apiUp ? jsonResponse(dashboard(url.searchParams.get('department'))) : new Response('', { status: 502 })));
    const user = userEvent.setup();
    render(<GovernanceDashboard />);

    expect(await screen.findByRole('alert')).toHaveTextContent('서버에 연결할 수 없습니다.');
    apiUp = true;
    await user.click(screen.getByRole('button', { name: '다시 시도' }));

    expect(await screen.findByText('7M')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('AC7 shows the message from the error envelope', async () => {
    stubApi(() => jsonResponse({ error: { code: 'DATA_ERROR', message: '데이터 파일이 없습니다: usage_daily.csv' } }, 500));
    render(<GovernanceDashboard />);

    expect(await screen.findByRole('alert')).toHaveTextContent('데이터 파일이 없습니다: usage_daily.csv');
  });
});
