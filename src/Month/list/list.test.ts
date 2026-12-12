import type { Month } from '../types';
import list from './list';

describe('list', () => {
  it('デフォルトは1月から', () => {
    expect(list()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it('startMonth から並べる', () => {
    expect(list({ startMonth: 4 })).toEqual([
      4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3,
    ]);
  });

  it('正しくない startMonth は RangeError', () => {
    expect(() => list({ startMonth: 0 as Month })).toThrow(RangeError);
  });
});
