import type { YearMonth } from '../types';
import compare from './compare';

const yearMonth = (value: string) => value as YearMonth;

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(compare(yearMonth('2026-11'), yearMonth('2026-12'))).toBe(-1);
    expect(compare(yearMonth('2026-12'), yearMonth('2026-12'))).toBe(0);
    expect(compare(yearMonth('2027-01'), yearMonth('2026-12'))).toBe(1);
  });

  it('sort の比較の関数として使える', () => {
    const values = ['2026-12', '0999-01', '2026-01'].map(yearMonth);
    expect(values.sort(compare)).toEqual(['0999-01', '2026-01', '2026-12']);
  });
});
