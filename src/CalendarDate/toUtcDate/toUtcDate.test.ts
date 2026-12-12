import type { CalendarDate } from '../types';
import toUtcDate from './toUtcDate';

describe('toUtcDate', () => {
  it('UTC の0時の Date にする', () => {
    expect(toUtcDate('2026-12-03' as CalendarDate).toISOString()).toBe(
      '2026-12-03T00:00:00.000Z',
    );
  });

  it('0〜99 年も、1900 年代にならない', () => {
    expect(toUtcDate('0050-01-01' as CalendarDate).toISOString()).toBe(
      '0050-01-01T00:00:00.000Z',
    );
  });
});
