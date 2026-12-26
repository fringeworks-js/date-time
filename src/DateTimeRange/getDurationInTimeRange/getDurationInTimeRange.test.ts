import { createRandom, randomInt } from '../../../test/random';
import { minuteRange, naiveMinutes } from '../../../test/timeRange';
import type { DateTime } from '../../DateTime/types';
import type { DateTimeRange } from '../types';
import getDurationInTimeRange from './getDurationInTimeRange';

const r = (start: string, end: string) => ({ start, end }) as DateTimeRange;

describe('getDurationInTimeRange', () => {
  it('シフトのうち深夜（22:00〜05:00）に当たる時間', () => {
    const night = minuteRange(22 * 60, 5 * 60);
    expect(
      getDurationInTimeRange(
        r('2026-12-03T20:00:00', '2026-12-04T06:00:00'),
        night,
      ),
    ).toBe(7 * 3_600_000);
    // 前の日に始まった時間帯にかかる
    expect(
      getDurationInTimeRange(
        r('2026-12-04T03:00:00', '2026-12-04T10:00:00'),
        night,
      ),
    ).toBe(2 * 3_600_000);
    // 何日も続く範囲
    expect(
      getDurationInTimeRange(
        r('2026-12-01T00:00:00', '2026-12-04T00:00:00'),
        night,
      ),
    ).toBe(3 * 7 * 3_600_000);
    expect(
      getDurationInTimeRange(
        r('2026-12-03T10:00:00', '2026-12-03T12:00:00'),
        night,
      ),
    ).toBe(0);
  });

  it('1分ずつ数えた結果と同じ（抜き取り）', () => {
    const random = createRandom(7202);
    const base = Date.UTC(2026, 11, 3);
    const toDateTime = (minutes: number) =>
      new Date(base + minutes * 60_000).toISOString().slice(0, 19) as DateTime;
    for (let i = 0; i < 300; i += 1) {
      const band = minuteRange(
        randomInt(random, 0, 9) === 0 ? null : randomInt(random, 0, 1439),
        randomInt(random, 0, 9) === 0 ? null : randomInt(random, 0, 1439),
      );
      const inBand = naiveMinutes(band);
      const start = randomInt(random, 0, 3 * 1440);
      const end = start + randomInt(random, 0, 3 * 1440);
      let expected = 0;
      for (let m = start; m < end; m += 1) {
        if (inBand[m % 1440]) {
          expected += 60_000;
        }
      }
      expect(
        getDurationInTimeRange(
          { start: toDateTime(start), end: toDateTime(end) },
          band,
        ),
      ).toBe(expected);
    }
  });
});
