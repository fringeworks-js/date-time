import type { YearMonth } from '../types';
import toUtcDate from './toUtcDate';

describe('toUtcDate', () => {
  it('1日の UTC の0時の Date にする', () => {
    expect(toUtcDate('2026-12' as YearMonth).toISOString()).toBe(
      '2026-12-01T00:00:00.000Z',
    );
  });
});
