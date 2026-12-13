import isValid from './isValid';

describe('isValid', () => {
  it('持つ形の瞬間は true', () => {
    expect(isValid('2026-12-03T11:30:00.000Z')).toBe(true);
    expect(isValid('0001-01-01T00:00:00.000Z')).toBe(true);
  });

  it.each([
    '2026-12-03T11:30:00Z',
    '2026-12-03T11:30:00.0Z',
    '2026-12-03T20:30:00.000+09:00',
    '2026-12-03T11:30:00.000',
    '2026-02-29T00:00:00.000Z',
    '2026-12-03T24:00:00.000Z',
    '+010000-01-01T00:00:00.000Z',
    '0000-06-01T00:00:00.000Z',
  ])('ほかの形・実在しない瞬間は false（%s）', (value) => {
    expect(isValid(value)).toBe(false);
  });

  it('文字列でなければ false', () => {
    expect(isValid(0)).toBe(false);
  });
});
