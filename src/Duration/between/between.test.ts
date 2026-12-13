import { createRandom, SAMPLE_COUNT } from '../../../test/random';
import { randomPlainDateTime } from '../../../test/randomDateTime';
import type { DateTime } from '../../DateTime/types';
import type { Instant } from '../../Instant/types';
import type { Time } from '../../Time/types';
import between from './between';

describe('between', () => {
  it('時刻の差（日をまたがない）', () => {
    expect(between('20:00:00' as Time, '21:30:00' as Time)).toBe(5400);
    expect(between('23:00:00' as Time, '01:00:00' as Time)).toBe(-79_200);
  });

  it('日時の差', () => {
    expect(
      between(
        '2026-12-03T22:00:00' as DateTime,
        '2026-12-04T06:30:00' as DateTime,
      ),
    ).toBe(30_600);
  });

  it('瞬間の差は 0 の方へ秒に切り捨てる', () => {
    expect(
      between(
        '2026-12-03T11:30:00.000Z' as Instant,
        '2026-12-03T11:30:01.999Z' as Instant,
      ),
    ).toBe(1);
    expect(
      between(
        '2026-12-03T11:30:01.999Z' as Instant,
        '2026-12-03T11:30:00.000Z' as Instant,
      ),
    ).toBe(-1);
    expect(
      between(
        '2026-12-03T11:30:00.500Z' as Instant,
        '2026-12-03T11:30:00.000Z' as Instant,
      ),
    ).toBe(0);
  });

  it('日時の差が Temporal の until と同じ（抜き取り）', () => {
    const random = createRandom(602);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDateTime(random);
      const end = randomPlainDateTime(random);
      expect(
        between(start.toString() as DateTime, end.toString() as DateTime),
      ).toBe(start.until(end).total('seconds'));
    }
  });

  it('種類の違う値は RangeError', () => {
    expect(() =>
      between('20:00:00' as Time, '2026-12-03T20:00:00' as unknown as Time),
    ).toThrow('Expected two Times, two DateTimes or two Instants.');
  });

  it('範囲の外（0000 年）の瞬間は RangeError', () => {
    expect(() =>
      between(
        '0000-06-01T00:00:00.000Z' as Instant,
        '2026-01-01T00:00:00.000Z' as Instant,
      ),
    ).toThrow(RangeError);
  });
});
