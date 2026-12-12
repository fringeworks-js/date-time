import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('ローカル（テストは Asia/Tokyo）・timeZone の場所の今年', () => {
    // 東京では 2027-01-01T05:00
    vi.setSystemTime(new Date('2026-12-31T20:00:00Z'));
    expect(now()).toBe(2027);
    expect(now({ timeZone: 'UTC' })).toBe(2026);
    expect(now({ dayStartHour: 6 })).toBe(2026);
  });
});
