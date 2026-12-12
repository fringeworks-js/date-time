import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC の月日', () => {
    expect(fromUtcDate(new Date('2026-12-03T16:00:00Z'))).toBe('12-03');
  });
});
