import type { Instant } from '../types';
import toDateTime from './toDateTime';

describe('toDateTime', () => {
  it('デフォルトはローカルの日時（テストは Asia/Tokyo）。ミリ秒は切り捨てる', () => {
    expect(toDateTime('2026-12-03T11:30:00.999Z' as Instant)).toBe(
      '2026-12-03T20:30:00',
    );
  });

  it('timeZone を指定できる', () => {
    expect(
      toDateTime('2026-12-03T11:30:00.000Z' as Instant, {
        timeZone: 'America/New_York',
      }),
    ).toBe('2026-12-03T06:30:00');
  });

  it('読んだ日時が範囲を外れたら RangeError', () => {
    expect(() =>
      toDateTime('0001-01-01T03:00:00.000Z' as Instant, {
        timeZone: 'America/New_York',
      }),
    ).toThrow('The resulting DateTime is out of range.');
  });
});
