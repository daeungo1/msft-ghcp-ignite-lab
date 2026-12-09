import { useEffect, useState } from 'react';
import { ApiError } from '../../shared/api/client';
import { fetchDashboard, fetchFilters } from './api';
import { ALL_DEPARTMENTS } from './model';
import type { Dashboard, Filters, PeriodValue } from './model';

export type DashboardState =
  | { status: 'loading'; data?: Dashboard }
  | { status: 'ready'; data: Dashboard }
  | { status: 'error'; message: string };

export interface GovernanceQuery {
  days: PeriodValue;
  department: string;
}

/** Template-bar state plus the dashboard data for it. A newer request always wins over an older one. */
export function useGovernanceDashboard() {
  const [query, setQuery] = useState<GovernanceQuery>({ days: '30', department: ALL_DEPARTMENTS });
  const [filters, setFilters] = useState<Filters | null>(null);
  const [state, setState] = useState<DashboardState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    fetchFilters()
      .then((result) => {
        if (active) {
          setFilters(result);
        }
      })
      .catch(() => {
        // The dashboard request reports connection problems; the picker keeps "전체 부서".
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  useEffect(() => {
    let active = true;
    setState((previous) => ({ status: 'loading', data: previous.status === 'error' ? undefined : previous.data }));
    fetchDashboard({ days: Number(query.days), department: query.department })
      .then((data) => {
        if (active) {
          setState({ status: 'ready', data });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ status: 'error', message: error instanceof ApiError ? error.message : '대시보드를 불러오지 못했습니다.' });
        }
      });
    return () => {
      active = false;
    };
  }, [query.days, query.department, attempt]);

  return {
    query,
    filters,
    state,
    setDays: (days: PeriodValue) => setQuery((current) => ({ ...current, days })),
    setDepartment: (department: string) => setQuery((current) => ({ ...current, department })),
    retry: () => setAttempt((count) => count + 1),
  };
}
