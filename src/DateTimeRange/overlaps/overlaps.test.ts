import { createRandom, randomInt } from '../../../test/random';
import type { DateTimeRange } from '../types';
import overlaps from './overlaps';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateTimeRange;
const hour = (h: number) => `2026-12-03T${String(h).padStart(2, '0')}:00:00`;

describe('overlaps', () => {
  it('端が接しているだけなら重ならない', () => {
    expect(overlaps(r(hour(9), hour(10)), r(hour(10), hour(11)))).toBe(false);
    expect(overlaps(r(hour(9), hour(11)), r(hour(10), hour(12)))).toBe(true);
  });

  it('長さ0の範囲はどれとも重ならない', () => {
    expect(overlaps(r(hour(10), hour(10)), r(hour(9), hour(11)))).toBe(false);
    expect(overlaps(r(null, null), r(hour(10), hour(10)))).toBe(false);
  });

  it('1時間ずつ数えた結果と同じ（抜き取り）', () => {
    const random = createRandom(7201);
    const side = () =>
      randomInt(random, 0, 9) === 0 ? null : randomInt(random, 0, 23);
    for (let i = 0; i < 2000; i += 1) {
      const pick = () => {
        let [s, e] = [side(), side()];
        if (s !== null && e !== null && s > e) {
          [s, e] = [e, s];
        }
        return [s, e] as const;
      };
      const [a1, a2] = pick();
      const [b1, b2] = pick();
      let expected = false;
      // 半時間ずつ見る（端の時刻ちょうどで長さのある重なりは無いので、間の点で判定できる）
      for (let t = -0.5; t <= 24; t += 0.5) {
        const inA = (a1 === null || a1 <= t) && (a2 === null || t < a2);
        const inB = (b1 === null || b1 <= t) && (b2 === null || t < b2);
        if (inA && inB && !Number.isInteger(t)) {
          expected = true;
        }
      }
      const toSide = (h: number | null) => (h === null ? null : hour(h));
      expect(
        overlaps(r(toSide(a1), toSide(a2)), r(toSide(b1), toSide(b2))),
      ).toBe(expected);
    }
  });
});
