import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルの曜日で、日曜は 7（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2026-12-05T16:00:00Z'))).toBe(7);
  });
});
