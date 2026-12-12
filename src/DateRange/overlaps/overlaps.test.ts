import { createRandom, randomInt } from '../../../test/random';
import { fromDayNumberChecked as fromDayNumber } from '../../_internal/_calendarDate';
import type { DateRange } from '../types';
import overlaps from './overlaps';

describe('overlaps', () => {
  it('1日でも共通の日があれば重なる（端が同じ日も重なる）', () => {
    const r = (start: string | null, end: string | null) =>
      ({ start, end }) as DateRange;
    expect(
      overlaps(r('2026-12-01', '2026-12-07'), r('2026-12-07', '2026-12-10')),
    ).toBe(true);
    expect(
      overlaps(r('2026-12-01', '2026-12-07'), r('2026-12-08', '2026-12-10')),
    ).toBe(false);
    expect(overlaps(r(null, '2026-12-07'), r('2026-12-07', null))).toBe(true);
    expect(overlaps(r(null, '2026-12-06'), r('2026-12-07', null))).toBe(false);
  });

  it('1日ずつ数えた結果と同じ（抜き取り）', () => {
    const random = createRandom(7001);
    for (let i = 0; i < 2000; i += 1) {
      const n = () => randomInt(random, 0, 30);
      const [a1, a2] = [n(), n()].sort((x, y) => x - y) as [number, number];
      const [b1, b2] = [n(), n()].sort((x, y) => x - y) as [number, number];
      const toRange = (s: number, e: number) =>
        ({
          start: fromDayNumber(740_000 + s),
          end: fromDayNumber(740_000 + e),
        }) as DateRange;
      let expected = false;
      for (let d = 0; d <= 30; d += 1) {
        if (a1 <= d && d <= a2 && b1 <= d && d <= b2) {
          expected = true;
        }
      }
      expect(overlaps(toRange(a1, a2), toRange(b1, b2))).toBe(expected);
    }
  });
});
