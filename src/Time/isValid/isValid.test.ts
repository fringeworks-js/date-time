import isValid from './isValid';

describe('isValid', () => {
  it('00:00:00〜23:59:59 は true', () => {
    expect(isValid('00:00:00')).toBe(true);
    expect(isValid('23:59:59')).toBe(true);
  });

  it.each([
    '20:30',
    '24:00:00',
    '25:00:00',
    '20:60:00',
    '20:30:60',
    '2:30:00',
    2030,
  ])('%s は false', (value) => {
    expect(isValid(value)).toBe(false);
  });
});
