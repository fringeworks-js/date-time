import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('今週（テストは Asia/Tokyo）', () => {
    // 東京では 2027-01-04T05:00（月曜）
    vi.setSystemTime(new Date('2027-01-03T20:00:00Z'));
    expect(now()).toBe('2027-W01');
    expect(now({ timeZone: 'UTC' })).toBe('2026-W53');
  });
});
