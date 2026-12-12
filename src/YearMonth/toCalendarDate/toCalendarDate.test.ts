import type { YearMonth } from '../types';
import toCalendarDate from './toCalendarDate';

const yearMonth = (value: string) => value as YearMonth;

describe('toCalendarDate', () => {
  it('月の中の日を指す', () => {
    expect(toCalendarDate(yearMonth('2026-12'), 1)).toBe('2026-12-01');
    expect(toCalendarDate(yearMonth('2026-12'), 25)).toBe('2026-12-25');
  });

  it('その月の日数より大きい日は末日にする', () => {
    expect(toCalendarDate(yearMonth('2026-02'), 31)).toBe('2026-02-28');
    expect(toCalendarDate(yearMonth('2024-02'), 30)).toBe('2024-02-29');
    expect(toCalendarDate(yearMonth('2026-04'), 31)).toBe('2026-04-30');
  });

  it("'last' は末日", () => {
    expect(toCalendarDate(yearMonth('2026-02'), 'last')).toBe('2026-02-28');
    expect(toCalendarDate(yearMonth('2026-12'), 'last')).toBe('2026-12-31');
  });

  it('1〜31 の整数でも last でもない日は RangeError', () => {
    expect(() => toCalendarDate(yearMonth('2026-12'), 0)).toThrow(
      "Invalid day: 0. Expected an integer from 1 to 31, or 'last'.",
    );
    expect(() => toCalendarDate(yearMonth('2026-12'), 32)).toThrow(RangeError);
    expect(() => toCalendarDate(yearMonth('2026-12'), 1.5)).toThrow(RangeError);
  });
});
