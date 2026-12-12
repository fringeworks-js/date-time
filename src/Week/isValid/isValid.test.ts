import isValid from './isValid';

describe('isValid', () => {
  it('持つ形で、その年に実在する週は true', () => {
    expect(isValid('2026-W49')).toBe(true);
    expect(isValid('2026-W53')).toBe(true);
    expect(isValid('0001-W01')).toBe(true);
  });

  it.each([
    '2027-W53',
    '2026-W00',
    '2026-W54',
    '0000-W01',
    '2026-W9',
    '2026W49',
    '2026-w49',
  ])('ほかの形・実在しない週は false（%s）', (value) => {
    expect(isValid(value)).toBe(false);
  });

  it('文字列でなければ false', () => {
    expect(isValid(1)).toBe(false);
  });
});
