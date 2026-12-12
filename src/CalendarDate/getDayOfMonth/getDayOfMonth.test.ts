import type { CalendarDate } from '../types';
import getDayOfMonth from './getDayOfMonth';

describe('getDayOfMonth', () => {
  it('日の数を返す', () => {
    expect(getDayOfMonth('2026-12-03' as CalendarDate)).toBe(3);
    expect(getDayOfMonth('2026-12-31' as CalendarDate)).toBe(31);
  });
});
