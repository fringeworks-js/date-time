import type { YearMonth } from '../types';
import getMonth from './getMonth';

describe('getMonth', () => {
  it('月の数を 1 から数えて返す', () => {
    expect(getMonth('2026-01' as YearMonth)).toBe(1);
    expect(getMonth('2026-12' as YearMonth)).toBe(12);
  });
});
