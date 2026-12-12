import type { PartialDate } from '../types';
import getDayOfMonth from './getDayOfMonth';

describe('getDayOfMonth', () => {
  it('日の数。年・年月の精度なら undefined', () => {
    expect(getDayOfMonth('2026' as PartialDate)).toBeUndefined();
    expect(getDayOfMonth('2026-12' as PartialDate)).toBeUndefined();
    expect(getDayOfMonth('2026-12-03' as PartialDate)).toBe(3);
  });
});
