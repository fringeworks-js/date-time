import compare from './compare';

describe('compare', () => {
  it('長さを比べる', () => {
    expect(compare(60, 3600)).toBe(-1);
    expect(compare(60, 60)).toBe(0);
    expect(compare(-60, -3600)).toBe(1);
    expect([3600, -60, 60].sort(compare)).toEqual([-60, 60, 3600]);
  });
});
