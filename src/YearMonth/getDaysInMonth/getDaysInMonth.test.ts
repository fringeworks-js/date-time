import type { YearMonth } from '../types';
import getDaysInMonth from './getDaysInMonth';

const yearMonth = (value: string) => value as YearMonth;

describe('getDaysInMonth', () => {
  it('月の日数を返す', () => {
    expect(getDaysInMonth(yearMonth('2026-12'))).toBe(31);
    expect(getDaysInMonth(yearMonth('2026-04'))).toBe(30);
    expect(getDaysInMonth(yearMonth('2026-02'))).toBe(28);
    expect(getDaysInMonth(yearMonth('2024-02'))).toBe(29);
    expect(getDaysInMonth(yearMonth('1900-02'))).toBe(28);
    expect(getDaysInMonth(yearMonth('2000-02'))).toBe(29);
  });
});
