import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import fromDateTime from './fromDateTime';

const base = '2026-12-31' as CalendarDate;

describe('fromDateTime', () => {
  it('基準の日の0時から数える', () => {
    expect(fromDateTime('2027-01-01T01:30:00' as DateTime, base)).toBe(
      '25:30:00',
    );
    expect(fromDateTime('2026-12-31T00:00:00' as DateTime, base)).toBe(
      '00:00:00',
    );
    expect(fromDateTime('2027-01-01T23:59:59' as DateTime, base)).toBe(
      '47:59:59',
    );
  });

  it('基準の日の0時〜翌日の23:59:59 の外は RangeError', () => {
    expect(() => fromDateTime('2026-12-30T23:59:59' as DateTime, base)).toThrow(
      'Invalid ExtendedTime: "2026-12-30T23:59:59". Expected a date-time from 2026-12-31T00:00:00 to the next day 23:59:59.',
    );
    expect(() => fromDateTime('2027-01-02T00:00:00' as DateTime, base)).toThrow(
      RangeError,
    );
  });
});
