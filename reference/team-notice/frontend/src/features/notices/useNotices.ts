import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '../../shared/api/client';
import { createNotice, fetchNotices } from './api';
import type { Notice, NoticeDraft } from './model';

export type NoticesState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; notices: Notice[] };

function messageOf(error: unknown): string {
  return error instanceof ApiError ? error.message : '공지를 불러오지 못했습니다.';
}

export function useNotices() {
  const [state, setState] = useState<NoticesState>({ kind: 'loading' });
  const [lastAddedId, setLastAddedId] = useState<number>();

  useEffect(() => {
    let active = true;
    fetchNotices()
      .then((notices) => {
        if (active) {
          setState({ kind: 'ready', notices });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ kind: 'error', message: messageOf(error) });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const add = useCallback(async (draft: NoticeDraft): Promise<void> => {
    const created = await createNotice(draft);
    setLastAddedId(created.id);
    setState((current) => ({
      kind: 'ready',
      notices: [created, ...(current.kind === 'ready' ? current.notices : [])],
    }));
  }, []);

  return { state, add, lastAddedId };
}
