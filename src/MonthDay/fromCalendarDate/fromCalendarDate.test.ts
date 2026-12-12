import type { CalendarDate } from '../../CalendarDate/types';
import fromCalendarDate from './fromCalendarDate';

describe('fromCalendarDate', () => {
  it('日付の月日', () => {
    expect(fromCalendarDate('2024-02-29' as CalendarDate)).toBe('02-29');
  });
});
