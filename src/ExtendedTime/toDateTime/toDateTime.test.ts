import type { CalendarDate } from '../../CalendarDate/types';
import type { ExtendedTime } from '../types';
import toDateTime from './toDateTime';

describe('toDateTime', () => {
  it('基準の日付と組み合わせる', () => {
    expect(
      toDateTime('25:30:00' as ExtendedTime, '2026-12-31' as CalendarDate),
    ).toBe('2027-01-01T01:30:00');
    expect(
      toDateTime('09:00:00' as ExtendedTime, '2026-12-03' as CalendarDate),
    ).toBe('2026-12-03T09:00:00');
  });

  it('9999年12月31日より後は RangeError', () => {
    expect(() =>
      toDateTime('24:00:00' as ExtendedTime, '9999-12-31' as CalendarDate),
    ).toThrow(RangeError);
  });
});
