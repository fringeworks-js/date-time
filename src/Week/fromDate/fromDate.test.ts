import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルで読んだ日付の週（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2027-01-03T20:00:00Z'))).toBe('2027-W01');
  });
});
