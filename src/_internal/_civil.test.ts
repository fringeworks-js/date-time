import { Temporal } from 'temporal-polyfill';
import { TEST_MAX_YEAR, TEST_MIN_YEAR } from '../../test/random';
import {
  fromDayNumber,
  getDayOfWeek,
  getDaysInMonth,
  isLeapYear,
  isValidDateParts,
  toDayNumber,
} from './_civil';

const EPOCH = Temporal.PlainDate.from('1970-01-01');

/**
 * Temporal で数えた、1970-01-01 からの通し日数
 */
const getTemporalDayNumber = (date: Temporal.PlainDate) =>
  EPOCH.until(date, { largestUnit: 'days' }).days;

describe('_civil', () => {
  it(`${TEST_MIN_YEAR}〜${TEST_MAX_YEAR} 年の全部の日で、通し日数・曜日・月の日数が Temporal と同じ`, () => {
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
    let dayNumber = getTemporalDayNumber(date);
    let mismatches = 0;
    while (Temporal.PlainDate.compare(date, last) <= 0) {
      const parts = fromDayNumber(dayNumber);
      if (
        parts.year !== date.year ||
        parts.month !== date.month ||
        parts.day !== date.day ||
        toDayNumber(date.year, date.month, date.day) !== dayNumber ||
        getDayOfWeek(dayNumber) !== date.dayOfWeek ||
        getDaysInMonth(date.year, date.month) !== date.daysInMonth ||
        isLeapYear(date.year) !== date.inLeapYear
      ) {
        mismatches += 1;
      }
      date = date.add({ days: 1 });
      dayNumber += 1;
    }
    expect(mismatches).toBe(0);
  });

  it.each([
    '0001-01-01',
    '0001-03-01',
    '1582-10-04',
    '1582-10-15',
    '9999-12-31',
  ])('扱う範囲の端と暦の切り替わりの日（%s）も Temporal と同じ', (value) => {
    const date = Temporal.PlainDate.from(value);
    const dayNumber = getTemporalDayNumber(date);
    expect(toDayNumber(date.year, date.month, date.day)).toBe(dayNumber);
    expect(fromDayNumber(dayNumber)).toEqual({
      year: date.year,
      month: date.month,
      day: date.day,
    });
    expect(getDayOfWeek(dayNumber)).toBe(date.dayOfWeek);
  });

  it('うるう年の規則（4で割り切れ、100で割り切れない。400で割り切れる年はうるう年）', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2026)).toBe(false);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(2400)).toBe(true);
  });

  describe('isValidDateParts', () => {
    it('実在する日付で、0001〜9999 年なら true', () => {
      expect(isValidDateParts(2024, 2, 29)).toBe(true);
      expect(isValidDateParts(1, 1, 1)).toBe(true);
      expect(isValidDateParts(9999, 12, 31)).toBe(true);
    });

    it('実在しない日付、範囲の外の年、整数でない値は false', () => {
      expect(isValidDateParts(2026, 2, 29)).toBe(false);
      expect(isValidDateParts(2026, 4, 31)).toBe(false);
      expect(isValidDateParts(2026, 13, 1)).toBe(false);
      expect(isValidDateParts(2026, 0, 1)).toBe(false);
      expect(isValidDateParts(2026, 1, 0)).toBe(false);
      expect(isValidDateParts(0, 1, 1)).toBe(false);
      expect(isValidDateParts(10000, 1, 1)).toBe(false);
      expect(isValidDateParts(2026, 1.5, 1)).toBe(false);
      expect(isValidDateParts(Number.NaN, 1, 1)).toBe(false);
    });
  });
});
