import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC の曜日', () => {
    expect(fromUtcDate(new Date('2026-12-05T16:00:00Z'))).toBe(6);
  });
});
