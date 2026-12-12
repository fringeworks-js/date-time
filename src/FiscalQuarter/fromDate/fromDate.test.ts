import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルで読んだ日付の四半期（テストは Asia/Tokyo）', () => {
    expect(fromDate(new Date('2026-03-31T20:00:00Z'))).toBe('2026-Q1');
  });
});
