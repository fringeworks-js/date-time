import type { YearMonthRange } from '../types';
import countMonths from './countMonths';

describe('countMonths', () => {
  it('両端を含む月の数', () => {
    expect(
      countMonths({ start: '2026-04', end: '2027-03' } as YearMonthRange),
    ).toBe(12);
    expect(
      countMonths({ start: '2026-04', end: '2026-04' } as YearMonthRange),
    ).toBe(1);
  });

  it('開いた範囲は RangeError', () => {
    expect(() =>
      countMonths({ start: null, end: '2026-04' } as YearMonthRange),
    ).toThrow(RangeError);
  });
});
