import type { YearMonthRange } from '../types';
import equals from './equals';

describe('equals', () => {
  it('始まりと終わりが同じなら true', () => {
    const a = { start: '2026-04', end: '2027-03' } as YearMonthRange;
    expect(equals(a, { ...a })).toBe(true);
    expect(equals(a, { ...a, end: null })).toBe(false);
  });
});
