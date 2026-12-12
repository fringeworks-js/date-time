import type { DateTimeRange } from '../types';
import compare from './compare';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateTimeRange;

describe('compare', () => {
  it('始まり、次に終わりの順', () => {
    expect(
      compare(
        r('2026-12-03T20:00:00', null),
        r('2026-12-03T20:00:00', '2026-12-04T00:00:00'),
      ),
    ).toBe(1);
    expect(compare(r(null, null), r('0001-01-01T00:00:00', null))).toBe(-1);
    expect(compare(r(null, null), r(null, null))).toBe(0);
  });
});
