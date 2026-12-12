import type { DayOfWeek } from '../types';
import compare from './compare';

describe('compare', () => {
  it('デフォルトは日曜始まり', () => {
    expect(compare(7, 1)).toBe(-1);
    expect(compare(6, 1)).toBe(1);
    expect(compare(3, 3)).toBe(0);
  });

  it('weekStartsOn から数える（0 も日曜）', () => {
    expect(compare(7, 1, { weekStartsOn: 1 })).toBe(1);
    expect(compare(7, 1, { weekStartsOn: 0 })).toBe(-1);
  });

  it('並べ替えに使える', () => {
    const days: DayOfWeek[] = [3, 7, 1, 6];
    expect(days.sort(compare)).toEqual([7, 1, 3, 6]);
  });

  it('正しくない曜日・weekStartsOn は RangeError', () => {
    expect(() => compare(0 as DayOfWeek, 1)).toThrow('Invalid a: 0.');
    expect(() => compare(1, 0 as DayOfWeek)).toThrow('Invalid b: 0.');
    expect(() => compare(1, 2, { weekStartsOn: 8 as DayOfWeek })).toThrow(
      'Invalid weekStartsOn: 8.',
    );
  });
});
