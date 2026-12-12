import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import { fromDayNumberChecked as fromDayNumber } from '../../_internal/_calendarDate';
import containsYearMonth from '../../YearMonth/contains/contains';
import type { DateRange } from '../types';
import toYearMonthRange from './toYearMonthRange';

describe('toYearMonthRange', () => {
  it('日付の範囲がかかる月の範囲', () => {
    expect(
      toYearMonthRange({ start: '2026-04-15', end: '2026-06-10' } as DateRange),
    ).toEqual({ start: '2026-04', end: '2026-06' });
    expect(
      toYearMonthRange({ start: null, end: '2026-06-10' } as DateRange),
    ).toEqual({
      start: null,
      end: '2026-06',
    });
    expect(
      toYearMonthRange({ start: '2026-06-10', end: null } as DateRange),
    ).toEqual({
      start: '2026-06',
      end: null,
    });
  });

  it('closingDay を渡すと締めの期間で数える', () => {
    expect(
      toYearMonthRange(
        { start: '2026-03-21', end: '2026-06-25' } as DateRange,
        { closingDay: 20 },
      ),
    ).toEqual({ start: '2026-04', end: '2026-07' });
  });

  it('YearMonth.contains と同じ月を返す（抜き取り）', () => {
    const random = createRandom(7002);
    for (let i = 0; i < SAMPLE_COUNT; i += 1) {
      const date = fromDayNumber(randomInt(random, 600_000, 800_000));
      const closingDay = randomInt(random, 0, 31) || undefined;
      const { start } = toYearMonthRange(
        { start: date, end: date },
        { closingDay },
      );
      expect(containsYearMonth(start, date, { closingDay })).toBe(true);
    }
  });

  it('9999年12月より後の月になれば RangeError、締め日が正しくなければ RangeError', () => {
    expect(() =>
      toYearMonthRange({ start: null, end: '9999-12-25' } as DateRange, {
        closingDay: 20,
      }),
    ).toThrow(RangeError);
    expect(() =>
      toYearMonthRange({ start: null, end: null }, { closingDay: 0 }),
    ).toThrow(RangeError);
  });
});
