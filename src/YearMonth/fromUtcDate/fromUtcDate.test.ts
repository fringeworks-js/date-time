import fromUtcDate from './fromUtcDate';

describe('fromUtcDate', () => {
  it('UTC でどの月かを返す', () => {
    // 東京では 2027年1月だが、UTC では 2026年12月
    expect(fromUtcDate(new Date('2026-12-31T20:00:00Z'))).toBe('2026-12');
  });
});
