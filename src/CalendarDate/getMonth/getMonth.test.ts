import type { CalendarDate } from '../types';
import getMonth from './getMonth';

describe('getMonth', () => {
  it('月の数を 1 から数えて返す', () => {
    expect(getMonth('2026-01-03' as CalendarDate)).toBe(1);
    expect(getMonth('2026-12-03' as CalendarDate)).toBe(12);
  });
});
