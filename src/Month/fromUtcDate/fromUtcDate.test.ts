import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC の月を 1 から数える', () => {
    expect(fromUtcDate(new Date('2026-11-30T16:00:00Z'))).toBe(11);
  });
});
