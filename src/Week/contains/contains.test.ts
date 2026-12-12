import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { Week } from '../types';
import contains from './contains';

describe('contains', () => {
  it('日付・日時がその週に入っているか', () => {
    const week = '2026-W53' as Week;
    expect(contains(week, '2027-01-03' as CalendarDate)).toBe(true);
    expect(contains(week, '2027-01-04' as CalendarDate)).toBe(false);
    expect(contains(week, '2026-12-28T00:00:00' as DateTime)).toBe(true);
    expect(contains(week, '2026-12-27T23:59:59' as DateTime)).toBe(false);
  });
});
