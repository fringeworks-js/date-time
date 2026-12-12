import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルの年（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2026-12-31T20:00:00Z'))).toBe(2027);
  });
});
