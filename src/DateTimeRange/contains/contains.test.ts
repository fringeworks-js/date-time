import type { DateTime } from '../../DateTime/types';
import type { DateTimeRange } from '../types';
import contains from './contains';

const dt = (value: string) => value as DateTime;
const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateTimeRange;

describe('contains', () => {
  it('includeEnd なら、終わりちょうども入る', () => {
    const range = r('2026-12-03T20:00:00', '2026-12-04T06:00:00');
    const options = { includeEnd: true };
    expect(contains(range, dt('2026-12-04T06:00:00'), options)).toBe(true);
    expect(contains(range, dt('2026-12-04T06:00:01'), options)).toBe(false);
    expect(contains(range, dt('2026-12-03T19:59:59'), options)).toBe(false);
    expect(
      contains(range, dt('2026-12-04T06:00:00'), { includeEnd: undefined }),
    ).toBe(false);
    const point = r('2026-12-03T20:00:00', '2026-12-03T20:00:00');
    expect(contains(point, dt('2026-12-03T20:00:00'), options)).toBe(true);
    expect(contains(r(null, null), dt('9999-12-31T23:59:59'), options)).toBe(
      true,
    );
  });

  it('終わりを含まない', () => {
    const range = r('2026-12-03T20:00:00', '2026-12-04T06:00:00');
    expect(contains(range, dt('2026-12-03T20:00:00'))).toBe(true);
    expect(contains(range, dt('2026-12-04T05:59:59'))).toBe(true);
    expect(contains(range, dt('2026-12-04T06:00:00'))).toBe(false);
    expect(contains(range, dt('2026-12-03T19:59:59'))).toBe(false);
  });

  it('長さ0の範囲には何も入らない。開いた範囲', () => {
    expect(
      contains(
        r('2026-12-03T20:00:00', '2026-12-03T20:00:00'),
        dt('2026-12-03T20:00:00'),
      ),
    ).toBe(false);
    expect(contains(r(null, null), dt('0001-01-01T00:00:00'))).toBe(true);
    expect(
      contains(r(null, '2026-12-03T20:00:00'), dt('2026-12-03T20:00:00')),
    ).toBe(false);
  });
});
