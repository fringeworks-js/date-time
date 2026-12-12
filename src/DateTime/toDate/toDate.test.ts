import type { DateTime } from '../types';
import toDate from './toDate';

describe('toDate', () => {
  it('デフォルトはローカルの日時（テストは Asia/Tokyo）', () => {
    expect(toDate('2026-12-03T20:30:00' as DateTime).toISOString()).toBe(
      '2026-12-03T11:30:00.000Z',
    );
  });

  it('timeZone を指定できる。夏時間で飛ぶ時刻は後ろへずらす', () => {
    expect(
      toDate('2026-03-08T02:30:00' as DateTime, {
        timeZone: 'America/New_York',
      }).toISOString(),
    ).toBe('2026-03-08T07:30:00.000Z');
  });

  it('0〜99 年も1900年代にしない', () => {
    expect(
      toDate('0050-06-01T00:00:00' as DateTime, {
        timeZone: 'UTC',
      }).toISOString(),
    ).toBe('0050-06-01T00:00:00.000Z');
  });

  it('正しくないタイムゾーンは RangeError', () => {
    expect(() =>
      toDate('2026-12-03T20:30:00' as DateTime, { timeZone: 'Mars/Base' }),
    ).toThrow(RangeError);
  });
});
