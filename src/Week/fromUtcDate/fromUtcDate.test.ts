import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC で読んだ日付の週', () => {
    expect(fromUtcDate(new Date('2027-01-03T20:00:00Z'))).toBe('2026-W53');
  });
});
