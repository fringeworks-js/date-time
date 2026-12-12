import isValid from './isValid';

describe('isValid', () => {
  it('00:00:00〜47:59:59 は true', () => {
    expect(isValid('00:00:00')).toBe(true);
    expect(isValid('25:30:00')).toBe(true);
    expect(isValid('47:59:59')).toBe(true);
  });

  it.each(['48:00:00', '25:30', '25:60:00', '100:00:00', null])(
    '%s は false',
    (value) => {
      expect(isValid(value)).toBe(false);
    },
  );
});
