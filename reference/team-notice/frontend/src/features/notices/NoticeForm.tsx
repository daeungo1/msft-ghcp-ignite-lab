import { useState } from 'react';
import type { FormEvent } from 'react';
import { ApiError } from '../../shared/api/client';
import { Button, StatusMessage, TextAreaField, TextField } from '../../shared/ui';
import { BODY_MAX, TITLE_MAX, hasErrors, validateDraft } from './model';
import type { DraftErrors, NoticeDraft } from './model';

export interface NoticeFormProps {
  onSubmit: (draft: NoticeDraft) => Promise<void>;
}

const EMPTY_DRAFT: NoticeDraft = { title: '', body: '' };

export function NoticeForm({ onSubmit }: NoticeFormProps) {
  const [draft, setDraft] = useState<NoticeDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<DraftErrors>({});
  const [serverError, setServerError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateDraft(draft);
    setErrors(found);
    setServerError(undefined);
    if (hasErrors(found)) {
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({ title: draft.title.trim(), body: draft.body.trim() });
      setDraft(EMPTY_DRAFT);
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : '공지를 등록하지 못했습니다.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="notice-form" onSubmit={handleSubmit} noValidate>
      <TextField
        label="제목"
        name="title"
        value={draft.title}
        hint={`${draft.title.trim().length}/${TITLE_MAX}자`}
        error={errors.title}
        onChange={(event) => setDraft({ ...draft, title: event.target.value })}
      />
      <TextAreaField
        label="본문"
        name="body"
        value={draft.body}
        hint={`${draft.body.trim().length}/${BODY_MAX}자`}
        error={errors.body}
        onChange={(event) => setDraft({ ...draft, body: event.target.value })}
      />
      {serverError ? <StatusMessage kind="error">{serverError}</StatusMessage> : null}
      <div className="notice-form__actions">
        <Button type="submit" disabled={submitting}>
          {submitting ? '등록 중…' : '등록'}
        </Button>
      </div>
    </form>
  );
}
