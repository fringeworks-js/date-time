import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('今の四半期（テストは Asia/Tokyo）', () => {
    // 東京では 2026-04-01T05:00
    vi.setSystemTime(new Date('2026-03-31T20:00:00Z'));
    expect(now()).toBe('2026-Q1');
    expect(now({ timeZone: 'UTC' })).toBe('2025-Q4');
    expect(now({ startMonth: 1 })).toBe('2026-Q2');
  });
});
