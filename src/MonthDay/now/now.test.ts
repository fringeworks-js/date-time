import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T16:30:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('デフォルトはローカルの今日の月日（テストは Asia/Tokyo）', () => {
    expect(now()).toBe('12-04');
  });

  it('timeZone と dayStartHour を指定できる', () => {
    expect(now({ timeZone: 'UTC' })).toBe('12-03');
    expect(now({ dayStartHour: 2 })).toBe('12-03');
  });
});
