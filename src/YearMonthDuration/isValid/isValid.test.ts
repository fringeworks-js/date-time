import isValid from './isValid';

describe('isValid', () => {
  it('安全な整数は true（負の数も）', () => {
    expect(isValid(15)).toBe(true);
    expect(isValid(-12)).toBe(true);
  });

  it.each([1.5, 'P1Y', null])('%s は false', (value) => {
    expect(isValid(value)).toBe(false);
  });
});
