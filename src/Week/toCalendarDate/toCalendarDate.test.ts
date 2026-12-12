import type { Week } from '../types';
import toCalendarDate from './toCalendarDate';

describe('toCalendarDate', () => {
  it('週の中のその曜日の日付', () => {
    expect(toCalendarDate('2026-W53' as Week, 1)).toBe('2026-12-28');
    expect(toCalendarDate('2026-W53' as Week, 5)).toBe('2027-01-01');
    expect(toCalendarDate('2026-W53' as Week, 0)).toBe('2027-01-03');
  });

  it('正しくない曜日・範囲を外れる日付は RangeError', () => {
    expect(() => toCalendarDate('2026-W53' as Week, 8 as 7)).toThrow(
      RangeError,
    );
    expect(() => toCalendarDate('9999-W52' as Week, 7)).toThrow(RangeError);
  });
});
