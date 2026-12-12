import { Temporal } from 'temporal-polyfill';
import { TEST_MAX_YEAR, TEST_MIN_YEAR } from '../../test/random';
import { toDayNumber } from './_civil';
import { getWeekOf, getWeeksInYear, toMondayDayNumber } from './_week';

describe('_week', () => {
  it(`${TEST_MIN_YEAR}〜${TEST_MAX_YEAR} 年の全部の日で、週の年・週番号が Temporal と同じ`, () => {
    const last = Temporal.PlainDate.from({
      year: TEST_MAX_YEAR,
      month: 12,
      day: 31,
    });
    let date = Temporal.PlainDate.from({
      year: TEST_MIN_YEAR,
      month: 1,
      day: 1,
    });
    let dayNumber = toDayNumber(date.year, date.month, date.day);
    let mismatches = 0;
    while (Temporal.PlainDate.compare(date, last) <= 0) {
      const parts = getWeekOf(dayNumber);
      if (
        parts.weekYear !== date.yearOfWeek ||
        parts.week !== date.weekOfYear ||
        toMondayDayNumber(parts) !== dayNumber - date.dayOfWeek + 1
      ) {
        mismatches += 1;
      }
      date = date.add({ days: 1 });
      dayNumber += 1;
    }
    expect(mismatches).toBe(0);
  }, 30_000);

  it(`${TEST_MIN_YEAR}〜${TEST_MAX_YEAR} 年の全部の年で、週の数が Temporal と同じ`, () => {
    let mismatches = 0;
    for (let year = TEST_MIN_YEAR; year <= TEST_MAX_YEAR; year += 1) {
      // 12月28日は必ずその年の最後の週に入る（polyfill に weeksInYear が無いため）
      const expected = Temporal.PlainDate.from({
        year,
        month: 12,
        day: 28,
      }).weekOfYear;
      if (getWeeksInYear(year) !== expected) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
