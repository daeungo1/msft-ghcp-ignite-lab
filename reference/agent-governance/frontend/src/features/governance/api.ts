import { apiGet } from '../../shared/api/client';
import { ALL_DEPARTMENTS } from './model';
import type { Dashboard, Filters } from './model';

export interface DashboardQuery {
  days: number;
  /** department_id, or ALL_DEPARTMENTS. */
  department: string;
}

export function fetchFilters(): Promise<Filters> {
  return apiGet<Filters>('/api/governance/filters');
}

export function fetchDashboard({ days, department }: DashboardQuery): Promise<Dashboard> {
  const params = new URLSearchParams({ days: String(days) });
  if (department !== ALL_DEPARTMENTS) {
    params.set('department', department);
  }
  return apiGet<Dashboard>(`/api/governance/dashboard?${params.toString()}`);
}
