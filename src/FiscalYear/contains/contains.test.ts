import iterateDates from '../../CalendarDate/iterate/iterate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../../YearMonth/types';
import from from '../from/from';
import getRange from '../getRange/getRange';
import getYearMonthRange from '../getYearMonthRange/getYearMonthRange';
import contains from './contains';

describe('contains', () => {
  it('日付・日時・年月が、その年度に入っているか', () => {
    expect(contains(2026, '2027-03-31' as CalendarDate)).toBe(true);
    expect(contains(2026, '2026-03-31' as CalendarDate)).toBe(false);
    expect(contains(2026, '2026-04-01T00:00:00' as DateTime)).toBe(true);
    expect(contains(2026, '2027-03' as YearMonth)).toBe(true);
  });

  it('closingDay を指定すると、日付は何月分かで判定する（年月はそのまま）', () => {
    expect(
      contains(2026, '2026-03-25' as CalendarDate, { closingDay: 20 }),
    ).toBe(true);
    expect(contains(2026, '2026-03' as YearMonth, { closingDay: 20 })).toBe(
      false,
    );
  });

  it('どの年度の定義・締め日でも、from・getRange・getYearMonthRange と食い違わない', () => {
    let mismatches = 0;
    for (let startMonth = 1; startMonth <= 12; startMonth += 1) {
      for (const naming of ['startYear', 'endYear'] as const) {
        for (const closingDay of [undefined, 20, 30] as const) {
          const definition = {
            startMonth,
            naming,
          } as FiscalYearOptions;
          const options = { ...definition, closingDay };
          const fiscalYear = 2026;
          const { start, end } = getRange(fiscalYear, options);
          const months = getYearMonthRange(fiscalYear, definition);
          if (
            contains(fiscalYear, months.start, definition) !== true ||
            contains(fiscalYear, months.end, definition) !== true
          ) {
            mismatches += 1;
          }
          for (const date of iterateDates(start, end)) {
            if (
              !contains(fiscalYear, date, options) ||
              from(date, options) !== fiscalYear
            ) {
              mismatches += 1;
            }
          }
          // 範囲のすぐ外は入らない
          const before = getRange(fiscalYear - 1, options).end;
          const after = getRange(fiscalYear + 1, options).start;
          if (
            contains(fiscalYear, before, options) ||
            contains(fiscalYear, after, options)
          ) {
            mismatches += 1;
          }
        }
      }
    }
    expect(mismatches).toBe(0);
  });
});
