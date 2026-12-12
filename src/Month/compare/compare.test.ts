import type { Month } from '../types';
import compare from './compare';

describe('compare', () => {
  it('デフォルトは1月始まり', () => {
    expect(compare(1, 12)).toBe(-1);
    expect(compare(12, 1)).toBe(1);
    expect(compare(5, 5)).toBe(0);
  });

  it('startMonth から数える', () => {
    expect(compare(3, 4, { startMonth: 4 })).toBe(1);
    expect(compare(12, 1, { startMonth: 4 })).toBe(-1);
  });

  it('並べ替えに使える', () => {
    const months: Month[] = [1, 4, 12, 3, 7];
    expect(months.sort((a, b) => compare(a, b, { startMonth: 4 }))).toEqual([
      4, 7, 12, 1, 3,
    ]);
  });

  it('正しくない月・startMonth は RangeError', () => {
    expect(() => compare(0 as Month, 1)).toThrow('Invalid a: 0.');
    expect(() => compare(1, 0 as Month)).toThrow('Invalid b: 0.');
    expect(() => compare(1, 2, { startMonth: 13 as Month })).toThrow(
      'Invalid startMonth: 13. Expected an integer from 1 to 12.',
    );
  });
});
