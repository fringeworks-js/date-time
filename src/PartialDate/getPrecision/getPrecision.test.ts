import type { PartialDate } from '../types';
import getPrecision from './getPrecision';

describe('getPrecision', () => {
  it('精度を返す', () => {
    expect(getPrecision('2026' as PartialDate)).toBe('year');
    expect(getPrecision('2026-12' as PartialDate)).toBe('month');
    expect(getPrecision('2026-12-03' as PartialDate)).toBe('day');
  });
});
