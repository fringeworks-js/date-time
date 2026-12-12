import type { DateTime } from '../types';
import toCalendarDate from './toCalendarDate';

describe('toCalendarDate', () => {
  it('日付の部分を返す', () => {
    expect(toCalendarDate('2026-12-04T01:30:00' as DateTime)).toBe(
      '2026-12-04',
    );
  });

  it('dayStartHour より前の時刻は前の日', () => {
    expect(
      toCalendarDate('2026-12-04T01:30:00' as DateTime, { dayStartHour: 4 }),
    ).toBe('2026-12-03');
    expect(
      toCalendarDate('2026-12-04T04:00:00' as DateTime, { dayStartHour: 4 }),
    ).toBe('2026-12-04');
  });

  it('正しくない区切り・範囲を外れる日付は RangeError', () => {
    expect(() =>
      toCalendarDate('2026-12-04T01:30:00' as DateTime, { dayStartHour: 24 }),
    ).toThrow(RangeError);
    expect(() =>
      toCalendarDate('0001-01-01T01:30:00' as DateTime, { dayStartHour: 4 }),
    ).toThrow(RangeError);
  });
});
