import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC でどの日かを返す', () => {
    // 東京では 2026-12-03T08:00 だが、UTC では 12月2日
    expect(fromUtcDate(new Date('2026-12-02T23:00:00Z'))).toBe('2026-12-02');
  });

  it('正しくない Date は RangeError', () => {
    expect(() => fromUtcDate(new Date(Number.NaN))).toThrow(RangeError);
  });
});
