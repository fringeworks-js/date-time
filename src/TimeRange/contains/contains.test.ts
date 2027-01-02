import { createRandom, randomInt } from '../../../test/random';
import { minuteRange, naiveMinutes } from '../../../test/timeRange';
import type { DateTime } from '../../DateTime/types';
import type { Time } from '../../Time/types';
import contains from './contains';

describe('contains', () => {
  it('includeEnd なら、終わりちょうども入る', () => {
    const options = { includeEnd: true };
    const day = minuteRange(9 * 60, 17 * 60);
    expect(contains(day, '17:00:00' as Time, options)).toBe(true);
    expect(contains(day, '17:00:01' as Time, options)).toBe(false);
    expect(contains(day, '2026-12-04T17:00:00' as DateTime, options)).toBe(
      true,
    );
    const night = minuteRange(22 * 60, 2 * 60);
    expect(contains(night, '02:00:00' as Time, options)).toBe(true);
    expect(contains(night, '02:00:01' as Time, options)).toBe(false);
    // 24時ちょうどで終わる範囲では、翌日の0時が終わり
    const midnight = minuteRange(22 * 60, 0);
    expect(contains(midnight, '00:00:00' as Time)).toBe(false);
    expect(contains(midnight, '00:00:00' as Time, options)).toBe(true);
  });

  it('終わりが開いた範囲では、includeEnd で翌日の0時が入らない', () => {
    const range = minuteRange(22 * 60, null);
    expect(contains(range, '00:00:00' as Time, { includeEnd: true })).toBe(
      false,
    );
  });

  it('終わりを含まない', () => {
    const r = minuteRange(9 * 60, 17 * 60);
    expect(contains(r, '09:00:00' as Time)).toBe(true);
    expect(contains(r, '16:59:59' as Time)).toBe(true);
    expect(contains(r, '17:00:00' as Time)).toBe(false);
  });

  it('日をまたぐ範囲・終日・開いた範囲', () => {
    const night = minuteRange(22 * 60, 2 * 60);
    expect(contains(night, '23:00:00' as Time)).toBe(true);
    expect(contains(night, '01:00:00' as Time)).toBe(true);
    expect(contains(night, '02:00:00' as Time)).toBe(false);
    expect(contains(minuteRange(0, 0), '23:59:59' as Time)).toBe(true);
    expect(contains(minuteRange(22 * 60, null), '23:59:59' as Time)).toBe(true);
    expect(contains(minuteRange(null, 9 * 60), '09:00:00' as Time)).toBe(false);
  });

  it('日時は時刻の部分で判定する', () => {
    expect(
      contains(minuteRange(22 * 60, 2 * 60), '2026-12-04T01:30:00' as DateTime),
    ).toBe(true);
  });

  it('1分ずつ数えた結果と同じ（抜き取り）', () => {
    const random = createRandom(7101);
    const side = () =>
      randomInt(random, 0, 9) === 0 ? null : randomInt(random, 0, 1439);
    for (let i = 0; i < 300; i += 1) {
      const range = minuteRange(side(), side());
      const expected = naiveMinutes(range);
      for (let m = 0; m < 1440; m += 7) {
        const time = minuteRange(m, null).start as Time;
        expect(contains(range, time)).toBe(expected[m]);
      }
    }
  });
});
