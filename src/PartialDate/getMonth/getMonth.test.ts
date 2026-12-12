import type { PartialDate } from '../types';
import getMonth from './getMonth';

describe('getMonth', () => {
  it('月の数。年の精度なら undefined', () => {
    expect(getMonth('2026' as PartialDate)).toBeUndefined();
    expect(getMonth('2026-12' as PartialDate)).toBe(12);
    expect(getMonth('2026-12-03' as PartialDate)).toBe(12);
  });
});
