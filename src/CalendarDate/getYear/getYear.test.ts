import type { CalendarDate } from '../types';
import getYear from './getYear';

describe('getYear', () => {
  it('年の数を返す', () => {
    expect(getYear('2026-12-03' as CalendarDate)).toBe(2026);
    expect(getYear('0001-01-01' as CalendarDate)).toBe(1);
  });
});
