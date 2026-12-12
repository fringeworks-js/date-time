import YearMonthGetFiscalMonth from '../../YearMonth/getFiscalMonth/getFiscalMonth';
import type { YearMonth } from '../../YearMonth/types';
import type { Month } from '../types';
import getFiscalMonth from './getFiscalMonth';

describe('getFiscalMonth', () => {
  it('デフォルトは4月始まり', () => {
    expect(getFiscalMonth(4)).toBe(1);
    expect(getFiscalMonth(3)).toBe(12);
  });

  it('YearMonth.getFiscalMonth と同じ結果（startMonth 1〜12）', () => {
    for (let startMonth = 1; startMonth <= 12; startMonth += 1) {
      for (let month = 1; month <= 12; month += 1) {
        const options = { startMonth: startMonth as Month };
        const yearMonth = `2026-${String(month).padStart(2, '0')}` as YearMonth;
        expect(getFiscalMonth(month as Month, options)).toBe(
          YearMonthGetFiscalMonth(yearMonth, options),
        );
      }
    }
  });

  it('正しくない月は RangeError', () => {
    expect(() => getFiscalMonth(0 as Month)).toThrow(RangeError);
  });
});
