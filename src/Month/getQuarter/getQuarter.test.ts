import YearMonthGetQuarter from '../../YearMonth/getQuarter/getQuarter';
import type { YearMonth } from '../../YearMonth/types';
import type { Month } from '../types';
import getQuarter from './getQuarter';

describe('getQuarter', () => {
  it('デフォルトは4月始まり', () => {
    expect(getQuarter(4)).toBe(1);
    expect(getQuarter(1)).toBe(4);
    expect(getQuarter(1, { startMonth: 1 })).toBe(1);
  });

  it('YearMonth.getQuarter と同じ結果（startMonth 1〜12）', () => {
    for (let startMonth = 1; startMonth <= 12; startMonth += 1) {
      for (let month = 1; month <= 12; month += 1) {
        const options = { startMonth: startMonth as Month };
        const yearMonth = `2026-${String(month).padStart(2, '0')}` as YearMonth;
        expect(getQuarter(month as Month, options)).toBe(
          YearMonthGetQuarter(yearMonth, options),
        );
      }
    }
  });

  it('正しくない月は RangeError', () => {
    expect(() => getQuarter(0 as Month)).toThrow(RangeError);
  });
});
