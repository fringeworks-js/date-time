import type { DateRange } from '../types';
import countDays from './countDays';

describe('countDays', () => {
  it('両端を含む日数', () => {
    expect(
      countDays({ start: '2026-12-01', end: '2026-12-07' } as DateRange),
    ).toBe(7);
    expect(
      countDays({ start: '2026-12-01', end: '2026-12-01' } as DateRange),
    ).toBe(1);
    expect(
      countDays({ start: '2024-01-01', end: '2024-12-31' } as DateRange),
    ).toBe(366);
  });

  it('開いた範囲は RangeError', () => {
    expect(() =>
      countDays({ start: '2026-12-01', end: null } as DateRange),
    ).toThrow(RangeError);
  });
});
