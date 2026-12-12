import compare from './compare';

describe('compare', () => {
  it('長さを比べる', () => {
    expect(compare(12, 15)).toBe(-1);
    expect(compare(15, 15)).toBe(0);
    expect(compare(15, 12)).toBe(1);
  });
});
