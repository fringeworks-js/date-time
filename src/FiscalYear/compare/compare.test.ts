import compare from './compare';

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(compare(2025, 2026)).toBe(-1);
    expect(compare(2026, 2026)).toBe(0);
    expect(compare(2027, 2026)).toBe(1);
  });
});
