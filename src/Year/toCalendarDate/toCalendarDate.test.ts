import type { MonthDay } from '../../MonthDay/types';
import toCalendarDate from './toCalendarDate';

describe('toCalendarDate', () => {
  it('その年の月日の日付にする', () => {
    expect(toCalendarDate(2026, '12-03' as MonthDay)).toBe('2026-12-03');
  });

  it('2月29日は、うるう年でない年はデフォルトで2月28日', () => {
    expect(toCalendarDate(2027, '02-29' as MonthDay)).toBe('2027-02-28');
    expect(toCalendarDate(2027, '02-29' as MonthDay, { leapDay: 'mar1' })).toBe(
      '2027-03-01',
    );
  });

  it('正しくない年は RangeError', () => {
    expect(() => toCalendarDate(10000, '12-03' as MonthDay)).toThrow(
      RangeError,
    );
  });
});
