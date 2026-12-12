import getWeeksInYear from './getWeeksInYear';

describe('getWeeksInYear', () => {
  it('その年の週の数', () => {
    expect(getWeeksInYear(2026)).toBe(53);
    expect(getWeeksInYear(2027)).toBe(52);
    expect(getWeeksInYear(2020)).toBe(53);
  });

  it('1〜9999 の整数でない場合は RangeError', () => {
    expect(() => getWeeksInYear(0)).toThrow(RangeError);
  });
});
