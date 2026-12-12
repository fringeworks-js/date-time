import iterateDates from '../../CalendarDate/iterate/iterate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { FiscalYearOptions } from '../../types';
import type { YearMonth } from '../../YearMonth/types';
import from from '../from/from';
import getRange from '../getRange/getRange';
import iterate from '../iterate/iterate';
import type { FiscalQuarter } from '../types';
import contains from './contains';

describe('contains', () => {
  it('日付・年月が、その四半期に入っているか', () => {
    const q1 = '2026-Q1' as FiscalQuarter;
    expect(contains(q1, '2026-06-30' as CalendarDate)).toBe(true);
    expect(contains(q1, '2026-07-01' as CalendarDate)).toBe(false);
    expect(contains(q1, '2026-04' as YearMonth)).toBe(true);
  });

  it('どの年度の定義・締め日でも、from・getRange と食い違わず、期間が隙間なく続く', () => {
    let mismatches = 0;
    for (let startMonth = 1; startMonth <= 12; startMonth += 1) {
      for (const naming of ['startYear', 'endYear'] as const) {
        for (const closingDay of [undefined, 20] as const) {
          const options = {
            startMonth,
            naming,
            closingDay,
          } as FiscalYearOptions & { closingDay?: number };
          let previousEnd: string | undefined;
          for (const fq of iterate(
            '2026-Q1' as FiscalQuarter,
            '2027-Q4' as FiscalQuarter,
          )) {
            const { start, end } = getRange(fq, options);
            if (previousEnd !== undefined && previousEnd >= start) {
              mismatches += 1;
            }
            previousEnd = end;
            for (const date of iterateDates(start, end)) {
              if (!contains(fq, date, options) || from(date, options) !== fq) {
                mismatches += 1;
              }
            }
          }
        }
      }
    }
    expect(mismatches).toBe(0);
  });
});
