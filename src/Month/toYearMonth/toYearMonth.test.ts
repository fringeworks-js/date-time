import type { Month } from '../types';
import toYearMonth from './toYearMonth';

describe('toYearMonth', () => {
  it('その年の年月にする', () => {
    expect(toYearMonth(12, 2026)).toBe('2026-12');
    expect(toYearMonth(1, 1)).toBe('0001-01');
  });

  it('正しくない月・年は RangeError', () => {
    expect(() => toYearMonth(0 as Month, 2026)).toThrow(RangeError);
    expect(() => toYearMonth(12, 10000)).toThrow(RangeError);
  });
});
