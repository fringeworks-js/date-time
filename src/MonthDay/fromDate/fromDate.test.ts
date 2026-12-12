import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルの月日（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2026-12-03T16:00:00Z'))).toBe('12-04');
  });
});
