import type { DateRange } from '../types';
import compare from './compare';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateRange;

describe('compare', () => {
  it('始まり、次に終わりの順で並べる', () => {
    const ranges = [
      r('2026-12-01', null),
      r('2026-12-01', '2026-12-07'),
      r(null, '2026-12-31'),
      r('2026-11-01', '2026-12-31'),
      r('2026-12-01', '2026-12-03'),
    ];
    expect(ranges.sort(compare)).toEqual([
      r(null, '2026-12-31'),
      r('2026-11-01', '2026-12-31'),
      r('2026-12-01', '2026-12-03'),
      r('2026-12-01', '2026-12-07'),
      r('2026-12-01', null),
    ]);
    expect(compare(r('2026-12-01', null), r('2026-12-01', null))).toBe(0);
  });
});
