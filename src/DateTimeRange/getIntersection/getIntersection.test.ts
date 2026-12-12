import type { DateTimeRange } from '../types';
import getIntersection from './getIntersection';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateTimeRange;

describe('getIntersection', () => {
  it('長さのある重なりを返し、無ければ undefined', () => {
    expect(
      getIntersection(
        r('2026-12-03T20:00:00', '2026-12-04T06:00:00'),
        r('2026-12-04T00:00:00', null),
      ),
    ).toEqual(r('2026-12-04T00:00:00', '2026-12-04T06:00:00'));
    expect(
      getIntersection(
        r('2026-12-03T20:00:00', '2026-12-04T06:00:00'),
        r('2026-12-04T06:00:00', null),
      ),
    ).toBeUndefined();
  });
});
