import type { CalendarDate } from '../types';
import toMonthDay from './toMonthDay';

describe('toMonthDay', () => {
  it('日付の月日', () => {
    expect(toMonthDay('2026-12-03' as CalendarDate)).toBe('12-03');
  });
});
