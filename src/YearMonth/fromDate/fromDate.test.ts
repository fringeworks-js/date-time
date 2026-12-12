import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルでどの月かを返す（テストは Asia/Tokyo）', () => {
    // 東京では 2027-01-01T05:00
    expect(fromDate(new Date('2026-12-31T20:00:00Z'))).toBe('2027-01');
  });

  it('正しくない Date は RangeError', () => {
    expect(() => fromDate(new Date(Number.NaN))).toThrow(
      'Invalid YearMonth: Invalid Date. Expected a valid Date.',
    );
  });
});
