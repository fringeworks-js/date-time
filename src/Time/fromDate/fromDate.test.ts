import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルの時刻（テストは Asia/Tokyo）。1秒より細かい値は切り捨てる', () => {
    expect(fromDate(new Date('2026-12-03T11:30:15.999Z'))).toBe('20:30:15');
  });

  it('正しくない Date は RangeError', () => {
    expect(() => fromDate(new Date(Number.NaN))).toThrow(
      'Invalid Time: Invalid Date. Expected a valid Date.',
    );
    expect(() => fromDate('2026' as unknown as Date)).toThrow(RangeError);
  });
});
