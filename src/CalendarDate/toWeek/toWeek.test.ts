import type { CalendarDate } from '../types';
import toWeek from './toWeek';

describe('toWeek', () => {
  it('日付がどの ISO の週か', () => {
    expect(toWeek('2026-12-03' as CalendarDate)).toBe('2026-W49');
    expect(toWeek('2027-01-01' as CalendarDate)).toBe('2026-W53');
  });
});
