import fromDate from './fromDate';

describe('fromDate', () => {
  it('ローカルでどの日かを返す（テストは Asia/Tokyo）', () => {
    // 東京では 2026-12-03T08:00
    expect(fromDate(new Date('2026-12-02T23:00:00Z'))).toBe('2026-12-03');
    expect(fromDate(new Date(2026, 11, 3))).toBe('2026-12-03');
  });

  it('0〜99 年も読める', () => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(50);
    expect(fromDate(date)).toBe('0050-01-01');
  });

  it('正しくない Date・0001〜9999 年を外れる Date は RangeError', () => {
    expect(() => fromDate(new Date(Number.NaN))).toThrow(
      'Invalid CalendarDate: Invalid Date. Expected a valid Date.',
    );
    expect(() => fromDate(new Date('+010000-01-01T00:00:00Z'))).toThrow(
      'The resulting CalendarDate is out of range.',
    );
  });
});
