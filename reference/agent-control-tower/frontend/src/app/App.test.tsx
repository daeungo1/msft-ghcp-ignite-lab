import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App shell', () => {
  it('shows the app name, the briefing, and the team standard badge', () => {
    // The control tower stays in its loading state; feature tests cover the data.
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>(() => undefined)));
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Agent Control Tower');
    expect(screen.getByText('불러오는 중')).toBeInTheDocument();
    expect(screen.getByText(/^team-web-standards \d+\.\d+\.\d+$/)).toBeInTheDocument();
  });
});
