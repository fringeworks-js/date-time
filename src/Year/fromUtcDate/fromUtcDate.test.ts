import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC の年', () => {
    expect(fromUtcDate(new Date('2026-12-31T20:00:00Z'))).toBe(2026);
  });
});
