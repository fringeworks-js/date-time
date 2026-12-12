import isValid from './isValid';

describe('isValid', () => {
  it('年・年月・日付の形で実在する値は true', () => {
    expect(isValid('2026')).toBe(true);
    expect(isValid('2026-12')).toBe(true);
    expect(isValid('2024-02-29')).toBe(true);
  });

  it.each(['0000', '2026-13', '2026-02-30', '26', '2026-12-03T20:30', 2026])(
    '%s は false',
    (value) => {
      expect(isValid(value)).toBe(false);
    },
  );
});
