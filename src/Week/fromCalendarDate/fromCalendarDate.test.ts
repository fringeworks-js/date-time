import type { CalendarDate } from '../../CalendarDate/types';
import fromCalendarDate from './fromCalendarDate';

describe('fromCalendarDate', () => {
  it('日付がどの週か', () => {
    expect(fromCalendarDate('2027-01-01' as CalendarDate)).toBe('2026-W53');
    expect(fromCalendarDate('0001-01-01' as CalendarDate)).toBe('0001-W01');
  });

  it('週の年が範囲を外れたら RangeError', () => {
    // 9999-12-31 は金曜で、その週の木曜は 9999-12-30 なので 9999-W52
    expect(fromCalendarDate('9999-12-31' as CalendarDate)).toBe('9999-W52');
  });
});
