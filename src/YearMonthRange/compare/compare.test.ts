import type { YearMonthRange } from '../types';
import compare from './compare';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as YearMonthRange;

describe('compare', () => {
  it('始まり、次に終わりの順', () => {
    expect(compare(r(null, '2026-04'), r('2026-01', '2026-04'))).toBe(-1);
    expect(compare(r('2026-01', null), r('2026-01', '2026-04'))).toBe(1);
    expect(compare(r('2026-01', '2026-04'), r('2026-01', '2026-04'))).toBe(0);
  });
});
