import type { Bounded, DateRange } from '../types';
import getIntersection from './getIntersection';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateRange;

describe('getIntersection', () => {
  it('重なった部分の範囲を返す', () => {
    expect(
      getIntersection(
        r('2026-12-01', '2026-12-07'),
        r('2026-12-05', '2026-12-10'),
      ),
    ).toEqual({ start: '2026-12-05', end: '2026-12-07' });
    expect(
      getIntersection(r('2026-12-01', '2026-12-07'), r('2026-12-07', null)),
    ).toEqual({ start: '2026-12-07', end: '2026-12-07' });
    expect(getIntersection(r(null, null), r(null, '2026-12-07'))).toEqual({
      start: null,
      end: '2026-12-07',
    });
  });

  it('重ならなければ undefined', () => {
    expect(
      getIntersection(r('2026-12-01', '2026-12-07'), r('2026-12-08', null)),
    ).toBeUndefined();
  });

  it('片方が両端のある範囲なら、結果も両端がある', () => {
    const bounded = r('2026-12-01', '2026-12-07') as Bounded;
    const result: Bounded | undefined = getIntersection(bounded, r(null, null));
    expect(result).toEqual(bounded);
  });
});
