import getMonths from './getMonths';

describe('getMonths', () => {
  it('デフォルトは4月始まり', () => {
    expect(getMonths(1)).toEqual([4, 5, 6]);
    expect(getMonths(4)).toEqual([1, 2, 3]);
  });

  it('startMonth で始まりの月を変えられる', () => {
    expect(getMonths(1, { startMonth: 1 })).toEqual([1, 2, 3]);
    expect(getMonths(2, { startMonth: 11 })).toEqual([2, 3, 4]);
  });

  it('正しくない番号は RangeError', () => {
    expect(() => getMonths(0 as 1)).toThrow(RangeError);
  });
});
