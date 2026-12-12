import isValid from './isValid';

describe('isValid', () => {
  it('1〜4 の整数は true、それ以外は false', () => {
    expect([1, 2, 3, 4].every(isValid)).toBe(true);
    expect(isValid(0)).toBe(false);
    expect(isValid(5)).toBe(false);
    expect(isValid('1')).toBe(false);
  });
});
