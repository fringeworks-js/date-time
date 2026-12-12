import isValid from './isValid';

describe('isValid', () => {
  it('持つ形の四半期は true', () => {
    expect(isValid('2026-Q1')).toBe(true);
    expect(isValid('0001-Q4')).toBe(true);
  });

  it.each(['2026-Q0', '2026-Q5', '0000-Q1', '2026Q1', '2026-q1', '2026-12'])(
    'ほかの形は false（%s）',
    (value) => {
      expect(isValid(value)).toBe(false);
    },
  );

  it('文字列でなければ false', () => {
    expect(isValid(1)).toBe(false);
  });
});
