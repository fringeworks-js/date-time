import isValid from './isValid';

describe('isValid', () => {
  it('1〜9999 の整数は true、それ以外は false', () => {
    expect(isValid(2026)).toBe(true);
    expect(isValid(0)).toBe(false);
    expect(isValid('2026')).toBe(false);
  });
});
