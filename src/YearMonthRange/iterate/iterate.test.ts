import type { YearMonthRange } from '../types';
import iterate from './iterate';

describe('iterate', () => {
  it('1か月ずつ、両端を含めて返す', () => {
    expect([
      ...iterate({ start: '2026-11', end: '2027-02' } as YearMonthRange),
    ]).toEqual(['2026-11', '2026-12', '2027-01', '2027-02']);
  });

  it('開いた範囲は RangeError', () => {
    expect(() =>
      iterate({ start: '2026-11', end: null } as YearMonthRange).next(),
    ).toThrow(RangeError);
  });
});
