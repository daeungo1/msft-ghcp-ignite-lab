// Team-owned UI kit contract. Feature tests live in src/features/<feature>/.
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import {
  DataTable,
  QueryValue,
  SegmentedControl,
  Timeseries,
  TopList,
  Widget,
  axisTicks,
  changeBetween,
  formatCompact,
  formatPercent,
  formatUsd,
  severityOf,
} from '.';

describe('figure formatting', () => {
  it('uses K/M/B suffixes and never shows a missing value as zero', () => {
    expect(formatCompact(12)).toBe('12');
    expect(formatCompact(1234)).toBe('1.2K');
    expect(formatCompact(999_960)).toBe('1M');
    expect(formatCompact(3_404_000_000)).toBe('3.4B');
    expect(formatCompact(undefined)).toBe('—');
  });

  it('formats money and ratios', () => {
    expect(formatUsd(8833.4)).toBe('$8,833');
    expect(formatUsd(12.4)).toBe('$12.40');
    expect(formatUsd(12_400, { compact: true })).toBe('$12.4K');
    expect(formatPercent(0.0234)).toBe('2.3%');
  });

  it('describes change against the previous period', () => {
    expect(changeBetween(110, 100)).toMatchObject({ direction: 'up', text: '10.0%' });
    expect(changeBetween(90, 100)).toMatchObject({ direction: 'down', text: '10.0%' });
    expect(changeBetween(5, 0).direction).toBe('none');
  });

  it('builds readable axis ticks', () => {
    expect(axisTicks(0.0355)).toEqual([0, 0.01, 0.02, 0.03, 0.04]);
    expect(axisTicks(170)).toEqual([0, 50, 100, 150, 200]);
  });
});

describe('severity', () => {
  it('treats only values beyond a threshold as breaches', () => {
    const thresholds = { warn: 0.9, alert: 1 };
    expect(severityOf(0.9, thresholds)).toBe('ok');
    expect(severityOf(0.95, thresholds)).toBe('warn');
    expect(severityOf(1.17, thresholds)).toBe('alert');
    expect(severityOf(null, thresholds)).toBe('nodata');
  });
});

describe('Widget', () => {
  it('shows loading, no data, and error states', () => {
    const { rerender } = render(<Widget title="비용" state="loading" />);
    expect(screen.getByRole('status', { name: '비용 불러오는 중' })).toBeInTheDocument();

    rerender(<Widget title="비용" state="empty" />);
    expect(screen.getByText('데이터 없음')).toBeInTheDocument();

    rerender(<Widget title="비용" state="error" message="서버에 연결할 수 없습니다." />);
    expect(screen.getByRole('alert')).toHaveTextContent('서버에 연결할 수 없습니다.');
  });
});

describe('QueryValue', () => {
  it('shows the figure, its change in words, and a severity badge beyond the threshold', () => {
    render(
      <QueryValue
        title="오류율"
        value={0.031}
        previous={0.02}
        format={(value) => formatPercent(value)}
        goodDirection="down"
        thresholds={{ warn: 0.016, alert: 0.02 }}
      />,
    );
    const widget = screen.getByRole('region', { name: '오류율' });
    expect(within(widget).getByText('3.1%')).toBeInTheDocument();
    expect(within(widget).getByText(/55\.0% 증가/)).toHaveClass('ct-qv__delta--bad');
    expect(within(widget).getByText('위험')).toBeInTheDocument();
  });
});

describe('Timeseries', () => {
  const x = ['2026-11-23', '2026-11-24', '2026-11-25'];

  it('draws an accessible chart with a legend, thresholds, breaches, and a data table', () => {
    const { container } = render(
      <Timeseries
        label="일별 오류율"
        x={x}
        series={[{ id: 'error', label: '오류율', values: [0.008, 0.035, null] }]}
        format={(value) => formatPercent(value)}
        thresholds={[{ value: 0.02, label: '기준 2%', severity: 'alert' }]}
        legendValue="max"
      />,
    );
    expect(screen.getByRole('img', { name: '일별 오류율' })).toBeInTheDocument();
    expect(screen.getByText('기준 2%')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-breach]')).toHaveLength(1);
    expect(container.querySelector('[data-breach]')).toHaveAttribute('data-breach', '2026-11-24');
    expect(screen.getByRole('list', { name: '일별 오류율 범례' })).toHaveTextContent('최대 3.5%');
    const row = screen.getByRole('row', { name: /2026-11-25/ });
    expect(row).toHaveTextContent('—');
  });

  it('moves a cursor with the keyboard and shows the values for that day', () => {
    render(
      <Timeseries
        label="일별 토큰"
        x={x}
        kind="stacked-bars"
        series={[
          { id: 'a', label: 'A', values: [10, 20, 30] },
          { id: 'b', label: 'B', values: [1, 2, 3] },
        ]}
        format={(value) => formatCompact(value)}
      />,
    );
    const plot = screen.getByRole('group', { name: /일별 토큰/ });
    fireEvent.keyDown(plot, { key: 'ArrowLeft' });
    expect(screen.getAllByText('2026-11-25').length).toBeGreaterThan(1);
    fireEvent.keyDown(plot, { key: 'ArrowLeft' });
    expect(plot).toHaveTextContent('2026-11-24');
    expect(plot).toHaveTextContent('22');
  });
});

describe('TopList', () => {
  it('ranks items and flags those beyond their target', () => {
    render(
      <TopList
        label="부서별 비용"
        format={(value) => formatUsd(value)}
        items={[
          { id: 'a', label: '재무', value: 400, target: 800, severity: 'ok' },
          { id: 'b', label: '영업', value: 1750, target: 1500, severity: 'alert', detail: '예산 대비 117%' },
        ]}
      />,
    );
    const items = within(screen.getByRole('list', { name: '부서별 비용' })).getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('영업');
    expect(items[0]).toHaveTextContent('위험');
    expect(items[0]).toHaveTextContent('예산 대비 117%');
    expect(items[1]).not.toHaveTextContent('위험');
  });
});

describe('DataTable', () => {
  it('keeps the given order until a column is sorted', async () => {
    const user = userEvent.setup();
    const rows = [
      { id: 'b', name: '베타', tokens: 10 },
      { id: 'a', name: '알파', tokens: 30 },
    ];
    render(
      <DataTable
        caption="agent 목록"
        rows={rows}
        rowKey={(row) => row.id}
        columns={[
          { key: 'name', header: '이름', render: (row) => row.name },
          { key: 'tokens', header: '토큰', align: 'end', render: (row) => row.tokens, sortValue: (row) => row.tokens },
        ]}
      />,
    );
    const table = screen.getByRole('table', { name: 'agent 목록' });
    expect(within(table).getAllByRole('row')[1]).toHaveTextContent('베타');

    await user.click(within(table).getByRole('button', { name: /토큰/ }));
    expect(within(table).getByRole('columnheader', { name: /토큰/ })).toHaveAttribute('aria-sort', 'descending');
    expect(within(table).getAllByRole('row')[1]).toHaveTextContent('알파');
  });
});

describe('SegmentedControl', () => {
  function Harness() {
    const [value, setValue] = useState<'7' | '14' | '30'>('30');
    return (
      <SegmentedControl
        label="기간"
        value={value}
        onChange={setValue}
        options={[
          { value: '7', label: '7일' },
          { value: '14', label: '14일' },
          { value: '30', label: '30일' },
        ]}
      />
    );
  }

  it('selects with a click and with arrow keys', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const group = screen.getByRole('radiogroup', { name: '기간' });
    expect(within(group).getByRole('radio', { name: '30일' })).toHaveAttribute('aria-checked', 'true');

    await user.click(within(group).getByRole('radio', { name: '7일' }));
    expect(within(group).getByRole('radio', { name: '7일' })).toHaveAttribute('aria-checked', 'true');

    await user.keyboard('{ArrowRight}');
    expect(within(group).getByRole('radio', { name: '14일' })).toHaveAttribute('aria-checked', 'true');
  });
});
