import type { YearMonth } from '../types';
import getFiscalYear from './getFiscalYear';

const yearMonth = (value: string) => value as YearMonth;

describe('getFiscalYear', () => {
  it('何年度か（デフォルトは4月始まり・始まりの年で呼ぶ）', () => {
    expect(getFiscalYear(yearMonth('2026-04'))).toBe(2026);
    expect(getFiscalYear(yearMonth('2027-03'))).toBe(2026);
    expect(getFiscalYear(yearMonth('2027-03'), { naming: 'endYear' })).toBe(
      2027,
    );
    expect(
      getFiscalYear(yearMonth('2026-10'), {
        startMonth: 10,
        naming: 'endYear',
      }),
    ).toBe(2027);
  });

  it('年度が 1〜9999 を外れたら RangeError', () => {
    expect(() => getFiscalYear(yearMonth('0001-03'))).toThrow(RangeError);
  });
});
