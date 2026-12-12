import type { Month } from '../types';
import getMaxDayOfMonth from './getMaxDayOfMonth';

describe('getMaxDayOfMonth', () => {
  it('月の最大の日数（2月は 29）', () => {
    expect(
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) =>
        getMaxDayOfMonth(month as Month),
      ),
    ).toEqual([31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]);
  });

  it('正しくない月は RangeError', () => {
    expect(() => getMaxDayOfMonth(13 as Month)).toThrow(RangeError);
  });
});
