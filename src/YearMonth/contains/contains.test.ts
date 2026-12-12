import iterateDates from '../../CalendarDate/iterate/iterate';
import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import fromCalendarDate from '../fromCalendarDate/fromCalendarDate';
import getRange from '../getRange/getRange';
import iterate from '../iterate/iterate';
import type { YearMonth } from '../types';
import contains from './contains';

const date = (value: string) => value as CalendarDate;
const yearMonth = (value: string) => value as YearMonth;

describe('contains', () => {
  it('日付がその月に入っているか', () => {
    expect(contains(yearMonth('2026-12'), date('2026-12-01'))).toBe(true);
    expect(contains(yearMonth('2026-12'), date('2026-12-31'))).toBe(true);
    expect(contains(yearMonth('2026-12'), date('2026-11-30'))).toBe(false);
    expect(contains(yearMonth('2026-12'), date('2027-01-01'))).toBe(false);
  });

  it('日時は日付の部分で、年月は同じ月かで判定する', () => {
    expect(
      contains(yearMonth('2026-12'), '2026-12-31T23:59:59' as DateTime),
    ).toBe(true);
    expect(
      contains(yearMonth('2026-12'), '2027-01-01T00:00:00' as DateTime),
    ).toBe(false);
    expect(contains(yearMonth('2026-12'), yearMonth('2026-12'))).toBe(true);
    // 年月は締め日に左右されない
    expect(
      contains(yearMonth('2026-12'), yearMonth('2026-11'), { closingDay: 20 }),
    ).toBe(false);
    expect(
      contains(yearMonth('2026-12'), '2026-11-25T08:00:00' as DateTime, {
        closingDay: 20,
      }),
    ).toBe(true);
  });

  it('closingDay を指定すると、締めの期間に入っているか', () => {
    const options = { closingDay: 20 };
    expect(contains(yearMonth('2026-12'), date('2026-11-21'), options)).toBe(
      true,
    );
    expect(contains(yearMonth('2026-12'), date('2026-12-20'), options)).toBe(
      true,
    );
    expect(contains(yearMonth('2026-12'), date('2026-12-21'), options)).toBe(
      false,
    );
  });

  it('扱う範囲の端でも、範囲を外れるエラーにならない', () => {
    expect(
      contains(yearMonth('9999-12'), date('9999-12-25'), { closingDay: 20 }),
    ).toBe(false);
    expect(
      contains(yearMonth('0001-01'), date('0001-01-01'), { closingDay: 20 }),
    ).toBe(true);
  });

  it('どの締め日でも、getRange・fromCalendarDate と食い違わない（2023〜2025 年の全部の日）', () => {
    const closingDays = [
      ...Array.from({ length: 31 }, (_, index) => index + 1),
      'last' as const,
    ];
    let mismatches = 0;
    for (const closingDay of closingDays) {
      const options = { closingDay };
      let previousEnd: string | undefined;
      for (const ym of iterate(yearMonth('2023-02'), yearMonth('2025-11'))) {
        const { start, end } = getRange(ym, options);
        // 期間は前の月の期間の次の日から始まる（隙間も重なりも無い）
        if (previousEnd !== undefined && previousEnd >= start) {
          mismatches += 1;
        }
        previousEnd = end;
        for (const value of iterateDates(start, end)) {
          if (
            !contains(ym, value, options) ||
            fromCalendarDate(value, options) !== ym
          ) {
            mismatches += 1;
          }
        }
      }
    }
    expect(mismatches).toBe(0);
  });
});
