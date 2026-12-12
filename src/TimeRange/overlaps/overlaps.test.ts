import { createRandom, randomInt } from '../../../test/random';
import { minuteRange, naiveMinutes } from '../../../test/timeRange';
import overlaps from './overlaps';

describe('overlaps', () => {
  it('端が接しているだけなら重ならない', () => {
    expect(overlaps(minuteRange(540, 1020), minuteRange(1020, 1320))).toBe(
      false,
    );
    expect(overlaps(minuteRange(540, 1020), minuteRange(1019, 1320))).toBe(
      true,
    );
  });

  it('日をまたぐ範囲どうし', () => {
    expect(
      overlaps(minuteRange(22 * 60, 6 * 60), minuteRange(5 * 60, 23 * 60)),
    ).toBe(true);
    expect(
      overlaps(minuteRange(22 * 60, 6 * 60), minuteRange(6 * 60, 22 * 60)),
    ).toBe(false);
  });

  it('1分ずつ数えた結果と同じ（抜き取り）', () => {
    const random = createRandom(7102);
    const side = () =>
      randomInt(random, 0, 9) === 0 ? null : randomInt(random, 0, 1439);
    for (let i = 0; i < 2000; i += 1) {
      const a = minuteRange(side(), side());
      const b = minuteRange(side(), side());
      const minutesA = naiveMinutes(a);
      const minutesB = naiveMinutes(b);
      const expected = minutesA.some((value, m) => value && minutesB[m]);
      expect(overlaps(a, b)).toBe(expected);
    }
  });
});
