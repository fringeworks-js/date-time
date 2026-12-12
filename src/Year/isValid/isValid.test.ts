import isValid from './isValid';

describe('isValid', () => {
  it('1〜9999 の整数は true', () => {
    expect(isValid(1)).toBe(true);
    expect(isValid(2026)).toBe(true);
    expect(isValid(9999)).toBe(true);
  });

  it('範囲の外・整数でない数・数でない値は false', () => {
    expect(isValid(0)).toBe(false);
    expect(isValid(10000)).toBe(false);
    expect(isValid(2026.5)).toBe(false);
    expect(isValid(Number.NaN)).toBe(false);
    expect(isValid('2026')).toBe(false);
  });
});
