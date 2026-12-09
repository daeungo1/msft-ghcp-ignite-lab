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

const dateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });

export function formatCreatedAt(createdAt: string): string {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? createdAt : dateFormat.format(date);
}
