import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T11:30:45.678Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('デフォルトはローカルの分まで（テストは Asia/Tokyo）', () => {
    expect(now()).toBe('2026-12-03T20:30:00');
  });

  it('timeZone と smallestUnit を指定できる', () => {
    expect(now({ timeZone: 'UTC', smallestUnit: 'second' })).toBe(
      '2026-12-03T11:30:45',
    );
  });

  it('正しくない smallestUnit は RangeError', () => {
    expect(() => now({ smallestUnit: 'hour' as unknown as 'minute' })).toThrow(
      "Invalid smallestUnit: \"hour\". Expected 'minute' or 'second'.",
    );
  });
});
