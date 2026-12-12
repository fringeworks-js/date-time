import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-30T16:30:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('デフォルトはローカルの今日の月（テストは Asia/Tokyo）', () => {
    expect(now()).toBe(12);
  });

  it('timeZone と dayStartHour を指定できる', () => {
    expect(now({ timeZone: 'UTC' })).toBe(11);
    expect(now({ dayStartHour: 2 })).toBe(11);
  });
});
