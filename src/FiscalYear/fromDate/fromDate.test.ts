import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルで読んだ日付の年度（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2026-03-31T20:00:00Z'))).toBe(2026);
    expect(fromDate(new Date('2026-03-24T20:00:00Z'), { closingDay: 20 })).toBe(
      2026,
    );
  });
});
