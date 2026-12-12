import type { Month } from '../types';
import getMonthsUntil from './getMonthsUntil';

describe('getMonthsUntil', () => {
  it('次のその月まで何か月か（0〜11）', () => {
    expect(getMonthsUntil(11, 2)).toBe(3);
    expect(getMonthsUntil(2, 11)).toBe(9);
    expect(getMonthsUntil(4, 4)).toBe(0);
  });

  it('正しくない月は RangeError', () => {
    expect(() => getMonthsUntil(0 as Month, 1)).toThrow('Invalid from: 0.');
    expect(() => getMonthsUntil(1, 13 as Month)).toThrow('Invalid to: 13.');
  });
});
