import toIsoString from './toIsoString';

describe('toIsoString', () => {
  it('ISO 8601 の文字列にする', () => {
    expect(toIsoString(15)).toBe('P1Y3M');
    expect(toIsoString(12)).toBe('P1Y');
    expect(toIsoString(3)).toBe('P3M');
    expect(toIsoString(0)).toBe('P0M');
    expect(toIsoString(-15)).toBe('-P1Y3M');
  });

  it('正しくない長さは RangeError', () => {
    expect(() => toIsoString(0.5)).toThrow(RangeError);
  });
});
