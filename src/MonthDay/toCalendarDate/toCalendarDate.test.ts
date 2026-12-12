import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt } from '../../../test/random';
import type { MonthDay } from '../types';
import toCalendarDate from './toCalendarDate';

/**
 * 2000年（うるう年）の全部の月日
 */
const ALL_MONTH_DAYS: MonthDay[] = [];
for (
  let date = Temporal.PlainDate.from('2000-01-01');
  date.year === 2000;
  date = date.add({ days: 1 })
) {
  ALL_MONTH_DAYS.push(date.toString().slice(5) as MonthDay);
}

describe('toCalendarDate', () => {
  it('その年の日付にする', () => {
    expect(toCalendarDate('12-03' as MonthDay, 2026)).toBe('2026-12-03');
  });

  it('2月29日は、うるう年でない年はデフォルトで2月28日、mar1 で3月1日', () => {
    const leapDay = '02-29' as MonthDay;
    expect(toCalendarDate(leapDay, 2024)).toBe('2024-02-29');
    expect(toCalendarDate(leapDay, 2027)).toBe('2027-02-28');
    expect(toCalendarDate(leapDay, 2027, { leapDay: 'mar1' })).toBe(
      '2027-03-01',
    );
    expect(toCalendarDate(leapDay, 2024, { leapDay: 'mar1' })).toBe(
      '2024-02-29',
    );
  });

  it('全部の月日で、Temporal の toPlainDate と同じ（年は抜き取り）', () => {
    const random = createRandom(502);
    for (const monthDay of ALL_MONTH_DAYS) {
      for (let index = 0; index < 30; index += 1) {
        const year = randomInt(random, 1600, 2400);
        expect(toCalendarDate(monthDay, year)).toBe(
          Temporal.PlainMonthDay.from(monthDay)
            .toPlainDate({ year })
            .toString(),
        );
      }
    }
  });

  it('正しくない年・leapDay は RangeError', () => {
    expect(() => toCalendarDate('12-03' as MonthDay, 0)).toThrow(RangeError);
    expect(() =>
      toCalendarDate('12-03' as MonthDay, 2026, {
        leapDay: 'feb29' as 'feb28',
      }),
    ).toThrow("Invalid leapDay: \"feb29\". Expected 'feb28' or 'mar1'.");
  });
});
