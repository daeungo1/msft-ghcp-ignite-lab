export interface Notice {
  id: number;
  title: string;
  body: string;
  createdAt: string;
}

export interface NoticeDraft {
  title: string;
  body: string;
}

export type DraftErrors = Partial<Record<keyof NoticeDraft, string>>;

export const TITLE_MAX = 60;
export const BODY_MAX = 500;

/** Mirrors the backend rule so users see the reason before submitting. Whitespace is not counted. */
export function validateDraft(draft: NoticeDraft): DraftErrors {
  const errors: DraftErrors = {};
  const title = draft.title.trim();
  const body = draft.body.trim();
  if (title.length < 1 || title.length > TITLE_MAX) {
    errors.title = `제목은 1~${TITLE_MAX}자로 입력하세요.`;
  }
  if (body.length < 1 || body.length > BODY_MAX) {
    errors.body = `본문은 1~${BODY_MAX}자로 입력하세요.`;
  }
  return errors;
}

export function hasErrors(errors: DraftErrors): boolean {
  return Object.keys(errors).length > 0;
}

export interface NoticeSummary {
  total: number;
  today: number;
  latestAt?: string;
}

/** Overview figures for the board. Notices are already newest first. */
export function summarize(notices: Notice[], now: Date = new Date()): NoticeSummary {
  const isToday = (iso: string) => {
    const date = new Date(iso);
    return (
      date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()
    );
  };
  return {
    total: notices.length,
    today: notices.filter((notice) => isToday(notice.createdAt)).length,
    latestAt: notices[0]?.createdAt,
  };
}

const dateTimeFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });
const timeFormat = new Intl.DateTimeFormat('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
const dayFormat = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric' });

function parse(iso: string): Date | undefined {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function formatCreatedAt(createdAt: string): string {
  const date = parse(createdAt);
  return date ? dateTimeFormat.format(date) : createdAt;
}

export function formatTime(createdAt: string): string {
  const date = parse(createdAt);
  return date ? timeFormat.format(date) : '—';
}

export function formatDay(createdAt: string): string {
  const date = parse(createdAt);
  return date ? dayFormat.format(date) : '';
}
