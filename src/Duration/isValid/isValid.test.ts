import isValid from './isValid';

describe('isValid', () => {
  it('安全な整数は true（負の数も）', () => {
    expect(isValid(5400)).toBe(true);
    expect(isValid(-60)).toBe(true);
    expect(isValid(0)).toBe(true);
  });

  it.each([1.5, Number.MAX_SAFE_INTEGER + 1, Number.NaN, 'PT1H', null])(
    '%s は false',
    (value) => {
      expect(isValid(value)).toBe(false);
    },
  );
});
