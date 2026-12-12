import type { CalendarDate } from '../types';
import getStartOfMonth from './getStartOfMonth';

describe('getStartOfMonth', () => {
  it('その月の1日を返す', () => {
    expect(getStartOfMonth('2026-12-03' as CalendarDate)).toBe('2026-12-01');
    expect(getStartOfMonth('2026-12-01' as CalendarDate)).toBe('2026-12-01');
  });
});
