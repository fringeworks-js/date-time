import isValid from './isValid';

describe('isValid', () => {
  it('持つ形で、実在する日時は true', () => {
    expect(isValid('2026-12-03T20:30:00')).toBe(true);
    expect(isValid('0001-01-01T00:00:00')).toBe(true);
    expect(isValid('2024-02-29T23:59:59')).toBe(true);
  });

  it.each([
    '2026-12-03T20:30',
    '2026-12-03 20:30:00',
    '2026-12-03T20:30:00.123',
    '2026-12-03T20:30:00Z',
    '2026-12-03T24:00:00',
    '2026-12-03T20:60:00',
    '2026-02-29T00:00:00',
    '0000-01-01T00:00:00',
    '2026-12-03',
  ])('ほかの形・実在しない日時は false（%s）', (value) => {
    expect(isValid(value)).toBe(false);
  });

  it('文字列でなければ false', () => {
    expect(isValid(new Date())).toBe(false);
  });
});
