import type { PartialDate } from '../types';
import compare from './compare';

describe('compare', () => {
  it('文字列の順で、同じ所では精度の低い方が先', () => {
    const values = [
      '2027',
      '2026-12-03',
      '2026',
      '2025-12-31',
      '2026-12',
    ] as PartialDate[];
    expect(values.sort(compare)).toEqual([
      '2025-12-31',
      '2026',
      '2026-12',
      '2026-12-03',
      '2027',
    ]);
    expect(compare('2026' as PartialDate, '2026' as PartialDate)).toBe(0);
  });
});
