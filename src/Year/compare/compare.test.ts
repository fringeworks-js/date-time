import compare from './compare';

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(compare(2025, 2026)).toBe(-1);
    expect(compare(2026, 2026)).toBe(0);
    expect(compare(2027, 2026)).toBe(1);
    expect([2026, 999, 2000].sort(compare)).toEqual([999, 2000, 2026]);
  });
});
