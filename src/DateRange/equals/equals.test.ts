import type { DateRange } from '../types';
import equals from './equals';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateRange;

describe('equals', () => {
  it('始まりと終わりが同じなら true', () => {
    expect(
      equals(r('2026-12-01', '2026-12-07'), r('2026-12-01', '2026-12-07')),
    ).toBe(true);
    expect(equals(r(null, null), r(null, null))).toBe(true);
    expect(equals(r('2026-12-01', null), r('2026-12-01', '2026-12-07'))).toBe(
      false,
    );
    expect(
      equals(r('2026-12-01', '2026-12-07'), r('2026-12-02', '2026-12-07')),
    ).toBe(false);
  });
});
