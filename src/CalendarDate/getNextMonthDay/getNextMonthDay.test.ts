import { Temporal } from 'temporal-polyfill';
import {
  createRandom,
  randomPlainDate,
  SAMPLE_COUNT,
} from '../../../test/random';
import type { MonthDay } from '../../MonthDay/types';
import type { CalendarDate } from '../types';
import getNextMonthDay from './getNextMonthDay';

const date = (value: string) => value as CalendarDate;
const monthDay = (value: string) => value as MonthDay;

describe('getNextMonthDay', () => {
  it('次のその月日（当日なら1年後、inclusive なら当日）', () => {
    expect(getNextMonthDay(date('2026-12-03'), monthDay('12-24'))).toBe(
      '2026-12-24',
    );
    expect(getNextMonthDay(date('2026-12-25'), monthDay('12-24'))).toBe(
      '2027-12-24',
    );
    expect(getNextMonthDay(date('2026-12-24'), monthDay('12-24'))).toBe(
      '2027-12-24',
    );
    expect(
      getNextMonthDay(date('2026-12-24'), monthDay('12-24'), {
        inclusive: true,
      }),
    ).toBe('2026-12-24');
  });

  it('2月29日は、うるう年でない年は2月28日（mar1 で3月1日）', () => {
    const leapDay = monthDay('02-29');
    expect(getNextMonthDay(date('2026-12-03'), leapDay)).toBe('2027-02-28');
    expect(getNextMonthDay(date('2027-02-28'), leapDay)).toBe('2028-02-29');
    expect(
      getNextMonthDay(date('2027-02-28'), leapDay, { inclusive: true }),
    ).toBe('2027-02-28');
    expect(
      getNextMonthDay(date('2027-02-28'), leapDay, { leapDay: 'mar1' }),
    ).toBe('2027-03-01');
  });

  it('Temporal で年ごとに日付にした候補のうち、次のものと同じ（抜き取り）', () => {
    const random = createRandom(503);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const base = randomPlainDate(random);
      const target = Temporal.PlainMonthDay.from(
        randomPlainDate(random).toPlainMonthDay(),
      );
      const inclusive = random() < 0.5;
      let expected = target.toPlainDate({ year: base.year });
      const order = Temporal.PlainDate.compare(expected, base);
      if (order < 0 || (order === 0 && !inclusive)) {
        expected = target.toPlainDate({ year: base.year + 1 });
      }
      expect(
        getNextMonthDay(date(base.toString()), monthDay(target.toString()), {
          inclusive,
        }),
      ).toBe(expected.toString());
    }
  });

  it('9999年12月31日より後は RangeError', () => {
    expect(() =>
      getNextMonthDay(date('9999-12-31'), monthDay('01-01')),
    ).toThrow('The resulting CalendarDate is out of range.');
  });
});
