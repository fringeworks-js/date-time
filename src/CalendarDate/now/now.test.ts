import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('timeZone を省くと、ローカルの今日（テストは Asia/Tokyo）', () => {
    // 東京では 2026-12-03T08:00
    vi.setSystemTime(new Date('2026-12-02T23:00:00Z'));
    expect(now()).toBe('2026-12-03');
  });

  it('timeZone の場所の今日', () => {
    vi.setSystemTime(new Date('2026-12-02T23:00:00Z'));
    expect(now({ timeZone: 'UTC' })).toBe('2026-12-02');
    expect(now({ timeZone: 'America/New_York' })).toBe('2026-12-02');
    expect(now({ timeZone: 'local' })).toBe('2026-12-03');
  });

  it('dayStartHour より前の時刻は前の日', () => {
    // 東京では 2026-12-04T03:30
    vi.setSystemTime(new Date('2026-12-03T18:30:00Z'));
    expect(now({ dayStartHour: 4 })).toBe('2026-12-03');
    expect(now({ dayStartHour: 3 })).toBe('2026-12-04');
  });

  it('夏時間の地域でも、壁時計の時刻と区切りを比べる', () => {
    // ニューヨークで夏時間が始まる日の 03:30（02:00〜03:00 が飛ぶ）
    vi.setSystemTime(new Date('2026-03-08T07:30:00Z'));
    expect(now({ timeZone: 'America/New_York', dayStartHour: 4 })).toBe(
      '2026-03-07',
    );
    expect(now({ timeZone: 'America/New_York', dayStartHour: 3 })).toBe(
      '2026-03-08',
    );
  });

  it('正しくない dayStartHour は RangeError', () => {
    expect(() => now({ dayStartHour: -1 })).toThrow(RangeError);
  });
});
