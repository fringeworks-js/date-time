import isValid from './isValid';

describe('isValid', () => {
  it('1〜7 の整数は true', () => {
    expect(isValid(1)).toBe(true);
    expect(isValid(7)).toBe(true);
  });

  it.each([0, 8, 1.5, '1', null])('%s は false', (value) => {
    expect(isValid(value)).toBe(false);
  });
});
