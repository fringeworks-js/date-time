import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルの月を 1 から数える（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2026-11-30T16:00:00Z'))).toBe(12);
  });

  it('正しくない Date は RangeError', () => {
    expect(() => fromDate(new Date(Number.NaN))).toThrow(RangeError);
  });
});
