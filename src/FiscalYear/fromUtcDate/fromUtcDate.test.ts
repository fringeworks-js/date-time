import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC で読んだ日付の年度', () => {
    expect(fromUtcDate(new Date('2026-03-31T20:00:00Z'))).toBe(2025);
    expect(
      fromUtcDate(new Date('2026-03-31T20:00:00Z'), { startMonth: 1 }),
    ).toBe(2026);
  });
});
