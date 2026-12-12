import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('今年度（テストは Asia/Tokyo）', () => {
    // 東京では 2026-04-01T05:00
    vi.setSystemTime(new Date('2026-03-31T20:00:00Z'));
    expect(now()).toBe(2026);
    expect(now({ timeZone: 'UTC' })).toBe(2025);
    expect(now({ dayStartHour: 6 })).toBe(2025);
    expect(now({ naming: 'endYear' })).toBe(2027);
  });
});
