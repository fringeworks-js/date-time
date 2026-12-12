import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC の時刻', () => {
    expect(fromUtcDate(new Date('2026-12-03T11:30:15.999Z'))).toBe('11:30:15');
  });
});
