import type { YearMonthRange } from '../types';
import getIntersection from './getIntersection';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as YearMonthRange;

describe('getIntersection', () => {
  it('重なった部分、重ならなければ undefined', () => {
    expect(
      getIntersection(r('2026-04', '2027-03'), r('2027-01', null)),
    ).toEqual(r('2027-01', '2027-03'));
    expect(
      getIntersection(r('2026-04', '2026-06'), r('2026-07', null)),
    ).toBeUndefined();
  });
});
