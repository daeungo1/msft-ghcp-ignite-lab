import { apiGet, apiPost } from '../../shared/api/client';
import type { Notice, NoticeDraft } from './model';

export function fetchNotices(): Promise<Notice[]> {
  return apiGet<Notice[]>('/api/notices');
}

export function createNotice(draft: NoticeDraft): Promise<Notice> {
  return apiPost<Notice>('/api/notices', draft);
}
