import type { YearMonthRange } from '../types';
import overlaps from './overlaps';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as YearMonthRange;

describe('overlaps', () => {
  it('1か月でも共通の月があれば重なる', () => {
    expect(overlaps(r('2026-04', '2026-06'), r('2026-06', '2026-08'))).toBe(
      true,
    );
    expect(overlaps(r('2026-04', '2026-06'), r('2026-07', null))).toBe(false);
    expect(overlaps(r(null, null), r('2026-07', '2026-07'))).toBe(true);
  });
});
