import isValid from './isValid';

describe('isValid', () => {
  it('1〜12 の整数は true', () => {
    expect(isValid(1)).toBe(true);
    expect(isValid(12)).toBe(true);
  });

  it.each([0, 13, 1.5, '12', null])('%s は false', (value) => {
    expect(isValid(value)).toBe(false);
  });
});
