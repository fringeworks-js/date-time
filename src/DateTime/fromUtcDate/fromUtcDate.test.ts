import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC の日時として読む', () => {
    expect(fromUtcDate(new Date('2026-12-03T11:30:15.5Z'))).toBe(
      '2026-12-03T11:30:15',
    );
  });

  it('正しくない Date は RangeError', () => {
    expect(() => fromUtcDate(new Date(Number.NaN))).toThrow(RangeError);
    expect(() => fromUtcDate(new Date('+010000-01-01T00:00:00Z'))).toThrow(
      RangeError,
    );
  });
});
