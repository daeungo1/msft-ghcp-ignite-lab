import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NoticeBoard } from './NoticeBoard';
import type { Notice, NoticeDraft } from './model';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

/** In-memory API double behind the real client, so envelope handling is exercised too. */
function stubApi(initial: Notice[] = []) {
  const notices = [...initial];
  let nextId = notices.length + 1;
  const fetchMock = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
    if (init?.method === 'POST') {
      const draft = JSON.parse(String(init.body)) as NoticeDraft;
      const created: Notice = { id: nextId, title: draft.title, body: draft.body, createdAt: new Date().toISOString() };
      nextId += 1;
      notices.unshift(created);
      return jsonResponse(created, 201);
    }
    return jsonResponse(notices);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function postCalls(fetchMock: ReturnType<typeof stubApi>) {
  return fetchMock.mock.calls.filter(([, init]) => init?.method === 'POST');
}

async function submit(title: string, body: string) {
  const user = userEvent.setup();
  if (title) {
    await user.type(screen.getByLabelText('제목'), title);
  }
  if (body) {
    await user.type(screen.getByLabelText('본문'), body);
  }
  await user.click(screen.getByRole('button', { name: '등록' }));
}

function statValue(label: string): string | null | undefined {
  const term = within(screen.getByLabelText('공지 현황')).getByText(label);
  return term.parentElement?.querySelector('dd')?.textContent;
}

const saved: Notice = { id: 1, title: '코드 리뷰 규칙 변경', body: 'PR마다 리뷰어 2명', createdAt: '2026-12-08T00:30:00Z' };

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Team Notice board', () => {
  it('AC1 shows an empty-state message when there are no notices', async () => {
    stubApi([]);
    render(<NoticeBoard />);

    expect(await screen.findByText('아직 등록된 공지가 없습니다. 첫 공지를 올려 보세요.')).toBeInTheDocument();
  });

  it('AC2 registers a notice with a valid title and body', async () => {
    const fetchMock = stubApi([]);
    render(<NoticeBoard />);
    await screen.findByText(/아직 등록된 공지가 없습니다/);

    await submit('12월 워크숍 장소 안내', '3층 대회의실에서 진행합니다.');

    expect(await screen.findByRole('heading', { level: 4, name: '12월 워크숍 장소 안내' })).toBeInTheDocument();
    expect(postCalls(fetchMock)).toHaveLength(1);
    expect(screen.getByLabelText('제목')).toHaveValue('');
  });

  it('AC3 does not register invalid input and shows the reason', async () => {
    const fetchMock = stubApi([]);
    render(<NoticeBoard />);
    await screen.findByText(/아직 등록된 공지가 없습니다/);

    await submit('', '본문만 있습니다.');

    expect(await screen.findByText('제목은 1~60자로 입력하세요.')).toBeInTheDocument();
    expect(screen.getByLabelText('제목')).toHaveAttribute('aria-invalid', 'true');
    expect(postCalls(fetchMock)).toHaveLength(0);
  });

  it('AC3 shows the server reason when the API rejects the notice', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) =>
        init?.method === 'POST'
          ? jsonResponse({ error: { code: 'VALIDATION_ERROR', message: '본문은 1~500자로 입력하세요.' } }, 422)
          : jsonResponse([]),
      ),
    );
    render(<NoticeBoard />);
    await screen.findByText(/아직 등록된 공지가 없습니다/);

    await submit('제목', '본문');

    expect(await screen.findByText('본문은 1~500자로 입력하세요.')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 4, name: '제목' })).not.toBeInTheDocument();
  });

  it('AC4 shows the new notice at the top of the list', async () => {
    stubApi([saved]);
    render(<NoticeBoard />);
    await screen.findByText(saved.title);

    await submit('새 공지', '방금 올린 공지입니다.');

    await screen.findByRole('heading', { level: 4, name: '새 공지' });
    const items = within(screen.getByRole('list', { name: '공지 목록' })).getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('새 공지');
    expect(items[0]).toHaveClass('ct-reveal');
    expect(items[1]).toHaveTextContent(saved.title);
    expect(items[1]).not.toHaveClass('ct-reveal');
  });

  it('AC5 shows saved notices when the page opens again', async () => {
    stubApi([saved]);
    render(<NoticeBoard />);

    expect(await screen.findByRole('heading', { level: 4, name: saved.title })).toBeInTheDocument();
    expect(screen.getByText(saved.body)).toBeInTheDocument();
  });

  it('shows the overview figures first and updates them after registering', async () => {
    stubApi([saved]);
    render(<NoticeBoard />);
    await screen.findByText(saved.title);
    expect(statValue('전체 공지')).toBe('1');

    await submit('오늘의 공지', '방금 올린 공지입니다.');

    await screen.findByRole('heading', { level: 4, name: '오늘의 공지' });
    expect(statValue('전체 공지')).toBe('2');
    expect(statValue('오늘 등록')).toMatch(/^[12]$/);
  });

  it('reserves space with a loading placeholder while notices load', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>(() => undefined)));
    render(<NoticeBoard />);

    expect(screen.getByRole('status', { name: '공지를 불러오는 중' })).toBeInTheDocument();
    expect(statValue('전체 공지')).toBe('—');
  });

  it('shows an error state when the API cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('network down'))));
    render(<NoticeBoard />);

    expect(await screen.findByText('서버에 연결할 수 없습니다. API가 실행 중인지 확인하세요.')).toBeInTheDocument();
  });
});
