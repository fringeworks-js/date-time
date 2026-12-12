import type { CalendarDate } from '../types';
import getDayOfWeek from './getDayOfWeek';

describe('getDayOfWeek', () => {
  it('ISO 8601 の曜日（1 が月曜、7 が日曜）を返す', () => {
    expect(getDayOfWeek('2026-11-30' as CalendarDate)).toBe(1);
    expect(getDayOfWeek('2026-12-03' as CalendarDate)).toBe(4);
    expect(getDayOfWeek('2026-12-06' as CalendarDate)).toBe(7);
  });
});
