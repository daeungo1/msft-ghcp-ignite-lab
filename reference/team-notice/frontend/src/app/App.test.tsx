import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App shell', () => {
  it('shows the app name and the team standard badge', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('[]', { status: 200 })));
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Team Notice');
    expect(screen.getByText(/^team-web-standards \d+\.\d+\.\d+$/)).toBeInTheDocument();
    expect(await screen.findByText(/아직 등록된 공지가 없습니다/)).toBeInTheDocument();
  });
});
