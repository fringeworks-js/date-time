import type { YearMonth } from '../types';
import getMonthsBetween from './getMonthsBetween';

const yearMonth = (value: string) => value as YearMonth;

describe('getMonthsBetween', () => {
  it('月の差（end - start）を返す', () => {
    expect(getMonthsBetween(yearMonth('2026-11'), yearMonth('2027-02'))).toBe(
      3,
    );
    expect(getMonthsBetween(yearMonth('2027-02'), yearMonth('2026-11'))).toBe(
      -3,
    );
    expect(getMonthsBetween(yearMonth('2026-12'), yearMonth('2026-12'))).toBe(
      0,
    );
    expect(getMonthsBetween(yearMonth('0001-01'), yearMonth('9999-12'))).toBe(
      119987,
    );
  });
});
