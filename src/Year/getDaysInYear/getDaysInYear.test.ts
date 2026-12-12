import getDaysInYear from './getDaysInYear';

describe('getDaysInYear', () => {
  it('年の日数', () => {
    expect(getDaysInYear(2024)).toBe(366);
    expect(getDaysInYear(2026)).toBe(365);
  });
});
