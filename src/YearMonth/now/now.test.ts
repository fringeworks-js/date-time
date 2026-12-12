import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('timeZone を省くと、ローカルの今月（テストは Asia/Tokyo）', () => {
    // 東京では 2027-01-01T05:00
    vi.setSystemTime(new Date('2026-12-31T20:00:00Z'));
    expect(now()).toBe('2027-01');
    expect(now({ timeZone: 'UTC' })).toBe('2026-12');
  });

  it('dayStartHour より前の時刻は前の日として数える', () => {
    // 東京では 2027-01-01T03:00
    vi.setSystemTime(new Date('2026-12-31T18:00:00Z'));
    expect(now({ dayStartHour: 4 })).toBe('2026-12');
  });
});
