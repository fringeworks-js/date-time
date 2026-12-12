import type { CalendarDate } from '../types';
import compare from './compare';

const date = (value: string) => value as CalendarDate;

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(compare(date('2026-12-02'), date('2026-12-03'))).toBe(-1);
    expect(compare(date('2026-12-03'), date('2026-12-03'))).toBe(0);
    expect(compare(date('2027-01-01'), date('2026-12-31'))).toBe(1);
  });

  it('sort の比較の関数として使える', () => {
    const dates = ['2026-12-03', '0999-01-01', '2026-01-31'].map(date);
    expect(dates.sort(compare)).toEqual([
      '0999-01-01',
      '2026-01-31',
      '2026-12-03',
    ]);
  });
});
