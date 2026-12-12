import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC で読んだ日付の四半期', () => {
    expect(fromUtcDate(new Date('2026-03-31T20:00:00Z'))).toBe('2025-Q4');
  });
});
