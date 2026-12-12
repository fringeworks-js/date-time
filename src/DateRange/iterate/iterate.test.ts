import type { DateRange } from '../types';
import iterate from './iterate';

describe('iterate', () => {
  it('1日ずつ、両端を含めて返す', () => {
    expect([
      ...iterate({ start: '2026-02-27', end: '2026-03-02' } as DateRange),
    ]).toEqual(['2026-02-27', '2026-02-28', '2026-03-01', '2026-03-02']);
    expect([
      ...iterate({ start: '9999-12-31', end: '9999-12-31' } as DateRange),
    ]).toEqual(['9999-12-31']);
  });

  it('開いた範囲は、最初の値を取り出すときに RangeError', () => {
    const generator = iterate({ start: null, end: '2026-12-01' } as DateRange);
    expect(() => generator.next()).toThrow(RangeError);
  });
});
